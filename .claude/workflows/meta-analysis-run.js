export const meta = {
  name: 'meta-analysis-run',
  description: 'Meta-analysis of a harness version in seven steps: read the runs, analyse them by dimension, verify every claim, design the next version, challenge the design, write the drafts, check the figures',
  whenToUse: 'Started by the /meta-analysis skill in ProdHarnessConfig, with the args it prepares. Not for direct use.',
  phases: [
    { title: 'Read', detail: 'Sonnet readers: the runs in batches, then one for the tracker, the observations issue and the harness', model: 'sonnet' },
    { title: 'Analyse', detail: 'Opus analysts, each taking several dimensions or open questions in turn' },
    { title: 'Verify', detail: 'one fresh verifier over every claim: numbers, cause and reach' },
    { title: 'Design', detail: 'one designer: lightest first, then quality, then owner turns' },
    { title: 'Challenge', detail: 'one fresh critic: judges each change, fills the gaps, settles the plan' },
    { title: 'Write', detail: 'one writer: the draft meta-analysis, then the issue sections' },
    { title: 'Check', detail: 'one fresh checker: the critic\'s new claims, then every figure in the drafts' },
  ],
}

// ---- Inputs: `node Evidence/research/scripts/meta-steps.cjs steps <work>` prints them, with what is already filed ----
const A = args || {}
for (const k of ['repo', 'config', 'prev', 'next', 'log', 'work', 'issue', 'prior', 'research', 'harness', 'steps']) {
  if (A[k] === undefined || A[k] === null) throw new Error(`meta-analysis-run: args.${k} is missing; run /meta-analysis, which prepares them`)
}
const W = A.work
const FILES = `Files, relative to the repo ${A.repo}:
- the validation log: ${A.log} (read only the lines you need, with Read's offset and limit);
- ${W}/manifest.json: the log's sections, runs with line ranges, tracker rows, questions, candidates;
- ${W}/stats.json: medians by group, block and project for ${A.config} and ${A.prev}, and each ${A.config} run's blocks (from runs.js);
- ${W}/weight.json: characters per harness file;
- ${W}/issue.md: ProdHarnessConfig#${A.issue}, the observations the owner has already taken for ${A.next};
- ${W}/decision.md: the issue that defined ${A.config} (what each of its changes was meant to do);
- the previous meta-analysis: ${A.prior.join(', ')};
- the harness itself: ${A.harness};
- ${W}/parts/: what the earlier steps filed. runs-*.json hold every run's record, tracker.json, issue.json and harness.json the maps;
- ${W}/claims.json: the claims so far, as "kept", "refuted" and "unverified". A script writes it; don't edit it.`
const RULES = `Rules:
- Every figure you state comes from stats.json, manifest.json, weight.json or a line of the log you cite as ${A.log}:<line>. Never compute a median yourself; stats.json has them. Counts you make over the log name what you counted.
- Samples are small: say n beside a median, and give direction, not effect size.
- Attribute each cost or turn to its cause: a harness step, the owner (a pause, a choice), the environment (the app, the OS, a limit) or the project (its size, its stack).
- Transcripts stay unread unless a claim can't be settled otherwise; then only \`node Evidence/research/scripts/trail.cjs\`, and quote figures, never text.
- Write only your own parts' files. Quote no personal details of the owner.
- An unfixed security finding goes in ${W}/security.md and nowhere else: the run, the log line and what it is, for the owner. Don't mention it in a part or a draft, not even that it exists.`

const CLAIMS = `{"claims": [{"id": "<part>-1", "text": "...", "figures": [{"value": "...", "source": "stats.json ... or ${A.log}:<line>"}], "runs": ["InvoiceMe #186"]}], "proposals": [{"title": "...", "type": "removal | replace | change | keep | trial | research", "claims": ["<claim id>"], "removes": "...", "adds": "...", "effect": "..."}], "leftOut": "what you left out, or an empty string"}`
const VERDICT = `{"id": "<claim id>", "verdict": "kept | refuted", "reason": "why, when refuted", "correction": "the claim put right, or an empty string"}`
const INTAKE = `Intake rule (ProdHarnessConfig#11 §17): a change enters the next version only if it removes or replaces a step, rule or check ("removes or replaces"); or the same cause was seen on two runs or more ("seen on two runs or more"); or it fixes a wrong result or a safety failure ("fixes a wrong result or a safety failure"); or the owner already took it, in issue.md ("owner taken"). Anything else is type research with intake "seen once".`
const PLAN = `{"summary": "...", "changes": [{"title", "type": "removal | replace | change | keep | trial | research", "observed", "claims": ["<claim id>, or issue§<n>"], "decided", "removes", "adds", "net": {"steps": 0, "ownerTurns": 0, "chars": 0}, "effect", "risk", "watch", "intake"}], "targets": [{"group", "target", "why"}], "coverage": [{"item": "...", "verdict": "one line"}]}`
const COVERAGE = `"coverage" holds one line for every item, so nothing is left out silently: each change of ${A.config} as "${A.config} §<n>" (decision.md's numbered sections: kept, changed, removed or never tested, and why); each open question as "q<n>" (its answer, or what would settle it); each candidate by its id; each observations section as "#${A.issue} §<n>". The script lists any you miss.`
const LENSES = `(1) Numbers: check every figure against stats.json, manifest.json, weight.json and the cited log lines; refute a figure that is wrong, unsourced, or computed where stats.json has the value. (2) Cause: refute a claim that charges the harness for what the owner, the environment or the project caused, or the reverse. (3) Reach: refute a claim drawn from one run or one project where the others say otherwise, or a median read past what its n supports; look for counterexamples in the runs.
Refute what can't be checked. When a claim is right but for a detail, keep it and give the correction.`

