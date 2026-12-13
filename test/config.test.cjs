'use strict';
// Static checks on what gets installed: settings.json, the project configs, and the §5.2 size budgets.

const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { HARNESS } = require('./helpers.cjs');
const { validateConfig } = require('../harness/.claude/lib/harness.cjs');

const read = rel => fs.readFileSync(path.join(HARNESS, rel), 'utf8');
const tokens = text => Math.ceil(text.length / 4); // the budget's own rule of thumb (§5.2)

const frontmatter = text => {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!m) return null;
  return Object.fromEntries(m[1].split(/\r?\n/).map(l => l.match(/^([\w-]+):\s*(.*)$/)).filter(Boolean).map(x => [x[1], x[2]]));
};

test('settings.json: valid JSON, every hook runs an existing script through node, every handler has a timeout', () => {
  const s = JSON.parse(read('settings.json'));
  const events = { PostToolUse: 1, Stop: 1, PreToolUse: 1, SessionStart: 1 };
  for (const [event, n] of Object.entries(events)) {
    const handlers = s.hooks[event].flatMap(g => g.hooks);
    assert.strictEqual(handlers.length, n, event);
    for (const h of handlers) {
      assert.strictEqual(h.type, 'command');
      assert.strictEqual(h.command, 'node', 'exec form, no shell (§6.1)');
      assert.ok(Number.isFinite(h.timeout) && h.timeout > 0, `${event} needs a timeout`);
      const script = h.args[0].replace('${CLAUDE_PROJECT_DIR}/.claude/', '');
      assert.ok(fs.existsSync(path.join(HARNESS, script)), `${script} exists`);
    }
  }
  assert.strictEqual(s.model, 'opus', 'D28, #11 §16: the app has no opusplan, and the main session is Opus throughout');
  assert.strictEqual(s.effortLevel, 'high', 'D13');
  assert.strictEqual(s.env.CLAUDE_CODE_SUBAGENT_MODEL, 'sonnet', 'D14');
  assert.strictEqual(s.showClearContextOnPlanAccept, true, 'D3');
});

test('settings.json: the Stop gate\'s timeout exceeds the slowest project\'s fast checks', () => {
  const stop = JSON.parse(read('settings.json')).hooks.Stop[0].hooks[0].timeout;
  for (const p of fs.readdirSync(path.join(__dirname, '..', 'projects'))) {
    const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'projects', p, 'harness.json'), 'utf8'));
    const worst = cfg.checks.fast.reduce((a, c) => a + (c.timeoutSec || 120), 0);
    assert.ok(stop > worst + 30, `${p}: Stop timeout ${stop}s vs fast checks up to ${worst}s`);
  }
});

test('settings.json: pushes to either default-branch name, force pushes and merges are denied', () => {
  const deny = JSON.parse(read('settings.json')).permissions.deny;
  for (const r of ['Bash(git push * main)', 'Bash(git push * master)', 'Bash(git push --force *)', 'Bash(gh pr merge *)'])
    assert.ok(deny.includes(r), r);
});

test('project harness.json files are valid and name their required CI checks', () => {
  for (const p of fs.readdirSync(path.join(__dirname, '..', 'projects'))) {
    const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'projects', p, 'harness.json'), 'utf8'));
    assert.doesNotThrow(() => validateConfig(cfg), p);
    assert.ok(cfg.requiredCiChecks.length > 0, `${p} requiredCiChecks`);
  }
});

test('reviewOnReady is gone (D27, #9 §30 X5)', () => {
  // C11 (D26) removed BabyBuddyHelper's CI reviewer after 5 runs without a comment; D27 removes the support.
  const base = { defaultBranch: 'main', checks: { fast: [], full: [] } };
  assert.throws(() => validateConfig({ ...base, reviewOnReady: { workflow: 'r.yml' } }), /removed in D27/);
  for (const p of fs.readdirSync(path.join(__dirname, '..', 'projects')))
    assert.strictEqual(JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'projects', p, 'harness.json'), 'utf8')).reviewOnReady, undefined, p);
  assert.ok(!read('skills/review/SKILL.md').includes('reviewOnReady'));
});

test('CLAUDE.md template is within the 3k-token budget (§5.2)', () => {
  const t = tokens(read('CLAUDE.md'));
  assert.ok(t <= 3000, `CLAUDE.md ≈ ${t} tokens`);
});

