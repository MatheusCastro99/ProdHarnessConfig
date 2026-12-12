'use strict';
// The /meta-analysis workflow and its record on disk (Evidence/research/scripts/meta-steps.cjs), run together:
// the real workflow script, with stand-in agents that write real parts and can be cut off anywhere.

const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync, spawnSync } = require('child_process');
const { tempDir, write } = require('./helpers.cjs');
const { load, state, tally, filed, summary, coverage } = require('../Evidence/research/scripts/meta-steps.cjs');

const SCRIPT = path.join(__dirname, '..', 'Evidence', 'research', 'scripts', 'meta-steps.cjs');
const WORKFLOW = fs.readFileSync(path.join(__dirname, '..', '.claude', 'workflows', 'meta-analysis-run.js'), 'utf8');

function workDir(questions = 2) {
  const dir = tempDir('meta steps ');
  write(dir, 'inputs.json', JSON.stringify({ repo: '/r', config: 'D9', prev: 'D8', next: 'D10', log: 'log.md', issue: 7, prior: ['16.md'], research: '20-d9', harness: 'h' }));
  write(dir, 'manifest.json', JSON.stringify({
    batches: [{ runs: ['A #1', 'A #2'], ranges: [[1, 2], [3, 4]] }, { runs: ['B #3'], ranges: [[5, 6]] }],
    tracker: [{ line: 9 }], candidates: [{ id: 'R9-1' }],
    questions: Array.from({ length: questions }, (_, i) => ({ title: `Question ${i + 1}`, line: 20 + i })),
  }));
  write(dir, 'issue.md', 'intro\n\n## 1. One\ntext\n\n## From elsewhere\n\n## 2. Two\n');
  write(dir, 'decision.md', '## 1. Change\n\n## 2. Another\n\n## Done when\n');
  return dir;
}

const claim = id => ({ id, text: `About ${id}`, figures: [{ value: '$1.00', source: 'stats.json' }], runs: ['A #1'] });
const held = (dir, key) => JSON.parse(fs.readFileSync(path.join(dir, 'parts', `${key}.json`), 'utf8'));
const verdict = (id, v = 'kept') => ({ id, verdict: v, reason: v === 'refuted' ? 'wrong' : '', correction: '' });

// A valid file for any part.
function content(dir, key) {
  const ctx = load(dir);
  if (/^runs-/.test(key)) return { runs: ctx.manifest.batches[key.slice(5) - 1].runs.map(run => ({ run, tier: 'Small', cost: 1, turns: 5, offPath: [], findings: [], steps: [], couldDoWithout: [], candidates: [], notes: '' })) };
  if (key === 'issue') return { claims: ctx.issueSections.map(n => claim(`issue§${n}`)), proposals: [] };
  if (/^verdicts-/.test(key)) return { verdicts: held(dir, key.slice(9)).claims.map(c => verdict(c.id)) };
  if (/^plan/.test(key)) {
    return {
      summary: 's', targets: [], coverage: coverage(ctx).map(item => ({ item, verdict: 'kept' })),
      changes: [{ title: 'T', type: 'removal', observed: 'o', claims: ['cost-1', 'issue§1'], decided: 'd', removes: 'r', adds: 'a', net: { steps: -1, ownerTurns: 0, chars: 0 }, effect: 'e', risk: 'r', watch: 'w', intake: 'removes or replaces' }],
    };
  }
  if (key === 'gaps') return { claims: [claim('gap-1')], proposals: [], leftOut: '' };
  if (key === 'draft-meta-analysis') return Array.from({ length: 12 }, (_, i) => `## ${i + 1}. S\n`).join('\n');
  if (key === 'draft-issue-sections') return '## From the meta-analysis of D9\n\n## 3. New\n';
  if (key === 'check') return { gapVerdicts: held(dir, 'gaps').claims.map(c => verdict(c.id)), fixes: [] };
  return { claims: [claim(`${key}-1`)], proposals: [], leftOut: '' };
}
function put(dir, key, body = content(dir, key)) {
  write(dir, /^draft/.test(key) ? `${key}.md` : `parts/${key}.json`, typeof body === 'string' ? body : JSON.stringify(body));
}

