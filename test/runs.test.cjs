'use strict';
// Evidence/research/scripts/runs.js: phases, the UI check, extra work, and the data file's shape.

const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { tempDir, write } = require('./helpers.cjs');
const { priceRun, groups, groupKey } = require('../Evidence/research/scripts/runs.js');

const OPUS = 'claude-opus-5-5', SONNET = 'claude-sonnet-5-5';
// 1M cache reads on Opus cost $0.20, on Sonnet $0.10: easy totals.
let n = 0;
const call = (ts, tools = [], model = OPUS) => ({
  type: 'assistant', timestamp: ts,
  message: { id: 'm' + (++n), model, usage: { input_tokens: 0, cache_read_input_tokens: 1e6, output_tokens: 0 },
    content: tools.map(([name, input]) => ({ type: 'tool_use', name, input: input || {} })) },
});
const user = text => ({ type: 'user', message: { content: text } });
const cmd = name => user(`<command-name>/${name}</command-name>`);
const jsonl = lines => lines.map(l => JSON.stringify(l)).join('\n') + '\n';
const B = 'mcp__Claude_Browser__computer';

function project(main, subs = []) {
  const root = tempDir('runs test ');
  write(root, 'P/abcd1234-0000.jsonl', jsonl(main));
  subs.forEach(([type, lines], i) => {
    write(root, `P/abcd1234-0000/subagents/agent-${i}.jsonl`, jsonl(lines));
    write(root, `P/abcd1234-0000/subagents/agent-${i}.meta.json`, JSON.stringify(typeof type === 'string' ? { agentType: type } : type));
  });
  return root;
}
const run = extra => ({ repo: 'R', sessions: [{ id: 'abcd1234', start: 'A', ...extra }] });

test('a Small session moves A → B → C → close, and only forward', () => {
  const root = project([
    cmd('scope'), call('t01'),
    call('t02', [['Skill', { skill: 'build' }]]), call('t03'),
    call('t04', [['Skill', { skill: 'harness:review' }]]), call('t05'),
    cmd('close'), call('t06'),
    call('t07', [['Agent', { subagent_type: 'red-team' }]]), // an audit after close stays in close
  ], [['builder', [call('t02b', [], SONNET)]], ['red-team', [call('t04b')]]]);
  const r = priceRun(run(), root, { R: 'P' });
  assert.deepStrictEqual(Object.fromEntries(Object.entries(r.parts).map(([k, v]) => [k, v.calls])),
    { A: 2, B: 2, C: 1, close: 2, builder: 1, 'red-team': 1 });
  const g = groups(r.parts);
  assert.strictEqual(g.build.toFixed(2), '0.50'); // 2 Opus + 1 Sonnet
  assert.strictEqual(r.total.toFixed(2), (7 * 0.2 + 0.1 + 0.2).toFixed(2));
});

test('a session that opens with /close, then /scope, starts its phases again; an audit counts in close (E13, #26)', () => {
  const launch = (ts, id, type) => { const c = call(ts, [['Agent', { subagent_type: type }]]); c.message.content[0].id = id; return c; };
  const root = project([
    cmd('close'), call('t01'),
    cmd('scope'), call('t02'), launch('t03', 'tu-s', 'surveyor'),
    call('t04', [['Skill', { skill: 'build' }]]),
    call('t05', [['Skill', { skill: 'review' }]]), launch('t06', 'tu-r', 'red-team'), launch('t07', 'tu-u', 'ui-check'),
    cmd('close'), launch('t08', 'tu-a', 'red-team'),
  ], [[{ agentType: 'surveyor', toolUseId: 'tu-s' }, [call('s1', [], SONNET)]],
      [{ agentType: 'red-team', toolUseId: 'tu-r' }, [call('r1')]],
      [{ agentType: 'ui-check', toolUseId: 'tu-u' }, [call('u1', [], SONNET)]],
      [{ agentType: 'red-team', toolUseId: 'tu-a' }, [call('a1'), call('a2')]]]);
  const r = priceRun(run(), root, { R: 'P' });
  assert.deepStrictEqual(Object.fromEntries(Object.entries(r.parts).map(([k, v]) => [k, v.calls])),
    { close: 2, A: 3, B: 1, C: 2, surveyor: 1, 'red-team': 1, 'ui-check:ui': 1, 'close/red-team': 2 });
  const g = groups(r.parts);
  assert.strictEqual(g.close.toFixed(2), '0.80'); // the stopped /close and the audit's launch, plus the audit
  assert.strictEqual(g.review.toFixed(2), '0.60');
  assert.strictEqual(g.ui.toFixed(2), '0.10');
  assert.strictEqual(g.other, 0);
});

