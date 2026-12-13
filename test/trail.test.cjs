'use strict';
// Evidence/research/scripts/trail.cjs, the /trail skill's tools (D27, #9 §9), on fixture transcripts.

const test = require('node:test');
const assert = require('node:assert');
const path = require('path');
const { tempDir, write } = require('./helpers.cjs');
const { sessions, timeline, windows, facts, mechanics, ownerText, projectDir } = require('../Evidence/research/scripts/trail.cjs');

const OPUS = 'claude-opus-5-5', SONNET = 'claude-sonnet-5-5';
let n = 0;
const call = (ts, tools = [], model = OPUS, reads = 1e6) => ({
  type: 'assistant', timestamp: ts,
  message: { id: 'm' + (++n), model, usage: { input_tokens: 0, cache_read_input_tokens: reads, output_tokens: 0 },
    content: tools.map(([name, input]) => ({ type: 'tool_use', name, input: input || {} })) },
});
const owner = (ts, text) => ({ type: 'user', timestamp: ts, message: { content: text } });
const jsonl = lines => lines.map(l => JSON.stringify(l)).join('\n') + '\n';

function fixture() {
  const root = tempDir('trail test ');
  const dir = path.join(root, 'P');
  write(dir, 'abcd1234-0000.jsonl', jsonl([
    owner('2026-11-20T10:00:00Z', '<command-message>scope</command-message> <command-name>/scope</command-name> <command-args>7</command-args>'),
    call('2026-11-20T10:00:05Z', [['AskUserQuestion', { questions: [{ header: 'Tier' }] }]]),
    owner('2026-11-20T10:01:00Z', '<task-notification>done</task-notification>'),
    owner('2026-11-20T10:02:00Z', 'As recommended'),
    call('2026-11-20T10:02:05Z', [['Skill', { skill: 'build', args: '7' }]], OPUS, 250e3),
    call('2026-11-20T11:30:00Z', [['Read', { file_path: 'shot.png' }]]),
  ]));
  write(dir, 'abcd1234-0000/subagents/agent-1.jsonl', jsonl([call('2026-11-20T10:03:00Z', [], SONNET)]));
  write(dir, 'abcd1234-0000/subagents/agent-1.meta.json', JSON.stringify({ agentType: 'builder', description: 'Build #7' }));
  return dir;
}

test('only the owner\'s own messages count as turns', () => {
  assert.strictEqual(ownerText(owner('t', '<task-notification>x</task-notification>')), null);
  assert.strictEqual(ownerText(owner('t', '<ci-monitor-event>x</ci-monitor-event>')), null);
  assert.strictEqual(ownerText(owner('t', 'Fix 1 and 2')), 'Fix 1 and 2');
  assert.match(ownerText(owner('t', '<command-name>/scope</command-name> <command-args>7</command-args>')), /\/scope 7/);
});

test('sessions lists a transcript with its span, owner turns and models', () => {
  const [s] = sessions(fixture());
  assert.strictEqual(s.id, 'abcd1234');
  assert.strictEqual(s.owner, 2, 'the /scope and the reply; not the notification');
  assert.deepStrictEqual(s.models, ['opus-5-5']);
  assert.strictEqual(sessions(fixture(), '2026-12-01').length, 0, '--since filters');
});

test('timeline shows owner turns and key calls with their context', () => {
  const lines = timeline(path.join(fixture(), 'abcd1234-0000.jsonl'));
  assert.ok(lines.some(l => /^OWNER 10:02:00 As recommended/.test(l)));
  assert.ok(lines.some(l => /10:00:05 1000k AskUserQuestion Tier/.test(l)));
  assert.ok(lines.some(l => /250k Skill build 7/.test(l)));
});

test('windows prices the main session at the cuts, then each subagent, with images and calls over 200k', () => {
  const ws = windows(path.join(fixture(), 'abcd1234-0000.jsonl'), ['2026-11-20T11:00:00Z']);
  assert.deepStrictEqual(ws.map(w => [w.label.split(' ')[0], w.calls]), [['main', 2], ['main', 1], ['sub', 1]]);
  assert.strictEqual(ws[0].cost.toFixed(2), '0.25', '1M + 250k Opus reads');
  assert.strictEqual(ws[0].over200, 2, 'both calls read over 200k');
  assert.strictEqual(ws[1].images, 1);
  assert.strictEqual(ws[2].cost.toFixed(2), '0.10', 'Sonnet');
});

test('windows prices a call once when the main session and a subagent transcript both hold it (#9 §7)', () => {
  const dir = fixture();
  const dup = call('2026-11-20T10:03:30Z', [], SONNET);
  write(dir, 'abcd1234-0000/subagents/agent-1.jsonl', jsonl([call('2026-11-20T10:03:00Z', [], SONNET), dup, dup]));
  const ws = windows(path.join(dir, 'abcd1234-0000.jsonl'));
  assert.deepStrictEqual(ws.map(w => w.calls), [3, 2]);
});

test('the /trail skill lives in ProdHarnessConfig only, owner-started, and uses these tools', () => {
  const fs = require('fs');
  const skill = fs.readFileSync(path.join(__dirname, '..', '.claude', 'skills', 'trail', 'SKILL.md'), 'utf8');
  assert.ok(skill.startsWith('---') && skill.includes('name: trail'), 'frontmatter names it');
  assert.match(skill, /disable-model-invocation: true/);
  for (const s of ['trail.cjs sessions', 'trail.cjs timeline', 'trail.cjs windows', 'trail.cjs facts', 'runs.js', 'never a replacement string',
    'What could this run have done without?', '"seen once"', '#11 §17'])
    assert.ok(skill.includes(s), s);
  assert.ok(!fs.existsSync(path.join(__dirname, '..', 'harness', '.claude', 'skills', 'trail')), 'not installed in the projects');
});

