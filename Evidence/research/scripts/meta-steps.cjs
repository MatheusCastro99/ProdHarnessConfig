'use strict';
// The /meta-analysis workflow's record of work, on disk. Each agent writes its parts as files under
// <work>/parts/ and files each one here when it is finished, so a run cut off partway loses only the part
// in hand. What is done is read from the files themselves, never from a workflow's cache or a separate list.
//
// Usage, from the repo's root:
//   node meta-steps.cjs steps <work>
//       The workflow's args: inputs.json plus every step and part, with which are done. A summary goes to stderr.
//   node meta-steps.cjs filed <work> <part> "<one line on what it holds>"
//       Checks one finished part and logs it in <work>/progress.md. Exit 1, with the reasons, when it isn't right.
//
// A part is done when its file is there, passes its check, and is newer than the parts it was made from.
// Deleting a part therefore reopens it and everything that rests on it.

const fs = require('fs');
const path = require('path');

const INPUTS = ['repo', 'config', 'prev', 'next', 'log', 'issue', 'prior', 'research', 'harness'];
const CAPS = { dimension: 10, question: 5, text: 700 };
const LANE = 6; // parts one analyst carries, at most
// The dimensions, grouped so each analyst's share the same evidence. The candidates and the open questions come after.
const DIMENSIONS = { 'analyse-money': ['cost', 'turns', 'comparability'], 'analyse-worth': ['held', 'quality', 'yield'] };
const openParts = ctx => ['candidates', ...ctx.manifest.questions.map((q, i) => `q${i + 1}`)];
const TYPES = ['removal', 'replace', 'change', 'keep', 'trial', 'research'];
const INTAKE = ['removes or replaces', 'seen on two runs or more', 'fixes a wrong result or a safety failure', 'owner taken', 'seen once'];