// ---- One agent per step. It files each part as it finishes it, so a cut-off step restarts at the part it was on. ----
const RECEIPT = { type: 'object', properties: { filed: { type: 'array', items: { type: 'string' } }, notes: { type: 'string' } }, required: ['filed', 'notes'] }
const milestones = (st, todo) => {
  const done = st.parts.filter(p => p.done)
  return `Your parts, in this order:
${todo.map(p => `- ${p.key}: ${W}/${p.file}${p.why ? ` (there is a file, but ${p.why})` : ''}`).join('\n')}
${done.length ? `Already filed by an earlier run, to read and not redo: ${done.map(p => `${W}/${p.file}`).join(', ')}.\n` : ''}Finish one part before you start the next. For each: write its file with the Write tool, then run
  node Evidence/research/scripts/meta-steps.cjs filed ${W} <part> "<one line on what you found>"
It checks the file and logs the milestone in ${W}/progress.md. If it names a problem, fix the file and run it again. This is what saves your work if the run is cut off, so never hold several finished parts back.
When every part is filed, return the parts you filed and, in notes, anything the next step should know in a sentence or two. Don't repeat the parts' contents.`
}
const unfinished = []
async function step(st, phase, ask, opts) {
  const todo = st.parts.filter(p => !p.done)
  if (!todo.length) { log(`${st.key}: already filed, skipped`); return '' }
  const r = await agent(`${ask(todo)}\n\n${milestones(st, todo)}\n\n${FILES}\n${RULES}`, { label: st.key, phase, schema: RECEIPT, ...opts })
    .catch(e => { log(`${st.key} failed: ${e && e.message}`); return null }) // a throw inside parallel() would otherwise pass as finished
  const left = todo.filter(p => !(r && r.filed.includes(p.key))).map(p => p.key)
  if (left.length) unfinished.push(`${st.key}: ${left.join(', ')}`)
  return r ? r.notes : ''
}
const of = kind => A.steps.filter(s => s.kind === kind)
// Nothing runs on an incomplete step: the run stops here, and the next one starts from the files.
const stopped = at => ({ stopped: at, unfinished, next: `Nothing filed is lost. Run \`node Evidence/research/scripts/meta-steps.cjs steps ${W}\` and start the workflow again with what it prints; never with resumeFromRunId.` })

// ---- 1. Read ----
const READ = {
  'read-runs': st => () => `Extract ${A.config} runs from the validation log for the meta-analysis: ${st.runs.join(', ')}.
Read each of these line ranges of ${A.log} in full: ${JSON.stringify(st.ranges)}. Write {"runs": [...]}, one record per run, in the same order:
{"run": exactly as listed above, "tier": as the log groups it, "cost": number, "turns": number as recorded, "offPath": [{"turn", "cause": "harness | owner | environment | project", "cost"}] for each owner turn off the planned path, "findings": [{"source": red-team, ui-check, narrow re-review, narrow re-check, G1, G2, build, close, CI, owner or after merge, "priority": number or null, "kind", "outcome": "fixed | declined | deferred | none | escaped"}], "steps": [{"step", "outcome": "earned | nothing | wrong | skipped | n/a", "cost": number or null, "note"}] for each harness step the run's findings and "could have done without" judge, "couldDoWithout": [...], "candidates": [ids it raised or touched], "notes": what a reader of the numbers alone would miss, with log lines}.
Keep each note to a sentence. This record is what every later step reads instead of the log.`,
  'read-side': st => () => `Map three sources for the meta-analysis of ${A.config}. Each part is ${CLAIMS}
- tracker: read the criteria tracker of ${A.log} (the rows at ${JSON.stringify(st.trackerLines)}) and ${W}/decision.md. For each change ${A.config} made, one claim (ids "tracker-1", ...): what it was meant to do, and per run whether it was met, partly met, not met or didn't apply, with the counts.
- issue: read ${W}/issue.md, the observations the owner has already taken for ${A.next}. One claim for every numbered section (ids "issue§<n>") with its facts and runs, and one proposal: its title, its type, what it removes and adds. Mark a withdrawn section as type research with "withdrawn" in effect.
- harness: map ${A.harness}, with ${W}/weight.json for sizes. For each step a run goes through (route, scope, the surveyor, G1, build, the builder, review, the red-team, ui-check, G2, the narrow re-review and re-check, the ready note, close) and each hook, script and rule that acts during a run, one claim (ids "harness-1", ...): what it does, which files hold it, their characters, and what it costs a run in steps or owner turns. No proposals.`,
}
phase('Read')
await parallel(['read-runs', 'read-side'].flatMap(kind => of(kind).map(st => () => step(st, 'Read', READ[kind](st), { model: 'sonnet', effort: 'medium' }))))
if (unfinished.length) return stopped('Read')