test('a project is named by its initials or its name', () => {
  assert.match(projectDir('TIMC', 'X'), /ThisIsMatheusCastro$/);
  assert.match(projectDir('InvoiceMe', 'X'), /InvoiceMe$/);
  assert.throws(() => projectDir('nope', 'X'), /unknown project/);
});

// D28, #11 §41: what the next meta-analysis would otherwise count by hand.
const reply = (ts, id, content = 'ok') => ({ type: 'user', timestamp: ts, message: { content: [{ type: 'tool_result', tool_use_id: id, content }] } });
const withIds = (c, ...ids) => { c.message.content.forEach((b, i) => { b.id = ids[i]; }); return c; };
function runFixture() {
  const dir = path.join(tempDir('trail test '), 'P'), d = t => `2026-12-20T${t}Z`;
  write(dir, 'aaaa1111-0.jsonl', jsonl([
    owner(d('10:00:00'), '<command-name>/scope</command-name> <command-args>7</command-args>'),
    withIds(call(d('10:05:00'), [['ExitPlanMode', { plan: '# Plan: #7\nBefore review: run the eval\n' }]], OPUS, 100e3), 'x1'),
    reply(d('10:25:00'), 'x1'),
  ]));
  write(dir, 'bbbb2222-0.jsonl', jsonl([
    owner(d('11:00:00'), 'continue 7'),
    withIds(call(d('11:01:00'), [['Skill', { skill: 'build', args: '7' }]], OPUS, 80e3), 'b1'),
    reply(d('11:21:00'), 'b1'),
    withIds(call(d('11:22:00'), [['Skill', { skill: 'review', args: '7' }]], OPUS, 90e3), 'c1'),
    call(d('11:30:00'), [['Bash', { command: 'node .claude/scripts/handoff-check.cjs --ci 9 abcdef1' }]], OPUS, 210e3),
    { type: 'queue-operation', timestamp: d('11:50:00') },
    owner(d('11:50:00'), '1 fix'),
    call(d('11:55:00'), [['Bash', { command: 'gh pr ready 9' }]], OPUS, 220e3),
    owner(d('12:15:00'), '<command-name>/close</command-name> <command-args>7</command-args>'),
    call(d('12:16:00'), [['Bash', { command: 'node .claude/scripts/close.cjs 7' }]], OPUS, 225e3),
  ]));
  write(dir, 'bbbb2222-0/subagents/agent-1.jsonl', jsonl([
    call(d('11:05:00'), [['Bash', { command: 'python3 x.py' }]], SONNET, 60e3), reply(d('11:05:01'), 'p1', 'bash: python3: command not found'),
    call(d('11:10:00'), [['Bash', { command: 'git add -A && git commit -m "feat: x (#7)"' }]], SONNET, 70e3),
    call(d('11:18:00'), [['Bash', { command: 'git log --grep commit; git commit -m y' }]], SONNET, 95e3),
  ]));
  write(dir, 'bbbb2222-0/subagents/agent-1.meta.json', JSON.stringify({ agentType: 'builder' }));
  return { dir, run: { issue: 7, sessions: [{ id: 'aaaa1111', start: 'A' }, { id: 'bbbb2222', start: 'B' }] } };
}

test('facts reads a run\'s shape from its transcripts: plan, contexts, waits and the owner\'s share (D28, #11 §41)', () => {
  const { dir, run } = runFixture();
  const log = [
    { tool: 'handoff-check', kind: 'plan', file: '.harness/work/7/plan.md', result: 'valid', chars: 900 },
    { tool: 'handoff-check', kind: 'plan', file: '.harness/work/77/plan.md', result: 'valid', chars: 5 },
    { tool: 'handoff-check', kind: 'plan', file: '.harness/work/7/plan.md', result: 'invalid', chars: 6 },
  ];
  const f = facts(run, dir, log);
  assert.deepStrictEqual(f.planChars, ['# Plan: #7\nBefore review: run the eval\n'.length, 900]);
  assert.strictEqual(f.beforeReview, 'run the eval');
  assert.strictEqual(f.reviewOpensK, 210);
  assert.deepStrictEqual([f.closeGapMin, f.closeFresh], [21, false]);
  assert.deepStrictEqual(f.ownerMinutes, { plan: 20, review: 40 }, 'the accept and both G2 waits, though a queue line shares the message\'s time');
  assert.deepStrictEqual(f.minutes, { plan: 25, build: 22, review: 53, close: 1 });
  assert.deepStrictEqual(f.crossed200, { block: 'review', at: '2026-12-20T11:30:00Z' });
  assert.deepStrictEqual(f.builderAtCommitsK, [70, 95]);
  assert.strictEqual(f.missingRuntime, 1);
});

test('mechanics prices each call once, under the step it does, and first calls only for main sessions (D28)', () => {
  const { dir, run } = runFixture();
  const m = mechanics([run], () => dir), row = name => m.rows.find(r => r.name === name);
  assert.strictEqual(row('handoff and plan checks').calls, 1);
  assert.strictEqual(row('marking ready').calls, 1);
  assert.strictEqual(row('close script').calls, 1);
  assert.strictEqual(row('a session\'s first call').calls, 2);
  assert.ok(m.rows.reduce((x, r) => x + r.cost, 0) < m.total);
});
