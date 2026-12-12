---
name: meta-analysis
description: Runs the meta-analysis of a harness version in ProdHarnessConfig. Prepares the data with scripts, runs the meta-analysis workflow (seven steps in sequence, about a dozen agents, each filing its work on disk as it goes), brings the draft and its triage to the owner, then writes research/<nn> and, at the owner's word, the next version's sections in the observations issue. Invoke as /meta-analysis [config] once the version's last run is recorded with /trail.
argument-hint: [config] [goals for the next version]
disable-model-invocation: true
---

# Meta-analysis: from a version's runs to the next version (#11 §17)

Arguments: `$ARGUMENTS`. An optional config (default: the last in `runs.json`'s `configs`) and optional goals for the next version, in the owner's words.

The meta-analysis closes a version: its runs, logged by `/trail` in a validation log, become a research document and the next version's sections, which the owner triages before anything is built. research/13 (D25) and research/16–18 (D26) are the precedents; this skill makes their method fixed. The analysis is a batch step: it runs once per version, after the runs and before the build.

## What it runs on

- **The task:** a version's 30-odd runs across three projects, its decision issue's changes, the owner's taken observations, the open candidates and questions, and the harness itself. The validation log alone is about 350k characters (about 90k tokens), more than one context can hold with everything else. So the reading is split: readers each take a slice in full and file structured records, and the judgment steps work from those records.
- **The main session:** a fresh session in this repo, in the desktop app, on Opus 5.5 at xhigh effort. If the session isn't on Opus, stop and ask the owner to switch. The main session prepares, launches, reads the drafts and runs the owner's gate. It never reads the validation log whole, and it keeps its own context under 200k.
- **The workflow** (`.claude/workflows/meta-analysis-run.js`) does the multi-agent part. Invoking this skill is the owner's opt-in to it. It runs seven steps in sequence, each starting only when the one before is complete (the readers run side by side, and so do the analysts): 13 agents for a version of D27's size (34 runs, ten open questions).

  | Step | Agents | Model and effort | What it does |
  |---|---|---|---|
  | Read | one per batch of runs (about 100k characters), and one for the tracker, the observations issue and the harness map | Sonnet, medium | Reading and structuring, not judging |
  | Analyse | two for the six dimensions (cost, turns, comparability; held, quality, yield), and one for every six parts of the rest (the candidates, then each open question) | Opus, xhigh | Each reads the runs once and takes its parts in turn |
  | Verify | one | Opus, high | A fresh reader of every claim: its numbers, its cause, its reach, and where two parts disagree |
  | Design | one | Opus, xhigh | One plan, read three ways: lightest first, then quality, then owner turns |
  | Challenge | one | Opus, xhigh | A fresh critic: judges each change, fills the gaps, settles the plan. One pass |
  | Write | one | Opus, xhigh | Both drafts, in one voice |
  | Check | one | Opus, high | The critic's new claims, then every figure in the drafts |

  **Why so few:** D27's version of this ran one agent per question. It finished 131 agents and started 277, for $490 at list price, against $344 for the 33 runs it studied. Half of that was agents cut off and started again. Every new agent pays to load the same evidence. The first round of design already had a form of every change in the final plan, and two more rounds (14 agents, and 30 more to fill gaps) mostly reworded it. Most of what the critics found was a missing verdict, which a script can list. Keep what a fresh pair of eyes is for (Verify, Challenge, Check), and add an agent only for that.

- **The record is on disk:** every agent writes its parts under `.meta-analysis/<config>/parts/`, one file per milestone, and files each with `meta-steps.cjs filed` as it finishes. The script checks the part and adds a line to `progress.md`, which the owner can open at any time. What is done is read from those files, so a cut-off run loses only the part in hand. It stays in files, not in an issue, because the repo is public and nothing goes to GitHub before the owner's gate.
- **Numbers come from scripts:** `runs.js` re-prices every run from its transcripts, and `meta.cjs` turns that and the log into the manifest, the medians and the harness's sizes. Agents cite those figures. They never compute a median.

## 1. Before you start

- **Every run of the version is recorded:** compare `runs.json`'s runs for the config with the log's Runs sections, and ask the owner about any closed issue since the last `/trail`. A run recorded only in the log (a trial with no local transcripts, like BBH #195) is fine. Name it.
- **Git is clean on `main`,** and `npm test` passes.
- **Settle the inputs**, and say them in one short list:
  - **config** and **prev:** the argument or the last in `runs.json`'s `configs`, and the one before it. **next:** the following number (D27 → D28).
  - **log:** the newest `Evidence/research/*-validation.md` whose title names the config.
  - **decision issue:** the issue in the config's `configs` description (D27: ProdHarnessConfig#9).
  - **observations issue:** the issue the log's taken candidates name ("Taken by the owner, in ProdHarnessConfig#<n>"; D27: #11).
  - **prior:** the newest `*-meta-analysis.md` and the research files after it that analysed the same version (D26: research/16, 17 and 18).
  - **research:** the next free number, as `<nn>-<config>-meta-analysis` in lower case (D27: `20-d27-meta-analysis`).
  - **goals:** from the arguments. If there are none, ask once, as free text; "none" is an answer.

## 2. Prepare the data

Into `.meta-analysis/<config>/` (gitignored), from the repo's root:

```
node Evidence/research/scripts/runs.js --json > .meta-analysis/<config>/rows.json
node Evidence/research/scripts/meta.cjs manifest <log> > .meta-analysis/<config>/manifest.json
node Evidence/research/scripts/meta.cjs stats .meta-analysis/<config>/rows.json <config> <prev> > .meta-analysis/<config>/stats.json
node Evidence/research/scripts/meta.cjs weight harness/.claude > .meta-analysis/<config>/weight.json
gh issue view <observations> --json body -q .body > .meta-analysis/<config>/issue.md
gh issue view <decision> --json body -q .body > .meta-analysis/<config>/decision.md
```

Write the settled inputs to `.meta-analysis/<config>/inputs.json`: `repo` (the repo's absolute path), `config`, `prev`, `next`, `log`, `issue` (the observations issue's number), `prior` (an array of paths), `research` (the file name without `.md`), `harness` (`harness/.claude`) and `goals` (the owner's words, or leave it out).

Then check, from the files' counts and never their whole contents:
- the manifest found every run and no run lacks a tier or issue number;
- the batches cover every run once;
- the tracker, questions and candidates counts match the log's tables.

A mismatch is a parsing gap: fix `meta.cjs` and its test before going on.

## 3. Run the workflow

```
node Evidence/research/scripts/meta-steps.cjs steps .meta-analysis/<config>
```

It prints the workflow's `args` as JSON, and on stderr how many parts are filed and which agents are left to run. Tell the owner what will run: the steps, how many agents, and that it takes a while. Then call Workflow with `name: "meta-analysis-run"` and that JSON as `args`, as values and not a string. Wait for the notification, and don't read the log while it runs.

**If it stops, fails or is cut off, nothing filed is lost:**
- Run `steps` again. Its summary says what is done and what is left, whichever session you're in.
- Tell the owner what is left, then start the workflow again with the new `args`. Finished steps are skipped, and a step cut off partway carries on from its first missing part.
- **Never use `resumeFromRunId`.** Its cache replays only up to the first call that didn't finish, and pays again for everything after it.
- **After a usage limit,** wait for the reset before starting again.

**To redo a part** (a weak analysis, a fixed prompt), delete its file. Everything that rests on it reopens by itself.

## 4. Read the result

- **The return:** the files, and the checker's notes. A return with `stopped` names the step and its unfinished parts: go back to step 3.
- **The counts:** `claims.json` has the kept and refuted claims, `parts/check.json` the figure fixes, and `parts/plan.json` the changes.
- **Refuted claims above a third of the total mean the analysis is weak.** Say so, find the part they come from, and redo it, rather than taking the draft to the owner.
- **Read both drafts in full:** `draft-meta-analysis.md` and `draft-issue-sections.md`. Spot-check five figures yourself against `stats.json` and the claims file. Fix what's wrong in the draft, and say what you fixed.

## 5. The owner's gate

- **Report:** how the version did against its targets; the proposed changes in the plan's order (removals and replacements first); the seen-once list; and how many claims were refuted.
- **Triage:** take each change through dialogs, up to four questions each and one question per change: take it (recommended where the evidence carries it), amend it (in the notes), or drop it. Group the questions by section of the draft. An amendment edits the draft.
- **Nothing goes to GitHub or into the research folder before the owner's answers.**

## 6. Finish

- **Write `Evidence/research/<research>.md`** from the draft. Set the date, and record the triage in its last section: each change taken, amended or dropped, with the date.
- **Update the log's candidates** the triage settled:
  - taken: "Taken by the owner, in ProdHarnessConfig#<n>, §<k>";
  - dropped: "Dropped at the <config> meta-analysis".
- **Run `npm test`, then commit** without pushing.
- **At the owner's word, add the taken sections to the observations issue.** Number them on from its last section, under the draft's "From the meta-analysis" heading. Build the body from `issue.md` plus the sections, and `gh issue edit <n> --body-file`. Then check the headings with `gh issue view`.
- **Report** what was written, what the issue now holds, and what's next: building the next version is a separate step (as #9 became PR #10). Don't start it. The README's Results and `OPTIMIZATION_PLAN.md` change with that build, not here. If a figure they quote changes, tell the owner: TIMC's Harnesses write-up links them.
- **An unfixed security finding,** if `.meta-analysis/<config>/security.md` exists: tell the owner what it says, in chat only.
- **Clean up:** `.meta-analysis/<config>/` stays until the build. Tell the owner it can be deleted after that. Ask before deleting it.

## Rules

- **No secrets:** transcripts and personal data stay out of git and out of the drafts. An unfixed security finding goes to the owner, never into a draft: the agents write it to `security.md` in the work folder, and nowhere else.
- **Figures:** they come from `runs.js` and `meta.cjs`; the main session doesn't compute medians either.
- **Inserting text:** use a replacer function (`s.replace(a, () => b)`) or a split and join, never a replacement string.
- **Scope:** write nothing to the projects' repos, issues or memory. Change nothing in `harness/`.
- **Who decides:** only the owner takes a change. The workflow recommends.