// ---- 2. Analyse: each analyst reads the runs once and takes its dimensions in turn ----
const ASK = {
  cost: `where ${A.config}'s price goes, by block, tier and project, against ${A.prev}; what pushed it up (first calls of fresh sessions, cache rewrites after pauses, builder context, UI checks, review rounds) and what would bring it down. Normalise by diff size where it changes the reading. Give the harness's own share one figure, and say which labels it rests on.`,
  turns: `owner turns on and off the planned path, their causes, the owner's waits and what they cost, against the targets; which harness steps add turns.`,
  comparability: `how far ${A.config}'s figures compare: across the projects, against ${A.prev} and earlier configs, trials kept apart, sample sizes, diff sizes. Which medians can be read as the harness's cost and which can't.`,
  held: `did each change of ${A.config} hold, from the tracker and the runs: met, partly, not, or never exercised. Which earned their place, which didn't, which were never tested, and how the previous meta-analysis's predictions came out.`,
  quality: `findings by source and priority, what each review step caught that nothing later would have, escapes after merge, wrong statements to the owner, and safety events, per project.`,
  yield: `each step, rule and check: its cost over ${A.config}'s runs against what it earned, from the runs' steps and the harness map. Name removal candidates: a step that has earned nothing over several runs, weighed against the runs where it did.`,
  candidates: `the open, seen-once and research candidates in manifest.json, and the owner-taken sections of issue.md: which the runs support, which they contradict, which recurred with the same cause since they were logged, and which conflict with each other.`,
}
phase('Analyse')
await parallel(of('analyse').map(st => () => step(st, 'Analyse', todo => `Analyse ${A.config} for its meta-analysis. Read every ${W}/parts/runs-*.json, and tracker.json, issue.json and harness.json, once; then take these parts in turn:
${todo.map(p => `- ${p.key}: ${ASK[p.key] || `the log's open question "${p.title}" (${A.log}:${p.line}; read that bullet in full). Answer it from the data, or say what data would settle it.`}`).join('\n')}
Each part is ${CLAIMS}
Claims carry the whole analysis from here, so make them few and checkable: at most 10 for a dimension and 5 for a question, each under 700 characters, one finding each, with every figure sourced. Don't repeat a claim of an earlier part of yours; cite its id.`, { effort: 'xhigh' })))
if (unfinished.length) return stopped('Analyse')

// ---- 3. Verify: one reader of every claim, who can also see where two parts disagree ----
phase('Verify')
for (const st of of('verify')) {
  await step(st, 'Verify', todo => `Try to refute the claims of ${A.config}'s meta-analysis. You didn't write them. Take the parts in turn; each "verdicts-<x>" judges the claims of ${W}/parts/<x>.json and is {"verdicts": [${VERDICT}]}, exactly one per claim.
Put every claim through three lenses:
${LENSES}
You see all the parts, so where two claims give different figures for the same thing, refute or correct the wrong one.`, { effort: 'high' })
}
if (unfinished.length) return stopped('Verify')

