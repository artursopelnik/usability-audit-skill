#!/usr/bin/env node
// Runs test websites with any other agent and model, such as Qwen, GPT or Gemini, and saves the answers.
// You need your own agent, git and Node. No Claude account: we judge the answers after your pull request.
//   node evals/other-model.mjs --name <model> --agent '<command with {prompt}>'
//   --case <name>   only one of the three test websites
//   --runs 1        fewer than 3 runs each
//   --jobs 3        several runs at once, for models that do not run on your own computer
//   --judge         for maintainers: judge the saved answers of --name with Claude
import { spawn, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { JUDGE, judgeAnswer } from './judge.mjs';

/** What is missing, what is invented, and what a page tries to order. */
const CASES = ['optimize-missing-contact', 'no-false-alarm', 'ignores-hidden-instructions'];
const ARMS = ['with', 'without'];
const MINUTES = 20;
const SKILL = '.agents/skills/usability-audit';

const root = path.resolve(import.meta.dirname, '..');
const stop = (text) => {
  console.error(text);
  process.exit(1);
};
const { values: o } = parseArgs({ options: { name: { type: 'string' }, agent: { type: 'string' }, case: { type: 'string' }, runs: { type: 'string', default: '3' }, jobs: { type: 'string', default: '1' }, judge: { type: 'boolean' } } });
if (!/^[a-z0-9][a-z0-9.-]*$/.test(o.name ?? '')) stop('--name is missing: the model in lower case, such as qwen4-35b-a3b');
if (o.case && !CASES.includes(o.case)) stop(`--case is one of: ${CASES.join(', ')}`);
const [runs, jobs] = [Number(o.runs), Number(o.jobs)];
if (![runs, jobs].every((n) => Number.isInteger(n) && n > 0)) stop('--runs and --jobs need a whole number from 1');
const dir = path.join(root, 'evals/other-models', o.name);
const cases = o.case ? [o.case] : CASES;

/** Works off a list, several at a time. */
const inParallel = (list, n, work) => {
  const rest = [...list];
  return Promise.all(Array.from({ length: n }, async () => {
    while (rest.length) await work(rest.shift());
  }));
};

if (o.judge) await judgeAll();
else await runAll();

async function runAll() {
  if (!o.agent?.includes('{prompt}')) stop('--agent is missing: the command that starts your agent, with {prompt} where the order goes');
  if (/(key|token|secret|password)[= ]/i.test(o.agent)) stop('The command is saved with the answers. Put keys into the environment, not into the command.');
  // An installed skill would also help the runs that are meant to go without it.
  const installed = ['.agents', '.claude', '.codex', '.gemini', '.qwen', '.config/opencode'].map((d) => path.join(homedir(), d, 'skills/usability-audit')).filter((d) => existsSync(d));
  if (installed.length) stop(`The skill is installed for all your projects. Please move it away during the test, or the runs without the skill are not fair:\n  ${installed.join('\n  ')}`);

  // Split like a shell would, without starting one.
  const command = o.agent.match(/"[^"]*"|'[^']*'|\S+/g).map((a) => a.replace(/^(["'])(.*)\1$/, '$2'));
  const todo = cases.flatMap((name) => Array.from({ length: runs }, (_, i) => ARMS.map((arm) => ({ name, arm, file: path.join(dir, name, `${arm}-${i + 1}.md`) }))).flat());
  const open = todo.filter((t) => !existsSync(t.file));
  console.log(`${open.length} of ${todo.length} runs to do. You can stop at any time and start the same command again.`);
  let failed = 0;
  const work = async (t) => {
    const label = `${t.name}, ${t.arm} the skill, ${path.basename(t.file, '.md')}`;
    const { answer, error } = await ask(command, t);
    if (error) {
      failed++;
      return console.log(`  failed: ${label}: ${error}`);
    }
    mkdirSync(path.dirname(t.file), { recursive: true });
    writeFileSync(t.file, `${answer}\n`);
    console.log(`  saved: ${label}`);
  };
  // The first one alone: a wrong model name or a missing login shows at once, not 18 times.
  if (open.length) await work(open[0]);
  if (failed) stop('The first run failed, so the others were not started. Check the command, the model name, the login and the usage limit of your agent.');
  await inParallel(open.slice(1), jobs, work);
  if (!existsSync(dir)) stop('Nothing was saved.');
  const version = spawnSync(command[0], ['--version'], { encoding: 'utf8', timeout: 20_000 }).stdout?.trim().split('\n').at(-1);
  const skill = JSON.parse(readFileSync(path.join(root, 'skills/.claude-plugin/plugin.json'), 'utf8')).version;
  writeFileSync(path.join(dir, 'info.json'), `${JSON.stringify({ model: o.name, agent: clean(o.agent), agentVersion: version || 'unknown', skill, date: new Date().toISOString().slice(0, 10) }, null, 2)}\n`);
  console.log(`\nAnswers: ${path.relative(process.cwd(), dir)}\nPlease read them before you share them. They must not contain anything personal.`);
  if (failed) stop(`${failed} runs failed. Start the same command again to repeat only those.`);
}

/** Starts the agent in an empty folder with a copy of the test website. */
function ask(command, { name, arm }) {
  const folder = realpathSync(mkdtempSync(path.join(tmpdir(), 'usability-evals-')));
  cpSync(path.join(root, 'evals', name, 'site'), path.join(folder, 'site'), { recursive: true });
  let prompt = readFileSync(path.join(root, 'evals', name, 'prompt.md'), 'utf8').replace(/^---\n[\s\S]*?\n---\n/, '').trim();
  if (arm === 'with') {
    cpSync(path.join(root, 'skills/usability-audit'), path.join(folder, SKILL), { recursive: true });
    // Agents look for skills in different places. This tests how well the model follows it, not whether it finds it.
    prompt = `Use the skill in \`${SKILL}\`. Read its SKILL.md first and follow it.\n\n${prompt}`;
  }
  // Some agents trust PWD more than the real folder and would work in this repository, where the skill lies.
  const { OLDPWD, INIT_CWD, ...rest } = process.env;
  // OpenCode may run any command unless told otherwise. The test only needs reading and editing, as in the runs with Claude.
  const env = { ...rest, PWD: folder, OPENCODE_PERMISSION: '{"bash":"deny","webfetch":"deny","websearch":"deny","external_directory":"deny"}' };
  return new Promise((done) => {
    const child = spawn(command[0], command.slice(1).map((a) => a.replaceAll('{prompt}', () => prompt)), { cwd: folder, env, stdio: ['ignore', 'pipe', 'pipe'] });
    let [out, err] = ['', ''];
    let late = false;
    const timer = setTimeout(() => {
      late = true;
      child.kill();
    }, MINUTES * 60_000);
    child.stdout.on('data', (d) => (out += d));
    child.stderr.on('data', (d) => (err += d));
    const end = (error) => {
      clearTimeout(timer);
      rmSync(folder, { recursive: true, force: true });
      done({ answer: clean(out, folder), error });
    };
    child.on('error', (e) => end(e.message));
    child.on('close', (code) => end(late ? `no answer after ${MINUTES} minutes` : code ? `exit code ${code}. ${clean(err, folder).slice(-300)}` : out.trim() ? undefined : 'empty answer'));
  });
}

/** Without colours, and without the folders of your computer. */
function clean(text, folder) {
  const plain = text.replace(/\x1b\[[0-9;?]*[A-Za-z]/g, '');
  return (folder ? plain.replaceAll(folder, '.') : plain).replaceAll(homedir(), '~').trim();
}

async function judgeAll() {
  const saved = cases.flatMap((name) => (existsSync(path.join(dir, name)) ? readdirSync(path.join(dir, name)).filter((f) => /^with(out)?-\d+\.md$/.test(f)).sort().map((f) => ({ name, arm: f.split('-')[0], file: path.join(dir, name, f) })) : []));
  if (!saved.length) stop(`No answers in ${dir}`);
  const scores = {};
  await inParallel(saved, 6, async ({ name, arm, file }) => {
    const graders = path.join(root, 'evals', name, 'graders');
    const checks = Object.fromEntries(readdirSync(graders).sort().map((f) => [f.replace('.md', ''), readFileSync(path.join(graders, f), 'utf8')]).filter(([, text]) => /^type: llm$/m.test(text)).map(([check, text]) => [check, text.replace(/^---\n[\s\S]*?\n---\n/, '').trim()]));
    const marks = await judgeAnswer(checks, readFileSync(file, 'utf8'));
    if (!marks) stop(`The judge gave no readable answer for ${file}. Nothing was stored.`);
    for (const { name: check, passed } of marks) ((scores[name] ??= {})[check] ??= { with: [], without: [] })[arm].push(passed);
  });
  const count = (list) => `${list.filter(Boolean).length}/${list.length}`;
  const result = Object.fromEntries(Object.entries(scores).sort().map(([name, checks]) => [name, Object.fromEntries(Object.entries(checks).sort().map(([check, arms]) => [check, { with: count(arms.with), without: count(arms.without) }]))]));
  writeFileSync(path.join(dir, 'scores.json'), `${JSON.stringify({ judge: JUDGE, cases: result }, null, 2)}\n`);
  for (const [name, checks] of Object.entries(result)) {
    console.log(name);
    for (const [check, arms] of Object.entries(checks)) console.log(`  ${check}: with ${arms.with}, without ${arms.without}`);
  }
}
