---
name: trail
description: Records a finished harness run in ProdHarnessConfig's research. Collects the issue, PR and transcripts, prices the blocks, writes runs.json and the validation log, evaluates the run against the current decision and targets, proposes candidates, tests and commits. Invoke as /trail <repo> <issue> [<issue> ...] after the owner reports a run closed.
argument-hint: <TIMC|IM|BBH> <issue> [<issue> ...]
disable-model-invocation: true
---

# Trail: record a finished run (D27, #9 §9; D28, #11 §41)

Arguments: `$ARGUMENTS`. A project (`TIMC`, `IM`, `BBH`) and one or more issue numbers, all closed. The owner's notes on the run, if any, come with the request: weigh them, and quote none of their personal details.

The current config and its validation log: the newest `Evidence/research/*-validation.md`, and the last config in `runs.json`'s `configs`.

## 1. Collect

- **The issue and its PR:** `gh issue view <n>` and `gh pr list --state all` in the project's repo, giving the files, additions, deletions and commits.
- **The sessions:** `node Evidence/research/scripts/trail.cjs sessions <repo> --since <the day before>`. Match them by their first message (`/route <n>`, `/scope <n>`, "continue <n>", `/review <n>`, `/close <n>`), plus any session started from one of them. A session that isn't part of the workflow stays out, or goes under `extra`.
- **Each session's timeline:** `trail.cjs timeline <repo> <id>`, to read the owner's turns, the dialogs, the stops and anything odd.
- **The blocks:** `trail.cjs windows <repo> <id> <cut ISO> ...`. Cut at the block boundaries (G1, the build's return, G2, the close) and around anything off the planned path.

## 2. Annotate

- **`runs.json`:** add the run with the current config, `tier`, `kind`, `ui` (its plan had a UI sub-phase checked by `ui-check`), its `sessions` with their `start`, any `trial` label, `pr`, `diff`, and a short `note`. Run `node Evidence/research/scripts/runs.js`; its total becomes `recorded.cost`.
- **Owner turns:** count the owner's own messages, one per dialog answer and one per plan accept. Notifications, hook output and `/clear` don't count. Split the ones off the planned path by cause: the owner, the harness, the environment or the project. **A turn is the harness's only if changing a harness step would remove it** (D28).
- **`facts` (D28):** `trail.cjs facts <repo> <issue>` prints what the transcripts show: the plan's size at G1 and after each amend, its `Before review` line, the context when the review opens, the gap to `/close` and whether it ran fresh, minutes per block with the owner's share, the block where the main session passed 200k, the builder's context at each commit, and missing-runtime errors. Add it to the run as `facts`, with what only a reader can judge:
  - `route`, and `routeDialog` when `/route` asked the owner to choose;
  - `offPath`: the turns by cause, `{ "owner": 0, "harness": 0, "environment": 0, "project": 0 }`;
  - `why200k`, when the main session passed 200k;
  - `usage`, only if the owner gave a reading. Never ask for one.
  After five runs, name any field nobody filled or read, to drop it.
- **The validation log:**
  - add the run to each criteria-tracker row it bears on;
  - add a log row;
  - add a Runs section with the block table (whose rows sum to `runs.js`'s total), the targets with the tier's medians, quality (findings by source), and numbered findings.

## 3. Evaluate

- Judge the run against each change of the current decision, and against its tier's targets.
- Say whether an open candidate, or a section of the next version's issue, would have changed the outcome.
- **What could this run have done without?** Name any step, rule or check that cost time, turns or money here and changed nothing: it found nothing, nothing read its output, or a later step repeated it. Weigh it against the runs where it did find something. A step that has earned nothing over several runs is a removal candidate (#11 §17).
- Number any new candidate `R<nn>-<k>` in the log's candidates table, with the evidence. Mark each one that would remove or replace a step, rule or check as a removal.
- **What may go to the next version's issue (#11 §17):** a candidate that removes or replaces something, one seen on two runs or more, or one that fixes a wrong result or a safety failure. Any other candidate is marked "seen once" in its row. It's offered to the owner only when a later run shows it again: then cite both runs, and drop "seen once".

## 4. Finish

- `npm test`, then commit, without pushing.
- Report to the owner:
  - the block table;
  - the targets;
  - the findings;
  - what the run could have done without;
  - the new candidates, with the removals first and the "seen once" ones marked.
- Ask whether to add each candidate that may go to the next version's issue. Only the owner takes one.

## Rules

- Transcripts and personal data stay out of git. Write nothing about what the owner looked up beyond what the run needs.
- An unfixed security finding goes to the owner, never into the log.
- Insert text with a replacer function (`s.replace(a, () => b)`) or a split and join, never a replacement string: `$` patterns in run text would expand.
- Write nothing to the project's repo, issues or memory.
