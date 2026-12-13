'use strict';
// Evidence/research/scripts/meta.cjs, the /meta-analysis skill's data prep, on a fixture log and fixture rows.

const test = require('node:test');
const assert = require('node:assert');
const path = require('path');
const { tempDir, write } = require('./helpers.cjs');
const { manifest, stats, weight, batches, runHeading, candidateStatus } = require('../Evidence/research/scripts/meta.cjs');

const LOG = [
  '# R99: D9 validation',
  '',
  '## Criteria tracker',
  '',
  '| Change | What counts | Runs so far |',
  '|---|---|---|',
  '| §1 `/route` | Every issue starts with it | **#1: met.** |',
  '| Targets | See above | **#1** |',
  '',
  '## Log',
  '',
  '| Issue | Repo | Config | Tier | Findings | Turns | Cost | Notes |',
  '|---|---|---|---|---|---|---|---|',
  '| #1 | Alpha | D9 | Standard (UI) | none | 7 | $5.00 | x |',
  '| #2 | Beta | D9 | Small | none | 5 | $3.00 | y |',
  '',
  '## Runs',
  '',
  '### Alpha #1: first (Standard, the `terminal` trial), PR #10',
  'body one',
  '',
  '### Beta #2: the parent issue (a close, no PR)',
  'body two',
  '',
  '## Questions for the D9 meta-analysis',
  '',
  '- **One question** (#1 finding 1): text.',
  '- **Another** (#2): text.',
  '',
  '## Candidates for the next pass',
  '',
  '| # | From | Candidate |',
  '|---|---|---|',
  '| R99-1 | #1 | A thing. Taken by the owner, in X#1, §3 |',
  '| R99-2 | #2 | Another. Seen once |',
  '| R99-3 | #2 | Third. Closed by R99-1 |',
  '| R99-4 | #2 | Fourth. Research only; no harness change |',
  '| R99-5 | #2 | Fifth. Seen twice: may go to #11 |',
].join('\r\n');

test('manifest finds the sections, runs with line ranges, tracker, log rows, questions and candidates', () => {
  const m = manifest(LOG);
  assert.deepStrictEqual(m.sections.map(s => s.title), ['Criteria tracker', 'Log', 'Runs', 'Questions for the D9 meta-analysis', 'Candidates for the next pass']);
  assert.deepStrictEqual(m.runs.map(r => [r.repo, r.issue, r.tier, r.trial, r.pr, r.start, r.end]),
    [['Alpha', 1, 'Standard', 'terminal', 10, 19, 21], ['Beta', 2, 'Close', null, null, 22, 24]]);
  assert.deepStrictEqual(m.tracker.map(t => t.change), ['§1 `/route`', 'Targets']);
  assert.deepStrictEqual(m.logRows.map(r => r.issue), ['#1', '#2']);
  assert.deepStrictEqual(m.questions.map(q => q.title), ['One question', 'Another']);
  assert.deepStrictEqual(m.candidates.map(c => c.status), ['taken', 'seen once', 'closed', 'research', 'may go']);
});

test('a run\'s line range reads back exactly its own section', () => {
  const lines = LOG.split('\r\n'), [, beta] = manifest(LOG).runs;
  assert.deepStrictEqual(lines.slice(beta.start - 1, beta.end), ['### Beta #2: the parent issue (a close, no PR)', 'body two', '']);
});

test('batches keep the log\'s order, balance their sizes and cover every run once', () => {
  const runs = [10, 10, 10, 10, 10, 10, 10, 50].map((chars, i) => ({ repo: 'R', issue: i + 1, start: i, end: i, chars }));
  const bs = batches(runs, 40);
  assert.strictEqual(bs.length, 3, 'ceil(120 / 40)');
  assert.deepStrictEqual(bs.flatMap(b => b.runs), runs.map(r => `R #${r.issue}`));
  assert.ok(bs.every(b => b.chars <= 40 + 50 / 2), 'over the budget by at most half a run');
  assert.strictEqual(batches(runs, 1000).length, 1);
});

test('run headings and candidate statuses', () => {
  assert.deepStrictEqual(runHeading('InvoiceMe #186: migrate (Standard), PR #196'), { repo: 'InvoiceMe', issue: 186, tier: 'Standard', trial: null, pr: 196 });
  assert.strictEqual(runHeading('TIMC #92: Fix the flaky `chat.spec.ts:214` (Small), PR #94').tier, 'Small');
  assert.strictEqual(candidateStatus('| R1 | x | y. Withdrawn by the owner |'), 'dropped');
  assert.strictEqual(candidateStatus('| R1 | x | y. Closed by the owner after #109, with no harness change |'), 'closed', 'D28, #11 §41');
  assert.strictEqual(candidateStatus('| R1 | x | y |'), 'open');
});