test('each skill has frontmatter and a body within 2.5k tokens (§5.2)', () => {
  for (const s of ['route', 'scope', 'build', 'review', 'close', 'layout-epic']) {
    const text = read(`skills/${s}/SKILL.md`);
    const fm = frontmatter(text);
    assert.ok(fm && fm.name === s && fm.description, `${s} frontmatter`);
    const t = tokens(text);
    assert.ok(t <= 2500, `${s} ≈ ${t} tokens`);
  }
  // Only the owner starts an issue, through /route; /route then starts scope or close itself (D27, #9 §1; D28, #11 §29).
  assert.strictEqual(frontmatter(read('skills/route/SKILL.md'))['disable-model-invocation'], 'true');
  for (const s of ['scope', 'close', 'layout-epic', 'build', 'review'])
    assert.strictEqual(frontmatter(read(`skills/${s}/SKILL.md`))['disable-model-invocation'], undefined, `${s} can be started by /route or the workflow`);
  const route = read('skills/route/SKILL.md');
  for (const step of ['`/scope <n> [small]`', '`/close <n> epic`', '.harness/work/<n>/route.md'])
    assert.ok(route.includes(step), `route names ${step}`);
  for (const s of ['route', 'scope', 'build', 'review', 'close']) assert.doesNotMatch(read(`skills/${s}/SKILL.md`), /light lane|layout-epic|Lane:/i, `${s}: both left /route in D28`);
});

test('agents pin their models and can\'t edit files (D13, D14, §7.2)', () => {
  const expect = { 'red-team': 'opus', surveyor: 'sonnet' };
  for (const [name, model] of Object.entries(expect)) {
    const fm = frontmatter(read(`agents/${name}.md`));
    assert.strictEqual(fm.name, name);
    assert.strictEqual(fm.model, model);
    assert.strictEqual(fm.effort, 'high');
    assert.match(fm.disallowedTools, /Edit/);
    assert.match(fm.disallowedTools, /Write/);
  }
});

test('the handoff and plan templates in the skills pass handoff-check\'s own rules', () => {
  const { checkPlan } = require('../harness/.claude/scripts/handoff-check.cjs');
  const scope = read('skills/scope/SKILL.md');
  const planTemplate = scope.match(/```markdown\r?\n([\s\S]*?)```/)[1]; // a Windows checkout with autocrlf has CRLF
  // Every section the checker requires appears in the template the skill teaches.
  for (const s of ['Scope (decided at G1)', 'Facts checked / corrected', 'Acceptance criteria', 'Sub-phases',
    'Rejected approaches', 'Invariants to preserve', 'Docs likely to go stale', 'Out of scope'])
    assert.ok(planTemplate.includes(`## ${s}`), `plan template has ## ${s}`);
  const build = read('skills/build/SKILL.md');
  for (const s of ['Commits', 'Checks', 'Deviations from the plan', 'Decisions made inside the plan\'s latitude',
    'Docs', 'Open questions for G2', 'Known gaps / risks'])
    assert.ok(build.includes(`## ${s}`), `handoff template has ## ${s}`);
  assert.ok(typeof checkPlan === 'function');
});

test('working state lives in .harness/work/, outside .claude/ (V0, F-V0-1)', () => {
  // Claude Code treats every file under .claude/ as sensitive: writes there are refused headless and prompt the
  // owner each time in the app, even with an allow rule. The plan, acks and handoff are written there all the time.
  const { workDir } = require(path.join(HARNESS, 'lib', 'harness.cjs'));
  const root = path.resolve('repo');
  assert.strictEqual(path.relative(root, workDir(root)), path.join('.harness', 'work'));
  for (const skill of ['scope', 'build', 'review', 'close']) {
    const text = fs.readFileSync(path.join(HARNESS, 'skills', skill, 'SKILL.md'), 'utf8');
    assert.doesNotMatch(text, /\.claude\/work/, `${skill} still points at .claude/work`);
  }
});

