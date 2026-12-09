export const meta = {
  name: 'meta-analysis-run',
  description: 'Meta-analysis of a harness version: extract every run, analyse by dimension, verify each claim through three lenses, design the next version on a judged panel, check completeness, write the draft',
  whenToUse: 'Started by the /meta-analysis skill in ProdHarnessConfig, with the args it prepares. Not for direct use.',
  phases: [
    { title: 'Extract', detail: 'Sonnet readers: the runs in batches, the tracker, the observations issue, the harness map', model: 'sonnet' },
    { title: 'Analyse', detail: 'one Opus analyst per dimension and per open question' },
    { title: 'Verify', detail: 'three refuters per dimension: numbers, attribution, generality' },
    { title: 'Design', detail: 'three designs of the next version, three judges, one synthesis' },
    { title: 'Complete', detail: 'a completeness critic, gap fills, a re-synthesis when they change it' },
    { title: 'Write', detail: 'the draft meta-analysis, the issue sections, the claims file, and a figure check' },
  ],
}

// ---- Inputs (prepared by the /meta-analysis skill; see its step 2) ----
const A = args || {}
for (const k of ['repo', 'config', 'prev', 'next', 'log', 'work', 'issue', 'batches', 'questions', 'tracker', 'candidates', 'issueSections', 'prior', 'harness', 'research']) {
  if (A[k] === undefined || A[k] === null) throw new Error(`meta-analysis-run: args.${k} is missing; run /meta-analysis, which prepares them`)
}
const W = A.work
const FILES = `Files, relative to the repo ${A.repo}:
- the validation log: ${A.log} (read only the line ranges you are given, with Read's offset and limit);
- ${W}/manifest.json: the log's sections, runs with line ranges, tracker rows, questions, candidates;
- ${W}/stats.json: medians by group, block and project for ${A.config} and ${A.prev}, and each ${A.config} run's blocks (from runs.js);
- ${W}/weight.json: characters per harness file;
- ${W}/issue.md: ProdHarnessConfig#${A.issue}, the observations the owner has already taken for ${A.next};
- ${W}/decision.md: the issue that defined ${A.config} (what each of its changes was meant to do);
- the previous meta-analysis: ${A.prior.join(', ')};
- the harness itself: ${A.harness}.`
const RULES = `Rules:
- Every figure you state comes from stats.json, manifest.json, weight.json or a line of the log you cite as ${A.log}:<line>. Never compute a median yourself; stats.json has them. Counts you make over the log name what you counted.
- Samples are small: say n beside a median, and give direction, not effect size.
- Attribute each cost or turn to its cause: a harness step, the owner (a pause, a choice), the environment (the app, the OS, a limit) or the project (its size, its stack).
- Transcripts stay unread unless a claim can't be settled otherwise; then only \`node Evidence/research/scripts/trail.cjs\`, and quote figures, never text.
- Write nothing to any file unless your task says so. Quote no personal details of the owner. Leave out any unfixed security finding and say only that one exists.
- Return data, not a message: your final output is parsed.`

const s = (type, props, req) => ({ type, properties: props, required: req || Object.keys(props) })
const str = { type: 'string' }, num = { type: 'number' }, strs = { type: 'array', items: str }
const arr = items => ({ type: 'array', items })

const RUNS = s('object', { runs: arr(s('object', {
  run: str, tier: str, cost: num, turns: num,
  offPath: arr(s('object', { turn: str, cause: { type: 'string', enum: ['harness', 'owner', 'environment', 'project'] }, cost: num })),
  findings: arr(s('object', { source: str, priority: { type: ['number', 'null'] }, kind: str, outcome: { type: 'string', enum: ['fixed', 'declined', 'deferred', 'none', 'escaped'] } })),
  steps: arr(s('object', { step: str, outcome: { type: 'string', enum: ['earned', 'nothing', 'wrong', 'skipped', 'n/a'] }, cost: { type: ['number', 'null'] }, note: str })),
  couldDoWithout: strs, candidates: strs, notes: str,
})) })
const CLAIMS = s('object', {
  claims: arr(s('object', { id: str, text: str, figures: arr(s('object', { value: str, source: str })), runs: strs })),
  proposals: arr(s('object', { title: str, type: { type: 'string', enum: ['removal', 'replace', 'change', 'keep', 'trial', 'research'] }, claims: strs, removes: str, adds: str, effect: str })),
})
const VERDICTS = s('object', { verdicts: arr(s('object', { id: str, refuted: { type: 'boolean' }, reason: str, correction: str })) })
const CHANGE = s('object', {
  title: str, type: { type: 'string', enum: ['removal', 'replace', 'change', 'keep', 'trial', 'research'] },
  observed: str, claims: strs, decided: str, removes: str, adds: str,
  net: s('object', { steps: num, ownerTurns: num, chars: num }), effect: str, risk: str, watch: str,
  intake: { type: 'string', enum: ['removes or replaces', 'seen on two runs or more', 'fixes a wrong result or a safety failure', 'owner taken', 'seen once'] },
})
const DESIGN = s('object', { summary: str, changes: arr(CHANGE), targets: arr(s('object', { group: str, target: str, why: str })) })
const SCORES = s('object', { scores: arr(s('object', { design: str, evidence: num, weight: num, risk: num, effect: num, note: str })),
  perChange: arr(s('object', { design: str, title: str, keep: { type: 'boolean' }, why: str })) })
