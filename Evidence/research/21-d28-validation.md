# R21: Validating D28

Started 2026-12-13. This is the log of the runs after D28, judged against ProdHarnessConfig#11 §1–§42 and the targets in [research/20](20-d27-meta-analysis.md) §11. D28 is built but not installed yet: each project's reinstall PR goes here when it merges. Every run is priced by [scripts/runs.js](scripts/runs.js) from [scripts/runs.json](scripts/runs.json), at list price, and the transcripts stay out of git. `/trail` writes it.

**Before installing:** the owner accepts one plan on a scratch issue in the app, to see whether it offers to clear the context (#11 §33). If it does, saving the plan at that accept comes back as its own change, and would also save the `continue` turn.

## Criteria tracker

The targets: Standard (UI) below $12.80 and 11 turns; Standard (code) below $10.77 and 12.5 turns, read beside $7.49; Small (code) below $7.81 and at most 6 turns; Small (docs) at most $6.11 and 4.5 turns; the harness's off-path turns at most 1 a run, and fewer in all than D27's 22 to 25; no main session over 200k from a harness cause. Read each group with each project's own median.

| Change | What counts | Runs so far |
|---|---|---|
| §27 The review starts by itself | The `Before review` line; any owner message between the build's return and G2; an owner change at G2, with its cost. Two runs planned as `none` that need a second full review bring the stop back | |
| §28 No `docs-gate` | Stale doc lines found after the build, and who found them. One stale line from a session commit that reaches the default branch brings the report back | |
| §30 Clear before the review on a visible trigger | The context when the review opens, and the owner's rounds before it. Two Small runs over 200k from a harness cause bring the number back | |
| §31 The narrow `ui-check` | Each re-check run or skipped, with the reason. One UI fault found after a skip brings it back after every session code fix | |
| §32 Trial: `/close` in the review session | Trial and fresh closes apart, the gap, growth past 200k; every deletion and memory edit checked against the PR. Kept after five clean closes; one wrong deletion, wrong memory edit or late rewrite ends it | |
| §33 No clear-context accept | Any build that starts without a saved plan | |
| §35 No repeat of `fast` after a passed `full` | Any failure in CI that `fast` would have caught | |
| §5 The `ui-check` kit | `ui-check`'s cost on the first two runs against D27's, and its narrow re-check against its full one; any check done without the kit, and why | |
| §20, §22 "Update branch" and the close | Closes after an updated branch; any wrong statement about updating | |
| §25 The scratch area | Any file written outside it | |
| §15 One CI wait, no handoff rewrite | CI waits for each G2 answer; minutes against D28's own first runs | |
| §42 No re-review after Low code fixes | Each skip and the fixes it covered. One fault of priority 7 or above traced to a skip brings the re-review back | |
| §38 New scope goes through the builder | Each owner addition after G1, where it was built and its cost. Two one-line additions that cost a full amend bring back a size limit | |
| §39 More than four decisions in one message | Dialogs and messages at G1; any decision left out of the reply | |
| §40 The image total | Images read against the total, and the cost for each check | |
| §11 A launch runs from `/close` | Launches, where they ran, and whether each promotion had its own yes | |
| §41 What each run records | Fields left empty after five runs, to drop | |
| D27 §13, §21, §22 | No case, met, or missed | |
| Targets | See above | |

## Log

| Issue | Repo | Config | Tier | What happened |
|---|---|---|---|---|

## Runs

## Questions for the D28 meta-analysis

- **The escape pass (#11 §42), after 2027-01-01:** one pass over D27's runs and D26's deferred ones. Trace each production bug, later fix and Epic-audit finding to the PR that let it in. It settles whether §15's, §31's and §42's cuts hold, and whether §4 reopens.

## Candidates for the next pass

Carried over from [research/19](19-d27-validation.md), where each was seen once: R19-12, R19-26, R19-27, R19-29, R19-30, R19-33 and R19-36. One of them may be offered when a run here shows the same cause.

| Candidate | From | What |
|---|---|---|