test('Block B runs forked on the Sonnet builder, gated on SubagentStop (D12, research/06)', () => {
  // A skill's `model:` doesn't switch the main session (V1, #97); a forked skill runs on its agent's model.
  const fm = frontmatter(read('skills/build/SKILL.md'));
  assert.deepStrictEqual([fm.context, fm.agent, fm.background, fm.model], ['fork', 'builder', 'false', undefined]);
  for (const s of ['scope', 'review', 'close']) assert.strictEqual(frontmatter(read(`skills/${s}/SKILL.md`)).context, undefined, `${s} runs in the session`);
  const builder = frontmatter(read('agents/builder.md'));
  assert.deepStrictEqual([builder.name, builder.model, builder.effort], ['builder', 'sonnet', 'high']);
  assert.strictEqual(builder.disallowedTools, undefined, 'the builder edits files');
  // H2 must run on SubagentStop, matched to the builder: a frontmatter Stop hook didn't fire in the fork (check 3).
  const sub = JSON.parse(read('settings.json')).hooks.SubagentStop;
  assert.strictEqual(sub.length, 1);
  assert.strictEqual(sub[0].matcher, 'builder');
  assert.deepStrictEqual(sub[0].hooks.map(h => h.args[0].split('/').pop()), ['check-gate.cjs', 'finish-guard.cjs']);
  const body = read('skills/build/SKILL.md');
  assert.match(body, /foreground/);
  assert.match(body, /QUESTION: <the question>/);
});

test('Auto-fix is off from the handoff to the merge, though the fork has no PR tools (Evidence/research/06, check 8)', () => {
  // In #135 Auto-fix was switched on during Block B and stayed on until Block C, because the fork has no app tools.
  assert.ok(read('skills/build/SKILL.md').includes('MAIN SESSION: turn off Auto-fix for <PR url> if it is on.'));
  const review = read('skills/review/SKILL.md');
  const step1 = review.slice(review.indexOf('## 1.'), review.indexOf('## 2.'));
  const first = step1.split(/\r?\n/).find(l => l.startsWith('- '));
  assert.ok(first.includes('Auto-fix) is on for the PR, turn it off'), 'it comes first in step 1');
  // Only the fork reads the build skill; in #72 the main session got the line and left Auto-fix on (Evidence/research/08).
  const workflow = read('CLAUDE.md').split('## Workflow')[1].split('\n## ')[0];
  assert.ok(workflow.includes('`MAIN SESSION:` line, do what it says'), 'the main session is told to act on the line');
});

test('a local edit to a project\'s installed harness.json is ported back here, when the clone is local (Evidence/research/08)', () => {
  // A plan may change a project's checks (#72 added api-test). The change must come back here, or the next install
  // refuses the local edit, and the source silently describes checks the project no longer has. A file still as the
  // last install wrote it is fine even when the source has moved on: that is an install not yet run, not drift.
  const lfHash = f => require('crypto').createHash('sha256').update(fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n')).digest('hex');
  for (const p of fs.readdirSync(path.join(__dirname, '..', 'projects'))) {
    const claude = path.join(__dirname, '..', '..', p, '.claude');
    const installed = path.join(claude, 'harness.json');
    if (!fs.existsSync(installed)) continue;
    const manifest = JSON.parse(fs.readFileSync(path.join(claude, 'harness-manifest.json'), 'utf8'));
    if (lfHash(installed) === manifest.files['.claude/harness.json']) continue;
    const source = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'projects', p, 'harness.json'), 'utf8'));
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(installed, 'utf8')), source, `${p}: port .claude/harness.json back to projects/${p}/`);
  }
});

