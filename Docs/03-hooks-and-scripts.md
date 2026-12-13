# 03. Hooks and scripts

The skills ask; the hooks and scripts enforce. Everything here is plain Node (CommonJS `.cjs`, no dependencies), reads the project's `.claude/harness.json`, and prints messages tagged `[harness <name>]`. Every hook and script logs one line per event to `.harness/work/hooks.log`, except while `HARNESS_CONFIG` is set (trying the checks before an install).

The hooks are wired in [`settings.json`](../harness/.claude/settings.json).
- **Always on:** the lint-on-edit and the Bash guard run in every session.
- **Only while an issue is active:** the check gate, the finish guard and the session-state line. An issue is active when `.harness/work/<n>/plan.md` exists; the most recently changed plan wins.

## Hooks

| Hook | Event | What it does | When it blocks |
|---|---|---|---|
| **H1** [`file-check`](../harness/.claude/hooks/file-check.cjs) | `PostToolUse` on `Edit\|Write` | Formats, then lints, the one file just edited, with the first `fileTools` entry whose glob matches | A lint error exits 2, so Claude sees it and fixes the file |
| **H2** [`check-gate`](../harness/.claude/hooks/check-gate.cjs) | `Stop`, and `SubagentStop` for the `builder` | Runs the `fast` check. Skips it when nothing changed since the last pass (a fingerprint of every non-ignored file, the config and the check scripts). A passed `full` run counts as one when it ran every `fast` command and left the tree as it was (D28) | Blocks the stop while `fast` fails. After 3 failures in a row, writes `BLOCKED` and lets the session stop so the owner decides. A failure that recurs is fixed at its source or made non-blocking in CI; D27 removed D26's known-failure exception |
| **H5** [`session-state`](../harness/.claude/hooks/session-state.cjs) | `SessionStart` on `startup\|clear` | Adds one line per active issue (up to 3): plan in progress, handoff ready (with the owner's step before the review, if the plan has one), or `BLOCKED`. After `/clear` with an approved plan, it says the next step is the build | Never |
| **H6** [`finish-guard`](../harness/.claude/hooks/finish-guard.cjs) | `SubagentStop` for the `builder` | Lets the forked build return only when a handoff exists, `BLOCKED` exists, or its last message has a `QUESTION:` line | Sends it back to work. After 3 tries it lets it return, with a message for the owner |
| **H7** [`bash-guard`](../harness/.claude/hooks/bash-guard.cjs) | `PreToolUse` on `Bash` | Looks for a `cat > <file>` with no heredoc, no input redirect and no pipe: with nothing to read, it waits on stdin forever (InvoiceMe #171 hung 24 minutes) | Denies that command, and says to use Write or a heredoc. Everything else passes |

Two rules every hook follows:
- **A broken hook is visible.** The check gate reports its own failure instead of passing silently.
- **Never edit a hook to make a check pass.** The project's CLAUDE.md says so, and the check gate's fingerprint includes its own source.

## Scripts

Run them with `node .claude/scripts/<name>.cjs`. `settings.json` pre-approves each of them.

### `check` (S5)

```
node .claude/scripts/check.cjs <fast|full|id> [--index <n>]
```

Runs a named check's commands from `harness.json` in order and stops at the first failure. Its exit code is the failing command's own (124 on a timeout), and it trims the output, so trimming never turns a failure into a pass. Every block runs checks through it.

### `stale-docs` (S1)

```
node .claude/scripts/stale-docs.cjs (--staged | --range <base>..<head>) [--record <issue>] [--fail]
```

Maps each changed code file to the docs that may now be wrong. A doc is any file matching `harness.json`'s `docs` globs. It is flagged when:
- `docmap` maps the file to it;
- it mentions the file's path;
- it mentions the file's name, unless the name is generic or under 4 characters;
- it mentions the file's directory.

Renames and deletions are flagged too. `build` runs it before every commit, and `review` before a code commit of its own. The hook that reported its list on every commit (H4, `docs-gate`) was removed in D28: none of its 37 reports in D27's main sessions led to a fix that nothing else had asked for. The harness doesn't use `--record` since D27; outside it, `--record <n>` appends the candidates to `.harness/work/<n>/stale-docs.md`, where an `ack: <doc> — <why>` line clears one for `--fail`. It is a list to review, not proof: drift that names no path is invisible to it. Exit 0, or 2 on an error. With `--fail` it exits 1 while a flagged doc is neither in the change nor acknowledged, so it can serve as a plain git pre-commit hook.

### `handoff-check` (S3)

```
node .claude/scripts/handoff-check.cjs <file> [--plan] [--verify-head]
node .claude/scripts/handoff-check.cjs --ci <pr> <sha>
```

- **With `--plan`:** validates a plan. It needs:
  - the first line with the issue and the tier;
  - a `Before review:` line, `none` or the owner's step;
  - every required section;
  - a check on every sub-phase;
  - exactly one sub-phase on Small, not counting one added after G1 (`G2 fixes`, `Added scope`);
  - at most 20,000 characters. Over 12,000 it passes with a note that no trim is needed.
- **Without it:** validates a handoff. It needs every section and a status. A READY handoff also needs CI to pass on the handed-off head; "none" is accepted only when the project has no `requiredCiChecks`.
- **`--verify-head`:** also checks that the PR's head is still the handed-off SHA, and that every `requiredCiChecks` job ran and passed on it, by name (`gh pr checks`). A required job that didn't run is not a pass.
- **`--ci`:** checks the same two things for a commit pushed after the review started, without a handoff (D28). It also says whether the branch is behind its base, and whether the base's rules then want it updated before the merge; what it can't read, it says it couldn't. A project with no `requiredCiChecks` gets an error, not a pass.
- **It fails closed:** anything it can't confirm is a problem.
- **Exit codes:** 0 valid, 1 invalid (problems listed), 3 refused (`BLOCKED`, or the head moved), 2 error.

### `close` (S2)

```
node .claude/scripts/close.cjs <issue> [--branch <name>] [--dry-run]
```

It deletes nothing it can't prove is safe. The PR must be `MERGED`, the working tree clean, and the merged PR's head must contain the local branch tip. They are usually the same commit; GitHub's "Update branch" puts the PR's head ahead, and a local commit the PR never had is an abort that says so (D28). Then it:
1. switches to the default branch and fast-forwards it;
2. deletes the local branch, with `-D` only because the PR head is proven to contain the tip (squash and rebase merges);
3. prunes remote-tracking refs;
4. removes `.harness/work/<n>/`;
5. removes `ui-check`'s copy of the app, unless a check is running there;
6. lists the Claude Code memory files that mention the issue, for the `close` skill to condense.

It prints a JSON report. Exit 0 done, 3 aborted for safety, 2 error, 4 nothing to clean up (no branch and no handoff for the issue, as on an Epic's issue before its docs pass).

### `ui-kit` (S6)

```
node .claude/scripts/ui-kit.cjs up <sha> | stop | remove
```

Runs a web app at one commit for `ui-check`, from `harness.json`'s [`ui`](04-harness-json.md#ui) field (D28). Before it, every check built this by hand.
- **`up`** makes a copy of the repo at `<sha>` in a scratch area under the OS temp folder, installs, builds and starts it, and prints the address. A second `up` at the same commit reuses the server or the build; a re-check at a new commit installs again only if a lock file changed.
- **It serves the commit asked for, or nothing.** It checks the copy's `HEAD` and that no tracked file changed. It refuses (exit 3) when something else already answers at the address, or when it is running another commit.
- **`stop`** stops only the servers it started, and keeps the copy for a re-check. A forgotten server stops by itself after 3 hours.
- **`remove`** deletes the scratch area. `close.cjs` does this too.
- **Exit codes:** 0 done, 1 a setup, build or start command failed (with its output), 2 error, 3 refused, 4 no `ui` field.

`ui-page.cjs` is the Playwright half, for projects that have Playwright: a check's script opens a page at a width and text scale, and reads the accessibility tree, element boxes and contrast, or saves a cropped screenshot. It opens only the app that `ui-kit` is running. Its header lists the calls. Without Playwright, `ui-check` uses the app's browser pane on the same address.

## Permissions

`settings.json` allows, without a prompt:
- the five scripts above (`ui-page.cjs` is a module, not a command);
- `git push origin …`;
- `gh pr create --draft`, `gh pr view`, `gh pr checks`;
- `gh issue view`, `gh issue comment`.

It denies:
- pushing to `main` or `master`;
- every force push;
- `gh pr merge`.

A deny rule beats an allow rule. Argument-matching rules are best-effort, though, so the real guarantee is server-side: a GitHub ruleset on the default branch that requires a PR and the `requiredCiChecks`, and blocks force pushes and deletion. Set it up once per repository (see [Get Started](../Onboard/GET_STARTED.md#3-protect-the-default-branch)).

## Design record

- [OPTIMIZATION_PLAN.md](../Evidence/OPTIMIZATION_PLAN.md) §6 (hooks, scripts, the push guard and the file layout) and §6.6 (the Claude Code features they depend on).
- [research/06](../Evidence/research/06-forked-build-plan.md) (H6 and the forked build).