const readJson = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const numbered = text => [...text.matchAll(/^## (\d+)\. /gm)].map(m => Number(m[1]));
const isText = x => typeof x === 'string' && x.trim() !== '';
const list = x => (Array.isArray(x) ? x : []);

function load(work) {
  const at = f => path.join(work, f);
  const inputs = readJson(at('inputs.json'));
  const lacking = INPUTS.filter(k => inputs[k] === undefined || inputs[k] === null);
  if (lacking.length) throw new Error(`inputs.json lacks ${lacking.join(', ')}`);
  return {
    work, inputs, manifest: readJson(at('manifest.json')),
    issueSections: numbered(fs.readFileSync(at('issue.md'), 'utf8')),
    decisionSections: numbered(fs.readFileSync(at('decision.md'), 'utf8')),
  };
}

// ---- What each part must hold. A check returns its problems; none means the part is right. ----
function checkRuns(d, runs) {
  const got = list(d.runs), out = [];
  const absent = runs.filter(r => !got.some(x => x.run === r));
  if (absent.length) out.push(`no record for ${absent.join(', ')} ("run" must match the name exactly)`);
  for (const r of got) {
    if (!runs.includes(r.run)) out.push(`${r.run} isn't in this batch`);
    if (!isText(r.tier) || typeof r.cost !== 'number' || typeof r.turns !== 'number') out.push(`${r.run}: tier, cost and turns`);
    for (const k of ['offPath', 'findings', 'steps', 'couldDoWithout', 'candidates']) if (!Array.isArray(r[k])) out.push(`${r.run}: ${k} must be an array`);
  }
  return out;
}

function checkClaims(d, { prefix, cap, ids } = {}) {
  const out = [], seen = new Set();
  if (!Array.isArray(d.claims) || !Array.isArray(d.proposals)) return ['claims and proposals must be arrays'];
  for (const c of d.claims) {
    if (!isText(c.id) || !isText(c.text)) { out.push('every claim needs an id and a text'); continue; }
    if (seen.has(c.id)) out.push(`${c.id} appears twice`);
    seen.add(c.id);
    if (prefix && !c.id.startsWith(prefix)) out.push(`${c.id}: ids start with "${prefix}"`);
    if (cap && c.text.length > CAPS.text) out.push(`${c.id}: ${c.text.length} characters, ${CAPS.text} at most`);
    if (!Array.isArray(c.runs) || !Array.isArray(c.figures)) out.push(`${c.id}: runs and figures must be arrays`);
    if (list(c.figures).some(f => !isText(String(f.value ?? '')) || !isText(f.source))) out.push(`${c.id}: every figure needs a value and a source`);
  }
  if (cap && d.claims.length > cap) out.push(`${d.claims.length} claims, ${cap} at most: keep the ones that matter and name the rest in leftOut`);
  if (cap && typeof d.leftOut !== 'string') out.push('leftOut must say what was left out ("" when nothing was)');
  const absent = list(ids).filter(i => !seen.has(i));
  if (absent.length) out.push(`no claim for ${absent.join(', ')}`);
  for (const p of d.proposals) if (!isText(p.title) || !TYPES.includes(p.type) || !Array.isArray(p.claims)) out.push(`proposal "${p.title}": title, type (${TYPES.join(', ')}) and claims`);
  return out;
}

function checkVerdicts(verdicts, claims) {
  const out = [], vs = list(verdicts), ids = claims.map(c => c.id);
  const absent = ids.filter(i => vs.filter(v => v.id === i).length !== 1);
  if (absent.length) out.push(`exactly one verdict each for ${absent.join(', ')}`);
  for (const v of vs) {
    if (!ids.includes(v.id)) out.push(`${v.id} isn't a claim of this part`);
    if (!['kept', 'refuted'].includes(v.verdict) || typeof v.correction !== 'string') out.push(`${v.id}: verdict (kept or refuted) and correction ("" when none)`);
    if (v.verdict === 'refuted' && !isText(v.reason)) out.push(`${v.id}: a refuted claim needs its reason`);
  }
  return out;
}

// Everything the plan must settle: each change of the version, question, candidate and owner-taken section.
const coverage = ctx => [
  ...ctx.decisionSections.map(n => `${ctx.inputs.config} §${n}`),
  ...ctx.manifest.questions.map((q, i) => `q${i + 1}`),
  ...ctx.manifest.candidates.map(c => c.id),
  ...ctx.issueSections.map(n => `#${ctx.inputs.issue} §${n}`),
];

function checkPlan(d, ctx) {
  const out = [], t = tally(ctx);
  // A gap claim gets its verdict after the plan, and the last step settles it in the drafts: it doesn't reopen the plan.
  const gone = t.refuted.filter(c => c.dimension !== 'gap');
  const known = new Set([...t.kept, ...t.unverified, ...t.refuted].map(c => c.id)), fell = new Set(gone.map(c => c.id));
  if (!isText(d.summary) || !list(d.changes).length || !Array.isArray(d.targets)) return ['summary, changes and targets'];
  for (const c of d.changes) {
    const name = `change "${c.title}"`;
    for (const k of ['title', 'observed', 'decided', 'removes', 'adds', 'effect', 'risk', 'watch']) if (!isText(c[k])) out.push(`${name}: ${k}`);
    if (!TYPES.includes(c.type) || !INTAKE.includes(c.intake)) out.push(`${name}: type (${TYPES.join(', ')}) and intake (${INTAKE.join('; ')})`);
    if (!c.net || ['steps', 'ownerTurns', 'chars'].some(k => typeof c.net[k] !== 'number')) out.push(`${name}: net steps, ownerTurns and chars, as numbers`);
    for (const id of list(c.claims)) {
      if (fell.has(id)) out.push(`${name} rests on ${id}, which was refuted`);
      else if (!known.has(id) && !/^issue§\d+$/.test(id)) out.push(`${name} cites ${id}, which no part holds`);
    }
  }
  const settled = new Set(list(d.coverage).filter(x => isText(x.verdict)).map(x => x.item));
  const absent = coverage(ctx).filter(i => !settled.has(i));
  if (absent.length) out.push(`coverage has no verdict for ${absent.join(', ')}`);
  return out;
}

function checkSections(text, first, last) {
  const got = numbered(text);
  if (!got.length) return ['no "## <n>. " headings'];
  const broken = got.findIndex((n, i) => n !== first + i);
  if (broken >= 0) return [`heading ${got[broken]} should be ${first + broken}`];
  return last && got[got.length - 1] !== last ? [`sections ${first} to ${last}, and the last one here is ${got[got.length - 1]}`] : [];
}

// ---- The steps, in order. Each step is one agent; each part is one file and one milestone. ----
function define(ctx) {
  const { manifest: m } = ctx;
  const json = (key, needs, check, extra = {}) => ({ key, file: `parts/${key}.json`, needs, check, ...extra });
  const readers = m.batches.map((b, i) => ({
    key: `read-${i + 1}`, kind: 'read-runs', runs: b.runs, ranges: b.ranges,
    parts: [json(`runs-${i + 1}`, [], d => checkRuns(d, b.runs))],
  }));
  const side = { key: 'read-side', kind: 'read-side', trackerLines: m.tracker.map(t => t.line), parts: [
    json('tracker', [], d => checkClaims(d, { prefix: 'tracker-' })),
    json('issue', [], d => checkClaims(d, { ids: ctx.issueSections.map(n => `issue§${n}`) })),
    json('harness', [], d => checkClaims(d, { prefix: 'harness-' })),
  ] };
  const read = [...readers, side].flatMap(s => s.parts.map(p => p.key));

  const claims = (key, cap, extra) => json(key, read, d => checkClaims(d, { prefix: `${key}-`, cap }), extra);
  const open = openParts(ctx).map((k, i) => (i ? claims(k, CAPS.question, { title: m.questions[i - 1].title, line: m.questions[i - 1].line }) : claims(k, CAPS.dimension)));
  const lanes = Object.entries(DIMENSIONS).map(([key, dims]) => ({ key, parts: dims.map(k => claims(k, CAPS.dimension)) }));
  const n = Math.ceil(open.length / LANE), size = Math.ceil(open.length / n);
  for (let i = 0; i < n; i++) lanes.push({ key: `analyse-open-${i + 1}`, parts: open.slice(i * size, (i + 1) * size) });
  const analysed = lanes.flatMap(l => l.parts.map(p => p.key));

  const held = key => readJson(path.join(ctx.work, 'parts', `${key}.json`));
  const verdicts = analysed.map(k => json(`verdicts-${k}`, [k], d => checkVerdicts(d.verdicts, held(k).claims)));
  const drafts = ['draft-meta-analysis', 'draft-issue-sections'];
  return [
    ...readers, side,
    ...lanes.map(l => ({ ...l, kind: 'analyse' })),
    { key: 'verify', kind: 'verify', parts: verdicts },
    { key: 'design', kind: 'design', parts: [json('plan-draft', verdicts.map(p => p.key), d => checkPlan(d, ctx))] },
    { key: 'challenge', kind: 'challenge', parts: [
      json('gaps', ['plan-draft'], d => checkClaims(d, { prefix: 'gap-' })),
      json('plan', ['plan-draft', 'gaps'], d => checkPlan(d, ctx)),
    ] },
    { key: 'write', kind: 'write', parts: [
      { key: drafts[0], file: `${drafts[0]}.md`, needs: ['plan'], text: true, check: t => checkSections(t, 1, 12) },
      { key: drafts[1], file: `${drafts[1]}.md`, needs: ['plan'], text: true, check: t => checkSections(t, Math.max(0, ...ctx.issueSections) + 1) },
    ] },
    { key: 'check', kind: 'check', parts: [json('check', drafts, d => [
      ...(Array.isArray(d.fixes) ? [] : ['fixes must be an array']),
      ...checkVerdicts(d.gapVerdicts, held('gaps').claims),
    ])] },
  ];
}

// A claim stands unless its verdict refutes it. A gap claim has no verdict until the last step gives one.
function tally(ctx) {
  const out = { kept: [], refuted: [], unverified: [] };
  const get = key => { try { return readJson(path.join(ctx.work, 'parts', `${key}.json`)); } catch { return null; } };
  const add = (dimension, part, verdicts) => {
    for (const c of list(part && part.claims)) {
      const v = list(verdicts).find(x => x.id === c.id);
      out[v ? v.verdict : 'unverified'].push({ ...c, dimension, ...(v && v.correction ? { correction: v.correction } : {}), ...(v && v.verdict === 'refuted' ? { refutedBy: v.reason } : {}) });
    }
  };
  for (const key of [...Object.values(DIMENSIONS).flat(), ...openParts(ctx)]) {
    add(key, get(key), (get(`verdicts-${key}`) || {}).verdicts);
  }
  add('gap', get('gaps'), (get('check') || {}).gapVerdicts);
  return out;
}

// Every step with each part's state, read from the files.
function state(ctx) {
  const doneAt = {};
  return define(ctx).map(({ parts, ...step }) => ({ ...step, parts: parts.map(({ check, needs, text, ...p }) => {
    const f = path.join(ctx.work, p.file);
    let why = null;
    if (!fs.existsSync(f)) why = 'missing';
    else {
      const at = fs.statSync(f).mtimeMs;
      const waits = needs.find(k => doneAt[k] === undefined), older = needs.find(k => doneAt[k] > at);
      if (waits) why = `rests on ${waits}, which isn't done`;
      else if (older) why = `older than ${older}: read that again, then write this one again`;
      else {
        try { why = check(text ? fs.readFileSync(f, 'utf8') : readJson(f)).join('; ') || null; } catch (e) { why = `can't be read: ${e.message}`; }
      }
      if (!why) doneAt[p.key] = at;
    }
    return { ...p, done: !why, ...(why && why !== 'missing' ? { why } : {}) };
  }) }));
}

function summary(steps) {
  const parts = steps.flatMap(s => s.parts), open = steps.filter(s => s.parts.some(p => !p.done));
  return `${parts.filter(p => p.done).length} of ${parts.length} parts filed; ${open.length} of ${steps.length} agents to run`
    + (open.length ? `: ${open.map(s => `${s.key} (${s.parts.filter(p => !p.done).map(p => p.key).join(', ')})`).join(', ')}` : '');
}

function filed(work, key, note, now = new Date()) {
  const ctx = load(work), steps = state(ctx);
  const step = steps.find(s => s.parts.some(p => p.key === key));
  if (!step) throw new Error(`no part "${key}"; the parts are ${steps.flatMap(s => s.parts.map(p => p.key)).join(', ')}`);
  const part = step.parts.find(p => p.key === key);
  if (!part.done) return { ok: false, why: part.why || `${part.file} is missing` };
  if (/^verdicts-|^gaps$|^check$/.test(key)) fs.writeFileSync(path.join(work, 'claims.json'), JSON.stringify(tally(ctx), null, 1));
  const log = path.join(work, 'progress.md');
  if (!fs.existsSync(log)) fs.writeFileSync(log, `# ${ctx.inputs.config} meta-analysis: progress\n\nOne line per part, as each is filed. What counts as done is read from the files (\`meta-steps.cjs steps\`).\n\n`);
  const at = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16).replace('T', ' ');
  fs.appendFileSync(log, `- ${at} · **${step.key}** filed \`${key}\`: ${String(note || 'no note').replace(/\s+/g, ' ').trim()}\n`);
  return { ok: true, left: step.parts.filter(p => !p.done).map(p => p.key) };
}

function main() {
  const [cmd, work, key, ...note] = process.argv.slice(2);
  try {
    if (cmd === 'steps' && work) {
      const ctx = load(work), steps = state(ctx);
      console.error(summary(steps));
      console.log(JSON.stringify({ ...ctx.inputs, work: work.split(path.sep).join('/').replace(/\/$/, ''), steps }));
    } else if (cmd === 'filed' && work && key) {
      const r = filed(work, key, note.join(' '));
      if (!r.ok) { console.error(`${key} isn't done: ${r.why}`); process.exit(1); }
      console.log(`${key} is filed.${r.left.length ? ` Still to do in this step: ${r.left.join(', ')}` : ' This step is complete.'}`);
    } else {
      console.error('usage: meta-steps.cjs steps <work> | filed <work> <part> "<one line>"');
      process.exit(2);
    }
  } catch (e) { console.error(e.message); process.exit(1); }
}

if (require.main === module) main();
module.exports = { load, define, state, tally, filed, summary, coverage, CAPS };