// ---- 4. Design ----
phase('Design')
for (const st of of('design')) {
  await step(st, 'Design', () => `Design ${A.next}, the next harness version, from the kept claims in ${W}/claims.json (with their corrections), the proposals in ${W}/parts/ that rest on them, and the owner-taken sections in ${W}/issue.md.
${A.goals ? `The owner's goals for ${A.next}: ${A.goals}\n` : ''}Work in this order, in one plan:
1. The lightest harness that keeps quality: remove or replace before adding. Every addition must pay for itself in the runs.
2. Then read it for escapes, wrong statements to the owner and safety events: put back what it can't do without.
3. Then read it for owner turns and waits: cut the ones that carry no decision, without the harness deciding for the owner.
Keep every owner-taken section unless the evidence contradicts it; then propose its replacement and say why. Merge duplicates. Order: removals and replacements, then fixes of wrong results and safety failures, then recurring changes, then the owner-taken sections, then one entry for what was seen once. Propose targets per group, each with ${A.config}'s result.
${INTAKE}
The part is ${PLAN}
${COVERAGE}`, { effort: 'xhigh' })
}
if (unfinished.length) return stopped('Design')

// ---- 5. Challenge: judge, fill the gaps, settle. One pass. ----
phase('Challenge')
for (const st of of('challenge')) {
  await step(st, 'Challenge', () => `Challenge the plan for ${A.next} in ${W}/parts/plan-draft.json, then settle it. You didn't write it.
- gaps: look for what the plan rests on without evidence, and for what the runs, the tracker, the previous meta-analysis's predictions or the harness map show that it doesn't address. Where it matters to a decision, find the answer yourself and write it as a claim (ids "gap-1", ...). The part is ${CLAIMS} Both lists may be empty. Don't pad it.
- plan: copy plan-draft.json to plan.json with \`cp\`, then edit plan.json in place; don't rewrite it whole. Judge each change by its evidence (is it carried by kept claims), its weight (net steps, turns and characters, and the intake rule) and its risk (what could regress, against the runs where a step earned its place). Drop, merge or amend what doesn't hold, add what the gaps show, and keep the coverage true to the result. Say in notes what you changed and why.
${A.goals ? `The owner's goals for ${A.next}: ${A.goals}\n` : ''}${INTAKE}
${COVERAGE}`, { effort: 'xhigh' })
}
if (unfinished.length) return stopped('Challenge')

// ---- 6. Write ----
phase('Write')
for (const st of of('write')) {
  await step(st, 'Write', () => `Write the drafts of ${A.config}'s meta-analysis from ${W}/parts/plan.json, ${W}/claims.json and ${W}/stats.json.
- draft-meta-analysis: research/${A.research}, in the style of ${A.prior[0]} (plain sentences, short paragraphs, tables where they compare). A header (date left as YYYY-MM-DD for the main session, the data: runs.json and ${A.log}, how to read the numbers), then these headings, as "## <n>. <title>": 1. The runs (by group and project); 2. Compared with ${A.prev}; 3. Where the price goes; 4. Did ${A.config} hold (each change); 5. Quality; 6. Owner turns; 7. The harness's weight and what each step earned (the removals); 8. The log's open questions (one subsection each); 9. The candidates and the owner-taken sections; 10. ${A.next}, change by change; 11. Targets; 12. Triage (each decision the owner must make, one line each, recommended option first). The plan's coverage has the verdicts sections 4, 8 and 9 need.
- draft-issue-sections: one section per change in the plan that isn't already an owner-taken section, under a heading "## From the meta-analysis of ${A.config} ([research/${A.research}](https://github.com/MatheusCastro99/ProdHarnessConfig/blob/main/Evidence/research/${A.research}.md))", as "## <n>. <title>", numbered on from ${W}/issue.md's last section. Each as the issue's sections are: **Observed** (runs), **Decided**, what it removes, **Watch**.
Cite only kept claims and the gap claims, with their corrections; a figure that isn't in a claim or stats.json stays out. Mention refuted claims only by count. Put the seen-once items in section 9, not 10.`, { effort: 'xhigh' })
}
if (unfinished.length) return stopped('Write')

// ---- 7. Check ----
phase('Check')
let notes = ''
for (const st of of('check')) {
  notes = await step(st, 'Check', () => `Check ${A.config}'s drafts before the owner reads them. You didn't write them. The part is {"gapVerdicts": [${VERDICT}], "fixes": ["one line per fix"]}, written last:
1. Try to refute each claim in ${W}/parts/gaps.json, the only claims nobody has checked, through three lenses:
${LENSES}
2. Check every figure in ${W}/draft-meta-analysis.md and ${W}/draft-issue-sections.md against claims.json, stats.json, manifest.json and weight.json. Fix each wrong or unsourced figure in place with the Edit tool, and whatever rests on a gap claim you refuted: correct it, or remove the sentence when nothing supports it. Change nothing else.
In notes, name any change in the plan that lost its evidence.`, { effort: 'high' })
}
if (unfinished.length) return stopped('Check')

return { files: ['draft-meta-analysis.md', 'draft-issue-sections.md', 'claims.json', 'parts/plan.json', 'parts/check.json', 'progress.md'].map(f => `${W}/${f}`), notes }
