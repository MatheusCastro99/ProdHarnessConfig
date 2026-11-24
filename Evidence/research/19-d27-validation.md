# R19: Validating D27

Started 2026-11-23. This is the log of the runs after D27, judged against ProdHarnessConfig#9 §1–§31 and the targets in [research/16](16-d26-meta-analysis.md). D27 was installed in all three projects on 2026-11-23, from `a271d41` (ThisIsMatheusCastro #87, InvoiceMe #188, BabyBuddyHelper #201). Every run is priced by [scripts/runs.js](scripts/runs.js) from [scripts/runs.json](scripts/runs.json), at list price, and recorded with [`/trail`](../../.claude/skills/trail/SKILL.md). The transcripts stay out of git. The owner's observations from these runs, and the harness changes they lead to, are collected in ProdHarnessConfig#11.

## Criteria tracker

The targets: Standard (code) median ≤ $7.49 and ≤ 7 owner turns; Standard (UI) set from D27's first UI runs, to beat D26's $11.14; Small ≤ 6 turns; main-session peak ≤ 200k. Runs on one of the §31 trials carry its `trial` label and are judged apart.

| Change | What counts | Runs so far |
|---|---|---|
| §1 `/route` | Every issue starts with `/route <n>`, which picks the route and starts the first step | **#79: met.** "Scope now", in 5 calls and 20 seconds; it invoked `/scope 79` itself. The route block cost $0.45, of which $0.30 is the session's first call, which `/scope` would have paid as the first command: `/route`'s own cost is about $0.15 **#80: met, with a draft first.** `/route` chose "draft first" for the system prompt, wrote `route.md`, and drafted the text with the owner in the same session: 9 calls on Sonnet, $0.24, and one answer for five questions. The owner then ran `/clear` and `/scope 80` |
| §29 Review in the build's session | Standard's `/review` runs in the session that started the forked build, on Opus | **#79: met.** `/review 79` opened at 87k, the build having left the session at 84k. The session was on Opus throughout **#80: met, after a stop.** The terminal session ran on Sonnet (`opusplan` outside plan mode), so `/review 80` stopped and asked for `/model opus`, as D27's G2 fix intends. Two owner turns (finding 3) |
| §26 G2 fixes by size | Wording and small fixes in the session; multi-file code fixes through `build <n> amend` | **#79: met.** Four wording fixes in four docs, one commit in the session, with no builder: $0.56 for the fixes, the CI wait and the ready note **#80: met.** The first round's code fixes went through `build 80 amend` ($0.60), and so did round 3's ($0.34); the smaller ones were three commits in the session |
| §3 Commits during review | After a commit in the session: CI on the new head, the handoff's head line rewritten, `--verify-head` | **#79: met.** The handoff was rewritten to `b06f20e` and passed `--verify-head` before the ready note **#80: met, three times.** Each in-session commit was pushed, waited for CI, and the handoff's head line rewritten and checked with `--verify-head` |
| §23, §27 The UI check's scope and images | `ui-check` keeps to the plan's scope, reads the UI tree first, and reads few images | **#79: met.** The plan named one dialog at two widths. `ui-check` took 15 calls, read 1 image, and cost $0.29, against a median of $1.72 on D26's 15 Standard runs with a UI check **#80: doesn't apply.** No UI sub-phase |
| §24 The narrow re-check | After G2 fixes, `ui-check` re-runs only on what the fixes touch | **#79: met.** The fixes changed docs only, so `ui-check` didn't run again; the ready note says why **#80: doesn't apply.** No UI. The red-team's narrow re-review ran twice, the second at the owner's word, against the skill's one |
| §28 Close in a fresh session | `/clear`, then `/close <n>` | **#79: met.** 9 calls, $0.58. The fresh session's first call was $0.21 of that (finding 3) **#80: met.** 8 calls, $0.53, after `/clear` |
| X3 The plan budget as a warning | A plan over 12k passes with a warning; over 20k fails | **#79: met, with one trim.** The plan was 14,956 characters and passed with the warning. The session still trimmed it to 13,993 and checked it again (finding 2) **#80: met, with no trim.** The plan was about 18,100 characters; it passed `--plan` once, with the warning, and went to G1 as it was. After G2 the amended plan failed twice (12 problems, then 1, among them a manual check with no reason) and passed on the third check, in the session |
| X6 `docs-gate` as a report | It reports flagged docs and never blocks | **#79: met.** Two reports during the build (10 and 3 docs), no denial and no acknowledgement written. The handoff listed no flagged doc left unchanged **#80: met.** Ten reports (3 to 14 docs), no denial |
| §25 `bash-guard` | A `cat` with no input is refused | **#79: didn't fire.** No such command was run **#80: didn't fire.** |
| §19 Copilot off | No Copilot review wakes the session | **#79: met.** The PR's only comment was Vercel's deployment notice **#80: met.** Vercel's notice only |
| §2, §6, §12, §17, §20 | The amended plan, CI that never starts, the Epic close, the light lane, the Epic layout | **#79: don't apply** |
| Targets | See above | **#79** (Standard, docs, with a UI check): $7.06, 8 turns, a 160k peak. No cost target for docs runs; it would miss the code target's turns by one. Against its D26 twin, #64 (Epic 4's audit fixes, $4.92, 7 turns), it fixed twice the findings (12 against 6) **#80** (Standard, code; the `terminal` trial): missed cost ($14.13) and turns (17), and met the main-session peak (177k). The builder peaked at 244k. On the planned path, without G2's rounds 2–6 ($3.33, 5 turns), the failed first fork ($0.13) and the `/model` detour (2 turns): $10.67 and 10 turns |

