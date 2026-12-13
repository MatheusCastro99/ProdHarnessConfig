# 02. Skills and agents

The workflow is six skills and four subagents, all in `harness/.claude/`. A skill is the block's instructions; an agent is a model with its own context and tools that a skill briefs.

## Skills

| Skill | How it starts | Runs in |
|---|---|---|
| [`route`](../harness/.claude/skills/route/SKILL.md) | The owner types `/route <n> [small]`; only the owner starts an issue | The main session |
| [`scope`](../harness/.claude/skills/scope/SKILL.md) | `/route`, or `/scope <n> [small]` | The main session, in plan mode |
| [`build`](../harness/.claude/skills/build/SKILL.md) | The approved plan's step 0, or "continue <n>" after `/clear` | A fork, on the `builder` agent (`context: fork`) |
| [`review`](../harness/.claude/skills/review/SKILL.md) | The main session when the build returns and the plan says `Before review: none`; otherwise after the owner's step. Also `/review <n>` | The main session, on Opus, never the fork |
| [`close`](../harness/.claude/skills/close/SKILL.md) | `/close <n> [epic]` after merging, in the review session within the hour or in a fresh one; `/route` starts it on an Epic | The main session |
| [`layout-epic`](../harness/.claude/skills/layout-epic/SKILL.md) | `/layout-epic <n>` | The main session |

### `route`: where every issue starts

It reads the issue and its work folder (not the code) and picks one route: scope now, draft first, audit first, diagnose first, or the Epic close. It states the tier it expects with its reason, writes `route.md` when the route has more than one step, and starts the first step itself. Drafting, auditing and diagnosing run in its session, change no project source, and end in an approved file for `/scope`. A diagnosis names the check it tested and the result, and recommends only fixes it tested, or marks one "untested".

### `scope`: Block A

1. Reads the issue and its comments (`gh issue view <n> --comments`), and says so if the checkout isn't on an up-to-date default branch.
2. Checks the tier against Small's criteria and recommends one.
3. Surveys: reads the files the issue names itself, and briefs the `surveyor` only for code it doesn't know, or when the survey is the work. It doesn't read code broadly, because everything read stays in the context until the clear.
4. Puts each open decision to the owner as 2–3 options with one recommended, all at once: up to four in one dialog, more in one numbered message. A value the owner has to type is a question of its own. It also settles what comes before the review. Rechecks the tier when the answers grew the work.
5. Writes `.harness/work/<n>/plan.md` in the fixed shape, and runs `handoff-check.cjs <plan> --plan` until it passes.
6. Presents the full plan for G1.