test('browser calls and short gaps between them count as the UI check', () => {
  const root = project([
    call('t01'), call('t02', [[B]]), call('t03'), call('t04'), call('t05', [[B]]),
    call('t06'), call('t07'), call('t08'), call('t09'), call('t10'), call('t11', [[B]]),
  ]);
  const r = priceRun(run({ start: 'B' }), root, { R: 'P' });
  // t02–t05 is one span (gap 2); t11 is alone (gap 5 > 4)
  assert.strictEqual(r.parts['B:ui'].calls, 5);
  assert.strictEqual(r.parts.B.calls, 6);
});

test('a builder that drives the browser has its UI check counted apart', () => {
  const root = project([call('t01', [['Skill', { skill: 'build' }]])],
    [['builder', [call('b1', [], SONNET), call('b2', [[B]], SONNET), call('b3', [], SONNET)]]]);
  const r = priceRun(run(), root, { R: 'P' });
  assert.strictEqual(r.parts['builder:ui'].calls, 1);
  assert.strictEqual(groups(r.parts).ui.toFixed(2), '0.10');
});

test('extra work is priced apart and left out of the total', () => {
  const root = project([call('2026-10-26T21:00:00Z'), call('2026-10-26T21:05:00Z')],
    [['red-team', [call('2026-10-26T21:06:00Z')]]]);
  const r = priceRun(run({ extra: { from: '2026-10-26T21:04:00Z' } }), root, { R: 'P' });
  assert.strictEqual(r.total.toFixed(2), '0.20');
  assert.strictEqual(r.extra.toFixed(2), '0.40');
});

test('Haiku is priced by prompt length: over 100k tokens pays the higher rate (#48)', () => {
  const haiku = (ts, reads) => ({ ...call(ts, [], 'claude-haiku-5-5'),
    message: { id: 'm' + (++n), model: 'claude-haiku-5-5', usage: { input_tokens: 0, cache_read_input_tokens: reads, output_tokens: 0 }, content: [] } });
  const root = project([call('t01')], [['web-fetch', [haiku('t02', 1e6), haiku('t03', 5e4)]]]);
  const r = priceRun(run(), root, { R: 'P' });
  // Opus $0.20; Haiku 1M reads over the threshold $0.05, 50k reads under it $0.0005.
  assert.strictEqual(r.total.toFixed(4), '0.2505');
});

test('a forked skill\'s subagent, with no toolUseId, counts in the phase its launch left the session in (D27, #9 §4)', () => {
  const root = project([
    cmd('scope'), call('t01'), call('t02', [['Skill', { skill: 'build' }]]), call('t04'),
    cmd('review'), call('t05'), call('t06', [['Skill', { skill: 'build' }]]), call('t08'),
  ], [['builder', [call('t03', [], SONNET)]], ['builder', [call('t07', [], SONNET)]]]);
  const r = priceRun(run(), root, { R: 'P' });
  assert.strictEqual(r.parts.builder.calls, 1, 'the first build counts in build');
  assert.strictEqual(r.parts['C/builder'].calls, 1, 'the amend counts in review');
  assert.strictEqual(groups(r.parts).review.toFixed(2), (3 * 0.2 + 0.1).toFixed(2));
});

test('a call two of a run\'s transcripts hold counts once (D27, #9 §7; #52)', () => {
  const shared = call('t01');
  const root = tempDir('runs test ');
  write(root, 'P/abcd1234-0000.jsonl', jsonl([shared, call('t02')]));
  write(root, 'P/efgh5678-0000.jsonl', jsonl([shared, call('t03')]));
  const r = priceRun({ repo: 'R', sessions: [{ id: 'abcd1234', start: 'A' }, { id: 'efgh5678', start: 'A' }] }, root, { R: 'P' });
  assert.strictEqual(r.total.toFixed(2), '0.60', '3 calls, not 4');
});

test('the main session\'s model is reported, and a change mid-session is flagged (D27, #9 §18)', () => {
  const root = project([cmd('scope'), call('t01', [], SONNET), call('t02')]);
  const r = priceRun(run(), root, { R: 'P' });
  assert.deepStrictEqual(r.models, ['sonnet', 'opus']);
  assert.strictEqual(r.modelChanged, true);
});

test('images read and screenshots taken are counted per agent (D27, #9 §23)', () => {
  const root = project([call('t01', [['Read', { file_path: 'a.png' }]])],
    [['ui-check', [call('u1', [['Read', { file_path: 'x/shot.PNG' }], [B, { action: 'screenshot' }], ['Read', { file_path: 'notes.md' }]], SONNET)]]]);
  assert.deepStrictEqual(priceRun(run(), root, { R: 'P' }).images, { main: 1, 'ui-check': 2 });
});