const row = (repo, issue, config, tier, kind, ui, total, g, turns, extra = {}) => ({
  repo, issue, config, tier, kind, ui, trial: null, total, groups: { route: 0, plan: 0, build: 0, ui: 0, review: 0, close: 0, other: 0, ...g },
  recorded: { cost: total, turns }, mainPeak: 100, diff: [1, 10, 2], ...extra,
});

test('stats gives medians by group, block and project, and keeps trials apart', () => {
  const rows = [
    row('A', 1, 'D9', 'Standard', 'code', true, 10, { review: 4 }, 8),
    row('A', 2, 'D9', 'Standard', 'code', true, 20, { review: 6 }, 12),
    row('B', 3, 'D9', 'Standard', 'code', true, 30, { review: 8 }, 10),
    row('B', 4, 'D9', 'Standard', 'code', false, 7, {}, 7),
    row('B', 5, 'D9', 'Standard', 'code', true, 99, {}, 20, { trial: 'terminal' }),
    row('A', 6, 'D8', 'Standard', 'code', true, 11, {}, 9),
  ];
  const s = stats(rows, 'D9', 'D8');
  assert.strictEqual(s.groups['Standard (UI)'].runs, 3);
  assert.strictEqual(s.groups['Standard (UI)'].cost, 20);
  assert.strictEqual(s.groups['Standard (UI)'].blocks.review, 6);
  assert.strictEqual(s.groups['Standard (UI)'].turns, 10);
  assert.strictEqual(s.groups['Standard (UI)'].diffLines, 12);
  assert.strictEqual(s.groups['Standard (code)'].cost, 7);
  assert.strictEqual(s.groups['Standard (UI) [terminal]'].runs, 1);
  assert.strictEqual(s.prevGroups['Standard (UI)'].cost, 11);
  assert.strictEqual(s.byProject['A · Standard (UI)'].cost, 15);
  assert.strictEqual(s.prevByProject['A · Standard (UI)'].cost, 11, 'the version before, by project too (D28)');
  assert.strictEqual(s.runs.length, 5);
});

test('the meta-analysis workflow parses, names its phases in meta, and avoids what breaks resume', () => {
  const fs = require('fs');
  const vm = require('vm');
  const src = fs.readFileSync(path.join(__dirname, '..', '.claude', 'workflows', 'meta-analysis-run.js'), 'utf8');
  assert.match(src, /^export const meta = \{/);
  // The runtime runs the body as an async function with these hooks in scope.
  const body = src.replace(/^export const meta/, 'const meta');
  assert.doesNotThrow(() => new vm.Script(`(async function (args, agent, parallel, pipeline, phase, log, budget, workflow) {\n${body}\n})`));
  assert.doesNotMatch(src, /Date\.now\(|Math\.random\(|new Date\(\)/);
  const metaBlock = src.slice(0, src.indexOf('\n}\n'));
  assert.doesNotMatch(metaBlock, /\$\{|\.\.\./, 'meta is a pure literal');
  const titles = [...metaBlock.matchAll(/title: '([^']+)'/g)].map(m => m[1]);
  const used = new Set([...src.matchAll(/phase\('([^']+)'\)|phase: '([^']+)'/g)].map(m => m[1] || m[2]));
  for (const t of used) assert.ok(titles.includes(t), `phase "${t}" is in meta.phases`);
});

test('weight sizes every harness file and totals them by kind', () => {
  const dir = tempDir('meta test ');
  write(dir, 'skills/scope/SKILL.md', 'abcd');
  write(dir, 'agents/red-team.md', 'ab');
  write(dir, 'hooks/docs-gate.cjs', 'abc');
  write(dir, 'scripts/check.cjs', 'a');
  write(dir, 'lib/util.cjs', 'a');
  write(dir, 'CLAUDE.md', 'abcde');
  const w = weight(dir);
  assert.deepStrictEqual(w.totals, { agent: 2, template: 5, hook: 3, script: 2, skill: 4 });
  assert.strictEqual(w.chars, 16);
  assert.ok(w.files.some(f => f.path === 'skills/scope/SKILL.md' && f.kind === 'skill'));
});
