---
name: meta-analysis
description: Runs the meta-analysis of a harness version in ProdHarnessConfig. Prepares the data with scripts, runs the meta-analysis workflow (Sonnet readers, Opus analysts, three-lens verification, a judged design panel, a completeness critic), brings the draft and its triage to the owner, then writes research/<nn> and, at the owner's word, the next version's sections in the observations issue. Invoke as /meta-analysis [config] once the version's last run is recorded with /trail.
argument-hint: [config] [goals for the next version]
disable-model-invocation: true
---

# Meta-analysis: from a version's runs to the next version (#11 §17)

Arguments: `$ARGUMENTS`. An optional config (default: the last in `runs.json`'s `configs`) and optional goals for the next version, in the owner's words.

The meta-analysis closes a version: its runs, logged by `/trail` in a validation log, become a research document and the next version's sections, which the owner triages before anything is built. research/13 (D25) and research/16–18 (D26) are the precedents; this skill makes their method fixed. The analysis is a batch step: it runs once per version, after the runs and before the build.

## What it runs on

- **The task:** a version's 30-odd runs across three projects, its decision issue's changes, the owner's taken observations, the open candidates and questions, and the harness itself. The validation log alone is about 350k characters (about 90k tokens), more than one context can hold with everything else. So the reading is split: readers each take a slice in full and return structured records, and the judgment stages work from those records.
- **The main session:** a fresh session in this repo, in the desktop app, on Opus 5.5 at xhigh effort. If the session isn't on Opus, stop and ask the owner to switch. The main session prepares, launches, reads the drafts and runs the owner's gate. It never reads the validation log whole, and it keeps its own context under 200k.
- **The workflow** (`.claude/workflows/meta-analysis-run.js`) does the multi-agent part. Invoking this skill is the owner's opt-in to it. It runs about 80 to 120 agents in six phases (for D27, with ten open questions, about 85 before any gap fills):

  | Phase | Agents | Model and effort | Why |
  |---|---|---|---|
  | Extract | one per batch of runs (about 60k characters), plus the tracker, the observations issue and the harness map | Sonnet, medium | Reading and structuring, not judging |
  | Analyse | one per dimension (cost, held, quality, turns, yield, comparability, candidates) and one per open question | Opus, xhigh | Cross-run judgment |
  | Verify | three per dimension: numbers, attribution, generality | Opus, high | A claim falls when two lenses refute it |
  | Design | three designs (removal-first, quality-first, owner-first), three judges (evidence, weight, risk), one synthesis | Opus, xhigh for design and synthesis, high for judges | Breadth, then a scored choice |
  | Complete | a critic, gap fills with their own verifier, a re-synthesis when gaps add claims; two rounds at most | Opus, high | Nothing silently left out |
  | Write | the drafts and claims file, then a figure check that corrects or removes any unsourced figure | Opus, xhigh, then high | One voice, and numbers that trace back |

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

Then check, from the files' counts and never their whole contents:
- the manifest found every run and no run lacks a tier or issue number;
- the batches cover every run once;
- the tracker, questions and candidates counts match the log's tables.

A mismatch is a parsing gap: fix `meta.cjs` and its test before going on.

## 3. Run the workflow

Say what will run: the phases, about how many agents, and that it takes a while. Then call Workflow with `name: "meta-analysis-run"` and these `args`, as JSON values, not strings:

- **paths and names:** `repo` (the repo's absolute path), `config`, `prev`, `next`, `log`, `work` (`.meta-analysis/<config>`), `issue` (the observations issue's number), `prior` (an array of paths) and `research` (the file name without `.md`);
- **from the manifest:** `batches`, `questions`, `tracker` and `candidates`, as they are there;
- **`issueSections`:** the section headings of `issue.md` (its `## <n>.` lines);
- **`harness`:** `harness/.claude`;
- **`goals`:** the owner's goals, or leave it out.

Write the run's id to `.meta-analysis/<config>/run.txt`. Wait for the notification, and don't read the log while it runs.

**If the workflow fails or is stopped:** relaunch it with `resumeFromRunId` and the same args, and the finished agents replay from cache. If the script needs a fix, edit it, run `npm test`, then resume.

## 4. Read the result

- **The return:** the files, runs extracted and missed, claims kept and refuted, the changes, the seen-once count, the triage list and the figure fixes.
- **Missed runs, or refuted claims above a third of the total, mean the analysis is weak.** Say so, and resume with a fixed prompt, rather than taking the draft to the owner.
- **Read both drafts in full:** `draft-meta-analysis.md` and `draft-issue-sections.md`. Spot-check five figures yourself against `stats.json` and the claims file. Fix what's wrong in the draft, and say what you fixed.

## 5. The owner's gate

- **Report:** how the version did against its targets; the proposed changes in the synthesis's order (removals and replacements first); the seen-once list; and how many claims were refuted.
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
- **Clean up:** `.meta-analysis/<config>/` stays until the build. Tell the owner it can be deleted after that. Ask before deleting it.

## Rules

- **No secrets:** transcripts and personal data stay out of git and out of the drafts. An unfixed security finding goes to the owner, never into a draft.
- **Figures:** they come from `runs.js` and `meta.cjs`; the main session doesn't compute medians either.
- **Inserting text:** use a replacer function (`s.replace(a, () => b)`) or a split and join, never a replacement string.
- **Scope:** write nothing to the projects' repos, issues or memory. Change nothing in `harness/`.
- **Who decides:** only the owner takes a change. The workflow recommends.
