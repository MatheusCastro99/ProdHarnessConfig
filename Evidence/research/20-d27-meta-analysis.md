# R20: Meta-analysis of D27

Date: 2026-12-12. Data: [scripts/runs.json](scripts/runs.json), 33 priced runs on D27, and the validation log, [research/19](19-d27-validation.md) (Evidence/research/19-d27-validation.md), 34 runs. The comparison is with D26, from [research/16](16-d26-meta-analysis.md). The transcripts stay out of git.

**In short:**
- **D27 did what it was built to do, and cost more.** 33 runs cost $344.02. Cost and owner turns rose against D26 in every code group. Only the Epic closes got cheaper.
- **Most of the extra is not the harness's.** Of 98 owner turns off the planned path, 60 were the owner's own checks and added scope, and 84 were on one project.
- **The harness's own share is small but real:** a fresh session for each close, review steps that found nothing, a typed `/review` with nothing to do first, and a few wrong statements.
- **D28 should take steps out before it adds any.** §10 lists 22 changes: nine steps fewer, and about 3,500 characters less by estimate, before the `ui-check` kit's own code. The owner took them all on 2026-12-12, two with a change (§12).

**How to read the numbers:**
- Costs are list-price equivalents, re-priced from the transcripts by one script at fixed prices.
- Medians come from the analysis's stats.json, which is built from `runs.json`. Where the log's running median differs by a cent, stats.json is used.
- **The samples are small.** Groups hold 1 to 9 runs and mix three projects, so a median shows direction, not effect size. The n is given beside it.
- Each cost or turn is put down to one cause where the log allows it: a harness step, the owner, the environment (the app, the OS, a limit) or the project.
- TIMC is ThisIsMatheusCastro, BBH is BabyBuddyHelper and IM is InvoiceMe. "D27 §n" is a section of D27's decision. "#11 §n" is a section of ProdHarnessConfig#11.
- Numbers such as (:23) are lines of the log. Each section gives the full path the first time.
- Every claim behind this report was checked through three lenses: 208 were kept and 54 refuted. Only kept claims are used, with the checkers' corrections applied. Counts over the log are the analysis's own, except where a line is cited.

## 1. The runs

The blocks are `runs.js`'s. Three of them need care:
- **Route** holds the first session's first call, and any draft or diagnosis.
- **UI** is `ui-check` plus the main session's own browser work.
- **Close** on an Epic close holds the audit, the docs pass and its review.

T marks the terminal trial.

| Run | Group | Diff lines | Route | Plan | Build | UI | Review | Close | Total | Main peak | Turns |
|---|---|---|---|---|---|---|---|---|---|---|---|
| TIMC #79 | Standard (docs) | 99 | $0.45 | $2.03 | $1.32 | $0.29 | $2.39 | $0.58 | **$7.06** | 160k | 8 |
| TIMC #80 T | Standard (code) | 2,271 | $0.24 | $2.66 | $3.33 | — | $7.38 | $0.53 | **$14.13** | 177k | 17 |
| TIMC #81 T | Standard (UI) | 2,224 | $1.48 | $2.86 | $3.68 | $1.71 | $7.17 | $0.41 | **$17.31** | 202k | 16 |
| TIMC #82 T | Standard (UI) | 1,459 | $0.42 | $2.12 | $6.31 | $0.67 | $3.84 | $0.41 | **$13.76** | 120k | 13 |
| TIMC #92 | Small (code) | 23 | $1.60 | $0.81 | $0.98 | — | $1.16 | $0.46 | **$5.01** | 135k | 7 |
| TIMC #86 | Standard (UI) | 784 | $0.32 | $2.10 | $1.81 | $2.98 | $6.48 | $0.29 | **$13.99** | 227k | 12 |
| TIMC #93 | Standard (UI) | 694 | $1.20 | $2.01 | $2.07 | $1.02 | $4.88 | $0.29 | **$11.47** | 215k | 14 |
| TIMC #97 | Standard (code) | 365 | $0.36 | $1.33 | $1.99 | — | $8.94 | $0.29 | **$12.92** | 413k | 17 |
| TIMC #83 | Small (code) | 9 | $0.78 | $1.72 | $0.43 | — | $4.38 | $0.50 | **$7.81** | 256k | 10 |
| TIMC #101 T | Standard (UI) | 841 | $0.68 | $1.61 | $0.92 | $0.85 | $9.79 | $0.53 | **$14.39** | 243k | 20 |
| TIMC #78 | Small (docs), Epic close | 88 | $0.38 | — | — | — | — | $5.30 | **$5.67** | 149k | 4 |
| TIMC #105 | Standard (code) | 690 | $1.56 | $1.66 | $8.77 | — | $2.94 | $0.52 | **$15.46** | 343k | 19 |
| TIMC #84 T | Standard (UI) | 1,499 | $0.29 | $2.36 | $7.13 | $2.69 | $6.31 | $0.54 | **$19.33** | 157k | 17 |
| TIMC #107 | Small (code) | 361 | $0.39 | $1.47 | $0.97 | — | $2.34 | $0.59 | **$5.76** | 188k | 6 |
| TIMC #85 | Standard (UI) | 3,286 | $2.60 | $2.58 | $5.13 | $10.55 | $7.04 | $0.58 | **$28.48** | 358k | 19 |
| TIMC #115 | Standard (UI) | 640 | $2.35 | $2.48 | $3.81 | $3.00 | $4.74 | $0.73 | **$17.12** | 191k | 18 |
| TIMC #109 | Small (code) | 195 | $0.44 | $1.80 | $0.63 | $1.28 | $6.35 | $0.71 | **$11.21** | 287k | 17 |
| TIMC #106 | Small (docs), Epic close | 67 | $0.45 | — | — | — | — | $6.80 | **$7.25** | 161k | 4 |
| BBH #193 | Small (code) | 140 | $0.49 | $1.24 | $0.67 | $3.52 | $4.92 | $0.36 | **$11.20** | 226k | 8 |
| BBH #194 | Small (code) | 40 | $0.47 | $1.29 | $0.52 | $0.72 | $1.20 | $0.29 | **$4.48** | 166k | 5 |
| BBH #196 | Small (code) | 85 | $0.51 | $1.03 | $0.64 | $2.44 | $2.72 | $0.47 | **$7.81** | 179k | 7 |
| BBH #197 | Small (code) | 57 | $0.49 | $1.25 | $0.57 | $1.97 | $3.67 | $0.52 | **$8.46** | 182k | 6 |
| BBH #191 | Small (code) | 38 | $4.48 | $1.10 | $0.44 | $1.57 | $2.00 | $0.51 | **$10.11** | 200k | 8 |
| BBH #72 | Close (docs), no PR | — | $0.69 | — | — | — | — | — | **$0.69** | 91k | 2 |
| BBH #205 | Standard (UI) | 29 | $0.52 | $1.68 | $1.04 | $0.82 | $1.91 | $0.57 | **$6.56** | 136k | 8 |
| BBH #167 | Small (docs), Epic close | 51 | $0.35 | — | — | — | — | $6.20 | **$6.55** | 141k | 6 |
| IM #182 | Standard (docs) | 56 | $0.48 | $1.39 | $0.56 | — | $1.76 | $0.50 | **$4.68** | 129k | 9 |
| IM #183 | Standard (code) | 678 | $0.34 | $1.62 | $1.86 | — | $2.94 | $0.51 | **$7.27** | 152k | 8 |
| IM #184 | Standard (UI) | 354 | $0.39 | $1.86 | $1.36 | $0.78 | $2.89 | $0.70 | **$7.97** | 137k | 7 |
| IM #185 | Standard (UI) | 1,378 | $1.11 | $1.90 | $2.11 | $3.81 | $4.71 | $0.74 | **$14.37** | 156k | 10 |
| IM #186 | Standard (code) | 1,010 | $0.36 | $1.19 | $1.90 | — | $4.47 | $0.68 | **$8.62** | 137k | 8 |
| IM #153 | Standard (UI) | 420 | $0.48 | $2.33 | $1.53 | $3.69 | $2.93 | $0.64 | **$11.60** | 158k | 8 |
| IM #181 | Small (docs), Epic close | 26 | $0.34 | — | — | — | — | $5.18 | **$5.52** | 151k | 5 |

