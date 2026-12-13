'use strict';
// S3 handoff-check: templates §5.4–5.5, BLOCKED (F5), PR-head binding (F3), plan rules (F10, F14, D18).

const test = require('node:test');
const assert = require('node:assert');
const { harnessRepo, write, run } = require('./helpers.cjs');

const CONFIG = {
  defaultBranch: 'main',
  checks: { fast: [], full: [], 'api-smoke': [] },
  requiredCiChecks: ['build'],
};

const HEAD = 'a1b2c3d4e5f60718293a4b5c6d7e8f9012345678';

const handoff = (over = {}) => {
  const f = {
    status: 'READY', head: HEAD, ci: 'pass',
    checks: 'check fast → pass (12 tests)\nNot verifiable here: none',
    deviations: 'none', ...over,
  };
  return `# Handoff: #42 → Review
Status: ${f.status}
Plan: .harness/work/42/plan.md (issue comment: https://github.com/o/r/issues/42#c1) · Branch: feat/42-thing · PR: https://github.com/o/r/pull/7 (draft)
PR head: ${f.head} · CI on that head: ${f.ci}
## Commits
${HEAD.slice(0, 7)} feat: thing (#42)
## Checks
${f.checks}
## Deviations from the plan
${f.deviations}
## Decisions made inside the plan's latitude
none
## Docs
Updated: Docs/API.md. Script-flagged but left unchanged: none
## Open questions for G2
none
## Known gaps / risks
none
`;
};

const plan = (over = {}) => {
  const f = { tier: 'Standard', phases: ['### 1. Add the thing\n- Files: src/a.cs\n- Change: add it\n- Check: check fast'], rejected: 'Caching in memory — loses data on restart', ...over };
  return `# Plan: #42 Add the thing · Tier: ${f.tier}
Before review: none
0. Invoke the \`build\` skill before anything else.
## Scope (decided at G1)
Add the thing, nothing else.
## Facts checked / corrected
none
## Acceptance criteria
- [ ] the thing exists
## Sub-phases
${f.phases.join('\n')}
## Rejected approaches
${f.rejected}
## Invariants to preserve
The public API stays as it is.
## Docs likely to go stale
Docs/API.md
## Out of scope
Everything else.
`;
};

// The fake answers `pr view` with the head and `pr checks` with the given jobs (exit 8 if any isn't passing, as gh does).
const fakeGh = (dir, head, checks = [{ name: 'build', state: 'SUCCESS', bucket: 'pass' }]) => ({ HARNESS_GH: write(dir, 'fake-gh.cjs', `
  const checks = ${JSON.stringify(checks)};
  if (process.argv[3] === 'checks') { process.stdout.write(JSON.stringify(checks)); if (checks.some(c => c.bucket !== 'pass')) process.exit(8); }
  else process.stdout.write(${JSON.stringify(JSON.stringify({ headRefOid: head }))});`) });

function check(text, args = [], env = {}, setup = () => {}) {
  const dir = harnessRepo(CONFIG);
  setup(dir);
  write(dir, 'doc.md', text);
  return run('scripts/handoff-check.cjs', ['doc.md', ...args], { cwd: dir, env: typeof env === 'function' ? env(dir) : env });
}

test('a complete READY handoff is valid', () => {
  const r = check(handoff());
  assert.strictEqual(r.code, 0, r.out);
});

