# R19: Validating D27

Started 2026-11-23. This is the log of the runs after D27, judged against ProdHarnessConfig#9 §1–§31 and the targets in [research/16](16-d26-meta-analysis.md). D27 was installed in all three projects on 2026-11-23, from `a271d41` (ThisIsMatheusCastro #87, InvoiceMe #188, BabyBuddyHelper #201). Every run is priced by [scripts/runs.js](scripts/runs.js) from [scripts/runs.json](scripts/runs.json), at list price, and recorded with [`/trail`](../../.claude/skills/trail/SKILL.md). The transcripts stay out of git. The owner's observations from these runs, and the harness changes they lead to, are collected in ProdHarnessConfig#11.

## Criteria tracker

The targets: Standard (code) median ≤ $7.49 and ≤ 7 owner turns; Standard (UI) set from D27's first UI runs, to beat D26's $11.14; Small ≤ 6 turns; main-session peak ≤ 200k. Runs on one of the §31 trials carry its `trial` label and are judged apart.

| Change | What counts | Runs so far |
|---|---|---|
| §1 `/route` | Every issue starts with `/route <n>`, which picks the route and starts the first step | **#79: met.** "Scope now", in 5 calls and 20 seconds; it invoked `/scope 79` itself. The route block cost $0.45, of which $0.30 is the session's first call, which `/scope` would have paid as the first command: `/route`'s own cost is about $0.15 |
| §29 Review in the build's session | Standard's `/review` runs in the session that started the forked build, on Opus | **#79: met.** `/review 79` opened at 87k, the build having left the session at 84k. The session was on Opus throughout |
| §26 G2 fixes by size | Wording and small fixes in the session; multi-file code fixes through `build <n> amend` | **#79: met.** Four wording fixes in four docs, one commit in the session, with no builder: $0.56 for the fixes, the CI wait and the ready note |
| §3 Commits during review | After a commit in the session: CI on the new head, the handoff's head line rewritten, `--verify-head` | **#79: met.** The handoff was rewritten to `b06f20e` and passed `--verify-head` before the ready note |
| §23, §27 The UI check's scope and images | `ui-check` keeps to the plan's scope, reads the UI tree first, and reads few images | **#79: met.** The plan named one dialog at two widths. `ui-check` took 15 calls, read 1 image, and cost $0.29, against a median of $1.72 on D26's 15 Standard runs with a UI check |
| §24 The narrow re-check | After G2 fixes, `ui-check` re-runs only on what the fixes touch | **#79: met.** The fixes changed docs only, so `ui-check` didn't run again; the ready note says why |
| §28 Close in a fresh session | `/clear`, then `/close <n>` | **#79: met.** 9 calls, $0.58. The fresh session's first call was $0.21 of that (finding 3) |
| X3 The plan budget as a warning | A plan over 12k passes with a warning; over 20k fails | **#79: met, with one trim.** The plan was 14,956 characters and passed with the warning. The session still trimmed it to 13,993 and checked it again (finding 2) |
| X6 `docs-gate` as a report | It reports flagged docs and never blocks | **#79: met.** Two reports during the build (10 and 3 docs), no denial and no acknowledgement written. The handoff listed no flagged doc left unchanged |
| §25 `bash-guard` | A `cat` with no input is refused | **#79: didn't fire.** No such command was run |
| §19 Copilot off | No Copilot review wakes the session | **#79: met.** The PR's only comment was Vercel's deployment notice |
| §2, §6, §12, §17, §20 | The amended plan, CI that never starts, the Epic close, the light lane, the Epic layout | **#79: don't apply** |
| Targets | See above | **#79** (Standard, docs, with a UI check): $7.06, 8 turns, a 160k peak. No cost target for docs runs; it would miss the code target's turns by one. Against its D26 twin, #64 (Epic 4's audit fixes, $4.92, 7 turns), it fixed twice the findings (12 against 6) |

## Log

| Issue | Repo | Config | Tier | Findings by source | Owner turns | Cost | Notes |
|---|---|---|---|---|---|---|---|
| #79 | ThisIsMatheusCastro | D27 | Standard (docs) | `red-team` 4 wording (7, 6, 6, 6), all fixed in the session; the re-review 0. `ui-check` pass (1 dialog, 2 widths) | 8 | $7.06 | Epic 5's audit fixes, as Epic 6's first phase. The first D27 run; nothing off the planned path. See Runs |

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

## Questions for the D27 meta-analysis

- **A fresh session's first call** (#79 finding 3): D27 runs three sessions per Standard issue (route and scope, build and review, close). Count the first-call cost across D27's runs, and set it against the context each fresh start saves.

## Candidates for the next pass

| # | From | Candidate |
|---|---|---|
| R19-1 | #79 finding 2 | `handoff-check`'s plan warning says plainly that no change is needed ("valid; over the 12k target, no trim needed"), so the session doesn't trim a valid plan and check it again. Taken by the owner, in ProdHarnessConfig#11 |