**One run is missing from the table.** BBH #195 ran through Duet, an outside agent in a cloud session. It reported $16.17 itself, which can't be checked, so it is unpriced and outside every median.

Medians by group, D26 in brackets:

| Group | n | Cost | Owner turns | Main peak | Diff lines |
|---|---|---|---|---|---|
| Standard (UI) | 8 (15) | $12.80 ($11.14) | 11 (10) | 174.5k (154k) | 667 (446) |
| Standard (code) | 4 (5) | $10.77 ($5.16) | 12.5 (8) | 247.5k (129k) | 684 (790) |
| Standard (docs) | 2 (1) | $5.87 ($5.03) | 8.5 (8) | 144.5k (158k) | 77.5 (64) |
| Small (code) | 9 (5) | $7.81 ($3.66) | 7 (5) | 188k (153k) | 57 (38) |
| Small (docs) | 4 (7) | $6.11 ($6.32) | 4.5 (6) | 150k (173k) | 59 (51) |
| Close (docs) | 1 (0) | $0.69 | 2 | 91k | — |
| Standard (UI), terminal | 4 (0) | $15.85 | 16.5 | 179.5k | 1,479 |
| Standard (code), terminal | 1 (0) | $14.13 | 17 | 177k | 2,271 |

Medians by project:

| Group | TIMC | BBH | IM |
|---|---|---|---|
| Standard (UI) | $15.56, 16 turns, 739 lines (n=4) | $6.56, 8 turns, 29 lines (n=1) | $11.60, 8 turns, 420 lines (n=3) |
| Standard (code) | $14.19, 18 turns, 527.5 lines (n=2) | — | $7.94, 8 turns, 844 lines (n=2) |
| Standard (docs) | $7.06, 8 turns (n=1) | — | $4.68, 9 turns (n=1) |
| Small (code) | $6.79, 8.5 turns (n=4) | $8.46, 7 turns (n=5) | — |
| Small (docs) | $6.46, 4 turns (n=2) | $6.55, 6 turns (n=1) | $5.52, 5 turns (n=1) |
| Standard (UI), terminal | $15.85, 16.5 turns (n=4) | — | — |
| Standard (code), terminal | $14.13, 17 turns (n=1) | — | — |

## 2. Compared with D26

**Cost and turns rose in every code group.** How far that says something about the harness differs by group.

- **Standard (UI): the sign isn't settled.** One added run moved the median by $1.20 to $1.56 (Evidence/research/19-d27-validation.md:23), about the size of the gap to D26.
- **Standard (code): the rise is TIMC's alone.** IM's two runs, $7.27 and $8.62, sit beside IM's one D26 run without a UI check, #171 at $7.86. TIMC's two runs carry the owner's eval rounds: $6.93 on #97 (:471), and $6.86 on #105 (:674), which also counts the move to Sonnet.
- **Small (code): up in both projects that ran it,** for different causes. BBH runs `ui-check` on two platforms (UI block $1.97, n=5) and diagnosed #191 ($4.48). TIMC had two launches, #83 and #109, and the owner's added builds. The route block and the fresh close are the harness's.
- **Epic closes: down.** This is the cleanest comparison, because the work and the diffs are alike in all three projects. D27's four have a median of $6.11 and 4.5 turns. D26's five had $8.16 and 6 turns. They fell in TIMC and IM and rose in BBH, where #167 also sat through a usage limit (:1511).

**The same harness gave different medians as projects came in.** Standard (UI) went $15.55, $13.99, $12.73, $13.99 and $12.79 as runs were added (:23), with nothing installed in between. TIMC's runs came first, then BBH's, then IM's, so project and time can't be told apart.

Block medians, D26 in brackets:

| Group | Route | Plan | Build | UI | Review | Close |
|---|---|---|---|---|---|---|
| Standard (UI), n=8 (15) | $0.82 (—) | $2.05 ($2.26) | $1.94 ($2.56) | $2.99 ($1.72) | $4.72 ($3.74) | $0.61 ($0.32) |
| Standard (code), n=4 (5) | $0.36 (—) | $1.48 ($1.64) | $1.94 ($1.40) | — | $3.71 ($2.05) | $0.52 ($0.31) |
| Small (code), n=9 (5) | $0.49 (—) | $1.25 ($1.22) | $0.63 ($0.76) | $1.28 ($0.42) | $2.72 ($1.29) | $0.50 ($0.24) |

