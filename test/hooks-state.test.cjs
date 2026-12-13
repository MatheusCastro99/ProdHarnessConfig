'use strict';
// H5 session-state (D3, F4).

const test = require('node:test');
const assert = require('node:assert');
const { harnessRepo, write, commitAll, run } = require('./helpers.cjs');

function repo() {
  const dir = harnessRepo({ defaultBranch: 'main', checks: { fast: [], full: [] } });
  commitAll(dir, 'base');
  return dir;
}

const session = (dir, source = 'startup') => {
  const r = run('hooks/session-state.cjs', [], { cwd: dir, input: JSON.stringify({ hook_event_name: 'SessionStart', source }) });
  return r.stdout ? JSON.parse(r.stdout).hookSpecificOutput.additionalContext : '';
};

test('H5: reports a plan in progress, a ready handoff, and BLOCKED', () => {
  const dir = repo();
  assert.strictEqual(session(dir), '', 'no work: nothing printed');
  write(dir, '.harness/work/42/plan.md', '# Plan');
  assert.match(session(dir), /Plan for #42 in progress/);
  write(dir, '.harness/work/42/handoff.md', '# Handoff: #42\nStatus: READY\n');
  assert.match(session(dir), /Handoff for #42 ready; next is \/review 42, or \/close 42 once the PR is merged/);
  write(dir, '.harness/work/42/BLOCKED', 'check: fast\nexit: 1\n');
  assert.match(session(dir), /#42 is BLOCKED on fast → owner decision/);
});

test('H5: at startup it reports the plan and never tells the session to build; after /clear it hands on to Block B', () => {
  const dir = repo();
  write(dir, '.harness/work/42/plan.md', '# Plan');
  const startup = session(dir, 'startup');
  assert.doesNotMatch(startup, /invoke/);
  assert.match(startup, /only when the owner asks/);
  assert.match(session(dir, 'clear'), /Plan for #42 accepted → Block B: invoke the build skill/);
  const r = run('hooks/session-state.cjs', [], { cwd: dir, input: '' });
  assert.doesNotMatch(JSON.parse(r.stdout).hookSpecificOutput.additionalContext, /invoke/, 'no input counts as startup');
});

test('H5: a ready handoff names the owner\'s step when the plan has one before the review (D28, #11 §27)', () => {
  const dir = repo();
  write(dir, '.harness/work/42/handoff.md', '# Handoff: #42\nStatus: READY\n');
  write(dir, '.harness/work/42/plan.md', '# Plan: #42 · Tier: Standard\nBefore review: run the eval with your key\n');
  assert.match(session(dir), /next is the owner's step \(run the eval with your key\), then \/review 42/);
  write(dir, '.harness/work/42/plan.md', '# Plan: #42 · Tier: Standard\nBefore review: none\n');
  assert.match(session(dir), /next is \/review 42/);
});

test('H5: a state report is logged like the other hooks (#4)', () => {
  const dir = repo();
  write(dir, '.harness/work/42/plan.md', '# Plan');
  session(dir, 'clear');
  const lines = require('fs').readFileSync(require('path').join(dir, '.harness/work/hooks.log'), 'utf8').trim().split('\n').map(JSON.parse);
  assert.deepStrictEqual(lines.map(l => [l.tool, l.source, l.lines]), [['session-state', 'clear', 1]]);
});