test('a missing or empty section is invalid', () => {
  const r = check(handoff().replace(/## Docs\n[^\n]*\n/, '## Docs\n\n'));
  assert.strictEqual(r.code, 1);
  assert.match(r.out, /"## Docs" is empty/);
  const r2 = check(handoff().replace(/## Open questions for G2\nnone\n/, ''));
  assert.match(r2.out, /missing section "## Open questions for G2"/);
});

test('the Checks section must say what isn\'t verifiable', () => {
  const r = check(handoff({ checks: 'check fast → pass' }));
  assert.strictEqual(r.code, 1);
  assert.match(r.out, /Not verifiable here/);
});

test('READY with failing or missing CI is invalid when CI checks are required', () => {
  assert.match(check(handoff({ ci: 'fail' })).out, /needs CI to pass/);
  assert.match(check(handoff({ ci: 'none' })).out, /needs CI to pass/);
});

test('Status: BLOCKED is refused (F5)', () => {
  const r = check(handoff({ status: 'BLOCKED' }));
  assert.strictEqual(r.code, 3);
  assert.match(r.out, /REFUSED: Status is BLOCKED/);
});

test('a BLOCKED marker on disk refuses even a READY handoff (F5)', () => {
  const r = check(handoff(), [], {}, d => write(d, '.harness/work/42/BLOCKED', 'check fast failed 3 times'));
  assert.strictEqual(r.code, 3);
  assert.match(r.out, /BLOCKED exists/);
});

test('--verify-head passes when the PR head is the handed-off SHA (F3)', () => {
  const r = check(handoff(), ['--verify-head'], d => fakeGh(d, HEAD));
  assert.strictEqual(r.code, 0, r.out);
});

test('--verify-head refuses when the PR head moved (F3)', () => {
  const moved = 'ffffffffffffffffffffffffffffffffffffffff';
  const r = check(handoff(), ['--verify-head'], d => fakeGh(d, moved));
  assert.strictEqual(r.code, 3);
  assert.match(r.out, /PR head moved/);
  assert.ok(r.out.includes(moved));
});

test('--verify-head fails when a required CI job didn\'t run or didn\'t pass on the head (D26, #30)', () => {
  const lintOnly = [{ name: 'lint', state: 'SUCCESS', bucket: 'pass' }];
  const r = check(handoff(), ['--verify-head'], d => fakeGh(d, HEAD, lintOnly));
  assert.strictEqual(r.code, 1, r.out);
  assert.match(r.out, /not passing or not run: build/);
  const failing = [{ name: 'build', state: 'FAILURE', bucket: 'fail' }];
  assert.match(check(handoff(), ['--verify-head'], d => fakeGh(d, HEAD, failing)).out, /not passing or not run: build/);
});

test('a handoff over the 2k-token budget is invalid', () => {
  const r = check(handoff({ deviations: 'x'.repeat(9000) }));
  assert.strictEqual(r.code, 1);
  assert.match(r.out, /budget is 8000/);
});

test('a plan over 12k characters is valid with a warning; over 20k it is invalid (D27, #9 §30 X3)', () => {
  const long = n => plan().replace('## Out of scope\n', `## Out of scope\n${'x'.repeat(n)}\n`);
  const warned = check(long(13000), ['--plan']);
  assert.strictEqual(warned.code, 0, warned.out);
  assert.match(warned.out, /plan is valid \(\d+ characters, over the 12000 target; no trim needed\)/, 'D28, #11 §1: #79 trimmed a valid plan');
  assert.doesNotMatch(check(plan(), ['--plan']).out, /target/);
  const over = check(long(21000), ['--plan']);
  assert.strictEqual(over.code, 1);
  assert.match(over.out, /the budget is 20000/);
  assert.match(over.out, /condense the done sub-phases to their commits/, 'G2 finding 1: the message says what to condense');
});

test('a UI sub-phase no longer has to name frontend-design (D27, #9 §30 X4)', () => {
  const withSkill = dir => write(dir, '.claude/skills/frontend-design/SKILL.md', '---\nname: frontend-design\n---\n');
  const ui = plan({ phases: ['### 1. A\n- Files: src/pages/InvoicePage.jsx\n- Change: a\n- Check: check fast'] });
  assert.strictEqual(check(ui, ['--plan'], {}, withSkill).code, 0);
});

test('a complete plan is valid', () => {
  const r = check(plan(), ['--plan']);
  assert.strictEqual(r.code, 0, r.out);
});

test('a plan without "Rejected approaches" is invalid (F10)', () => {
  const r = check(plan().replace(/## Rejected approaches\n[^\n]*\n/, ''), ['--plan']);
  assert.strictEqual(r.code, 1);
  assert.match(r.out, /Rejected approaches/);
});

test('a Small-tier plan has exactly one sub-phase (D18)', () => {
  const two = ['### 1. A\n- Files: a\n- Change: a\n- Check: check fast', '### 2. B\n- Files: b\n- Change: b\n- Check: check fast'];
  const r = check(plan({ tier: 'Small', phases: two }), ['--plan']);
  assert.strictEqual(r.code, 1);
  assert.match(r.out, /exactly one sub-phase/);
  assert.strictEqual(check(plan({ tier: 'Standard', phases: two }), ['--plan']).code, 0);
  // A G2 fixes sub-phase that review appends (D26) doesn't count toward Small's one.
  const fixes = [two[0], '### 2. G2 fixes\n- Files: a\n- Change: fix 1\n- Check: check fast'];
  assert.strictEqual(check(plan({ tier: 'Small', phases: fixes }), ['--plan']).code, 0);
  // Nor does scope the owner adds before the review (D28, #11 §38).
  const added = [two[0], '### 2. Added scope\n- Files: a\n- Change: a label\n- Check: check fast'];
  assert.strictEqual(check(plan({ tier: 'Small', phases: added }), ['--plan']).code, 0);
});

test('a sub-phase check must name a defined check, or give a reason for being manual (F14)', () => {
  const unknown = check(plan({ phases: ['### 1. A\n- Files: a\n- Change: a\n- Check: check nope'] }), ['--plan']);
  assert.match(unknown.out, /check "nope" isn't defined/);
  const noReason = check(plan({ phases: ['### 1. A\n- Files: a\n- Change: a\n- Check: manual'] }), ['--plan']);
  assert.match(noReason.out, /manual check needs a reason/);
  const withReason = check(plan({ phases: ['### 1. A\n- Files: a\n- Change: a\n- Check: manual — the layout only shows on a device'] }), ['--plan']);
  assert.strictEqual(withReason.code, 0, withReason.out);
  const defined = check(plan({ phases: ['### 1. A\n- Files: a\n- Change: a\n- Check: check api-smoke'] }), ['--plan']);
  assert.strictEqual(defined.code, 0, defined.out);
});

test('a plan says what comes before the review (D28, #11 §27)', () => {
  const missing = check(plan().replace('Before review: none\n', ''), ['--plan']);
  assert.strictEqual(missing.code, 1);
  assert.match(missing.out, /missing "Before review: none"/);
  assert.strictEqual(check(plan().replace('Before review: none', 'Before review:'), ['--plan']).code, 1, 'an empty line is not an answer');
  assert.strictEqual(check(plan().replace('Before review: none', 'Before review: run the eval with your key'), ['--plan']).code, 0);
});

// The fake for --ci also answers `api`: `api` maps a route's start to its output, or to null for a failure.
const ciGh = (dir, { head = HEAD, checks = [{ name: 'build', state: 'SUCCESS', bucket: 'pass' }], api = {} } = {}) => ({ HARNESS_GH: write(dir, 'fake-gh.cjs', `
  const [a, b] = process.argv.slice(2), checks = ${JSON.stringify(checks)}, api = ${JSON.stringify(api)};
  if (a === 'api') {
    const key = Object.keys(api).find(k => b.startsWith('repos/{owner}/{repo}/' + k));
    if (!key || api[key] === 404) { console.error('gh: Not Found (HTTP 404)'); process.exit(1); }
    if (api[key] === null) { console.error('gh: server error (HTTP 502)'); process.exit(1); }
    process.stdout.write(JSON.stringify(api[key]));
  } else if (b === 'checks') { process.stdout.write(JSON.stringify(checks)); if (checks.some(c => c.bucket !== 'pass')) process.exit(8); }
  else process.stdout.write(JSON.stringify({ headRefOid: ${JSON.stringify(head)}, baseRefName: 'main' }));`) });

const ci = (opts, sha = HEAD, config = CONFIG) => {
  const dir = harnessRepo(config);
  return run('scripts/handoff-check.cjs', ['--ci', '7', sha], { cwd: dir, env: ciGh(dir, opts) });
};

test('--ci binds the wait to the pushed commit and the required jobs (D28, #11 §15)', () => {
  const upToDate = { 'compare/': 0 };
  const ok = ci({ api: upToDate }, HEAD.slice(0, 8));
  assert.strictEqual(ok.code, 0, ok.out);
  assert.match(ok.out, /CI passed on a1b2c3d4, the PR's head; the branch is up to date with main/);
  // GitHub dropped a push: the old head still shows its old, passing checks.
  const dropped = ci({ head: 'f'.repeat(40), api: upToDate });
  assert.strictEqual(dropped.code, 3, dropped.out);
  assert.match(dropped.out, /REFUSED: the PR is at f{40}, not a1b2/);
  for (const checks of [[{ name: 'lint', state: 'SUCCESS', bucket: 'pass' }], [{ name: 'build', state: 'PENDING', bucket: 'pending' }], []]) {
    const r = ci({ checks, api: upToDate });
    assert.strictEqual(r.code, 1, JSON.stringify(checks) + r.out);
    assert.match(r.out, /not passing or not run on a1b2c3d\w+: build/);
  }
  const unnamed = ci({ api: upToDate }, HEAD, { ...CONFIG, requiredCiChecks: undefined });
  assert.strictEqual(unnamed.code, 2, 'with no list, "passed" would be a claim about jobs nobody named');
  for (const sha of ['', 'main']) assert.strictEqual(ci({ api: upToDate }, sha).code, 2, 'a branch name is not a commit');
});

test('--ci says whether a branch behind its base must catch up, and says so when it can\'t tell (D28, #11 §22)', () => {
  const note = api => { const r = ci({ api }); assert.strictEqual(r.code, 0, r.out); return r.out; };
  const classic = 'branches/main/protection';
  assert.match(note({ 'compare/main...': 2, 'rules/branches/main': true }), /2 commit\(s\) behind main, and main requires an up-to-date branch/);
  assert.match(note({ 'compare/': 2, 'rules/': false, [classic]: true }), /requires an up-to-date branch/, 'classic protection');
  assert.match(note({ 'compare/': 2, 'rules/': false, [classic]: 404 }), /main doesn't require it to catch up/);
  assert.match(note({ 'compare/': 2, 'rules/': null }), /couldn't read whether/);
  assert.match(note({ 'compare/': 2, 'rules/': false, [classic]: null }), /couldn't read whether/);
  assert.match(note({ 'compare/': null }), /couldn't compare the branch with main/);
});
