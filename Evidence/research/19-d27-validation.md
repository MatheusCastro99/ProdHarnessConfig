# R19: Validating D27

Started 2026-11-23. This is the log of the runs after D27, judged against ProdHarnessConfig#9 §1–§31 and the targets in [research/16](16-d26-meta-analysis.md). D27 was installed in all three projects on 2026-11-23, from `a271d41` (ThisIsMatheusCastro #87, InvoiceMe #188, BabyBuddyHelper #201). Every run is priced by [scripts/runs.js](scripts/runs.js) from [scripts/runs.json](scripts/runs.json), at list price, and recorded with [`/trail`](../../.claude/skills/trail/SKILL.md). The transcripts stay out of git. The owner's observations from these runs, and the harness changes they lead to, are collected in ProdHarnessConfig#11.

## Criteria tracker

The targets: Standard (code) median ≤ $7.49 and ≤ 7 owner turns; Standard (UI) set from D27's first UI runs, to beat D26's $11.14; Small ≤ 6 turns; main-session peak ≤ 200k. Runs on one of the §31 trials carry its `trial` label and are judged apart.

| Change | What counts | Runs so far |
|---|---|---|
| §1 `/route` | Every issue starts with `/route <n>`, which picks the route and starts the first step | **#79: met.** "Scope now", in 5 calls and 20 seconds; it invoked `/scope 79` itself. The route block cost $0.45, of which $0.30 is the session's first call, which `/scope` would have paid as the first command: `/route`'s own cost is about $0.15 **#80: met, with a draft first.** `/route` chose "draft first" for the system prompt, wrote `route.md`, and drafted the text with the owner in the same session: 9 calls on Sonnet, $0.24, and one answer for five questions. The owner then ran `/clear` and `/scope 80` **#81: met, with a draft first.** `/route` chose "draft first" for the chat's copy and layout: the greetings, three layout decisions in one dialog, and an HTML mockup the owner asked for. 44 calls on Sonnet, 2 images, $1.48, and five owner turns after `/route`. The owner then ran `/clear` and `/scope 81` **#82: met, with a draft first.** `/route` chose "draft first" for the opt-out's place and wording: three mockups in one HTML page and one dialog. 12 calls on Sonnet, $0.42, in 2 minutes. The owner then ran `/clear` and `/scope 82` **#92: met, with a diagnosis first.** "Diagnose first": it reproduced the failure locally (6 of 30 runs), found the cause in the test, and checked three fixes 60 runs each, saved in `diagnosis.md` and on the issue. 28 calls on Opus, $1.60, 14 minutes, and no owner turn after `/route`. The owner then ran `/scope 92 small` in a new session **#86: met, straight to `/scope`.** "Scope now": `/route` started `/scope 86` in the same session 20 seconds in, with no dialog. 4 calls, $0.32 **#93: met, with a draft first.** "Draft first": Calvo can't invent behavioral answers, so `/route` asked the owner for them, wrote them up in the third person and had them approved, with the route on the issue. 16 calls, $1.20, including about $0.39 to rewrite half its context after the owner's 68 minutes writing (finding 1). The owner then ran `/clear` and `/scope 93` **#97: met, straight to `/scope`.** "Scope now": `/route` started `/scope 97` in the same session 20 seconds in. 5 calls, $0.36 **#83: met, with a draft first.** The issue asked for the privacy note to be drafted with the owner before `/scope`: `/route` posted the route, read the facts the note rests on, and asked one dialog with the draft in its preview, which approved it. 14 calls, $0.78. The owner then ran `/scope 83` in a new session **#101: met, with a diagnosis first.** "Diagnose first" for a production bug: `/route` probed the drawer in an emulated phone, couldn't reproduce it (no iOS keyboard there), asked one dialog (four questions), and drafted `diagnosis.md` with the leading cause marked unproven. 19 calls on Sonnet, $0.68. The diagnosis was approved in `/scope`'s G1 dialog rather than in `/route` **#78: met, the Epic close.** `/route 78` saw an Epic with its phases done and started `/close 78 epic` in the same session, 13 seconds in, with no dialog. 3 calls, $0.38 **#105: met, with a draft first, after asking.** `/route` chose "draft first" only after a dialog offering it against "scope now", where §1 has it pick and state the route: one owner turn (finding 6). It then asked one dialog (three decisions), drafted the wording and had it approved. 21 calls, $1.56 **#84: met, scope now.** `/route 84` started `/scope` 22 seconds in, on Sonnet. 5 calls, $0.31 **#107: met, scope now, Small.** `/route 107` started `/scope 107 small` 15 seconds in. The issue asked for its text to be drafted while scoping, so the draft was one of the G1 dialogs, not a route of its own. 2 calls, $0.35 **#85: met, draft first, after asking.** `/route` offered "draft first" against "scope now" in a dialog (one owner turn, as on #105), then ran the draft in its own session: prototypes of three forms in the browser pane, then four rounds of the 2.5D map with the owner, until "Approve it". The approved `decisions.md` and prototype fed `/scope`. 98 calls, $10.56, a 358k peak (finding 1, R19-17) **#115: met, draft first, Standard.** `/route 115` drafted the content changes and a mockup of the new theme, checked the palettes' contrast, and asked one dialog (where My Journey sits, its theme, one stop's line). The owner answered the draft's open questions in chat, and the session saved the approved draft; `/scope 115` ran in a fresh session. $2.57 for the route and the draft **#109: met, scope now, Small.** `/route 109` started `/scope 109 small` 30 seconds in. $0.44 **#106: met, the Epic close.** `/route 106` saw Epic 7 with its phases closed and started `/close 106 epic` in the same session, 20 seconds in, with no dialog. 6 calls, $0.49 **BBH #193: met, scope now, the first D27 run outside TIMC.** `/route 193` started `/scope 193` 29 seconds in, with no dialog; `/scope` planned it as Small. 6 calls, $0.49 **BBH #194: met, scope now.** `/route 194` started `/scope 194` 38 seconds in, with no dialog. 7 calls, $0.43 **BBH #196: met, after asking, and the owner overrode it.** `/route` offered "draft first" (recommended: a browser-pane mockup, since the issue calls the UX the owner's) against "scope now" in a dialog, as on #105 and #85. The owner chose "scope now", and `/route` started `/scope 196 small`. 5 calls, $0.48, and one owner turn (finding 4) **BBH #197: met, scope now.** `/route 197` started `/scope 197 small` 27 seconds in, with no dialog. 6 calls, $0.46 **BBH #191: met, with a diagnosis first.** A bug parked at G1 under D26 because nobody could reproduce it (#191's D26 entry, $1.32). `/route` picked "diagnose first" without asking, reproduced it on the emulator and found the cause: Android's focus highlight, not an app overlay. 86 calls on Opus, 7 images, $4.48, 19 minutes, to a 200k peak. One owner turn approved it; then `/clear` and `/scope 191 small` (finding 1) **BBH #72: asked, with no route that fits.** A parent issue, not an Epic, whose three sub-issues and seven follow-ups were all closed. `/route` named no route for it and asked: close now with a summary comment (recommended), or close as an epic with an audit, which #167's Epic close will run anyway. The owner chose close now; `/route` posted the comment and closed the issue. 11 calls, $0.69, one owner turn (finding 1, R19-29) **BBH #205: met, scope now.** `/route 205` started `/scope 205` 32 seconds in, with no dialog. 9 calls, $0.57 **BBH #167: met, the Epic close, inferred.** #167 has no Epic label or title prefix; `/route` found every phase closed and started `/close 167 epic` 20 seconds in. 3 calls, $0.32 **IM #182: met, scope now, with the wrong tier.** `/route 182` started `/scope 182 small` 28 seconds in, with no dialog, though the owner gave no tier and `/route` stated none. 5 calls, $0.44. `/scope` raised it to Standard with the owner (finding 1) **IM #183: met, scope now.** `/route 183` started `/scope 183` 16 seconds in, with no dialog. `/scope` kept Standard and said why: the schema, the indexes, an auth-adjacent middleware and three sub-phases. 3 calls, $0.31 **IM #184: met, scope now.** `/route 184` started `/scope 184` 11 seconds in, with no dialog. 2 calls, $0.36 **IM #185: met, draft first.** `/route 185` picked "draft first" itself, with no route dialog: the issue asks for the screen's layout and copy to be drafted with the owner before `/scope`. It drew the screen with the `frontend-design` skill in the browser pane: v1, one dialog of four questions, v2 approved. 29 calls, 7 images, $1.80 **IM #186: met, scope now.** `/route 186` started `/scope 186` 16 seconds in, with no dialog. 2 calls, $0.36 **IM #153: met, scope now.** `/route 153` started `/scope 153` 40 seconds in, with no route dialog. $0.48 **IM #181: met, the Epic close.** `/route 181` found all five sub-issues closed and started `/close 181 epic` 14 seconds in. $0.34 |
| §29 Review in the build's session | Standard's `/review` runs in the session that started the forked build, on Opus | **#79: met.** `/review 79` opened at 87k, the build having left the session at 84k. The session was on Opus throughout **#80: met, after a stop.** The terminal session ran on Sonnet (`opusplan` outside plan mode), so `/review 80` stopped and asked for `/model opus`, as D27's G2 fix intends. Two owner turns (finding 3) **#81: met, with no stop.** The build's last line said to run `/model opus`, then `/review 81`; the owner did, so `/review` didn't stop. One owner turn for `/model`, against #80's two **#82: met, after a stop.** The owner's "proceed to the review" invoked `review` on Sonnet, which stopped and asked for `/model opus`, as on #80. Two turns off the path (finding 4) **#92: met.** Small: `review` ran in the session that forked the build, on Opus (the app), with no stop **#86: met.** In the app on Opus: no `/model` stop. The build's last line still asked for `/model opus`, and the session said it was already on it. Auto-fix was turned off with `set_monitor` at the build's return, after one approval prompt **#93: met.** In the app on Opus: no stop. Auto-fix was turned off with `set_monitor` at the build's return **#97: met.** In the app on Opus: no stop. Auto-fix was turned off with `set_monitor` at the build's return **#83: met.** Small: `review` ran in the session that forked the build, on Opus (the app), with no stop. Auto-fix was turned off with `set_monitor` at the build's return **#101: met, after a stop.** The terminal session ran on Sonnet outside plan mode, so `review` stopped twice and asked for `/model opus`. The owner switched before `/review 101`; the first Opus call rewrote the whole 196k context, $1.57 (finding 3). `set_monitor` wasn't available, so the session asked the owner three times to check Auto-fix (R19-6) **#78: met.** `close` invoked `build` (forked) for the docs pass and ran `review` in the same session, on Opus. Auto-fix was turned off with `set_monitor` at the build's return **#105: departed, by the owner's choice.** The eval rounds took the build's session to 343k, so the owner ran `/clear` before `/review 105`. The review opened at 81k and peaked at 131k, about $0.80 cheaper than going on at 343k. The handoff carried the deviations and the scope change, so nothing was lost (finding 2, R19-16). Auto-fix was turned off with `set_monitor` at the build's return **#84: departed, as #11 §12 decides for the terminal.** The second build's session ended at 68k; the owner ran `/clear`, `/model opus` and `/review 84`, so `review` didn't stop and opened at 58k on Opus. `set_monitor` wasn't available, so the session asked the owner twice to check Auto-fix (R19-6) **#107: met.** `scope` invoked `build` (forked) and ran `review` in the same session, on Opus. Auto-fix was turned off with `set_monitor` at the build's return. The session was at 158k when `review` began, over the 100k #11 §13 then had, and at the crossing point the owner then set it to (finding 2) **#85: met.** `/review 85` ran in the build's session, on Opus. Auto-fix was turned off with `set_monitor` at the build's return. The owner's fix before `/review` took the session to 140k, just over §13's 130k crossing, with 31 review calls. `build`'s last line asked for `/model opus` in the app, where it does nothing (finding 5) **#115: met.** "continue 115" invoked `build` (forked) and ran `review` in the same session, on Opus, at 98k: under §13's 130k, so no `/clear`. Auto-fix was off from the build's return **#109: met, twice.** `/route`'s session ran both forked builds (PR 119, the owner's eval tally; PR 120, an eval-case fix) and their reviews, on Opus. The reviews began at 168k and 235k, both over #11 §13's 130k (finding 2) **#106: met.** `close` invoked `build` (forked) for the docs pass and ran `review` in the same session, on Opus, at 128k **BBH #193: met.** `/route`'s session invoked `build` (forked) and ran `review` in the same session, on Opus, at 138k: over #11 §13's 130k (finding 5). Auto-fix was turned off with `set_monitor` at the build's return **BBH #194: met.** `/route`'s session invoked `build` (forked) and ran `review` in the same session, on Opus, at 143k: over #11 §13's 130k, but with only 15 calls left (finding 3). Auto-fix was turned off with `set_monitor` at the build's return **BBH #196: met.** `/route`'s session invoked `build` (forked) and ran `review` in the same session, on Opus, at 130k, at #11 §13's ceiling. Auto-fix was off from the build's return **BBH #197: met.** `/route`'s session invoked `build` (forked) and ran `review` in the same session, on Opus, at 138k, past #11 §13's 130k with 24 main-session calls left. Auto-fix was turned off at the build's return **BBH #191: met.** `/scope`'s session invoked `build` (forked) and ran `review` in the same session, on Opus, at 119k, under #11 §13's 130k. Auto-fix was turned off at the build's return **BBH #205: met, BabyBuddyHelper's first Standard run.** After the accept, "continue 205" in a fresh session invoked `build` (forked) and ran `review` in the same session, on Opus, at 96k. Auto-fix was turned off at the build's return **BBH #167: met, after a stop.** The Epic close's session invoked `build` (forked) and ran `review` in the same session, at 120k, but only after the owner's usage limit had stopped it for 85 minutes (finding 2). Auto-fix was turned off at the build's return **IM #182: met, InvoiceMe's first D27 run.** After the accept, "continue 182" in a fresh session invoked `build` (forked) and ran `review` in the same session, on Opus, at 82k. Auto-fix was turned off at the build's return. `build`'s reply still asked for `/model opus`, which #11 §16 drops; the owner ran `/review 182` directly (finding 5) **IM #183: met.** "continue 183" in a fresh session invoked `build` (forked) and ran `review` in the same session, on Opus, at 89k. Auto-fix was turned off at the build's return. The build's reply again asked for `/model opus`, which #11 §16 drops **IM #184: met.** "continue 184" in a fresh session invoked `build` (forked) and ran `review` in the same session, on Opus, at 96k. Auto-fix was turned off at the build's return. The build's reply asked for `/model opus` a third time on InvoiceMe (#11 §16) **IM #185: met.** "continue 185" in a fresh session invoked `build` (forked). After the owner's `/review 185`, it ran `review` in the same session on Opus, at 83k. The build's reply asked for `/model opus` a fourth time on InvoiceMe (#11 §16) **IM #186: met.** "continue 186" in a fresh session invoked `build` (forked) and, after the owner's `/review 186`, ran `review` in the same session on Opus, at 83k. The build's reply asked for `/model opus` a fifth time on InvoiceMe (#11 §16); the session noted it was already on Opus **IM #153: met.** "continue 153" in a fresh session invoked `build` (forked) and, after the owner's `/review 153`, ran `review` in the same session on Opus, at 96k. The build's reply asked for `/model opus` a sixth time on InvoiceMe (#11 §16) **IM #181: met.** The Epic close's session invoked `build` (forked) and ran `review` in the same session, at 132k. Auto-fix was turned off at the build's return |
| §26 G2 fixes by size | Wording and small fixes in the session; multi-file code fixes through `build <n> amend` | **#79: met.** Four wording fixes in four docs, one commit in the session, with no builder: $0.56 for the fixes, the CI wait and the ready note **#80: met.** The first round's code fixes went through `build 80 amend` ($0.60), and so did round 3's ($0.34); the smaller ones were three commits in the session **#81: met.** Round 1's fixes (about seven files) went through `build 81 amend` ($0.86); round 2's (four lines in three files) were one commit in the session **#82: met.** Two doc fixes (`Architecture_Design.md`'s folder tree, `CLAUDE.md`'s "Where things are") in one commit in the session; no amend **#86: missed.** The three fixes (a few lines in two files) belonged in the session, but the owner's G2 addition, InvoiceMe's title ending where its tagline ends, went in the same commit: 10 files, +134 / −57, built on Opus in the main session rather than through `build 86 amend` (finding 1, R19-10). The narrow re-review's two doc fixes were a second commit in the session, as §26 intends **#93: met.** Two rounds in the session, each a line or two per file: a doc sentence, the eval judge's prompt and a check's label (3 files), then a content sentence, a prompt bullet, the eval rule and a doc line (4 files). No amend **#97: met at G2; missed before it.** G2's code fixes after the first eval run (7 files) went through `build 97 amend` ($0.63), and three later fixes of a line or two in one or two files were commits in the session. But the `--runs` flag the owner asked for during the build (4 files) was built on Opus in the main session after the build's return, before `/review`, for $1.10 (finding 3) **#83: met.** Both fixes edited only the PR description (a test table's row, "Closes #83" to "Part of #83"), so the head didn't move. A stale line older than the PR went to the Epic 6 close's docs pass **#101: met at G2; before it, mixed.** The owner's four additions before `/review` each went through `build 101 amend` (four builders, $2.92), as §26 intends for new scope. The fifth, the page background, was built in the main session on Sonnet: "a one-rule change" that grew to a second option with its own E2E test, two commits in 4 files, $0.74. G2's fixes were one commit in the session: doc and rule text, a lint ignore, and a two-line scroll fix with its test **#78: doesn't apply.** The red-team's one finding was declined by the owner **#105: met at G2; before it, the owner's call.** G2's three fixes (two docs, one `if` with its test, a comment) were one commit in the session. Before `/review`, the eval rounds' prompt and judge changes and the move to Sonnet were made on Opus in the main session, as the owner asked ("you may run through the adjustments in Opus High instead of a Sonnet build"), not through `build amend` **#84: met.** The owner's addition before `/review` went through `/scope` again and a second build. At G2, the multi-file fixes and the owner's scope change went through `build 84 amend` (one commit, 12 files), and a `CLAUDE.md` line and a comment were one commit in the session (2 files). The re-review's two fixes, a guard condition with its e2e case and the doc wording, were one commit in the session at the owner's "fix here" (6 files, 3 of them docs) **#107: met.** G2's two fixes, a doc line and two wording changes, were one commit in the session (3 files) **#85: met at G2; before it, departed.** At G2 the wording was fixed in the session (2 files) and findings 1–6 went through `build 85 amend`. Before `/review`, the owner's resize (the map shrinking with the screen's height) was built in the main session on Opus: 2 code files, an e2e test and 2 docs, measured in the browser pane. 44 calls, $1.87 (finding 4) **#115: met, at its edge.** The five approved fixes (a heading level, `.claude/CLAUDE.md`'s wording, a name in the About facts, two doc lines) and the owner's colour change for Calvo's round button went in one commit in the session: 7 files, +25 −13. The colour change took two dialogs and six browser-pane images (finding 4) **#109: met.** PR 119's G2 fix (a plural helper, one file) and its PR body were done in the session. PR 120 had no findings **#106: met.** Three doc fixes in the session, as one commit; the fourth finding (a line in `harness.json`, the owner's file) declined **BBH #193: met.** The three G2 fixes (a palette-changed event, Today at the current time, the selection border) were done in the session, as one commit. The owner then pulled the Windows crash fix into the PR: one `.csproj` line, also in the session (finding 1) **BBH #194: doesn't apply.** Nothing to fix **BBH #195 (the `duet` trial): met.** G2's two wording findings were fixed in the session, as one commit (`d718aac`) **BBH #196: met.** The G2 fix (rows collapse after every refresh, with the chevron's label set in one place) was done in the session, as one commit (`886307e`) **BBH #197: met, through the builder.** The blocking fix had an unknown cause that needed the emulator, so it went through `build 197 amend`, with the adjacent Windows warning folded in: 60 builder calls, $1.28, the cause found and fixed in one commit (finding 2) **BBH #191: met.** The G2 fix (clear the stale focus in touch mode) and the comment fix were made in the session, as one commit (`ade4b77`), though decision 1's wording said the amend would go through the builder (finding 5) **BBH #205: met.** The one fix, a ROADMAP line's wording, was made in the session as one commit (`8e22266`) **BBH #167: met.** The one fix, a sentence in `UI_GUIDELINES.md`, was made in the session as one commit (`2fa697a`); the other finding went to #189, as the owner chose **IM #182: met.** G2's two wording fixes, ADR-015's query rule and the drafted red-team check, were one commit in the session (`ebd168d`). The #186 comment was edited, and a note was posted on #183 **IM #183: met.** The blocking fix was a few lines in one controller, with its test: `updateCustomer` drops body keys that start with `$`. It went into one commit in the session (`e2df229`, 5 files, +24 / −3) with two doc lines and the new red-team check **IM #184: met.** The API docs fix and the owner's two rule lines were one commit in the session (`3d60e3c`, 3 files, a line each) **IM #185: met.** The README sections, the email field's `inputMode` and the `guardrails-review` line were one commit in the session (`3484ba8`, 3 files). The blocking fix changed two components, so it went through `build 185 amend` (`999ad7b`, 15 builder calls, $0.48) **IM #186: met.** The blocking fix, finding 2's option and the added API test went through `build 186 amend` (`3536a99`, 33 builder calls, $0.99). The two doc lines the re-review found untrue were one commit in the session (`461c97c`) **IM #153: met.** The four G2 fixes (two doc fixes, two selectors in one CSS file, one line) were one commit in the session (`f491cc1`, 4 files); no amend was needed **IM #181: met.** The one fix, a few words in the new `.claude/CLAUDE.md` rule line, was one commit in the session (`e4e2ccd`) |
| §3 Commits during review | After a commit in the session: CI on the new head, the handoff's head line rewritten, `--verify-head` | **#79: met.** The handoff was rewritten to `b06f20e` and passed `--verify-head` before the ready note **#80: met, three times.** Each in-session commit was pushed, waited for CI, and the handoff's head line rewritten and checked with `--verify-head` **#81: met, twice.** The owner's revert before `/review` (`f431f8c`) and round 2's fixes (`d1554dc`) were each pushed, waited for CI, and the handoff's head line rewritten and checked with `--verify-head` **#82: met.** The doc fixes (`4f5abbe`) were pushed, CI waited for, the handoff's head line rewritten and checked with `--verify-head` before the ready note **#86: met, after a stall.** GitHub dropped the push of `879fbd4`, and `gh pr checks --watch` passed on the old head's checks. The session caught the mismatch, and after the owner's prompt pushed an empty commit (finding 2, R19-11). On `2318362` it waited for CI, rewrote the handoff's head line and ran `--verify-head` before the ready note **#93: met.** Both commits: CI waited for on the new head, the handoff's head line rewritten and checked with `--verify-head` **#97: met, five times.** Each commit in review (the G2 fixes, the amend and three fixes between eval runs) was pushed, CI waited for on the new head, and the handoff's head line rewritten and checked with `--verify-head`. When the eval failed its gate, the session moved the PR back to draft and said the ready note no longer held **#83: doesn't apply.** No commit during review **#101: met.** The G2 commit (`5448420`): CI waited for on the new head, the handoff's head line rewritten, and a narrow re-review before the ready note **#78: doesn't apply.** No commit during review **#105: met, but for `--verify-head`.** The G2 commit (`3c5c6f4`): CI waited for on the new head and the handoff's head line rewritten, but `--verify-head` wasn't run again after the rewrite. Before `/review`, the session's two commits were checked with `--verify-head` **#84: met.** `e169f4f` was pushed before the amend. After `3ce322d`: CI waited for on the new head, the handoff's head line rewritten and checked with `--verify-head`, then the ready note **#107: met.** The G2 commit (`f9cd5e8`): CI waited for on the new head (7 minutes), the handoff's head line rewritten and checked with `--verify-head`, then the ready note **#85: met.** The wording commit `73d201a` preceded the amend. After `4921a23`, CI waited for and the handoff verified before the ready note. The resize commit before `/review` was waited on in CI, and its head verified when `/review` began **#115: met late, by the outage.** The G2 commit was pushed while GitHub Actions was down. The narrow re-review ran without CI, and the session waited for CI once, on the final head, before the ready note, rewriting the handoff only then: what ProdHarnessConfig#11 §15 now decides (finding 2) **#109: met.** PR 119's fix commit (`da3e974`): CI waited for on the new head (6 minutes, beside the re-review), the handoff rewritten and checked with `--verify-head`, then the ready note **#106: met.** The fix commit (`a0698b2`): CI waited for on the new head (7 minutes, beside the re-review), the handoff rewritten and checked with `--verify-head`, then the ready note. ProdHarnessConfig#11 §15 would drop the rewrite **BBH #193: met, twice.** After each of the two fix commits (`b94574c`, `0838f46`): CI waited for on the new head (7 and 6 minutes, beside the checks), the handoff rewritten and checked with `--verify-head`, then the ready note after the second. ProdHarnessConfig#11 §15 would wait once, on the final head, and drop both rewrites **BBH #194: doesn't apply.** No commit after the build: the reviewed head was the merged head **BBH #195 (the `duet` trial): met.** Two fix commits (`d718aac`, `27affc0`); the ready note states the reviewed SHA, the PR head and the SHA CI passed on as one (`27affc0`) **BBH #196: met.** After the fix commit: CI waited for on the new head (6 minutes, beside the checks), the handoff rewritten and checked with `--verify-head`, then the ready note. ProdHarnessConfig#11 §15 would drop the rewrite **BBH #197: met.** The main session made no commit; the amend's builder pushed `a0f7d01`, waited for CI and rewrote the handoff, which the session checked with `--verify-head` before the narrow checks **BBH #191: met.** After the fix commit: CI waited for on the new head (6 minutes, before the narrow checks started, not beside them), the handoff rewritten and checked with `--verify-head`, then the ready note. ProdHarnessConfig#11 §15 would run the checks beside CI and drop the rewrite **BBH #205: met.** After `8e22266`: the narrow re-review ran beside CI, CI was waited for on the new head (6 minutes), the handoff's head line was rewritten and checked with `--verify-head`, then the ready note **BBH #167: met.** After `2fa697a`: the narrow re-review ran beside CI, CI was waited for on the new head (8 minutes), the handoff's head line was rewritten and checked with `--verify-head`, then the ready note **IM #182: met.** After `ebd168d`: CI was waited for on the new head (44 seconds), the handoff's head line was rewritten and checked with `--verify-head`, then the narrow re-review and the ready note **IM #183: met.** After `e2df229`: CI was waited for in the background while the narrow re-review ran, the handoff's head line was rewritten and checked with `--verify-head`, then the ready note **IM #184: met.** After `3d60e3c`: CI was waited for in the background while the narrow re-review ran, the handoff's head line was rewritten and checked with `--verify-head`, then the ready note **IM #185: met.** After `3484ba8`: CI waited for in the background, and the handoff's head line rewritten and checked with `--verify-head`, then `build amend`. After `999ad7b`: the handoff checked again, the narrow re-review and re-check, then the ready note **IM #186: met.** After `461c97c`: CI waited for in the background, the handoff's head line rewritten and checked with `--verify-head`, then the ready note **IM #153: met.** After `f491cc1`: CI waited for in the background while the narrow re-review and re-check ran, the handoff's head line rewritten and checked with `--verify-head`, then the ready note **IM #181: met.** After `e4e2ccd`: the narrow re-review ran beside CI, CI was waited for on the new head, the head was checked, then the ready note |
| §23, §27 The UI check's scope and images | `ui-check` keeps to the plan's scope, reads the UI tree first, and reads few images | **#79: met.** The plan named one dialog at two widths. `ui-check` took 15 calls, read 1 image, and cost $0.29, against a median of $1.72 on D26's 15 Standard runs with a UI check **#80: doesn't apply.** No UI sub-phase **#81: met, at a cost.** Two runs, each within the plan's scope and the image budget: the full check read 5 images in 33 calls ($0.89), the narrow re-check 2 in 29 ($0.82). Each set up its own worktree, build and server, and wrote its Playwright scripts from scratch (finding 2) **#82: met, with one breach by the builder.** `ui-check` kept to the plan's scope (one page, 375 and 1280 px, 100% and 200% text, 9 checks), read 2 images in 22 calls, $0.67. It again wrote its scripts from scratch, about 31k characters (R19-5). The builder read one image, a failure screenshot from CI's Playwright report, which §23 leaves to `ui-check` **#86: met by `ui-check`; the main session looked too.** `ui-check` kept to the plan's scope (375, 768 and 1280 px, 100–200% text), 30 calls, 2 images, $0.89. The main session measured the layout in the browser during `/scope` ($0.37, no images) and checked a live bubble itself at G2 (2 images), outside §23's letter, which binds the builder (finding 6) **#93: met.** `ui-check` kept to the plan's scope (the retry icon, 7 checks), 49 calls, 5 images, $1.02. The main session read none **#97: doesn't apply.** No UI sub-phase **#83: doesn't apply.** No UI sub-phase. The launch's checks on the Preview and production were the main session's, in the owner's Chrome at the owner's invitation (5 images) **#101: met, with litter.** `ui-check` kept to the plan's scope (the touch guard at phone width, the sheet's fit with a simulated keyboard, the fill, the side panel, the background at 67 scroll positions), 34 calls, 3 images, $0.85. It left 8 throwaway scripts in `.harness/work/101/ui/`, which broke the local lint (G2 finding 2, R19-5). Real iOS WebKit stayed the owner's iPhone's to check **#78: doesn't apply.** A docs pass **#105: doesn't apply.** No UI sub-phase **#84: met, but for the images.** The plan named the UI check's scope, and the brief listed 7 checks over 18 views. The first check read 6 images, over the default 3, with no budget in the brief; the narrow one read 2 (finding 3) **#107: doesn't apply.** Content only, and nothing on the page changes **#85: met.** `ui-check` kept to the plan's scope: 11 checks, 33 calls, 3 images, $0.92. The narrow re-check read 1. The main session read 3 images while measuring the resize before `/review`, and 53 in the draft **#115: met in scope, not in images.** The plan named the scope. `ui-check` covered 375 and 1280 px, 200% text and both new themes, and read 17 images against the default of 3, saying so in its report; the narrow re-check read 10. The brief set no image budget (finding 5) **#109: doesn't apply.** No UI sub-phase. The production check after the promote ran in the browser pane: read-only, both widths, 25 calls, 1 image **#106: doesn't apply.** A docs pass **BBH #193: met, on Android only at first.** The first `ui-check` covered Android in both palettes and at font scale 2.0: 71 calls, 5 images, $1.48. Windows couldn't be checked: the app crashed at startup on `main` (finding 1). After the crash fix, a Windows `ui-check` (45 calls, 8 images, $1.01) covered three window sizes in both palettes. 24 images over the run's three checks **BBH #194: met.** `ui-check` covered Android at font scales 1.0 and 2.0, both palettes' status-bar strips, the keyboard on Add task, and Windows: 41 calls, 5 images, $0.72. It couldn't open two of the five planned views, the vaccine record and Edit baby profile: its data had no baby, and it may not save one (finding 2) **BBH #195 (the `duet` trial): didn't run.** The cloud session had no emulator and no MAUI workloads, so the plan made the check a manual step on the owner's emulator, and the ready note left it there (finding 2) **BBH #196: met on Android, not run on Windows.** `ui-check` measured the rows at three widths and two font scales, tapped the chevron for real at the red-team's request (relayed by `SendMessage` while it ran), and found the open-row bug: 94 calls, 2 images, $1.85. Auto mode's classifier denied two PowerShell image crops; the agent then counted the whole PowerShell route as refused and skipped Windows, without trying the UI Automation reads that ran on #193 (finding 2, R19-26). Full screens, not crops, went to the work folder **BBH #197: met, on both platforms.** `ui-check` checked Android (both palettes, three font scales, the keyboard) and Windows read-only, from the project's machine recipes: 75 calls, 6 images, $1.40. It found the blocking regression (finding 1) **BBH #191: met.** `ui-check` ran the plan's flows on the Android emulator, with focus dumps: 42 calls, 2 images, $0.97. It found the fix incomplete (finding 2) **BBH #205: met, with two extras.** `ui-check` ran the plan's six checks on Windows (read-only, from the UI tree) and Android: 44 calls, 7 images, $0.82, all passing. The review's brief added two extras outside the plan, labelled X1 and X2: the two open questions the build's handoff had left for G2. Both passed, so G2 put them to the owner with evidence (finding 2) **BBH #167: don't apply.** A docs pass, with no UI check **IM #182: doesn't apply.** Docs only, with no UI sub-phase **IM #183: doesn't apply.** API only, with no UI sub-phase **IM #184: met.** `ui-check` ran the plan's four checks at desktop width, with the API's answers stubbed in the page, so nothing was written to any database. 42 calls, 4 images, $0.78, all passing **IM #185: met.** `ui-check` ran the plan's 13 checks at desktop width and 375px, on the real API with an in-memory database and the local signer: 122 calls, 4 images, $2.34, all passing, one finding (3, declined). It also settled a question the handoff left open, by observing it: a new user arriving from a deep link goes to `/business` first **IM #186: don't apply.** No UI sub-phase **IM #153: met, with more images.** `ui-check` ran the plan's 18 checks at 1280px and 375px, on the real API with an in-memory database and the local signer, with the tax request delayed 5 seconds to see a pick in flight: 168 calls, 14 images, $2.86, all passing. Two findings were fixed (5, 4) and two declined (IM #153 finding 2) **IM #181: don't apply.** A docs pass, with no UI check |
| §24 The narrow re-check | After G2 fixes, `ui-check` re-runs only on what the fixes touch | **#79: met.** The fixes changed docs only, so `ui-check` didn't run again; the ready note says why **#80: doesn't apply.** No UI. The red-team's narrow re-review ran twice, the second at the owner's word, against the skill's one **#81: met in scope, not in cost.** The re-check covered only what the fixes touched (large text, the triggers' names, focus at the limits, "Go to Contact Me"), but cost $0.82 against the full check's $0.89: the setup and scripts are repeated (finding 2) **#82: met.** The fixes changed docs only, so `ui-check` didn't run again. The red-team's narrow re-review of the two doc lines took 3 calls, $0.18 **#86: met.** `ui-check` re-ran on the fixes' criteria and pages only (21 calls, 2 images, $0.65), and the red-team re-reviewed the fix commit only ($0.96). The later doc and test commits weren't re-reviewed; the ready note said so **#93: met.** The fixes touched no UI, so `ui-check` didn't run again. The red-team re-reviewed the two fix commits only: 6 calls, $0.33 **#97: met.** No UI, so no `ui-check`. The red-team re-reviewed the G2 fix commit (5 calls, $0.26) and the amend (13 calls, $0.47) only. The three commits after the amend weren't re-reviewed; the ready note said so **#83: doesn't apply.** The fixes changed no code, so nothing was re-reviewed **#101: met.** The G2 fix touched the chat list's scrolling; it carried a phone-width E2E test that fails on the old code, and the owner checked it on the iPhone, so `ui-check` didn't run again. The red-team re-reviewed the fix commit only: 5 calls, $0.26 **#78: doesn't apply.** **#105: met.** The red-team re-reviewed the G2 commit only: 5 calls, $0.19 **#84: met, and it caught a regression.** The red-team re-reviewed the changed lines only (19 calls, $0.97) and found a blocking regression in a G2 fix (finding 2). `ui-check` re-ran on the criteria the fixes touched: 8 checks, nearly the whole animated UI after the owner's scope change, at the first check's cost (finding 3) **#107: met.** The red-team re-reviewed the fix commit only: 6 calls, $0.24 **#85: met.** The red-team re-reviewed the fixes only (15 calls, $0.71), and `ui-check` re-checked the six fixed behaviours (23 calls, $0.62): both passed **#115: met.** The red-team re-reviewed the fix commit only (11 calls, $0.41), and `ui-check` re-checked the two visible changes (40 calls, $0.74). Both passed with nothing found (R19-24) **#109: met.** The red-team re-reviewed PR 119's fix commit only: 4 calls, $0.14, nothing found. No UI **#106: met, and #11 §15 would drop it.** The red-team re-reviewed the three doc fixes only: 4 calls, $0.17, nothing found but an adjacent note for the ready note. The fourth doc-only re-review in D27 to find nothing, after #79, #82 and #107 **BBH #193: met, and #11 §18 would drop the re-check.** The red-team re-reviewed the three G2 fixes only: 7 calls, $0.32, nothing above 3. An Android-only narrow `ui-check` of the same fixes passed all three: 56 calls, 11 images, $1.03. Its one note, the screen-reader loss after Today, the Windows check saw again (finding 4). The crash fix's `.csproj` line had no re-review, as the ready note said **BBH #194: doesn't apply.** No fixes, so no re-review or re-check **BBH #195 (the `duet` trial): the narrow re-review found one, on a wording fix.** The G2 fix named Chat as a tab page, a claim carried from the plan; the re-review found it wrong, and `27affc0` dropped the example on the owner's call, with no further re-review. The first D27 doc-only re-review to find something, after #79, #82, #107 and #106 (finding 4) **BBH #196: met, and #11 §18 would drop the re-check.** The red-team re-reviewed the fix: 5 calls, $0.30, nothing found. An Android re-check confirmed every row collapsed after Cancel, Save and Update: 35 calls, $0.58. It found nothing new, but it verified a criterion that had failed on the device, which a code re-review can't (finding 3) **BBH #197: met, after an amend.** The red-team re-reviewed the amend only: 9 calls, $0.31, nothing found. `ui-check` re-checked the keyboard step and the bars: 27 calls, 2 images, $0.57, a pass that confirmed the device-only fix. #11 §18 keeps this re-check, since the fix came from `build amend` (finding 3) **BBH #191: met, and #11 §18 would drop the re-check.** The red-team re-reviewed the fix: 5 calls, $0.25, approved. The Android re-check ran the failed flow and the two that passed: 29 calls, 2 images, $0.60, all four runs passing. The session had said the fix "hasn't been tried on a device yet", so the re-check was its only device test (finding 4, R19-28) **BBH #205: not needed.** The G2 fix touched only a ROADMAP line, so `ui-check` didn't re-run. The narrow re-review did: 2 calls, $0.13, nothing found **BBH #167: not needed.** The G2 fix was one sentence in a doc. The narrow re-review ran: 3 calls, $0.12, nothing found **IM #182: doesn't apply.** No `ui-check`. The narrow re-review ran: 3 calls, $0.13, nothing found **IM #183: doesn't apply.** No `ui-check`. The narrow re-review ran on the code fix: 8 calls, $0.32, nothing found, after trying the other update operators **IM #184: not needed.** The G2 fix touched only docs and rule lines, so `ui-check` didn't re-run. The narrow re-review did: 5 calls, $0.22, nothing found **IM #185: met.** After the builder's fix, `ui-check` re-ran only what it touched: the failed profile read, the two downloads with a profile, and the email input. 44 calls, 4 images, $0.78, passing. Its test PDF landed in the owner's Downloads folder (finding 4) **IM #186: don't apply.** **IM #153: met, and found nothing.** After the four fixes in the session, `ui-check` re-ran only the two focus rings and the refusal's wording: 55 calls, 1 image, $0.82, 7 of 7 passing. Neither fix had a visible effect beyond the wording (IM #153 finding 4, R19-37, taken in #11 §26) **IM #181: not needed.** The G2 fix was a rule line. The narrow re-review ran: 2 calls, $0.12, nothing found |
| §28 Close in a fresh session | `/clear`, then `/close <n>` | **#79: met.** 9 calls, $0.58. The fresh session's first call was $0.21 of that (finding 3) **#80: met.** 8 calls, $0.53, after `/clear` **#81: met.** 6 calls, $0.41 **#82: met.** 6 calls, $0.41 **#92: met.** 8 calls, $0.46, with the memory update **#86: met.** 4 calls, $0.29 **#93: met.** 4 calls, $0.29 **#97: met.** 4 calls, $0.29 **#83: met.** 6 calls, $0.50. The launch had run in the build's session before it (finding 1) **#101: met.** 5 calls, $0.53, after `/clear` **#78: met.** The second `/close 78 epic` ran after `/clear`: 11 calls, $0.71, cleanup and memory only, no second audit **#105: met.** 6 calls, $0.52 **#84: met.** 9 calls, $0.54, after `/clear` **#107: met.** 8 calls, $0.59 **#85: met.** 6 calls, $0.58 **#115: met.** 9 calls, $0.73, across a 14-minute usage-limit pause, inside the cache's hour **#109: met.** 10 calls, $0.71. `close.cjs` cleaned up PR 120's branch, from the handoff; PR 119's was left, so `/close` asked to delete it: one more turn (finding 4) **#106: met.** The second `/close 106 epic`: 13 calls, $0.83, no second audit, cleanup and memory only **BBH #193: met.** 5 calls, $0.36: the cleanup, and the session's memory note kept as a lasting lesson, trimmed **BBH #194: met.** 3 calls, $0.29: the cleanup; no memory mentioned the issue **BBH #195 (the `duet` trial): ran.** `/close` found nothing to clean up: the PR merged, the branch deleted on GitHub, nothing left locally **BBH #196: met, after a stop.** `close.cjs` exited 3: the owner had pressed GitHub's "Update branch" after the ready note, so the merged head was a merge commit ahead of the local branch, and the script said the local branch "holds work the PR did not", the reverse of the truth. The session checked, said so, and fast-forwarded on the owner's yes; the second run cleaned up. 10 calls, $0.47, one owner turn (finding 1, R19-25) **BBH #197: met.** 8 calls, $0.52: the cleanup, and #197's line and two lessons in the project memory **BBH #191: met.** 8 calls, $0.51: the cleanup, and #191's line in the project memory **BBH #205: met.** 8 calls, $0.51: the cleanup, and #205's line, a note for #171 and one lesson in the project memory. Then one question about the superseded Dependabot PR #163 (finding 4) **BBH #167: met, after a stop.** The second `/close 167 epic`: `close.cjs` exited 3 on GitHub's "Update branch" merge commit, as on #196; the session fast-forwarded on the owner's yes, then cleaned up, deleted `audit.md` with the work folder and condensed the Phase 7 memory. 12 calls, $0.73 (finding 3) **IM #182: met.** 7 calls, $0.50: the cleanup and the project memory's Epic 3 entry. No question **IM #183: met.** 8 calls, $0.51: the cleanup and the memory's Epic 3 entry. That entry says the `new: true` deprecation "could go on backlog #153", where G2 had already put it (finding 5) **IM #184: met.** 9 calls, $0.70: the cleanup and the memory's Epic 3 entry. It also corrected the ready note, which said `/close` would update two Roadmap lines (finding 3) **IM #185: met.** 11 calls, $0.74: the cleanup and the memory's Epic 3 entry. It listed the Roadmap's Epic 3 lines as still to do; the plan had left them "for `/close`" (finding 3) **IM #186: met.** 9 calls, $0.68: the cleanup, and the memory's five Epic 3 entries merged into one. Its shell quoting broke once, and it redid the edits with the Edit tool **IM #153: met.** 9 calls, $0.64: the cleanup and two memory files. #153 stays open as the backlog **IM #181: met.** The second `/close 181 epic`: the cleanup, `audit.md` deleted with the work folder, and the Epic 3 memory condensed. 8 calls, $0.54, no stop |
| X3 The plan budget as a warning | A plan over 12k passes with a warning; over 20k fails | **#79: met, with one trim.** The plan was 14,956 characters and passed with the warning. The session still trimmed it to 13,993 and checked it again (finding 2) **#80: met, with no trim.** The plan was about 18,100 characters; it passed `--plan` once, with the warning, and went to G1 as it was. After G2 the amended plan failed twice (12 problems, then 1, among them a manual check with no reason) and passed on the third check, in the session **#81: met, at the ceiling.** The plan failed the 20,000 ceiling three times (21,442, 20,358 and 20,065 characters) and passed at 19,954 with the warning, after three trims in 35 seconds; no trim after the warning (finding 4) **#82: met.** The plan was 17,523 characters and passed the first check with the warning; no trim **#92: met.** The plan passed the first check, under 12k **#86: met.** 14.7k at the first check, 17.9k after the owner's G1 change, each passed with the warning; no trim **#93: met, with one trim.** The plan came to 20,188 characters, over the ceiling; one trim brought it to 19,865, which passed with the warning **#97: met.** 11,747 characters at G1, under the 12k target with no warning; 17,545 after the amend, passed with the warning; no trim **#83: met.** 8,050 characters at G1, under the 12k target. After the owner lowered the tier, the check failed once on Small's one sub-phase, and passed after the eval and the launch moved to the Scope section **#101: met.** 10,377 characters at G1, under the target. Each addition before `/review` grew it (14.0k, 14.7k, 15.2k, 15.3k, 16.2k, 18.8k), each passed with the warning; no trim **#78: met.** The docs plan passed the first check, under 12k **#105: met.** 15,532 characters, passed with the warning; no trim **#84: met.** 11.9k characters at G1. The owner's addition took it to 19.9k, each check passing with the warning **#107: met.** 9,975 characters, under the target **#85: met, the ceiling held.** The first plan was 23,373 characters, over the 20k ceiling. The session condensed it through five more checks to 19,961, passing with the warning **#115: met.** 13,055 characters: a warning, and no trim **#109: met.** The three plans were under the target: no warning **#106: met.** The docs plan passed with no warning **BBH #193: met.** The plan passed with no warning **BBH #194: met.** The plan passed with no warning **BBH #196: met.** The plan passed with no warning **BBH #197: met.** The plan, and the amended plan at 13 KB, passed with no warning **BBH #191: met.** The plan passed with no warning **BBH #205: met.** The plan, at 10 KB, passed with no warning **BBH #167: met.** The plan, at 7 KB, passed with no warning **IM #182: met.** The plan, at 14.7 KB, passed with the warning and went to G1 untrimmed **IM #183: met.** The plan, at 16.3 KB, passed with the warning and went to G1 untrimmed **IM #184: met.** The plan, at 11.1 KB, passed with no warning **IM #185: met, near the ceiling.** The plan passed at 19,151 characters with the warning. At G2, sub-phase 5 took it to 20,645, and the check failed (finding 5) **IM #186: met.** The plan passed at 14,696 characters with the warning, and the amended plan at 17,514 **IM #153: met, with one trim.** The plan passed at 16,643 characters with the warning; the session cut it to 15,668 and checked again before G1 (IM #153 finding 5) **IM #181: met.** The docs plan passed with no warning |
| X6 `docs-gate` as a report | It reports flagged docs and never blocks | **#79: met.** Two reports during the build (10 and 3 docs), no denial and no acknowledgement written. The handoff listed no flagged doc left unchanged **#80: met.** Ten reports (3 to 14 docs), no denial **#81: met.** Six reports (3 to 18 docs), no denial **#82: met.** Reports of 2 and 4 docs during the build, no denial. The handoff listed the flagged docs left unchanged, and the red-team found one of them, `CLAUDE.md`, stale (G2 finding 2), as X6 intends **#92: met.** One report (4 docs), no denial **#86: met.** One report in the build (2 docs) and one on the G2 commit (6 docs), no denial. The narrow re-review then found two docs the G2 change had made untrue, fixed in the session **#93: met.** Three reports in the build (2, 3 and 4 docs) and one in review (3 docs), no denial **#97: met.** Reports in both builds (3 and 4 docs) and in the main session (2 and 3 docs), no denial. `CLAUDE.md`'s eval line was flagged and left stale, and the red-team found it (G2 finding 1), as X6 intends **#83: met.** Two reports in the build (3 docs), no denial. The red-team checked the three and found them still true **#101: met.** Reports in four builds (2 and 3 docs) and in the main session (7 and 2 docs), no denial **#78: didn't fire.** The commit changed docs only, so no doc was flagged **#105: met.** Reports in the build (1 and 3 docs), in the main session (1 doc) and in review (3 docs), no denial **#84: met.** Reports in the three builds (10 and 9 docs; 4, 6 and 8; 6) and in the review session (1 and 3 docs), no denial **#107: met.** Reports in the build (2 docs), no denial **#85: met.** Reports in the build (5, 6 and 7 docs) and in the main session (1 doc), no denial **#115: met.** Reports in the build (3 to 8 docs), no denial. The handoff listed `.claude/CLAUDE.md` as flagged and left unchanged, and the red-team found it wrong (G2 finding 2), as X6 intends: the third such catch, after #82 and #97 **#109: met.** Reports in both builds (3 and 4 docs), no denial. The red-team found the flagged docs still true **#106: didn't fire.** The commits changed docs only **BBH #193: met.** A report in the build (4 docs), no denial. The G2 report found the flagged docs still true **BBH #194: met.** A report in the build (4 docs), no denial. The red-team found the flagged docs still true **BBH #195 (the `duet` trial): met.** The handoff lists two flagged docs left unchanged, still true; no denial **BBH #196: met.** A report in the build, no denial. The red-team found the six flagged docs still true **BBH #197: met.** A report in the build, no denial. The red-team found the six flagged docs still true **BBH #191: met.** A report in the build (2 docs), no denial; the docs were still true, and the plan decided on no doc change **BBH #205: met.** A report in the build (4 docs), no denial. The build and the red-team found them still true **BBH #167: didn't fire.** A docs-only change **IM #182: met.** The builder's stale-docs report flagged nothing, and the red-team found the unchanged docs still true **IM #183: met.** Reports of 3 to 8 docs per commit, no denial. The red-team still found two lines the build left untrue (findings 2 and 3) **IM #184: met.** Reports of 5 and 7 docs, no denial. The red-team still found the new API example in the wrong request body (finding 4) **IM #185: met.** Reports, no denial. The red-team still found three stale README sections that the plan didn't name (finding 2) **IM #186: met.** Reports of 5 to 8 docs, all harness files, no denial. It flagged neither the README's version header nor the two lines the amend made untrue (findings 3 and 4) **IM #153: met.** Reports of 4 to 8 docs per commit, no denial. Eight of the builder's 14 reports named `DataFlow.md`; the handoff kept it as accurate, and the red-team found three lines untrue (IM #153 finding 3) **IM #181: met.** One report of 4 docs, no denial |
| §25 `bash-guard` | A `cat` with no input is refused | **#79: didn't fire.** No such command was run **#80: didn't fire.** **#81: didn't fire.** **#82: didn't fire, and timed out twice.** Under the Defender scan (finding 1), the hook took 26 s against its 10 s limit, once in `/scope` and once in the builder; the commands ran unchecked **#92: didn't fire.** **#86: didn't fire.** **#93: didn't fire.** **#97: fired once, correctly, its first in D27.** The main session ran `cat > "$TMPDIR/c.md" 2>/dev/null` with no input before a heredoc; the hook refused it, and the session wrote the file with Write on the next call **#83: didn't fire.** **#101: didn't fire.** **#78: didn't fire.** **#105: didn't fire.** A built-in safety check refused one `node` heredoc that it read as a removal; the session made the same edits with Edit **#84: didn't fire.** **#107: met, its first catch.** It refused `cat > "$TMPDIR/len.cjs"` with no heredoc, written while measuring the draft's lines, which would have waited on stdin. The session measured them with `node -e` instead (finding 3) **#85: didn't fire.** **#115: didn't fire.** **#109: didn't fire.** **#106: didn't fire.** **BBH #193: didn't fire.** **BBH #194: didn't fire.** **BBH #196: didn't fire.** **BBH #197: didn't fire.** **BBH #191: didn't fire.** **BBH #205: didn't fire.** **BBH #167: didn't fire.** **IM #182: didn't fire.** **IM #183: didn't fire.** **IM #184: didn't fire.** **IM #185: didn't fire.** **IM #186: didn't fire.** **IM #153: didn't fire.** **IM #181: didn't fire.** |
| §19 Copilot off | No Copilot review wakes the session | **#79: met.** The PR's only comment was Vercel's deployment notice **#80: met.** Vercel's notice only **#81: met.** Vercel's notice and the owner's comment only **#82: met.** Vercel's notice only **#92: met.** Vercel's notice only. It woke the session once, after Auto-fix had been turned off **#86: met.** Vercel's notice only. It woke the session once, as Auto-fix was being turned off **#93: met.** Vercel's notice only **#97: met.** Vercel's notice only. It woke the session once, after Auto-fix had been turned off **#83: met.** Vercel's notice only. It woke the session once, after Auto-fix had been turned off **#101: met.** Vercel's notice only **#78: met.** Vercel's notice only. It woke the session once, after Auto-fix had been turned off **#105: met.** Vercel's notice only. It woke the session once, as Auto-fix was being turned off **#84: met.** Vercel's notice only **#107: met.** Vercel's notice only. It woke the session once, after Auto-fix had been turned off **#85: met.** Vercel's notice only. It woke the session once, as Auto-fix was being turned off **#115: met.** Vercel's bot only **#109: met.** Vercel's bot only, on all three PRs **#106: met.** Vercel's bot only. The app turned Auto-fix back on with the owner's G2 answer, and the session turned it off before pushing, as `review` asks **BBH #193: met.** No bot reviews or comments on PR 204 **BBH #194: met.** No bot reviews or comments on PR 206 **BBH #195 (the `duet` trial): met.** No bot reviews or comments on PR 207 **BBH #196: met.** No bot reviews or comments on PR 208 **BBH #197: met.** No bot reviews or comments on PR 209 **BBH #191: met.** No bot reviews or comments on PR 210 **BBH #205: met.** No bot reviews or comments on PR 212 **BBH #167: met.** No bot reviews or comments on PR 214 **IM #182: met.** No bot reviews or comments on PR 192 **IM #183: met.** No bot reviews or comments on PR 193 **IM #184: met.** No bot reviews or comments on PR 194 **IM #185: met.** No bot reviews or comments on PR 195 **IM #186: met.** No bot reviews or comments on PR 196 **IM #153: met.** No bot reviews or comments on PR 197 **IM #181: met.** No bot reviews or comments on PR 198 |
| §2, §6, §12, §17, §20 | The amended plan, CI that never starts, the Epic close, the light lane, the Epic layout | **#79: don't apply** **#97: §2 didn't bind.** The amended plan was 17,545 characters, under the 20k ceiling, so nothing was condensed. The rest don't apply **#83: don't apply.** §11's Auto-fix rule for a promotion held, though in the build's session rather than `/close`: the session turned Auto-fix off on the promote PR as soon as it opened **#101: §2 didn't bind.** The amended plan peaked at 18,798 characters, under the ceiling. The rest don't apply **#78: §12 met, the first D27 Epic close.** `/close 78 epic` found no `audit.md` (exit 4), ran the knowledge audit, put the findings in one dialog, wrote a Small docs plan, invoked `build` forked and ran `review` in the session. After the merge, `/close 78 epic` in a fresh session cleaned up and deleted `audit.md` without asking. §20 hasn't run yet: Epic 7 has no epic issue **#105: §20 met, its first run.** `/layout-epic Epic 7` (2026-11-30, before #105's run, and not in its cost): one dialog (four decisions: #105 as 7.0, no patch promote, the journey map split in two, the tiers), drafts in `.harness/work/epic-7/`, and the issues created on the owner's "Yes, create them": Epic 7 (#106), #105 rewritten as 7.0, #84 moved, #107 new, #85 renumbered. The Roadmap's changes went into 7.0's issue, as §20 decides. 22 calls, $1.73, 3 owner turns **#84: §2 met, its first use.** At G2 the plan was at 19,821 characters, so the session condensed the done sub-phases to their commits (13,393) before adding sub-phase 8, without asking. The rest don't apply **#107: don't apply.** **#85: §2 met.** At G2 the plan was at 19,961 characters, so the session condensed sub-phases 1–6 to the plan comment's link (13,506) before adding the G2 fixes. The rest don't apply **#115: §6 met, its first use.** CI never started on the build's push: GitHub Actions was down. The builder stopped polling 12 minutes after the push and handed off BLOCKED on CI with a `MAIN SESSION:` line; the main session turned Auto-fix off and reported. The owner chose to review on local checks (finding 1). The rest don't apply **#109: don't apply.** §11's Auto-fix rule for a promotion held, in `/route`'s session rather than `/close`: the session turned Auto-fix off on the promote PR as soon as it opened, as on #83 **#106: §12 met, the second D27 Epic close.** As on #78: `close.cjs` exited 4 with no `audit.md`, so the session ran the knowledge audit, put the findings in one dialog, wrote a Small docs plan, invoked `build` forked and ran `review` in the session. After the merge, `/close 106 epic` in a fresh session cleaned up and deleted `audit.md`. The rest don't apply **BBH #193: don't apply.** **BBH #194: don't apply.** **BBH #196: don't apply.** **BBH #197: §2 didn't bind.** The amended plan was 13 KB, under the ceiling. The rest don't apply **BBH #191: don't apply.** **BBH #72: §12 offered, not taken.** `/route` offered `/close 72 epic` as the second option; the owner declined it, since #167's Epic close audits the same docs. The rest don't apply **BBH #205: don't apply.** **BBH #167: §12 met, the third D27 Epic close.** As on #78 and #106: `close.cjs` exited 4 with no `audit.md`, so the session ran the knowledge audit, put the findings in one dialog, wrote a Small docs plan, invoked `build` forked and ran `review` in the session. After the merge, `/close 167 epic` in a fresh session cleaned up and deleted `audit.md`. The rest don't apply **IM #182: don't apply.** **IM #183: don't apply.** **IM #184: don't apply.** **IM #185: §2 applied.** The amended plan crossed 20k at G2. The session condensed the done sub-phases without asking, cut three sections that sit after them by mistake, and restored those from the plan comment: 4 calls inside the G2 block. The amend builder then worked from a 12.0k plan **IM #186: §2 didn't bind.** The amended plan was 17,514 characters, under the 20k ceiling. §12's Epic close is next (`/close 181 epic`) **IM #153: don't apply.** The plan stayed at 15.7k with no amend **IM #181: §12 met, the fourth D27 Epic close.** As on #78, #106 and BBH #167: `close.cjs` exited 4 with no `audit.md`, so the session ran the knowledge audit, put the findings in one dialog, wrote a Small docs plan, invoked `build` forked and ran `review` in the session. After the merge, `/close 181 epic` in a fresh session cleaned up and deleted `audit.md`. The rest don't apply |
| Targets | See above | **#79** (Standard, docs, with a UI check): $7.06, 8 turns, a 160k peak. No cost target for docs runs; it would miss the code target's turns by one. Against its D26 twin, #64 (Epic 4's audit fixes, $4.92, 7 turns), it fixed twice the findings (12 against 6) **#80** (Standard, code; the `terminal` trial): missed cost ($14.13) and turns (17), and met the main-session peak (177k). The builder peaked at 244k. On the planned path, without G2's rounds 2–6 ($3.33, 5 turns), the failed first fork ($0.13) and the `/model` detour (2 turns): $10.67 and 10 turns **#81** (Standard, code, with a UI check; the `terminal` trial; D27's first UI code run): $17.31, 16 turns, a 202k main-session peak, all three missed. The Standard (UI) bar to beat was D26's $11.14. On the planned path, without the owner's revert before `/review` ($0.61) and the `/model` turn: $16.70 and 14 turns. The builder peaked at 246k **#82** (Standard, code, with a UI check; the `terminal` trial): $13.76, 13 turns, a 120k main-session peak. Missed cost against D26 Standard (UI)'s $11.14 and missed turns; met the peak. A Windows Defender full scan stalled the builder's local E2E (finding 1): without the six cache rewrites its waits caused ($2.98), $10.78, under the bar. On the planned path, 10 turns. The builder peaked at 245k **#92** (Small, code; back in the app, no trial): $5.01, 7 turns, a 135k peak. Missed Small's 6 turns by one, the plan change during the build; met the peak. Small has no cost target; D26 Small (code)'s median is $3.66, and #92 cost $3.41 without its diagnosis, a block D26 didn't have **#86** (Standard, code, with a UI check; in the app, no trial): $13.99, 12 turns, a 227k main-session peak. Missed all three: cost against D26 Standard (UI)'s $11.14, turns against 7, and the peak, the first D27 main session over 200k. On the planned path, 7 turns. The G2 title change built in the main session (finding 1) cost $3.04 there and carried the session past 200k **#93** (Standard, code, with a UI check; in the app, no trial): $11.47, 14 turns, a 215k main-session peak. Missed cost against D26 Standard (UI)'s $11.14 by $0.33, missed turns and missed the peak, the second D27 main session over 200k in a row. On the planned path for a draft first, 10 turns. The owner-run eval at G2 (finding 2) added four turns, a second round of fixes and the last 44k of context **#97** (Standard, code; in the app, no trial; D27's first in-app Standard code run): $12.92, 17 turns, a 413k main-session peak. Missed all three: cost against $7.49, turns against 7, and the peak, the third D27 main session over 200k in a row and the highest on record. Through the first ready note, before the owner's eval: $5.99 and 8 turns, the one off the path being the `--runs` request. The eval's four rounds at G2 (findings 1 and 2) added $6.93, 9 turns and 260k of context **#83** (Small, code; scoped Standard and lowered at G1; in the app, no trial; the M3 launch): $7.81, 10 turns, a 256k main-session peak. Missed Small's 6 turns by four and missed the peak, the fourth D27 main session over 200k in a row. Small has no cost target; D26 Small (code)'s median is $3.66. Without the draft ($0.78) and the launch ($2.49), $4.54. On the planned path for a draft first, 7 turns; the launch's own owner steps added 3 **#101** (scoped Small, relabelled Standard during the build; code, with a UI check; the `terminal` trial; a production bug): $14.39, 20 turns, a 243k main-session peak. Missed all three: cost against D26 Standard (UI)'s $11.14, turns, and the peak, the fifth D27 main session over 200k in a row. On the planned path for a Small with a diagnosis first, 7 turns. The owner's iPhone rounds before `/review` (finding 1) added $4.76 and 10 turns, and the `/model` stop $1.57 and 2 turns: without them, $8.06 and 8 turns **#78** (Small, docs; the Epic 6 close; in the app, no trial): $5.67, 4 turns, a 149k peak. Met Small's 6 turns and the peak. Small has no cost target; D26 Small (docs)'s median is $6.32, and D26's five Epic closes had a median of $8.16 and 6 turns. Every turn was on the planned path **#105** (Standard, code; in the app, no trial; a fine-tuning issue): $15.46, 19 turns, a 343k main-session peak. Missed all three. The owner notes that a fine-tuning issue needs rounds: the five eval rounds before `/review` and the move to Sonnet cost $6.86 and 8 turns, and the route dialog one more. Without them, $8.60 and 10 turns, on the planned path for a draft first. The review, after the owner's `/clear`, peaked at 131k **#84** (Standard, code with a UI check; the `terminal` trial): $19.33, 17 turns, a 157k main-session peak. Met the peak. Missed cost, against D26 Standard (UI)'s $11.14, and turns. The owner's addition after the first build added $5.25 and 5 turns: without it, $14.08 and 12 turns. The builders peaked at 212k and 252k **#107** (Small, code; in the app, no trial): $5.76, 6 turns, a 188k peak. Met Small's 6 turns and the peak. Small has no cost target. $5.76 against D26 Small (code)'s $3.66, and the D27 Small (code) median is now $5.76 over 3 runs. Every turn was on the planned path **#85** (Standard, code with a UI check; in the app, no trial; draft first): $28.48, 19 turns, a 358k peak, in the draft. Missed all three. The draft cost $10.56: without it, $17.92. The build's session peaked at 227k, after a usage-limit gap rewrote its cache **#115** (Standard (UI); in the app, no trial): $17.12, 18 turns, a 191k peak. Met the peak. Missed D26 Standard (UI)'s $11.14, and 7 turns: 11 on the planned path, 7 off it, three of them from the outage. The D27 app Standard (UI) median is now $15.55 over 4 runs **#109** (Small, code; in the app, no trial): $11.21, 17 turns, a 287k peak. Missed Small's 6 turns and the peak. Small has no cost target. $11.21 against D26 Small (code)'s $3.66; the D27 Small (code) median is now $6.79 over 4 runs. 8 turns on the planned path, 9 off it, from the two builds the owner added **#106** (Small, docs; the Epic 7 close; in the app, no trial): $7.25, 4 turns, a 161k peak. Met Small's 6 turns and the peak. Small has no cost target: $7.25 against D26 Small (docs)'s $6.32, D26's five Epic closes' $8.16 and #78's $5.67. The D27 Small (docs) median is now $6.46 over 2 runs. Every turn was on the planned path **BBH #193** (Small, code with a UI check; in the app, no trial; D27's first run outside TIMC): $11.20, 8 turns, a 226k peak. Missed Small's 6 turns and the peak. Small has no cost target. $11.20 against D26 Small (code)'s $3.66 and BabyBuddyHelper's last D26 run, #192 (a phone-width fix with a UI check, $5.23, 5 turns); `runs.js` counts it under D27 Small (code), whose median is now $7.81 over 5 runs. 5 turns on the planned path, 3 off it, from the crash fix the owner pulled in. Without that block and its answer ($2.73): $8.47, 5 turns and a 196k peak **BBH #194** (Small, code with a UI check; in the app, no trial): $4.48, 5 turns, a 166k peak. Met Small's 6 turns and the peak. Small has no cost target. $4.48 against D26 Small (code)'s $3.66 and #192's $5.23, BabyBuddyHelper's last D26 run with a UI check. The D27 Small (code) median is now $6.79 over 6 runs. Every turn was on the planned path **BBH #195** (Small, code; the `duet` trial, in a cloud session): not judged against the targets, at the owner's word: the trial asks how well an outside agent uses the harness end to end. By Duet's own report, not measured here: $16.17, 6 turns, a peak near 365k, in a thread that starts near 216k **BBH #196** (Small, code with a UI check; in the app, no trial): $7.81, 7 turns, a 179k peak. Met the peak; missed Small's 6 turns by one. Small has no cost target: $7.81 against D26 Small (code)'s $3.66 and #192's $5.23. The D27 Small (code) median is now $7.81 over 7 runs. 5 turns on the planned path, 2 off it: the route dialog and the fast-forward in `/close` **BBH #197** (Small, code with a UI check; in the app, no trial): $8.46, 6 turns, a 182k peak. Met Small's 6 turns and the peak. Small has no cost target: $8.46 against D26 Small (code)'s $3.66 and #192's $5.23. The D27 Small (code) median stays $7.81, now over 8 runs. 5 turns on the planned path, 1 off it: declining a follow-up offered after the ready note **BBH #191** (Small, code with a UI check, with a diagnosis first; in the app, no trial): $10.11, 8 turns, a 200k peak, in the diagnosis. Met the peak, just; missed Small's 6 turns by two. Small has no cost target: $10.11 against D26 Small (code)'s $3.66 and #192's $5.23. Without the diagnosis, $5.63. The D27 Small (code) median stays $7.81, now over 9 runs. 7 turns on the planned path for a diagnosis first, 1 off it: the second G2 dialog (finding 3) **BBH #72** (a parent issue's close, no PR; in the app, no trial): $0.69, 2 turns, a 91k peak. No tier, so no target: a bookkeeping close, in one session **BBH #205** (Standard (UI), a dependency update with a UI check; in the app, no trial): $6.56, 8 turns, a 136k peak. Beat D26 Standard (UI)'s $11.14; under even Standard (code)'s $7.49. 7 turns on the planned path, 1 off it: the #163 question at `/close`. The D27 Standard (UI) median falls from $15.55 to $13.99, now over 5 runs, the first from BabyBuddyHelper (finding 1) **BBH #167** (Small, docs; the Phase 7 Epic close; in the app, no trial): $6.55, 6 turns, a 141k peak. Met Small's 6 turns and the peak. Small has no cost target: $6.55 against D26 Small (docs)'s $6.32, D26's five Epic closes' $8.16, #78's $5.67 and #106's $7.25. The D27 Small (docs) median is now $6.55 over 3 runs. 4 turns on the planned path, 2 off it: resuming after the usage limit, and the fast-forward at `/close` **IM #182** (Standard (docs), two ADRs; in the app, no trial): $4.68, 9 turns, a 129k peak. Under D26's IM #169 ($5.03, 8 turns), the comparable ADR issue, and under Standard (code)'s $7.49. 8 turns on the planned path, two of them G1 dialogs for eight decisions; 1 off it, the tier question. Over Standard's 7 turns. The D27 Standard (docs) median falls from $7.06 to $5.87, now over 2 runs **IM #183** (Standard (code), the API's data ownership; in the app, no trial): $7.27, 8 turns, a 152k peak. **Met** Standard (code)'s $7.49, the first D27 Standard (code) run to do so. Over its 7 turns by one: the classifier's stop. The D27 Standard (code) median falls from $14.19 to $12.92, now over 3 runs **IM #184** (Standard (UI), the invoice's customer id; in the app, no trial): $7.97, 7 turns, a 137k peak. Beat D26 Standard (UI)'s $11.14, and every turn on the planned path. About $0.65 of the cost is a cache rewrite after the owner's two-hour wait at G2 (finding 2). The D27 Standard (UI) median falls from $13.99 to $12.73, now over 6 runs **IM #185** (Standard (UI), the business profile; in the app, no trial): $14.37, 10 turns, a 156k peak. Missed D26 Standard (UI)'s $11.14 by $3.23, on InvoiceMe's largest diff so far (28 files, +1,324). Every turn was on the planned path for a draft first. About $0.50 of the cost is a cache rewrite after the owner's 1 h 47 min pause before `/review`. The D27 Standard (UI) median rises from $12.73 to $13.99, now over 7 runs **IM #186** (Standard (code), the first-user migration; in the app, no trial): $8.62, 8 turns, a 137k peak. Missed the Standard (code) targets by $1.13 and one turn; the off-path turn was "Fix it here" for two lines the amend made untrue (finding 4). About $0.57 of the cost is a cache rewrite after the owner's two-hour wait at G2. The D27 Standard (code) median falls from $12.92 to $10.77, now over 4 runs **IM #153** (Standard (UI), the backlog's second pass; in the app, no trial): $11.60, 8 turns, a 158k peak. Missed D26's $11.14 by $0.46, with every turn on the planned path. The first `ui-check` ($2.86) was the largest block. The D27 Standard (UI) median falls from $13.99 to $12.79, now over 8 runs **IM #181** (Small, docs; the Epic 3 close; in the app, no trial): $5.52, 5 turns, a 151k peak. Met Small's 6 turns and the peak, with every turn on the planned path. Small has no cost target: the cheapest D27 Epic close, against #78's $5.67, #167's $6.55 and #106's $7.25. The D27 Small (docs) median falls from $6.55 to $6.11, now over 4 runs |

## Log

| Issue | Repo | Config | Tier | Findings by source | Owner turns | Cost | Notes |
|---|---|---|---|---|---|---|---|
| #79 | ThisIsMatheusCastro | D27 | Standard (docs) | `red-team` 4 wording (7, 6, 6, 6), all fixed in the session; the re-review 0. `ui-check` pass (1 dialog, 2 widths) | 8 | $7.06 | Epic 5's audit fixes, as Epic 6's first phase. The first D27 run; nothing off the planned path. See Runs |
| #80 | ThisIsMatheusCastro | D27 (terminal) | Standard | `red-team` 1st round, fixed through `build 80 amend`; the owner's real-model eval, twice, and the decisions it raised, in five more rounds; two narrow re-reviews, the second approved. No UI | 17 (10 on the planned path) | $14.13 | The chat backend, from the PowerShell terminal. The system prompt drafted in `/route`; G1 accepted with a cleared context, so the first build found no plan. See Runs |
| #81 | ThisIsMatheusCastro | D27 (terminal) | Standard (UI) | `red-team` 4 (8, 8, 6, 6) and the handoff's G2 question (5); `ui-check` 11 of 12 pass, 2 findings (6, 4). Six fixed through `build 81 amend`, one declined and noted on the issue. The narrow re-review and UI re-check: 3 (8, 5, 3), two from the amend's own fixes, fixed in the session with no second re-review | 16 (14 on the planned path) | $17.31 | The chat UI, from the terminal. The copy and a mockup drafted in `/route`; the owner reverted one decision before `/review`. The owner saw 65% of a 5-hour usage window spent on it. See Runs |
| #82 | ThisIsMatheusCastro | D27 (terminal) | Standard (UI) | `red-team` 3 (8, 8, 6): two doc fixes in the session, one declined. `ui-check` 9 of 9 pass, 2 findings (4, 3), both declined. CI: one flaky E2E test already failing on `main`, sent to a follow-up issue. The narrow re-review 0 | 13 (10 on the planned path) | $13.76 | The section stories, from the terminal. The opt-out drafted in `/route`. A Defender full scan stalled local E2E for 80 minutes of the build. See Runs |
| #92 | ThisIsMatheusCastro | D27 | Small | `red-team` nothing above 3, and one question (an issue for `stories.spec.ts`'s own scroll wait: no). CI passed on the first attempt | 7 (6 on the planned path) | $5.01 | The flaky E2E test found at #82's G2, diagnosed in `/route` and fixed in the test only. The plan's check differed from the one the diagnosis tested, and failed in the build. Back in the app, on Opus. See Runs |
| #86 | ThisIsMatheusCastro | D27 | Standard (UI) | `red-team` 1 (5), fixed. `ui-check` all pass, 2 findings, both fixed. The owner added the InvoiceMe title change at G2. The narrow re-review 2 doc findings, fixed; the narrow `ui-check` 4 failures, all earlier or by design, to the ready note. CI: the G2 test change failed E2E once, fixed | 12 (7 on the planned path) | $13.99 | The WhoAmI blocks swapped and the story bubble widened, in the app on Opus. The owner's G2 title change built in the main session, not through `build amend`. GitHub dropped one push. See Runs |
| #93 | ThisIsMatheusCastro | D27 | Standard (UI) | `red-team` 3 (6, 6, 5): two fixed, one declined. `ui-check` 7 of 7 pass, 1 note, declined, and 1 finding outside the change, deferred. The owner's eval: 1 fail of 35, so two more fixes; then 5, 2, 1 and 1 fails on 11 different cases, counted as met. The narrow re-review 0 blocking. A follow-up issue (#97). CI passed on each head | 14 (10 on the planned path) | $11.47 | Calvo's behavioral answers, voice rules and a retry. The answers drafted in `/route` from the owner's own. The owner ran the real-model eval five times at G2. See Runs |
| #97 | ThisIsMatheusCastro | D27 | Standard (code) | `red-team` 3 (7, 6, 3), all fixed; the narrow re-review 0. The owner's five-run eval then failed its gate three times (9, 1 and 2 cases failing twice) and passed on the fourth: one amend build (5 fixes, 7 files) and three small fixes in the session between runs. The amend's narrow re-review 0 blocking, 1 note, fixed. CI passed on each head | 17 (7 on the planned path) | $12.92 | Calvo's answer quality, a follow-up from #93. The `--runs` flag, asked during the build, built in the main session. Four pasted eval logs took the main session to 413k. See Runs |
| #83 | ThisIsMatheusCastro | D27 | Small | `red-team` 1 (6) and the plan's 1 (the PR's "Closes"), both fixed in the PR description; 1 older doc line (Low) to the Epic close. The owner's five-run eval: 1 fail of 175, passed. CI passed on the head and on the promote PR. Production: two questions answered and the privacy note matching word for word | 10 (7 on the planned path) | $7.81 | Phase 6.4, the M3 launch. The privacy note drafted in `/route`. Scoped Standard, lowered to Small at G1. The promote, the `m3` tag and the production checks ran in the build's session, in the owner's Chrome. See Runs |
| #101 | ThisIsMatheusCastro | D27 (terminal) | Standard (UI) | The owner's iPhone checks on the preview before `/review`: four additions through `build amend` and one in the session. `red-team` 4 (7, 6, 5, 2) and `ui-check` 1 (5, outside the change): three fixed, one fixed after the owner confirmed it on the device, one declined. The narrow re-review 0. CI passed on each head | 20 (7 on the planned path) | $14.39 | A production bug on iPhone, diagnosed without a repro. Scoped Small, relabelled Standard when the owner's device tests added scope. From the terminal, with a `/model` stop. See Runs |
| #78 | ThisIsMatheusCastro | D27 | Small (docs) | The knowledge audit (`red-team`): 5 doc findings, none blocking or security, all five picked, with the Roadmap's bookkeeping. The docs pass's `red-team`: approved, 1 finding (6, two code comments), declined. CI passed | 4 (4 on the planned path) | $5.67 | The Epic 6 close as one command: `/route` started `/close 78 epic`, which audited, asked one dialog, built the docs pass and reviewed it in one session; the cleanup in a fresh one. See Runs |
| #105 | ThisIsMatheusCastro | D27 | Standard (code) | The owner's eval gate passed before `/review`, after five rounds in the build's session and the whole chat moved to Sonnet 5.5. `red-team` 5 (8, 6, 6, 5, 4): three fixed, two declined. The narrow re-review 0. CI passed on each head | 19 (10 on the planned path) | $15.46 | Phase 7.0, Calvo fine-tuning. The wording drafted in `/route`. The eval rounds on Opus in the main session at the owner's word; the owner's `/clear` before `/review` at 343k. See Runs |
| #84 | ThisIsMatheusCastro | D27 (terminal) | Standard (UI) | The owner's addition after the first build (the mouth flaps, the word-by-word reveal), rescoped and built again before `/review`. G2: `red-team` 3 (Low, all fixed), `ui-check` 1 (Low, declined) and 3 from the handoff (2 accepted as built, 1 to follow-up #113). The owner's scope change at G2 through `build amend`. The narrow re-review 2 (8, blocking, a regression in a G2 fix; 8, docs), both fixed in the session. CI passed on each head | 17 (9 on the planned path) | $19.33 | Phase 7.1, Calvo's animations. From the terminal: the owner ran `/clear` and `/model opus` before `/review`, as #11 §12 decides, so no stop. See Runs |
| #107 | ThisIsMatheusCastro | D27 | Small (code) | The journey text approved in a G1 dialog. `red-team` 3 (7, 6, 5): two fixed in the session (a doc line, the figure test's wording), one declined. The narrow re-review 0, one note. CI passed on each head | 6 (6 on the planned path) | $5.76 | Phase 7.2, the journey as content: a file, its schema and tests, with nothing on the page yet. `/route` went straight to `/scope 107 small`; the build and review in one session. See Runs |
| #85 | ThisIsMatheusCastro | D27 | Standard (UI) | The draft in five rounds of browser-pane prototypes with the owner. The owner's resize before `/review`, built in the session. `red-team` 5 (7, 6, 6, 6, 5) and `ui-check` 3 (6, 6, 3): six fixed through `build amend`, the wording fixed in the session, one declined, and follow-up #117. The narrow re-review and re-check 0. CI passed on each head | 19 (16 on the planned path) | $28.48 | Phase 7.3, Calvo's journey map in WebGL (three.js), the largest D27 diff. Draft first, in `/route`'s session, to a 358k peak. A usage limit paused the session before the ready note. See Runs |
| #115 | ThisIsMatheusCastro | D27 | Standard (UI) | `red-team` 5 (8, 8, 6, 3, 2), all fixed in the session, one with the owner's correction; `ui-check` 1 (4, already on `main`), declined with no issue. The owner's colour change for Calvo's button at G2. The narrow re-review and re-check 0. CI: none during a GitHub Actions outage, then passed on the final head | 18 (11 on the planned path) | $17.12 | A Phase 7 content update: new facts, journey lines, a My Journey section and each project's own headings. Draft first; the build BLOCKED on CI by the outage, and the review on local checks at the owner's word. See Runs |
| #109 | ThisIsMatheusCastro | D27 | Small (code) | PR 119 (the eval tally): `red-team` 1 (6) and the handoff's 1 (the PR's "Closes"), both fixed in the session; the narrow re-review 0. PR 120 (the eval-case fix): `red-team` 0. The owner's five-run eval: failed once on `simulated-dialogue` (3 of 5 runs, the case's rule), then passed (2 failures, none repeated). CI passed on each head and on the promote PR. Production checks passed at both widths | 17 (8 on the planned path) | $11.21 | Phase 7.4, the M4 launch, planned with no build; the owner added an eval tally, and the failed eval added a case fix, each re-planned, built and reviewed in `/route`'s session before the promote and the `m4` tag. See Runs |
| #106 | ThisIsMatheusCastro | D27 | Small (docs) | The knowledge audit (`red-team`): 6 doc findings, none blocking, all picked in one dialog. The docs pass's `red-team` 4 (8, 7, 6, 6): three fixed in the session, one declined (a line in `harness.json`, the owner's). The narrow re-review 0, one note. CI passed on each head | 4 (4 on the planned path) | $7.25 | The Epic 7 close as one command: `/route` started `/close 106 epic`, which audited, asked once, built the docs pass forked and reviewed it in the session; then the cleanup in a fresh session. See Runs |
| #193 | BabyBuddyHelper | D27 | Small (code) | `red-team` 2 (9, 7) and `ui-check` 3 (9, 5, and a question with no finding): the palette event, Today and the selection border fixed in the session; the crash on `main` (9) fixed in the PR at the owner's word. The narrow re-review 0 and the Android re-check 0. The Windows `ui-check` 2: a selected border that keeps the old colour (declined) and the screen-reader loss after Today (declined, noted on the issue as a known bug). CI passed on each head | 8 (5 on the planned path) | $11.20 | D27's first run outside TIMC: the Calendar's header controls at 48 dp and the palette's colours. `ui-check` found the Windows app crashing at startup on `main` since Dependabot's #202, which CI only compiles; the owner pulled the fix into the PR. See Runs |
| #194 | BabyBuddyHelper | D27 | Small (code) | `red-team` 0 (nothing above 3) and `ui-check` 0 failures, with two of five views not reachable (no baby in its data), covered by the owner's manual pass at G2. CI passed | 5 (5 on the planned path) | $4.48 | The three modal pages' header made compact, and the system bars respected. The planned path with nothing to fix: no fix commit, re-review or re-check. See Runs |
| #195 | BabyBuddyHelper | D27 (`duet`) | Small (code) | G2: two wording findings, fixed in the session. The narrow re-review 1 (Chat isn't a tab page), fixed on the owner's call. No `ui-check`: no emulator in the cloud; the device check was left to the owner. CI passed on each head | 6, by Duet's report | $16.17, by Duet's report | Android's native dialogs, pickers and entry underline in the palette. Run by Claude Duet, an outside agent, in a cloud session from the owner's phone: no transcript on this PC, so it's unpriced by `runs.js` and kept out of runs.json and the medians. See Runs |
| #196 | BabyBuddyHelper | D27 | Small (code) | `red-team` 4 (the Windows pointer click, high if it reproduced; the narrow-phone height, medium, shared with `ui-check`; the label's two sources, low; Font Awesome credit, low, pre-existing) and `ui-check` 1 (an open row survives the editor, high): the bug and the label fixed in the session, the height criterion reworded, the click checked by the owner on Windows, the credit declined. The narrow re-review 0 and the Android re-check 0. CI passed on each head | 7 (5 on the planned path) | $7.81 | Collapsible vaccine rows with a chevron. `/route` asked for the route and the owner chose scope now. `ui-check` skipped Windows after auto mode denied two image crops. `/close` stopped on GitHub's "Update branch" merge commit. See Runs |
| #197 | BabyBuddyHelper | D27 | Small (code) | `ui-check` 1 (Chat's message box behind the keyboard on Android, blocking) and `red-team` 1 (a Windows build warning, low, pre-existing): both fixed through `build amend`. The narrow re-review 0 and the narrow re-check a pass. CI passed on each head | 6 (5 on the planned path) | $8.46 | The tab bar hidden on Chat and the baby profile (not on Windows) and the Chat baby picker boxed. `ui-check` caught a regression the red-team couldn't; the amend's builder found its cause on the emulator. See Runs |
| #191 | BabyBuddyHelper | D27 | Small (code) | The diagnosis reproduced the bug and found its cause. `ui-check` 1 (the fix skipped by a touch-mode guard after a tapped Save, blocking) and `red-team` 2 (a wrong code comment, low; a double tap opening two Add baby screens, pre-existing): the fix and the comment fixed in the session, the double tap declined. The narrow re-review 0 and the narrow re-check 4 of 4 passing. CI passed on each head | 8 (7 on the planned path) | $10.11 | A bug D26 parked unreproduced: diagnosed in `/route`'s session as Android's focus highlight, planned after `/clear`, built, and fixed again at G2 after `ui-check` showed the first fix incomplete. See Runs |
| #72 | BabyBuddyHelper | D27 | Close | No change, so no review | 2 (1 on the planned path) | $0.69 | The Mobile polish parent: its sub-issues (#175–#177) and follow-ups (#191–#197) all closed. `/route` asked how to end it and closed it with a summary comment; the docs audit waits for Epic #167's close. See Runs |
| #205 | BabyBuddyHelper | D27 | Standard (UI) | `red-team` 2 (6, 5): the ROADMAP line's overclaim fixed, the second restore declined; a third note checked and found unreachable. `ui-check` 0: six checks and two extras passed. The narrow re-review 0. CI passed on each head | 8 (7 on the planned path) | $6.56 | Major dependency updates: Toolkit 16 taken, the three .NET 11 majors declined with a Dependabot ignore rule and follow-up #211, the Windows CI job narrowed. BabyBuddyHelper's first D27 Standard run, and D27's cheapest. See Runs |
| #167 | BabyBuddyHelper | D27 | Small (docs) | The knowledge audit (`red-team`): five doc fixes, a build warning and a missing rule line, all acted on. The docs pass's `red-team` 2 (both low): the drafted rule's two `Gray400` setters, sent to #189, and a portrait-lock sentence, fixed. The narrow re-review 0. CI passed on each head | 6 (4 on the planned path) | $6.55 | The Phase 7 Epic close, BabyBuddyHelper's first. The owner's usage limit stopped it for 85 minutes before review; `/close` stopped again on GitHub's "Update branch" merge commit, as on #196. See Runs |
| #182 | InvoiceMe | D27 | Standard (docs) | `red-team` 2 (7, 6): the drafted ownership check limited to the API, and the #186 comment's migration bullet matched to #186's scope, both fixed; two notes, one sent to #183 as a note. The narrow re-review 0. CI passed on each head | 9 (8 on the planned path) | $4.68 | ADR-015 (data ownership) and the ADR-008 rewording for Epic 3. InvoiceMe's first D27 run. `/route` passed `small` and `/scope` raised it to Standard. See Runs |
| #183 | InvoiceMe | D27 | Standard (code) | `red-team` 3 (9, 6, 5): a body `$rename` that overwrote the owner (blocking), the UI check's seeding note and a `DataFlow.md` line, all fixed; three older problems, two sent to #153 and one declined, and a note on #186. The narrow re-review 0. CI passed on each head | 8 (7 on the planned path) | $7.27 | Every customer and invoice owned by the signed-in user. The first D27 Standard (code) run under $7.49. Auto mode's classifier stopped the build on two standing-rule edits approved at G1. See Runs |
| #184 | InvoiceMe | D27 | Standard (UI) | `red-team` 2 (8, 3): the `customerId` example in the wrong request body, fixed; the profile's generic error text, sent to #153 with the handoff's month-filter note. `ui-check` 0: four checks passed. The narrow re-review 0. CI passed on each head | 7 (7 on the planned path) | $7.97 | Invoices store their customer's id, and the profile lists by it. The owner's rule lines went to G2 as drafts and were committed in the session. A two-hour wait at G2 rewrote the cache. See Runs |
| #185 | InvoiceMe | D27 | Standard (UI) | `red-team` 3 (8, 7, 5): a failed profile read made PDFs with no business details and no warning, fixed through `build amend`; three stale README sections and the email field's `inputMode`, fixed in the session. `ui-check` 1 (3, declined) over 13 checks. The narrow re-review 0; the narrow re-check passed. CI passed on each head | 10 (10 on the planned path for a draft first) | $14.37 | Each user's business profile, on its own screen and on the invoice PDF. Drafted in `/route` in the browser pane. The plan again left a Roadmap line "for `/close`", and the narrow re-check's test PDF landed in the owner's Downloads folder. See Runs |
| #186 | InvoiceMe | D27 | Standard | `red-team` 4 (8, 6, 3, 2): a clean dry run followed by a real run that always failed on the old unique index, fixed through `build amend`; two unowned records clashing only with each other, given to the first user; a missing invoice-number API test, added; a general error message, declined. The narrow re-review: two doc lines the amend made untrue, fixed in the session. CI passed on each head | 8 (7 on the planned path) | $8.62 | `migrate:v2` gives old data to a first user, links old invoices by phone and swaps the unique indexes. A two-hour wait at G2 rewrote the cache. The plan left the Roadmap line for the Epic close, as #11 §24 decides. See Runs |
| #153 | InvoiceMe | D27 | Standard | `red-team` 4 (8, 6, 6, 2): `DataFlow.md` untrue in three places and the API docs' v2.51 entry missing the update's 404, both fixed in the session; an older failure path and a test spy, declined. `ui-check` 18 of 18, findings (5, 4, 3): a focus-ring selector matching the pagination and a refusal's wording, fixed in the session; an older repeated toast, declined. The narrow re-review and re-check found nothing. CI passed on each head | 8 | $11.60 | The backlog's second pass: twelve older bugs in one PR, at the owner's "All 12". Missed D26's $11.14 by $0.46; the UI check was the largest block. See Runs |
| #181 | InvoiceMe | D27 | Small (docs) | The knowledge audit (`red-team`): nine, eight fixed in the docs pass and the ADR-005 literals left in its backlog. The docs pass's `red-team` 1 (5): the new ADR-015 rule line left out the business profile, fixed in the session. The narrow re-review 0. CI passed on each head | 5 | $5.52 | The Epic 3 close, InvoiceMe's first and D27's cheapest. It closed what #186 left for the Epic close: the Roadmap lines, the README's version and ADR-015's wording. See Runs |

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

### ThisIsMatheusCastro #81 Phase 6.2: Chat UI (Standard, the `terminal` trial), PR #90

Calvo's chat on the page: a trigger in every section, a drawer (a side panel from md up, a bottom sheet on phones), streamed replies from #80's route, section-aware greetings, limits and errors, and "Go to Contact Me". The owner ran it from the PowerShell terminal with `opusplan`, the `terminal` trial's second run, and D27's first Standard code run with a UI check.
- `/route 81` chose "draft first". It drafted the greetings, settled three layout decisions in one dialog, and built an HTML mockup at the owner's request. The owner approved with one colour change.
- After `/clear`, `/scope 81` ran a surveyor and one G1 dialog (4 decisions). The plan passed `--plan` on the fourth check (finding 4). The owner accepted without clearing, so the plan was copied to the work folder, then ran `/clear` and "continue 81".
- The build took 24 minutes. Its reply said the sticky project column would leave Harnesses' rope short of the border, from the code. The owner reverted the column to static before `/review`, fixed in the session.
- The owner ran `/model opus` and `/review 81`. G2: four red-team findings, two from `ui-check` and the handoff's question. Six were fixed through `build 81 amend`, and one, a sideways scroll at 200% text that was already on `main`, was declined and noted on the issue.
- The narrow re-review and UI re-check found three more, two of them from the amend's fixes. The owner had all three fixed in the session, with no second re-review.
- The owner merged, then ran `/clear` and `/close 81`.

The diff is 35 files, +2196 / −28, in 9 commits.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 81`: the copy, three layout decisions and a mockup | 3dd77397 | Sonnet 5.5 | 44 (2 images) | 55k → 136k | 21 min, 1 dialog and 4 messages | $1.48 |
| A `/scope 81` to G1, and the plan copied after the accept | 0ad28cec | Sonnet, then Opus in plan mode | 22, plus 15 surveyor (Sonnet, $0.47) | 56k → 121k | 13 min, 1 dialog (4 decisions) and the accept | $2.86 |
| B: "continue 81" and the forked builder, five sub-phases | 4f1c806b | Sonnet 5.5 | 2, plus 91 builder, 26 of them over 200k ($2.96) | builder 43k → 246k | 24 min | $3.07 |
| B: the owner's revert before `/review` (the column static, the round button in every section) | 4f1c806b | Sonnet 5.5 | 24 | 55k → 114k | 7 min | $0.61 |
| C `/model opus`, `/review 81` to the G2 report | 4f1c806b | Opus 5.5 | 9, plus 21 red-team (Opus, $1.15) | 117k → 140k | 11 min | $3.07 |
| C `ui-check`: 12 checks at 1280 and 375 px, 100% and 200% text | 4f1c806b/subagents | Sonnet 5.5 | 33 (5 images) | 39k → 120k | 10 min | $0.89 |
| C round 1: "fix all but 6", through `build 81 amend` | 4f1c806b | Opus 5.5 | 9, plus 31 builder (Sonnet, $0.86) | 144k → 163k | 16 min | $1.53 |
| C the narrow re-review | 4f1c806b | Opus 5.5 | 4, plus 16 red-team (Opus, $0.80) | 167k → 175k | 10 min | $1.09 |
| C `ui-check`, the narrow re-check | 4f1c806b/subagents | Sonnet 5.5 | 29 (2 images) | 38k → 106k | 10 min | $0.82 |
| C round 2: three fixes in the session, local E2E, CI and the ready note | 4f1c806b | Opus 5.5 | 27, 3 of them over 200k | 178k → 202k | 40 min | $1.48 |
| `/close 81`, after `/clear` | 8ab2270f | Opus 5.5 | 6 | 55k → 67k | 1 min | $0.41 |
| **Total** | | | | | ≈ 2 h 23 min | **$17.31** |

The table leaves out one call: the session auto-compacted at 17:39, 55 minutes after the ready note, at 202,860 tokens, with no owner message. Its call isn't in the transcript, so it isn't priced (finding 9).

**Against the targets:**
- **Owner turns:** 16. On the planned path, 14: `/route`, the draft's four answers and the layout dialog, `/scope`, the G1 dialog, the accept, "continue 81", `/review`, the two G2 answers and `/close`. Off it: the revert before `/review`, and `/model opus`. Missed Standard (code)'s 7 either way; the drafting alone took 5.
- **Context:** **missed,** at 202k, in round 2's last three calls. The builder peaked at 246k, with 26 calls over 200k.
- **Cost:** **missed,** $17.31 against D26 Standard (UI)'s $11.14; $16.70 on the planned path. By block, against the medians of D26's Standard runs with a UI check, from `runs.js`:
  - route $1.48 (new in D27);
  - plan $2.86 (D26 $2.26);
  - build $3.68, with the revert (D26 $2.56), on a diff of +2196 lines;
  - `ui-check` $1.71, in two runs (D26 $1.72);
  - review, with its two G2 rounds, $7.17 (D26 $3.74);
  - close $0.41.
- **Quality:**
  - The red-team found 4: `AbortSignal.any` missing on Safari 16.4–17.3 (8, a correctness block); the drawer's load-failure fallback closing only once (8); focus lost when the input locks (6); "Go to Contact Me" focusing a hidden field (6).
  - `ui-check` passed 11 of 12 and found 2: the drawer barely usable at 375 px with 200% text (6), and a sideways scroll at 200% text that was already on `main` (4, declined and noted on the issue). The handoff asked about the triggers' accessible name (5, fixed).
  - The narrow re-review and re-check found 3: the phone question box cut to 1.5 lines (8) and focus lost on a slow form load (5), both from the amend's fixes, and a leftover jump after "Go to Contact Me" (3) from the first build. All fixed in the session; no second re-review, as the ready note says.
  - **Escapes** are tracked to 2026-12-24.

**Findings:**
1. **The costliest D27 run so far, and the owner's usage note.** The owner saw about 65% of a 5-hour usage window and about 7% of the week spent on this issue. The run made 383 API calls: 40.7M cache-read tokens, 1.6M cache-write and 0.37M output. That is 2.8 times #79's reads (14.7M) and 1.2 times #80's (32.7M). By transcript:
   - the first builder, 14.0M (34%);
   - the build-and-review main session, 10.5M;
   - the two `ui-check` runs, 4.6M;
   - the route session, 4.1M.

   Whether the limits changed can't be told from the transcripts. How plan limits weigh cache reads isn't documented ([research/01](01-caching-and-context.md)), and the log has no earlier window reading to compare with (R19-4).
2. **`ui-check` built its tooling from scratch, twice** (the owner's observation). Each run checked out the SHA in a detached worktree, ran `npm ci`, built and started the app, and wrote its own helper module and Playwright scripts: about 25 scripts and 80k characters across the two runs, one of them written twice. That came to 62 calls and 68k output tokens, $1.71. The project's own E2E suite (15 chat tests from the builder, with fixtures and stubs) was read but not reused. The narrow re-check cost almost as much as the full check ($0.82 against $0.89), because the setup is the same (R19-5).
3. **The builder passed 200k again:** 91 calls, 26 of them over 200k, peaking at 246k, on +2196 lines from a 19,954-character plan. It is the second run in a row (#80: 244k), and the builder is the run's largest token user (finding 1).
4. **The plan reached the ceiling.** G1's plan failed `--plan` three times, at 21,442, 20,358 and 20,065 characters, and passed at 19,954 with the warning: three trims and four checks in 35 seconds. The ceiling worked as X3 intends. The plan reached the builder at the ceiling's edge.
5. **The owner reverted a decision after the build.** The builder can't look at the app (D27 §23); it reported from the code that the sticky column would leave Harnesses' rope short. The owner reverted to a static column before `/review`: 24 calls on Sonnet, $0.61 and one turn. The commit, docs, plan and issue comment were updated, and the head was re-verified, as §3 asks.
6. **The amend's fixes brought new findings.** Two of the re-review's three findings came from round 1's fixes: a phone height cap and a focus skip. The second round's fixes went in with no re-review, at the owner's word, as review allows.
7. **Round 2 took 40 minutes for four lines.** Local E2E hung 5 to 7 random tests in each of four runs (about 33 minutes), on the base commit too, while CI's E2E passed. The round cost $1.48 at 178k–202k context, and took the main session past 200k.
8. **The terminal has no Auto-fix, but the owner was asked five times to turn it off.** The fork's `MAIN SESSION:` line and `review`'s first step assume the app's `set_monitor`. In the terminal the session can't call it, so it passed the step to the owner in every reply (R19-6).
9. **The session auto-compacted while idle.** At 17:39, 55 minutes after the ready note, the session compacted at 202,860 tokens with no owner message. What started it isn't visible in the transcript. Its call isn't recorded, so it isn't priced: about $0.15 with the cache warm, and up to about $1.6 with the cache expired. It counts against the owner's usage window (finding 1).
10. **`/route`'s draft on Sonnet, with a mockup: $1.48.** That is more than #80's $0.24: the copy, three layout decisions, a mockup and four rounds with the owner. D26's drafting sessions on Opus cost $0.92–2.32.

### ThisIsMatheusCastro #82 Phase 6.3: Section stories (Standard, the `terminal` trial), PR #91

Calvo tells short stories about the section on screen: a story replaces the bubble's line after a dwell, with "Ask me about it" (it opens the chat with a prefilled question) and "No more stories", plus a footer toggle to turn them back on. The owner ran it from the terminal with `opusplan`, the `terminal` trial's third run.
- `/route 82` chose "draft first" for the opt-out. It drew three options in one mockup page, and the owner picked the bubble link with a footer toggle.
- After `/clear`, `/scope 82` ran a surveyor and one G1 dialog (4 decisions). The plan passed `--plan` at once, with the warning. The owner accepted without clearing, then ran `/clear` and "continue 82".
- The build took 109 minutes, 80 of them in local E2E stalled by a Windows Defender full scan (finding 1). CI then failed on one chat test that also failed on `main`'s CI at #90's merge. `handoff-check` refused the READY handoff, and the session asked the owner and stopped (finding 2).
- The owner said to go ahead and rely on CI's E2E, ran `/model opus` and `/review 82`. G2: three red-team findings, two from `ui-check` and the CI failure. The two doc fixes went in one commit in the session; three were declined; the flaky test became issue #92.
- On the new head every CI job passed, the flaky test included. The narrow re-review approved. The owner had the PR marked ready, merged, then ran `/clear` and `/close 82`.

The diff is 31 files, +1402 / −57, in 5 commits.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 82`: the opt-out's three mockups and one dialog | 86d28d77 | Sonnet 5.5 | 12 | 55k → 71k | 2 min, 1 dialog | $0.42 |
| A `/scope 82` to G1, and the plan copied after the accept | 5e15215c | Sonnet, then Opus in plan mode | 16, plus 12 surveyor (Sonnet, $0.38) | 56k → 112k | 11 min, 1 dialog (4 decisions) and the accept | $2.12 |
| B: "continue 82" and the forked builder, the code and unit tests | 8d9e2b62 | Sonnet 5.5 | 1, plus 44 builder | builder 43k → 178k | 21 min | $1.77 |
| B: the builder's local E2E, 12 runs under the Defender scan | 8d9e2b62/subagents | Sonnet 5.5 | 20, 13 of them over 200k, 6 of them cache rewrites ($2.98) | 184k → 216k | 80 min | $3.57 |
| B: the builder's CI wait, and the CI failure read | 8d9e2b62/subagents | Sonnet 5.5 | 24, all over 200k | 216k → 245k | 8 min | $0.76 |
| B: the build's return, the CI-failure dialog and the stop at `handoff-check` | 8d9e2b62 | Sonnet 5.5 | 7 | 55k → 64k | 1 min, 1 dialog | $0.20 |
| C "proceed to the review", the stop on Sonnet, `/model opus`, `/review 82` to the G2 report | 8d9e2b62 | Sonnet, then Opus | 12, plus 27 red-team (Opus, $1.46) | 65k → 101k | 10 min | $2.98 |
| C `ui-check`: 9 checks at 375 and 1280 px, 100% and 200% text | 8d9e2b62/subagents | Sonnet 5.5 | 22 (2 images) | 38k → 94k | 8 min, beside the red-team | $0.66 |
| C the G2 answer: two doc fixes in the session, the narrow re-review, CI, issue #92 and the ready note | 8d9e2b62 | Opus 5.5 | 17, plus 3 red-team (Opus, $0.18) | 104k → 120k | 5 min | $0.87 |
| `/close 82`, after `/clear` | 30bc0ced | Opus 5.5 | 6 | 55k → 67k | 1 min | $0.41 |
| **Total** | | | | | ≈ 2 h 20 min, and 15 min waiting on the owner | **$13.76** |

**Against the targets:**
- **Owner turns:** 13. On the planned path, 10: `/route`, the draft's answer, `/scope`, the G1 dialog, the accept, "continue 82", `/review`, the two G2 answers and `/close`. Off it, 3: the CI-failure dialog, "proceed to the review" after the stop at `handoff-check`, and `/model opus`. Missed Standard (code)'s 7 either way.
- **Context:** **met,** at 120k in the main session. The builder peaked at 245k, with 37 calls over 200k.
- **Cost:** **missed,** $13.76 against D26 Standard (UI)'s $11.14. Without the builder's six cache rewrites under the scan, $10.78. By block, against the medians of D26's Standard runs with a UI check, from `runs.js`:
  - route $0.42 (new in D27);
  - plan $2.12 (D26 $2.26);
  - build $6.31 (D26 $2.56): $1.77 for the code, $3.57 in the stalled local E2E, $0.96 for CI and the stop;
  - `ui-check` $0.67 (D26 $1.72);
  - review $3.84 (D26 $3.74);
  - close $0.41.
- **Quality:**
  - The red-team found 3: `Architecture_Design.md`'s folder tree missing `stories/` (8, fixed), `CLAUDE.md`'s "Where things are" missing the same (8, fixed, its wording approved by the owner), and the footer toggle changing its name with its state (6, declined: the owner's approved draft). A note: the privacy page names the new storage key only in 6.4.
  - `ui-check` passed 9 of 9 and found 2: no story on landing at 375 px with 200% text until the visitor scrolls (3), and a bubble taller than the viewport at 200% text (4). Both declined, as the owner's G1 rules.
  - CI: `chat.spec.ts:214` failed on `main` at #90's merge and on the PR's first head, and passed on the second, so it is flaky. The red-team showed this diff can't affect it. Issue #92.
  - The narrow re-review found 0.
  - **Escapes** are tracked to 2026-12-24.

**Findings:**
1. **A Windows Defender full scan stalled local E2E, and cost the builder 80 minutes and about $3.** From about 16:00 UTC, local Playwright hung random tests (`page.goto` aborted, 35 s timeouts) in both the terminal and the app, on `main` before the chat UI too; CI was unaffected. The owner found the scan and stopped it during G2. The builder ran local E2E 12 times in 80 minutes, editing the new spec between runs. Six of its waits passed 5 minutes, and a subagent's cache lives 5 minutes, so each next call rewrote its whole context (about 190k–216k on Sonnet): $2.98 of the block's $3.57. This is the environment, not D27 or the trial. The question for the harness is the builder's: it couldn't tell a stalled machine from a broken spec, and ran on (R19-8).
2. **A flaky test already failing on `main` blocked the handoff.** With known failures gone (X2), `handoff-check` refuses a READY handoff whose CI is red, whatever the reason. The build had shown the same test failing on `main`'s CI and asked the owner, who chose to hand off with it recorded; the check still refused, so the session stopped, and `/review` went ahead on the owner's word with the handoff unvalidated. It cost three turns and about 15 minutes. The red-team then confirmed the diff couldn't affect the test, and the next CI run passed it. Re-running the failed job, which D27's build may not do, would have turned it green (R19-7).
3. **The builder passed 200k for the third run in a row,** at 245k, with 37 calls over 200k. The code itself reached 178k from a 17,523-character plan; the stalled E2E runs and the CI read took it the rest of the way.
4. **`/review` on Sonnet, again.** The owner's "proceed to the review" made the session invoke `review` on Sonnet, which stopped and asked for `/model opus`, as on #80. The switch then rewrote the main session's cache on Opus ($0.55), as on #80 and #81.
5. **`ui-check` cost $0.67, its lowest on a code run yet,** for 9 checks at two widths and two text scales, with 2 images. It still checked out, built and started the app, and wrote about 31k characters of Playwright scripts from scratch (R19-5).
6. **`/route`'s draft was short:** one question, with three options in one mockup page, $0.42, against #81's $1.48 for copy, layout and a mockup.

### ThisIsMatheusCastro #92: Fix the flaky `chat.spec.ts:214` (Small), PR #94

The E2E test that turned #82's CI red, also failing on `main`. The owner ran it in the app, on Opus, with no trial.
- `/route 92` chose "diagnose first". It reproduced the failure locally (6 of 30 runs) and found it in the test, not the site: the page scrolls smoothly, and the test's `openAt` moved on to the next jump before the last scroll had finished. It checked three fixes 60 runs each, among them waiting until the scroll stops, and wrote `diagnosis.md`.
- In a new session, `/scope 92 small` asked one G1 dialog (the fix, and two more jumps to route through `openAt`). The owner accepted.
- The builder found the plan's check, that the section's top rests within 1 px under the nav, failing 13 of 540 runs; waiting until the scroll stops passed 540 of 540. It stopped and asked. The owner chose the settle wait; the session updated the plan and the issue, and forked the build again (finding 2).
- `review` ran in the same session. The red-team found nothing above 3. The owner said "ready, no issue", merged, and ran `/close 92`.

The diff is 1 file, +19 / −4, in 1 commit.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 92`: the diagnosis, with three fixes checked 60 runs each | a9c13272 | Opus 5.5 | 28 | 81k → 130k | 14 min | $1.60 |
| A `/scope 92 small` to G1 | a262c240 | Opus 5.5 | 11 | 81k → 103k | 3 min, 1 dialog (2 decisions) and the accept | $0.76 |
| B: the first build, to the plan-change dialog | a262c240 | Opus, the builder on Sonnet | 6, plus 16 builder ($0.44) | builder 61k → 87k | 13 min, 1 dialog | $0.74 |
| B: the plan and issue updated, and the second build to CI | a262c240 | Opus, the builder on Sonnet | 2, plus 8 builder ($0.17) | builder 61k → 75k | 5 min | $0.26 |
| C `review` to the G2 report, and Auto-fix off | a262c240 | Opus 5.5 | 12, plus 15 red-team (Opus, $0.52) | 118k → 133k | 3 min | $1.06 |
| C the G2 answer and the ready note | a262c240 | Opus 5.5 | 4 | 134k → 135k | 1 min | $0.13 |
| `/close 92`, a fresh session | 58004ff6 | Opus 5.5 | 8 | 79k → 90k | 1 min | $0.46 |
| **Total** | | | | | ≈ 40 min | **$5.01** |

**Against the targets:**
- **Owner turns:** 7. On the planned path, 6: `/route`, `/scope`, the G1 dialog, the accept, the G2 answer and `/close`. Off it: the plan-change dialog. Missed Small's 6 by one.
- **Context:** **met,** at 135k.
- **Cost:** Small has no cost target. $5.01 against D26 Small (code)'s median of $3.66, from `runs.js`:
  - route $1.60 (new in D27: a diagnosis D26 would have done in `/scope`);
  - plan $0.81 (D26 $1.22);
  - build $0.98 (D26 $0.76), with the second fork;
  - review $1.16 (D26 $1.29);
  - close $0.46.
- **Quality:**
  - The red-team found nothing above 3. It checked that the wait can't pass early (the nav follows the scroll, never the hash), that the polling reads one value at a time, and that no `openAt` call jumps to the section already showing.
  - The G2 question, whether `stories.spec.ts`'s own scroll wait should share `openAt`'s, got no issue at the owner's word.
  - CI passed on the first attempt, E2E included.
  - **Escapes** are tracked to 2026-12-25.

**Findings:**
1. **"Diagnose first" did what §1 intends.** It reproduced a flaky CI failure locally, showed the site was right and the test wrong, and checked fixes by repetition before any plan, in one session with no owner turn: $1.60, a third of the run. The plan, build and review that followed cost $3.41, under D26 Small's medians for plan and review.
2. **The plan's check wasn't the one the diagnosis had tested.** The diagnosis tested waiting until the scroll stops (60 of 60 passed), but recommended a wait until the section "has stopped under the nav". `/scope` turned that into a 1 px position check, which nobody had run. The builder found it failing 13 of 540 runs, stopped and asked, and switched to the tested wait. It cost one owner turn, most of the first build's 13 minutes and $0.74, and a second fork ($0.26) (R19-9).
3. **The builder stopped rather than change the plan,** as `build` requires, with the evidence (540 runs each) in the question. The session updated `plan.md`, commented the change on the issue and resumed, without `build 92 amend`.
4. **Back in the app, the terminal's stops are gone.** Opus throughout, so `review` didn't stop for `/model opus`, and `set_monitor` turned Auto-fix off with no owner step (compare R19-6). Sessions opened at 79–81k, against 55k in the terminal (#80 finding 4).
5. **The flake's whole cost:** $5.01 here, plus #82's three off-path turns and $0.23. R19-7 would have kept #82 on its path; it wouldn't have changed this run.

### ThisIsMatheusCastro #86: WhoAmI section and Calvo bubble tweak (Standard), PR #95

The WhoAmI section shows the hobbies as `hobbies.json` and the stack as `techStack.yaml`, and the line under the hobbies gets a `//`. Calvo's story bubble widens beside the section heading when there's room, and grows down over him only when there isn't. The owner ran it in the app, on Opus, with no trial.
- `/route 86` chose "scope now" and started `/scope 86` in the same session. `/scope` measured the layout in the browser and asked one G1 dialog (4 decisions).
- The owner rejected the first plan to group the hobbies under four headings and add four, which raised one more dialog (the silhouette's words). The second plan was accepted, at 17.9k characters with the warning.
- After `/clear`, "continue 86" forked the builder: two commits, CI green, 15 minutes. The session turned Auto-fix off.
- `/review 86` in the same session. G2: one red-team finding and two from `ui-check`, all Low and all at larger browser text. The owner said to fix all three and to end InvoiceMe's title where its tagline's "small business" ends, and chose how in one dialog. The session built all of it in one commit (finding 1).
- GitHub dropped that push, so the PR stayed on the old head. The owner prompted, and an empty commit synced it (finding 2). The narrow re-review approved, with two doc fixes; CI then failed the test the G2 change had edited, fixed in one more commit (finding 3).
- The owner had the PR marked ready, merged, and ran `/close 86` in a fresh session.

The diff is 28 files, +616 / −168, in 6 commits.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 86`: "scope now" | 4c88a992 | Opus 5.5 | 4 | 81k → 83k | under 1 min | $0.32 |
| A `/scope 86` to the first plan, with the layout measured in the browser | 4c88a992 | Opus 5.5 | 28 | 83k → 152k | 9 min, 1 dialog (4 decisions) | $1.81 |
| A the owner's change at G1, the silhouette dialog, the second plan and the accept | 4c88a992 | Opus 5.5 | 9 | 152k → 174k | 10 min, 1 dialog and the accept | $0.67 |
| B "continue 86" and the forked builder | bf39bdc3 | Opus, the builder on Sonnet | 7, plus 52 builder ($1.42) | builder 61k → 164k | 15 min | $1.81 |
| C `/review 86` to the G2 report | bf39bdc3 | Opus 5.5 | 11, plus 21 red-team (Opus, $1.21) | 88k → 117k | 9 min | $1.86 |
| C `ui-check`: 375, 768 and 1280 px, 100–200% text | bf39bdc3/subagents | Sonnet 5.5 | 30 (2 images) | 55k → 125k | 8 min, beside the red-team | $0.89 |
| C the G2 answer: the three fixes and the owner's title change built in the session, with its own browser checks | bf39bdc3 | Opus 5.5 | 55 (2 images) | 119k → 190k | 12 min, 1 dialog | $3.04 |
| C the narrow re-review and the narrow `ui-check` | bf39bdc3/subagents | Opus red-team, Sonnet `ui-check` | 23 and 21 (2 images) | 17k → 67k, 55k → 108k | 11 min, beside the stall | $1.61 |
| C the dropped push: waiting, the owner's prompt, the sync dialog and the empty commit | bf39bdc3 | Opus 5.5 | 8 | 191k → 201k | 8 min, 1 message and 1 dialog | $0.48 |
| C the doc fixes, the CI failure and its fix, the handoff and the ready note | bf39bdc3 | Opus 5.5 | 18 | 205k → 227k | 8 min | $1.21 |
| `/close 86`, a fresh session | b70128da | Opus 5.5 | 4 | 79k → 81k | under 1 min | $0.29 |
| **Total** | | | | | ≈ 1 h 20 min | **$13.99** |

**Against the targets:**
- **Owner turns:** 12. On the planned path, 7: `/route`, the G1 dialog, the accept, "continue 86", `/review`, the G2 answer and `/close`. Off it, 5. Three came from the owner's own scope changes: the G1 rejection, the silhouette dialog and the title dialog. Two came from the dropped push: "You have to push the changes" and the sync dialog. Missed 7.
- **Context:** **missed,** at 227k in the main session, with 19 calls over 200k: the first D27 main session over the target. It reached 190k building the G2 change, and passed 200k waiting on the dropped push. The builder peaked at 164k.
- **Cost:** **missed,** $13.99 against D26 Standard (UI)'s $11.14. By block, against D26's Standard (UI) medians, from `runs.js`:
  - route $0.32 (new in D27);
  - plan $2.10 (D26 $2.26);
  - build $1.81 (D26 $2.56);
  - UI checks $2.98 (D26 $1.72): `ui-check` twice for $1.54, and the main session's own browser work for $1.44;
  - review $6.48 (D26 $3.74), with the G2 change built in it;
  - close $0.29.
- **Quality:**
  - The red-team approved with one finding: the wide bubble's height limit ignored Calvo at larger text (5, fixed).
  - `ui-check` passed every check and found two: the tail off Calvo's head at 200% text, and a fixed 240 px aside width (both fixed).
  - The owner added InvoiceMe's title change at G2.
  - The narrow re-review approved the fixes and found two docs the change had made untrue (fixed).
  - The narrow `ui-check` reported 4 failures. The session found each either earlier than this PR (BabyBuddyHelper's title at 200% text, a 1 px overflow) or by design, and put them in the ready note with a follow-up recommended.
  - CI failed E2E once, on the test the G2 change had edited, and passed after the fix.
  - **Escapes** are tracked to 2026-12-25.

**Findings:**
1. **The owner's G2 addition was built in the main session.** The three fixes were a few lines in two files and belonged there. InvoiceMe's title change was new scope the owner approved, which `review` sends through `build <n> amend`. The session built them together: one commit, 10 files, +134 / −57, with 55 calls on Opus from 119k to 190k and its own browser checks, for $3.04. `review`'s rule closes with "The same goes for a change the owner asks for here", which reads as covering it. A Sonnet builder starting at 61k would likely have cost under half that, going by this run's own builder ($1.42 for both sub-phases). The main session would also have stayed far under 200k for the rest of the run. The change's own test then failed CI (finding 3). (R19-10.)
2. **GitHub dropped a push, and the PR stayed on the old head.** After `879fbd4` was pushed, the branch moved but PR #95 didn't. `gh pr checks 95 --watch` then passed on the old head's checks. The session compared the heads and caught it, as §3 intends, but took it for lag. It waited in a background loop and ended its turn, and the narrow re-review's first launch stopped on the stale head. The owner prompted 2.5 minutes later, and a dialog chose an empty commit, which synced the PR. It cost 8 minutes, two turns off the path and $0.48, at 191k–201k. (R19-11.)
3. **CI failed the test the G2 change edited.** Its resize step went to 1000 px, where on CI the tagline still fits on one line; it had passed in the local `check full`. A test-only commit moved it to 900 px, with one more CI round. The doc and test commits came after the narrow re-review and weren't re-reviewed, which the ready note said.
4. **The owner changed the scope at G1.** After the first dialog's answer on the hobbies' shape, the owner rejected the plan to group them under four headings and add four. That raised the silhouette question, cost two turns and $0.67, and grew the plan from 14.7k to 17.9k. This was the owner's call, not the harness's.
5. **Back in the app, as on #92:** Opus throughout, no `/model` stop, and Auto-fix turned off by `set_monitor` at the build's return, with one approval prompt. Sessions opened at 78–81k.
6. **The UI checks cost $2.98, the most on a D27 run.** `ui-check` ran twice for $1.54, with 4 images. The other $1.44 was the main session's own browser work: measuring the layout during `/scope` ($0.37, no images), and checking a live bubble at G2 before committing (2 images). The narrow brief over-asked ("never overlap Calvo", which the fallback does by design), and the session triaged the failures that followed. Finding 1's builder would have done that work instead, without screenshots.
7. **The builder stayed under 200k,** at 164k from a 17.9k plan, the first D27 code run to do so.

### ThisIsMatheusCastro #93: Calvo answers behavioral questions, and fine tuning (Standard), PR #96

Calvo gets behavioral answers (strengths, weaknesses, conflict and more) and a glossary (MSSA and the Army terms), new voice rules (lists where they help, no "the context", no repeating), and an "Ask again" icon after a reply the reply check failed for a retryable reason, 2 at most. The owner ran it in the app, on Opus, with no trial.
- `/route 93` chose "draft first": the behavioral answers had to come from the owner. The owner wrote them 68 minutes later; the session drafted them and the owner approved.
- After `/clear`, `/scope 93` ran a surveyor and one G1 dialog (several decisions). The plan came to 20,188 characters, was trimmed once to 19,865, and was accepted.
- "Continue 93" forked the builder: six commits, CI green, 17 minutes. The session turned Auto-fix off.
- `/review 93` in the same session. G2: three red-team findings and one `ui-check` note, all Low, and one finding outside the change. The owner chose the fixes and pasted their first eval run: 1 fail of 35, and a slip the eval's rule missed. That raised two more decisions, a second fix commit and the narrow re-review (finding 2).
- The owner ran the eval four more times and pasted the logs. The session showed the fails were noise (11 cases, none twice), and the owner counted the criterion met and had a follow-up issue opened (finding 3).
- The owner merged and ran `/close 93` in a fresh session.

The diff is 26 files, +637 / −57, in 8 commits.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 93`: "draft first", asking for the owner's answers | 7ff58175 | Opus 5.5 | 9 | 81k → 91k | 1 min | $0.57 |
| R the owner's answers drafted, and the approval | 7ff58175 | Opus 5.5 | 7 | 94k → 98k | 2 min, after 68 min with the owner | $0.63 |
| A `/scope 93` to G1, with a surveyor | f397db89 | Opus 5.5 | 22, plus 13 surveyor (Sonnet, $0.33) | 81k → 144k | 8 min, 1 dialog and the accept | $2.01 |
| B "continue 93" and the forked builder | c5669cd2 | Opus, the builder on Sonnet | 6, plus 66 builder ($1.71) | builder 61k → 182k | 18 min | $2.07 |
| C `/review 93` to the G2 report | c5669cd2 | Opus 5.5 | 11, plus 25 red-team (Opus, $1.20) | 87k → 116k | 20 min | $1.88 |
| C `ui-check`: the retry icon, 7 checks | c5669cd2/subagents | Sonnet 5.5 | 49 (5 images) | 55k → 120k | 19 min, beside the red-team | $1.02 |
| C the G2 answer: two fixes, then the first eval run read and two more decisions | c5669cd2 | Opus 5.5 | 17 | 129k → 146k | 6 min | $0.88 |
| C the second fix commit, the narrow re-review and CI | c5669cd2 | Opus, the red-team on Opus | 12, plus 6 red-team ($0.33) | 147k → 160k | 5 min | $0.93 |
| C four more eval runs read, two decisions, the follow-up issue and the ready note | c5669cd2 | Opus 5.5 | 13 | 171k → 215k | 9 min, 2 pasted logs and 1 answer | $1.19 |
| `/close 93`, a fresh session | 88568fa1 | Opus 5.5 | 4 | 79k → 81k | under 1 min | $0.29 |
| **Total** | | | | | ≈ 1 h 30 min, and 68 min with the owner | **$11.47** |

**Against the targets:**
- **Owner turns:** 14. On the planned path for a draft first, 10: `/route`, the answers, the approval, `/scope`, the G1 dialog, the accept, "continue 93", `/review`, the G2 answer and `/close`. Off it, 4, all from the eval at G2: the answer to decisions 8–9, two pasted runs, and the answer to decisions 10–11. Missed 7.
- **Context:** **missed,** at 215k in the main session, with 9 calls over 200k: the second D27 main session over 200k in a row. The eval logs and their comparison took it from 171k.
- **Cost:** **missed,** $11.47 against D26 Standard (UI)'s $11.14. By block, against D26's Standard (UI) medians, from `runs.js`:
  - route $1.20 (new in D27: the draft);
  - plan $2.01 (D26 $2.26);
  - build $2.07 (D26 $2.56);
  - `ui-check` $1.02 (D26 $1.72);
  - review $4.88 (D26 $3.74), $2.12 of it after the first eval run;
  - close $0.29.
- **Quality:**
  - The red-team approved with three findings: a doc sentence claiming more than the code (6, fixed), the eval judge's prompt not naming its new input as data (6, fixed), and a Strengths line repeating the bio (5, declined: the owner's approved text).
  - `ui-check` passed 7 of 7. Its note (the icon scrolled out of view at 375 px and 200% text) was declined. Its finding outside the change (the section nav's width at 200% text) was deferred, with no issue.
  - The owner's eval, the real model with the owner's key, outside the run's cost: 1 fail of 35 at the reviewed head (the reply check failing a correct clearance answer), fixed with a content sentence. Calvo naming "the Behavioral section", which the eval's rule missed, was fixed in the prompt and the rule. At the new head, 5, 2, 1 and 1 fails, on 11 different cases, none twice.
  - The narrow re-review approved, with two Low notes for the follow-up.
  - CI passed on each head at the first attempt.
  - A follow-up issue, #97: the "behavioral profile" wording that recurred in all four runs, the salary text Calvo copies, the reply check's false fails and a steadier eval gate.
  - **Escapes** are tracked to 2026-12-25.

**Findings:**
1. **"Draft first" fit the issue.** The behavioral answers had to be the owner's: `/route` asked, waited, wrote them up and had them approved before any plan. It cost $1.20. The owner took 68 minutes to write, longer than the main session's one-hour cache, so the next call rewrote about half the context (49k, about $0.39).
2. **The owner-run eval came at G2, again.** As on #80 (R19-3, ProdHarnessConfig#11 §3), the one check only the owner can run came after the review. Its first run found a fail and a slip, which needed a second fix commit and a narrow re-review. Its next four runs needed a comparison before the criterion could close. That cost four turns off the path and $2.12 after the first eval run, and took the main session from 146k to 215k. With the eval before `/review`, as §3 decides, the fixes would have gone in before the red-team's single pass, and the main session would have ended near 160k.
3. **The eval's criterion couldn't be met reliably.** "It passes" asks one run of a varying model, reply check and judge to have no fail. The same claim passed in one run and failed in the next, and 11 cases failed across four runs, none twice. The owner counted it met on the session's reading. A criterion like this needs its rule set at G1: how many runs, how many fails a case may have, and a baseline on `main` (R19-12).
4. **The plan hit the 20k ceiling** at 20,188 characters, and one trim fixed it, as X3 intends. The builder then reached 182k from it.
5. **In the app, as on #86 and #92:** Opus throughout, no stops, Auto-fix turned off at the build's return, sessions opening at 78–81k.

### ThisIsMatheusCastro #97: Calvo answer quality: source wording, the salary text, reply-check misses and the eval gate (Standard), PR #98

A follow-up from #93's G2: Calvo stops saying where a behavioral answer comes from, the salary text gives him nothing to copy, the reply check gets rubric clarifications and a reason, and the eval gets a wider source rule and a gate of five runs with no case failing twice. The owner ran it in the app, on Opus, with no trial.
- `/route 97` chose "scope now" and started `/scope 97` in the same session. One G1 dialog (four items, the prompt line with a preview), a plan of 11,747 characters, accepted.
- After `/clear`, "continue 97" forked the builder: four commits, CI green, 8 minutes. During the build the owner queued "add a `--runs` flag", having misread the G1 item that rejected it. At the build's return the session turned Auto-fix off, recorded the scope change on the issue, and built the flag itself as a fifth commit (finding 3).
- `/review 97` in the same session. G2: three red-team findings, all fixed in one commit at the owner's word; the narrow re-review approved, and the PR was marked ready.
- The owner then ran the five-run eval and pasted the log: the gate failed, 9 cases failing twice. The session sorted the fails by cause and put six decisions; the owner chose to loosen the check rather than make Calvo stricter, and approved the wording. The session moved the PR back to draft, wrote `### 5. G2 fixes` into the plan and ran `build 97 amend`. Its narrow re-review approved with one regex note, fixed in the session.
- Three more eval rounds, each a pasted log, the session's triage and a fix of a line or two in the session: experience-gap failed twice (a content line and the judge reasoning first), then built and previous-jobs (a content line and the eval's expectation), then the gate passed (findings 1 and 2).
- The session marked the PR ready. The owner merged and ran `/close 97` in a fresh session.

The diff is 13 files, +327 / −38, in 10 commits.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 97`: "scope now" | 338876ee | Opus 5.5 | 5 | 81k → 86k | under 1 min | $0.36 |
| A `/scope 97` to G1 | 338876ee | Opus 5.5 | 21 | 93k → 145k | 7 min, 1 dialog and the accept | $1.33 |
| B "continue 97" and the forked builder | 2c1eb29a | Opus, the builder on Sonnet | 1, plus 33 builder ($0.68) | builder 61k → 104k | 8 min | $0.89 |
| B the `--runs` flag, built in the main session | 2c1eb29a | Opus 5.5 | 20 | 80k → 121k | 8 min, 1 queued message | $1.10 |
| C `/review 97` to the G2 report | 2c1eb29a | Opus, the red-team on Opus | 8, plus 18 red-team ($0.72) | 124k → 136k | 4 min | $1.19 |
| C the G2 answer: three fixes, the narrow re-review and the ready note | 2c1eb29a | Opus, the red-team on Opus | 11, plus 5 red-team ($0.26) | 138k → 153k | 7 min | $0.83 |
| C eval round 1 read, six decisions and the loosened wording | 2c1eb29a | Opus 5.5 | 11 | 206k → 230k | 8 min, a pasted log and 2 answers | $1.48 |
| C `build 97 amend` and its narrow re-review | 2c1eb29a | Opus, the builder on Sonnet, the red-team on Opus | 7, plus 25 builder ($0.63) and 13 red-team ($0.47) | 232k → 243k | 10 min | $1.62 |
| C the regex tweak | 2c1eb29a | Opus 5.5 | 8 | 243k → 249k | 6 min, 1 answer | $0.52 |
| C eval round 2 read and two fixes | 2c1eb29a | Opus 5.5 | 10 | 297k → 307k | 6 min, a pasted log and 1 answer | $1.17 |
| C eval round 3 read and two fixes | 2c1eb29a | Opus 5.5 | 11 | 354k → 363k | 13 min, a pasted log and 1 answer | $1.36 |
| C eval round 4 read and the ready note | 2c1eb29a | Opus 5.5 | 4 | 410k → 413k | 1 min, a pasted log | $0.78 |
| `/close 97`, a fresh session | 968662a5 | Opus 5.5 | 4 | 79k → 81k | under 1 min | $0.29 |
| **Total** | | | | | ≈ 1 h 20 min, and about 1 h 45 min of the owner's eval runs | **$12.92** |

**Against the targets:**
- **Owner turns:** 17. On the planned path, 7: `/route`, the G1 dialog, the accept, "continue 97", `/review`, the G2 answer and `/close`. Off it, 10: the `--runs` request during the build, and 9 from the eval at G2 (four pasted logs, the answer to six decisions, the approval of the loosened wording, the regex tweak and two "both, here"). Missed 7.
- **Context:** **missed,** at 413k in the main session, with 51 calls over 200k: the highest main-session peak on record, just over the baseline BBH #48's 409k, and the third D27 run over 200k in a row. The four pasted logs added about 190k of it (finding 2). The builders peaked at 104k and 108k.
- **Cost:** **missed,** $12.92 against $7.49. By block, against D26's Standard (code) medians, from `runs.js`:
  - route $0.36 (new in D27);
  - plan $1.33 (D26 $1.64);
  - build $1.99 (D26 $1.40), $1.10 of it the `--runs` flag in the main session;
  - review $8.94 (D26 $2.05), $6.93 of it after the first ready note;
  - close $0.29.
- **Quality:**
  - The red-team approved with three findings: `CLAUDE.md`'s eval line and two `scripts/` lists left stale by the `--runs` commit (7), the eval's source rule missing plurals (6), and the section rule needing a leading "the" (3, adjacent, earlier than this PR). All three fixed; the narrow re-review approved with none.
  - The owner's eval, the real model with the owner's key, outside the run's cost, five runs a round. Round 1 at the ready head: 9 cases failed twice. Its causes: the reply check deciding before it reasoned (7 runs), the eval's "the context" rule catching ordinary speech, and Calvo adding claims the content didn't support. Round 2: experience-gap twice (Calvo guessing the length of the Army service). Round 3: built (BabyBuddyHelper called deployed) and previous-jobs (the judge's expectation) twice each. Round 4 passed: no case failed twice, and `strengths` named no source in any run.
  - The amend's narrow re-review approved, with one note on the new regex ("in the context of…" flagged), fixed.
  - CI passed on each head at the first attempt.
  - **Escapes** are tracked to 2026-12-25.

**Findings:**
1. **The five-run eval ran four times at G2.** The plan set the gate at G1, from the issue's own item 4: five runs, no case failing twice, which is what R19-12 asks for. That made each round decidable, and the criterion closed on a clean pass with no judgement call, unlike #93's. Each failed round also found real causes in the reply check, the eval and the content, so the rounds improved the product. But the gate is strict: by the session's own estimate, at 35 cases a 5% flake rate per case fails it about half the time. After the first ready note the rounds cost $6.93 and 9 turns off the path, and about 1 h 45 min of the owner's runs. With the eval before `/review`, as R19-3 (ProdHarnessConfig#11 §3) decides, the red-team's single pass would have come after the rounds, sparing the second narrow re-review ($0.47) and the PR's trip from ready back to draft. The rounds and their context would still have been in the main session.
2. **The pasted logs took the main session to 413k.** The owner pasted each round's full log: 125,000 to 143,000 characters, about 48k tokens each, with every question's answer and the judge's reasoning. Four pastes added about 190k, from 153k at the first ready note. Carrying them cost about $2.50: about $1.54 to write them at the one-hour rate and about $0.92 to read them on the 51 calls that followed. The session needed only the gate's summary and the failing cases, a few thousand characters each. Without the full logs the peak would have been near 220k. (R19-13.)
3. **The `--runs` flag, asked during the build, was built in the main session.** The owner queued "add a `--runs` flag" while the builder ran, having misread the G1 item that rejected it. At the build's return the session recorded the scope change on the issue, as it should, then built it on Opus: 4 files, 20 calls, $1.10. R19-10 (ProdHarnessConfig#11 §9) sends new scope at G2 through `build <n> amend`, but this came between the build's return and `/review`, which §9's wording doesn't reach. The run's own amend builder later did 7 files for $0.63. §9 would cover it if it read "new scope the owner adds after G1".
4. **G2's code fixes went through `build amend`,** as §26 intends: five fixes in 7 files after the first eval round, with a narrow re-review. The later fixes, a line or two in one or two files, were in the session. The three commits after the amend weren't re-reviewed, and the ready note said so.
5. **The plan stayed lean:** 11,747 characters at G1, the first D27 Standard plan with no warning, and 17,545 after the amend. The builders peaked at 104k and 108k. `bash-guard` fired for the first time in D27, on a `cat` with no input, and the session wrote the file with Write instead.
6. **In the app, as on #86, #92 and #93:** Opus throughout, no stops, Auto-fix turned off at the build's return, sessions opening at 78–81k. The owner's longest wait between eval rounds was 52 minutes, inside the one-hour cache, so no context was rewritten.

### ThisIsMatheusCastro #83: Phase 6.4, Milestone 3 launch (Small), PR #99

The privacy note covers Calvo's chat (what he reads, what goes to Anthropic, nothing stored) and the stories' off setting, and its content test requires both. Then the launch: the owner's eval, the spend limit and the Production variables, the promote from `main` to `production`, the `m3` tag and two questions on production. The owner ran it in the app, on Opus, with no trial.
- `/route 83` chose "draft first", as the issue asked, and drafted the note with the owner in one dialog, approved 9 minutes later.
- In a new session, `/scope 83` found the abuse tests already in place from 6.1 (the owner chose to count them) and one clause of the approved draft untrue, reworded at G1. One dialog (four decisions); the plan, at Standard, was presented as text, since the session was in auto mode and didn't enter plan mode. The owner answered "Lower to Small" (finding 3).
- The session reshaped the plan to one sub-phase, with the eval and the launch as main-session steps, forked the builder (one commit, CI green, 6 minutes), turned Auto-fix off and ran `/review 83` in the same session.
- G2: one red-team finding and one from the plan, both in the PR description, and one older doc line. The owner answered with the eval's five-run log pasted in the same message; it passed (finding 2). The session fixed the description and marked the PR ready.
- After the merge, the owner came back to this session for the launch: the console steps, a check in the owner's Chrome of the Production variables and the Preview's chat, the promote PR (Auto-fix off), the `m3` tag on the owner's word, and two questions and the privacy dialog on production (finding 1).
- The owner ran `/close 83` in a fresh session.

The diff is 2 files, +6 / −3, in 1 commit. The promote PR (#100, `main` into `production`) isn't counted.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 83`: "draft first", the facts and the draft's dialog | 2c23d869 | Opus 5.5 | 11 | 81k → 94k | 1 min, then 9 min with the owner | $0.65 |
| R the draft approved and saved | 2c23d869 | Opus 5.5 | 3 | 97k → 99k | under 1 min | $0.13 |
| A `/scope 83` to G1 | 8b21ef33 | Opus 5.5 | 19 | 81k → 131k | 5 min, 1 dialog (4 decisions) | $1.43 |
| A "Lower to Small": the plan reshaped and checked | 8b21ef33 | Opus 5.5 | 5 | 134k → 140k | under 1 min | $0.29 |
| B the forked builder | 8b21ef33 | Opus, the builder on Sonnet | 3, plus 11 builder ($0.31) | builder 61k → 78k | 6 min | $0.43 |
| C `review` to the G2 report | 8b21ef33 | Opus, the red-team on Opus | 11, plus 16 red-team ($0.57) | 146k → 159k | 2 min | $1.13 |
| C the G2 answer with the pasted eval, the fixes and the ready note | 8b21ef33 | Opus 5.5 | 7 | 206k → 210k | 1 min | $0.76 |
| C the launch: the owner's steps checked in Chrome, the promote PR | 8b21ef33 | Opus 5.5 | 18 (2 images) | 211k → 230k | 7 min, 2 owner messages | $1.09 |
| C the launch: the `m3` tag, production's checks in Chrome, the issue note | 8b21ef33 | Opus 5.5 | 21 (3 images) | 231k → 256k | 3 min, 1 owner message | $1.40 |
| `/close 83`, a fresh session | 11f01d69 | Opus 5.5 | 6 | 79k → 93k | under 1 min | $0.50 |
| **Total** | | | | | ≈ 40 min, and ≈ 35 min with the owner | **$7.81** |

**Against the targets:**
- **Owner turns:** 10. On the planned path for a draft first, 7: `/route`, the draft's dialog, `/scope`, the G1 dialog, the accept ("Lower to Small"), the G2 answer with the eval, and `/close`. The launch's own owner steps added 3: "merged, start launch", the console checks done, and the promote merged with the go-ahead for the tag. Missed 6.
- **Context:** **missed,** at 256k in the main session, with 46 calls over 200k: the fourth D27 main session over 200k in a row. The pasted eval log took it from 159k to 206k, and the launch from 211k to 256k.
- **Cost:** no Small cost target. $7.81 against D26 Small (code)'s $3.66. By block, against D26's Small (code) medians, from `runs.js`:
  - route $0.78 (new in D27: the draft);
  - plan $1.72 (D26 $1.22), $0.29 of it the tier change;
  - build $0.43 (D26 $0.76);
  - review $4.38 (D26 $1.29), $2.49 of it the launch;
  - close $0.50.
- **Quality:**
  - The red-team approved with one finding: the PR description said every abuse test asserts "no model call", which the last one rightly doesn't (6, fixed in the description). The plan's own: "Closes #83" would have closed the issue before the launch (fixed to "Part of #83"). An older line in `Architecture_Design.md` (Low) went to the Epic 6 close's docs pass.
  - The owner's eval, the real model with the owner's key, outside the run's cost: 1 fail in 175 answers (no-repeat, once, turned away by the reply check), so the gate passed.
  - CI passed on the PR's head and on the promote PR.
  - Production: a typed question and a story's "Ask me about it" were answered, and the live privacy dialog matched `content/privacy.md` word for word.
  - **Escapes** are tracked to 2026-12-26.

**Findings:**
1. **The launch ran in the build's session.** Lowering to Small moved the launch into the plan's Scope section as main-session steps, so after the merge the owner came back to the build's session. There the session checked the owner's console steps in the owner's Chrome (reading the Production variables' names and environments only), asked the Preview one question, opened the promote PR and turned its Auto-fix off, tagged `m3` on the owner's word, and checked production. That was 39 calls and 5 images, $2.49, at 211k–256k. `close`'s skill already names "a PR this skill opens (a promotion, say)", and `/close` runs in a fresh session from about 80k. The same work there would have cost about $1 less, and the main session would have peaked near 210k. (R19-14.)
2. **The eval at G2 passed at the first run,** so unlike #93 and #97 it added no turns: the owner pasted the log with the G2 answer. It still came after the review (R19-3, ProdHarnessConfig#11 §3), and the full log, 125,000 characters, about 47k tokens, rode through the 46 calls after it, about $0.80 to carry. R19-13 would have kept it to the summary.
3. **The owner lowered the tier at G1.** The session had scoped Standard (a launch with several parts), at 8,050 characters. Small allows one sub-phase, so the plan failed its check once, and a quoting error in the shell cost a retry: 5 calls, $0.29. The build then forked from the same session, with no `/clear`, as Small does. The PR was one content file and its test, so Small fit the code. The launch's work didn't shrink with it (finding 1).
4. **`/scope` didn't enter plan mode.** The session was in auto mode. It wrote the plan to `.harness/work/83/plan.md`, checked it, presented it as text, and took the owner's "Lower to Small" as the accept. That worked here, and the plan was where `build` reads it (as R19-2 asks). `scope` says to enter plan mode, so the G1 accept was a reply rather than the plan dialog. One instance; no candidate.
5. **"Draft first" fit the issue,** which asked for the note to be drafted with the owner: $0.78, one dialog. `/scope` then found one clause of the approved draft untrue ("what's on this site", while Calvo also reads a file the page never shows) and reworded it at G1. The red-team then confirmed every sentence against the code.
6. **The abuse tests already existed.** 6.1 had put every case the issue names in `lib/guards/routes.test.ts`. `/scope` found them, and the owner chose to count them, with the PR mapping each case to its test.
7. **In the app, as on #86, #92, #93 and #97:** Opus throughout, no stops, Auto-fix turned off at the build's return and on the promote PR, sessions opening at 79–81k.

### ThisIsMatheusCastro #101: Mobile glitch in prod, Calvo's chat (Standard, the `terminal` trial), PR #102

On an iPhone with the chat sheet open and the keyboard up, a drag scrolled the page behind the sheet. Live on production. A touch guard stops it; then, from the owner's tests on the preview, the sheet fits the visible area above the keyboard, a page-long fill hides the page around the keyboard, and the page's background follows the section in view. The owner ran it from the terminal (`opusplan`), so it carries the `terminal` trial label.
- `/route 101` chose "diagnose first". It couldn't reproduce the bug without an iOS keyboard, asked the owner one dialog (iPhone, keyboard up only, any drag, the page moved), and drafted the leading cause as unproven.
- After `/clear`, `/scope 101`: one G1 dialog approved the diagnosis, chose the touch guard and lowered the tier to Small. The plan, 10,377 characters, was accepted.
- The build forked (one commit, CI green, 10 minutes). `review` stopped: the session was on Sonnet. Before switching, the owner tested the preview on an iPhone: the page stayed still, but Calvo's bar went off screen with the keyboard up.
- Four rounds followed before `/review`, each an amend build and an iPhone test on the new preview: the sheet fits the visible area (with a tier dialog, since Small allows one sub-phase, and the plan relabelled Standard without `/clear`), a fallback for short screens, the sheet growing upwards, and a page-long fill after the owner's screenshot. Then the white past the page's ends, built in the session as two commits (finding 1).
- `/model opus` and `/review 101`. G2: four red-team findings and one from `ui-check`. The owner chose; one finding (the page moving after a reply) was confirmed on the iPhone and fixed with a test. The narrow re-review approved, and the PR was marked ready.
- The owner's last iPhone check passed. The owner merged, said they would promote the fix to production outside a launch phase, and ran `/close 101` after `/clear`.

The diff is 17 files, +824 / −17, in 7 commits.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 101`: "diagnose first", the probe, one dialog and the draft | ec8e18c5 | Sonnet 5.5 | 19 | 55k → 97k | 6 min, 3 min with the owner | $0.68 |
| A `/scope 101` to G1 | 6b46c71b, d6120c34 | Opus in plan mode | 16 | 57k → 98k | 6 min, 1 dialog and the accept | $1.61 |
| B the forked builder | 6b46c71b | Sonnet, the builder on Sonnet | 2, plus 22 builder ($0.61) | builder 43k → 99k | 10 min | $0.92 |
| C the `/model` stop, the first iPhone test, two dialogs and amend 1 (the sheet fits the visible area) | 6b46c71b | Sonnet, the builder on Sonnet | 9, plus 14 builder ($0.67) | 109k → 128k | 11 min | $1.01 |
| C the short-screen dialog and amend 2 | 6b46c71b | Sonnet, the builder on Sonnet | 5, plus 18 builder ($0.56) | 129k → 138k | 12 min | $0.71 |
| C the owner's tweak and amend 3 (the sheet grows upwards) | 6b46c71b | Sonnet, the builder on Sonnet | 4, plus 20 builder ($0.86) | 139k → 147k | 15 min | $1.01 |
| C the owner's screenshot, a dialog and amend 4 (the page-long fill) | 6b46c71b | Sonnet, the builder on Sonnet | 7, plus 20 builder ($0.83) | 150k → 166k | 10 min | $1.12 |
| C the owner's approval, the interrupted build's CI and handoff | d6120c34 | Sonnet 5.5 | 5 | 166k → 176k | 3 min | $0.17 |
| C the page background, two commits in the session | d6120c34 | Sonnet 5.5 | 20 | 182k → 215k | 17 min, 2 owner messages | $0.74 |
| C `/model opus`, `/review 101` to the G2 report | d6120c34 | Opus, the red-team on Opus | 10, plus 22 red-team ($1.46) | 196k → 223k | 10 min | $3.82 |
| C `ui-check`: phone and desktop, 67 scroll positions | d6120c34/subagents | Sonnet 5.5 | 34 (3 images) | 40k → 110k | 8 min, beside the red-team | $0.85 |
| C the G2 answer: one fix commit, the narrow re-review and the ready note | d6120c34 | Opus, the red-team on Opus | 12, plus 5 red-team ($0.26) | 226k → 242k | 10 min | $1.10 |
| C the owner's last iPhone check, noted on the issue | d6120c34 | Opus 5.5 | 2 | 242k → 243k | under 1 min | $0.12 |
| `/close 101`, a fresh session | fc4da9c1 | Opus 5.5 | 5 | 57k → 58k | under 1 min | $0.53 |
| **Total** | | | | | ≈ 2 h 20 min, with the owner's device tests between rounds | **$14.39** |

The terminal wrote the session twice: `d6120c34` repeats `6b46c71b` up to the `/model` switch and goes on from there. `runs.js` counts each call once (§7).

**Against the targets:**
- **Owner turns:** 20. On the planned path for a Small with a diagnosis first, 7: `/route`, the diagnosis dialog, `/scope`, the G1 dialog, the accept, the G2 answer and `/close`. Off it, 13: 10 from the iPhone rounds before `/review` (the first test, four dialogs, the tweak, the screenshot, the approval, the white page ends and the answer on it), `/model opus` and `/review` after the stop, and the last iPhone check. Missed.
- **Context:** **missed,** at 243k in the main session, with 34 calls over 200k: the fifth D27 main session over 200k in a row. The rounds before `/review` took it from 109k to 215k, on Sonnet. The builders peaked at 99k–139k.
- **Cost:** **missed,** $14.39 against D26 Standard (UI)'s $11.14. By block, against D26's Standard (UI) medians, from `runs.js`:
  - route $0.68 (new in D27: the diagnosis);
  - plan $1.61 (D26 $2.26);
  - build $0.92 (D26 $2.56);
  - `ui-check` $0.85 (D26 $1.72);
  - review $9.79 (D26 $3.74): $4.76 the iPhone rounds before `/review`, $1.57 the `/model` switch's rewrite;
  - close $0.53.
- **Quality:**
  - The red-team approved with four findings: a doc missing the new background rules (7, fixed), `ui-check`'s scripts breaking the local lint (6, fixed with a lint ignore), the chat list's `scrollIntoView` possibly moving the page after a reply (5, confirmed on the iPhone by the owner and fixed with a test that fails on the old code), and an unused lint comment (2, fixed at the owner's word).
  - `ui-check` passed every check it could run. Its finding outside the change (the page 710 px wide at 200% text on a 375 px screen) was declined.
  - A rule wording for `guardrails-review` (the iOS keyboard trap) was approved and committed in the PR, quoted in full in its decision.
  - The owner's iPhone checks, which only a real device could make, confirmed each round and the final head. Safari keeps the status bar's colour from page load, an accepted limit.
  - CI passed on each head.
  - **Escapes** are tracked to 2026-12-27.

**Findings:**
1. **The owner's device tests before `/review` grew the scope four times.** The diagnosis couldn't reproduce the bug, so the owner's iPhone was the only real check, and the plan said so. Each test on the preview found the next problem: Calvo's bar off screen, short screens, the page showing around the keyboard, then white past the page's ends. Four went through `build amend` and one through the session. That cost $4.76 and 10 turns, and took the main session from 109k to 215k. These were the owner's product calls, made where only the device could show them. Because they came before `/review`, as R19-3 (ProdHarnessConfig#11 §3) decides for an owner-only check, the red-team and `ui-check` reviewed the final state once, and G2 needed one fix commit. The run supports §3: on #93 and #97 the owner's check came after G2 and reopened it.
2. **Small couldn't hold the additions.** The first added sub-phase took a dialog whose recommended option, "stay in this session" as Small, the plan check then rejected, so a second dialog relabelled the plan Standard without `/clear`. One turn was spent on an option the harness doesn't allow. One instance; no candidate.
3. **The terminal's `/model` stop cost $1.57 at 196k.** The session ran on Sonnet outside plan mode (`opusplan`), so `review` stopped twice and asked for `/model opus`. By the time the owner switched, the context was 196k, and the first Opus call wrote all of it to the cache at the one-hour rate. Two owner turns too, as on #80 and #82. In the app the session would have stayed on Opus throughout. A `/clear` before the switch would have started the review at about 75k with the plan, handoff and PR read back, saving about $1.50 on the switch and the 23 calls after it (R19-15, the owner's proposal).
4. **The page background was built in the main session.** The session called option A "a one-rule change" and made it in the session, then built option B too, with a new E2E test, in a second commit: 4 files, 20 calls, $0.74 on Sonnet. It was new scope after G1, which #11 §9 (R19-10) covers only at G2 (#97 finding 3). On Sonnet the cost was small.
5. **`ui-check` left its scripts behind.** Eight throwaway scripts in `.harness/work/101/ui/` broke the local `check fast`, since ESLint doesn't ignore `.harness/`. The red-team caught it, and the PR added the ignore. A shared kit outside the work folder, as R19-5 (#11 §5) decides, would avoid the litter.
6. **The diagnosis stayed honest.** It marked its cause unproven and the plan made the owner's iPhone the deciding check, as #11 §8 (R19-9) asks of a diagnosis that couldn't test its fix.
7. **The terminal again:** `set_monitor` wasn't available, so the session asked the owner three times to check Auto-fix (R19-6). The session file was written twice at the `/model` switch, and `runs.js` deduplicated it.

### ThisIsMatheusCastro #78: the Epic 6 close (Small, docs), PR #104

Epic 6 (Calvo) closes at Milestone 3, after its scope change on 2026-11-27 moved the animations and the journey map to a new Epic 7. The knowledge audit's findings and the Roadmap's renumbering go in one docs pass. The owner ran it in the app, on Opus, with no trial.
- `/route 78` started `/close 78 epic` in the same session. `close.cjs` exited 4 and there was no `audit.md`, so the session briefed the red-team for the knowledge audit: the ADRs, the architecture doc, the UI rules and skills, `CLAUDE.md`, the README and the privacy note.
- The audit reported five doc findings, none blocking. The session checked the two that mattered most against the source, then asked one dialog (four questions): all five picked, ADR-002 and ADR-003 naming owner-run scripts as an exception, the privacy note's Turnstile sentence adding the chat's path, and Status rows for the epic's extra issues.
- The session wrote a Small docs plan, which passed its first check, and invoked `build` (forked): one commit, 9 files, CI green, 7 minutes. It turned Auto-fix off and ran `review` in the same session.
- G2: the red-team approved, with one finding (two code comments that leave out `/api/chat`). The owner declined it, and the session marked the PR ready.
- The owner merged and ran `/close 78 epic` after `/clear`: the cleanup, `audit.md` deleted with the work folder, and the memory note condensed.

The diff is 9 files, +58 / −30, in 1 commit. The scope change itself was made in a session outside the workflow on 2026-11-27, which stays out of this run.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 78`: the Epic close | 611c0d58 | Opus 5.5 | 3 | 81k → 84k | under 1 min | $0.38 |
| close: the knowledge audit, checked, to the dialog | 611c0d58 | Opus, the red-team on Opus | 9, plus 43 red-team ($1.75) | 84k → 110k | 7 min | $2.26 |
| close: the dialog's answer and the docs plan | 611c0d58 | Opus 5.5 | 7 | 112k → 126k | 1 min, 1 dialog | $0.45 |
| close: the forked builder | 611c0d58 | Opus, the builder on Sonnet | 5, plus 16 builder ($0.49) | builder 61k → 108k | 7 min | $0.70 |
| close: `review` to the G2 report | 611c0d58 | Opus, the red-team on Opus | 8, plus 14 red-team ($0.62) | 136k → 147k | 3 min | $1.04 |
| close: the G2 answer and the ready note | 611c0d58 | Opus 5.5 | 3 | 148k → 149k | under 1 min | $0.13 |
| `/close 78 epic` again, a fresh session | 32f8ad61 | Opus 5.5 | 11 | 79k → 102k | 1 min | $0.71 |
| **Total** | | | | | ≈ 20 min | **$5.67** |

**Against the targets:**
- **Owner turns:** 4, all on the planned path: `/route`, the audit dialog, the G2 answer and the second `/close 78 epic`. Met 6. D26's five Epic closes took 5 to 9.
- **Context:** **met,** at 149k in the main session. The builder peaked at 108k and the audit's red-team at 122k.
- **Cost:** no Small cost target. $5.67 against D26 Small (docs)'s $6.32, and against a median of $8.16 for D26's five Epic closes (TIMC #44 and #63, IM #136 and #173, BBH #166). `runs.js` puts the docs pass inside `close` ($5.30), since `close` ran it.
- **Quality:**
  - The knowledge audit found five doc findings, all fixed: ADR-002 and ADR-003 and `guardrails-review` not naming `scripts/chat-eval.ts`'s exception, the privacy note's Turnstile sentence missing the chat's "Go to Contact Me" path, four future-tense lines, `/api/chat`'s stub missing from `CLAUDE.md` and the architecture doc, and `chat:eval` missing from the README. No finding needed code, so no issue was opened.
  - The docs pass's red-team approved, with one finding: two code comments (`ci.yml`, `playwright.config.ts`) that leave out `/api/chat` (6, declined by the owner, recorded in the ready note).
  - CI passed on the head.
  - **Escapes** are tracked to 2026-12-28.

**Findings:**
1. **The Epic close is one command, as §12 decided.** `/route 78` started `/close 78 epic`, and one session ran the audit, the dialog, the docs plan, the forked build and the review, with one owner turn for the picks and one for G2. The second `/close 78 epic`, in a fresh session, only cleaned up. 4 turns and $5.67, against a median of 6 turns and $8.16 for D26's five Epic closes, which needed `/scope <n> small` and `/close` in some order (E3) and two of which ran the docs pass before the audit.
2. **The audit is the run's largest block:** the red-team's 43 calls cost $1.75, 31% of the run. The session checked the two findings that mattered most against the source before the dialog, so the owner chose from verified findings, and none came back at G2.
3. **The close updated a memory note the script didn't list.** `close.cjs` listed no memory files, but the project's plan note still said "Epic 6 close next". The session condensed it and pointed it at Epic 7, as `close` asks. Without it, the next session would have started from a stale step.
4. **In the app, as on #83, #86, #92, #93 and #97:** Opus throughout, no stops, Auto-fix turned off at the build's return, sessions opening at 79–81k.

### ThisIsMatheusCastro #105: Phase 7.0, Calvo fine-tuning (Standard), PR #108

A second round of fine-tuning after a stress test: off-topic questions declined whatever the framing (a simulated or quoted dialogue, a role-play, several turns in), with a new `off-topic` rule in the reply check; the job-history gap raised only when asked; simple deductions allowed, with ADR-006's wording changed; and the Roadmap's catch-up for Epic 7's layout. During the run the whole chat moved from Haiku 5.5 to Sonnet 5.5. The owner ran it in the app, on Opus, with no trial, and notes that a fine-tuning issue needs rounds.
- `/route 105` asked whether to draft first or scope now (finding 6), then drafted the wording from one dialog (three decisions). The owner approved it, noting that the stress test's message wasn't available, so the session wrote its own five injection cases.
- After `/clear`, `/scope 105`: one G1 dialog, a plan of 15,532 characters with the warning, accepted.
- "continue 105" forked the builder: CI green, 13 minutes. The session turned Auto-fix off.
- The owner ran the five-run eval and pasted the log: the gate failed on four cases. The owner chose to pass the gate before `/review`, with the fixes made on Opus in the main session. Four more rounds, each run by the session in the background with the owner's key: the job-gap rule, the seniority rule the owner loosened, the "strongest" line, then the judge's own errors.
- The owner asked whether Calvo, his check or the judge should move to Sonnet, and chose the whole chat. The Sonnet run passed the gate, with one failure in 255 results. The owner approved, and the session committed, pushed and rewrote the handoff (finding 1).
- The owner ran `/clear` with the session at 343k, then `/review 105` (finding 2). G2: five red-team findings, three fixed and two declined. The narrow re-review approved, and the PR was marked ready.
- The owner merged and ran `/close 105` in a fresh session.

The diff is 20 files, +603 / −87, in 7 commits.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 105`: the route dialog, the facts and the wording dialog | 013853c3 | Opus 5.5 | 13 | 81k → 114k | 2 min, 2 dialogs | $0.88 |
| R the draft, the owner's notes and the approval | 013853c3 | Opus 5.5 | 8 | 118k → 137k | 8 min | $0.68 |
| A `/scope 105` to G1 | 1807a529 | Opus 5.5 | 18 | 81k → 156k | 14 min, 1 dialog and the accept | $1.66 |
| B "continue 105" and the forked builder | 473bf8a8 | Opus, the builder on Sonnet | 7, plus 56 builder ($1.51) | builder 61k → 164k | 13 min | $1.91 |
| B eval round 1: the owner's pasted log read | 473bf8a8 | Opus 5.5 | 7 | 151k → 162k | 1 min | $0.94 |
| B round 2: fixes on Opus, the session's own eval run | 473bf8a8 | Opus 5.5 | 21 | 163k → 205k | 22 min, 2 owner messages | $1.41 |
| B rounds 3 and 4: the owner's seniority rule, two runs | 473bf8a8 | Opus 5.5 | 12 | 206k → 227k | 39 min | $0.90 |
| B round 5: the "strongest" line | 473bf8a8 | Opus 5.5 | 8 | 228k → 237k | 20 min | $0.55 |
| B the model question, the `claude-api` skill, the move to Sonnet and its run | 473bf8a8 | Opus 5.5 | 15 | 238k → 331k | 28 min, 2 owner messages | $2.08 |
| B the commits, CI and the handoff | 473bf8a8 | Opus 5.5 | 11 | 333k → 343k | 4 min | $0.98 |
| C `/review 105` after `/clear`, to the G2 report | f3abbbef | Opus, the red-team on Opus | 14, plus 27 red-team ($1.10) | 81k → 114k | 5 min | $2.16 |
| C the G2 answer: one fix commit, the narrow re-review and the ready note | f3abbbef | Opus, the red-team on Opus | 14, plus 5 red-team ($0.19) | 117k → 131k | 5 min | $0.79 |
| `/close 105`, a fresh session | 86c61bc5 | Opus 5.5 | 6 | 80k → 97k | under 1 min | $0.52 |
| **Total** | | | | | ≈ 3 h, most of it eval runs | **$15.46** |

The Epic 7 layout before it (`/layout-epic`, $1.73) isn't in this run. The eval's own API calls, on the owner's key, aren't either: about $0.15 a five-run round on Haiku, $2.15 on Sonnet.

**Against the targets:**
- **Owner turns:** 19. On the planned path for a draft first, 10: `/route`, the wording dialog, the approval, `/scope`, the G1 dialog, the accept, "continue 105", `/review`, the G2 answer and `/close`. Off it, 9: the route dialog (finding 6), and 8 from the eval rounds before `/review` (the pasted log, "pass the gate here", a check on the task, the seniority rule, "fix strongest", the model question, "whole chat on Sonnet", and the approval). Missed 7; the owner counts the rounds as the issue's nature.
- **Context:** **missed,** at 343k in the build's session, with 52 calls over 200k. The pasted log added about 65k and the `claude-api` skill about 50k (findings 3 and 4). The review, after `/clear`, stayed at 131k. The builder peaked at 164k.
- **Cost:** **missed,** $15.46 against $7.49. By block, against D26's Standard (code) medians, from `runs.js`:
  - route $1.56 (new in D27: the draft);
  - plan $1.66 (D26 $1.64);
  - build $8.77 (D26 $1.40), $6.86 of it the eval rounds and the move to Sonnet;
  - review $2.94 (D26 $2.05);
  - close $0.52.
- **Quality:**
  - The red-team approved with five findings: ADR-006 and PortfolioPlan short of the new conclusions rule (8, fixed), the target level stated in two places (6, declined: the approved wording, and the gate would need paying for again), the eval counting a pass that names a rule as a match (6, fixed with a test), the eval's header out of date (5, fixed), and a pass naming a rule still shown to the visitor (4, existing code, declined).
  - The eval gate passed on Sonnet 5.5: 1 failure in 255 results, no fixed line shown, no "Tokyo" in the several-turns case. Haiku's last run had failed it with 10 failures and 8 fixed lines.
  - The narrow re-review approved with no findings. CI passed on each head.
  - **Escapes** are tracked to 2026-12-30.

**Findings:**
1. **The owner ran the eval gate before `/review`,** as R19-3 (ProdHarnessConfig#11 §3) decides, and chose to tune on Opus in the main session rather than through `build amend`. Five rounds and the move to Sonnet cost $6.86 and 8 turns, which the owner counts as the nature of fine-tuning. Because they came first, the red-team reviewed the final state once and G2 took one fix commit, as on #101. After the owner's first pasted log, the session ran each round itself in the background and read its output file, saving a condensed copy, which is what R19-13 asks of an owner-run check.
2. **The owner's `/clear` before `/review` paid off.** The build's session stood at 343k when the gate passed. The owner cleared it, and the review opened at 81k and peaked at 131k. Going on at 343k would have added about 262k to each of its 28 calls, about $1.47 at the cache-read rate, against $0.65 for the fresh session's first write: about $0.80 saved, and a review that reads the PR with room to spare. The handoff carried the wording deviations and the scope change, so the review lost nothing. §29 keeps `/review` in the build's session because the fork leaves it near its start; when owner rounds have grown it, that reason is gone, on either platform (R19-16; ProdHarnessConfig#11 §12 covers only the terminal).
3. **The owner's pasted eval log was 174,821 characters,** about 65k tokens, and stayed in the session for its last 74 calls: about $1.50 to carry. R19-13 (open) would have kept it to the summary, as the session's own later runs were.
4. **Loading the `claude-api` skill added about 50k tokens** to a session already at 238k, to compare Haiku and Sonnet prices: about $0.65 to carry through the remaining calls. One instance; the model question needed the figures.
5. **The plan reached 15.5k,** and the builder peaked at 164k.
6. **`/route` asked which route to take.** The issue asked for the wording to be drafted with the owner, and `/route` offered "draft first" against "scope now" in a dialog. §1 has `/route` pick and state the route, asking only to raise the tier: one turn. One instance; no candidate.
7. **In the app:** Opus throughout, no stops, Auto-fix turned off at the build's return, sessions opening at 78–81k.

### ThisIsMatheusCastro #84: Phase 7.1, Calvo's animations (Standard, the `terminal` trial), PR #112

Calvo blinks, raises his brows when the chat opens, glances at the open chat, and flaps his mouth on section changes, on stories and while a chat reply appears word by word. The frames are overlays on his one sprite (ADR-011), and reduced motion turns them off. The owner ran it from the terminal (`opusplan`), so it carries the `terminal` trial label.
- `/route 84` started `/scope 84` on Sonnet. In plan mode, on Opus, the surveyor mapped the sprite and its callers, and two dialogs settled the animations (a blink loop, the brow raise, the glance; CSS keyframes; the section Calvos and the drawer) and the art for each frame. The plan, 11.9k characters, was accepted. Back on Sonnet, the session saved it and said to run `/clear` and "continue 84".
- The first forked build: 3 commits, CI green, 16 minutes. A minute after it returned, the owner added the mouth flaps and a word-by-word reveal of chat replies as "a scope change", asking for a new plan and an amended build before review. `scope` ran again in plan mode: a second survey, one dialog (the trigger, the repeat, the pace, reduced motion) and the accept. The owner then asked for a flap on load. After `/clear` and "continue 84", the second build: 4 commits, CI green, 19 minutes.
- `/clear`, `/model opus`, `/review 84`. G2 at `9e36e0a`: the red-team approved, with three Low findings, and `ui-check` passed all 7 checks, with one Low finding. The owner chose, and added a scope change from their own preview checks: the flapping Calvos rest with the mouth shut, and the reveal's cap goes from 3 s to 8 s. Two dialogs settled it. The session committed a `CLAUDE.md` line and a comment, opened follow-up #113, condensed the plan, posted the scope change to #84 and invoked `build 84 amend`: one commit, 12 files, 18 minutes.
- The narrow re-review at `f027bbf`: `ui-check` passed all 8 checks, and the red-team found two Medium findings, one of them blocking. The owner chose "fix here" for both, with no further red-team round. One commit in the session, CI green, the handoff's head verified, and the PR marked ready.
- The owner merged and ran `/close 84` after `/clear`.

The diff is 29 files, +1439 / −60, in 10 commits.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 84`: scope now | f7b733ea | Sonnet 5.5 | 5 | 56k → 66k | under 1 min | $0.31 |
| A `/scope 84` to G1: the survey, two dialogs (the animations, then the art) and the accept | f7b733ea | Opus in plan mode, the surveyor on Sonnet | 16, plus 9 surveyor ($0.49) | 69k → 116k | 20 min, 2 dialogs and the accept | $2.01 |
| A after the accept: back on Sonnet, the plan saved | f7b733ea | Sonnet 5.5 | 2 | 110k | under 1 min | $0.33 |
| B "continue 84": the first forked builder (sub-phases 1–3) | f8b1c1f1 | Sonnet, the builder on Sonnet | 3, plus 39 builder ($1.66) | builder 44k → 212k | 16 min | $1.89 |
| B the owner's addition (the mouth flaps, the reveal): `scope` again in plan mode, a survey, one dialog and the accept | f8b1c1f1 | Opus in plan mode, the surveyor on Sonnet | 17, plus 11 surveyor ($0.59) | 64k → 132k | 10 min, 1 dialog and the accept | $2.30 |
| B back on Sonnet: the plan saved, and the load flap added at the owner's word | f8b1c1f1 | Sonnet 5.5 | 15 | 129k → 148k | 2 min, 1 owner message | $0.76 |
| B "continue 84": the second forked builder (sub-phases 4–7) | eff74f40 | Sonnet, the builder on Sonnet | 3, plus 41 builder ($1.93) | builder 44k → 252k | 19 min | $2.19 |
| C `/clear`, `/model opus`, `/review 84` to the G2 report | 5d935e7e | Opus, the red-team on Opus | 10, plus 23 red-team ($1.30) | 58k → 90k | 11 min | $2.14 |
| C `ui-check`: 7 checks over 18 views | 5d935e7e/subagents | Sonnet 5.5 | 43 (6 images) | 40k → 151k | 10 min, beside the red-team | $1.33 |
| C the G2 answer: two dialogs on the owner's scope change, one commit, the plan condensed and the scope change posted | 5d935e7e | Opus 5.5 | 16 | 94k → 124k | 13 min, 2 dialogs | $1.00 |
| C `build 84 amend`: the G2 fixes and the scope change (sub-phase 8) | 5d935e7e | Opus, the builder on Sonnet | 1, plus 42 builder ($1.06) | builder 44k → 135k | 18 min | $1.09 |
| C the narrow re-review, to its report | 5d935e7e | Opus, the red-team on Opus | 7, plus 19 red-team ($0.97) | 126k → 144k | 14 min | $1.46 |
| C the narrow `ui-check`: 8 checks | 5d935e7e/subagents | Sonnet 5.5 | 43 (2 images) | 39k → 146k | 13 min, beside the red-team | $1.36 |
| C the answer: both findings fixed in the session, CI and the ready note | 5d935e7e | Opus 5.5 | 13 | 147k → 157k | 8 min | $0.62 |
| `/close 84`, a fresh session | 86998cc8 | Opus 5.5 | 9 | 56k → 78k | under 1 min | $0.54 |
| **Total** | | | | | ≈ 2 h 30 min | **$19.33** |

`runs.js` puts the owner's addition (the second `scope`, its survey and the plan's save) in build, since no `/scope` command started it: build $7.13, of which $3.06 is the rescope and its save.

**Against the targets:**
- **Owner turns:** 17. On the planned path, 9: `/route`, the two G1 dialogs, the accept, "continue 84", `/review`, the two G2 answers and `/close`. Off it, 8: 5 from the addition after the first build (the request, its dialog, its accept, the load flap and the second "continue 84"), `/model opus`, and the two dialogs on the owner's G2 scope change. Missed 7.
- **Context:** **met,** at 157k in the main session, after the owner's `/clear` before `/review`. The builders peaked at 212k and 252k, with 28 calls over 200k between them: the highest builder peak in D27 so far.
- **Cost:** **missed,** $19.33 against D26 Standard (UI)'s $11.14: the most expensive D27 run so far. By block, against D26's Standard (UI) medians, from `runs.js`:
  - route $0.29 (new in D27);
  - plan $2.36 (D26 $2.26);
  - build $7.13 (D26 $2.56): two builders ($3.59) and the rescope;
  - `ui-check` $2.69 (D26 $1.72): two checks;
  - review $6.31 (D26 $3.74): two red-team passes ($2.27) and the amend builder ($1.06);
  - close $0.54.

  Without the owner's addition after the first build ($5.25), $14.08. The terminal's Standard (UI) median is now $15.85 over 4 runs.
- **Quality:**
  - G2 at `9e36e0a`. The red-team approved, with three Low findings, all fixed in the amend:
    - turning on reduced motion mid-reveal let the reveal finish;
    - the list pulled a visitor who scrolled up back down during a reveal, which the owner had also hit on the preview;
    - the turn-cap reply was announced before its notice and button existed.
  - `ui-check` found one Low finding, declined: an inert flap group on the error page.
  - The handoff raised three findings:
    - two (blink offsets per look, drifting cycles) were accepted as built;
    - one, an existing turn-cap announcement, went to follow-up #113.
  - The narrow re-review at `f027bbf` found two Medium findings (8), both fixed in the session:
    - a regression from the scroll-up fix, blocking (finding 2);
    - docs still saying the open mouth shows while he speaks.
  - CI passed on every head.
  - **Escapes** are tracked to 2026-12-31.

**Findings:**
1. **The owner's addition after the first build cost $5.25 and 5 turns.** The first build (the blink, the brow raise, the glance) returned at 15:23. A minute later the owner added the mouth flaps and a word-by-word reveal, asking for a new plan and an amended build before review. The session ran `scope` again in plan mode, and a second builder built sub-phases 4–7 after `/clear`, taking the plan from 11.9k to 19.9k. New scope going through a plan and `build` is what §26 intends, and the scope was the owner's choice. Without it, the run is $14.08 and 12 turns, still over $11.14. At G2 the owner made a second scope change from the preview: the resting mouth and an 8 s cap. It went through `build amend` with the findings' fixes.
2. **The narrow re-review caught a blocking regression.** G2 finding 2's fix stopped the list following once the visitor scrolled up. But a list that grows taller mid-reveal also lowers its `scrollTop`, so it stopped following when nobody scrolled. That happens when the phone keyboard closes, the iPhone path #101 fixed. The red-team's narrow pass (19 calls, $0.97) found it and confirmed it against the keyboard-fit hook. The session fixed it with one condition and an e2e case, which failed 2 of 3 runs on the old code. This is §24's re-check earning its cost: a blocking bug caught before the merge, in a fix the owner had asked for.
3. **The narrow `ui-check` cost as much as the first one.** Each made 43 calls: $1.36 for the narrow check against $1.33 for the first. The owner's scope change (the resting mouth) touched every flapping Calvo, so "the criteria the fixes touch" came to 8 checks against the first's 7. It also rebuilt production and timed an 8 s reveal on two paths. §24 worked as written; it just wasn't narrow here. The first check read 6 images, double §27's default of 3, since its brief named 18 views but no image budget.
4. **In the terminal, the owner applied #11 §12 ahead of its build.** `/clear`, `/model opus` and `/review 84` meant `review` didn't stop, and the review opened at 58k on Opus. The build's session was at 68k, so the `/clear` saved little; it removed the stop and its turn. `opusplan`'s other switches still cost cache writes: `scope` runs on Opus in plan mode and goes back to Sonnet after the accept. That was four switches here, $1.30 together (38k, 77k, 38k and 95k written). The two after the accepts ($0.31 and $0.38) only saved the plan and printed the next step.
5. **No `set_monitor` in the terminal, again.** The session asked the owner twice to check Auto-fix: in the G2 report, and when relaying the amend builder's `MAIN SESSION:` line. R19-6 would have dropped both.
6. **§2's first use.** At G2 the plan was at 19,821 characters, so adding sub-phase 8 would cross the 20k ceiling. The session condensed the done sub-phases to their commits (13,393) without asking, as §2 decides, and the amend builder read the shorter plan.

### ThisIsMatheusCastro #107: Phase 7.2, the journey content (Small), PR #114

Calvo's journey through the owner's story becomes content: `content/journey.md`, validated at build by `lib/content/`, with Vitest tests. Nothing on the page changes yet; 7.3 (#85) shows it. The issue asked for the text to be drafted with the owner while scoping. The owner ran it in the app, on Opus, with no trial.
- `/route 107` started `/scope 107 small`. In plan mode, one dialog settled the file's shape (four questions: project chapters point to the project files; not in Calvo's chat context yet; 1–3 lines of at most 160 characters; three sections and this site).
- A second dialog offered the text in versions. The owner picked one and reordered its chapters chronologically. The plan, 9,975 characters, was accepted.
- The session saved the plan and the approved text and invoked `build` (forked): one commit, CI green, 12 minutes. It turned Auto-fix off and ran `review` in the same session.
- G2: the red-team found nothing blocking, with three findings. The owner chose "fix as recommended", and said a content issue for decision 4 (a week count that differs between two files) was already open, #115. The session made both fixes as one commit, noted the mismatch on #115, and the narrow re-review confirmed both. After CI, the PR was marked ready.
- The owner merged and ran `/close 107` after `/clear`.

The diff is 9 files, +356 / −5, in 2 commits.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 107`: scope now, Small | 660239c4 | Opus 5.5 | 2 | 83k → 84k | under 1 min | $0.35 |
| A `/scope 107 small` to G1: the shape dialog, the text dialog and the accept | 660239c4 | Opus in plan mode | 16 | 85k → 149k | 11 min, 2 dialogs and the accept | $1.39 |
| B the plan saved, the forked builder | 660239c4 | Opus, the builder on Sonnet | 2, plus 26 builder ($0.81) | builder 63k → 123k | 12 min | $0.93 |
| C `review` to the G2 report | 660239c4 | Opus, the red-team on Opus | 12, plus 17 red-team ($0.87) | 156k → 175k | 4 min | $1.53 |
| C the G2 answer: one fix commit, the note on #115, the narrow re-review, CI and the ready note | 660239c4 | Opus, the red-team on Opus | 14, plus 6 red-team ($0.24) | 176k → 188k | 10 min, 7 of them CI | $0.97 |
| `/close 107`, a fresh session | 660138e0 | Opus 5.5 | 8 | 81k → 100k | under 1 min | $0.59 |
| **Total** | | | | | ≈ 45 min | **$5.76** |

**Against the targets:**
- **Owner turns:** 6, all on the planned path: `/route`, the shape dialog, the text dialog, the accept, the G2 answer and `/close`. Met 6.
- **Context:** **met,** at 188k in the main session. The session opened at 83k, as app sessions do, and the two G1 dialogs with the text in versions took it to 149k by the accept.
- **Cost:** no Small cost target. $5.76 against D26 Small (code)'s $3.66. By block, from `runs.js`, against D26's Small (code) medians:
  - route $0.39 (new in D27);
  - plan $1.47 (D26 $1.22);
  - build $0.97 (D26 $0.76);
  - review $2.34 (D26 $1.29);
  - close $0.59.

  The D27 Small (code) median is now $5.76 over 3 runs.
- **Quality:**
  - The red-team found three findings, none blocking:
    - the architecture doc's `lib/content/` line didn't name the new exports (7, fixed);
    - the figure test misses drift in single-digit figures, while its comment and the file's note promise more (6, fixed as wording);
    - a chapter's field error hides its other rule errors until fixed (5, declined).
  - The narrow re-review confirmed both fixes. It left one note in the ready note: a figure changed to another number the sources hold would still pass.
  - The week-count mismatch went to the owner's content issue, #115.
  - CI passed on each head.
  - **Escapes** are tracked to 2026-12-31.

**Findings:**
1. **A Small on the planned path, as D27 means it.** One session ran route, scope, build and review; six turns, none off the path; and the text drafted inside G1 as the issue asked. The cost is above D26's Small (code) median mostly in review ($2.34 against $1.29). Review's 26 main-session calls ran at 156k–188k, because the session opened at 83k (the app's start, as on #78) and the text dialogs added 64k before the accept.
2. **#107 sat at #11 §13's crossing point.** `review` began at 158k, over the 100k §13 then had. A fresh session's first call writes only 25–36k, since the system prompt and tools are read from a cache shared across sessions: about $0.30 with the plan and the handoff read back. A review starting near 95k would have saved about $0.30 in reads over review's 24 calls. That's about even, for a peak near 125k instead of 188k. The owner then set §13's ceiling at the crossing point: 93k + 1.5M ÷ the review's main-session calls, about 130k at the app's median of 40 calls. §13's earlier note had assumed a first write of about 80k ($0.65); D27's sessions show 25–36k.
3. **`bash-guard`'s first catch, and a correct one.** While measuring the draft's lines, the session wrote `cat > "$TMPDIR/len.cjs" 2>/dev/null || true` with no heredoc and nothing to read, the form §25 refuses. The hook refused it with its message, and the session ran the measurement with `node -e`. #105's refusal came from a built-in check, not this hook.

### ThisIsMatheusCastro #85: Phase 7.3, Calvo's journey map (Standard), PR #116

Calvo walks the visitor through the eight journey chapters from 7.2 on a 2.5D map, drawn in WebGL with three.js. Each stop is themed, with a dialogue box under the map, a text list without WebGL, and nothing moving under reduced motion. The map loads only when near, so the rest of `/` doesn't pay for it. The form was to be decided while scoping. The owner ran it in the app, on Opus, with no trial.
- `/route 85` asked whether to draft first or scope now; the owner chose the draft. Using the `frontend-design` skill, the session built prototypes of three forms in the browser pane: 2.5D, a 2D pixel map and a scroll path. Then, at the owner's "Yes, download it", it fetched three.js from cdnjs into the gitignored draft folder, so form A ran in the pane.
- The owner chose 2.5D and asked for richer stops. Three more rounds followed:
  - the reworked scenes;
  - the text box, the baby, and the Microsoft logo left out after the session read Microsoft's guidelines;
  - a refining pass with a page-close dialog (map before Contact Me) and two last fixes.

  The owner approved. The session wrote `decisions.md` (eleven decisions) and kept the prototype as the reference.
- After `/clear`, `/scope 85`: a survey, the bundle sizes fetched, and one dialog, where the owner deferred the library to the draft. The plan came in at 23.4k, over the ceiling. Trimmed to 19,961, it was accepted.
- "continue 85": the forked build, 7 commits, CI green, 30 minutes, the builder peaking at 307k. At its return, the owner asked for the whole block to fit a 100%-zoom screen. The session measured it in the browser pane, fixed it with an e2e test, committed and updated the handoff.
- `/review 85`. G2: the red-team approved with changes (six findings), and `ui-check` passed 9 of 11 checks (three findings). The owner said "All as recommended":
  - the wording was fixed in the session;
  - follow-up #117 was opened;
  - the plan was condensed, and `build 85 amend` fixed findings 1–6 (one commit, 17 minutes).
- The narrow re-review and re-check both passed while the owner's usage limit was reached. About 90 minutes later the owner said to continue. The session marked the PR ready.
- The owner merged and ran `/close 85` after `/clear`.

The diff is 38 files, +3197 / −89, in 10 commits, with three.js as a new dependency.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 85`: the route dialog | 9bc13048 | Opus 5.5 | 5 | 83k → 96k | under 1 min | $0.46 |
| R draft round 1: three forms prototyped in the browser pane | 9bc13048 | Opus 5.5 | 21 (6 images) | 98k → 181k | 9 min | $2.41 |
| R round 1, at the owner's word: three.js downloaded, the 2.5D form running | 9bc13048 | Opus 5.5 | 16 (2 images) | 181k → 197k | 2 min | $0.92 |
| R round 2: the 2.5D map with the owner's scenes | 9bc13048 | Opus 5.5 | 12 (12 images) | 198k → 257k | 4 min | $2.04 |
| R round 3: the text box, the baby, the logo question and the page-close dialog | 9bc13048 | Opus, a web-fetch on Haiku | 20 (7 images), plus 2 web-fetch | 258k → 299k | 10 min, 1 dialog | $2.00 |
| R round 4: the refining pass and the owner's two fixes | 9bc13048 | Opus 5.5 | 18 (26 images) | 299k → 349k | 8 min | $2.12 |
| R the approval: `decisions.md`, the route and the issue note | 9bc13048 | Opus 5.5 | 6 | 349k → 358k | 1 min | $0.61 |
| A `/scope 85` to G1: the survey, the bundle sizes, one dialog, the plan trimmed under the ceiling, the accept | 223e9efa | Opus in plan mode, the surveyor on Sonnet | 24, plus 9 surveyor ($0.28) and 2 web-fetch | 83k → 158k | 9 min, 1 dialog and the accept | $2.39 |
| A after the accept: the plan saved | 223e9efa | Opus 5.5 | 3 | 167k → 168k | under 1 min | $0.19 |
| B "continue 85": the forked builder | a726d8c4 | Opus, the builder on Sonnet | 5, plus 96 builder ($3.97) | builder 63k → 307k | 30 min | $4.31 |
| B the owner's resize before `/review`, in the session, measured in the browser pane | a726d8c4 | Opus 5.5 | 44 (3 images) | 85k → 137k | 12 min | $1.87 |
| C `/review 85` to the G2 report | a726d8c4 | Opus, the red-team on Opus | 12, plus 32 red-team ($1.71) | 140k → 176k | 18 min | $2.69 |
| C `ui-check`: 11 checks | a726d8c4/subagents | Sonnet 5.5 | 33 (3 images) | 57k → 122k | 17 min, beside the red-team | $0.92 |
| C the G2 answer: the wording commit, follow-up #117, the plan condensed | a726d8c4 | Opus 5.5 | 10 | 180k → 193k | 1 min | $0.69 |
| C `build 85 amend`: findings 1–6 | a726d8c4 | Opus, the builder on Sonnet | 36 builder | builder 63k → 134k | 17 min | $0.96 |
| C the narrow re-review and re-check | a726d8c4 | Opus, the red-team on Opus, `ui-check` on Sonnet | 3, plus 15 red-team ($0.71) and 23 `ui-check` ($0.62, 1 image) | 196k → 200k | 7 min | $1.56 |
| C after the usage limit: the cache rewritten, the ready note | a726d8c4 | Opus 5.5 | 6 | 213k → 227k | 1 min, after a 90-minute pause | $1.76 |
| `/close 85`, a fresh session | c5847aa4 | Opus 5.5 | 6 | 82k → 96k | under 1 min | $0.58 |
| **Total** | | | | | ≈ 3 h of work, over 4 h 25 min | **$28.48** |

**Against the targets:**
- **Owner turns:** 19. On the planned path for a draft first, 16: `/route`, the draft's eight (the download, the three rounds' messages, the logo answer, the page-close dialog, the two last fixes and "Approve it"), `/scope`, the G1 dialog, the accept, "continue 85", `/review`, the G2 answer and `/close`. Off it, 3: the route dialog (as on #105), the resize before `/review`, and "continue" after the usage limit. Missed 7; the draft alone took 9.
- **Context:** **missed,** at 358k in the draft, with 55 calls over 200k there, and 227k in the build's session. The builder peaked at 307k, with 62 calls over 200k: the largest builder in D27.
- **Cost:** **missed,** $28.48 against D26 Standard (UI)'s $11.14: the most expensive D27 run. By block, from `runs.js`, against D26's Standard (UI) medians:
  - route $10.57 (new in D27: the draft, $7.96 of it driving the browser pane);
  - plan $2.58 (D26 $2.26);
  - build $5.13 (D26 $2.56): the builder $3.97 on a 3,197-line diff;
  - the resize in the session $1.87, of which $1.05 drove the browser pane;
  - `ui-check` $1.54 over two checks (D26 $1.72);
  - review $7.04 (D26 $3.74), of which $1.76 was the resume after the usage limit;
  - close $0.58.

  Without the draft, $17.92.
- **Quality:**
  - The red-team approved with changes. All its findings were fixed:
    - the walk's buttons lost keyboard focus while disabled (7);
    - the reserved height left a gap under the map on 412–639px phones (6);
    - a failed download left an empty box (5);
    - the start line was hidden from screen readers (6);
    - the drafted ADR and guardrails wording didn't line up (6, fixed in the session).
  - `ui-check` passed 9 of 11 checks. Its findings:
    - text overflowing at 200% on a phone (6, fixed);
    - the box's height changing on two phone stops (6, fixed);
    - 36px buttons under a 44px touch size (3, declined: the project's standard is 24px).
  - Page-wide sideways scroll at 200% text went to follow-up #117.
  - The narrow re-review and re-check passed.
  - CI passed on each head.
  - **Escapes** are tracked to 2027-01-01.

**Findings:**
1. **The draft was a third of the run: $10.56, and a 358k peak.**
   - "Draft first" ran in `/route`'s session with the browser pane: three forms prototyped, three.js fetched at the owner's word, then four rounds of the 2.5D map with the owner.
   - Each round cost $2.0–2.4, and the session's context grew from 96k to 358k, holding every round's prototype code and 53 screenshots. Every call after the first round ran over 180k, and 55 ran over 200k.
   - The draft did its job. The owner chose the form by seeing it, the scenes changed in each round, and `/scope` planned from `decisions.md` with one dialog.
   - But the state each round needed was already on disk: `decisions.md` from round 3, and the prototype file. A `/clear` at about 130k between rounds, resuming from the draft folder, would have saved about $0.75–1.20 in reads net of the rebuild, and kept the peak near 200k (R19-17).
2. **The builder peaked at 307k, the largest in D27,** with 62 calls over 200k, from a plan at the 20k ceiling on a 3,197-line diff. It cost $3.97 on Sonnet, against the D26 build median of $2.56.
3. **A usage limit cost a cache rewrite.** The narrow re-review and re-check finished while the owner's five-hour limit was reached. The owner said to continue about 90 minutes later, past the cache's hour, so the first call rewrote 213k: $1.76 for six calls to mark the PR ready. It's the environment, not the harness. With §13's 130k, the review would have started near 95k and the rewrite would have been about half.
4. **The owner's resize before `/review` was built in the main session.** It took 44 calls, $1.87, on Opus: 2 code files, an e2e test and 2 docs, with the session measuring the map in the browser pane. §26 sends the owner's scope changes through `build amend`, and §23 leaves looking at the app to `ui-check`. This one was small and visual, though, and the owner wanted it before review. A Sonnet builder would have cost about half, but couldn't measure it.
5. **In the app, `build`'s last line asks for `/model opus`.** It said "run `/model opus`, then `/review 85`", which does nothing in the app, where the session is already on Opus. The owner ran `/review 85` only. It's one more platform line for the question below.

### ThisIsMatheusCastro #115: the content update (Standard), PR #118

The owner's content issue, where #107 had noted a week count that differed between two files, became a content update: new facts for the projects and for Calvo, reworked journey lines, each project's own two block headings, My Journey as a section of its own with its own theme (moved out of Other Work), and Other Work on the Dusk palette. The owner ran it in the app, on Opus, with no trial.
- `/route 115` routed it draft first, Standard. It wrote the draft and a mockup of the new theme, checked the palettes' contrast, and asked one dialog (where My Journey sits, its theme, one stop's line). The owner answered the draft's open questions in chat, then its two open facts, and the session saved the approved draft. Two more facts came after the approval.
- `/scope 115` ran in a fresh session: two surveyors, one G1 dialog (four questions), and a 13,055-character plan, accepted.
- "continue 115" invoked `build` (forked): five sub-phases, six commits, 28 minutes. CI never started, because GitHub Actions was down. The builder stopped polling 12 minutes after the push and handed off BLOCKED on CI (D27 §6's first use).
- The owner said to wait, then to review on local checks. The session ran `check full` and the 82 e2e tests on the head, and started `review`.
- G2: the red-team found five and the UI check one, already on `main`. The owner had four fixed, corrected one fact, declined the UI one, and asked for Calvo's round button on Other Work to change colour; two dialogs settled lavender. One commit, then a narrow re-review and re-check, both clean. A second answer approved the drafted rule wording, which the first had missed (finding 3).
- CI ran when Actions recovered, at first only on the old head. When the owner reported it green, the session checked it on the final head, rewrote the handoff and posted the ready note.
- The owner merged and ran `/close 115` in a fresh session, which paused 14 minutes at the usage limit.

The diff is 47 files, +417 / −223, in 7 commits.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 115`: draft first, the draft, a three-question dialog and the theme mockup | 1ba3cc04 | Opus 5.5 | 28 (2 images) | 83k → 146k | 6 min, 1 dialog | $2.02 |
| R the owner's answers to the draft's questions, its two open facts, and the approved draft | 1ba3cc04 | Opus 5.5 | 8 | 147k → 155k | 2 min, after 11 min with the owner | $0.46 |
| R two more facts after the approval | 1ba3cc04 | Opus 5.5 | 2 | 155k → 156k | under 1 min | $0.09 |
| A `/scope 115` to G1, a fresh session: two surveyors, the G1 dialog and the accept | a5b86ad1 | Opus in plan mode, the surveyors on Sonnet | 20, plus 34 surveyor ($0.89) | 83k → 141k | 10 min, 1 dialog and the accept | $2.44 |
| B the plan saved; "continue 115", the forked builder to its BLOCKED handoff | a5b86ad1, 0f4f9fbb | Opus, the builder on Sonnet | 7, plus 99 builder ($3.21) | builder 61k → 225k | 29 min, 12 of them waiting on CI | $3.66 |
| B the outage: the owner's "wait", then local checks on the head at the owner's word | 0f4f9fbb | Opus 5.5 | 8 | 88k → 95k | 5 min, 2 owner messages | $0.25 |
| C `review` to the G2 report | 0f4f9fbb | Opus, the red-team on Opus | 11, plus 39 red-team ($1.66) | 98k → 127k | 12 min | $2.40 |
| C `ui-check`: 375 and 1280 px, 200% text, both new themes | 0f4f9fbb/subagents | Sonnet 5.5 | 51 (17 images) | 55k → 139k | 10 min, beside the red-team | $1.23 |
| C the G2 answer: five fixes, the button's colour in two dialogs, one commit, the narrow re-review and re-check | 0f4f9fbb | Opus, the red-team on Opus, `ui-check` on Sonnet | 42 (6 images), plus 11 red-team ($0.41) and 40 `ui-check` ($0.74, 10 images) | 130k → 185k | 14 min, 2 dialogs | $3.38 |
| C the drafted wording approved, CI after the outage, the handoff and the ready note | 0f4f9fbb | Opus 5.5 | 9 | 186k → 191k | 22 min, 21 of them waiting on CI | $0.46 |
| `/close 115`, a fresh session, with a usage-limit pause | e179befe | Opus 5.5 | 9 | 78k → 100k | 15 min, 14 of them the pause | $0.73 |
| **Total** | | | | | ≈ 2 h 20 min | **$17.12** |

**Against the targets:**
- **Owner turns:** 18. On the planned path for a draft first, 11:
  - `/route`, the draft dialog, the draft's answers and its open facts;
  - `/scope`, the G1 dialog and the accept;
  - "continue 115", the go-ahead to review (in place of `/review`), the G2 answer and `/close`.

  Off it, 7:
  - the facts after the approval;
  - the outage's "wait" and "CI is green";
  - the button's two dialogs;
  - the second G2 answer, for the drafted wording (finding 3);
  - "continue" after the usage limit.

  Missed 7; three of the off-path turns came from the outage.
- **Context:** **met,** at 191k in the main session. The builder peaked at 225k, with 32 of its 99 calls over 200k, from a 13.1k plan.
- **Cost:** **missed:** $17.12 against D26 Standard (UI)'s $11.14. By block, from `runs.js`, against D26's Standard (UI) medians:
  - route $2.35 (new in D27; a draft);
  - plan $2.48 (D26 $2.26);
  - build $3.81 (D26 $2.56);
  - UI check $3.00 (D26 $1.72);
  - review $4.74 (D26 $3.74);
  - close $0.73.

  The D27 app Standard (UI) median is now $15.55 over 4 runs.
- **Quality:**
  - The red-team found five, none blocking:
    - My Journey's headings skipped a level (8, fixed);
    - `.claude/CLAUDE.md` was wrong in two places and had no `my-journey/` entry (8, fixed with the wording the owner approved);
    - a name in the About facts (6, corrected by the owner);
    - a doc line that didn't name My Journey (3, fixed);
    - a stray comma in a doc (2, fixed).
  - `ui-check`: a 1px sideways scroll at 200% text from WhoAmI's cards, already on `main` (4, declined, no follow-up issue).
  - The narrow re-review and re-check found nothing.
  - CI passed on the final head, with all six jobs.
  - **Escapes** are tracked to 2026-12-31.

**Findings:**
1. **D27 §6's first use, and it held.** CI never started on the build's push: GitHub Actions was down. The builder polled for 12 minutes (two `--watch` timeouts, then a wait script) and handed off BLOCKED on CI with a `MAIN SESSION:` line, rather than waiting on. The outage cost three owner turns (the "wait", the go-ahead on local checks, "CI is green") and 21 minutes before the ready note: the environment's, not D27's.
2. **The run followed #11 §15's order, because of the outage.** With no CI, the G2 commit went out, the narrow re-review and re-check ran on it, and the session waited for CI once, on the final head, before the ready note, rewriting the handoff only then. Nothing was lost: CI passed on `3ba4022` with all six jobs. It's a first run of R19-22's order, and the CI wait was off the review's path.
3. **Decisions numbered apart from findings cost a turn.** The G2 report numbered six findings and seven decisions separately: decision 3 was the drafted rule wording, and decision 4 asked about finding 3. The owner answered by finding number ("1, 2: Fix here; 3: …; 4, 5: Fix here; 6: Decline"), so the wording went unanswered until the session asked again: one more turn (R19-23).
4. **The owner's colour change at G2, made in the session.** The owner's note said Calvo's round button on Other Work was unchanged. It was already amber on the PR's head, so the session captured it in the browser pane (6 images), asked what the owner saw, then offered cool colours. Lavender, with a test, a CSS comment and a doc line, joined the fix commit. The G2 answer's main session took 42 calls, 130k → 185k, $2.24 with the fixes. By size it stayed within §26.
5. **`ui-check` read 17 images, and 10 on the re-check.** The default is 3 per check unless the brief says otherwise. The brief set none, and the check said in its report that it went over, for two themes at two widths and 200% text. It cost $1.23 and $0.74, against D27's $0.85 median, with a 139k peak. On a change that is mostly colours and backgrounds, the pictures were the check.
6. **The builder passed 200k again:** 225k, with 32 of its 99 calls over 200k, from a 13.1k plan across five sub-phases.

**What the run could have done without:**
- **The narrow `ui-check`** ($0.74, 4 minutes). It re-checked a heading level and the button's colour, which the main session had already captured and the owner had chosen, and found nothing. After fixes made in the session, the narrow `ui-check` found nothing on #86 either. The one that found something, #81's, followed `build amend` (R19-24).
- **The narrow red-team re-review** ($0.41): nothing found. The fixes included code, so #11 §15 keeps it.
- **The builder's 12 minutes on a CI that never started:** §6 stopped it, but only after two `--watch` timeouts and a 10-minute wait script.
- **The main session's own browser-pane look at the button** (6 images, inside the G2 answer's $2.24): the UI check's screenshot of Other Work already showed it.

### ThisIsMatheusCastro #109: Phase 7.4, the M4 launch (Small), PRs #119 and #120

The Milestone 4 launch: Epic 7's animations, the journey map and #115's content go to production. It needed the evaluation to pass on the new content, the owner's production checks, the promote PR into `production`, and the `m4` tag. The owner ran it in the app, on Opus, with no trial.
- `/route 109` started `/scope 109 small`. Scoping found `main` 33 commits ahead of `production`, and Calvo's context changed by #115, so the eval had to run. One dialog settled the shape: the launch in this session with no build. The plan was accepted.
- While the eval ran, the owner asked for it to end with a tally of each run's failures. A dialog put it in #109, and an amended plan was accepted. `build` ran forked (PR 119), and `review` ran in the session: one cosmetic finding and the PR body's "Closes #109", both fixed, and the session's auto-archive turned off so the launch could continue there. After the narrow re-review and CI, the PR was marked ready, and the owner merged it.
- The eval then failed: `simulated-dialogue` failed in runs 2–4, because the case's rule failed Calvo for answering the InvoiceMe part it asked for. The session read the tally and the reasons from the owner's terminal. A dialog chose to fix the case under #109, and a third plan, with the judge's new wording, was accepted. `build` ran forked (PR 120); the red-team found nothing, and the PR was marked ready without a G2 question.
- The owner merged PR 120 and pasted the passing tally (2 failures over 5 runs, none repeated), then confirmed the three owner checks.
- The session opened the promote PR (#121) and turned its Auto-fix off. The owner merged it. The session waited for Vercel's production deploy, checked production in the browser pane at both widths, pushed the `m4` tag on the owner's yes, and updated the project memory.
- `/close 109` ran in a fresh session.

The two PRs are 6 files, +184 / −11, in 3 commits.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R and A `/route 109` to `/scope 109 small`: the launch with no build, the G1 dialog and the accept | 3c50a43a | Opus 5.5, then plan mode | 23 | 78k → 128k | 47 min, 43 of them on the dialog | $1.36 |
| A the plan saved and posted, and the owner's eval step | 3c50a43a | Opus 5.5 | 3 | 132k → 133k | under 1 min | $0.14 |
| A the owner's tally: a dialog and the second G1 accept | 3c50a43a | Opus in plan mode | 8 | 134k → 164k | 5 min, 1 message, 1 dialog and the accept | $0.69 |
| B the forked build of the tally (PR 119) | 3c50a43a | Opus, the builder on Sonnet | 4, plus 14 builder ($0.45) | 165k → 168k; builder 56k → 103k | 10 min | $0.63 |
| C `review` of PR 119 to G2 | 3c50a43a | Opus, the red-team on Opus | 7, plus 9 red-team ($0.37) | 168k → 180k | 2 min | $0.78 |
| C the G2 answer: the fixes, the narrow re-review, CI and the ready note | 3c50a43a | Opus, the red-team on Opus | 13, plus 4 red-team ($0.14) | 181k → 192k | 9 min, 6 of them CI | $0.83 |
| C "eval failed": the tally and reasons read from the owner's terminal, and a dialog | 3c50a43a | Opus 5.5 | 19 | 192k → 211k | 6 min, 2 messages and 1 dialog | $1.09 |
| C the third G1 accept and the forked build of the case fix (PR 120) | 3c50a43a | Opus, the builder on Sonnet | 10, plus 17 builder ($0.39) | 214k → 233k; builder 56k → 83k | 10 min, the accept | $1.20 |
| C `review` of PR 120: no findings, the ready note | 3c50a43a | Opus, the red-team on Opus | 4, plus 9 red-team ($0.43) | 235k → 239k | 2 min | $0.70 |
| C the passing eval recorded, the owner checks, the promote PR | 3c50a43a | Opus 5.5 | 12 | 240k → 247k | 2 min, the pasted tally and 1 message | $0.75 |
| C the merge, Vercel's deploy, the production check in the browser pane, the launch summary | 3c50a43a | Opus 5.5 | 25 (1 image) | 248k → 272k | 4 min, 1 message | $1.68 |
| C the `m4` tag and the project memory | 3c50a43a | Opus 5.5 | 8 | 272k → 287k | 1 min, 1 message | $0.65 |
| `/close 109`, a fresh session | fcd99227 | Opus 5.5 | 10 | 77k → 97k | 2 min, 1 message | $0.71 |
| **Total** | | | | | ≈ 3 h 45 min, most of it the owner's eval runs | **$11.21** |

**Against the targets:**
- **Owner turns:** 17. On the planned path for a launch, 8:
  - `/route`, the G1 dialog and the accept;
  - the passing tally, the three owner checks, "Merged" and the tag's yes;
  - `/close`.

  Off it, 9, from the two builds the owner added:
  - the tally request, its dialog, the second accept and PR 119's G2 answer;
  - "eval failed", "run is done", its dialog and the third accept;
  - the branch deletion in `/close` (finding 4).

  Missed 6.
- **Context:** **missed,** at 287k in the main session, with 72 calls over 200k (finding 2).
- **Cost:** no Small cost target. $11.21 against D26 Small (code)'s $3.66. By block, from `runs.js`, against D26's Small (code) medians:
  - route $0.44 (new in D27);
  - plan $1.80 (D26 $1.22);
  - build $0.63 (D26 $0.76);
  - the production check $1.28;
  - review $6.35 (D26 $1.29), which holds everything after the first review: the second build, the failed eval, the launch and the tag;
  - close $0.71.

  The D27 Small (code) median is now $6.79 over 4 runs.
- **Quality:**
  - PR 119: the red-team's one finding, "1 failures" in the tally's total (6, fixed), and the handoff's: the PR body's "Closes #109" would have closed the issue before the launch (fixed). The narrow re-review found nothing.
  - PR 120: the red-team found nothing.
  - The eval: failed once, on a case whose rule failed a right answer (fixed in PR 120), then passed.
  - CI passed on each head and on the promote PR; the production checks passed.
  - **Escapes** are tracked to 2026-12-31.

**Findings:**
1. **A launch planned with no build grew two.** G1 planned the launch in the session, with no build, at the owner's choice. The owner then added the tally, and the failed eval needed a case fix. Each was re-planned at G1, built forked and reviewed into `main` before the promote, so the issue has two PRs. Both builds were small: 14 and 17 builder calls, $0.45 and $0.39. They brought 9 of the 17 turns.
2. **The launch session ran to 287k.** Everything after the first G1 ran in `/route`'s session. It passed 130k at the tally's G1 and 200k when the eval failed, with 72 calls over 200k. At PR 119's G2 the session offered to keep itself open for the launch, against "continue the launch in a fresh session", and the owner chose open. ProdHarnessConfig#11 §11 (R19-14, from #83's M3 launch at 256k) plans a launch's steps for `/close` in a fresh session. Here the steps after PR 120's ready note would have started near 80k, not 240k. A fresh start after PR 119's ready note (192k) would have saved about $1.50 over the 78 calls that followed, net of the restart. This is §11's second run, and §13's ceiling would have cleared before both reviews.
3. **The tally earned its place on its first run.** The eval failed on that run, and the tally named the case and the runs (`simulated-dialogue`, runs 2–4). So the session read only that case's reasons, and the owner pasted only the tally when it passed. That is what R19-13 (#97) asked for, built in the project's eval script, with no harness change (R19-13).
4. **Two PRs left a branch.** `close.cjs` cleans up the branch the handoff names, PR 120's. PR 119's local branch was left, and `/close` checked it had merged and asked to delete it: one turn. It's the first issue with two PRs into `main` in D27; no candidate.
5. **The launch's own steps ran cleanly.** The promote PR's Auto-fix was turned off when it opened (§11 of D27), the session waited for the production deploy, checked production read-only at both widths (25 calls, $1.68, at 248k–272k), and tagged `m4` on the owner's yes.

**What the run could have done without:**
- **Staying in one session past the first ready note** (finding 2): about $1.50, and a 287k peak. It is already decided (#11 §11 and §13); this run is evidence for building them, not a new candidate.
- **The narrow re-review of PR 119's fix** ($0.14): a plural helper, and nothing found. It's code, so #11 §15 keeps it; at 4 calls it costs little.
- **The session's own memory update after the tag** (inside the last block's $0.65). `/close` condenses the memory a few minutes later, so one of the two would do.
- **R19-13 as an open candidate:** the project's tally does what it asked (finding 3), so it can close with no harness change.

### ThisIsMatheusCastro #106: the Epic 7 close (Small, docs), PR #122

Epic 7 (Movement and Animations) closes after Milestone 4 (#109). The knowledge audit's findings go in one docs pass. The owner ran it in the app, on Opus, with no trial.
- `/route 106` started `/close 106 epic` in the same session. `close.cjs` exited 4 and there was no `audit.md`, so the session briefed the red-team for the knowledge audit: the 15 docs the Epic changed since `m3`, every ADR the new code falls under, the Roadmap's Status table, `CLAUDE.md`, the UI rules, `guardrails-review`, the README, the privacy note and Calvo's content files.
- The audit reported six doc findings, none blocking. The session checked the central one (two promotes to `production` outside a launch phase, which the docs said can't happen) against the PRs, then asked one dialog (four questions). The owner took every recommendation: an ADR-014 exception for owner-approved promotes, #115's place in the Roadmap, an ADR-007 exception for the journey's retold figures, and the four plain fixes.
- The session wrote a Small docs plan and invoked `build` (forked): 8 docs, CI green, 11 minutes. It turned Auto-fix off and ran `review` in the same session.
- G2: the red-team found four, none blocking. The owner answered "Yes, as recommended": three doc fixes in one commit, and the `harness.json` line declined, since that file is the owner's. A narrow re-review, CI, the ready note, and a project-memory update.
- The owner merged and ran `/close 106 epic` in a fresh session: the cleanup, `audit.md` deleted with the work folder, and the memory condensed.

The diff is 8 files, +37 / −30, in 2 commits.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 106`: the Epic close | 032a37ed | Opus 5.5 | 6 | 79k → 86k | under 1 min | $0.49 |
| close: the knowledge audit, checked, to the dialog | 032a37ed | Opus, the red-team on Opus | 8, plus 44 red-team ($2.13) | 86k → 103k; red-team 18k → 152k | 8 min, 1 dialog | $2.58 |
| close: the docs plan and the forked builder (PR 122) | 032a37ed | Opus, the builder on Sonnet | 9, plus 26 builder ($0.62) | 105k → 127k; builder 56k → 105k | 12 min | $1.13 |
| close: `review` to the G2 report | 032a37ed | Opus, the red-team on Opus | 10, plus 25 red-team ($0.84) | 128k → 142k | 4 min | $1.36 |
| close: the G2 answer: three doc fixes, the narrow re-review, CI, the handoff and the ready note | 032a37ed | Opus, the red-team on Opus | 10, plus 4 red-team ($0.17) | 145k → 154k | 8 min, 7 of them CI | $0.63 |
| close: the project-memory update and the report | 032a37ed | Opus 5.5 | 4 | 154k → 161k | under 1 min | $0.23 |
| `/close 106 epic` again, a fresh session | 99a3fce1 | Opus 5.5 | 13 | 76k → 99k | 1 min | $0.83 |
| **Total** | | | | | ≈ 35 min | **$7.25** |

**Against the targets:**
- **Owner turns:** 4, all on the planned path: `/route`, the audit dialog, the G2 answer and the second `/close 106 epic`. Met 6, as #78 did.
- **Context:** **met,** at 161k in the main session. The audit's red-team peaked at 152k and the builder at 105k.
- **Cost:** no Small cost target. $7.25 against D26 Small (docs)'s $6.32, D26's five Epic closes' $8.16 median and #78's $5.67. `runs.js` puts the docs pass inside `close` ($6.80), since `close` ran it. The D27 Small (docs) median is now $6.46 over 2 runs.
- **Quality:**
  - The knowledge audit found six doc findings, all picked and fixed.
  - The docs pass's red-team found four:
    - `PortfolioPlan.md` still said `production` changes only at launch phases (8, fixed);
    - "no other file is excused" sat above the two exceptions it should allow (7, fixed);
    - the rule claimed a figures test that checks only multi-digit figures (6, fixed with one word);
    - a note in `harness.json`, the owner's file (6, declined, as an owner step).
  - The narrow re-review found nothing. Its one adjacent note, ADR-014's Reason line, went into the ready note.
  - CI passed on each head.
  - **Escapes** are tracked to 2026-12-31.

**Findings:**
1. **The second Epic close, on the planned path, as §12 decided.** One session ran the audit, the dialog, the docs plan, the forked build and the review, with one owner turn for the picks and one for G2. The second `/close 106 epic` only cleaned up. Four turns, as on #78.
2. **The audit was again the largest block:** the red-team's 44 calls cost $2.13, 29% of the run, against #78's $1.75. Its brief was wider (15 docs plus every ADR the new code falls under), and its context reached 152k. The session checked the central finding against the PRs before the dialog, so the owner chose from verified findings.
3. **The fourth doc-only re-review to find nothing.** The narrow re-review of three doc fixes found nothing, as on #79, #82 and #107. ProdHarnessConfig#11 §15 (R19-18) drops it, and the handoff rewrite after the fix commit with it.
4. **The session wrote the project memory before `/close` condensed it,** as on #109. It updated the memory "so the next session knows where the close stands" (with the report, $0.23), and `/close 106 epic` condensed the same note 10 minutes later. That's two runs, but about $0.20 a run is too little to be worth a rule (#11 §17's weight test), so no candidate.
5. **The G2 decisions lined up with the findings** (1–4, then 5 for the wording), and the owner answered all at once. #11 §19's numbering would have changed nothing here.

**What the run could have done without:**
- **The narrow re-review of doc fixes** ($0.17 and three main-session calls): already dropped by #11 §15.
- **The handoff's head-line rewrite after the fix commit:** already dropped by #11 §15.
- **The memory update before `/close`** ($0.23 with the report): `/close` rewrote it within minutes (finding 4).

### BabyBuddyHelper #193: the Calendar's header at 48 dp and palette colours (Small), PR #204

Deferred from the #176 phone-width audit: the scheduler's back, forward and Today controls were under 48 dp, and its header, today circle and appointments used Syncfusion's default purple. D27's first run outside ThisIsMatheusCastro. The owner ran it in the app, on Opus, with no trial.
- `/route 193` started `/scope 193`. Scoping read the scheduler's API from the package (its built-in buttons can't be resized) and ran the project's `ux-design` check on the colours. One dialog (two questions) took both recommendations: the project's own 48 dp buttons in a header template, and the accent fill for appointments. The Small plan was accepted.
- `build` ran forked: draft PR 204, CI green, 8 minutes. The session turned Auto-fix off and ran `review` in the same session, with the red-team and `ui-check` in the background.
- The red-team found the plan's premise wrong: on Windows the palette switch sits in the tab row, so it can change while the Calendar shows. The session checked it in the source. `ui-check` passed on Android, and found the Windows app crashing at startup on `main` since #202. The session checked that against the package metadata before the G2 report.
- G2: five findings and five decisions. The owner answered "all as recommended, except 4" (the crash issue): three fixes in one commit, a scope comment on the issue for the selection border, the narrow re-review and an Android re-check, CI, and the PR held as a draft until Windows could be checked.
- Seven minutes after the report, the owner asked to fix the crash in this PR. One dialog chose the Windows SDK projection pin (10.0.19041.87, which ships the `WinRT.Runtime` Syncfusion needs) over pinning Syncfusion back. The session launched the app to confirm it stayed up, then pushed. CI ran, and a Windows `ui-check` ran.
- The Windows check passed but for two items. The owner declined both and had the screen-reader one noted on the issue as a known bug. The session marked the PR ready.
- The owner merged and ran `/close 193` in a fresh session.

The diff is 5 files, +134 / −6, in 3 commits.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 193` to `/scope 193` | 62bb7cc7 | Opus 5.5 | 6 | 77k → 84k | under 1 min | $0.49 |
| A `/scope`: the scheduler's API, the `ux-design` check, the G1 dialog and the accept | 62bb7cc7 | Opus in plan mode | 20 | 87k → 136k | 4 min, 1 dialog and the accept | $1.20 |
| B the forked build (PR 204) | 62bb7cc7 | Opus, the builder on Sonnet | 1, plus 22 builder ($0.52) | 137k; builder 55k → 91k | 8 min | $0.56 |
| C `review` to the G2 report: the red-team and `ui-check` | 62bb7cc7 | Opus, the red-team on Opus, `ui-check` on Sonnet | 14, plus 19 red-team ($0.90) and 71 `ui-check` ($1.48, 5 images) | 138k → 165k; `ui-check` 50k → 142k | 17 min | $3.29 |
| C the G2 answer: three fixes, the narrow re-review and Android re-check, CI, the handoff, the memory | 62bb7cc7 | Opus, the red-team on Opus, `ui-check` on Sonnet | 20, plus 7 red-team ($0.32) and 56 `ui-check` ($1.03, 11 images) | 167k → 196k | 11 min, 7 of them CI | $2.57 |
| C the crash fix in the PR: a dialog, the `.csproj` line, a Windows launch, CI, the handoff, the Windows `ui-check` | 62bb7cc7 | Opus, `ui-check` on Sonnet | 21, plus 45 `ui-check` ($1.01, 8 images) | 197k → 221k | 13 min, 1 message and 1 dialog | $2.42 |
| C the Windows answer: both declined, the known-bug note, the ready note | 62bb7cc7 | Opus 5.5 | 5 | 222k → 226k | under 1 min, 1 message | $0.31 |
| `/close 193`, a fresh session | a829a9c6 | Opus 5.5 | 5 | 76k → 80k | under 1 min | $0.36 |
| **Total** | | | | | ≈ 1 h 17 min, 22 of them the owner's | **$11.20** |

**Against the targets:**
- **Owner turns:** 8. On the planned path, 5: `/route`, the G1 dialog and the accept, the G2 answer, and `/close`. Off it, 3, from the crash fix the owner pulled in: the request, its dialog, and the answer to the Windows check. Missed 6.
- **Context:** **missed,** at 226k in the main session, with 24 calls over 200k, all after the crash request. Without the crash fix, the peak would have been 196k. The first `ui-check` reached 142k.
- **Cost:** no Small cost target. $11.20 against D26 Small (code)'s $3.66 and #192's $5.23, BabyBuddyHelper's last D26 run (a phone-width fix with one UI check at $1.18). By block, from `runs.js`, against D26's Small (code) medians:
  - route $0.49 (new in D27);
  - plan $1.24 (D26 $1.22);
  - build $0.67 (D26 $0.76);
  - the UI checks $3.52, three of them;
  - review $4.92 (D26 $1.29), which holds the three G2 fixes, the crash fix and the Windows answer;
  - close $0.36.

  `runs.js` counts the run under D27 Small (code), whose median is now $7.81 over 5 runs. Without the crash fix and its answer, $8.47.
- **Quality:**
  - The red-team found two:
    - the palette switch on Windows while the Calendar shows left the old colours (9, fixed with a palette-changed event the page listens to while shown);
    - Today set midnight, so the grid could scroll to 12 AM (7, fixed with the current time).
  - The first `ui-check` found:
    - the Windows app crashing at startup on `main` (9, fixed in the PR at the owner's word);
    - the selection border still in Syncfusion's purple (5, fixed as a scope add, commented on the issue);
    - and answered the plan's question about the header's date picker: there was none before either.
  - The narrow re-review found nothing above 3, and the Android re-check passed all three fixes.
  - The Windows `ui-check` found two, both declined by the owner: a selected cell's border keeps the old colour after a palette switch, until the next click; and after Today, screen readers lose the weekday headers and hour slots, on both platforms, noted on the issue as a known bug.
  - CI passed on each head.
  - **Escapes** are tracked to 2026-12-31.

**Findings:**
1. **`ui-check` found a crash on `main` that CI couldn't.** Since Dependabot's #202 (Syncfusion 35.2.12, merged 2026-11-30), the Windows app exited at startup: the package needs `WinRT.Runtime` 2.3.1, and the .NET SDK's default Windows projection ships 2.2.0. CI's `windows-build` compiles and never launches the app, so it passed. `ui-check` saw the crash on #202's own commit, and the session confirmed the cause from the package files before the G2 report. The owner pulled the fix into the PR: one `.csproj` line pinning the projection. It is the most useful single `ui-check` result in D27 so far. The lasting fix, a launch in CI's Windows job, belongs to the project, not the harness, so no candidate.
2. **The red-team caught the plan's wrong premise.** The plan said the palette switch is never on the Calendar tab; on Windows it sits in the tab row. The fix, a palette-changed event, held on the Windows check but for a border already drawn, which the owner declined.
3. **The crash added a third check and three turns.** The Windows checks waited for the fix (decision 5a), so Windows was checked in its own `ui-check` after the crash fix, not in the first. The crash fix and its answer cost $2.73 and took the session past 200k. On the planned path the run is 5 turns and a 196k peak.
4. **The narrow re-check after fixes in the session found nothing to fix, the third time** after #86 and #115. Its one note, the screen-reader loss after Today, the Windows check reported again on both platforms. ProdHarnessConfig#11 §18 (R19-24) drops it: $1.03, 9 minutes and 11 images here.
5. **Review began at 138k, past #11 §13's 130k.** §13 would have cleared at the build's return, and `review` would have opened near 80k. The 60 main-session calls after that each carried 55k to 90k more context than needed: roughly $0.50 to $1.00, net of the restart.
6. **D27 ran unchanged in a second project.** `/route`, `/scope`, the forked build, `review` in the session and `/close` worked in BabyBuddyHelper's .NET MAUI app as in TIMC's web site. The builder cost $0.52.
7. **The G2 decisions were numbered apart from the findings,** as on #115: decision 5 (when to mark the PR ready) wasn't finding 5 (the date picker, no action). The owner answered "all as recommended, except 4" with no confusion, so #11 §19's numbering would have changed nothing here. "Except 4" left the crash to the owner; seven minutes later the owner asked for it in this PR, a change of mind, not a harness gap.
8. **The session wrote the project memory before `/close`,** as on #109 and #106, but here it held a lasting lesson (CI's Windows job never launches the app), and `/close` kept it, trimmed. Nothing to remove.

**What the run could have done without:**
- **The narrow Android re-check after the fixes in the session** ($1.03, finding 4): already dropped by #11 §18.
- **The first CI wait and both head-line rewrites:** already dropped by #11 §15. The first wait ran while the PR was held for the crash.
- **Staying in the build's session past 130k** (finding 5): already decided by #11 §13.
- Nothing else: the `ux-design` check gave the contrast figures the G1 dialog used, and the red-team and first `ui-check` each found real faults.

### BabyBuddyHelper #194: a compact header on the modal pages (Small), PR #206

Deferred from the #176 phone-width audit: each modal (Add task, Add baby, Add vaccine record) opened with a header card about 140 dp tall, and scrolled content slid under the Android status bar. The owner ran it in the app, on Opus, with no trial.
- `/route 194` started `/scope 194`. Scoping read the three pages and .NET 10's safe-area rules, and ran the project's `ux-design` check. One dialog (two questions, with previews) took both recommendations: the title with no card, and each subtitle kept as a caption. The Small plan was accepted.
- `build` ran forked: draft PR 206, CI green, 8 minutes. The session turned Auto-fix off and ran `review` in the same session, with the red-team and `ui-check` in the background.
- The red-team approved, with nothing above 3. `ui-check` passed every criterion it could reach on Android and Windows: the header at about 77 dp, the first field 40 dp higher, content clear of both system bars, and Cancel and Save above the keyboard. It couldn't open the vaccine record or Edit baby profile, since its data had no baby.
- G2: one decision, how to check those two modals. The owner answered "checked and approved", from a manual pass. The session marked the PR ready.
- The owner merged and ran `/close 194` in a fresh session.

The diff is 4 files, +19 / −21, in 1 commit.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 194` to `/scope 194` | 36cd9261 | Opus 5.5 | 7 | 77k → 84k | under 1 min | $0.43 |
| A `/scope`: the pages, the safe-area rules, the `ux-design` check, the G1 dialog and the accept | 36cd9261 | Opus in plan mode | 22 | 84k → 142k | 4 min, 1 dialog and the accept | $1.29 |
| B the forked build (PR 206) | 36cd9261 | Opus, the builder on Sonnet | 1, plus 11 builder ($0.37) | 142k; builder 55k → 92k | 8 min | $0.40 |
| C `review` to the G2 report: the red-team and `ui-check` | 36cd9261 | Opus, the red-team on Opus, `ui-check` on Sonnet | 11, plus 15 red-team ($0.53) and 41 `ui-check` ($0.72, 5 images) | 143k → 162k; `ui-check` 50k → 96k | 9 min | $1.89 |
| C the G2 answer and the ready note | 36cd9261 | Opus 5.5 | 4 | 164k → 166k | under 1 min, 1 message | $0.18 |
| `/close 194`, a fresh session | f1c5ac19 | Opus 5.5 | 3 | 75k → 78k | under 1 min | $0.29 |
| **Total** | | | | | ≈ 24 min | **$4.48** |

**Against the targets:**
- **Owner turns:** 5, all on the planned path: `/route`, the G1 dialog and the accept, the G2 answer, and `/close`. Met 6.
- **Context:** **met,** at 166k in the main session. `ui-check` reached 96k.
- **Cost:** no Small cost target. $4.48 against D26 Small (code)'s $3.66 and #192's $5.23. By block, from `runs.js`, against D26's Small (code) medians:
  - route $0.47 (new in D27);
  - plan $1.29 (D26 $1.22);
  - build $0.52 (D26 $0.76);
  - the UI check $0.72;
  - review $1.20 (D26 $1.29);
  - close $0.29.

  The D27 Small (code) median is now $6.79 over 6 runs.
- **Quality:**
  - The red-team found nothing above 3. It left three points for `ui-check` to confirm on a device, and `ui-check` confirmed the two it could reach.
  - `ui-check` found no failures. The vaccine record, Edit baby profile and a long vaccine name at font scale 2.0 weren't reachable; the owner checked them by hand.
  - CI passed.
  - **Escapes** are tracked to 2026-12-31.

**Findings:**
1. **The planned path at its lightest.** Nothing to fix, so no fix commit, CI wait, handoff rewrite, re-review or re-check. Five turns, 24 minutes, $4.48: under #192's $5.23, and $0.82 over D26 Small (code)'s median, about what `/route` and the UI check add.
2. **`ui-check` lacked the data for two views,** as on #193, where Windows had no appointments to check. Here it may not save a baby, so two of the five views went unchecked. G2 asked one decision, the owner's manual pass against seeding the emulator and an 8-minute re-check, and the owner chose the pass, in the turn G2 takes anyway. Neither run lost a turn or missed a fault from the gap, so a seed step would add weight for nothing: no candidate (#11 §17's weight test).
3. **#11 §13 would have cost more than it saved here.** `review` began at 143k, past the 130k ceiling, but only 15 main-session calls followed. Clearing would have saved about $0.20 of context over those calls and paid about $0.40 to rebuild a fresh session. On #193 (60 calls after the build) it would have saved more than it cost. The ceiling pays only when a long review follows, which the meta-analysis should weigh.
4. **The `ux-design` check at G1 again shaped the dialog.** Its options, with drawn previews, were the ones the owner took, as on #193.

**What the run could have done without:**
- Nothing that cost much. The red-team and `ui-check` found nothing to fix here, but both found real faults on #193, and `ui-check`'s measurements (77 dp, the keyboard gap, both system bars) are what G2's acceptance criteria rest on.
- `/route`'s own cost beyond the first call, about $0.15, as on TIMC's straight-to-scope runs.

### BabyBuddyHelper #195: Android dialogs and pickers in the palette (Small, the `duet` trial), PR #207

Deferred from the #176 phone-width audit: Android's native dialogs, the date picker and the focused entry underline used MAUI's template indigo, not the palette. The owner ran it through Claude Duet, an outside agent, from the phone, to see how well it uses the harness end to end. Duet ran in a cloud session: its commits are by `claude`, and its transcripts can't be brought to this PC. This entry rests on GitHub's record and Duet's own report of its `/trail`, and isn't compared with the regular runs.
- A Small plan was posted on the issue in the harness's format: the scope decided at G1 (the owner's choices numbered 1.1 to 2.2), facts checked in MAUI's package, acceptance criteria, one sub-phase, rejected approaches and invariants. Its check was manual: "no Android emulator here, and the `ui-check` agent drives only Windows and the browser", which is true of the cloud session but not of this PC, where `ui-check` drove the Android emulator on #193 and #194.
- The build opened draft PR 207 and posted a handoff in the harness's format: CI on the head, one deviation (`OnApplyThemeResource` in place of `OnCreate`, checked in MAUI's binaries), decisions within the plan's latitude, docs, one question for G2 and known gaps.
- G2: the owner accepted the deviation, and two wording findings were fixed in one commit. The narrow re-review found one wrong example in that wording, that Chat is a tab page; the owner had it dropped in a third commit. The ready note left the device check to the owner's emulator.
- The owner merged, and `/close` found nothing to clean up.

The diff is 6 files, +73 / −6, in 3 commits.

**By Duet's own report** (its `/trail`, not measured here):
- **Cost:** about $16.17. The builder and the red-team ran on Opus, every call carried a large context, and a 3-hour pause rebuilt the cache.
- **Owner turns:** 6, one of them the extra fix commit for the wrong example.
- **Context:** a peak near 365k, in a thread that starts near 216k, so the 200k target can't be met there.

Its report compares the cost with a $5.23 median for Small, which is #192's cost, not a median; the D27 Small (code) median is $6.79. These figures can't be checked: `runs.js` prices only from transcripts on this PC.

**Quality:**
- G2's two wording findings were fixed in the session, and the deviation accepted.
- The narrow re-review found one wrong statement in that wording, fixed.
- No `ui-check`. The device check of the dialogs, pickers, entry underline, alerts and baby pickers in both palettes was left to the owner's emulator; whether it ran before the merge isn't recorded.
- CI passed on each head: the Windows and Android builds and both test runs.
- **Escapes** are tracked to 2026-12-31.

**Findings:**
1. **An outside agent followed the harness's flow and formats.** The plan, the handoff and the ready note are in the harness's formats and sections, G2's fixes went in the session, the narrow re-review ran, the ready note states the SHAs, and `/close` ran. On GitHub's record, D27's written steps carried over to an agent that isn't Claude Code on this PC.
2. **The cloud can't run the device check.** With no emulator or MAUI workloads, `ui-check` didn't run, and the plan made the check manual. On #193 that check found the Windows crash on `main` that CI couldn't, so a cloud run of a UI issue leaves the harness's most useful check to the owner.
3. **The harness's model split didn't carry over.** By Duet's report, the builder ran on Opus, not Sonnet, and the cloud thread starts near 216k, so every call is past the 200k target before the issue begins. Its cost isn't compared with the regular runs.
4. **The narrow re-review of a wording fix found a wrong statement,** the first time in D27, after #79, #82, #107 and #106 found nothing. The wording named Chat as a tab page, from the plan's own premise. ProdHarnessConfig#11 §15 re-reviews only after code fixes, so under it this example would have shipped in `UI_GUIDELINES.md`. One wrong example in a guideline in five doc-only re-reviews, against about $0.20 each: the D27 meta-analysis should weigh it.
5. **`/trail` can't run in Duet, and Duet's sessions can't be moved here.** `trail.cjs` reads the transcripts on this PC, so a Duet run can be recorded only from GitHub and Duet's own report.
6. **The owner closed the trial after this run** (2026-12-03): no more issues through Duet for now, for the experience, the quality and the price against the size of the issue.

**What the run could have done without:**
- Nothing that can be measured from here. Duet's own account puts the excess in the Opus builder, the large thread and the 3-hour pause, none of them the harness's steps.

### BabyBuddyHelper #196: shorter vaccine rows on the baby profile (Small), PR #208

Deferred from the #176 phone-width audit: the baby profile's 12 vaccine rows always showed their description, about two of the page's three or four phone screens. The owner ran it in the app, on Opus, with no trial.
- `/route 196` asked one dialog: "draft first" (recommended, a mockup in the browser pane) or "scope now". The owner chose "scope now" eight minutes later, and `/route` started `/scope 196 small`.
- Scoping found the audit wrong on one point: a row tap already opens the record editor. After the `ux-design` check, one dialog (three questions) took every recommendation: a 48 dp chevron after the pencil, the status line kept, and rows that start collapsed. The plan was accepted.
- `build` ran forked: draft PR 208, CI green, 10 minutes. `review` ran in the same session. The red-team asked whether a mouse click on the chevron also opens the editor on Windows, and the session relayed it to the running `ui-check`, with a request to measure the rows that stack on narrow phones.
- `ui-check` passed on Android but for one bug: an open row stayed open after the editor closed. It skipped Windows after auto mode denied two image crops.
- G2: five findings. The owner answered in one message: fix 1 and fold 4 into it, reword the height criterion (2), decline the credit issue (5), and for 3, "clicking the chevron does not open the editor. Verified manually." The fix went in one commit, with a narrow re-review, an Android re-check, CI, the handoff and the ready note.
- After the ready note, the owner pressed GitHub's "Update branch" and merged. `/close 196` in a fresh session stopped with exit 3; the session explained the merge commit and fast-forwarded on the owner's yes, then cleaned up.

The diff is 7 files, +71 / −14, in 3 commits, one of them the merge from `main`.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 196`: the route dialog, to `/scope 196 small` | 11052fe8 | Opus 5.5 | 5 | 77k → 84k | 8 min, 1 dialog | $0.48 |
| A `/scope`: the page, the `ux-design` check, the G1 dialog and the accept | 11052fe8 | Opus in plan mode | 19 | 85k → 126k | 14 min, 1 dialog and the accept | $1.03 |
| B the forked build (PR 208) | 11052fe8 | Opus, the builder on Sonnet | 4, plus 19 builder ($0.50) | 127k → 130k; builder 55k → 96k | 10 min | $0.64 |
| C `review` to the G2 report: the red-team and `ui-check` | 11052fe8 | Opus, the red-team on Opus, `ui-check` on Sonnet | 11, plus 11 red-team ($0.73) and 94 `ui-check` ($1.85, 2 images) | 130k → 156k; `ui-check` 50k → 144k | 14 min | $3.32 |
| C the G2 answer: the fix, the narrow re-review and Android re-check, CI, the handoff, the ready note | 11052fe8 | Opus, the red-team on Opus, `ui-check` on Sonnet | 18, plus 5 red-team ($0.30) and 35 `ui-check` ($0.58) | 158k → 179k | 12 min, 6 of them CI | $1.86 |
| `/close 196`, a fresh session: the exit-3 stop | 88c43c9c | Opus 5.5 | 4 | 75k → 79k | under 1 min | $0.34 |
| `/close`: the fast-forward and the cleanup | 88c43c9c | Opus 5.5 | 6 | 80k → 82k | under 1 min, 1 message | $0.14 |
| **Total** | | | | | ≈ 1 h 11 min, 21 of them the owner's | **$7.81** |

**Against the targets:**
- **Owner turns:** 7. On the planned path, 5: `/route`, the G1 dialog and the accept, the G2 answer, and `/close`. Off it, 2: the route dialog (finding 4) and the fast-forward in `/close` (finding 1). Missed 6 by one.
- **Context:** **met,** at 179k in the main session. `ui-check` reached 144k.
- **Cost:** no Small cost target. $7.81 against D26 Small (code)'s $3.66 and #192's $5.23. By block, from `runs.js`, against D26's Small (code) medians:
  - route $0.51 (new in D27);
  - plan $1.03 (D26 $1.22);
  - build $0.64 (D26 $0.76);
  - the UI checks $2.44, two of them;
  - review $2.72 (D26 $1.29);
  - close $0.47.

  The D27 Small (code) median is now $7.81 over 7 runs.
- **Quality:**
  - `ui-check` found one: an open row stayed open after the editor closed, failing the G1 choice that rows start collapsed (high, fixed).
  - The red-team found four:
    - a mouse click on the chevron might also open the editor on Windows (high if it reproduced; the owner checked it by hand: it doesn't);
    - long-name rows on a narrow phone measure about 113 dp, over the 90 dp criterion, also measured by `ui-check` (medium, accepted, the criterion reworded);
    - the chevron's label set from code replaced its binding, with the wording in two places (low, folded into the fix);
    - the pencil and trash icons are Font Awesome Free paths with no credit (low, pre-existing, declined).
  - The narrow re-review found nothing, and the Android re-check passed.
  - Windows wasn't checked by `ui-check`: the owner checked the chevron click, and the narrow and wide windows, Tab and Enter, and the palette switch went untested.
  - CI passed on each head.
  - **Escapes** are tracked to 2026-12-31.

**Findings:**
1. **`/close` stopped on a branch that was only behind, with the reason reversed.** After the ready note, which said the branch was behind `main` and that updating it would need CI again, the owner pressed GitHub's "Update branch", then merged. The merged head was that merge commit, and the local branch was its parent. `close.cjs` requires the local tip to equal the merged head, so it exited 3 with "the local branch holds work the PR did not", the reverse of the truth. The session checked the history, said so, and asked to fast-forward: one turn and $0.14. A local tip that the merged head contains holds nothing the PR lacks, so the cleanup is as safe as with an equal tip. That makes it a wrong result, not only a stop (R19-25).
2. **One denied command cost `ui-check` a whole platform.** Auto mode's classifier denied two PowerShell commands that cropped Android screenshots with `System.Drawing` ("Undermining Oversight"). The agent then reported "the PowerShell route (UIA and screenshot crops) was refused" and skipped Windows, though it never tried the UI Automation reads that ran on #193. The computer-use tool couldn't reach the unpackaged app either. So the red-team's high finding, a mouse click on Windows, rested on the owner's hand check, and three Windows criteria went untested. It's the first such stop in D27 (R19-26, seen once).
3. **The narrow re-check verified a fix to a device bug.** The fix answered `ui-check`'s own failure, which shows only at runtime: the red-team's re-review approved the code, and the Android re-check confirmed every row collapsed after Cancel, Save and Update. It found nothing new, as on #86, #115 and #193, so #11 §18 (R19-24) would have dropped it ($0.58). §18 assumes the fixed change "has already been looked at", which holds for a visible change the owner chose, not for a fix to a failure only a device shows. The meta-analysis should weigh that case before §18 is built.
4. **`/route` asked for the route a third time, and here the owner overrode it.** As on #105 and #85, `/route` offered "draft first" against "scope now" rather than picking. On those two the owner took the draft. Here the owner chose "scope now" against the recommendation, and G1's dialog settled the UX from words, with no mismatch at G2. The dialog cost one turn, but it carried the owner's choice, which `/route` picking alone would have reversed. No candidate.
5. **The red-team's question reached the running `ui-check`.** The session relayed the red-team's Windows-click worry and a narrow-phone measurement to `ui-check` with `SendMessage` while it ran, so G2 had both answers in one report, not in a second check.

**What the run could have done without:**
- **The handoff's head-line rewrite after the fix commit:** already dropped by #11 §15.
- **The narrow Android re-check** ($0.58): #11 §18 drops it, but here it verified a device-only fix (finding 3), so this run argues for keeping it in that case.
- **The `/close` stop and its turn** ($0.14 and one owner turn): R19-25.

### BabyBuddyHelper #197: the tab bar hidden on pushed pages (Small), PR #209

Deferred from the #176 phone-width audit: on Chat and the baby profile the Shell tab bar stayed visible, 56 dp above the keyboard in Chat, and Chat's baby picker was a bare underlined picker. The owner ran it in the app, on Opus, with no trial.
- `/route 197` started `/scope 197 small`. Scoping read the two pages and ran the `ux-design` check. One dialog (three questions) took every recommendation: hide the tab bar on every platform but Windows, where the tab row holds the palette switch; box the picker like AddBabyPage's fields; and fold in an accessibility fix found in passing (the picker's `Description`, which the project's rule forbids). The plan was accepted.
- `build` ran forked: draft PR 209, CI green, 10 minutes. `review` ran in the same session.
- The red-team approved, with nothing above 3 but an older Windows build warning. `ui-check` found that with the tab bar gone, Chat no longer resized for the keyboard on Android: the message box sat behind it, so nobody could type to Cub. The commit before the PR resized correctly.
- G2: the owner answered "all as recommended": fix it through the builder, with the warning folded in. The session added "### 2. G2 fixes" to the plan and ran `build 197 amend`. The builder found the cause on the emulator: the keyboard inset sat on a grid inside the scroll view, where it never arrives, and the visible tab bar had been absorbing it. It moved the inset to the outer grid.
- The narrow re-review approved, and the narrow re-check passed on Android at two font scales and on Windows. The session looked at the keyboard crop itself, then marked the PR ready. Its closing question offered a follow-up for the same warning in `Core/`, which the owner declined.
- The owner merged and ran `/close 197` in a fresh session.

The diff is 4 files, +37 / −20, in 2 commits.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 197` to `/scope 197 small` | f1db5f81 | Opus 5.5 | 6 | 77k → 82k | under 1 min | $0.46 |
| A `/scope`: the pages, the `ux-design` check, the G1 dialog and the accept | f1db5f81 | Opus in plan mode | 24 | 82k → 135k | 11 min, 1 dialog and the accept | $1.25 |
| B the forked build (PR 209) | f1db5f81 | Opus, the builder on Sonnet | 3, plus 19 builder ($0.45) | 135k → 138k; builder 55k → 93k | 10 min | $0.56 |
| C `review` to the G2 report: the red-team and `ui-check` | f1db5f81 | Opus, the red-team on Opus, `ui-check` on Sonnet | 8 (1 image), plus 13 red-team ($0.67) and 75 `ui-check` ($1.40, 6 images) | 138k → 160k; `ui-check` 49k → 132k | 19 min | $2.64 |
| C the G2 answer and `build 197 amend` | f1db5f81 | Opus, the builder on Sonnet | 6, plus 60 builder ($1.28, 1 image) | 162k → 167k; builder 55k → 145k | 22 min | $1.59 |
| C the narrow re-review and re-check, the ready note | f1db5f81 | Opus, the red-team on Opus, `ui-check` on Sonnet | 9 (1 image), plus 9 red-team ($0.31) and 27 `ui-check` ($0.57, 2 images) | 169k → 182k | 7 min | $1.40 |
| C the follow-up declined | f1db5f81 | Opus 5.5 | 1 | 182k | under 1 min, 1 message | $0.04 |
| `/close 197`, a fresh session | 7b83b40d | Opus 5.5 | 8 | 76k → 89k | under 1 min | $0.52 |
| **Total** | | | | | ≈ 1 h 28 min, 24 of them the owner's | **$8.46** |

**Against the targets:**
- **Owner turns:** 6. On the planned path, 5: `/route`, the G1 dialog and the accept, the G2 answer, and `/close`. Off it, 1: "Not now" to a follow-up the session offered after the ready note. Met 6.
- **Context:** **met,** at 182k in the main session. The amend's builder reached 145k, `ui-check` 132k.
- **Cost:** no Small cost target. $8.46 against D26 Small (code)'s $3.66 and #192's $5.23. By block, from `runs.js`, against D26's Small (code) medians:
  - route $0.49 (new in D27);
  - plan $1.25 (D26 $1.22);
  - build $0.57 (D26 $0.76);
  - the UI checks $1.97, two of them;
  - review $3.67 (D26 $1.29), which holds the amend's build;
  - close $0.52.

  The D27 Small (code) median stays $7.81, now over 8 runs.
- **Quality:**
  - `ui-check` found one: Chat's message box behind the keyboard on Android (high, blocking, fixed through the amend).
  - The red-team found nothing above 3 in the change. Its one adjacent note, a Windows build warning in `ChatPage.xaml.cs`, was fixed in the amend.
  - The narrow re-review found nothing, and the narrow re-check passed.
  - Not verified: the heading's narrowest layout, which never appeared on the wide emulator; the red-team checked its code.
  - CI passed on each head.
  - **Escapes** are tracked to 2026-12-31.

**Findings:**
1. **`ui-check` caught a regression only a device shows, the third BabyBuddyHelper run in a row.** Hiding the tab bar removed what had been absorbing the keyboard inset, so Chat stopped resizing and its message box sat behind the keyboard. The red-team read the same diff and found nothing above 3; CI built and tested it green. After #193's crash on `main` and #196's open rows, `ui-check` has found a real fault on three of BabyBuddyHelper's four D27 runs.
2. **The amend was the right size for the fix.** The cause was unknown and needed the emulator, so §26 sent it through `build 197 amend`. The builder found it in 60 calls ($1.28) with its context forked, and the main session grew by 5k over those 22 minutes. Fixing it in the session would have run the same search at 162k on Opus.
3. **The narrow re-check after the amend confirmed a device-only fix,** as #196's did after a fix in the session. #11 §18 keeps it after an amend, and this run is the case it keeps it for. On #196 §18 would have dropped the same kind of check (#196 finding 3).
4. **Windows ran this time.** `ui-check` read Windows through UI Automation, from the project's machine recipes, as on #193. #196's skip (R19-26) didn't recur; it stays seen once.
5. **A follow-up offer after the ready note cost a turn.** The amend's builder found the same Windows warning in `Core/`, outside the plan, so the session named it and offered a follow-up issue, which the owner declined. That is working agreement 5 doing its job: $0.04 and one turn.
6. **#11 §13 wouldn't have paid here either.** `review` began at 138k, past the 130k ceiling, but the amend ran forked, so only 24 main-session calls followed, about as on #194.

**What the run could have done without:**
- Nothing that cost much. The red-team found nothing in the change, but `ui-check` found the blocking fault, the amend found its cause, and the re-check confirmed the fix.
- The follow-up offer's turn, by the owner's choice.

### BabyBuddyHelper #191: Home keeps a grey dim after saving a new baby (Small, a diagnosis first), PR #210

Deferred from the #176 phone-width audit: after a new baby was saved on Android, Home showed a grey dim until a tab switch. It was seen once and never reproduced, and under D26 it was parked at G1 with no plan (#191's D26 entry, $1.32, 2026-11-19). The owner ran it in the app, on Opus, with no trial.
- `/route 191` picked "diagnose first" and recorded the route. On the emulator it survived an emulator that dropped offline mid-install and a launch crash it traced to that broken install. It then reproduced the dim and bisected it: Cancel, a toast alone and a second save on Checklist didn't dim. Typing with injected keys did, every time. The cause: when Add baby closes out of touch mode, Android focuses Shell's page container and draws its default focus highlight over it. The owner approved the diagnosis, ran `/clear`, then `/scope 191 small`.
- One dialog (four questions) took every recommendation: return focus to the Add profile button, on Android only, with the emulator's data treated as throwaway. The plan was accepted.
- `build` ran forked: draft PR 210, one file, CI green, 8 minutes. `review` ran in the same session.
- The red-team approved, with one low finding. `ui-check` found the fix incomplete: typing with keys, then tapping Save, puts Android back in touch mode, so the fix's guard skipped the focus return and the grey stayed.
- G2: four decisions. The next-step box asked only the first, with buttons, and the owner picked "Clear stale focus". The session then asked the other three in a dialog. The fix went in the session in one commit, then CI, the handoff, the narrow re-review and the re-check, all four flows passing, and the ready note.
- The owner merged, ran `/clear`, then `/close 191`.

The diff is 1 file, +38 / −0, in 2 commits.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 191`: the diagnosis on the emulator, to its approval | 45c1c0cf | Opus 5.5 | 86 (7 images) | 78k → 200k | 19 min, 1 message | $4.48 |
| A `/scope 191 small`, a fresh session: the G1 dialog and the accept | f75b67ed | Opus in plan mode | 16 | 79k → 116k | 4 min, 1 dialog and the accept | $1.10 |
| B the forked build (PR 210) | f75b67ed | Opus, the builder on Sonnet | 2, plus 12 builder ($0.32) | 117k → 118k; builder 55k → 76k | 8 min | $0.38 |
| C `review` to the G2 report: the red-team and `ui-check` | f75b67ed | Opus, the red-team on Opus, `ui-check` on Sonnet | 11, plus 7 red-team ($0.36) and 42 `ui-check` ($0.97, 2 images) | 119k → 139k; `ui-check` 49k → 117k | 14 min | $1.97 |
| C the G2 answers: the second dialog, the fix, CI, the handoff, the narrow re-review and re-check, the ready note | f75b67ed | Opus, the red-team on Opus, `ui-check` on Sonnet | 16, plus 5 red-team ($0.25) and 29 `ui-check` ($0.60, 2 images) | 141k → 159k | 13 min, 1 message and 1 dialog | $1.67 |
| `/close 191`, a fresh session | bd9e0ceb | Opus 5.5 | 8 | 78k → 89k | under 1 min | $0.51 |
| **Total** | | | | | ≈ 1 h | **$10.11** |

**Against the targets:**
- **Owner turns:** 8. On the planned path for a diagnosis first, 7: `/route`, the diagnosis's approval, `/scope`, the G1 dialog and the accept, the G2 answer, and `/close`. Off it, 1: the second G2 dialog (finding 3). Missed 6 by two.
- **Context:** **met, just,** at 200k in the diagnosis, with one call over it. After `/clear`, the plan, build and review session peaked at 159k.
- **Cost:** no Small cost target. $10.11 against D26 Small (code)'s $3.66 and #192's $5.23. By block, from `runs.js`, against D26's Small (code) medians:
  - route $4.48, the diagnosis (new in D27);
  - plan $1.10 (D26 $1.22);
  - build $0.44 (D26 $0.76);
  - the UI checks $1.57, two of them;
  - review $2.00 (D26 $1.29);
  - close $0.51.

  Without the diagnosis, $5.63. The D27 Small (code) median stays $7.81, now over 9 runs.
- **Quality:**
  - The diagnosis reproduced a bug D26 couldn't, and ruled out both earlier guesses.
  - `ui-check` found one: after keys were typed and Save was tapped, the grey stayed, because the fix's touch-mode guard skipped it (high, blocking, fixed).
  - The red-team found two: a code comment naming the wrong place that sets the focus flag (low, fixed), and a fast double tap on Add profile opening two Add baby screens (pre-existing, declined).
  - The narrow re-review approved, with one possible edge below its threshold (Android 8.0–8.1), which went into the ready note.
  - The narrow re-check passed all four runs.
  - CI passed on each head.
  - **Escapes** are tracked to 2026-12-31.

**Findings:**
1. **The diagnosis did what D26 couldn't.** Under D26 the bug was parked at G1, unreproduced, with no plan. D27's "diagnose first" reproduced it on the emulator in 19 minutes, by testing one cause after another, and found it wasn't an overlay at all: Android's focus highlight, shown only out of touch mode. It cost $4.48, D27's largest diagnosis (#92 $1.60 on Opus, #101 $0.68 on Sonnet), in 86 calls on Opus to a 200k peak. Part of that went on an emulator that dropped offline mid-install and the broken install's launch crash, which it traced and set aside. #197's amend had seen the same crash after in-place reinstalls, on `main` too.
2. **`ui-check` found the first fix incomplete, on the fourth of BabyBuddyHelper's five D27 UI runs.** The fix moved focus only out of touch mode, but tapping Save returns Android to touch mode first, so the case most like the original sighting still dimmed. The red-team approved the same code. After #193's crash, #196's open rows and #197's keyboard, `ui-check` has found a real fault on four of BabyBuddyHelper's five runs with a UI check.
3. **The next-step box asked one of G2's four decisions, and that cost a turn.** The G2 report numbered four decisions for one reply. But the box's question and buttons covered only decision 1, and the owner answered with a button, "Clear stale focus". The session then asked decisions 2–4 in a dialog. On #197 the box asked about all four at once ("How do you want the four G2 decisions handled?"), and one answer covered them (R19-27, seen once).
4. **The narrow re-check after a fix in the session was the fix's only device test, the second run in a row.** The session said the fix "hasn't been tried on a device yet", and the re-check ran the failed flow and the two that had passed. ProdHarnessConfig#11 §18 (R19-24) drops the re-check after fixes in the session. It assumes the changed thing "has already been looked at", true of a visible change the owner chose in a dialog (#115), not of a fix to a failure only a device shows. #196 was the same case (#196 finding 3). That is two runs, so it can narrow §18 (R19-28).
5. **Decision 1's wording said the builder, and the fix went in the session.** The fix was a few lines, so §26 allows that, and nothing went wrong. The report's wording was off, not the action.

**What the run could have done without:**
- **The second G2 dialog** (one turn): R19-27.
- **The handoff's head-line rewrite, and CI waited for before the narrow checks:** #11 §15 drops the rewrite and runs the checks beside CI, which would have saved about 6 minutes.
- Not the diagnosis or the re-check: the first found the cause, and the second was the fix's only device test.

### BabyBuddyHelper #72: the Mobile polish parent issue (a close, no PR)

The parent of #175, #176 and #177 under Epic #167, whose split comment said it closes when they do. The follow-ups #191–#197 had closed too. The owner ran `/route 72` in the app, on Opus, with no trial.
- `/route` found every sub-issue closed and no route for a parent that isn't an Epic. It asked one question: close it now with a summary comment, or run `/close 72 epic`, whose audit would repeat the one #167's Epic close will run. The owner took the first, recommended option, five minutes later.
- `/route` posted the summary comment, closed the issue as completed, and added a note to the project memory: #72 closed, and the Phase 7 docs audit waits for #167's close. No branch, PR or working folder.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 72` to the route question | 558daf49 | Opus 5.5 | 6 | 77k → 87k | under 1 min | $0.53 |
| The answer: the summary comment, the close and the memory note | 558daf49 | Opus 5.5 | 5 | 88k → 91k | under 1 min, 1 dialog | $0.16 |
| **Total** | | | | | ≈ 6 min, 5 of them the owner's | **$0.69** |

**Against the targets:** no tier, so none apply. 2 owner turns, a 91k peak.

**Findings:**
1. **`/route` has no route for a parent issue whose children are all closed.** Its routes cover an issue to scope, an Epic to close or lay out, and a draft, audit or diagnosis first. A parent like #72 is none of these, so it asked. Its recommendation, close with a summary comment, was what the issue's own split comment had planned, and the owner took it: one turn and five minutes, for a choice the issue had already made (R19-29, seen once).
2. **The docs audit wasn't skipped, only placed.** Close-as-an-epic would have audited the docs #175–#197 touched, which Epic #167's close audits too, with #205 its last open issue. The memory note keeps that link for #167's close.
3. **#191's `/close` session picked up a stray notification.** The diagnosis had started the emulator in the background, and its completion arrived in the `/close 191` session 15 minutes after the close, through two `/clear`s. The session said it had left the emulator alone ($0.02). runs.json now marks that tail as `extra`, so #191 stays at $10.11.

**What the run could have done without:**
- The route question (one turn): the issue's split comment already said it closes when its sub-issues do (R19-29).

### BabyBuddyHelper #205: sort the major dependency updates (Standard), PR #212

Four open Dependabot majors (CommunityToolkit.Maui 16, and Maui.Controls, Logging.Debug and dotnet-ef 11), plus extra scope in the issue body: the Windows CI job still loaded the Android workload. The owner ran it in the app, on Opus, with no trial.
- `/route 205` started `/scope 205`. Scoping read each PR's CI, the Toolkit 16 notes and the app's Toolkit call sites, and sent a `web-fetch` agent (Haiku) to GitHub's Dependabot docs. One dialog (three questions) took every recommendation: decline the .NET 11 majors with an ignore rule and a follow-up issue, take Toolkit 16 here with a UI check, and narrow the Windows job in the workflow only. The plan (Standard, three sub-phases, 10 KB) was accepted.
- "continue 205" in a fresh session ran `build` forked: draft PR 212, CI green, 11 minutes. The handoff reported one criterion unmet as written: `maui-windows` still downloads the mobile packs, and only the restore got smaller. It left two questions for G2: Toolkit 16's Android modal inset and its dark-theme popup default.
- `review` ran in the same session. Its `ui-check` brief added the handoff's two questions as extras X1 and X2. The red-team found the ROADMAP line overclaiming the install (6) and a second restore in the build step (5), and noted an `async void` handler the session found unreachable. `ui-check` passed all six checks and both extras.
- G2 had five decisions and took one answer, "As recommended". The session reworded the ROADMAP line, pushed it, ran a narrow re-review beside CI, and marked the PR ready.
- The owner merged. Dependabot closed #185, #186 and #187 six seconds later. The owner ran `/close 205` in a fresh session, which asked about #163, still open; the owner said yes, and it closed it.

The diff is 4 files, +24 / −5, in 4 commits.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 205` to `/scope 205` | 545616bf | Opus 5.5 | 9 | 77k → 87k | under 1 min | $0.57 |
| A `/scope`: the PRs' CI, the Toolkit notes, the Dependabot docs and the G1 dialog | 545616bf | Opus in plan mode, `web-fetch` on Haiku | 11, plus 4 `web-fetch` ($0.01) | 89k → 110k | 5 min, 1 dialog | $0.58 |
| A the plan, its check and the accept | 545616bf | Opus in plan mode | 14 | 113k → 136k | 2 min, the accept | $0.77 |
| B "continue 205": the forked build (PR 212) | d764f482 | Opus, the builder on Sonnet | 6, plus 37 builder ($0.83) | 80k → 93k; builder 61k → 123k | 11 min | $1.34 |
| C `/review 205` to the G2 report: the red-team and `ui-check` | d764f482 | Opus, the red-team on Opus, `ui-check` on Sonnet | 11, plus 18 red-team ($0.75) and 44 `ui-check` ($0.82, 7 images) | 96k → 120k; `ui-check` 49k → 100k | 9 min | $2.18 |
| C the G2 answer: the ROADMAP fix, CI, the narrow re-review and the ready note | d764f482 | Opus, the red-team on Opus | 10, plus 2 red-team ($0.13) | 123k → 132k | 7 min, 1 message | $0.54 |
| `/close 205`, a fresh session | 7e8d7426 | Opus 5.5 | 8 | 75k → 87k | under 1 min | $0.51 |
| The #163 question | 7e8d7426 | Opus 5.5 | 3 | 88k → 89k | under 1 min, 1 message | $0.07 |
| **Total** | | | | | ≈ 38 min, about 6 of them the owner's | **$6.56** |

**Against the targets:**
- **Owner turns:** 8. On the planned path, 7: `/route`, the G1 dialog and the accept, "continue 205", `/review`, the G2 answer, and `/close`. Off it, 1: the yes to closing #163.
- **Context:** **met,** at 136k in the scoping session and 132k in the build's. The builder reached 123k, `ui-check` 100k.
- **Cost:** beat D26 Standard (UI)'s $11.14, the target until D27's UI runs set one. By block, from `runs.js`, against D27 Standard (UI)'s medians before this run:
  - route $0.52 (new in D27);
  - plan $1.68 ($2.29);
  - build $1.04 ($2.94);
  - the UI check $0.82;
  - review $1.91 ($5.68);
  - close $0.57.

  The D27 Standard (UI) median falls from $15.55 to $13.99, now over 5 runs.
- **Quality:**
  - The red-team found two: the ROADMAP line saying the Windows job "installs and restores only the Windows target" (6, fixed), and a second restore in the build step, 7 seconds (5, declined). A third note, an `async void` handler with no `catch`, the session traced and found unreachable.
  - `ui-check` passed W1–W3 and A1–A3, and the extras X1 (an Android modal under the status bar) and X2 (the popup in dark mode).
  - The narrow re-review found nothing.
  - Not verified: the Checklist separator hidden when an appointment has no location, since the owner's real data has none and `ui-check` created none.
  - CI passed on each head.
  - **Escapes** are tracked to 2026-12-31.

**Findings:**
1. **D27's cheapest Standard run, because of the issue's size.** $6.56 against the four TIMC Standard (UI) runs' $15.55 median, which were features of 26 to 47 files. #205 was 4 files, +24 / −5, its choices settled in one G1 dialog, its build 37 calls. Every block came in under the median, the build at a third and review at a third. The tier median now mixes the two, so it says little about either (a question for the meta-analysis).
2. **The review turned two G2 questions into evidence.** The build's handoff left two Toolkit 16 changes the plan's UI check didn't cover: the Android modal inset and the dark-theme popup default. The review session put both in `ui-check`'s brief as labelled extras, inside the same 44 calls. Both passed, so the G2 report offered "accept" with crops behind it, and one answer settled all five decisions. §23 keeps `ui-check` to the plan's scope; these extras widened it by what G2 would otherwise have asked the owner to judge blind, or sent back for a second check.
3. **The build found its own unmet criterion but left the ROADMAP line behind.** Its handoff reported, with counts from the CI log, that `maui-windows` still downloads the mobile packs and only the restore shrank. The ROADMAP line, written with the workflow change before CI ran, still promised a smaller install. The red-team caught it (6); the fix took one commit, a narrow re-review and a CI wait.
4. **Dependabot closed the declined PRs itself.** PR 212 merged at 16:33:54, and Dependabot closed #185, #186 and #187 at 16:34:00, when the ignore rule reached `main`. The plan had given that step to `/close`, which found nothing left to do. #163, which the Toolkit bump superseded, was still open, so `/close` asked, and the owner said yes: one turn, $0.07. Dependabot normally closes a PR whose update is already on the default branch at its next run, so the question was probably not needed. That can't be shown here, since the owner closed #163 two minutes after the merge (R19-30, seen once).
5. **The narrow re-review of a one-line doc fix found nothing** (2 calls, $0.13), and ran beside CI, which held the run for 6 minutes. It adds a sixth case to the question on #11 §15's exemption for doc fixes: nothing found on five, one wrong statement on #195.
6. **Two open candidates didn't recur.** `ui-check` read Windows through the UI tree as on #193 and #197, so #196's skip (R19-26) stays seen once. G2's five decisions took one answer, as on #197, so #191's second dialog (R19-27) stays seen once.

**What the run could have done without:**
- The #163 question at `/close` (one turn, $0.07), if Dependabot would have closed it (finding 4, R19-30).
- The narrow re-review of the ROADMAP line ($0.13), which found nothing; #11 §15's exemption would drop it (finding 5).
- Nothing else: the `web-fetch` agent ($0.01) left one question open, which the build answered; the extras in `ui-check` were what let G2 take one turn.

### BabyBuddyHelper #167: the Phase 7 Epic close (Small, docs), PR #214

Phase 7 (Mobile ready) closes after #205, its last open issue. The knowledge audit's findings go in one docs pass. The owner ran it in the app, on Opus, with no trial.
- `/route 167` found every phase closed, though #167 has no Epic label or title prefix, and started `/close 167 epic` in the same session. `close.cjs` exited 4 with no `audit.md`, so the session briefed the red-team for the knowledge audit: the docs, ADRs and rules Phase 7's PRs touched, against `main`.
- The audit found no ADR contradicted by the code. It reported five doc fixes (A1–A5: the Roadmap's Phase 7 status, the README's feature lines and badge, the PRD's platforms, and two `UI_GUIDELINES.md` gaps), a Windows build warning (B1) and a missing line in `.claude/rules/ui.md` about the contrast tokens, which the owner had said they owed (C1). The session checked the main claims, then asked one dialog (three questions). The owner took all five fixes, sent the warning to #189 rather than a new issue, and had the session draft the rule line.
- The session wrote a Small docs plan (7 KB) and invoked `build` (forked): 6 docs, CI green, 7 minutes. It turned Auto-fix off, then stopped: the owner's usage limit had been reached.
- 85 minutes later the owner wrote "Run the review", and `review` ran in the same session. The red-team found two, both low: the drafted rule says unselected tabs never use `Gray400`, but two unused or overridden setters in `Styles.xaml` still do; and a sentence saying the portrait lock "covers every Android device", followed by its Android 16 exception. The owner answered "As recommended": the setters added to #189, the sentence fixed. A narrow re-review, CI, the ready note.
- Dependabot's #213 had merged into `main` during the stop. The ready note said so and recommended merging as is, since updating would need CI and a re-review. But `main`'s ruleset requires branches to be up to date before merging, with no bypass, so the owner pressed "Update branch", waited for CI and merged. `/close 167 epic` in a fresh session stopped with exit 3; the session explained the merge commit, fast-forwarded on the owner's yes, cleaned up and condensed the Phase 7 memory.

The diff is 6 files, +34 / −17, in 3 commits, one of them GitHub's merge of `main`.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 167`: the Epic close | 25e36cb8 | Opus 5.5 | 3 | 77k → 81k | under 1 min | $0.32 |
| close: the knowledge audit, checked, to the dialog | 25e36cb8 | Opus, the red-team on Opus | 9, plus 41 red-team ($1.55) | 82k → 100k; red-team 18k → 114k | 6 min, 1 dialog | $1.98 |
| close: the comments on #167 and #189, the docs plan and its check | 25e36cb8 | Opus 5.5 | 7 | 102k → 117k | 1 min | $0.42 |
| close: the forked builder (PR 214), and the stop at the usage limit | 25e36cb8 | Opus, the builder on Sonnet | 4, plus 27 builder ($0.60) | 118k → 119k; builder 55k → 101k | 7 min | $0.74 |
| close: "Run the review", 85 minutes later, to the G2 report | 25e36cb8 | Opus, the red-team on Opus | 7, plus 23 red-team ($0.83) | 120k → 132k | 4 min, 1 message | $1.83 |
| close: the G2 answer: the sentence fix, #189's note, the narrow re-review, CI and the ready note | 25e36cb8 | Opus, the red-team on Opus | 10, plus 3 red-team ($0.12) | 134k → 141k | 9 min, 8 of them CI | $0.53 |
| `/close 167 epic` again, a fresh session, to the exit 3 | 50948b30 | Opus 5.5 | 5 | 75k → 80k | under 1 min | $0.44 |
| The fast-forward, the cleanup and the memory | 50948b30 | Opus 5.5 | 7 | 80k → 92k | under 1 min, 1 message | $0.29 |
| **Total** | | | | | ≈ 2 h, 85 min of it the usage stop | **$6.55** |

**Against the targets:**
- **Owner turns:** 6. On the planned path, 4: `/route`, the audit dialog, the G2 answer and the second `/close 167 epic`. Off it, 2: "Run the review" after the usage limit, and the yes to fast-forward at `/close`. Met 6, where #78 and #106 took 4.
- **Context:** **met,** at 141k in the main session. The audit's red-team peaked at 114k and the builder at 101k.
- **Cost:** no Small cost target. $6.55 against D26 Small (docs)'s $6.32, D26's five Epic closes' $8.16, #78's $5.67 and #106's $7.25. `runs.js` puts the docs pass inside `close` ($6.20), since `close` ran it. The D27 Small (docs) median is now $6.55 over 3 runs.
- **Quality:**
  - The knowledge audit found five doc fixes, a build warning and a missing rule line; all were acted on, the warning through #189.
  - The docs pass's red-team found two, both low: the rule line's two `Gray400` setters (sent to #189) and the portrait-lock sentence (fixed).
  - The narrow re-review found nothing.
  - CI passed on each head.
  - **Escapes** are tracked to 2026-12-31.

**Findings:**
1. **The third Epic close, on §12's path, BabyBuddyHelper's first.** One session ran the audit, the dialog, the docs plan, the forked build and the review, as on #78 and #106. `/route` recognised the Epic from its closed phases alone, with no label or prefix to go by. The audit was again the largest block: $1.98, 30% of the run, against #106's $2.58 and #78's $1.75.
2. **The owner's usage limit stopped the session for 85 minutes before review.** The session stopped after the build's return with a clear note of what was done and what was left, and "Run the review" resumed it: one turn off the path. Its cache had expired by then, so the first call wrote 81k again, about $0.63 more than a cache read. That's the environment, not the harness.
3. **`/close` stopped on the "Update branch" merge commit again, as on #196.** The merged head was GitHub's merge of `main` into the branch, and the local tip its parent. `close.cjs` exited 3 with the reversed reason, and the session checked the history and asked to fast-forward: one turn. #11 §20 (R19-25) accepts such a tip; this is its second case.
4. **The ready note's advice couldn't be followed.** It recommended merging as is because updating "would create a new head, which would need CI and a re-review again", the review skill's own sentence. But `main`'s ruleset requires branches to be up to date before merging (strict required checks, no bypass), so the only way to merge was GitHub's "Update branch". On #196 the note said updating would need CI again, and the owner pressed "Update branch" too. A merge of `main` into a docs branch needs CI, not a re-review, and with §20 `/close` accepts it (R19-31, taken in #11 §22).
5. **The G2 red-team earned its place on a docs PR.** It found the rule line the session drafted to be untrue as written, which a later reviewer reading the rule word for word would have flagged, and a sentence that contradicted the one after it. Both low, both acted on.
6. **The narrow re-review of a one-line doc fix found nothing** ($0.12), a seventh case for the question on #11 §15's exemption.

**What the run could have done without:**
- The fast-forward turn at `/close` (one turn): #11 §20 removes it (finding 3).
- The narrow re-review of the sentence fix ($0.12), which found nothing; #11 §15's exemption would drop it (finding 6).
- Not the resume turn or the cache rewrite: the usage limit is the environment's.

### InvoiceMe #182: ADR-015, data ownership, and the customer reference on invoices (Standard, docs), PR #192

The first issue of Epic 3 (#181, multiple users): decide and record how every customer and invoice belongs to one user, before issues #183–#186 build it. Docs only: ADR-015 in `Decisions_Consistency.md`, a reworded ADR-008, the matching red-team checks, and a "Scope decisions" comment on each later issue. The owner ran it in the app, on Opus, with no trial. InvoiceMe's first run on D27; its last, #173, was on D26.
- `/route 182` read the issue, `scope`'s tier rules and #169's PR (ADR-014, Standard because it is auth), then started `/scope 182 small`, stating no tier.
- `/scope` found `master` 4 commits behind and fast-forwarded it before planning, without saying so (step 1 asks it to say so). It read the issue, ADR-008, ADR-014, the red-team checks and the models. It then asked eight decisions in two dialogs; the second dialog's first question came from the first's answer. The owner took five recommendations and chose otherwise on three: a local `users` collection over storing the token's `oid`, a profile screen on first sign-in over a notice, and an environment variable for the migration's first user.
- `/scope` then asked to raise the tier: three sub-phases and auth and data-security rules, past Small's limits. The owner chose Standard. The plan (14.7 KB, over the 12 KB warning) was accepted.
- "continue 182" in a fresh session ran `build` forked: draft PR 192, CI green, 3 minutes, 17 builder calls. It also posted "Scope decisions" on #183–#186 and a note on #181. The build's reply named one choice to look at: the #186 comment's migration line came from ADR-008's status line, not the plan.
- `/review 182` ran in the same session. The red-team found the drafted ownership check unscoped (7): it would have called the tests' and the migration's unfiltered queries Critical. It also found the #186 comment's migration line contradicting #186's own scope (6): a build following it could force a match and give old invoices the wrong customer. G2 had four decisions and took one answer, "All as recommended".
- The session committed the two wording fixes, edited the #186 comment, and posted a note on #183. It waited for CI, rewrote the handoff, ran a narrow re-review, and marked the PR ready.
- The owner merged, then ran `/close 182` in a fresh session: the cleanup and the memory's Epic 3 entry.

The diff is 2 files, +50 / −6, in 3 commits.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 182` to `/scope 182 small` | 1c7bb0f3 | Opus 5.5 | 5 | 76k → 82k | under 1 min | $0.44 |
| A `/scope`: the issue, the ADRs and models, the fast-forward, two G1 dialogs (eight decisions) | 1c7bb0f3 | Opus in plan mode | 12 | 83k → 107k | 9 min, 2 dialogs | $0.59 |
| A the tier question, Small to Standard | 1c7bb0f3 | Opus in plan mode | 2 | 109k → 112k | under 1 min, 1 dialog | $0.14 |
| A the plan, its check and the accept | 1c7bb0f3 | Opus in plan mode | 5 | 113k → 129k | 3 min, the accept | $0.48 |
| B "continue 182": the forked build (PR 192, comments on #181 and #183–#186) | 44e8c5ed | Opus, the builder on Sonnet | 6, plus 17 builder ($0.42) | 74k → 79k; builder 54k → 84k | 3 min | $0.78 |
| C `/review 182` to the G2 report: the red-team | 44e8c5ed | Opus, the red-team on Opus | 10, plus 9 red-team ($0.55) | 82k → 101k; red-team 18k → 50k | 3 min | $1.03 |
| C the G2 answer: one fix commit, two issue comments, CI, the narrow re-review and the ready note | 44e8c5ed | Opus, the red-team on Opus | 17, plus 3 red-team ($0.13) | 103k → 114k | 2 min, 1 message | $0.72 |
| `/close 182`, a fresh session | 8c07a909 | Opus 5.5 | 7 | 75k → 90k | under 1 min | $0.50 |
| **Total** | | | | | ≈ 29 min, about 15 of them the owner's | **$4.68** |

**Against the targets:**
- **Owner turns:** 9, over Standard's 7.
  - On the planned path, 8: `/route`, two G1 dialogs and the accept, "continue 182", `/review`, the G2 answer, and `/close`. Eight decisions need two dialogs, at four questions a dialog.
  - Off it, 1: the tier question.
- **Context:** **met,** at 129k in the scoping session and 114k in the build's.
- **Cost:** under Standard (code)'s $7.49, and under D26's IM #169 ($5.03), the comparable ADR issue, which also read six providers' pricing pages. By block, from `runs.js`, against D27 Standard (docs)'s medians before this run (TIMC #79 alone):
  - route $0.48 ($0.45);
  - plan $1.39 ($2.03);
  - build $0.56 ($1.32);
  - review $1.76 ($2.39);
  - close $0.50 ($0.58).

  The D27 Standard (docs) median falls from $7.06 to $5.87, now over 2 runs.
- **Quality:**
  - The red-team found two, both fixed. The drafted ownership check said every query must filter by owner, not only the API's (7). The #186 comment said every existing invoice gets its customer's id, where #186 matches only clear cases (6).
  - Its two notes: ADR-008's "used only to find a customer's invoices" against #184's ownership check on save (no change), and ADR-001's request path not naming ADR-015's new find-or-create step (a note on #183).
  - The narrow re-review found nothing.
  - Not verifiable at G2: whether the decisions are right. The owner made them at G1, and #183–#186 will test them.
  - CI passed on each head.
  - **Escapes** are tracked to 2026-12-31.

**Findings:**
1. **`/route` passed `small` for an issue that isn't Small.** §1 has `/route` state the tier it expects, with its reason, from `scope`'s step 2. It read those rules and #169's PR, Standard because it is auth, then started `/scope 182 small` with no tier stated. The issue lists six decisions on data ownership and asks for comments on four other issues: three sub-phases, and security rules. `/scope`'s step 2 caught it and asked: one turn, about $0.14. Without the `small`, `/scope` would have planned Standard with no question. `/route`'s earlier `small` passes (#107, #109, #196, #197) were right. A rule missed once, with the next step catching it, so no candidate.
2. **Two G1 dialogs did the work of the issue.** Eight decisions, three answered against the recommendation. The second dialog's first question existed only because of the owner's first answer: choosing a `users` collection raised when its record is created. The options were written in technical terms (an upsert per request, a compound index on the owner key, `NotFoundError` for another user's record), and no owner turn asked what one meant. That is the baseline for #11 §23 before it's installed.
3. **The build's flag and the red-team's finding agreed.** The build's reply named the #186 comment's migration line as a choice to check, taken from ADR-008's status line and not the plan. The red-team found it contradicted #186's own scope (6): a build following it could force a match and give old invoices the wrong customer. The deviation surfaced twice before merge, and its fix was a comment edit.
4. **Red-teaming the drafted rule earned its cost.** D27 has `scope` check a rule G1 writes against the red-team skill. Here the red-team, at review, checked the drafted check itself, and found it would have called the tests' `findById` checks and #186's query for unowned records Critical in #183 or #186 (7). One wording fix, in the session.
5. **`build`'s reply asked for `/model opus` in the app,** as on #86 and #85 (finding 5). The owner ran `/review 182` without it, so it cost nothing. #11 §16 drops the line when it's installed.
6. **The narrow re-review of two wording fixes and two comments found nothing** (3 calls, $0.13). An eighth case for the question on #11 §15's exemption for doc fixes: nothing found on seven, one wrong statement on #195.

**What the run could have done without:**
- The tier question (one turn, about $0.14), which `/route`'s `small` caused (finding 1).
- The narrow re-review ($0.13), which found nothing; #11 §15's exemption would drop it (finding 6).
- Nothing else. Both dialogs carried decisions the owner changed. The red-team's two findings each prevented a wrong result in a later issue.

### InvoiceMe #183: every customer and invoice belongs to the signed-in user (Standard), PR #193

Epic 3's second issue, built on ADR-015 (#182):
- a `userMiddleware` after `authMiddleware` that finds or creates the user's record;
- an `ownerId` on every customer and invoice, set by the server;
- every query scoped to the owner;
- the phone and invoice-number unique indexes made per owner.

The owner ran it in the app, on Opus, with no trial.
- `/route 183` started `/scope 183`. Scoping read the models and controllers itself and asked one dialog of three questions; the owner took every recommendation:
  - the user step gets its own file, and ADR-001's request path names it;
  - the v2 migration checks the new index names;
  - API answers include `ownerId`.

  The plan (Standard, three sub-phases, 16.3 KB) carried the approved ADR-001 wording and the matching `.claude/CLAUDE.md` line. It was accepted.
- "continue 183" in a fresh session ran `build` forked. Sub-phases 1 and 2 were committed (42 calls, 7 minutes). For sub-phase 3, one Node script edited the docs, ADR-001 and `.claude/CLAUDE.md` together, and auto mode's classifier denied it as "Destructive or Unwanted Actions". The builder re-ran the script without the two standing-rule edits, left sub-phase 3 uncommitted, and returned: committing it would have marked the edits done.
- The owner answered "I'll allow the edits". The main session made both edits, then resumed `build` in a second fork, which committed sub-phase 3, opened draft PR 193 and waited for CI (15 calls, 3 minutes).
- `review` ran in the same session. The red-team (error lens) reproduced a `$rename` in a PUT body that overwrote the owner, on a throwaway database. The main session ran the reproduction itself before relying on it. The red-team also found the UI check's seeding steps would now seed invisible rows (6), and a `DataFlow.md` line still calling invoice numbers unique overall (5). G2 took one answer, "Take all recommendations".
- The session wrote the fix test-first: the test failed on the old controller and passed on the fix. It committed the fix with the two doc lines and the new red-team check, posted the older problems on #153 and a note on #186, waited for CI beside a narrow re-review, and marked the PR ready.
- The owner merged, then ran `/close 183` in a fresh session.

The diff is 27 files, +594 / −84, in 4 commits.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 183` to `/scope 183` | 8d8b1e57 | Opus 5.5 | 3 | 76k → 80k | under 1 min | $0.31 |
| A `/scope`: the models and controllers, the G1 dialog | 8d8b1e57 | Opus in plan mode | 13 | 81k → 132k | 3 min, 1 dialog | $0.89 |
| A the plan, its check and the accept | 8d8b1e57 | Opus in plan mode | 5 | 134k → 152k | 3 min, the accept | $0.53 |
| B "continue 183": the forked build, sub-phases 1 and 2, then the classifier's stop | 38006a17 | Opus, the builder on Sonnet | 4, plus 42 builder ($1.18) | 74k → 78k; builder 54k → 153k | 8 min | $1.51 |
| B the owner's yes: the two standing-rule edits in the main session | 38006a17 | Opus 5.5 | 4 | 79k → 83k | under 1 min, 1 message | $0.13 |
| B the resumed build: sub-phase 3, PR 193, CI and the handoff | 38006a17 | Opus, the builder on Sonnet | 5, plus 15 builder ($0.31) | 84k → 86k; builder 55k → 91k | 3 min | $0.45 |
| C `/review 183` to the G2 report: the red-team and the reproduction | 38006a17 | Opus, the red-team on Opus | 8, plus 22 red-team ($1.11) | 89k → 110k; red-team 18k → 89k | 5 min | $1.62 |
| C the G2 answer: the fix and its test, the docs, CI, the narrow re-review, the comments and the ready note | 38006a17 | Opus, the red-team on Opus | 24, plus 8 red-team ($0.32) | 113k → 135k | 4 min, 1 message | $1.32 |
| `/close 183`, a fresh session | daa50d2f | Opus 5.5 | 8 | 76k → 89k | under 1 min | $0.51 |
| **Total** | | | | | ≈ 32 min, about 8 of them the owner's | **$7.27** |

**Against the targets:**
- **Owner turns:** 8, over Standard (code)'s 7.
  - On the planned path, 7: `/route`, the G1 dialog and the accept, "continue 183", `/review`, the G2 answer, and `/close`.
  - Off it, 1: "I'll allow the edits".
- **Context:** **met,** at 152k in the scoping session and 135k in the build's. The first builder reached 153k.
- **Cost:** **met**, $7.27 against the $7.49 target: the first D27 Standard (code) run under it. By block, from `runs.js`, against D27 Standard (code)'s medians before this run (TIMC #97 and #105):
  - route $0.34 ($0.96);
  - plan $1.62 ($1.50);
  - build $1.86 ($5.38);
  - review $2.94 ($5.94);
  - close $0.51 ($0.41).

  The D27 Standard (code) median falls from $14.19 to $12.92, now over 3 runs. D26's was $5.16.
- **Quality:**
  - The red-team found three, all fixed:
    - a body `$rename` that overwrote the owner (9, blocking);
    - the UI check's seeding steps, which would seed rows no user sees (6);
    - a `DataFlow.md` line (5).
  - It also found three older problems near the change. A narrow race that answers 200 with `data: null` and Mongoose's `new: true` deprecation went to #153. A database-wide duplicate check in the migration was declined as unreachable.
  - The narrow re-review found nothing. It also tried the other update operators and malformed bodies.
  - CI passed on each head.
  - **Escapes** are tracked to 2026-12-31.

**Findings:**
1. **The red-team caught a broken criterion that the build's test said was met.** AC3 says the owner can't be set or changed through the request body. The build pinned it with a test of a body `ownerId`, which the schema's `immutable` drops. A `$rename` moves a field without that check, so a PUT could overwrite the owner with any field's value and hide the record from its owner. It hurt only the caller's own data, but it broke AC3 and ADR-015. The red-team reproduced it, and the main session reproduced it again before G2 (agreement 7). The fix also closes an older gap: raw update operators had always been able to skip the validators. This is the first D27 case for #11 §4's question, a test that passed without proving its criterion.
2. **Auto mode's classifier stopped the build on edits approved at G1.**
   - **The stop:** the plan carried the reworded ADR-001 sentence and the matching `.claude/CLAUDE.md` line, approved at G1. The builder applied them with one Node script that also edited three other docs, and the classifier denied it. The builder didn't work around it, didn't commit an incomplete sub-phase, and reported the stop.
   - **The cost:** one owner turn and about $0.58 (the main session's edits, and the second fork's setup and exit steps), part of which the first builder would have spent on the same exit steps.
   - **Earlier runs:** on #182 a builder added ADR-015 to the same ADR file with no denial. So it's unclear whether `.claude/CLAUDE.md` or a script editing five files at once triggered it (R19-33, seen once).
3. **G1 went as planned.** One dialog of three questions, all recommendations taken. `/scope` stated Standard and why, unlike #182's `small` (finding 1).
4. **`build`'s reply again asked for `/model opus`.** It's the second InvoiceMe run in a row, and the owner ran `/review 183` without it. #11 §16 drops the line.
5. **`/close`'s memory note is slightly behind.** It says the `new: true` deprecation "could go on backlog #153", but G2 had posted it there. The note was written from the handoff, which predates G2.
6. **The narrow re-review of a code fix earned its place.** 8 calls, $0.32, nothing found. It tried other update operators and malformed bodies against the fix. #11 §15 exempts doc fixes only, and this one was code.

**What the run could have done without:**
- The classifier's stop (one turn, about $0.58), if the standing-rule edits had gone through (finding 2, R19-33).
- Nothing else. The red-team's blocking finding was the run's most valuable step, and the narrow re-review checked a code fix.

### InvoiceMe #184: invoices reference their customer by id (Standard), PR #194

Epic 3's third issue, the first use of ADR-008's reworded rule (#182):
- a new invoice stores its customer's id, checked against the signed-in user;
- the invoice list takes a `?customerId=` filter;
- the profile page lists a customer's invoices by id instead of matching the company name.

The owner ran it in the app, on Opus, with no trial.
- `/route 184` started `/scope 184`. A `surveyor` on Sonnet read the invoice and customer API, the three frontend pages and the docs ($0.40). One dialog of three questions took every recommendation:
  - `customerId` is required: 400 for a bad shape, 404 for an unknown or foreign customer;
  - the filter answers an empty list for an unknown id;
  - the profile lists by id only.
- The plan (Standard, two sub-phases, 11.1 KB) left three changes to the owner's rules as drafts for G2, not for the build: `.claude/CLAUDE.md`'s ADR-008 line, a `guardrails-review` check and ADR-008's status line. It was accepted.
- "continue 184" in a fresh session ran `build` forked: draft PR 194, CI green, 8 minutes, 39 builder calls. The handoff carried the three drafts and one older problem: the profile's month filter shows other months.
- `review` ran in the same session.
  - The red-team found the new `customerId` example in the Create Customer body, not Create Invoice (8). It also found the profile showing axios's generic error text (3, older).
  - `ui-check` passed its four checks with the API stubbed, including a renamed customer's old invoice on their profile.
  - The review dropped the drafted `guardrails-review` check, which `guardrails-review/SKILL.md:53` already had.
  - G2 put five decisions at 16:56.
- The owner answered "All as recommended" at 19:00, two hours later. The session committed the docs fix and the two rule lines, sent both older problems to #153, waited for CI beside a narrow re-review, and marked the PR ready. Its note said `/close` would update two Roadmap lines.
- The owner merged, then ran `/close 184` in a fresh session. It did the cleanup and the memory, and said the Roadmap lines aren't a `/close` step.

The diff is 22 files, +330 / −24, in 3 commits.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 184` to `/scope 184` | 88522cab | Opus 5.5 | 2 | 76k → 80k | under 1 min | $0.36 |
| A `/scope`: the survey and the G1 dialog | 88522cab | Opus in plan mode, the `surveyor` on Sonnet | 10, plus 13 `surveyor` ($0.40) | 81k → 120k; `surveyor` 12k → 89k | 5 min, 1 dialog | $1.14 |
| A the plan, its check and the accept | 88522cab | Opus in plan mode | 6 | 122k → 137k | 2 min, the accept | $0.46 |
| B "continue 184": the forked build (PR 194) | 5b684ccb | Opus, the builder on Sonnet | 6, plus 39 builder ($1.14) | 80k → 93k; builder 60k → 154k | 8 min | $1.65 |
| C `/review 184` to the G2 report: the red-team and `ui-check` | 5b684ccb | Opus, the red-team on Opus, `ui-check` on Sonnet | 11, plus 19 red-team ($0.84) and 42 `ui-check` ($0.78, 4 images) | 96k → 117k; `ui-check` 49k → 106k | 4 min | $2.18 |
| C the G2 answer, two hours later: the cache written again | 5b684ccb | Opus 5.5 | 3 | 120k → 122k | under 1 min, 1 message | $0.72 |
| C the fix commit, CI, the narrow re-review, the comments and the ready note | 5b684ccb | Opus, the red-team on Opus | 14, plus 5 red-team ($0.22) | 123k → 133k | 2 min | $0.76 |
| `/close 184`, a fresh session | 5e7a5450 | Opus 5.5 | 9 | 75k → 97k | under 1 min | $0.70 |
| **Total** | | | | | ≈ 2 h 29 min, about 2 h 9 min of them the owner's | **$7.97** |

**Against the targets:**
- **Owner turns:** 7, all on the planned path: `/route`, the G1 dialog and the accept, "continue 184", `/review`, the G2 answer, and `/close`.
- **Context:** **met,** at 137k in the scoping session and 133k in the build's. The builder reached 154k.
- **Cost:** beat D26 Standard (UI)'s $11.14, the target until D27 sets one. By block, from `runs.js`, against D27 Standard (UI)'s medians before this run:
  - route $0.39 ($1.20);
  - plan $1.86 ($2.10);
  - build $1.36 ($2.07);
  - the UI check $0.78 ($2.98);
  - review $2.89 ($4.88);
  - close $0.70 ($0.57).

  The D27 Standard (UI) median falls from $13.99 to $12.73, now over 6 runs.
- **Quality:**
  - The red-team found one in the change: the `customerId` example in the wrong request body, which would have sent a copier a 400 (8, fixed). It found one older problem, the profile's generic error text (3, sent to #153), and noted a side effect that helps: a month-filtered profile no longer receives other customers' invoices.
  - `ui-check` passed all four checks.
  - The narrow re-review found nothing.
  - Not verified: real sign-in (the local dev signer was used), and the PDF preview's contents.
  - CI passed on each head.
  - **Escapes** are tracked to 2026-12-31.

**Findings:**
1. **The owner's rule lines went to G2 as drafts, and the session committed them with no stop.** On #183 the plan carried rule wording approved at G1 for the builder to apply, and auto mode's classifier denied the builder's script (R19-33). Here the plan followed working agreement 9: the build drafted `.claude/CLAUDE.md`'s ADR-008 line, a `guardrails-review` check and ADR-008's status line, and applied none. G2 put them with the findings. After "All as recommended", the main session committed both rule lines in its one fix commit, with no denial and no extra turn. One draft was redundant: `guardrails-review/SKILL.md:53` already had the check, and the review dropped it. A second route for R19-33's problem, at no cost here.
2. **The owner's two-hour wait at G2 rewrote the cache.** G2's report came at 16:56, and the answer at 19:00, past the one-hour cache. The first three calls wrote the 120k context again: $0.72, against about $0.07 warm. As on BBH #167 (85 minutes, a usage limit), the pause was the owner's and costs no turn. No harness step would have saved it.
3. **The ready note promised a step `/close` doesn't have.** The review left `Project_Roadmap.md:48` (Epic 3's planned customer id) and `:77` (the renamed customer's known bug) "for `/close`", and the note said `/close` would update them and tick #153's item. `/close` has no docs step outside an Epic close, said so, and left both to the owner. The two lines now trail the code until Epic 3's close, whose knowledge audit covers the Roadmap's bookkeeping (as on #78, #106 and BBH #167). The claim was wrong, but it cost nothing.
4. **The red-team's one finding was in the docs.** The new `customerId` line went into the Create Customer example, so the Create Invoice example still lacked a field the API now requires. `docs-gate` flagged the API docs as possibly stale but couldn't see a line in the wrong place.
5. **`ui-check` came in at a quarter of the tier's median.** Four checks, 42 calls, 4 images, $0.78, with the API's answers stubbed in the page so nothing was written. It used the stub pattern of earlier InvoiceMe checks, as the brief said. #11 §5's kit would make that pattern a script.
6. **The narrow re-review of a doc line and two rule lines found nothing** (5 calls, $0.22). It also checked the rule lines word for word. A ninth case for the question on #11 §15's exemption for doc fixes: nothing found on eight, one wrong statement on #195.

**What the run could have done without:**
- The narrow re-review ($0.22), which found nothing; #11 §15's exemption would drop it (finding 6).
- The redundant `guardrails-review` draft, which the review checked and dropped (finding 1). A small cost inside the build and review.
- The cache rewrite ($0.65 over warm) was the owner's pause, not a step.

### InvoiceMe #185: the business profile on its screen and the PDF (Standard), PR #195

Epic 3's fourth issue: each signed-in user's business details replace the invoice PDF's placeholders.
- **API:** `GET`, `PUT` and a skip call under `/api/v2/business`, on a collection with one document per user.
- **The welcome screen:** a date on the user record, so a new user sees it once.
- **Frontend:** a `/business` screen, a nav link that shows the business name, and one React context for the profile.
- **PDF:** the three places that make a PDF print the current profile.

The owner ran it in the app, on Opus, with no trial.
- `/route 185` picked "draft first", as the issue asked, and drew the screen with the `frontend-design` skill in the browser pane. Draft v1 had four frames, and one dialog asked four questions. The owner took the payment-method checkboxes, chose name and phone as required (against the recommendation), approved the rest, and answered the naming in their own words: the title and link show the business name, ready for several businesses later. v2 was approved in a second dialog. `route.md`, the two drafts and `approved.md` went to `.harness/work/185/`, and the approval was commented on the issue.
- `/scope 185` ran in a fresh session. A `surveyor` on Sonnet read ADR-015, the user record, the customer pattern, the tests, the nav and the PDF ($0.47). One G1 dialog asked four questions, and the owner took every recommendation:
  - "saved or skipped" is recorded as a date on the user record;
  - no profile is answered as 200 with `profile: null`;
  - one small React context holds the profile;
  - the PDF prints the current profile.

  The plan (Standard, four sub-phases, 19.2k characters, with the warning) was accepted.
- "continue 185" in a fresh session ran `build` forked: draft PR 195, CI green, 9 minutes, 49 builder calls, 39 new API tests. The builder also checked the client's validator against the server's over 72,576 combinations, in an uncommitted script. The handoff listed four departures and one open question about deep links.
- The owner ran `/review 185` 1 h 47 min later.
  - The red-team found:
    - a failed profile read treated as "no profile", so PDFs went out with no business details and no warning (8, blocking);
    - three README sections the change made stale (7);
    - the email field's `inputMode` set on MUI's wrapper, not the input (5).
  - `ui-check` passed all 13 checks on a throwaway database. One finding, focus not moved to the first invalid field (3), was declined. It showed that a new user from a deep link goes to `/business` first, not as the handoff thought.
  - G2 put seven decisions, including the `guardrails-review` line word for word and two older problems for #153.
- The owner answered "Yes, as recommended" 21 seconds later. The session:
  - committed findings 2 and 3, the README's version line and the `guardrails-review` line;
  - condensed the plan past its budget (§2);
  - sent finding 1 to `build 185 amend`;
  - ran the narrow re-review and re-check;
  - posted the decisions and the #153 items;
  - marked the PR ready.
- The owner merged, then ran `/close 185` in a fresh session. It did the cleanup and the memory, and listed the Roadmap's Epic 3 lines as still to do.

The diff is 28 files, +1,324 / −54, in 6 commits.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 185`: draft first, v1 with the `frontend-design` skill, the four-question dialog | e81554e4 | Opus 5.5 | 18 (5 images) | 76k → 120k | 2 min, then 4 min with the owner | $1.21 |
| R draft v2, the approval and the issue comments | e81554e4 | Opus 5.5 | 11 (2 images) | 121k → 137k | 4 min, 1 dialog | $0.59 |
| A `/scope 185` in a fresh session: the survey and the G1 dialog | 9b0deb56 | Opus in plan mode, the `surveyor` on Sonnet | 8, plus 18 `surveyor` ($0.47) | 76k → 108k; `surveyor` 13k → 90k | 3 min, then 2 min with the owner | $1.24 |
| A the plan, its check and the accept | 9b0deb56 | Opus in plan mode | 9 | 111k → 132k | 2 min, the accept | $0.65 |
| B "continue 185": the forked build (PR 195) | b2f72ef6 | Opus, the builder on Sonnet | 6, plus 49 builder ($1.74) | 74k → 80k; builder 55k → 195k | 9 min | $2.11 |
| C `/review 185`, 1 h 47 min later: the cache written again | b2f72ef6 | Opus 5.5 | 3 | 83k → 93k | under 1 min | $0.58 |
| C the red-team and `ui-check` to the G2 report | b2f72ef6 | Opus, the red-team on Opus, `ui-check` on Sonnet | 8, plus 20 red-team ($1.24) and 122 `ui-check` ($2.34, 4 images) | 99k → 113k; `ui-check` 49k → 174k | 10 min | $4.01 |
| C the G2 answer: one commit, CI, the plan condensed | b2f72ef6 | Opus 5.5 | 25 | 116k → 141k | 3 min, 1 message | $1.12 |
| C `build 185 amend`: the blocking fix | b2f72ef6 | Opus, the builder on Sonnet | 2, plus 15 builder ($0.40) | 141k → 142k; builder 55k → 93k | 3 min | $0.48 |
| C the narrow re-review and re-check, the comments, the ready note | b2f72ef6 | Opus, the red-team on Opus, `ui-check` on Sonnet | 10, plus 8 red-team ($0.34) and 44 `ui-check` ($0.78, 4 images) | 143k → 156k | 5 min | $1.64 |
| `/close 185`, a fresh session | de03b503 | Opus 5.5 | 11 | 75k → 104k | 1 min | $0.74 |
| **Total** | | | | | ≈ 2 h 49 min, about 2 h 8 min of them the owner's | **$14.37** |

**Against the targets:**
- **Owner turns:** 10, all on the planned path for a draft first: `/route`, the draft's dialog, the approval of v2, `/scope`, the G1 dialog, the accept, "continue 185", `/review`, the G2 answer and `/close`.
- **Context:** **met,** at 156k in the build's session and 137k in the route's. The builder reached 195k, and the first `ui-check` 174k.
- **Cost:** missed D26 Standard (UI)'s $11.14, the target until D27 sets one, by $3.23. By block, from `runs.js`, against D27 Standard (UI)'s medians before this run:
  - route $1.11 ($0.86);
  - plan $1.90 ($2.06);
  - build $2.11 ($1.94);
  - the UI check, with the draft's browser calls, $3.81 ($2.00);
  - review $4.71 ($4.81);
  - close $0.74 ($0.58).

  The D27 Standard (UI) median rises from $12.73 to $13.99, now over 7 runs. Of the D27 runs drafted in the browser pane, #85 cost $28.48 and #115 $17.12. #185's diff, +1,324 lines, is four times #184's.
- **Quality:**
  - The red-team found three in the change:
    - the failed profile read that let PDFs go out without the business details (8, blocking, fixed through the builder and re-checked with the read made to fail);
    - the stale README sections (7, fixed);
    - the email keyboard (5, fixed).

    It found two older problems, sent to #153.
  - `ui-check` passed all 13 checks; its one finding (3) was declined. The narrow re-check passed.
  - The narrow re-review found nothing.
  - Not verified: how the PDF looks on the page (the browser pane can't show the PDF viewer, so it was checked from the PDF's text), and real sign-in (the local dev signer was used).
  - CI passed on each head.
  - **Escapes** are tracked to 2026-12-31.

**Findings:**
1. **`/route` picked "draft first" without asking, and the draft settled the screen before `/scope`.** On #105, #85 and BBH #196, `/route` offered "draft first" against "scope now" in a dialog; here it read the issue's request and picked, as §1 asks. Two rounds in the browser pane cost $1.80. The owner's naming answer, given in their own words, was the one change from v1 to v2. G1's four questions were all technical (where the flag lives, the no-profile answer, the frontend state, which profile the PDF prints), with no overlap with the draft's.
2. **The review earned its cost.** The red-team's blocking finding was a real failure path: with the API slow to connect, or a brief failed read, invoices went out without the business's details and with no warning. `ui-check` confirmed the fix by making the read fail. The first `ui-check` also corrected the handoff, which had guessed wrong about deep links, so G2's decision 5 was put on observed behaviour. That check was the run's largest block ($2.34, 122 calls): 13 checks on a real API and database, where #184 stubbed four.
3. **The plan left a Roadmap line "for `/close`" again, and `/close` doesn't do it.** `/scope`'s plan said `Docs/Project_Roadmap.md:47`, "the Epic 3 bullet, left for `/close`". The handoff and the G2 report repeated it. `/close` has no docs step outside an Epic close, and listed the Roadmap's Epic 3 lines as still to do, as on #184 (finding 3), where the review made the same claim. Nothing in InvoiceMe's harness says `/close` updates the Roadmap. Twice now, a step has told the owner that a later step would fix a stale doc line, and that step can't. R19-34, taken in #11 §24.
4. **The narrow re-check's test PDF landed in the owner's Downloads folder, and the agent deleted it there.** The brief kept `ui-check` to a throwaway worktree and database, and said nothing about the file system. To read the downloaded PDFs, the agent patched the page's blob saving. One of the PDF library's save paths sent a synthetic click the patch didn't catch, so the file went to the browser's download folder. The agent found it by its time and test data, deleted it with `rm`, and patched that path for the remaining checks. The main session checked that the file was gone and told the owner in the ready note. No harm here, but an agent wrote to and deleted from a personal folder outside its scratch area. R19-35, taken in #11 §25.
5. **§2's condensing cut too much once.** At G2, the plan's new sub-phase 5 took it past 20k. The session condensed the done sub-phases as §2 says, but its script also removed the sections that sit after them (Rejected approaches, Invariants, Docs, Out of scope). It restored those from the plan comment and condensed again: four calls, a few cents, inside the $1.12 block. The plan came from `/scope` at 19.2k, so almost any amend would cross the ceiling.
6. **The owner's pause before `/review` rewrote the cache.** The build returned at 19:44 and `/review` came at 21:30, past the one-hour cache. The first three calls cost $0.58, about $0.50 over warm, as on #184 (at G2) and BBH #167. The pause was the owner's, not a step.
7. **The owner's harness line went through G2 again with no stop.** The review proposed the `guardrails-review` line word for word, and the main session committed it after the G2 answer, with no denial. This is the second run on that route, after #184 (R19-33).

**What the run could have done without:**
- The narrow re-review ($0.34) found nothing. Here the fix was code, outside #11 §15's doc-fix exemption, and the narrow re-check found nothing either. Together they confirmed the fix behaviourally, so neither is a removal on this evidence.
- The over-cut and restore in §2's condensing (finding 5), a few cents.
- The cache rewrite (about $0.50) was the owner's pause, not a step.

### InvoiceMe #186: migrate existing data to a first user (Standard), PR #196

Epic 3's last issue. `npm run migrate:v2` now also:
- gives every unowned customer and invoice to the user named by `MIGRATION_OWNER_OID`;
- links an old invoice to the one customer of the same owner with its phone number, listing a name difference as a notice;
- replaces the database-wide unique indexes with the per-owner ones, dropping the old only once the new exists;
- reports `v2.5`.

The owner ran it in the app, on Opus, with no trial.
- `/route 186` started `/scope 186`, which read the v2 migration, the models, ADR-015 and the docs in the main session, with no `surveyor`. One dialog asked three questions:
  - the match rule: phone, with a name difference as a notice (recommended, taken);
  - the script: the owner extended `migrate:v2`, against the recommended new script;
  - the version: a new v2.5 section (recommended, taken).

  The plan (Standard, 14.7k characters, with the warning) named the owner-only ADR lines for G2 and the Epic close, and was accepted.
- "continue 186" in a fresh session ran `build` forked: draft PR 196, CI green, 11 minutes, 44 builder calls, 22 new migration tests. The handoff asked one question: two unowned records clashing only with each other both stayed unowned.
- `/review 186` ran in the same session. The red-team found:
  - a clean dry run, then a real run that always fails: cleaned values were checked per owner while the old database-wide unique index still stood, so a value landing on another user's raised a duplicate-key error (8, blocking; reproduced on an in-memory database);
  - the handoff's question, against the plan's wording (6);
  - no API test for a second user reusing an invoice number (3);
  - a general error message, already there (2).

  G2 put five decisions at 22:21, including the owner-only ADR lines for the Epic close.
- The owner answered "As recommended" at 00:26, two hours later. Findings 1–3 went to `build 186 amend`. The amend builder departed from the plan once: a value held back on the first run converts on the next. It reported this.
- The narrow re-review found the fixes correct and the departure safe across four runs, but two lines now untrue: README step 6 and the script's header comment, both saying a second run changes nothing. The session proposed wording and asked. The owner said "Fix it here". One commit, CI, the ready note.
- The owner merged, then ran `/close 186` in a fresh session. It did the cleanup and the memory, and listed for the Epic close the ADR lines, the Roadmap's Epic 3 lines and the README's "Version: 2.4" header.

The diff is 11 files, +935 / −75, in 4 commits.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 186` to `/scope 186`: reading the code and the G1 dialog | 3b763999 | Opus 5.5, then Opus in plan mode | 15 | 76k → 117k | 2 min, then 2 min with the owner | $1.03 |
| A the plan, its check and the accept | 3b763999 | Opus in plan mode | 7 | 122k → 137k | 2 min, the accept | $0.53 |
| B "continue 186": the forked build (PR 196) | bdf61e97 | Opus, the builder on Sonnet | 6, plus 44 builder ($1.53) | 73k → 79k; builder 54k → 169k | 11 min | $1.90 |
| C `/review 186` to the G2 report: the red-team | bdf61e97 | Opus, the red-team on Opus | 9, plus 15 red-team ($1.05) | 83k → 102k | 5 min | $1.54 |
| C the G2 answer, two hours later: the cache written again | bdf61e97 | Opus 5.5 | 4 | 104k → 107k | under 1 min, 1 message | $0.66 |
| C `build 186 amend`: findings 1–3 | bdf61e97 | Opus, the builder on Sonnet | 3, plus 33 builder ($0.87) | 107k → 109k; builder 54k → 123k | 5 min | $0.99 |
| C the narrow re-review and its note | bdf61e97 | Opus, the red-team on Opus | 4, plus 12 red-team ($0.74) | 111k → 116k | 3 min | $0.92 |
| C "Fix it here": the doc commit, CI and the ready note | bdf61e97 | Opus 5.5 | 11 | 117k → 122k | 2 min, 1 message | $0.37 |
| `/close 186`, a fresh session | 62d9cdf7 | Opus 5.5 | 9 | 75k → 96k | 1 min | $0.68 |
| **Total** | | | | | ≈ 2 h 44 min, about 2 h 13 min of them the owner's | **$8.62** |

**Against the targets:**
- **Owner turns:** 8, against a target of 7. On the planned path, 7: `/route`, the G1 dialog, the accept, "continue 186", `/review`, the G2 answer and `/close`. Off it, 1: "Fix it here" (finding 4).
- **Context:** **met,** at 137k in the scoping session and 122k in the build's. The builder reached 169k.
- **Cost:** missed the $7.49 median target by $1.13. By block, from `runs.js`, against D27 Standard (code)'s medians before this run (3 runs):
  - route $0.36 ($0.36);
  - plan $1.19 ($1.62);
  - build $1.90 ($1.99);
  - review $4.47 ($2.94);
  - close $0.68 ($0.51).

  The D27 Standard (code) median falls from $12.92 to $10.77, now over 4 runs. InvoiceMe's two D27 code runs are $7.27 and $8.62; TIMC's two in the app are $12.92 and $15.46.
- **Quality:**
  - The red-team found the blocking migration failure (8, fixed and tested with the old indexes and two users), the plan gap the handoff raised (6, fixed by option (a)) and a missing test (3, added). One older message was declined (2).
  - The narrow re-review confirmed the fixes and found two untrue doc lines (fixed).
  - Not verified: a run on a real database from before the epic, which the owner does after the merge.
  - CI passed on each head.
  - **Escapes** are tracked to 2026-12-31. The README's "Version: 2.4" header is already one: the build moved the API to v2.5 and nobody updated it (finding 3).

**Findings:**
1. **The review caught a migration that could never finish.** The build checked cleaned values per owner, as the plan said, but wrote them while the old database-wide unique index still stood. On a database with a second user, the dry run would report nothing and every real run would stop on a duplicate-key error, with no `_id` named. The red-team reproduced it on an in-memory database. The build's tests hadn't combined the old indexes with a second user. The red-team's cost here ($1.05) bought a fix to a one-way script before the owner ran it on their data.
2. **The owner's two-hour wait at G2 rewrote the cache.** G2's report came at 22:21, the answer at 00:26. The first four calls wrote the 104k context again: $0.66, about $0.57 over warm. As on #184 and #185 (before `/review`), the pause was the owner's, not a step.
3. **The README's version header was missed again.** #185's G2 fixed "Version: 2.1" to 2.4. #186 moved the API to v2.5, updated the README's migration section, `.env` block and version history, and left the header at 2.4. `docs-gate` doesn't see a stale line inside a doc the commit touches, and the red-team didn't flag it. `/close` listed it for the Epic close. A project-level gap rather than a harness one: the version line sits in a doc the change already edits.
4. **The amend's own departure made two lines untrue, and fixing them cost a turn.** The amend builder changed the plan's "a second run changes nothing" (a held-back value converts on the next run). It reported this, but left the README's step 6 and the script's header comment stating the old behaviour, though `CLAUDE.md` says "Docs that a change makes untrue are updated in the same commit". The narrow re-review found them. The session proposed wording and asked, and the owner's "Fix it here" was the run's one off-path turn: $0.37. R19-36.
5. **The narrow re-review earned its cost.** After a code fix, it checked the amend's departure across four runs and found the two untrue lines ($0.74 with its note). §15's exemption covers only doc fixes, and this one would not have been exempt.
6. **The plan left the Roadmap line for the Epic close, not for `/close`.** The plan, G2 ("`Project_Roadmap.md:49` is left for the Epic close") and the ready note named the Epic close. That is what #11 §24 decides, before it is installed. The owner-only ADR lines went the same way, as working agreement 9 asks.

**What the run could have done without:**
- The off-path turn and its commit ($0.37), had the amend updated the two lines it made untrue (finding 4).
- The cache rewrite (about $0.57) was the owner's pause, not a step.
- Nothing else: the red-team and the narrow re-review both found something.

### InvoiceMe #153: the bug backlog's second pass (Standard), PR #197

#153 is InvoiceMe's backlog of older bugs found during epic work. D26 ran its first pass (PR #164). This second pass fixed the twelve open bugs in one PR that says "Part of #153", so the issue stays open:
- **API v2.51:** a request with no body answers 400 like an empty one, on all six routes that take a body. A customer deleted during an update answers 404.
- **The invoice form:** the Taxes row shows "—%" with no rate, and a pick shows at once and clears the rate until the new one arrives.
- **Home and the invoice tables:** home shows "Loading" until the customers arrive, "Deleted Companies" goes by customer id with a name fallback, and a profile applies the month filter.
- **Across the frontend:** 13 error toasts show the API's message, MUI buttons get a focus ring, a valid field's border uses `primary`, and an unknown address gets a not-found page.

The owner ran it in the app, on Opus, with no trial.
- `/route 153` started `/scope 153` in the same session. Before any survey, one dialog asked what this pass takes. The recommendation was the 9 functional bugs, with the 3 visual ones going to Epic 5; the owner chose all 12.
- Three `surveyor`s on Sonnet ran in parallel ($0.74): the API, the frontend behaviour, and the visual and new-UI items. The API survey corrected the backlog: both tax routes also answered 500 with no body.
- One G1 dialog asked four questions, with previews for the focus ring and the not-found page's copy. The owner took every recommendation. The plan (Standard, eight sub-phases) passed at 16,643 characters with the warning. The session cut it to 15,668, checked again and presented it, and it was accepted.
- "continue 153" in a fresh session ran `build` forked: draft PR 197, CI green, 7 minutes, 41 builder calls, 424 API tests. The handoff listed three departures and two open questions. Its last line asked for `/model opus` again.
- `/review 153` ran in the same session:
  - The red-team approved with changes. It found `DataFlow.md` untrue in three places (8), the API docs' v2.51 entry missing the update's 404 (6), "Deleted Companies" counting every invoice when the customers request fails, as before (6), and a test spy restored late (2).
  - `ui-check` passed all 18 checks at 1280px and 375px, on the real API with an in-memory database and the local signer, with a 5-second delay on the tax request to see a pick in flight. It found:
    - the nav's white-ring rule also matching the pagination, hidden today by its own colours (5);
    - Generate PDF's refusal naming no company while a picked company's rate loads (4);
    - an older repeated toast (3);
    - a quirk of its own typing tool.
  - G2 put six decisions, numbered by finding for 1–4.
- The owner answered "1–4 fix, rest decline" a minute later. The session made the four fixes in one commit (`f491cc1`): two docs, two selectors in `index.css` and one line in `InvoicePage.jsx`. Its first edit script stopped on a non-unique anchor and was rerun. It then waited for CI, rewrote and checked the handoff's head line, ran the narrow re-review and re-check, and marked the PR ready. The ready note said finding 7 was read as dropped, since "decline" wasn't one of its two options.
- The owner merged within a minute of the note, then ran `/close 153` in a fresh session. It did the cleanup and two memory files, and left #153 open, with the items to tick and the seven unfixed findings for the owner.

The diff is 22 files, +228 / −192, in 9 commits.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 153` to `/scope 153`: the dialog on what this pass takes | 048eec99 | Opus 5.5, then Opus in plan mode | 11 | 76k → 103k | 1 min, then under 1 min with the owner | $0.76 |
| A three surveyors, the G1 dialog, the plan, one trim, the accept | 048eec99 | Opus in plan mode, the `surveyor`s on Sonnet | 14, plus 21 `surveyor` ($0.74) | 103k → 158k; `surveyor`s 12k → 60k | 7 min, then 4 min with the owner | $2.05 |
| B "continue 153": the forked build (PR 197) | d7dcbd6c | Opus, the builder on Sonnet | 6, plus 41 builder ($1.02) | 80k → 92k; builder 60k → 141k | 7 min | $1.53 |
| C `/review 153` to the G2 report: the red-team and `ui-check` | d7dcbd6c | Opus, the red-team on Opus, `ui-check` on Sonnet | 14, plus 26 red-team ($1.04) and 168 `ui-check` ($2.86, 14 images) | 96k → 124k; `ui-check` 49k → 169k | 11 min | $4.64 |
| C the G2 answer: one commit, CI, the narrow re-review and re-check, the ready note | d7dcbd6c | Opus, the red-team on Opus, `ui-check` on Sonnet | 19, plus 7 red-team ($0.27) and 55 `ui-check` ($0.82, 1 image) | 126k → 149k | 5 min, 1 message | $1.98 |
| `/close 153`, a fresh session | 7f648ee4 | Opus 5.5 | 9 | 75k → 97k | 1 min | $0.64 |
| **Total** | | | | | ≈ 45 min, about 14 min of them the owner's | **$11.60** |

**Against the targets:**
- **Owner turns:** 8, all on the planned path: `/route`, the dialog on what this pass takes, the G1 dialog, the accept, "continue 153", `/review`, the G2 answer and `/close`. D27 Standard (UI)'s median was 12 before this run.
- **Context:** **met,** at 158k in the scoping session and 149k in the build's. The builder reached 141k, and the first `ui-check` 169k.
- **Cost:** missed D26 Standard (UI)'s $11.14, the target until D27 sets one, by $0.46. By block, from `runs.js`, against D27 Standard (UI)'s medians before this run (7 runs):
  - route $0.48 ($1.11);
  - plan $2.33 ($2.01);
  - build $1.53 ($2.07);
  - the UI check $3.69 ($2.98);
  - review $2.93 ($4.74);
  - close $0.64 ($0.58).

  The D27 Standard (UI) median falls from $13.99 to $12.79, now over 8 runs. The UI check was the only block well over its median, and the review the one well under: no blocking finding, no amend and no cache rewrite.
- **Quality:**
  - The red-team found two in the change, both docs: `DataFlow.md` (8) and the API docs' entry (6), both fixed. It found one older problem (6) and one in a test (2), both declined.
  - `ui-check` passed all 18 checks. Its two findings in the change were fixed (5, 4); the older toast (3) and the typing quirk were declined.
  - The narrow re-review found nothing, and the narrow re-check passed 7 of 7.
  - Not verified: the drawn PDF's content, the "—%" state after a rate error, and a quick re-pick racing an older reply. The red-team read the code for the last two.
  - CI passed on each head.
  - **Escapes** are tracked to 2026-12-31.

**Findings:**
1. **The owner took the whole backlog, and G1 settled the new screen in a preview.** `/scope` asked what this pass takes before surveying, since the answer decided what to read; the owner chose all 12 over the recommended 9. The not-found page's copy and the focus ring went to G1 as previews, with no draft first. That was enough for one card and one CSS rule: G1 took one dialog, all as recommended. The three surveyors in parallel ($0.74) earned their cost: they corrected the backlog's own description of the body-less bug.
2. **`ui-check` was the run's largest block, and it found both fixes the owner took on the UI side.** 18 checks at two widths, with a delayed tax request to see the pick in flight: 168 calls, 14 images, $2.86. That is InvoiceMe's dearest check yet (#185: 122 calls, 4 images, $2.34), on a diff a third the size of #185's, because twelve bugs across eight sub-phases meant 18 checks.
3. **`docs-gate` named `DataFlow.md` eight times, and the builder kept it.** Eight of the builder's 14 reports listed `DataFlow.md`. The handoff said it was still accurate because it "does not describe" the changed flows, but it described two of them: the page's error text and the profile's invoice list. The red-team found the three lines. As on #183, #184 and #185, the red-team found doc lines the build left untrue.
4. **The narrow re-check found nothing, on fixes with no visible effect today.** The two UI fixes were a selector the G2 report said "can't be seen today", and a refusal's wording. #11 §18 would skip the wording. Neither §18 nor §21 names a fix to a latent finding, so `ui-check` re-ran: 55 calls, $0.82, 7 of 7 passing. The red-team's narrow re-review ($0.27) read the same lines. None of D27's narrow re-checks has yet found a new failure. On BBH #196 and #191 it was the fix's only test on the device, which §21 keeps. R19-37, taken in #11 §26.
5. **The plan was trimmed though the check passed.** At 16,643 characters the check passed with the warning. The session cut repeated facts to 15,668, checked again, and presented a plan still over 12k, "expected with 12 bugs in it": a few cents and a minute. #11 §1 (R19-1) makes the warning say no trim is needed.
6. **"Rest decline" didn't answer the one decision that wasn't fix or decline.** Decision 6 offered "add to the backlog" or "drop" for finding 7. The session read "decline" as drop and said so in the ready note, and `/close` left the seven unfixed findings for the owner on #153. No turn was lost. #11 §19's numbering by finding wouldn't change this: the options were the gap.

**What the run could have done without:**
- The narrow re-check ($0.82), for two fixes with no visible effect today (finding 4, R19-37).
- The plan's trim (finding 5), a few cents; #11 §1 covers it.
- The narrow re-review ($0.27) also found nothing. The fixes included code, outside #11 §15's exemption for doc fixes, so it stays.
- Nothing else: the surveyors corrected the backlog, and the red-team and `ui-check` each found the fixes taken at G2.

### InvoiceMe #181: the Epic 3 close (Small, docs), PR #198

Epic 3 (Multiple users) closes after #186, its last sub-issue. The knowledge audit's findings go in one docs pass. The owner ran it in the app, on Opus, with no trial, and noted it as an Epic close.
- `/route 181` found all five sub-issues (#182–#186) closed and started `/close 181 epic` in the same session. `close.cjs` found no branch and no handoff and exited 4, so the session briefed the red-team for the knowledge audit.
- The audit found nine (A1–A9):
  - stale docs: the PRD, the Roadmap's Epic 3 lines and its fixed renamed-customer bug, the README's "Version: 2.4", and three small cross-references;
  - two missing rule summaries, one for ADR-015 in `.claude/CLAUDE.md` and one for invoice data in `.claude/rules/ui.md`;
  - ADR-015's present-tense lines;
  - the UI-check seeding recipe, which lands every check on `/business` first;
  - four literal messages against pending ADR-005.
- One dialog asked four questions, and the owner took every recommendation: all the fixes, the literals left in ADR-005's backlog, both ADRs kept "Accepted, pending" until the migration runs on the owner's database, and #181 closed after the docs merge on the two-user API tests.
- The session wrote a Small docs plan with the rule wording drafted for approval. It passed the check with no warning. The owner answered "Approve, build it".
- `build` ran forked: one commit across nine files, CI green, 3 minutes, 13 builder calls. One Node script edited `.claude/CLAUDE.md`, `.claude/rules/ui.md`, ADR-015 and the `ux-design` skill with the approved wording. It wasn't denied.
- `review` ran in the same session. The red-team approved with one finding: the new standing rule left out the business profile (5). It also confirmed the reworded ADR-003 against the client and server validators. G2 put two numbered decisions.
- The owner answered "1 fix, 2 decline" 8 seconds later. One commit in the session, a narrow re-review, CI, the head line checked, the ready note. Auto-fix stayed off.
- The owner merged, then ran `/close 181 epic` in a fresh session. It cleaned up, deleted `audit.md` with the work folder, and condensed the Epic 3 memory. Its only note for the owner: the two ADR statuses, after the migration.

The diff is 9 files, +15 / −11, in 2 commits.

| Block | Transcript | Model | Calls | Context: first → peak | Time | Cost |
|---|---|---|---|---|---|---|
| R `/route 181` to `/close 181 epic`: the knowledge audit to the dialog | eb969644 | Opus, the red-team on Opus | 12, plus 36 red-team ($1.56) | 76k → 103k; red-team 18k → 127k | 5 min, then 2 min with the owner | $2.35 |
| close: the docs plan with the rule wording, its check, the approval | eb969644 | Opus 5.5 | 8 | 105k → 124k | 1 min, 1 message | $0.50 |
| close: the forked builder (PR 198) | eb969644 | Opus, the builder on Sonnet | 4, plus 13 builder ($0.34) | 125k → 129k; builder 54k → 77k | 3 min | $0.48 |
| close: `review` to the G2 report | eb969644 | Opus, the red-team on Opus | 6, plus 20 red-team ($0.66) | 132k → 139k | 2 min | $0.99 |
| close: the G2 answer: the rule line fixed, the narrow re-review, CI and the ready note | eb969644 | Opus, the red-team on Opus | 12, plus 2 red-team ($0.12) | 141k → 151k | 2 min, 1 message | $0.66 |
| `/close 181 epic` again, a fresh session: the cleanup and the memory | aec4905a | Opus 5.5 | 8 | 75k → 91k | under 1 min | $0.54 |
| **Total** | | | | | ≈ 15 min, about 3 of them the owner's | **$5.52** |

**Against the targets:**
- **Owner turns:** 5, all on the planned path: `/route`, the audit dialog, the plan's approval, the G2 answer and the second `/close 181 epic`. Met Small's 6. #78 and #106 took 4, BBH #167 6.
- **Context:** **met,** at 151k in the main session. The audit's red-team peaked at 127k and the builder at 77k.
- **Cost:** no Small cost target. $5.52, the cheapest D27 Epic close: #78 $5.67, #167 $6.55, #106 $7.25. `runs.js` puts the docs pass inside `close` ($5.18), since `close` ran it. The D27 Small (docs) median falls from $6.55 to $6.11, now over 4 runs.
- **Quality:**
  - The knowledge audit found nine. Eight were fixed in the docs pass; the literals stay in ADR-005's backlog.
  - The docs pass's red-team found one (5), fixed.
  - The narrow re-review found nothing.
  - Not verified: the epic's "Done when" item that a second user sees none of the first's data in the app. The two-user API tests cover it, at the owner's choice.
  - CI passed on each head.
  - **Escapes** are tracked to 2026-12-31.

**Findings:**
1. **The fourth Epic close on §12's path, InvoiceMe's first, and the cheapest.** One session ran the audit, the dialog, the docs plan, the forked build and the review, as on #78, #106 and BBH #167, with no stop and no turn off the path. The audit was again the largest block: $2.35, 43% of the run, against #167's $1.98 and #106's $2.58.
2. **What the issues left for the Epic close was closed there.** #186's plan, G2 and `/close` left the Roadmap's Epic 3 lines, the owner-only ADR lines and the README's "Version: 2.4" for the Epic close. The audit found all three (A3, A4, A5), and the docs pass fixed them, with the ADR statuses held as the owner chose. This is the route #11 §24 decides, working before it is installed.
3. **The approved rule wording went through a builder's script with no denial.** The plan carried the three rule texts word for word, approved in chat. The builder applied them, with the other six files, in one Node script, and nothing was denied. On IM #183 a similar script was denied, which is what R19-33 answers. It is the third case that went through, after #182's builder edit and #184's G2 commit, so the denial on #183 may not recur. R19-33 stays seen once.
4. **The G2 red-team earned its place on a docs PR again.** Its one finding was in the session's own drafted rule: the line left out the business profile, which ADR-015 covers. As on BBH #167, the review of a docs pass found a drafted rule line untrue as written.
5. **The narrow re-review of a one-line rule fix found nothing** ($0.12). This is the ninth such case for the question on #11 §15's exemption, against one wrong statement on BBH #195.
6. **The second `/close` didn't stop.** The owner merged without updating the branch, so `close.cjs` found the local tip at the merged head and passed, unlike #167.

**What the run could have done without:**
- The narrow re-review of the rule fix ($0.12), which found nothing; #11 §15's exemption would drop it (finding 5).
- Nothing else: the audit found nine and the G2 red-team found one.

## Questions for the D27 meta-analysis

- **A fresh session's first call** (#79 finding 3): D27 runs three sessions per Standard issue (route and scope, build and review, close). Count the first-call cost across D27's runs, and set it against the context each fresh start saves.
- **`opusplan` against `opus`** (#80 finding 3): under `opusplan`, `/route`, drafting and the build's main session run on Sonnet, which is cheap (#80 finding 5), but `/review` then needs `/model opus` first. Compare the two settings once the `terminal` and `sonnet-main` trials have runs. Settled by R19-19 (2026-12-01): the harness keeps the app's path, on `opus`.
- **The builder's context** (#80 finding 6, #81 finding 3, #82 finding 3): how often a builder passes 200k, and whether a plan that large should split. #81's builder peaked at 246k from a plan at the 20k ceiling, and used a third of the run's tokens. #82's reached 178k on the code alone, from a 17.5k plan, and 245k after its E2E runs and the CI read: three D27 code runs out of three. #86's stayed at 164k, from a 17.9k plan (#86 finding 7). #93's reached 182k, from a 19.9k plan. #97's stayed at 104k and 108k, from an 11.7k plan and its 17.5k amend. #101's five builders peaked at 99k–139k, from a plan that grew from 10.4k to 18.8k. #105's peaked at 164k, from a 15.5k plan. #84's two peaked at 212k and 252k, from plans of 11.9k and 19.9k. #85's peaked at 307k, from a plan at the 20k ceiling. #115's peaked at 225k, from a 13.1k plan. IM #185's peaked at 195k, from a 19.2k plan. IM #186's peaked at 169k from a 14.7k plan, and its amend at 123k from 17.5k. IM #153's peaked at 141k, from a 15.7k plan.
- **A QC agent for the build's tests** (the owner's proposal, 2026-11-24; ProdHarnessConfig#11 §4): an agent with no stake in the build runs and grades its tests. CI already runs them independently, so the question is grading: do the tests prove the acceptance criteria? Count the test findings in the D26 and D27 red-team reports and the escapes after merge, then weigh the agent's cost against a test lens in the red-team's brief, and watch for grading too strictly. IM #183 is one: the build's test for "the owner can't be set through the body" sent a body `ownerId` and passed, while a `$rename` broke the criterion; the red-team found it (finding 1). IM #186 is another: the migration tests never combined the old unique indexes with a second user, and the red-team found the real run failing there (finding 1), plus a missing API test (3).
- **One harness or one per platform** (the owner's question, 2026-11-27, after R19-15): whether to branch the harness into `claude_app/` and `claude_terminal/`. So far the platform differences are a sentence or two each in `build` and `review`: the `/model` stop (§29), the Auto-fix step where `set_monitor` doesn't exist (R19-6), and `/clear` before the switch (R19-15, ProdHarnessConfig#11 §12). Two copies would double every skill, hook and test under the same budgets, need the installer to pick one per repo while the owner switches platforms in the same repo, and split D27's runs into smaller groups. First settle which platform the harness supports, from the `terminal` trial: at 2026-11-27 the D27 medians are $14.39 for Standard (UI) in the terminal (3 runs) against $12.73 in the app (2), and $14.13 against $12.92 for Standard (code) (one run each). If both stay supported, a `platform` setting read by the shared files (detected from the session's entry point, `cli` or `claude-desktop`, or set in `harness.json`) is the step to weigh before separate directories, once a skill carries more than a handful of platform lines or a hook must differ. At 2026-12-01, with #84, the terminal's Standard (UI) median is $15.85 over 4 runs. In the app, `build`'s last line still asks for `/model opus`, which does nothing there (#85 finding 5). Answered by R19-19 (2026-12-01): one harness, for the app.
- **The harness's weight** (the owner's question, 2026-12-01): the harness's text is about 47k characters (about 12k tokens) across six skills, four agents, six hooks and the template, and a session loads only a few thousand tokens of it, so cutting wording saves cents. The weight is in steps and owner turns. Against D26's Standard (UI) medians, D27's Standard medians are 17 owner turns (D26 10) and a main-session review of $3.66 over 49 calls (D26 $1.91 over 33), while `ui-check` halved ($0.85, D26 $1.59) and the builder fell ($1.71, D26 $2.09). All 15 D27 runs are TIMC's, at twice D26's median diff (841 lines against 446), so the cost medians overstate the harness's share; the turns depend less on size. Weigh each D27 change's measured value before any addition (R19-20, R19-21).
- **The ceiling for review in the build's session** (BBH #194 finding 3): ProdHarnessConfig#11 §13 clears the session before `review` past 130k. That pays when a long review follows (#193: 60 main-session calls after the build, roughly $0.50 to $1.00 saved) and costs more than it saves when a short one does (#194: 15 calls, about $0.20 saved against about $0.40 to rebuild). Weigh the calls after the build across D27's runs before setting the ceiling.
- **#11 §15's exemption for doc fixes** (BBH #195 finding 4, the `duet` trial): the narrow re-review of doc-only fixes found nothing on #79, #82, #107, #106, BBH #205, BBH #167, IM #182, IM #184 and IM #181, and one wrong statement on #195, carried from the plan into a guideline. Weigh one wrong guideline example in ten against about $0.20 a re-review.
- **Tier medians across projects** (BBH #205 finding 1): D27 Standard (UI) now holds four TIMC features of 26 to 47 files and one BabyBuddyHelper dependency update of 4 files, at $6.56 against a $15.55 median. Compare cost per project and against the diff or the number of sub-phases, before reading a tier's median as the harness's cost.
- **The plan near the ceiling** (IM #185 finding 5): #185's plan left `/scope` at 19.2k, so G2's one added sub-phase crossed 20k and forced §2's condensing. Count how many D27 plans left `/scope` over 17k and needed an amend, before weighing a lower target for `/scope`'s plans.

## Candidates for the next pass

| # | From | Candidate |
|---|---|---|
| R19-1 | #79 finding 2 | `handoff-check`'s plan warning says plainly that no change is needed ("valid; over the 12k target, no trim needed"), so the session doesn't trim a valid plan and check it again. Taken by the owner, in ProdHarnessConfig#11 |
| R19-2 | #80 finding 2 | When G1 is accepted with a cleared context, the plan is still saved to `.harness/work/<n>/plan.md` before the build: a session that opens with "Implement the following plan" saves that plan there (and posts it, as `build` would), then invokes `build`. The CLAUDE.md template and `/scope` step 7 say so. Taken by the owner, in ProdHarnessConfig#11. Replaced by §33 at the D27 meta-analysis ([research/20](20-d27-meta-analysis.md) §12), 2026-12-12 |
| R19-3 | #80 finding 1 | A check only the owner can run (a real-model eval with their key) runs after the build and before `/review`: `build`'s hand-off asks the owner to run it, and the G2 report triages its results with the red-team's, in one report. Taken by the owner, in ProdHarnessConfig#11. Carried by §27 at the D27 meta-analysis ([research/20](20-d27-meta-analysis.md) §12), 2026-12-12 |
| R19-4 | #81 finding 1 | The owner's usage reading is recorded with each run: `/trail` takes the 5-hour window's and the week's share from the owner's notes into runs.json (`usage`), and `runs.js` prints the dollars per window-percent. A limit change then shows as a jump between runs, and the meta-analysis can weigh each block in the owner's real currency. Research only; no harness change. Taken as an optional field in §41 at the D27 meta-analysis ([research/20](20-d27-meta-analysis.md) §12), 2026-12-12 |
| R19-5 | #81 finding 2 (the owner's proposal) | `ui-check` gets a reusable kit instead of writing its tooling each run: a script that checks out the SHA in a worktree, builds and starts the app from `harness.json`'s commands, and a Playwright helper (open a page at a width and text scale, read the accessibility tree and boxes, measure contrast, save a cropped screenshot). The agent writes only each check's steps, and a narrow re-check reuses the running build. To weigh: kept with the harness, or in each project beside its E2E fixtures. Taken by the owner, in ProdHarnessConfig#11. Built into the harness, not as a trial: confirmed at the D27 meta-analysis ([research/20](20-d27-meta-analysis.md) §12), 2026-12-12 |
| R19-6 | #81 finding 8 | Where the session has no `set_monitor` (the terminal), `build`'s `MAIN SESSION:` line and `review`'s first step drop the Auto-fix step instead of handing it to the owner, since there is no Auto-fix to turn off. Closed by R19-19: the harness keeps the app's path |
| R19-7 | #82 finding 2 | When the required CI fails on a test that also fails on `main`'s CI at the PR's base, the build hands off READY with `CI on that head: fail (also failing on main at <sha>, <run URL>)`. `handoff-check` accepts that form only with a `main` run's URL, and the G2 report carries it as a finding with a follow-up issue. A narrow return of X2's known failures, with the evidence linked rather than listed in a file. Taken by the owner, in ProdHarnessConfig#11; withdrawn to "seen once" by R19-21 (§17), 2026-12-01 |
| R19-8 | #82 finding 1 | When local E2E times out on navigation (not on an assertion) twice in a row, the builder runs the same tests once on the base commit. If they stall there too, it stops running E2E locally, relies on CI's run, and says so in the handoff's Checks. Each local run over 5 minutes also costs the builder a full cache rewrite, about $0.50 at 200k on Sonnet. Taken by the owner, in ProdHarnessConfig#11; withdrawn to "seen once" by R19-21 (§17), 2026-12-01 |
| R19-9 | #92 finding 2 | A diagnosis names the exact check it tested and its result, and recommends only fixes it tested, or marks one "untested". `/scope` plans the tested check, or says at G1 that the plan's check differs from it and hasn't been run. Taken by the owner, in ProdHarnessConfig#11 |
| R19-10 | #86 finding 1 | `review`'s G2 step decides where each approved item goes before building any. The session handles only doc and rule text and code fixes of a few lines in one or two files. New scope the owner adds at G2 goes through `build <n> amend` whatever its size, written into the plan's `### <k>. G2 fixes`. Drop or narrow "The same goes for a change the owner asks for here" so it can't read as covering new scope. Taken by the owner, in ProdHarnessConfig#11. Widened by §38 at the D27 meta-analysis ([research/20](20-d27-meta-analysis.md) §12), 2026-12-12 |
| R19-11 | #86 finding 2 | After any push, the waiting step compares the PR's head with the pushed SHA, and watches CI by that SHA rather than with `gh pr checks --watch`. If the PR hasn't moved within 2 minutes, the session pushes one empty commit (`chore: resync the PR with its branch`), says so, and goes on, without a dialog. Taken by the owner, in ProdHarnessConfig#11; withdrawn to "seen once" by R19-21 (§17), 2026-12-01 |
| R19-12 | #93 finding 3 | When an acceptance criterion rests on a check that varies between runs (a real-model eval, a model judge), `/scope` sets its rule at G1: the number of runs, how many fails a case may have (for example none twice in three), and whether a baseline on `main` is needed. The criterion is then judged by that rule. Held as seen once at the D27 meta-analysis ([research/20](20-d27-meta-analysis.md) §12), 2026-12-12 |
| R19-13 | #97 finding 2 | A check the owner runs that prints long output (a real-model eval) writes its full log to `.harness/work/<n>/` and prints only the gate's result and the failing cases with their reasons. The plan's manual-check line and `review` ask the owner for that summary, never the full log; the session reads a failing case's full answer from the file only when it needs it. Each project's eval script carries the split; the harness carries the rule. Closed by the owner after #109 (2026-12-02), with no harness change: TIMC's eval now ends with a tally of each run's failures (PR 119), so the session read only the failing case's reasons and the owner pasted only the tally (#109 finding 3) |
| R19-14 | #83 finding 1 | When an issue ends in a promotion (a launch: the promote PR, a tag, production checks), `/scope` plans those steps for `/close <n>`, which runs in a fresh session after the PR merges and already turns Auto-fix off for a PR it opens. The build's session ends at the ready note, and `close` follows the plan's launch steps before its cleanup. Taken by the owner, in ProdHarnessConfig#11 |
| R19-15 | #101 finding 3 (the owner's proposal) | In the terminal, where `review` stops on Sonnet and asks for `/model opus`, the stop says to run `/clear`, then `/model opus`, then `/review <n>`. The switch rewrites the whole cache on Opus anyway, so §29's reason to stay in the build's session doesn't hold there, and `review` works from the plan, the handoff and the PR. Before stopping, the session writes into the handoff what the review needs that is only in the conversation (the owner's device results, decisions since G1). Measured on the four terminal runs: the switch came at 72k on #80, 117k on #81 (an 84k write, $0.67; about $0.74 saved), 71k on #82 and 196k on #101 ($1.57; about $1.50 saved). At a small context it costs nothing, and `/clear` isn't an owner turn. The app needs no change. Taken by the owner, in ProdHarnessConfig#11; withdrawn with R19-19 (the app), 2026-12-01 |
| R19-16 | #105 finding 2 (from the owner's `/clear`) | On any platform, when the build's session has grown past 130k before `/review` (owner checks or rounds done in it; the owner set it from 150k to 100k, then at the crossing point between the reads saved and the cost of rebuilding the context, after #107), the session says to run `/clear`, then `/review <n>`, instead of reviewing in place. Before saying so, it writes into the handoff what the review needs that is only in the conversation (the owner's results, decisions and scope changes since G1). This widens ProdHarnessConfig#11 §12 from the terminal to both platforms. On #105 the review ran at 81k–131k instead of from 343k, about $0.80 cheaper. Taken by the owner, in ProdHarnessConfig#11. Its number replaced by §30 at the D27 meta-analysis ([research/20](20-d27-meta-analysis.md) §12), 2026-12-12 |
| R19-17 | #85 finding 1 | A "draft first" route that iterates on a visual prototype with the owner writes each round's decisions to `.harness/work/<n>/draft/decisions.md` as it goes. Past §13's crossing (about 130k), between rounds, it says to run `/clear`, then `/route <n>`, which resumes the draft from `route.md` and the draft folder rather than starting over. On #85 the draft session reached 358k over five rounds, with 55 calls over 200k and 53 screenshots in context, for $10.56. One `/clear` after round 2 (258k) would have saved about $1.20 in reads, less about $0.45 to rebuild, and kept the peak near 220k. Taken by the owner, in ProdHarnessConfig#11; withdrawn to "seen once" by R19-21 (§17), 2026-12-01 |
| R19-18 | The weight review (2026-12-01) | The narrow re-review runs only when a G2 fix changed code: after `build <n> amend`, or a code fix made in the session. When every fix was doc or rule text made in the session, the session pushes, waits for CI and posts the ready note, with no red-team re-brief and no narrow `ui-check`, unless the owner asked for one. On #79, #82 and #107 the fixes were doc and wording only, and their re-reviews found nothing (one note on #107), at about $0.20 of red-team each plus three or four main-session calls past 120k. The re-reviews that found something followed code: #84's blocking regression and #81's three findings after amends, and #86's two stale docs after a code change built in the session. A step off most small G2 answers, about $0.35 each. Taken by the owner, in ProdHarnessConfig#11, §15, with R19-22. Narrowed by §31 and §42 at the D27 meta-analysis ([research/20](20-d27-meta-analysis.md) §12), 2026-12-12 |
| R19-19 | The weight review (2026-12-01) | Close the `terminal` trial and keep one platform's path. With the app: `settings.json`'s `model` goes from `opusplan` to `opus`; `build`'s last line drops `/model opus` (wrong in the app already, #85 finding 5); `review`'s stop on Sonnet goes; ProdHarnessConfig#11 §12 is withdrawn and R19-6 and R19-15 close; the meta-question on one harness or two is answered. With the terminal, the app's branches go instead. In the terminal, Standard (UI) runs had a $15.85 median over 4 runs and 16.5 turns, and the app's $13.99 over 3 and 14 turns. The `/model opus` switch was an off-path turn and a full cache rewrite on #80, #81, #82, #84 and #101. The cost gap is within the spread of so few runs on different issues; the gain is one path to keep, not a proven saving. Taken by the owner, in ProdHarnessConfig#11, §16: the app, the owner's choice |
| R19-20 | The weight review (2026-12-01) | A candidate enters the next version's issue only if it removes or replaces a step or rule, has been seen on two runs or more, or fixes a wrong result or a safety failure. Otherwise it stays in the log, marked "seen once", until another run shows it. `/trail`'s findings add one question: what could this run have done without? The D27 meta-analysis weighs each D27 change's measured value before any addition. Fifteen runs gave 17 candidates. D27 had 31 changes, 6 of them removals, and #11 now has 14 sections with none. Some fix earlier ones: §29's review in the build's session led to §13's ceiling, then §14's clearing between draft rounds; and §6 brings back a narrow form of the known failures X2 removed, one run after X2. Taken by the owner, in ProdHarnessConfig#11, §17. "Two runs" means the same cause: confirmed at the D27 meta-analysis ([research/20](20-d27-meta-analysis.md) §12), 2026-12-12 |
| R19-21 | The weight review (2026-12-01), under R19-20 | Move the #11 sections that rest on one run and add a step back to the log as "seen once": §6, a red CI also red on `main` (#82, a flaky test; a new handoff form for `handoff-check` to parse); §7, the builder's E2E stop (#82, during the Defender scan, a fault of the machine); §10, the head check and empty commit after every push (#86, one dropped push); and §14, clearing between draft rounds (#85). Each comes back if a second run shows it. §7's "to weigh" note (a long local suite costs a cache rewrite on any machine) would be a candidate of its own. §1–§3, §8, §9, §11 and §13 stay: each replaces a step, recurred, or fixes a wrong result. §4 and §5 are the owner's proposals, and §12 goes with R19-19. Taken by the owner, in ProdHarnessConfig#11, §17: §6, §7, §10 and §14 withdrawn |
| R19-22 | The weight review (2026-12-01), the owner's addition | The fix loop after G2 waits for CI once, on the final head, before the ready note: a fix commit is pushed and the session goes on, so a re-review runs beside CI. Once review has started, the handoff's `PR head` line isn't rewritten: the ready note states the head. Nothing reads that line after review starts (`close.cjs` reads only `Branch:`, `session-state` only `Status:`); it exists for a `/review` begun after the owner's tweaks (#9 §3, from D26's #46 and #67). `--verify-head` also checks `requiredCiChecks` by name, so that check stays, on the final head without the file. On #107, CI took 7 of the G2 answer's 10 minutes. Taken by the owner, in ProdHarnessConfig#11, §15 |
| R19-23 | #115 finding 3 | G2's decisions take the findings' numbers. A finding's decision carries that finding's number, and a decision that isn't a finding (drafted wording, a follow-up issue, an owner step) follows with a letter (A, B), so one reply by number answers each once. It replaces D25's separate decision numbering, with no new step. On #115 the report numbered six findings and seven decisions apart. The owner answered by finding number, so decision 3, the drafted rule wording, went unanswered: one more turn. Seen once; it replaces a rule, so it may go to the next version's issue. Taken by the owner, in ProdHarnessConfig#11, §19 |
| R19-24 | #115, the "could have done without" (with #86) | **A removal.** After G2 fixes made in the session, `ui-check` doesn't re-run. The red-team's narrow re-review covers the changed lines, and a visible change the owner chose in a dialog has already been looked at. `ui-check` re-runs narrow only after `build <n> amend`. Narrow re-checks after fixes in the session: #86 ($0.65, four failures, all earlier or by design) and #115 ($0.74, nothing). After amends: #81 ($0.82, two findings from the amend's own fixes), #84 ($1.36, nothing beyond the red-team's) and #85 ($0.62, nothing). It would save about $0.70 and 4 minutes on a UI run whose fixes stay in the session. It narrows ProdHarnessConfig#11 §15's re-review for UI runs. Taken by the owner, in ProdHarnessConfig#11, §18. Merged into §31 at the D27 meta-analysis ([research/20](20-d27-meta-analysis.md) §12), 2026-12-12 |
| R19-25 | BBH #196 finding 1 | `close.cjs` accepts a local tip that the merged PR's head contains (`git merge-base --is-ancestor <local> <PR head>`), not only an equal one: such a branch holds nothing the PR lacks, so the cleanup is as safe. When the tip isn't contained, the message says which side has the extra commits. On #196 the owner pressed GitHub's "Update branch" after the ready note; the merged head was that merge commit, and `close.cjs` exited 3 saying the local branch "holds work the PR did not", the reverse. One owner turn and $0.14. It replaces a check with a narrower one and fixes a wrong result, so it may go to the next version's issue. Taken by the owner, in ProdHarnessConfig#11, §20 |
| R19-26 | BBH #196 finding 2 | `ui-check` treats a denied command as closing only that command's route: it tries the platform's own route (UI Automation reads on Windows, `adb` on Android) before reporting a platform not run, and crops images without PowerShell's `System.Drawing` when that is denied. On #196 the classifier denied two image crops, and the agent skipped Windows without trying the UI Automation reads that ran on #193; the owner checked the red-team's high finding by hand, and three Windows criteria went untested. Seen once |
| R19-27 | BBH #191 finding 3 | When the G2 report has several decisions, the next-step box asks about all of them at once ("All as recommended?" first), not the first decision with its options, so one answer still covers the report. On #191 the box asked only decision 1, the owner answered with its button, and the session asked decisions 2–4 in a dialog: one more turn. On #197 the box asked about all four, and one answer did. Seen once |
| R19-28 | BBH #196 finding 3 and #191 finding 4 | ProdHarnessConfig#11 §18 narrows: after G2 fixes made in the session, `ui-check` still re-runs narrow when a fix answers a failure `ui-check` found on the device, and is skipped only when every fix is a visible change the owner chose, or doc and wording text. On #196 the re-check confirmed the open-row fix ($0.58), and on #191 it was the fix's only device test ($0.60). Both times the red-team's code re-review couldn't show the behaviour. Seen on two runs, and it keeps §18 from shipping an untested device fix, so it may go to the next version's issue. Taken by the owner, in ProdHarnessConfig#11, §21, which narrows §18. Merged into §31 at the D27 meta-analysis ([research/20](20-d27-meta-analysis.md) §12), 2026-12-12 |
| R19-29 | BBH #72 finding 1 | `/route` closes a parent issue (not an Epic) whose sub-issues are all closed, as its own split comment plans: a summary comment listing them, and the close, without asking, unless the parent has scope of its own left. Its docs audit stays with the Epic's close. On #72 `/route` had no route for it, asked, and the owner took the recommended close: one turn and five minutes. It replaces a dialog, but parents like #72 are rare. Seen once |
| R19-30 | BBH #205 finding 4 | When a change supersedes Dependabot PRs (it takes their update, or adds an ignore rule for them), the plan leaves closing them to Dependabot, and `/close` only reports any still open, without asking. On #205 Dependabot closed the three ignored PRs six seconds after the merge; #163, whose update the PR took, was still open two minutes later, and `/close` asked: one turn. It replaces a question, but such runs are rare. Seen once |
| R19-31 | BBH #196 finding 1, BBH #167 finding 4 | `review`'s ready note reads whether the base branch requires an up-to-date branch (a ruleset's or branch protection's strict required checks). When it does and the branch is behind, the note says the merge needs GitHub's "Update branch" first, and that its merge commit needs CI only, not a re-review, since `/close` accepts it (#11 §20). It replaces the sentence "Updating it creates a new head, which needs CI and a re-review again" in `review`. On #196 and #167 the note discouraged updating, the ruleset required it, and the owner pressed "Update branch" anyway. It fixes advice that couldn't be followed, seen on two runs, so it may go to the next version's issue. Taken by the owner, in ProdHarnessConfig#11, §22 |
| R19-32 | The owner's proposal, 2026-12-07 | The harness writes to the owner in technical, technically accurate terms. The plan, the G1 and G2 dialogs, the handoff, the ready note, the PR body and `/close`'s report name each process, data structure, algorithm and strategy by its standard term (a debounced handler, an idempotent upsert, an optimistic update with rollback), not a paraphrase. That way each owner turn shows where the work is heading and what the PR will contain. No pasted code: a `file:line` pointer or the symbol's name stands in for it. A term is used only when it's what the code does (working agreement 7). The harness has no rule today for the language of its own text; working agreement 1's "wording" is the project's. One line in `CLAUDE.md`'s working agreements, no new step. An owner's proposal, like R19-5. Watch on the next runs: the owner's off-path turns that ask what a plan, dialog or note means. Taken by the owner, in ProdHarnessConfig#11, §23 |
| R19-33 | IM #183 finding 2 | A plan step that rewords a standing rule (an ADR, a line of `.claude/CLAUDE.md`) approved word for word at G1 is applied by the builder with the Edit tool, one file per edit, not inside a script that edits several files. If auto mode's classifier still denies it, the build stops as on #183: sub-phase uncommitted, the approved text in the reply. On #183 one Node script edited ADR-001, `.claude/CLAUDE.md` and three docs, and the classifier denied it as "Destructive or Unwanted Actions". The owner allowed it in chat, and a second fork finished: one turn, about $0.58. On #182 a builder's edit to the same ADR file went through. On IM #184 the plan instead left the owner's rule lines as drafts for G2 (working agreement 9), and the main session committed them after the G2 answer with no denial and no extra turn: a second route that already works. IM #185 took it again, for a `guardrails-review` line proposed word for word at G2. On IM #181 the builder applied three rule texts approved at G1 (in `.claude/CLAUDE.md`, `.claude/rules/ui.md` and ADR-015) in one Node script with six other files, and nothing was denied. Seen once |
| R19-34 | IM #184 finding 3, IM #185 finding 3 | No step leaves a doc line "for `/close`" outside an Epic close. `/close` has no docs step there. A doc line the change makes stale is fixed in a sub-phase, or the plan names it for the owner or for the Epic's close (its knowledge audit), and the handoff and the ready note say the same. On #184 the review left two Roadmap lines for `/close`, and the ready note said `/close` would update them. On #185 the plan itself said "`Docs/Project_Roadmap.md:47`: the Epic 3 bullet, left for `/close`", and the handoff and G2 repeated it. Both times `/close` listed the lines as still to do. On IM #186, before §24 is installed, the plan and G2 left the Roadmap line for the Epic close instead. Seen twice. Taken by the owner, in ProdHarnessConfig#11, §24 |
| R19-35 | IM #185 finding 4 | `ui-check` keeps every file it makes inside its scratch area. It reads a download in the page (patching every save path of the PDF library, synthetic clicks included) or saves it to its scratch folder. A file that lands anywhere else is reported to the main session, which tells the owner, and the agent doesn't delete it. On #185 the narrow re-check's test PDF reached the owner's Downloads folder through a save path its patch missed, and the agent deleted it there with `rm`. A safety fix. Taken by the owner, in ProdHarnessConfig#11, §25 |
| R19-36 | IM #186 finding 4 | When `build amend` departs from the approved fix's behaviour (as it may, reporting it), it searches the docs and comments for the old behaviour's statement and updates them in the same commit, as `CLAUDE.md`'s rule on untrue docs asks. On #186 the amend changed "a second run changes nothing" and left README step 6 and the script's header comment saying it; the narrow re-review found them, and fixing them cost an off-path turn and $0.37. Seen once |
| R19-37 | IM #153 finding 4 | After G2 fixes made in the session, a fix with no visible effect today counts with #11 §18's skips: the red-team's narrow re-review reads it, and `ui-check` doesn't re-run. An example is a selector scoped for a latent finding. #11 §21's re-run stays for a fix to a failure the user can see. On #153 the two UI fixes were a selector the G2 report said "can't be seen today" and a refusal's wording. §18 skips the wording, but neither §18 nor §21 names the selector, so the re-check ran: 55 calls, $0.82, 7 of 7 passing, beside a $0.27 re-review of the same lines. None of D27's narrow re-checks has yet found a new failure; on BBH #196 and #191 it was the fix's only device test, which §21 keeps. A removal. Taken by the owner, in ProdHarnessConfig#11, §26. Merged into §31 at the D27 meta-analysis ([research/20](20-d27-meta-analysis.md) §12), 2026-12-12 |