test('each project\'s own skills are docs, so stale-docs flags them (D21a, research/08)', () => {
  // In #72 guardrails-review was given a line that went stale in #73, and the docs list didn't name it.
  const { matchesGlob } = require('../harness/.claude/lib/harness.cjs');
  const harnessSkills = fs.readdirSync(path.join(HARNESS, 'skills'));
  let checked = 0; // a project may have no skills of its own yet (ThisIsMatheusCastro at install)
  for (const p of fs.readdirSync(path.join(__dirname, '..', 'projects'))) {
    const dir = path.join(__dirname, '..', 'projects', p);
    const cfg = JSON.parse(fs.readFileSync(path.join(dir, 'harness.json'), 'utf8'));
    const install = fs.existsSync(path.join(dir, 'install.json')) ? JSON.parse(fs.readFileSync(path.join(dir, 'install.json'), 'utf8')) : {};
    const skills = new Set(install.redTeamSkills || []);
    const local = path.join(__dirname, '..', '..', p, '.claude', 'skills');
    const vendored = Object.keys(install.vendoredSkills || {});
    if (fs.existsSync(local)) for (const s of fs.readdirSync(local)) if (!harnessSkills.includes(s) && !vendored.includes(s)) skills.add(s);
    checked += skills.size;
    for (const s of skills)
      assert.ok(cfg.docs.some(g => matchesGlob(`.claude/skills/${s}/SKILL.md`, g)), `${p}: .claude/skills/${s}/SKILL.md is in docs`);
    for (const s of [...harnessSkills, ...vendored])
      assert.ok(!cfg.docs.some(g => matchesGlob(`.claude/skills/${s}/SKILL.md`, g)), `${p}: the harness's own ${s} skill stays out of docs`);
  }
  assert.ok(checked > 0, 'some project has skills of its own, so this test checks something');
});

test('on the Small tier the fork writes a handoff and the main session runs review on Opus (D22, research/09)', () => {
  // #134: Small said "no handoff file", so the finish guard blocked the fork; and "continue in this session with
  // review" ran G2 inside the Sonnet fork. Both tiers now hand off, and only the main session runs review.
  const build = read('skills/build/SKILL.md');
  const exit = build.slice(build.indexOf('5. **Handoff'), build.indexOf('## Never'));
  assert.ok(exit.startsWith('5. **Handoff, on both tiers:**'), 'the handoff step is not Standard-only');
  assert.doesNotMatch(build, /no handoff file/i);
  assert.ok(exit.includes("Don't run `review` yourself"));
  assert.ok(exit.includes('MAIN SESSION: run the review skill for #<n> now, in this session.'), 'one line for both tiers (D28)');
  const review = read('skills/review/SKILL.md');
  const step1 = review.slice(review.indexOf('## 1.'), review.indexOf('## 2.'));
  assert.ok(step1.includes('**Both tiers:**') && step1.includes('--verify-head'), 'Small binds the review to the handoff SHA too');
  assert.doesNotMatch(step1, /\*\*Small:\*\*/);
  assert.match(frontmatter(review).description, /main session runs it when the forked build returns/);
  // The finish guard needs no Small exception: a handoff now exists on both tiers.
  assert.doesNotMatch(fs.readFileSync(path.join(HARNESS, 'hooks', 'finish-guard.cjs'), 'utf8'), /small/i);
});

test('the build updates the docs a change makes untrue, even when the plan narrows the files (D21b)', () => {
  // #73's plan allowed only NODEAPI/tests/, so a stale skill line was deferred and needed a second PR (#127).
  const docs = read('skills/build/SKILL.md').split('4. **Docs:**')[1].split('5. **Commit**')[0];
  assert.ok(docs.includes('even when the plan limits the files'), 'the docs step overrides a narrowed file list');
  assert.ok(docs.includes('Docs'), 'the change is listed in the handoff');
});

test('only the scope skill briefs the surveyor, and only with a Survey (D23, ProdHarnessConfig#1)', () => {
  // The pilot briefed it only in Block A. The forked builder is already Sonnet in a fresh context,
  // and the red-team reads the full diff, so the Block B and C roles went.
  for (const skill of ['build', 'review', 'close']) {
    assert.doesNotMatch(read(`skills/${skill}/SKILL.md`), /surveyor/, `${skill} briefs the surveyor`);
  }
  const scope = read('skills/scope/SKILL.md');
  assert.match(scope, /brief the `surveyor` with a \*\*Survey\*\*/);
  // C6 (D26): two analyses found no saving from a survey when the issue names its files.
  assert.ok(scope.includes('When the issue names its files, read them yourself, narrowly, on either tier (D23, D26).'));
  const surveyor = read('agents/surveyor.md');
  assert.match(frontmatter(surveyor).description, /only by the scope skill/);
  assert.doesNotMatch(surveyor, /\*\*Read\*\*|Change summary|Block B|Block C/);
});

