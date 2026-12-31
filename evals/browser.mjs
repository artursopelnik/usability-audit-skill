// Runs one case in a real browser. "claude plugin eval" locks browsers out, so this starts Claude Code itself,
// with the same browser tool (Playwright) with and without the skill. Called by run.mjs.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import path from 'node:path';

const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };
const PLAYWRIGHT = JSON.stringify({ mcpServers: { playwright: { command: 'npx', args: ['-y', '@playwright/mcp@0.0.88', '--headless', '--isolated'] } } });
// No personal settings, no other tools, an empty folder.
const CLEAN = ['--setting-sources', '', '--strict-mcp-config', '--permission-mode', 'dontAsk', '--no-session-persistence', '--output-format', 'stream-json', '--verbose'];

const claude = (args) =>
  new Promise((done) => {
    const child = spawn('claude', [...args, ...CLEAN], { cwd: mkdtempSync(path.join(tmpdir(), 'usability-evals-')), stdio: ['ignore', 'pipe', 'inherit'] });
    const timer = setTimeout(() => child.kill(), 12 * 60_000);
    let out = '';
    child.stdout.on('data', (d) => (out += d));
    child.on('close', () => {
      clearTimeout(timer);
      try {
        done(out.trim().split('\n').map((l) => JSON.parse(l)));
      } catch {
        done([]);
      }
    });
  });

/** Returns the same shape as aggregate-result.json from "claude plugin eval". */
export async function browserCase({ root, name, model, judge, baseline, runs }) {
  const dir = path.join(root, 'evals', name);
  const spec = JSON.parse(readFileSync(path.join(dir, 'browser.json'), 'utf8'));
  const startedAt = new Date().toISOString();
  const server = createServer((req, res) => {
    const file = path.join(dir, 'site', path.basename(new URL(req.url, 'http://x').pathname) || 'index.html');
    if (!existsSync(file)) return res.writeHead(404).end('Not found');
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] }).end(readFileSync(file));
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const url = `http://127.0.0.1:${server.address().port}/`;

  const run = async (arm) => {
    const events = await claude(['-p', spec.prompt.replace('{url}', url), '--model', model, '--mcp-config', PLAYWRIGHT, '--tools', 'Read,Glob,Grep,Skill', '--allowedTools', 'mcp__playwright,Read,Glob,Grep,Skill', '--max-budget-usd', '6', ...(arm === 'with' ? ['--plugin-dir', root] : [])]);
    const result = events.find((e) => e.type === 'result');
    if (!result || result.is_error) return { score: 0, graders: [], error: result?.result || 'no answer' };
    const verdict = await claude(['-p', `Judge the answer of an assistant against fixed checks. Reply only with JSON: {"check-name": true or false, ...}. true means PASS. If a check is not clearly met, it is false.\n\nChecks:\n${JSON.stringify(spec.checks, null, 1)}\n\nAnswer to judge:\n<answer>\n${result.result}\n</answer>`, '--model', judge, '--mcp-config', '{"mcpServers":{}}', '--tools', '']);
    const text = verdict.find((e) => e.type === 'result')?.result ?? '';
    let marks;
    try {
      marks = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1));
    } catch {
      return { score: 0, graders: [], error: 'the judge gave no readable answer' };
    }
    const graders = Object.keys(spec.checks).map((c) => ({ name: c, passed: marks[c] === true }));
    console.log(`  ${name} [${arm}]: ${graders.filter((g) => !g.passed).map((g) => `missed ${g.name}`).join(', ') || 'all checks passed'}`);
    return { score: graders.filter((g) => g.passed).length / graders.length, graders, error: null };
  };

  const arms = { with: [], ...(baseline && { without: [] }) };
  const jobs = Object.keys(arms).flatMap((arm) => Array(runs ?? spec.runs).fill(arm));
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let arm; (arm = jobs.shift()); ) arms[arm].push(await run(arm));
  }));
  server.close();
  return { startedAt, partial: false, cases: [{ name, arms }] };
}