**What can be read as the harness's own cost:**
- **The close block: up.** It is close to a fixed step, between $0.29 and $0.74 on all 28 runs with a close block that weren't Epic closes.
- **The plan block: about flat.**
- **The route block where drafts are rare:** `/route` itself costs about $0.15. The rest is the session's first call, which any session pays.

**What can't:**
- **Totals,** which hold drafts, launches, owner rounds and outages.
- **Build,** which holds #105's eval rounds.
- **UI,** which holds #85's draft work and follows the number of checks.
- **Review,** which holds the owner's rounds after G2.

IM's three Standard (UI) runs are the nearest to like for like. Their plan, build and review sit inside IM's D26 range. Only UI and close are up.

**The terminal trial shows no platform effect.** Within TIMC, Standard (UI) is $15.85 in the terminal and $15.56 in the app, n=4 each, on diffs of 1,479 and 739 lines. The owner closed the trial to keep one path (:2045).

## 3. Where the price goes

| Block | Spend | Share |
|---|---|---|
| Review | $122.25 | 35.5% |
| Build | $62.48 | 18.2% |
| Plan | $49.48 | 14.4% |
| UI | $44.36 | 12.9% |
| Close ($23.48 of it the four Epic closes) | $37.93 | 11.0% |
| Route | $27.49 | 8.0% |

TIMC's 18 runs are $228.13 of it (66%), IM's 7 are $60.03 and BBH's 8 are $55.86. TIMC also has 9 of the 10 main sessions over 200k.

**Off the planned path: $59.27, 17.2%.** The owner's own additions, device checks and choices come to $25.00 and 34 turns. The real-model eval rounds come to $19.19 and 26 turns. The environment and the project are $4.89 and $2.52.

The harness's part depends on two labels:

| What is counted as the harness's | Cost |
|---|---|
| Its own steps only | $5.55 |
| Plus the terminal's `/model` stop | $7.67 |
| Its own steps, $0.55 of that stop (#82) and the $12.33 of eval rounds that came after G2 | $18.43 |

This is what harness steps caused, not what D28 will save. #83's launch is $2.49 of it, and running it in `/close` would have saved about $1 (Evidence/research/19-d27-validation.md:521).

**The largest items:**

- **Eval rounds, TIMC only.** The price is the context they are carried in, and the fixes each round sets off. #97's four pasted logs cost about $2.50 to carry (:472), #105's one log about $1.50 (:676) and #83's about $0.80 (:522). The project then added a tally, and the owner closed the candidate (:2039).
- **#85's draft, $10.56** (:869), an interactive prototype built with the owner over many rounds. Most of it sits in the UI block.
- **Cache rewrites, about $11.6** (3.4%):
  - **The owner's pauses:** #93 (:419), IM #184 (:1713), #185 (:1806) and #186 (:1876).
  - **The environment:** a usage limit on #85 (:875) and BBH #167 (:1511), and a Defender scan on #82 ($2.98, :241).
  - **The terminal's `/model` switches, $4.09:** a harness setting that #11 §16 removes.
- **Session starts.** The 33 runs opened 98 sessions. In the app, a first call is $0.20 to $0.32.
- **Review's loop after G2.** CI took 7 of the 10 minutes of #107's answer (:766). Doc-only re-reviews cost $1.51 over nine runs and found nothing (:2019).

**The harness's own mechanics cost at least $29.67 (8.6%)** where a call could be labelled, counted with `trail.cjs`:

| Mechanic | Spend |
|---|---|
| `handoff-check` | $13.42 |
| `close.cjs` | $7.08 |
| The PR tools | $5.38 |
| Posting to the issue (a floor) | $1.82 |
| `gh pr` create and ready | $1.79 |
| `git push`, where visible | $0.17 |

- Each call is priced whole, with the context it reads, and most are planned steps. So this is not a saving to claim.
- About $10.60 more sits in calls whose command the tool doesn't show.
- The desktop app's own wrap-up calls were D26's largest such item ($27.98, 9.6%). They can't be seen for D27.

**`ui-check` itself is not what grew.** On app Standard runs for code and UI it was about 9% of spend, against 13% in D26. That is direction only, because the mix of runs differs.

## 4. Did D27 hold?

"Earned" means the runs show the change doing its job. "Held" means it was followed, with little or no visible gain.

| Change | What happened | Verdict |
|---|---|---|
| D27 §1 `/route` | Entered 32 of 33 runs (Evidence/research/19-d27-validation.md:11). It asked an avoidable or overridden question on #105, #85 and BBH #196 | Earned |
| D27 §2 Condense an amended plan | 3 runs, no owner question. On IM #185 it cut three sections too many and restored them (:22) | Earned, small n |
| D27 §3 The loop after G2 | CI and the head were checked each time. Rewriting the handoff after each commit earned nothing (:14) | Half earned; #11 §15 cuts the rest |
| D27 §6 CI that never starts | Its one case, #115: the builder stopped after 12 minutes (:944) | Held, n=1 |
| D27 §8, §23 No builder screenshots, few images | Builders read 2 images over 50 forks, counted with `trail.cjs`. `ui-check`'s budget is worded two ways, and 11 of 18 first checks read more than 3 (:15) | Earned; the wording needs fixing |
| D27 §11 Auto-fix off on promote PRs | 2 of 2, though neither came from `/close`. The scripting-runtime line wasn't tested | Held |
| D27 §12 Epic close in one command | 4 of 4, with fewer turns than D26 | Earned |
| D27 §13 Needs outside the repo, before G1 | Not recorded. At least two runs had a case: TIMC #83 (a spend limit and Production variables, :480, :521) and BBH #205 (what a workload installs, :1465). The log doesn't say whether `/scope` checked either | Unknown |
| D27 §14, §16 Wording quoted and applied at G2 | Followed wherever the log shows it, with #97 a near case (:431, :455) | Held |
| D27 §15 G1 rules checked against the red-team skill | Ran, but the red-team's own review did most of the catching | Held |
| D27 §17 The light lane | 0 uses in 33 runs (:22) | Idle; remove |
| D27 §19 Copilot off | 33 of 33 (:21) | Earned |
| D27 §20 `/layout-epic` | One run, $1.73, against $1.32 and $1.53 by hand in D26 (:22). It also moved more issues | Held, n=1 |
| D27 §21, §22 Small dependency removal, audit first | No case came up | Untested |
| D27 §24 Narrow `ui-check` re-check | 11 runs, all in scope, $0.57 to $1.36 each (:16, :744). At most one found anything new | Held; pays as a fix's only device test |
| D27 §25 `bash-guard` | 2 correct refusals, #97 and #107 (:20) | Earned |
| D27 §26 G2 fixes by size | Followed at G2 on 29 of the 30 runs where it applied. Missed on #86 (:365). It doesn't reach work before `/review` | Earned; #11 §9 widens it |
| D27 §27 UI scope named at G1 | `ui-check` never widened its own scope, on 18 of 18. The review session added to it on BBH #205 and #196, and #196 left out Windows after a denied command (:15) | Earned; it doesn't cap cost |
| D27 §28 A fresh session for `/close` | Followed, and the close block rose. The late rewrite it guards against has no clear D27 case | Held; costs more than it saves so far |
| D27 §29 `/review` in the build's session | Opened at 82k to 98k on 11 of 14 app Standard runs. Higher where the owner worked there first | Earned |
| X1, X4, X5 (three removals) | No cost recorded | Earned |
| X2 Known-failure path removed | One cost, on #82: a refused handoff and one turn (:269) | Earned |
| X3 Plan budget as a warning | 32 of 32 plans passed (:18). The checks alone cost about two cents a run less. Two valid plans were still trimmed | Earned |
| X6 `docs-gate` only reports | 0 denials, against 47 in D26 (:19). The log shows no catch of the hook's own | Removing the denial earned; the hook didn't |

**Dropped or not part of the harness:** D27 §5 and §10 were dropped before D27, and §4, §7 and §9 were study tooling.

**The trials:** the terminal and Duet ran, and the owner closed both (:2045, :1222). The Sonnet main session, and the Artifact tool and connectors turned off, never ran.

**What research/16 expected, against what happened:**

| Expected from D27 | Result |
|---|---|
| Screenshots were the largest lever on cost | Images fell: `ui-check` read 138 over 18 runs, against 325 by all of D26's subagents. No cost saving shows |
| A narrow re-check avoids a near-second UI pass | Held on scope. On two runs it cost about as much as the first check |
| G2 fixes by size shrink the review | The routing held. The saving isn't visible, and the owner's rounds sit in that block |
| A fresh close avoids a late rewrite | Followed. The close block rose |
| No fresh session before `/review` | Held, except after the owner's own work in the session |
| Epic closes take fewer turns | Held |
| Fewer stalls | Held for hung commands. A Defender scan still stalled E2E on #82 for 80 minutes (:241) |

## 5. Quality

**Seven findings were marked blocking. All seven were fixed before merge.**

| Found by | Runs |
|---|---|
| The red-team at G2 | TIMC #81; IM #183 (Evidence/research/19-d27-validation.md:1641), #185 and #186 (:1875) |
| `ui-check` | BBH #197 and #191 |
| The narrow re-review after a fix | TIMC #84 (:743) |

Three more were high but not marked blocking, all on BBH: #193's wrong plan premise (a 9, from the red-team), a crash already on `main` that #193's check found, and an open row on #196.

**What each step found:**

- **The red-team's full review** left something to fix on 28 of 33 reviews. The five empty ones were all on Small runs, three in TIMC and two in BBH. Keep it on every PR.
- **`ui-check`** found a fault that was then fixed on 8 of 18 runs: BBH 4 of 6, TIMC 3 of 9, IM 1 of 3. On BBH these were faults the red-team and CI can't see. No rule could name the empty runs in advance.
- **The narrow re-review** found something on 6 of 29 runs, mostly after code changes. After doc-only fixes it found nothing on nine priced runs. Its one catch there was on BBH #195, the Duet run (:1220).
- **The Epic-close audits** made 27 findings over four closes, 26 of them about docs (:615, :1055, :1503, :1991).
- **The owner's own checks** found what no step could: real-model answers, and behaviour on a phone. All of those defects were on TIMC.

**The build often leaves docs untrue.** The red-team or the re-review found such a line on 16 of 26 code runs: TIMC 10 of 15, IM 5 of 5 and BBH 1 of 6. `docs-gate` doesn't fix that. On IM #153 it named the right doc in 8 of 14 reports, and the builder kept the doc as accurate (:1946).

**Wrong statements reached the owner uncorrected,** about four kinds in each project. Each cost a turn or nothing, except on BBH #196, where three Windows criteria went untested (:1276). The harness's own are:
- `/model opus` asked for in the app, where it does nothing (#11 §16);
- advice against the "Update branch" button the repo requires, and a close that stopped with its reason reversed (#11 §20, §22);
- a doc line promised to `/close`, which has no docs step (#11 §24);
- `/scope` saying a clear-context accept saves the plan (#11 §2).

**Safety:**
- On IM #185, `ui-check` saved a test file in a personal folder outside its scratch area, then deleted it there (:1804). No harm came of it. #11 §25 answers it.
- Auto mode's classifier denied commands on IM #183 and BBH #196, and a built-in check refused one on #105 (:20). On #183 the builder stopped and asked, which was right. On #196 `ui-check` skipped Windows. On #105 the session made the same edits with the Edit tool.

**Escapes can't be judged yet.** D27's tracking dates run from 2026-12-23 (:102) to 2027-01-01 (:866). One is already recorded, a version line in IM #186's README (:1872).

## 6. Owner turns

The 33 runs took 343 owner turns: 245 on the planned path and 98 off it.

| Cause of the 98 | Turns |
|---|---|
| The owner: 26 for eval rounds, 34 for device checks and added scope | 60 |
| The harness | 22 to 25, by label |
| The environment: usage limits, an outage, a dropped push, a classifier stop | 8 |
| The project: a flaky test, an eval case's own rule | 5 to 8 |

The range is #83's three launch steps, which can be read as the project's. 84 of the 98 are TIMC's, 11 BBH's and 3 IM's. On 28 of 33 runs the harness caused none or one.

**Targets:** Standard's 7 turns were met on 1 of 19 runs (IM #184), against 3 of 20 in D26. Small's 6 were met on 7 of 13, against 8 of 12.

**Standard's target equals its shortest path.** A run that scopes at once has seven planned turns: `/route`, the G1 dialog, the accept, `continue`, `/review`, the G2 answer and `/close`. Four of those carry no decision.

| Route | Planned turns |
|---|---|
| Standard, scoped at once | 7 to 9 |
| Standard, drafted first (8 runs) | 10 to 16 |
| Small | 5 or more |
| Epic close | 4, or 5 on IM #181 |

**Where the harness can give turns back:**
- **The bare `/review`.** On 13 of 19 Standard runs the log records no work by the owner in the pause before it.
- **Extra G1 dialogs.** The app's dialog holds four questions. Four runs needed two or three dialogs (Evidence/research/19-d27-validation.md:79, :125, :1549). The other 15 needed one.
- **`continue`,** typed on 17 of 19 Standard runs. It could go only if the app offers a clear-context accept, which nobody has checked since the first version.

**Waits.** The harness's own waits are mostly CI. On IM's three longest Standard runs, most of the time was the owner's. All 33 run tables have a time column, but only 16 give the owner's share, so D27 has no baseline in minutes.

**Context.** 10 of 33 main sessions passed 200k, 8 of them among the 28 app runs. The usual causes were pasted eval logs, long drafts and work added after G2.

## 7. The harness's weight and what each step earned

| Part | Characters |
|---|---|
| Scripts | 39,789 |
| Skills | 32,643 |
| Hooks | 20,297 |
| Agents | 9,659 |
| Templates (CLAUDE.md, settings.json) | 8,469 |
| **Total, 23 files** | **110,857** |

**The text itself is cheap.** A skill loads only when its step runs, and hooks and scripts reach the context only when they print. In D26 the harness's text was about 3k tokens of a session's 78k start. The weight the owner feels is in steps and turns.

**D27 carried 31 changes, of which 6 were removals** (Evidence/research/19-d27-validation.md:2046). D28 turns that around.

**The removals, and why each is safe to try:**

| What goes | What the runs show | What still covers it |
|---|---|---|
| `docs-gate` (4,743 characters) | Reported on 30 of 33 runs, with no catch of its own in the log (:19) | `stale-docs.cjs` in the build, and the red-team |
| The light lane | 0 uses. It would also drop the red-team by default | Small |
| `/route`'s "lay out the Epic" row | 0 uses. In all three layouts on record the Epic issue didn't exist yet | `/layout-epic`, typed by the owner |
| The stop on Sonnet, and `opusplan` | Cost 7 turns over five terminal runs | One path, on Opus (#11 §16) |
| The CI wait and handoff rewrite after each fix commit | Nothing reads the rewritten line (:14) | One wait on the final head (#11 §15) |
| The re-review of doc-only fixes | Nothing on nine priced runs | The Epic audit; the owner can ask |
| The re-review after Low code fixes (§10, change 16) | Nothing on the five runs it covers, $1.12 | The full review before it, CI, and the escape pass |
| Four overlapping rules for one re-check | They partly undo each other | One rule (§10, change 5) |

**Kept because they earned it:** the red-team on every PR, the full `ui-check`, the Epic audit, the surveyor, the plan limits, one builder per plan, and `/clear` after G1.

**Not measured:** `check-gate`, `finish-guard` and `file-check`. The log has no count of what they caught. Each project's `hooks.log` does, so D28 starts with that count.

## 8. The log's open questions

Evidence/research/19-d27-validation.md:2012 to :2021, in order.

### 8.1 What does a fresh session's first call cost?

In the app, $0.20 to $0.32 over 78 first calls. In the terminal, mostly $0.05 to $0.23 over 20 calls, all on TIMC and partly on Sonnet.

Whether a fresh start pays was tested with the log's crossing rule (:793), which is the app's: it pays above 93k plus 1.5M divided by the calls that follow.
- **After G1:** it paid on 11 of 14 app runs. Keep it.
- **Between a draft and `/scope`:** on 2 of 8 app runs. Its purpose is clean planning, which cost doesn't measure.
- **Before `/close`:** on 1 of 32, TIMC #109. #81's can't be told, and the five terminal closes are judged by the app's figures. 31 of 32 closes came within 17 minutes of the review's last call, inside the cache's hour.

The close is the one to test, and change 6 does. The late rewrite it guards against came 3 times in D26's 34 runs, at $1.07 to $1.25.

### 8.2 `opusplan` against `opus`

Settled in favour of `opus`, for one path and not for a proven saving. In the app the setting did nothing, because the owner's model was Opus. In the terminal it saved on long Sonnet drafts, and cost 7 owner turns and $4.09 of cache rewrites over five runs. TIMC's medians are level (§2).

One question stays open and unplanned: whether Sonnet could carry long drafting sessions in the app without losing quality.

### 8.3 How often does a builder pass 200k?

On 6 of 32 runs, all TIMC Standard: #80, #81, #82, #84, #85 and #115. That is 7 forks and 216 calls (:2014). BBH and IM had none.

Four of the six are explained by the size of the feature. #82 passed only after E2E ran under the Defender scan. #115's cause isn't clear.

Plan size doesn't predict it: #93 stayed at 182k from a 19.9k plan, and #115 reached 225k from 13.1k. The data doesn't support a rule for splitting a build. It would need the builder's context at each commit, which change 15 records.

### 8.4 Should a separate agent grade the build's tests?

No. D27 has 7 scored findings about tests on 6 of 34 runs, against one in D26. Two were blocking, both in IM's data-ownership work: on #183 a test passed while the code broke the criterion (:1641), and on #186 the tests never combined the old indexes with a second user (:1875).

Today's red-team caught both, and each needed the code and the data's state, not only the test file. CI already re-runs every test outside the builder. Two cases in one project is little evidence, so the escape pass (change 16) can reopen this.

### 8.5 One harness, or one per platform?

One. About ten lines in the installed files depend on the client, and none is in a hook or script. Two copies would duplicate 110,857 characters to separate them.

It would reopen only if the owner supports a second client again, and either a hook has to behave differently or a skill holds more than a handful of such lines (:2016).

### 8.6 What makes the harness feel heavy?

Not the text (§7). Off the planned path, it is mostly the owner's and the project's work (§6). On it, the harness's structure is what's left: seven turns on Standard, the extra dialogs and the drafts.

With the same harness, IM's Standard runs had a median of 8 turns (UI n=3, code n=2) where TIMC's app runs had 16 and 18. The steps with the least to show for their cost are in the loop after G2, and the owner has already taken most of those cuts.

### 8.7 When should `/review` start in a fresh session?

Rarely. On the planned path, clearing first clearly pays on no app run. Three reviews sit about at the crossing: #107, BBH #193, and #109's first one, which was for the owner's added work. The clear win was #105, at 343k after the owner's rounds: about $0.80 (:675).

6 of 9 Small (code) runs and 2 of 4 Epic closes opened `/review` over 130k, where the rule would add an owner turn. The rule also assumes a cleared session starts at 93k, and the one measured started at 81k. At that figure the three near the crossing would pay slightly.

No harness file tells a session how large it is, either. Change 4 replaces the number with something the session can see.

### 8.8 Can doc-only fixes skip the re-review?

On this data, yes, as #11 §15 has it. Nine priced runs, nothing found, $1.51. The one wrong line was on BBH #195 (:1220), where a wrong premise in the plan was copied into a guideline.

The risk is real: text the session drafts is often wrong the first time, and the full review is what catches it. A G2 doc fix comes after that review. Only escapes can settle it (change 16).

### 8.9 Can medians be compared across projects?

Not as the harness's cost. They describe which issues were run. Plan and close, outside Epic closes, are the closest to a fixed price in every project. Diff size orders cost only in Standard (UI).

D28 should be read by project first, and beside each run's planned-path cost.

### 8.10 Should `/scope` aim lower than the 20k ceiling?

No. Eight plans left `/scope` over 17k and five of them were amended. One then crossed 20k, IM #185, from 19.1k to 20.6k. Condensing it cost a few cents and no owner turn.

A lower target would cause more trims than it saves. Large plans come from large features, so the lever is splitting the issue.

## 9. The candidates and the owner-taken sections

The log has 37 candidates, R19-1 to R19-37 (Evidence/research/19-d27-validation.md:2027 to :2063). Read from the end of each row:

| Status | Candidates |
|---|---|
| Taken into #11 and still standing (22) | The rest |
| Seen once (10) | R19-7, R19-8, R19-11, R19-17, R19-26, R19-27, R19-29, R19-30, R19-33, R19-36 |
| Closed (3) | R19-6, R19-13, R19-15 |
| Research (1) | R19-4, the owner's usage readings |
| Open (1) | R19-12, a pass rule for a check that varies |

### The sections the owner has taken

| #11 | In D28 |
|---|---|
| §1, §11, §17, §19, §23 | As written (change 19) |
| §3 | Carried by the plan's `Before review` line (change 1) |
| §15 | **Changed:** its `ui-check` clause (change 5), and no re-review after Low code fixes (change 16). The rest as written (change 17) |
| §16 | As written (change 18) |
| §8, §20, §22, §24 | As written, §20 and §22 together (change 10) |
| §25 | As written, plus one clause (change 11) |
| §5 | As written, in the harness (change 20) |
| §2 | **Changed:** a corrected sentence, no save step (change 7) |
| §9 | **Changed:** any point after G1, not only G2 (change 12) |
| §13 | **Changed:** no number, with the owner's explicit yes (change 4) |
| §18, §21, §26 | **Changed:** merged into one rule (change 5) |
| §4 | Answered: no agent (change 21) |
| §6, §7, §10, §12, §14 | Stay withdrawn |

### Seen once: held out of D28

Each rests on one run, or on several runs with different mechanisms, and would add a step. #11 §17 keeps these in the log until a second run shows the same thing.

**Already candidates:**
- **R19-7:** a required CI failure that `main` already has (#82).
- **R19-8:** stopping local E2E when the machine is at fault (#82, during the Defender scan). #81 showed the same symptom, but not the builder behaviour this would change.
- **R19-11:** checking the PR's head after every push (#86). #11 §15's final wait covers the end of a run.
- **R19-12:** a pass rule for a check that varies (#93, :421). Open in the log, and held to one run here.
- **R19-17:** clearing between draft rounds (#85).
- **R19-26 and R19-33:** a step stopped or skipped after a denied command. The trigger is the environment's, and each would change a different step.
- **R19-27:** a next-step box that asks only one of several decisions (BBH #191).
- **R19-29, R19-30 and R19-36:** none came back with the same mechanism.

**New in this analysis:**
- **The session running the owner's eval itself** (#105). It spends the owner's money, so it would need a yes with an amount.
- **Leaving a long local suite to CI.** The projects' own checks never ran past 5 minutes, about 86 s at the longest by `hooks.log`. Only #82 did, under the scan.
- **A builder diagnosing on a device** (BBH #197, :1304, :1332). The build skill forbids it, and it found the cause.
- **Condensing that cut too much** (IM #185).
- **A doc fix that states a new fact** (BBH #195).
- **The layout skill assuming the Epic issue exists.**
- **Optional questions after the G2 answer,** on four runs with four mechanisms (:1019, :1311, :1443, :1878).

**One reading, confirmed by the owner on 2026-12-12: two runs count when they share a cause.** G2 replies left a decision unanswered on 3 of 34 runs, one in each project, by three mechanisms (:946, :1388, :1949). Counted by outcome, that passes #11 §17's two-run test. Counted by mechanism, as the log has done and the owner confirmed, it doesn't. Only #115's has a fix on its way, #11 §19.

## 10. D28, change by change

**The aim:** remove first. Nothing here adds an agent or a hook; the `ui-check` kit adds scripts. "Net" is the plan's own estimate of steps, owner turns on a run that meets the case, and characters of installed text.

| # | Change | In #11 | Net |
|---|---|---|---|
| 1 | Standard starts its own review, unless the plan's `Before review:` line names an owner step | §27 | −1 turn, +240 |
| 2 | Remove `docs-gate`, after one count of `hooks.log` | §28 | −1 step, −4,970 |
| 3 | Remove the light lane and `/route`'s layout row | §29 | −2 steps, −1,250 |
| 4 | Clear before review on a trigger the session can see, not at 130k | §30 | +130 |
| 5 | One rule for the narrow `ui-check` after G2 | §31 | −1 step, +150 |
| 6 | Trial: `/close` in the review session within the hour | §32 | −1 step, +60 |
| 7 | `/scope` says not to accept with a cleared context | §33 | −70 |
| 8 | Close the two trials that never ran | §34 | — |
| 9 | Count `check-gate`'s repeat run, then decide | §35 | — |
| 10 | Fix the wrong statements: #11 §8, §20, §22 and §24 | §36 | −1 turn, +900 |
| 11 | `ui-check` keeps its files in its scratch area: #11 §25 | §37 | +270 |
| 12 | New scope after G1 goes through the builder | §38 | +130 |
| 13 | More than four G1 decisions in one numbered message | §39 | −1 turn, +200 |
| 14 | One unit for `ui-check`'s image budget, with a total in the brief | §40 | +80 |
| 15 | Measure D28 so the causes can be read | §41 | Study only |
| 16 | No re-review after Low code fixes, and an escape pass after 2027-01-01 | §42 | −1 step, characters not estimated |
| 17 | One CI wait, no handoff rewrite, no re-review of doc-only fixes | §15 | −2 steps |
| 18 | One harness, on `opus`, for the app | §16 | −1 step, −200 |
| 19 | Install §1, §3, §11, §17, §19 and §23 | Taken | +700 |
| 20 | The `ui-check` kit, in the harness | §5 | +120, and the kit's own code, not estimated |
| 21 | No test-grading agent | §4 | — |
| 22 | Keep the rest, with a verdict on each D27 change (§4 above) | — | One tracker row |

**The total, by estimate:** nine steps fewer, and about 107,300 characters against 110,857, before the kit's own code. The turns don't add up, because each applies only to its own case. If `docs-gate` stays, the total is about 112,300, and D28 is heavier than D27.

Changes 1 to 16 are written out as sections 27 to 42 of the issue. The rest need only a note:

- **17, #11 §15.** Where a re-review still runs (change 16), it runs beside CI. The final wait checks the required jobs by name on the pushed commit, and that this commit is the PR's head, so a push GitHub drops can't pass on old checks. #107's and BBH #193's 7-minute waits were single waits that stay. The gain is the overlap and the rewrites, mostly on TIMC and BBH.
- **18, #11 §16.** The docs and tests that still describe the Sonnet switch change with it. No app run should notice.
- **19.** #11 §11's tag and promotion still need the owner's yes at the time. Planning them for `/close` doesn't approve them. #11 §23 can only show whether messages get longer, since no D27 turn asked what a term meant.
- **20, #11 §5.** The analysis proposed a trial in the two web projects; the owner chose to build it into the harness now. It serves web projects only. When building it, have it prove that the running build is the commit under review, since a reused build at another commit would approve code nobody looked at. Compare `ui-check`'s cost on its first two runs. #81's narrow re-check cost $0.82 against $0.89 for the full one, which is the setup it would save.
- **21, #11 §4.** If the escape pass finds a defect that a passing test claimed to rule out, try one line in the red-team's brief first.
- **22.** One tracker row covers D27 §13, §21 and §22 with three values: no case, met, missed. D27 §13's row starts from #83, its first likely case.

**Before installing:**
1. Count each project's `hooks.log` for `docs-gate` and `check-gate`.
2. Check on a scratch issue whether the app's G1 accept offers to clear the context.

**The main risk.** D28 cuts checks after G2 before any D27 escape window has closed. The owner's cut at triage adds to that: a Low code fix now merges with CI and no second reader. What stays is the full review on every PR, and the re-review after every amend and after any code fix that scores 7 or more, is blocking or has no score. No other review step goes before the escape pass.

**What not to expect.** A large fall in cost. The harness's own off-path cost was $5.55 to $7.67 of $344.02.

## 11. Targets

**D27 against its own targets:** it missed most of them.

| Target | Result |
|---|---|
| Standard (code), at most $7.49 | Missed: $10.77 (n=4), 1 of 4 runs under |
| Standard (code), at most 7 turns | Missed: 12.5, none of 4 |
| Standard (UI), below D26's $11.14 | Missed: $12.80 (n=8), 2 of 8 under |
| Standard (UI), at most 7 turns | Missed: 11, 1 of 8 |
| Small (code), at most 6 turns | Missed: 7 (n=9), 3 of 9 |
| Small (docs), at most 6 turns | Met: 4.5 (n=4), 4 of 4 |
| Main session at most 200k | Met on 23 of 33 runs, and on 20 of 28 in the app |

**For D28,** set by the owner on 2026-12-12. The two Standard cost lines are D27's missed results used as the new bar. They are looser than D27's targets, so passing them shows a gain on D27 only.

| Group | Target | Read it with |
|---|---|---|
| Standard (UI) | Below $12.80 and 11 turns | Each project's own median. A run scoped at once with `Before review: none` plans 6 turns |
| Standard (code) | Below $10.77 and 12.5 turns | Each run's planned-path cost against $7.49. A batch with no eval issue could well pass with no gain |
| Small (code) | Below $7.81, at most 6 turns | The planned path stays at 5 |
| Small (docs) | At or below $6.11 and 4.5 turns | D28 changes little here |
| Standard (docs) | Below $5.87 and 8.5 turns | Direction only, n=2 |
| Close (docs), terminal, Duet | None | Reported apart |
| Review block | Below $4.72 (UI), $3.71 (code), $2.72 (Small code) | Runs with owner rounds after G2, apart |
| Close block | Below $0.61, $0.52 and $0.50 | Trial and fresh closes, apart |
| The harness's off-path turns | At most 1 a run, and fewer in all than D27's 22 to 25 | New in D28. Reported apart from the owner's own checks and added scope |
| Main-session peak | None over 200k from a harness cause | Every run over 200k, with its cause |
| Speed | No owner message between `continue` and G2 when the plan says `none`; one CI wait per G2 answer | D28's minutes become the baseline |
| Harness weight | About 107,300 characters before the kit, with no new agent or hook | About 112,300 if `docs-gate` stays. The kit's code is counted apart |
| Quality and safety | No blocking finding merged without the owner's acceptance; no escape of priority 8 or above traced to a skipped check; no file written outside `ui-check`'s scratch area; no denied command worked around; none of the wrong statements in §5 | Escapes, after each run's tracking date |

## 12. Triage

**2026-12-12:** the owner decided the changes in five dialogs. Four rest on sections taken before and weren't asked again. All 22 are in D28's plan, two of them changed at triage. None was dropped.

| Change | #11 | Decision |
|---|---|---|
| 1. Standard starts its own review | §27 | Taken |
| 2. `docs-gate` goes, after the count | §28 | Taken |
| 3. The light lane and the layout row go | §29 | Taken |
| 4. Clear before review on a visible trigger | §30 | Taken. It replaces §13's 130k, the owner's own number |
| 5. One rule for the narrow `ui-check` | §31 | Taken |
| 6. `/close` in the review session, a trial | §32 | Taken |
| 7. A corrected sentence in place of §2's save step | §33 | Taken |
| 8. The two idle trials close | §34 | Taken |
| 9. Count `check-gate`'s repeat run | §35 | Taken |
| 10. The wrong statements, fixed together | §36 | Taken |
| 11. `ui-check`'s scratch area | §37 | Taken |
| 12. New scope after G1 through the builder | §38 | Taken |
| 13. More than four G1 decisions in one message | §39 | Taken |
| 14. 3 images for each `Check:` line | §40 | Taken |
| 15. What D28 records | §41 | Taken, with every field |
| 16. The escape pass | §42 | **Changed:** the re-review after Low code fixes goes in D28, not after the pass |
| 17, 18, 19 and 22. Sections taken before, and the verdicts | §1, §3, §11, §15 to §17, §19, §23 | Stand. Not asked again |
| 20. The `ui-check` kit | §5 | **Changed:** built into the harness now, not a trial |
| 21. No test-grading agent | §4 | Taken. The question is closed |

**Also decided:**
- **#11 §17's "two runs"** means the same cause, as the log has counted.
- **The bar is D27's medians,** the owner's goal for D28, read beside D27's $7.49 target.
- **A new limit on the turns the harness itself causes:** at most one a run, and fewer in all than D27's 22 to 25.

**What change 16 covers.** The question to the owner said the re-review after low-priority code fixes had found nothing in nine runs. Nine is the count for every session code fix with no blocking finding. Only five of those runs had nothing but Low code fixes (TIMC #97, #101, #105 and #109, and IM #153; $1.12 of red-team). §42 is written for those five, with Low as the red-team's own scale has it, 6 or under. The owner confirmed that rule with the corrected count.

**Next:** the taken sections go to ProdHarnessConfig#11 at the owner's word. Building D28 is a separate step.

## 13. Added when D28 was built (2026-12-13)

**`docs-gate` was removed, on the count #11 §28 asked for.** Since 2026-11-23, the three projects' `hooks.log` files hold 119 reports (TIMC 84, IM 24, BBH 11). 37 came in a main session; the rest came in a build, which had just run the same script itself. A flagged doc was edited after 12 of them, all on TIMC. Each of those edits followed a G2 answer, an owner's decision or a red-team finding, not the report.

**`check-gate`'s repeat run was dropped, on the count #11 §35 asked for.** The gate ran 102 times (TIMC 67, IM 19, BBH 16) and never failed. 63 of those runs (43, 12 and 8) came after a passed `full` with no logged edit since, about 20 minutes in all. The gate now skips a tree that a passed `full` proved, when `full` runs every `fast` command. That holds on TIMC and IM. BBH's `full` builds another configuration, so its repeat stays. In the same period `finish-guard` let 48 builds through and sent none back, `file-check` reported 2 lint failures, and `bash-guard` denied 6 commands.

**What the harness's own steps cost,** by `trail.cjs mechanics`. A call is priced whole, its context included, and counts once.

| Step | D26, 34 runs, $291.66 | D27, 33 runs, $344.02 |
|---|---|---|
| Waiting for CI | $4.21 (1.4%) | $6.75 (2.0%) |
| Writing and checking the plan and the handoff | $23.41 (8.0%) | $23.73 (6.9%) |
| The `stale-docs` list | $6.03 (2.1%) | $2.45 (0.7%) |
| The close script | $3.30 (1.1%) | $7.12 (2.1%) |
| Auto-fix off | $0.77 (0.3%) | $1.24 (0.4%) |
| Plan and handoff comments | $3.33 (1.1%) | $4.71 (1.4%) |
| Marking the PR ready | $1.37 (0.5%) | $1.87 (0.5%) |
| Each session's first call | $14.68 (5.0%) | $15.58 (4.5%) |

Some of these calls also do the run's own work, so the table is an upper bound. The plan and the handoff cost the most of the steps it lists.

**The weight target was missed.** D28 is about 114,700 characters before the `ui-check` kit's own code, against D27's 110,857 and the estimate of 107,300. Removing the hook and the light lane took out about 6,000. The estimates were low for the rest, mostly `handoff-check --ci`, the close's containment proof and the review's rules for what follows G2. The kit adds about 17,400. No agent and no hook was added, and there is one hook fewer.

**The kit, tried on a clone of TIMC:** 61 seconds from nothing to a served build at a given commit (install, build, start), and 4 seconds to bring the same build back. IM has no `ui` field yet. Its app needs an in-memory database, a stand-in sign-in service and seed data started together, and that script belongs in IM's repository.

**Standard-tier medians for the README,** which shows one column per version:

| | Runs | Cost | Main peak | Owner turns | Lines added |
|---|---|---|---|---|---|
| D26, every Standard run | 21 | $8.67 | 152k | 9 | 423 |
| D27, in the app | 14 | $11.54 | 159k | 9.5 | 506 |
| D27, in the terminal | 5 | $14.39 | 177k | 17 | 1,439 |
| D27, both | 19 | $13.76 | 160k | 13 | 616 |

The README gave D26's median as $9.64 over 20 runs. One more Standard run finished after that count.
