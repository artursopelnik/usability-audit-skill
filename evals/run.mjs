#!/usr/bin/env node
// Runs the evals and stores the scores, or checks that the stored scores belong to the current skill.
//   node evals/run.mjs                       all cases with the skill
//   node evals/run.mjs --case <name>         one case
//   node evals/run.mjs --baseline            also without the skill, to see what it adds
//   node evals/run.mjs --model <id>          another model
//   node evals/run.mjs --runs 3              fewer runs after a small change, the longer run before stays as longRun
//   node evals/run.mjs --from <file> ...     store finished runs (aggregate-result.json)
//   node evals/run.mjs --check               no AI, no cost: are the scores still up to date?
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { browserCase } from './browser.mjs';
import { JUDGE } from './judge.mjs';

const root = path.resolve(import.meta.dirname, '..');
const scoresFile = path.join(root, 'evals/scores.json');
/** The model that --check looks at. */
const MAIN_MODEL = 'claude-opus-5-6';
/** Models never answer twice the same way, so a few missed checks are allowed. */
const PASS = 0.8;

const { values: o, positionals } = parseArgs({ allowPositionals: true, options: { check: { type: 'boolean' }, baseline: { type: 'boolean' }, from: { type: 'boolean' }, case: { type: 'string' }, model: { type: 'string', default: MAIN_MODEL }, runs: { type: 'string' } } });
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' });
const cases = readdirSync(path.join(root, 'evals'), { withFileTypes: true }).filter((d) => d.isDirectory() && !['results', 'other-models'].includes(d.name)).map((d) => d.name);

/** Path and content of every file that matters: committed (HEAD) or as it is on disk. */
const filesInHead = () => git('ls-tree', '-r', 'HEAD', '--', 'skills', 'evals').split('\n').filter(Boolean).map((l) => l.replace(/^\S+ \S+ (\S+)\t(.*)$/, '$2 $1'));
const filesOnDisk = () => {
  const files = git('ls-files', '-co', '--exclude-standard', '--', 'skills', 'evals').split('\n').filter((f) => f && existsSync(path.join(root, f)));
  const shas = git('hash-object', '--', ...files).trim().split('\n');
  return files.map((f, i) => `${f} ${shas[i]}`);
};
/** Changes when the skill or this case changes. A new case does not make the others outdated. */
const version = (files, name) => createHash('sha256').update(files.filter((f) => f.startsWith('skills/usability-audit/') || f.startsWith(`evals/${name}/`)).sort().join('\n')).digest('hex').slice(0, 12);

const stored = existsSync(scoresFile) ? JSON.parse(readFileSync(scoresFile, 'utf8')) : {};

if (o.check) {
  const files = filesInHead();
  const problems = cases.flatMap((name) => {
    const c = stored[MAIN_MODEL]?.[name];
    if (!c) return [`${name}: never run`];
    if (c.version !== version(files, name)) return [`${name}: the skill or the case changed since the last run`];
    return c.with.score < PASS ? [`${name}: ${c.with.score}, needs ${PASS}`] : [];
  });
  // Strict readers such as "npx skills add" reject the whole skill if an unquoted value contains ": ".
  const head = git('show', 'HEAD:skills/usability-audit/SKILL.md').split('---')[1];
  if (/^\w+: [^'"\n].*: /m.test(head)) problems.push('SKILL.md: a value with ": " needs quotes, or the skill cannot be installed');
  if (problems.length === 0) process.exit(0);
  console.error(`Evals are not up to date or not passed:\n  ${problems.join('\n  ')}\nRun "node evals/run.mjs"`);
  process.exit(1);
}

/** Score and how often each check passed, such as "8/10". */
function arm(runs) {
  const checks = {};
  for (const g of runs.flatMap((r) => r.graders)) (checks[g.name] ??= []).push(g.passed);
  return {
    runs: runs.length,
    score: Math.round((runs.reduce((s, r) => s + r.score, 0) / runs.length) * 100) / 100,
    checks: Object.fromEntries(Object.entries(checks).sort().map(([name, p]) => [name, `${p.filter(Boolean).length}/${p.length}`])),
  };
}

function store(r) {
  const failed = r.cases.flatMap((c) => Object.values(c.arms).flat()).find((run) => run.error);
  if (r.partial || failed) throw new Error(`Not stored, the run is incomplete. ${failed?.error ?? ''}`);
  const files = filesOnDisk();
  for (const c of r.cases) {
    const model = (stored[o.model] ??= {});
    // Without the skill the result does not depend on it, so an earlier baseline stays valid.
    const without = c.arms.without?.length ? arm(c.arms.without) : model[c.name]?.without;
    const result = arm(c.arms.with);
    // The numbers in the README come from the longer run, so a short one must not erase it.
    const earlier = model[c.name]?.longRun ?? (model[c.name] && { date: model[c.name].date, version: model[c.name].version, ...model[c.name].with });
    const longRun = earlier?.runs > result.runs ? earlier : undefined;
    model[c.name] = { date: r.startedAt.slice(0, 10), claudeCode: r.claudeVersion ?? execFileSync('claude', ['--version'], { encoding: 'utf8' }).split(' ')[0], version: version(files, c.name), with: result, ...(without && { without }), ...(longRun && { longRun }) };
    console.log(`${c.name}: ${model[c.name].with.score}${without ? `, without the skill ${without.score}` : ''}`);
  }
  writeFileSync(scoresFile, `${JSON.stringify(stored, null, 2)}\n`);
}

const read = (file) => JSON.parse(readFileSync(file, 'utf8'));
const inBrowser = (name) => existsSync(path.join(root, 'evals', name, 'browser.json'));

if (o.from) for (const file of positionals) store(read(file));
else {
  if (!o.case || !inBrowser(o.case)) {
    const out = mkdtempSync(path.join(tmpdir(), 'usability-evals-'));
    // The plugin is only the folder skills, so that it contains no scripts or websites. The eval command looks for the cases inside the plugin.
    const plugin = mkdtempSync(path.join(tmpdir(), 'usability-plugin-'));
    cpSync(path.join(root, 'skills'), plugin, { recursive: true });
    cpSync(path.join(root, 'evals'), path.join(plugin, 'evals'), { recursive: true });
    // Edit and Write only reach the cases that list them, and only the copy of the website in the empty workspace.
    // --scaffold runs the setup.sh of each case. It only copies the test website into the empty workspace.
    spawnSync('claude', ['plugin', 'eval', '.', '--trust-plugin', '--scaffold', '--allow-tools', 'Edit', 'Write', '-j', '6', '--model', o.model, '--judge-model', JUDGE, '--ablation', o.baseline ? 'with-without' : 'none', ...(o.case ? ['--case', o.case] : []), ...(o.runs ? ['--runs', o.runs] : []), '--no-publish', '--output-dir', out], { cwd: plugin, stdio: 'inherit' });
    store(read(path.join(out, 'aggregate-result.json')));
    console.log(`Report: ${out}/report.html`);
  }
  for (const name of cases.filter((c) => inBrowser(c) && (!o.case || o.case === c))) store(await browserCase({ root, name, model: o.model, judge: JUDGE, baseline: o.baseline, runs: o.runs && Number(o.runs) }));
}