const GAPS = s('object', { gaps: arr(s('object', { what: str, kind: str, fill: str })) })
const FIXES = s('object', { fixed: num, fixes: strs })
const WROTE = s('object', { files: strs, changes: num, claims: num, refuted: num, triage: strs, notes: str })

const j = x => JSON.stringify(x)

// ---- 1. Extract: every run, in batches small enough to read whole, beside three side readers ----
phase('Extract')
const extractRuns = b => agent(
  `Extract ${A.config} runs from the validation log for the meta-analysis. Batch ${b.label}: ${b.runs.join(', ')}.
Read each line range of ${A.log} in full: ${j(b.ranges)}. Return one record per run, in the same order.
For each: "run" exactly as listed above (for example "InvoiceMe #186"); its tier as the log groups it; its cost and owner turns as recorded; each owner turn off the planned path with its cause and cost; every finding with its source (red-team, ui-check, narrow re-review, narrow re-check, G1, G2, build, close, CI, owner, after merge), priority, kind and outcome; each harness step the run's findings and "could have done without" judge (earned: it found or prevented something; nothing: it ran and changed nothing; wrong: it did harm or said something untrue), with its cost where the log gives one; the candidates it raised or touched; and notes on anything a meta-analysis would miss from the numbers.
${FILES}
${RULES}`,
  { label: `extract:${b.label}`, phase: 'Extract', schema: RUNS, model: 'sonnet', effort: 'medium' })

const side = [
  () => agent(`Read the criteria tracker of ${A.log} (the rows at ${j(A.tracker.map(t => t.line))}) and ${W}/decision.md. For each change ${A.config} made, return a claim: what it was meant to do, and per run whether it was met, partly met, not met, or didn't apply, with the counts; and a proposal of type keep, change or removal where the tracker shows one.
${FILES}
${RULES}`, { label: 'extract:tracker', phase: 'Extract', schema: CLAIMS, model: 'sonnet', effort: 'medium' }),
  () => agent(`Read ${W}/issue.md, the observations the owner has already taken for ${A.next} (${A.issueSections.length} sections). For each section return a proposal: its title with its section number, its type, what it removes and adds, and the runs it cites as claims ids "issue§<n>". Mark withdrawn sections as type research with "withdrawn" in effect. Return claims only for facts the sections state with figures.
${FILES}
${RULES}`, { label: 'extract:issue', phase: 'Extract', schema: CLAIMS, model: 'sonnet', effort: 'medium' }),
  () => agent(`Map the harness in ${A.harness}, with ${W}/weight.json for sizes. For each step a run goes through (route, scope, the surveyor, G1, build, the builder, review, the red-team, ui-check, G2, the narrow re-review and re-check, the ready note, close) and each hook, script and rule that acts during a run, return a claim: what it does, which files hold it, their characters, and what it costs a run in steps or owner turns. Return no proposals.
${FILES}
${RULES}`, { label: 'extract:harness', phase: 'Extract', schema: CLAIMS, model: 'sonnet', effort: 'medium' }),
]
const [extracted, ...sides] = await parallel([() => pipeline(A.batches, extractRuns), ...side])
const runs = (extracted || []).filter(Boolean).flatMap(r => r.runs)
const missed = A.batches.flatMap(b => b.runs).filter(r => !runs.some(x => x.run === r))
log(`Extracted ${runs.length} of ${A.batches.reduce((n, b) => n + b.runs.length, 0)} runs${missed.length ? `; not returned: ${missed.join(', ')}` : ''}`)
const [tracker, issueMap, harnessMap] = sides.map(x => x || { claims: [], proposals: [] })

