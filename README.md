# ProdHarnessConfig

A production harness for [Claude Code](https://code.claude.com/docs): the workflow, skills, subagents, hooks and scripts I use to take a GitHub issue from plan to merge, with a person deciding at two gates and the agent doing the rest.

It was built from measured session data, and it's measured on every issue it runs. Against one long session ($9.99 for a typical issue at list price), the D24 version cost about 40% less per issue, D25 about 17% less and D26 about 4% less, each with about half the context and fewer messages from me. D26's issues were mostly UI work, and its runs without a UI check cost about half as much as those with one (see [Results](#results)).

**Who this is for:** developers who already use Claude Code on real projects, and want a repeatable way to run it on issues that keeps cost and context down without giving up review. You'll need GitHub, CI on pull requests, the habit of reading, filtering, and evaluating a plan before it's built, and also the habit of reviewing commits closely against the implementation goal and personal quality standards.

**What this is not:**
- **A framework or a product.** It is one owner's working setup, documented so you can adapt it.
- **Hands-off.** The design assumes someone approves every plan, decides every review finding and merges by hand. Those gates are part of the architecture.
- **Settled.** The current version, D27, ships the fixes from D26's measurements ([research/16–18](Evidence/research/16-d26-meta-analysis.md)), and is measured on the runs that follow.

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
3. **`/review <n>`:** in the same session, on Opus, briefs a read-only red-team on the handed-off commit, triages its findings with the PR's comments, and brings you one report with numbered decisions (**G2**). It fixes what you approve and re-reviews once.
4. **You merge;** then `/close <n>`, in a fresh session, cleans up. An Epic closes with one command, `/close <n> epic`.

Each step starts from a file (the plan, the handoff), and the build runs forked, so no session carries the whole issue. A **Small** tier runs the same gates in one session for single-step issues. Hooks enforce the rest: no stop while checks fail, and no hand-off on a moved commit; docs a change may have made stale are reported for the review. Permission rules, backed by a GitHub ruleset, rule out a merge or a force push.

The details are in [Docs/01. The workflow](Docs/01-workflow.md).

## Results

From [Evidence/research/16](Evidence/research/16-d26-meta-analysis.md): 83 issue runs, each re-priced from its transcripts by one script ([`runs.js`](Evidence/research/scripts/runs.js)). 15 ran before the harness: 10 code issues on BabyBuddyHelper (.NET MAUI) and 5 docs issues on HarnessEngineering101. 68 ran with it, on BabyBuddyHelper, InvoiceMe (MERN) and ThisIsMatheusCastro (Next.js). D26 is the first version measured in all three.

| | Before the harness (10 code issues) | D24, Standard tier (5 issues) | D25, Standard tier (10 issues) | D26, Standard tier (20 issues) |
|---|---|---|---|---|
| Median cost per issue | $9.99 | **$6.03** | **$8.32** | **$9.64** |
| Median main-session peak context | 291k tokens | **125k** | **145k** | **152k** |
| Median owner messages per issue | 11 | **7** | **9** | **9** |
| Median lines added per issue | — | 243 | 795 | 477 |

- **The biggest single change** was running the build forked on Sonnet. Its cost stayed flat on D25's issues, about three times the size of D24's (builder median $1.02, against $1.11).
- **D25 cost more than D24, and none of its own changes caused it.** The review session made its G2 fixes on Opus at high context (+$0.78 per run), and planning took more rounds with the owner (+$0.51).
- **D26 costs more again, and UI work is why.** Its Standard runs with a UI check cost a median $11.14, and those without one $5.16. The UI-check agent read its screenshots into its context, and re-ran in full after each fix round. G2 fixes moved to the builder without making the review session cheaper. The rates didn't change. ProdHarnessConfig#9 holds the fixes, to be built and measured next.
- **Small issues got cheaper:** D26's Small code runs cost a median $3.66, against $3.99 on D25.
- **Quality held.** No blocking finding was left at merge. The first escapes recorded, five doc lines that no longer matched the code, were caught by an Epic's knowledge audit, not by a user.
- **Caveats:**
  - The costs are list-price equivalents; I'm on a subscription.
  - The samples are small, with one owner, so the medians show direction, not effect size.
  - The columns come from different repositories and issue sizes: the baseline is BabyBuddyHelper only, D24 is mostly InvoiceMe, and D25 is mostly ThisIsMatheusCastro, a new site.
  - The Small tier is cheaper when nothing heavy follows the plan: a median of $3.99 on code issues and $5.37 on docs issues under D25.
  - D26's runs are logged in [Evidence/research/14](Evidence/research/14-d26-validation.md).

## Get started

**[Onboard/GET_STARTED.md](Onboard/GET_STARTED.md)** covers:
- prerequisites;
- describing your project in a `harness.json`;
- installing with `Onboard/install.cjs`, a dry run first;
- writing your `CLAUDE.md`;
- a first issue, end to end.

Not on Claude Code? **[Platform_Neutral/](Platform_Neutral/README.md)** separates the ideas that carry over to any agent (the gates, the contracts, the fresh-context reviewer, the docs gate, pricing each run) from the Claude Code features used to build them. It also has a setup prompt for any agent.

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
  OPTIMIZATION_PLAN.md     the design record: decisions D1–D26, with § numbers the code cites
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