test('screenshots inside a browser_batch count too (G2 finding 12)', () => {
  const batch = ['mcp__Claude_Browser__browser_batch', { actions: [{ name: 'navigate', input: {} }, { name: 'computer', input: { action: 'screenshot' } }, { name: 'computer', input: { action: 'zoom' } }] }];
  const root = project([], [['ui-check', [call('u1', [batch], SONNET)]]]);
  assert.deepStrictEqual(priceRun(run(), root, { R: 'P' }).images, { 'ui-check': 2 });
});

test('/layout-epic counts with the route, as pre-scope work (#9 §20)', () => {
  const root = project([cmd('layout-epic'), call('t01'), call('t02')]);
  assert.deepStrictEqual(Object.keys(priceRun(run(), root, { R: 'P' }).parts), ['R']);
});

test('/route starts its own phase, and the scope it starts moves the session to plan (D27, #9 §1)', () => {
  const root = project([cmd('route'), call('t01'), call('t02', [['Skill', { skill: 'scope' }]]), call('t03')]);
  const r = priceRun(run(), root, { R: 'P' });
  assert.deepStrictEqual(Object.fromEntries(Object.entries(r.parts).map(([k, v]) => [k, v.calls])), { R: 2, A: 1 });
  assert.strictEqual(groups(r.parts).route.toFixed(2), '0.40');
});

test('Standard splits into code and UI, and a trial is its own group (D27, #9 §31)', () => {
  assert.strictEqual(groupKey({ config: 'D27', tier: 'Standard', kind: 'code', ui: true }), 'D27|Standard|UI');
  assert.strictEqual(groupKey({ config: 'D27', tier: 'Standard', kind: 'code', ui: false }), 'D27|Standard|code');
  assert.strictEqual(groupKey({ config: 'D25', tier: 'Standard', kind: 'code' }), 'D25|Standard|code', 'no flag: as before');
  assert.strictEqual(groupKey({ config: 'D27', trial: 'terminal', tier: 'Small', kind: 'docs' }), 'D27 (terminal)|Small|docs');
});

test('runs.json: every run has a known config, a project, a recorded cost and session ids', () => {
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'Evidence', 'research', 'scripts', 'runs.json'), 'utf8'));
  for (const r of data.runs) {
    const name = `${r.repo} #${r.issue}`;
    assert.ok(data.configs[r.config], name + ': config');
    assert.ok(data.projects[r.repo], name + ': project');
    assert.ok(typeof r.recorded.cost === 'number' && typeof r.recorded.turns === 'number', name + ': recorded');
    assert.ok(r.sessions.length && r.sessions.every(s => /^[0-9a-f]{8}$/.test(s.id)), name + ': sessions');
    // "Parked": an issue stopped at G1 with nothing built (BBH #191); it gets its own row, outside the Standard and Small medians.
    // "Close": a parent issue closed with no change of its own, no plan and no PR (BBH #72); its own row too.
    if (r.ui !== undefined) assert.strictEqual(typeof r.ui, 'boolean', name + ': ui');
    if (r.trial !== undefined) assert.ok(data.trials[r.trial], name + ': trial');
    if (r.config !== 'baseline') assert.ok(['Standard', 'Small', 'Parked', 'Close'].includes(r.tier) && r.sessions.every(s => s.start), name + ': tier and start');
  }
});

test('README: every cost and context figure is one a meta-analysis it cites reports', () => {
  // The README's results come from runs.js through a meta-analysis (#3, #4); a figure typed in by hand would drift.
  // Its table spans versions, so a figure may come from any meta-analysis the README cites; the newest one's headline must be there too.
  const readme = fs.readFileSync(path.join(__dirname, '..', 'README.md'), 'utf8');
  const dir = path.join(__dirname, '..', 'Evidence', 'research');
  const cited = fs.readdirSync(dir).filter(f => /^\d+-.*meta-analysis\.md$/.test(f) && readme.includes(`Evidence/research/${f}`)).sort((a, b) => parseInt(b) - parseInt(a));
  assert.ok(cited.length, 'the README cites a meta-analysis');
  const reports = cited.map(f => fs.readFileSync(path.join(dir, f), 'utf8'));
  const figures = readme.match(/\$\d+\.\d\d|\b\d+(?:–\d+)?k\b/g) || [];
  assert.ok(figures.length >= 8, 'the README states its results');
  for (const f of new Set(figures)) assert.ok(reports.some(r => r.includes(f)), `README's ${f} appears in ${cited.join(' or ')}`);
  // The last column is the newest version's, so its cost and context come from the newest analysis.
  for (const row of ['Median cost per issue', 'Median main-session peak context']) {
    const last = readme.split('\n').find(l => l.startsWith(`| ${row}`)).trim().split('|').at(-2).replace(/[*\s]/g, '');
    assert.ok(reports[0].includes(last), `${row}: ${last} is in ${cited[0]}`);
  }
});