// Runs the real workflow script. The stand-in agents stop for good once `parts` parts are filed.
async function run(dir, parts = Infinity, cutOff = () => null) {
  const steps = state(load(dir)), launched = [], wrote = [];
  const agent = async (prompt, opts) => {
    launched.push(opts.label);
    const todo = steps.find(s => s.key === opts.label).parts.filter(p => !p.done), done = [];
    for (const p of todo) {
      assert.ok(prompt.includes(`- ${p.key}: `), `${opts.label} is told of ${p.key}`);
      if (wrote.length >= parts) return cutOff();
      put(dir, p.key);
      wrote.push(p.key);
      const r = filed(dir, p.key, 'a note');
      assert.ok(r.ok, `${p.key}: ${r.why}`);
      done.push(p.key);
    }
    return { filed: done, notes: 'n' };
  };
  const parallel = fs_ => Promise.all(fs_.map(f => f()));
  const body = WORKFLOW.replace(/^export const meta/, 'const meta');
  const main = vm.runInThisContext(`(async function (args, agent, parallel, pipeline, phase, log) {\n${body}\n})`);
  const result = await main({ ...load(dir).inputs, work: dir, steps }, agent, parallel, null, () => {}, () => {});
  return { result, launched, wrote };
}

test('a full run is one agent per step, in order, and files every part', async () => {
  const dir = workDir();
  const { result, launched } = await run(dir);
  assert.deepStrictEqual(launched, ['read-1', 'read-2', 'read-side', 'analyse-money', 'analyse-worth', 'analyse-open-1', 'verify', 'design', 'challenge', 'write', 'check']);
  assert.ok(result.files.length && !result.stopped);
  assert.match(summary(state(load(dir))), /^(\d+) of \1 parts filed; 0 of 11 agents to run$/);
  const progress = fs.readFileSync(path.join(dir, 'progress.md'), 'utf8');
  assert.match(progress, /\*\*verify\*\* filed `verdicts-cost`: a note/);
});

test('a run cut off anywhere restarts with only the parts that are missing, and runs no later step early', async () => {
  const total = state(load(workDir())).flatMap(s => s.parts).length;
  // Every third point, to keep the suite quick; an agent that dies returns null or throws, in turn.
  for (let cut = 0; cut < total; cut += 3) {
    const dir = workDir();
    const first = await run(dir, cut, cut % 2 ? () => { throw new Error('limit'); } : undefined);
    assert.ok(first.result.stopped, `cut at ${cut} stops the run`);
    assert.match(first.result.next, /never with resumeFromRunId/);
    const second = await run(dir);
    assert.ok(!second.result.stopped, `after a cut at ${cut} the second run finishes`);
    assert.strictEqual(first.wrote.length + second.wrote.length, total, `cut at ${cut}: nothing is written twice`);
    assert.strictEqual(new Set([...first.wrote, ...second.wrote]).size, total);
  }
  const dir = workDir();
  await run(dir);
  assert.deepStrictEqual((await run(dir)).launched, [], 'a finished run starts no agent');
});

test('the open questions split between analysts, six parts at most each', () => {
  const lanes = state(load(workDir(10))).filter(s => /^analyse-open/.test(s.key));
  assert.deepStrictEqual(lanes.map(s => s.parts.length), [6, 5]);
  assert.strictEqual(lanes[0].parts[1].title, 'Question 1');
});

const why = (dir, key) => state(load(dir)).flatMap(s => s.parts).find(p => p.key === key).why || '';