Rules it applies while planning:
- **Every sub-phase has a check:** a named check from `harness.json`, an automated observable, or "manual" with the reason it can't be automated.
- **The smallest complete change:** for each sub-phase, take the first of: not needed; already in the codebase; the standard library or platform; an installed dependency; new code. Validation, error handling, security and accessibility are never cut.
- **A UI check:** a sub-phase that changes the UI is checked by driving the app (the browser pane for a web app, Windows UI Automation for a desktop app), reading the UI tree first, on throwaway data or read-only. The plan names its scope (pages, platforms, widths, font scales) for the owner to trim at G1. The `ui-check` agent runs it in `review`.
- **Outside the repo:** anything the plan depends on outside it (DNS, a service setting, a host's env var) is checked before G1, or becomes sub-phase 1.
- **What G1 adds is planned:** a deferred follow-up is a step with its own criterion; a rule G1 writes is checked against every item it governs and against the project's red-team skill; a new or changed ADR comes with a draft check for that skill.
- **`frontend-design`:** if the project has that skill, a UI sub-phase plans its design with it.
- **The plan's size:** over 12,000 characters it passes with a note that no trim is needed; over 20,000 it fails.
- **A stale doc line** is fixed in a sub-phase, or named for the owner or the Epic's close. `/close` has no docs step outside an Epic close.
- **The accept:** if the app offers to clear the context with it, the owner shouldn't take it: the plan isn't saved that way.

### `build`: Block B

1. Stops if `BLOCKED` exists. Posts the plan to the issue once. Creates the branch `<type>/<n>-<short-name>`.
2. For each sub-phase: implements it, runs its check through `check.cjs`, runs `stale-docs.cjs --staged` and updates each flagged doc that is now wrong (the rest go in the handoff as "left unchanged"), and commits once (`<type>: <summary> (#<n>)`). It never looks at the app itself: no screenshots, browser pane, emulator or UIAutomation.
3. Runs the `full` check, pushes, opens a **draft** PR, and waits for CI on the pushed head (`gh pr checks --watch`). If the required jobs haven't started 10 minutes after the push, it hands off BLOCKED on CI.
4. Writes the handoff, validates it with `handoff-check.cjs --verify-head` (which also checks each `requiredCiChecks` job by name), searches it for anything the plan says never to quote, and posts it to the issue.
5. Ends with the line the plan's `Before review:` calls for: `MAIN SESSION: run the review skill`, or the owner's step to ask for first.

With `<n> amend`, it builds only the sub-phase added after G1 (condensing the done ones if the plan is over its 20k ceiling). After `G2 fixes` it ends with `MAIN SESSION: run the narrow re-review`; `Added scope`, from before the review, ends as in step 5.

The fork can't ask the owner, so it ends with `QUESTION:` when the plan doesn't cover something (see [01](01-workflow.md#when-it-stops)). The finish guard sends it back if it tries to return without a handoff, `BLOCKED` or a question.

### `review`: Block C

1. Turns off PR monitoring (Auto-fix) with `set_monitor` if it's on, and again after each push. If the owner's rounds before the review filled the session, it writes them into the handoff and asks for a `/clear` first. Then it refuses a handoff that `handoff-check.cjs --verify-head` rejects: invalid, `BLOCKED`, or a PR head that moved since the handoff.
2. Briefs the `red-team` in the background with the goal, the PR and the SHA, and the constraints (including the docs the handoff left unchanged), adding the error-handling lens when the change touches error handling. When the plan has a UI sub-phase, it briefs the `ui-check` agent beside it, with the plan's UI scope and a total image budget.
3. Collects the PR's comments meanwhile, then triages every finding, comment and result of the owner's own step: reachable today? does it affect users? is the fix worth it? Each gets a recommendation and a source.
4. Sends the G2 report, with every open decision once under its number or letter, and any proposed rule, ADR or skill wording quoted in full.
5. After the owner decides: makes doc and rule fixes, and code fixes of a few lines in one or two files, itself, and sends multi-file code fixes and new scope to the forked builder (`build <n> amend`); runs at most **one** narrow re-review, when the fixes call for it (see [01](01-workflow.md#g2-fixes)); replies to each PR comment; waits for CI once on the final head, confirms it with `handoff-check.cjs --ci`, and marks the PR ready. Anything after the decisions that needs no change is a note, not a question. Then the owner merges, and runs `/close`.

### `close`: Block D

1. If the plan has a `## Launch` section, runs its steps first, in a fresh session, asking before each promotion or tag.
2. Runs `close.cjs <n>`, which deletes the branch and working files only when it can prove that's safe (see [03](03-hooks-and-scripts.md#close-s2)). Exit 4 means nothing to clean up, as on an Epic's issue before its docs pass. It works from the PR, the work folder and memory only, and turns Auto-fix off on any PR it opens.
3. Condenses the memory notes that mention the issue: keeps the outcome, follow-ups and lessons, drops the step-by-step.
4. On `epic`: the whole close, in one command run twice (see [01](01-workflow.md#an-epics-close)): the knowledge audit, the owner's picks fixed in place as a Small docs pass, then the cleanup after the merge. On an Epic's issue closed without `epic`, it asks.

### `layout-epic`

It reads the Roadmap and the previous Epic's issues, asks roadmap questions only (phases, order, milestones, which are Small), drafts the Epic and its phase issues in the project's format, and creates them on the owner's yes, linked as sub-issues. It doesn't edit the repo: Roadmap changes go into phase n.0's issue.

## Agents

| Agent | Model | Tools | Briefed by | Returns |
|---|---|---|---|---|
| [`builder`](../harness/.claude/agents/builder.md) | Sonnet, effort high | All (it implements) | Only the `build` skill, as its fork | A handoff, `BLOCKED`, or a `QUESTION:` |
| [`red-team`](../harness/.claude/agents/red-team.md) | Opus, effort high | Read-only: Read, Grep, Glob, Bash for inspection (no Edit or Write) | `review` (and once more for the re-review); `close` on an epic | A verdict and scored findings |
| [`surveyor`](../harness/.claude/agents/surveyor.md) | Sonnet, effort high | Read-only, the same as the red-team | `scope` only, for unfamiliar code | Facts with `file:line`, and gaps, never file contents; at most 60 lines |
| [`ui-check`](../harness/.claude/agents/ui-check.md) | Sonnet, effort high | Everything but Edit and Write: it drives the app, never the owner's data | `review`, when the plan has a UI sub-phase; `/route` for a UI audit | Pass or fail per UI check, what it covered, and the screenshots it saved; it reads the UI tree first, and at most the image total in its brief (3 for each `Check:` line) |

- **The red-team reviews one commit.** If the PR head isn't the SHA it was given, that is its only finding. It scores each finding (Priority = Severity + Confidence + Impact − Fix cost, each 1–5), drops anything at 3 or below, and marks security, data-integrity and correctness findings blocking whatever their score.
- **A project can preload skills into the red-team,** such as its own review guidelines, with `redTeamSkills` in `install.json` (see [05](05-installer.md#installjson)).
- **`ui-check` starts a web app with the kit** when `harness.json` has a `ui` field: it serves exactly the commit under review from a copy outside the repo (see [03](03-hooks-and-scripts.md#ui-kit-s6)). Every file it makes stays in its scratch area.
- **The main session's model** comes from `settings.json`: `opus` at effort high (D28; `opusplan` did nothing in the app), and `CLAUDE_CODE_SUBAGENT_MODEL=sonnet` for any subagent that doesn't name one.

## Former trials

D24 ran five trials; D25 and D26 judged them ([research/13](../Evidence/research/13-d25-meta-analysis.md) §6). The smallest complete change (T1), the error-handling lens (T4), the UI check (T6) and `frontend-design` (T7) are standing rules now, described above; D27 dropped T7's required plan line (research/18). The built-in `security-review` (T5) was dropped: in 4 runs it found nothing the red-team missed. A project can still run it on request.

## Design record

- [OPTIMIZATION_PLAN.md](../Evidence/OPTIMIZATION_PLAN.md) §4 (the blocks) and §7 (models and subagents).
- [research/06](../Evidence/research/06-forked-build-plan.md) (the forked build), [research/10](../Evidence/research/10-trials.md) (the trial register), [research/11](../Evidence/research/11-meta-analysis.md) §5–6 and [research/13](../Evidence/research/13-d25-meta-analysis.md) §5–6 (subagents and trials, measured).