## Log

| Issue | Repo | Config | Tier | Findings by source | Owner turns | Cost | Notes |
|---|---|---|---|---|---|---|---|
| #79 | ThisIsMatheusCastro | D27 | Standard (docs) | `red-team` 4 wording (7, 6, 6, 6), all fixed in the session; the re-review 0. `ui-check` pass (1 dialog, 2 widths) | 8 | $7.06 | Epic 5's audit fixes, as Epic 6's first phase. The first D27 run; nothing off the planned path. See Runs |
| #80 | ThisIsMatheusCastro | D27 (terminal) | Standard | `red-team` 1st round, fixed through `build 80 amend`; the owner's real-model eval, twice, and the decisions it raised, in five more rounds; two narrow re-reviews, the second approved. No UI | 17 (10 on the planned path) | $14.13 | The chat backend, from the PowerShell terminal. The system prompt drafted in `/route`; G1 accepted with a cleared context, so the first build found no plan. See Runs |

## Runs

### ThisIsMatheusCastro #79 Phase 6.0: Epic 5 audit fixes (Standard), PR #88

Epic 6's first phase: the 12 findings of Epic 5's knowledge audit (#63, under D26). The privacy note now says when Turnstile loads, and one shared E2E fixture aborts Cloudflare's script in every test. ADR-002, -004, -005, -007, -011 and -013 were reworded at G1, with the matching `guardrails-review` checks drafted, and the stale doc lines were caught up. The code files changed only comments, so the run is recorded as docs, with its UI check.
- The owner opened with `/route 79`, which went straight to `/scope`. G1 took two dialogs (8 decisions) and the accept.
- The owner started a new session with "continue 79". The build ran clean in 8.5 minutes.
- `/review 79` ran in the same session. The red-team found four wording items, and `ui-check` passed. The owner fixed all four and approved the drafts. The fixes went in one commit in the session, and the narrow re-review found nothing.
- The owner merged, then ran `/close 79` in a fresh session.

The diff is 17 files, +64 / −35, in 6 commits.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 79` to "scope now" | 9eb9eba6 | Opus 5.5 | 5 | 80k → 87k | 20 s | $0.45 |
| A `/scope 79` to G1, and the plan copied after the accept | 9eb9eba6 | Opus 5.5 | 34 | 91k → 160k | 9 min, 2 dialogs (8 decisions) and the accept | $2.03 |
| B: "continue 79", the main session | 7775dedb | Opus 5.5 | 7 | 77k → 84k | 9 min | $0.39 |
| B `build`: the forked builder, five sub-phases | 7775dedb/subagents | Sonnet 5.5 | 43 | 60k → 124k | 8.5 min | $0.93 |
| C `/review 79` to the G2 report | 7775dedb | Opus 5.5 | 11, plus 24 red-team (Opus, $0.99) | 87k → 114k | 5 min | $1.63 |
| C `ui-check`: the Privacy dialog at 1280 and 375 px | 7775dedb/subagents | Sonnet 5.5 | 15 (1 image) | 54k → 66k | 1 min | $0.29 |
| C: the G2 fixes in the session, the narrow re-review and the ready note | 7775dedb | Opus 5.5 | 12, plus 4 red-team (Opus, $0.20) | 118k → 135k | 4 min | $0.76 |
| `/close 79`, a fresh session | 33360417 | Opus 5.5 | 9 | 78k → 97k | 1 min | $0.58 |
| **Total** | | | | | ≈ 31 min | **$7.06** |

**Against the targets:**
- **Owner turns:** 8: `/route`, two G1 dialogs, the G1 accept, "continue 79", `/review`, "1–4 fix, 5 approve" and `/close`. None was off the planned path. Docs runs have no turn target; Standard (code)'s 7 would be missed by the second G1 dialog.
- **Context:** met. The peak was 160k, at G1; the builder 124k.
- **Cost:** $7.06. Docs runs have no cost target; it is under Standard (code)'s $7.49. By block, against the medians of D26's Standard runs with a UI check, from `runs.js`:
  - route $0.45 (new in D27);
  - plan $2.03 (D26 $2.26);
  - build $1.32 (D26 $2.56);
  - `ui-check` $0.29 (D26 $1.72);
  - review, with its G2 fixes, $2.39 (D26 $3.74);
  - close $0.58.
- **Quality:**
  - The red-team found 4 wording items (7, 6, 6, 6): ADR-004's new "never shown to anyone else" was too broad; two chat-context lines missed files; a dialog-close line was stale. All fixed in the session.
  - `ui-check` passed: the approved sentence word for word at 1280 px, no horizontal scroll at 375 px.
  - The narrow re-review found nothing.
  - **Escapes** are tracked to 2026-12-23.

**Findings:**
1. **The first D27 run held every change it exercised, and nothing was off the planned path.** Review in the build's session started at 87k; the G2 fixes stayed in the session; `ui-check` read one image for $0.29; `docs-gate` reported twice and blocked nothing; the head was re-verified after the fix commit.
2. **The plan warning still led to a trim** (X3). The plan passed at 14,956 characters with "valid, but keep it lean", and the session trimmed it to 13,993 and checked it again: one extra check and the edit, about 25 seconds. D26's hard budget cost a trim per failure; the warning's wording still invites one (R19-1).
3. **A fresh session's first call costs $0.20–0.30.** Each of the three sessions opened with a cache write of 23–35k tokens on Opus: $0.30 for `/route`, $0.20 for "continue 79" and $0.21 for `/close`. That puts §28's fresh close at $0.58, against #64's $0.31 in the review session at 119k. §28 was taken for the close's correctness, not its cost; the difference is noted for the meta-analysis.
4. **The run is what #63's order cost** (D26 E3; D27 §12). Epic 5's audit ran after its docs pass, so its 12 findings became this phase: $7.06 and 8 turns. Under §12's one-command close, Epic 6's close fixes its findings in place.
5. **`/scope` looked up where the plan goes in plan mode** (one `grep` over `handoff-check.cjs` and the hooks, $0.03). It wrote the plan to plan mode's file, validated it there, and copied it to `.harness/work/79/plan.md` after the accept, as the skill expects. One call; not a candidate.

### ThisIsMatheusCastro #80 Phase 6.1: Chat backend (Standard, the `terminal` trial), PR #89

Calvo's server route: the build-time context from the site's content (one source for the page and Calvo), the system prompt, the request guards from 5.1, a reply check, and `npm run chat:eval`, which calls the real model with the owner's key. The owner ran the whole issue from the PowerShell terminal (`claude`), the first run of #9 §31's `terminal` trial. `settings.json`'s `opusplan` ran the main session on Sonnet outside plan mode.
- `/route 80` chose "draft first". It wrote `route.md`, drafted the system prompt's text with the owner (one answer covered five questions), and commented the approved draft on the issue.
- After `/clear`, `/scope 80` ran two surveyors and three G1 dialogs (10 decisions). The owner accepted with the terminal's "clear context" option, which opened a new session with "Implement the following plan".
- That session invoked `build` at once. The fork found no `.harness/work/80/plan.md` (finding 2), so the main session copied the plan from plan mode's file, posted it, and invoked `build` again. The build took 20 minutes.
- `/review 80` stopped on Sonnet; the owner ran `/model opus` and `/review 80` again. G2 took six rounds: the red-team's findings through `build 80 amend`, with a narrow re-review; then the owner's eval results, pasted twice, and the decisions they raised, through three commits in the session and a second amend with a second re-review.
- The owner merged, then ran `/clear` and `/close 80`.

The diff is 38 files, +2171 / −100.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 80`: the route and the system prompt's draft | f9695204 | Sonnet 5.5 | 9 | 52k → 66k | 5 min, 1 answer | $0.24 |
| A `/scope 80` to G1 | dc470e48 | Sonnet, then Opus in plan mode | 18, plus 26 in two surveyors (Sonnet, $0.68) | 54k → 120k | 18 min, 3 dialogs (10 decisions) and the accept | $2.66 |
| B: "Implement the following plan", the main session | f8ff63dc | Sonnet 5.5 | 7 | 44k → 65k | 21 min | $0.20 |
| B `build`: the first fork, with no plan to read | f8ff63dc/subagents | Sonnet 5.5 | 3 | 42k → 47k | 4 s | $0.13 |
| B `build`: the forked builder | f8ff63dc/subagents | Sonnet 5.5 | 94, 31 of them over 200k | 42k → 244k | 20 min | $3.00 |
| C `/review 80` (stopped on Sonnet), `/model opus`, `/review 80` to the G2 report | f8ff63dc | Sonnet, then Opus | 8, plus 30 red-team (Opus, $1.41) | 68k → 111k | 17 min | $2.17 |
| C round 1: "1-4 fix; 5, 6, 7 approve; 8a", through `build 80 amend`, and the narrow re-review | f8ff63dc | Opus 5.5 | 11, plus 23 builder (Sonnet, $0.60) and 19 red-team (Opus, $0.78) | 93k → 108k | 14 min | $1.88 |
| C round 2: the owner's eval results, fixes in the session | f8ff63dc | Opus 5.5 | 13 | 117k → 130k | 9 min | $0.69 |
| C round 3: "1-6: Recommended", through `build 80 amend`, and a second re-review | f8ff63dc | Opus 5.5 | 7, plus 11 builder (Sonnet, $0.34) and 15 red-team (Opus, $0.58) | 132k → 140k | 6 min | $1.28 |
| C round 4: "1:a 2:b", fixes in the session | f8ff63dc | Opus 5.5 | 8 | 141k → 150k | 5 min | $0.38 |
| C round 5: the eval results again, fixes in the session | f8ff63dc | Opus 5.5 | 8 | 158k → 168k | 10 min | $0.54 |
| C round 6: "1a, 2a, 3b", the last fix and the ready note | f8ff63dc | Opus 5.5 | 8 | 170k → 177k | 4 min | $0.44 |
| `/close 80`, after `/clear` | 332d92e3 | Opus 5.5 | 8 | 52k → 73k | 1 min | $0.53 |
| **Total** | | | | | ≈ 1 h 54 min | **$14.13** |

**Against the targets:**
- **Owner turns:** 17. On the planned path, 10: `/route`, the draft's answer, `/scope`, three G1 dialogs, the accept, `/review`, the G2 answer and `/close`. Off it: `/model opus` and `/review` again (2), and G2's rounds 2–6 (5). Missed Standard (code)'s 7 either way.
- **Context:** the main session met it, at 177k, after six G2 rounds. The builder peaked at 244k, with 31 calls over 200k.
- **Cost:** **missed,** $14.13 against $7.49; $10.67 on the planned path. By block, against D26 Standard (code)'s medians from `runs.js`:
  - route $0.24 (new in D27);
  - plan $2.66 (D26 $1.64);
  - build $3.33 (D26 $1.40), on a diff of +2171 lines;
  - review to G2 $2.17, and the six rounds with it $7.38 (D26 $2.05);
  - close $0.53.
- **Quality:**
  - The red-team's first round and its narrow re-review, the owner's eval in two runs, and a second re-review, which approved. The findings and decisions were fixed or decided in the session or through the builder; none was left open at merge.
  - No UI, so no `ui-check`.
  - **Escapes** are tracked to 2026-12-24.

**Findings:**
1. **G2's later rounds came from a check the owner ran after G2.** The plan made `chat:eval` a manual check at G2, since it calls the real model with the owner's key. The owner ran it after the first round, twice, and each run raised new fixes and decisions: rounds 2–6 cost $3.33 and 5 turns, in a session growing from 117k to 177k. Run before `/review`, its results would have been triaged with the red-team's in one G2 report (R19-3). The prompt work itself is the issue's nature: an LLM feature tuned against real answers.
2. **Accepting G1 with a cleared context skipped saving the plan.** `/scope` writes the plan in plan mode's file and copies it to `.harness/work/<n>/plan.md` after the accept. The terminal's "clear context" option started a new session straight away, so the copy never ran, and the first build fork found no plan ($0.13). The main session recovered on its own. `/scope` step 7 says an accept with "clear context" "does the same" as `/clear` and "continue"; it doesn't (R19-2).
3. **`/review` stopped on Sonnet, as D27's G2 fix intends, at two owner turns.** `opusplan` runs every session on Sonnet outside plan mode. In the app the owner's model was Opus, so this didn't arise on #79. `/model opus` also saved Opus as the default for new sessions, so `/close` ran on Opus.
4. **The terminal's sessions start about 25k tokens smaller.** Each session opened at 52–54k, against 77–80k in the app on #79, and each first call cost $0.09–0.19, against $0.20–0.30. Over this run's main-session calls that is roughly $0.4. One run, with the model mix changed too (Sonnet in `/route` and the build's main session), so it is not yet a measure of the trial.
5. **`/route`'s draft ran on Sonnet, for $0.24.** D26's drafting sessions on Opus cost $0.92–2.32 (#45, #52, #66). The owner approved the text with one answer.
6. **The builder ran past 200k.** 94 calls, 31 of them over 200k, on +2171 lines in one build. D27 targets the main session's peak only; the builder's is reported here for the meta-analysis.
7. **The red-team re-reviewed twice,** against review's "only one re-review". The second came with round 3's recommendations, which the owner took; it approved.

## Questions for the D27 meta-analysis

- **A fresh session's first call** (#79 finding 3): D27 runs three sessions per Standard issue (route and scope, build and review, close). Count the first-call cost across D27's runs, and set it against the context each fresh start saves.
- **`opusplan` against `opus`** (#80 finding 3): under `opusplan`, `/route`, drafting and the build's main session run on Sonnet, which is cheap (#80 finding 5), but `/review` then needs `/model opus` first. Compare the two settings once the `terminal` and `sonnet-main` trials have runs.
- **The builder's context** (#80 finding 6): how often a builder passes 200k, and whether a plan that large should split.
- **A QC agent for the build's tests** (the owner's proposal, 2026-11-24; ProdHarnessConfig#11 §4): an agent with no stake in the build runs and grades its tests. CI already runs them independently, so the question is grading: do the tests prove the acceptance criteria? Count the test findings in the D26 and D27 red-team reports and the escapes after merge, then weigh the agent's cost against a test lens in the red-team's brief, and watch for grading too strictly.

## Candidates for the next pass

| # | From | Candidate |
|---|---|---|
| R19-1 | #79 finding 2 | `handoff-check`'s plan warning says plainly that no change is needed ("valid; over the 12k target, no trim needed"), so the session doesn't trim a valid plan and check it again. Taken by the owner, in ProdHarnessConfig#11 |
| R19-2 | #80 finding 2 | When G1 is accepted with a cleared context, the plan is still saved to `.harness/work/<n>/plan.md` before the build: a session that opens with "Implement the following plan" saves that plan there (and posts it, as `build` would), then invokes `build`. The CLAUDE.md template and `/scope` step 7 say so. Taken by the owner, in ProdHarnessConfig#11 |
| R19-3 | #80 finding 1 | A check only the owner can run (a real-model eval with their key) runs after the build and before `/review`: `build`'s hand-off asks the owner to run it, and the G2 report triages its results with the red-team's, in one report. Taken by the owner, in ProdHarnessConfig#11 |