test('a part that is wrong is not done, and says why', async () => {
  const dir = workDir();
  put(dir, 'runs-1', { runs: [{ run: 'A #1', tier: 'Small', cost: '1', turns: 5 }] });
  assert.match(why(dir, 'runs-1'), /no record for A #2.*tier, cost and turns/);
  put(dir, 'runs-2', '{"runs": [');
  assert.match(why(dir, 'runs-2'), /can't be read/);
  assert.deepStrictEqual(filed(dir, 'runs-2', 'x').ok, false);
  assert.ok(!fs.existsSync(path.join(dir, 'progress.md')), 'a wrong part is not logged');
  assert.throws(() => filed(dir, 'nope', 'x'), /no part "nope"/);

  await run(dir);
  put(dir, 'cost', { claims: [...Array(11).keys()].map(i => claim(`cost-${i}`)).concat({ ...claim('turns-1'), text: 'x'.repeat(701) }), proposals: [] });
  const w = why(dir, 'cost');
  assert.match(w, /12 claims, 10 at most/); assert.match(w, /ids start with "cost-"/); assert.match(w, /701 characters/); assert.match(w, /leftOut/);
  put(dir, 'issue', { claims: [claim('issue§1')], proposals: [] });
  assert.match(why(dir, 'issue'), /no claim for issue§2/);
});

test('the plan can\'t rest on a refuted or unknown claim, or leave an item without a verdict', async () => {
  const dir = workDir();
  await run(dir);
  put(dir, 'verdicts-cost', { verdicts: [verdict('cost-1', 'refuted')] });
  put(dir, 'plan-draft', { ...content(dir, 'plan-draft'), coverage: [{ item: 'D9 §1', verdict: 'kept' }] });
  const w = why(dir, 'plan-draft');
  assert.match(w, /rests on cost-1, which was refuted/);
  assert.match(w, /no verdict for D9 §2, q1, q2, R9-1, #7 §1, #7 §2/);
});

test('a gap claim refuted by the last step is tallied, and does not reopen the plan', async () => {
  const dir = workDir();
  await run(dir);
  const plan = content(dir, 'plan');
  plan.changes[0].claims.push('gap-1');
  for (const k of ['plan', 'draft-meta-analysis', 'draft-issue-sections']) put(dir, k, k === 'plan' ? plan : undefined);
  put(dir, 'check', { gapVerdicts: [verdict('gap-1', 'refuted')], fixes: [] });
  assert.ok(filed(dir, 'check', 'x').ok);
  assert.match(summary(state(load(dir))), /; 0 of /);
  const claims = JSON.parse(fs.readFileSync(path.join(dir, 'claims.json'), 'utf8'));
  assert.deepStrictEqual(claims.refuted.map(c => [c.id, c.refutedBy]), [['gap-1', 'wrong']]);
  assert.strictEqual(tally(load(dir)).unverified.length, 0);
});

test('redoing a part reopens what rests on it, and nothing else', async () => {
  const dir = workDir();
  await run(dir);
  const later = new Date(Date.now() + 5000);
  fs.utimesSync(path.join(dir, 'parts', 'q1.json'), later, later);
  const open = state(load(dir)).flatMap(s => s.parts).filter(p => !p.done).map(p => p.key);
  assert.deepStrictEqual(open, ['verdicts-q1', 'plan-draft', 'gaps', 'plan', 'draft-meta-analysis', 'draft-issue-sections', 'check']);
  assert.match(why(dir, 'verdicts-q1'), /older than q1/);
});

test('the command line prints the workflow\'s args, and refuses a wrong part with its reasons', () => {
  const dir = workDir();
  const args = JSON.parse(execFileSync('node', [SCRIPT, 'steps', dir], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }));
  assert.strictEqual(args.config, 'D9');
  assert.ok(!args.work.includes('\\'));
  assert.deepStrictEqual(args.steps[0].runs, ['A #1', 'A #2']);
  put(dir, 'runs-2');
  assert.match(execFileSync('node', [SCRIPT, 'filed', dir, 'runs-2', 'one run'], { encoding: 'utf8' }), /runs-2 is filed. This step is complete/);
  const bad = spawnSync('node', [SCRIPT, 'filed', dir, 'runs-1', 'x'], { encoding: 'utf8' });
  assert.strictEqual(bad.status, 1);
  assert.match(bad.stderr, /runs-1 isn't done: .*is missing/);
  fs.writeFileSync(path.join(dir, 'inputs.json'), '{"repo": "/r"}');
  assert.match(spawnSync('node', [SCRIPT, 'steps', dir], { encoding: 'utf8' }).stderr, /inputs.json lacks config, prev/);
});