// ---- 2. Analyse, then 3. Verify: each dimension verifies as soon as its analysis is done ----
const DIMENSIONS = [
  { key: 'cost', ask: `Where ${A.config}'s price goes: by block, tier and project, against ${A.prev}; what pushed it up (first calls of fresh sessions, cache rewrites after pauses, builder context, UI checks, review rounds) and what would bring it down. Normalise by diff size where it changes the reading.` },
  { key: 'held', ask: `Did each change of ${A.config} hold, from the tracker claims and the runs: met, partly, not, or never exercised. Which changes earned their place, which didn't, and which were never tested.` },
  { key: 'quality', ask: `Quality: findings by source and priority, what each review step caught that nothing later would have, escapes after merge, wrong statements to the owner, and safety events. Per project.` },
  { key: 'turns', ask: `Owner turns: on and off the planned path, their causes, the owner's waits and what they cost, against the targets; which harness steps add turns.` },
  { key: 'yield', ask: `Each step, rule and check: its cost over ${A.config}'s runs against what it earned, from the runs' steps and the harness map. Name removal candidates under the intake rule: a step that has earned nothing over several runs, weighed against the runs where it did.` },
  { key: 'comparability', ask: `How far ${A.config}'s figures compare: across the three projects, against ${A.prev} and earlier configs, trials kept apart, sample sizes, diff sizes. Say which medians can be read as the harness's cost and which can't.` },
  { key: 'candidates', ask: `The open, seen-once and research candidates in manifest.json, and the owner-taken sections of issue.md: which the runs support, which they contradict, which recurred since they were logged, and which conflict with each other.` },
  ...A.questions.map((q, i) => ({ key: `q${i + 1}`, ask: `Answer the log's open question "${q.title}" (${A.log}:${q.line}; read that bullet in full) from the data, or say what data would settle it.` })),
]
log(`${DIMENSIONS.length} dimensions: ${DIMENSIONS.map(d => d.key).join(', ')}`)

const LENSES = [
  { key: 'numbers', ask: 'Check every figure against stats.json, manifest.json, weight.json and the cited log lines. Refute a claim whose figure is wrong, unsourced, or computed where stats.json has the value.' },
  { key: 'attribution', ask: 'Check each claim\'s cause. Refute a claim that charges the harness for what the owner, the environment or the project caused, or the reverse.' },
  { key: 'generality', ask: 'Check each claim\'s reach. Refute a claim drawn from one run or one project where the others say otherwise, or a median read past what its n supports. Look for counterexamples in the extracted runs.' },
]

const analysed = await pipeline(DIMENSIONS,
  d => agent(`Meta-analysis of ${A.config}, dimension "${d.key}". ${d.ask}
Return claims (ids "${d.key}-1", "${d.key}-2", ...), each with its figures and sources and the runs it rests on, and the proposals they lead to.
The extracted runs: ${j(runs)}
The tracker: ${j(tracker)}
The harness map: ${j(harnessMap.claims)}
${FILES}
${RULES}`, { label: `analyse:${d.key}`, phase: 'Analyse', schema: CLAIMS, effort: 'xhigh' }),
  (res, d) => parallel(LENSES.map(l => () => agent(`Try to refute each claim below, through the "${l.key}" lens. ${l.ask}
Default to refuted when a claim can't be checked. Give a correction where a claim is half right.
Claims: ${j((res || { claims: [] }).claims)}
The extracted runs: ${j(runs)}
${FILES}
${RULES}`, { label: `verify:${d.key}:${l.key}`, phase: 'Verify', schema: VERDICTS, effort: 'high' })))
    .then(vs => ({ key: d.key, res: res || { claims: [], proposals: [] }, votes: vs.filter(Boolean) })),
)

// A claim falls when `need` verifiers refute it: two of the three lenses, or the one verifier of a gap fill.
function tally(group, need = 2) {
  const kept = [], refuted = []
  for (const c of group.res.claims) {
    const vs = group.votes.flatMap(v => v.verdicts.filter(x => x.id === c.id))
    const against = vs.filter(v => v.refuted)
    const corrections = vs.map(v => v.correction).filter(Boolean)
    ;(against.length >= need ? refuted : kept).push({ ...c, dimension: group.key, refutedBy: against.map(v => v.reason), corrections })
  }
  return { kept, refuted }
}
const tallies = analysed.filter(Boolean).map(tally)
let claims = tallies.flatMap(t => t.kept)
let refuted = tallies.flatMap(t => t.refuted)
let proposals = analysed.filter(Boolean).flatMap(g => g.res.proposals.map(p => ({ ...p, dimension: g.key })))
  .filter(p => p.claims.length === 0 || p.claims.some(id => claims.some(c => c.id === id)))
