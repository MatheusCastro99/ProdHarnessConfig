# ProdHarnessConfig

A production harness for [Claude Code](https://code.claude.com/docs): the workflow, skills, subagents, hooks and scripts I use to take a GitHub issue from plan to merge, with a person deciding at two gates and the agent doing the rest.

It was built from measured session data, and it's measured on every issue it runs. Against one long session ($9.99 for a typical issue at list price), the D24 version cost about 40% less per issue, D25 about 17% less and D26 about 13% less. D27 cost about 15% **more**. All four held about half the context, with fewer messages from me. Most of D27's messages off the planned path were my own checks and the scope I added, not the harness's steps, but the figure stands until the next version beats it (see [Results](#results)).

**Who this is for:** developers who already use Claude Code on real projects, and want a repeatable way to run it on issues that keeps cost and context down without giving up review. You'll need GitHub, CI on pull requests, the habit of reading, filtering, and evaluating a plan before it's built, and also the habit of reviewing commits closely against the implementation goal and personal quality standards.

**What this is not:**
- **A framework or a product.** It is one owner's working setup, documented so you can adapt it.
- **Hands-off.** The design assumes someone approves every plan, decides every review finding and merges by hand. Those gates are part of the architecture.
- **Settled.** The current version, D28, ships the fixes and removals from D27's measurements ([research/20](Evidence/research/20-d27-meta-analysis.md)), and is measured on the runs that follow.

## How an issue goes

```mermaid
flowchart LR
  %% --- BLOCK DEFINITIONS ---
  A["Block A: Scope"]
  B["Block B: Build"]
  C["Block C: Review"]
  D["Block D: Close"]

  G1(["G1: Plan Review"])
  G2(["G2: PR Review, <br/>CI, and <br/>Findings Triage"])

  %% --- UPWARD GAIT LINES ---
  A --> G1
  C --> G2

  %% --- G1 CONDITIONAL BIFURCATIONS ---
  G1 -.->|"Revise"| A
  G1 -.->|"Approved"| B

  %% --- MAIN AUTOMATION HANDOFF ---
  B --> C

  %% --- G2 CONDITIONAL BIFURCATIONS ---
  G2 -.->|"Fix Findings"| B
  G2 -.->|"PR Approved and Merged"| D

```

1. **`/route <n>`, then `/scope`:** `/route` reads the issue and picks its route: most issues go straight to `/scope`, and some get a draft, an audit or a diagnosis first. `/scope` surveys the code, asks its open questions with a recommendation each, and writes one plan. You approve it (**G1**).
2. **`build`:** a forked Sonnet subagent implements the plan one sub-phase at a time, with a check per sub-phase. It opens a draft PR, waits for CI and writes a handoff.
3. **`review`:** starts by itself in the same session, on Opus, unless the plan names a step only you can do first. It briefs a read-only red-team on the handed-off commit, triages its findings with the PR's comments, and brings you one report with every decision labelled (**G2**). It fixes what you approve, and re-reviews the fixes that could do harm.
4. **You merge;** then `/close <n>` cleans up. An Epic closes with one command, `/close <n> epic`.

Each step starts from a file (the plan, the handoff), and the build runs forked, so no session carries the whole issue. A **Small** tier runs the same gates in one session for single-step issues. Hooks enforce the rest: no stop while checks fail, and no hand-off on a moved commit. Permission rules, backed by a GitHub ruleset, rule out a merge or a force push.

The details are in [Docs/01. The workflow](Docs/01-workflow.md).

## Results

From [research/16](Evidence/research/16-d26-meta-analysis.md) (up to D26) and [research/20](Evidence/research/20-d27-meta-analysis.md) (D27): 116 issue runs, each re-priced from its transcripts by one script ([`runs.js`](Evidence/research/scripts/runs.js)). 15 ran before the harness: 10 code issues on BabyBuddyHelper (.NET MAUI) and 5 docs issues on HarnessEngineering101. 101 ran with it, on BabyBuddyHelper, InvoiceMe (MERN) and ThisIsMatheusCastro (Next.js).

| | Before the harness (10 code issues) | D24, Standard tier (5 issues) | D25, Standard tier (10 issues) | D26, Standard tier (21 issues) | D27, Standard tier (14 issues) |
|---|---|---|---|---|---|
| Median cost per issue | $9.99 | **$6.03** | **$8.32** | **$8.67** | **$11.54** |
| Median main-session peak context | 291k tokens | **125k** | **145k** | **152k** | **159k** |
| Median owner messages per issue | 11 | **7** | **9** | **9** | **9.5** |
| Median lines added per issue | — | 243 | 795 | 423 | 506 |

- **The biggest single change** was running the build forked on Sonnet. Its cost stayed flat on D25's issues, about three times the size of D24's (builder median $1.02, against $1.11).
- **D25 cost more than D24, and none of its own changes caused it.** The review session made its G2 fixes on Opus at high context (+$0.78 per run), and planning took more rounds with the owner (+$0.51).
- **UI work is what made D26 dearer.** Its Standard code runs with a UI check cost a median $11.14, and those without one $5.16.
- **D27 cost more than any version before it, and missed most of its targets.** Cost and messages rose in every code group: Standard with a UI check to $12.80, Standard without one to $10.77, and Small code from $3.66 to $7.81.
- **Most of that extra isn't the harness's own.** Of D27's 98 messages off the planned path, 60 were my own checks and the scope I added, and 84 were on one project, ThisIsMatheusCastro. The harness caused 22 to 25 of them.
- **One thing got cheaper for certain:** closing an Epic, the most alike work in all three projects, went from a median $8.16 to $6.11.
- **D28 takes steps out.** The review starts by itself, the checks after G2 run only where a fix could do harm, and a hook and a lane that didn't earn their place are gone. Its bar is D27's medians. It hasn't run yet.
- **Quality held.** Every blocking finding on D27, seven in all, was fixed before its merge. Escapes are still being tracked; the ones recorded so far are doc lines.
- **Caveats:**
  - The costs are list-price equivalents; I'm on a subscription.
  - The samples are small, with one owner, so the medians show direction, not effect size.
  - The columns come from different repositories and issue sizes: the baseline is BabyBuddyHelper only, D24 is mostly InvoiceMe, and D25 is mostly ThisIsMatheusCastro, a new site.
  - D27's column leaves out 5 ThisIsMatheusCastro runs made in the terminal as a trial. With them, its medians are $13.76 and 13 messages.
  - D26's median was $9.64 in earlier versions of this page: one more run, finished after that count, brought it to $8.67.
  - The runs are logged in [research/14](Evidence/research/14-d26-validation.md) (D26) and [research/19](Evidence/research/19-d27-validation.md) (D27).

## Get started

**[Onboard/GET_STARTED.md](Onboard/GET_STARTED.md)** covers:
- prerequisites;
- describing your project in a `harness.json`;
- installing with `Onboard/install.cjs`, a dry run first;
- writing your `CLAUDE.md`;
- a first issue, end to end.

Not on Claude Code? **[Platform_Neutral/](Platform_Neutral/README.md)** separates the ideas that carry over to any agent (the gates, the contracts, the fresh-context reviewer, the docs check, pricing each run) from the Claude Code features used to build them. It also has a setup prompt for any agent.

## Design principles

- **The owner decides; the agent recommends.** Every open decision comes as options with one recommended, and nothing outside the plan gets built without asking.
- **End the session at the gate.** Cost tracks calls × context, so every block starts fresh from a file instead of carrying the conversation.
- **The right model for each block.** Opus plans and reviews; Sonnet builds and surveys.
- **Review one commit, independently.** The red-team never sees the builder's reasoning. A push after the handoff makes the review refuse.
- **Enforce with code, not with prompts.** Exit codes, gates and server-side branch rules, wherever a rule can be checked.
- **Measure before claiming.** Every change is judged on priced runs, and the data and the script are in the repo.

## Repo map

```
README.md                  this page
.claude/skills/trail/      /trail: records a finished run in the research (this repo only)
.claude/skills/meta-analysis/  /meta-analysis: a version's runs to research and the next version (this repo only)
.claude/workflows/         meta-analysis-run, the workflow that skill runs
Docs/                      reference: workflow, skills and agents, hooks and scripts, harness.json, installer
Onboard/                   Get Started and the installer, install.cjs
Platform_Neutral/          the ideas without Claude Code, and a setup prompt for any agent
harness/.claude/           what gets installed: CLAUDE.md template, settings, skills, agents, hooks, scripts, lib
projects/<Project>/        each project's harness.json, install.json and vendored skills
test/                      node --test suites for the hooks, scripts, installer and configs
Evidence/
  OPTIMIZATION_PLAN.md     the design record: decisions D1–D28, with § numbers the code cites
  ADOPTION_PLAN.md         how the harness was adopted in the two projects
  research/                the measurements, pilot by pilot, and the pricing scripts
  Independent_Assessments/ other AI models' assessments: four of the first plan, three of D26 at 9d6087f, and the reviews of them
  harness_optimization_blueprint.md  the starting proposal
```

Run the tests with `npm test` (Node 22 or later).

## Related

- [HarnessEngineering101](https://github.com/MatheusCastro99/HarnessEngineering101): the study repository this harness came out of.
- [bruno-agent-pipeline](https://github.com/resende-bruno/bruno-agent-pipeline): A mobile approach to Harness Engineering.

## License

[MIT](LICENSE). The vendored `frontend-design` skill under `projects/InvoiceMe/vendor/` keeps its own license (Apache-2.0).