test('the D24 trials are wired into scope, build and review (research/10)', () => {
  const scope = read('skills/scope/SKILL.md');
  assert.ok(scope.includes('**The smallest complete change:**'), 'T1 is a standing rule (D26)');
  assert.match(scope, /Never cut validation at trust boundaries, error handling, security or accessibility/);
  assert.match(scope, /changes the UI:\*\* its check is the app driven through the platform's built-in UI automation, reading the UI tree and measurements first, with a screenshot only where a criterion needs the picture: the browser pane for a web app; for a Windows desktop app, PowerShell `UIAutomationClient`/);
  const build = read('skills/build/SKILL.md');
  assert.match(build, /`frontend-design` skill if it has one\./);
  assert.doesNotMatch(build + scope, /\(T[1-7]\b|T[1-7], /, 'no trial labels left (D26)');
  const review = read('skills/review/SKILL.md');
  const brief = review.slice(review.indexOf('## 2.'), review.indexOf('## 3.'));
  // D26: T4 is a standing part of the brief; T5 is dropped (0 findings the red-team missed, in 4 runs; research/13).
  assert.ok(brief.includes('**Error-handling lens,**'), 'the error-handling lens is part of the red-team brief');
  assert.doesNotMatch(review, /security-review|T5|T4/);
  assert.ok(review.includes('`red-team`, `red-team (error lens)`'), 'each finding names its source');
  assert.ok(fs.existsSync(path.join(__dirname, '..', 'Evidence', 'research', '13-d25-meta-analysis.md')), 'the analysis it points at exists');
});

test('D26: scope plans what G1 adds, asks less, and drafts before planning (research/13)', () => {
  const scope = read('skills/scope/SKILL.md');
  assert.ok(scope.includes('`git fetch` and `git status -sb`'), 'E11: a stale checkout is named before planning (#155)');
  assert.ok(scope.includes('moving one between dependency groups is fine'), 'E10 (#9)');
  // E4 moved into /route in D27 (#9 §1): scope sends an issue that needs a draft there.
  assert.ok(scope.includes('stop and say to run `/route <n>`'), 'E4 (#34), through /route');
  assert.ok(read('skills/route/SKILL.md').includes('ends in an approved file'), 'E4 in /route');
  assert.ok(read('CLAUDE.md').includes('Every issue starts with `/route <n> [small]`'), '/route in the template');
  assert.ok(scope.includes('is a question of its own') && scope.includes('confirming or lowering it goes in the plan'), 'E8 (#13, #157)');
  assert.ok(scope.includes('"reproduce first"'), 'E11 (#155)');
  for (const s of ['deferred as a follow-up is a step', 'every item it governs is checked against it', 'drafts the matching check in the project\'s red-team skill'])
    assert.ok(scope.includes(s), `E6: ${s}`);
});

test('D27: build and review: amend condenses, CI that never starts, no UI in the builder, G2 fixes by size, quoted wording (#9 §2, §3, §6, §14, §16, §23, §26)', () => {
  const build = read('skills/build/SKILL.md'), review = read('skills/review/SKILL.md');
  assert.ok(review.includes('condense the done sub-phases to their commits') && review.indexOf('condense the done') < review.indexOf('Validate it with'), '§2: review condenses before --plan (G2 finding 1)');
  assert.ok(build.includes('**If the required jobs haven\'t started 10 minutes after the push**'), '§6: #52\'s stuck CI');
  assert.ok(build.includes('each wait stays within the cache\'s lifetime') && build.includes('Never close, reopen or re-run'), '§6: #52\'s 7–10 minute polls');
  assert.ok(!build.includes('--record'), 'X6: no stale-docs.md');
  assert.ok(build.includes('no screenshots, browser pane, emulator or UIAutomation'), '§8 and §23');
  assert.ok(review.includes('code fixes of a few lines in one or two files') && review.includes('multi-file code fixes'), '§26');
  assert.ok(review.includes('quoted in full inside its decision') && review.includes('committed in this PR, word for word'), '§14 and §16');
  assert.ok(read('CLAUDE.md').includes('rewrite the handoff\'s `PR head` line and run `handoff-check … --verify-head`'), '§3: beside the MAIN SESSION line');
});

test('D27: bash-guard is wired; close keeps Auto-fix off and needs no earlier context; the template names the runtime and the background rule (#9 §11, §25, §28)', () => {
  const s = JSON.parse(read('settings.json'));
  const pre = s.hooks.PreToolUse.flatMap(g => g.hooks).map(h => h.args[0]);
  assert.ok(pre.some(a => a.endsWith('/bash-guard.cjs')) && !pre.some(a => a.endsWith('/quiet.cjs')));
  const close = read('skills/close/SKILL.md');
  assert.ok(close.includes('**A PR this skill opens**') && close.includes('**Work from the PR, the work folder and memory only**'));
  const claude = read('CLAUDE.md');
  assert.ok(claude.includes('Scripting runtime: <') && claude.includes('never end a turn waiting on one you expected to finish in seconds'));
});

test('D27: scope checks what lies outside the repo, rules against the red-team skill, an unused dependency\'s removal, and ui-check\'s scope (#9 §13, §15, §21, §27)', () => {
  const scope = read('skills/scope/SKILL.md');
  assert.ok(scope.includes('**Anything outside the repo the plan depends on**'), '§13: #66\'s mail alias, #63\'s production variable');
  assert.ok(scope.includes('It is also checked against the project\'s red-team skill'), '§15: #66 and #67\'s bubble rule');
  assert.ok(scope.includes('removing one the code no longer uses, when the dependency graph\'s diff shows nothing else moving'), '§21: BBH #169');
  assert.ok(scope.includes('**Name what `ui-check` covers:**'), '§27: UI runs cost $11.14 against $5.16 (research/16)');
  assert.ok(scope.includes('If `/route` started this session\'s scope, don\'t send it back'), '§1: no route ping-pong');
});

test('D27: an Epic close is one command, audit first, fixes in place (#9 §12; research/13, #11, #26)', () => {
  const close = read('skills/close/SKILL.md');
  assert.ok(close.includes('**4 (nothing to clean up):**') && close.includes('run one knowledge audit now'));
  assert.ok(close.includes('**Fix the picked doc and rule findings in place:**') && close.includes('invoke the `build` skill for <n>'));
  assert.ok(close.includes('without asking. Don\'t audit again') && close.includes('ask the owner whether to run the audit'));
  assert.ok(close.includes('if `audit.md` exists, an earlier run audited; use its findings') && close.includes('**No picks**'), 'an audit runs once, and a close with no picks finishes');
  assert.ok(read('CLAUDE.md').includes('is one command, `/close <n> epic`'));
});

test('D26: G2 fixes are built by the forked builder, and Auto-fix stays off (research/13)', () => {
  const review = read('skills/review/SKILL.md');
  const step5 = review.slice(review.indexOf('## 5.'), review.indexOf('## Never'));
  // E1: on D25 the review session made its fixes on Opus at 120–200k (#27 $2.09, #155 $4.75).
  assert.ok(step5.includes('append `### <k>. G2 fixes`') && step5.includes('invoke the `build` skill with `<n> amend`'));
  assert.ok(step5.includes('Rename `handoff.md` to `handoff-<k>.md`'), 'the finish guard waits for a new handoff');
  const build = read('skills/build/SKILL.md');
  assert.ok(build.includes('MAIN SESSION: run the narrow re-review for #<n> (review step 5).'));
  // E2: set_monitor was denied on 6 of 13 runs, so Auto-fix stayed on.
  assert.ok(JSON.parse(read('settings.json')).permissions.allow.includes('mcp__ccd_pr__set_monitor'));
  assert.ok(review.includes('Turn it off again after each push of yours and before the ready-to-merge note'));
  // E5: #30 handed off "CI: pass" with Lint never run; #28 posted a detail the plan forbade, then edited it.
  assert.ok(build.includes('`handoff-check --verify-head` checks them by name'));
  assert.ok(build.includes('**Before posting anything**') && build.includes('never edited: GitHub keeps the edit history'));
  // E8. E9's known failures were removed in D27 (#9 §30 X2).
  assert.ok(!step5.includes('known-failures'));
  assert.ok(step5.includes('as a note with a recommendation, not as a question'));
});

test('vendored skills are pinned, licensed and kept out of docs (D24)', () => {
  for (const p of fs.readdirSync(path.join(__dirname, '..', 'projects'))) {
    const dir = path.join(__dirname, '..', 'projects', p);
    const f = path.join(dir, 'install.json');
    const vendored = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')).vendoredSkills || {} : {};
    for (const [name, v] of Object.entries(vendored)) {
      assert.match(v.commit, /^[0-9a-f]{40}$/, `${p}/${name} is pinned to a commit`);
      assert.ok(v.source.includes(v.commit), `${p}/${name}: the source URL names the pinned commit`);
      const skill = path.join(dir, 'vendor', 'skills', name);
      assert.ok(fs.existsSync(path.join(skill, 'SKILL.md')), `${p}/${name} has its SKILL.md`);
      assert.ok(fs.readdirSync(skill).some(x => /^LICEN[SC]E/i.test(x)), `${p}/${name} ships its license`);
      // Policy: no third-party scripts or hooks come in with a vendored skill.
      assert.ok(!fs.readdirSync(skill, { recursive: true }).some(x => /\.(c?js|mjs|sh|ps1|cmd|exe|py)$/i.test(x)), `${p}/${name} ships no scripts`);
    }
  }
});

test('D25 and D26: the UI check runs on its own agent on safe data, and the owner answers by number (research/11)', () => {
  const claude = read('CLAUDE.md'), workflow = claude.split('## Workflow')[1].split('\n## ')[0];
  // C1: #149 and #151 ran the UI check in the Opus main session ($1.42 and $2.73), and #151 wrote to the owner's data.
  // D26 (E7) then moved it out of the builder too: it took #140's builder to 259k and #34's to 222k.
  assert.ok(workflow.includes("the fork can't reach the app's PR tools. The UI check runs in `review`, on the `ui-check` agent."));
  const scope = read('skills/scope/SKILL.md');
  assert.ok(scope.includes('The `ui-check` agent runs it in Block C, at the handed-off SHA, on either tier (D26); not the builder, and never the main session.'));
  assert.ok(scope.includes('Never plan a write to the owner\'s data, even one undone afterwards.'));
  const build = read('skills/build/SKILL.md');
  assert.ok(build.includes('**A UI check isn\'t yours:** `review` runs it on the `ui-check` agent'));
  const ui = frontmatter(read('agents/ui-check.md'));
  assert.deepStrictEqual([ui.name, ui.model, ui.effort], ['ui-check', 'sonnet', 'high']);
  assert.match(ui.disallowedTools, /Edit/);
  assert.match(ui.disallowedTools, /Write/);
  const review = read('skills/review/SKILL.md');
  assert.ok(review.slice(review.indexOf('## 2.'), review.indexOf('## 3.')).includes('brief the `ui-check` agent in the background too'));
  assert.ok(read('agents/ui-check.md').includes("**Never write to the owner's data,**"));
  // D27 (#9 §23, §24, §27): the UI tree first, screenshots to files, a budget, the plan's scope, a narrow re-check.
  const uiAgent = read('agents/ui-check.md');
  for (const s of ['**Read the UI tree and measurements first**', '**Screenshots go to files, not into your context.**', '3 for each `Check:` line', 'Check those, and no more', '**narrow re-check**', 'Images read: <n> of <total>'])
    assert.ok(uiAgent.includes(s), s);
  // C3: on 5 of 5 Standard runs "continue <n>" read before building; on #139 it waited for a go.
  assert.ok(workflow.includes('"continue <n>" means: invoke `build` for <n> at once.'));
  // C4's required frontend-design line was removed in D27 (#9 §30 X4); C5: #149 kept Small after 5 decisions.
  assert.ok(!scope.includes('frontend-design: used for'));
  assert.ok(scope.includes('**Then check the tier again (D25),**'));
  // C8: on #139 a follow-up question went unanswered and had to be asked again.
  // D28 (#11 §19): #115's separate numbering gave a finding and its decision two numbers.
  assert.ok(review.includes('### Decisions for you') && review.includes('a finding\'s under the finding\'s number, any other under a letter'));
});

test('D28: the review starts by itself unless the plan names an owner step (#11 §27, §16, §30)', () => {
  const scope = read('skills/scope/SKILL.md'), build = read('skills/build/SKILL.md'), review = read('skills/review/SKILL.md'), claude = read('CLAUDE.md');
  const line = 'Before review: none | <the step only the owner can do>';
  assert.ok(scope.match(/```markdown\r?\n([\s\S]*?)```/)[1].includes(line), 'the line handoff-check asks for is in the template');
  const step6 = build.slice(build.indexOf('6. **Then stop.'), build.indexOf('## Never'));
  for (const s of ['**`none`:**', '**A step:**', '**No such line:**']) assert.ok(step6.includes(s), s);
  assert.ok(claude.includes('It starts by itself when the plan says `Before review: none`'));
  for (const [name, text] of Object.entries({ scope, build, review, claude })) assert.doesNotMatch(text, /\/model opus|opusplan/, name);
  assert.ok(review.includes('their step before the review went to a second round, or they pasted a full log'), 'a trigger the session can see, not a token count');
  assert.ok(claude.includes('### <k>. Added scope') && build.includes('`Added scope`'), '§38: the same name on both sides, which handoff-check exempts');
});

test('D28: after G2, one CI wait, and a re-review only where a fix can do harm (#11 §9, §15, §31, §42)', () => {
  const review = read('skills/review/SKILL.md'), step5 = review.slice(review.indexOf('## 5.'), review.indexOf('## Never'));
  assert.ok(step5.includes('**Decide where each approved item goes before building any of them') && step5.includes('any new scope the owner adds, whatever its size'));
  assert.ok(step5.includes('handoff-check.cjs --ci <pr>') && step5.includes("Don't rewrite the handoff"));
  for (const s of ['after `build <n> amend`', 'scored 7 or more, is blocking, or has no score', 'scored 6 or under and none is blocking', 'only doc and rule text'])
    assert.ok(step5.includes(s), s);
  assert.ok(step5.includes('**`ui-check` re-runs narrow in two cases only:**'));
  assert.ok(step5.includes('stale-docs.cjs --staged'), '§28: what replaced the hook, for code committed here');
});

test('D28: no step is left for a /close that has none (#11 §11, §24, §32)', () => {
  const scope = read('skills/scope/SKILL.md'), review = read('skills/review/SKILL.md'), close = read('skills/close/SKILL.md'), build = read('skills/build/SKILL.md');
  for (const [name, text] of Object.entries({ scope, review })) assert.ok(text.includes('`/close` has no docs step outside an Epic close'), name);
  assert.ok(scope.includes('## Launch (run by /close <n>)') && build.includes("**A `## Launch` section isn't yours:**"));
  const launch = close.indexOf('**A launch comes first'), script = close.indexOf('node .claude/scripts/close.cjs');
  assert.ok(launch > 0 && launch < script, 'the script deletes the plan, so the launch runs before it');
  assert.ok(close.includes("it doesn't approve them"), 'a planned promotion still needs the owner\'s yes');
  assert.ok(review.includes('within the hour') && review.includes('a trial'));
});

test('D28: ui-check uses the kit and keeps its files in its scratch area (#11 §5, §25, §40)', () => {
  const ui = read('agents/ui-check.md'), review = read('skills/review/SKILL.md');
  for (const s of ['node .claude/scripts/ui-kit.cjs up <sha>', '.claude/scripts/ui-page.cjs', '**Keep every file you make inside your scratch area', "report its path; don't delete it"]) assert.ok(ui.includes(s), s);
  assert.ok(review.includes('image total: 3 for each `Check:` line') && review.includes('any file it reports outside its scratch area'));
  assert.ok(JSON.parse(read('settings.json')).permissions.allow.includes('Bash(node .claude/scripts/ui-kit.cjs *)'));
  // The site's kit stands in for playwright.config.ts's fake settings; a real one must never get in.
  const site = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'projects', 'ThisIsMatheusCastro', 'harness.json'), 'utf8')).ui;
  for (const [k, v] of Object.entries(site.env)) assert.match(v, /placeholder|^1$/, k);
});

test('D28: decisions in one reply, tested fixes, and standard terms (#11 §8, §23, §39)', () => {
  const scope = read('skills/scope/SKILL.md');
  assert.ok(scope.includes('More go in one numbered message') && scope.includes('never take it as a yes'));
  assert.ok(read('skills/route/SKILL.md').includes('Recommend only a fix you tested, or mark it "untested"') && scope.includes("hasn't been run"));
  assert.ok(scope.includes("say not to take it: the plan isn't saved"), '§33');
  assert.ok(read('CLAUDE.md').includes('10. Write to the owner in precise technical terms:'));
});