log(`Claims kept ${claims.length}, refuted ${refuted.length}; proposals standing ${proposals.length}`)

// ---- 4. Design: three designs, three judges, one synthesis ----
const ANGLES = [
  { key: 'removal-first', ask: 'The lightest harness that keeps quality: remove or replace before adding; every addition must pay for itself in the runs.' },
  { key: 'quality-first', ask: 'The fewest escapes, wrong statements and safety events, at a cost the targets allow.' },
  { key: 'owner-first', ask: 'The fewest owner turns and the shortest owner waits, without the harness deciding for the owner.' },
]
const INTAKE = `Intake rule (ProdHarnessConfig#11 §17): a change enters the next version only if it removes or replaces a step, rule or check; or it was seen on two runs or more; or it fixes a wrong result or a safety failure; or the owner already took it (issue.md). Anything else is listed as seen once.`
const designInput = () => `Verified claims: ${j(claims)}
Corrections were folded in where verifiers gave them. Proposals standing: ${j(proposals)}
Owner-taken sections for ${A.next}: ${j(issueMap.proposals)}
${A.goals ? `The owner's goals for ${A.next}: ${A.goals}` : ''}`

async function design() {
  const designs = (await parallel(ANGLES.map(a => () => agent(`Design ${A.next}, the next harness version, from ${A.config}'s verified evidence. Angle: ${a.key}. ${a.ask}
Keep every owner-taken section unless the evidence contradicts it; then propose its replacement and say why. For each change: what was observed (runs and claim ids), what is decided, what it removes and adds, the net change in steps, owner turns and characters, the expected effect on the targets, the risk, and what the next runs should watch. Propose targets per group.
${INTAKE}
${designInput()}
${FILES}
${RULES}`, { label: `design:${a.key}`, phase: 'Design', schema: DESIGN, effort: 'xhigh' })))).map((d, i) => d && { ...d, angle: ANGLES[i].key }).filter(Boolean)
  const judged = (await parallel(['evidence', 'weight', 'risk'].map(lens => () => agent(`Judge these ${designs.length} designs of ${A.next} through the "${lens}" lens (evidence: is each change carried by verified claims; weight: net steps, turns and characters, and the intake rule; risk: what could regress, judged against the runs where a step earned its place). Score every design 1–10 on evidence, weight, risk and effect, and say keep or drop for each of its changes.
Designs: ${j(designs)}
${INTAKE}
Verified claims: ${j(claims)}
${RULES}`, { label: `judge:${lens}`, phase: 'Design', schema: SCORES, effort: 'high' })))).filter(Boolean)
  return agent(`Synthesise ${A.next} from the judged designs: start from the highest-scoring design and graft the changes the judges kept from the others. Drop changes two judges dropped. Merge duplicates. Order: removals and replacements first, then fixes of wrong results and safety failures, then recurring changes, then the owner-taken sections. Put every change that fails the intake rule in the seen-once list as type research with intake "seen once".
Designs: ${j(designs)}
Judgements: ${j(judged)}
${INTAKE}
${designInput()}
${RULES}`, { label: 'synthesise', phase: 'Design', schema: DESIGN, effort: 'xhigh' })
}
phase('Design')
let plan = await design()

// ---- 5. Complete: a critic, gap fills, and a re-synthesis when they change the picture (two rounds at most) ----
phase('Complete')
for (let round = 1; round <= 2; round++) {
  const gaps = await agent(`Completeness critic for the meta-analysis of ${A.config}. Compare what was covered with what exists, and list what's missing: a run not extracted (${missed.length ? `known: ${missed.join(', ')}` : 'none known'}); a tracker change with no verdict; an open question with no answer; a candidate or owner-taken section not addressed; a project or tier too thin to read; a claim the plan rests on that has no figure; a modality not used (the harness map, the previous meta-analysis's predictions). Return an empty list when nothing material is missing.
Manifest (read ${W}/manifest.json), runs extracted: ${runs.length}. Dimensions: ${j(DIMENSIONS.map(d => d.key))}.
Verified claims: ${j(claims.map(c => ({ id: c.id, text: c.text })))}
The plan: ${j(plan)}
${FILES}
${RULES}`, { label: `critic:${round}`, phase: 'Complete', schema: GAPS, effort: 'high' })
  const todo = (gaps && gaps.gaps) || []
  log(`Critic round ${round}: ${todo.length} gaps${todo.length ? ': ' + todo.map(g => g.what).join('; ') : ''}`)
  if (!todo.length) break
  const filled = (await pipeline(todo,
    (g, _, i) => agent(`Fill a gap in the meta-analysis of ${A.config}: ${g.what} (${g.kind}). ${g.fill}
Return claims (ids "gap${round}-${i + 1}-1", ...) and any proposals.
The extracted runs: ${j(runs)}
${FILES}
${RULES}`, { label: `fill:${round}:${i + 1}`, phase: 'Complete', schema: CLAIMS, effort: 'high' }),
    (res, g, i) => agent(`Try to refute each claim below through two lenses at once: its numbers (against stats.json, manifest.json and the cited log lines) and its attribution (harness, owner, environment or project). Default to refuted when a claim can't be checked.
Claims: ${j((res || { claims: [] }).claims)}
${FILES}
${RULES}`, { label: `verify:gap${round}-${i + 1}`, phase: 'Complete', schema: VERDICTS, effort: 'high' })
      .then(v => ({ key: `gap${round}-${i + 1}`, res: res || { claims: [], proposals: [] }, votes: v ? [v] : [] })),
  )).filter(Boolean)
  const t = filled.map(g => tally(g, 1))
  const added = t.flatMap(x => x.kept)
  claims = claims.concat(added)
  refuted = refuted.concat(t.flatMap(x => x.refuted))
  proposals = proposals.concat(filled.flatMap(g => g.res.proposals.map(p => ({ ...p, dimension: g.key }))))
  if (!added.length) { log('The gaps added no verified claims; the plan stands'); break }
  plan = await design()
}

// ---- 6. Write: the drafts and the claims file, then a figure check ----
phase('Write')
const wrote = await agent(`Write the draft meta-analysis of ${A.config} and the draft sections for ProdHarnessConfig#${A.issue}. Write these files with the Write tool:
1. ${W}/draft-meta-analysis.md, as research/${A.research}: in the style of ${A.prior[0]} (plain sentences, short paragraphs, tables where they compare). Sections:
   a header (date left as YYYY-MM-DD for the main session, the data: runs.json and ${A.log}, how to read the numbers);
   1. The runs (by group and project, from stats.json); 2. Compared with ${A.prev}; 3. Where the price goes; 4. Did ${A.config} hold (each change); 5. Quality; 6. Owner turns; 7. The harness's weight and what each step earned (the removals); 8. The log's open questions (one subsection each); 9. The candidates and the owner-taken sections; 10. ${A.next}, change by change; 11. Targets; 12. Triage (each decision the owner must make, one line each, recommended option first).
2. ${W}/draft-issue-sections.md: one section per change in the plan that isn't already an owner-taken section, under a heading "## From the meta-analysis of ${A.config} ([research/${A.research}](https://github.com/MatheusCastro99/ProdHarnessConfig/blob/main/Evidence/research/${A.research}.md))", numbered after the issue's last section (${A.issueSections.length}). Each section as the issue's sections are: **Observed** (runs), **Decided**, what it removes, **Watch**.
3. ${W}/claims.json: {"kept": [...], "refuted": [...]} exactly as given below.
Cite only the verified claims; a figure not in a claim or stats.json stays out. Mention refuted claims only by count. Put the seen-once items in §9, not §10.
The plan: ${j(plan)}
Kept claims: ${j(claims)}
Refuted claims: ${j(refuted)}
${FILES}
${RULES.replace('Write nothing to any file unless your task says so. ', '')}`, { label: 'write', phase: 'Write', schema: WROTE, effort: 'xhigh' })

const check = await agent(`Check every figure in ${W}/draft-meta-analysis.md and ${W}/draft-issue-sections.md against ${W}/claims.json ("kept"), ${W}/stats.json, ${W}/manifest.json and ${W}/weight.json. Fix each wrong or unsourced figure in place with the Edit tool (correct it, or remove the sentence when nothing supports it). Change nothing else. Return the number fixed and one line per fix.
${RULES.replace('Write nothing to any file unless your task says so. ', '')}`, { label: 'check:figures', phase: 'Write', schema: FIXES, effort: 'high' })

return {
  files: wrote ? wrote.files : [],
  runsExtracted: runs.length, missed,
  claims: claims.length, refuted: refuted.length,
  changes: plan ? plan.changes.length : 0,
  seenOnce: plan ? plan.changes.filter(c => c.intake === 'seen once').length : 0,
  triage: wrote ? wrote.triage : [],
  figureFixes: check ? check.fixes : [],
  notes: wrote ? wrote.notes : '',
}
