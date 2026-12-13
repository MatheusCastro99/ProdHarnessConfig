#!/usr/bin/env node
'use strict';
// The /trail skill's tools (D27, ProdHarnessConfig#9 §9): find a finished run's transcripts, read their timeline,
// and price them by window, with the same prices and call reading as runs.js.
// Usage:
//   node trail.cjs sessions <repo> [--since <ISO>]          recent sessions: id, span, owner messages, models, first message
//   node trail.cjs timeline <repo> <id>                     owner messages and the key calls, with time and context
//   node trail.cjs windows  <repo> <id> [<cut ISO> ...]     the main session split at the cuts, then each subagent, priced
//   node trail.cjs facts    <repo> <issue>                  what the transcripts show of a run in runs.json, as its `facts` (D28)
//   node trail.cjs mechanics <config>                       what the harness's own steps cost over a config's runs (D28)
// <repo> is a project's name or initials (TIMC, IM, BBH). --projects <dir> overrides ~/.claude/projects.
const fs = require('fs');
const path = require('path');
const os = require('os');
const { calls, tagMain, price, ctx, imageCount, median } = require('./runs.js'); // one pricing, shared with runs.js

const ALIASES = { TIMC: 'ThisIsMatheusCastro', IM: 'InvoiceMe', BBH: 'BabyBuddyHelper', HE101: 'HarnessEngineering101' };
const read = f => fs.readFileSync(f, 'utf8').split('\n').map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);

function projectDir(repo, projectsDir) {
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'runs.json'), 'utf8'));
  const name = ALIASES[repo.toUpperCase()] || repo;
  if (!data.projects[name]) throw new Error(`unknown project: ${repo}`);
  return path.join(projectsDir, data.projects[name]);
}
function findSession(dir, id) {
  const f = fs.readdirSync(dir).find(x => x.startsWith(id) && x.endsWith('.jsonl'));
  if (!f) throw new Error(`no transcript ${id} in ${dir}`);
  return path.join(dir, f);
}


// The owner's own messages: not tool results, hook output, notifications or local commands.
function ownerText(o) {
  if (o.type !== 'user' || o.isMeta || o.isSidechain) return null;
  const c = o.message && o.message.content;
  const s = typeof c === 'string' ? c : Array.isArray(c) ? c.filter(b => b.type === 'text').map(b => b.text).join(' ') : '';
  if (!s || /^<(local-command|system-reminder|task-notification|ci-monitor-event)/.test(s)) return null;
  return s.replace(/<\/?command-(message|name|args)>/g, ' ').replace(/\s+/g, ' ').trim();
}

function sessions(dir, since = '') {
  const out = [];
  for (const f of fs.readdirSync(dir).filter(x => x.endsWith('.jsonl'))) {
    const lines = read(path.join(dir, f));
    const ts = lines.map(o => o.timestamp).filter(Boolean);
    if (!ts.length || ts[ts.length - 1] < since) continue;
    const owner = lines.map(ownerText).filter(Boolean);
    const models = [...new Set(lines.filter(o => o.type === 'assistant' && !o.isSidechain && o.message && o.message.model && o.message.model !== '<synthetic>').map(o => o.message.model.replace(/^claude-/, '')))];
    out.push({ id: f.slice(0, 8), start: ts[0], end: ts[ts.length - 1], owner: owner.length, models, first: (owner[0] || '').slice(0, 90) });
  }
  return out.sort((a, b) => (a.start < b.start ? 1 : -1));
}

const KEY = /^(Skill|Agent|AskUserQuestion|ExitPlanMode|EnterPlanMode|SendMessage|mcp__ccd_pr__|mcp__ccd_session__start_session)/;
function timeline(file) {
  const out = [];
  for (const o of read(file)) {
    if (o.isSidechain) continue;
    const t = (o.timestamp || '').slice(11, 19);
    const s = ownerText(o);
    if (s) out.push(`OWNER ${t} ${s.slice(0, 240)}`);
    if (o.type === 'assistant' && o.message && o.message.usage) for (const b of o.message.content || []) {
      if (b.type !== 'tool_use') continue;
      const cmd = String((b.input || {}).command || '');
      if (!KEY.test(b.name) && !/git push|gh pr (create|ready)|gh issue comment|close\.cjs|handoff-check/.test(cmd)) continue;
      const what = b.name === 'Agent' ? `${b.input.subagent_type} ${b.input.description || ''}` : b.name === 'Skill' ? `${b.input.skill} ${b.input.args || ''}`
        : b.name === 'AskUserQuestion' ? (b.input.questions || []).map(q => q.header).join(' / ') : b.name.startsWith('mcp__') ? b.name : cmd.split('\n')[0];
      out.push(`  ${t} ${Math.round(ctx({ u: o.message.usage }) / 1e3)}k ${b.name} ${what.replace(/\s+/g, ' ').slice(0, 160)}`);
    }
  }
  return out;
}

function summarize(cs, label) {
  if (!cs.length) return null;
  return { label, calls: cs.length, first: Math.round(ctx(cs[0]) / 1e3), peak: Math.round(Math.max(...cs.map(ctx)) / 1e3),
    from: cs[0].ts, to: cs[cs.length - 1].ts, cost: cs.reduce((x, c) => x + price(c), 0),
    over200: cs.filter(c => ctx(c) > 200e3).length, images: cs.reduce((x, c) => x + c.tools.reduce((y, t) => y + imageCount(t), 0), 0),
    models: [...new Set(cs.map(c => c.model.replace(/^claude-/, '')))] };
}
// Each API call counts once, as in runs.js (#9 §7): a call two transcripts both hold is priced in the first window only.
function windows(file, cuts = []) {
  const seen = new Set(), once = c => !c.id || (seen.has(c.id) ? false : (seen.add(c.id), true));
  const main = calls(read(file)).filter(c => c.u).filter(once);
  const bounds = ['', ...cuts, '￿'], out = [];
  for (let i = 0; i < bounds.length - 1; i++) {
    const w = summarize(main.filter(c => c.ts >= bounds[i] && c.ts < bounds[i + 1]), `main ${bounds[i] || 'start'}..${bounds[i + 1] === '￿' ? 'end' : bounds[i + 1]}`);
    if (w) out.push(w);
  }
  const sub = path.join(path.dirname(file), path.basename(file, '.jsonl'), 'subagents');
  if (fs.existsSync(sub)) for (const x of fs.readdirSync(sub).filter(n => n.endsWith('.jsonl'))) {
    const meta = JSON.parse(fs.readFileSync(path.join(sub, x.replace('.jsonl', '.meta.json')), 'utf8'));
    const w = summarize(calls(read(path.join(sub, x))).filter(c => c.u).filter(once), `sub ${meta.agentType} ${(meta.description || '').slice(0, 30)}`);
    if (w) out.push(w);
  }
  return out;
}

// A run's subagents: [{ type, lines }].
function subagents(file) {
  const sub = path.join(path.dirname(file), path.basename(file, '.jsonl'), 'subagents');
  if (!fs.existsSync(sub)) return [];
  return fs.readdirSync(sub).filter(n => n.endsWith('.jsonl') && fs.existsSync(path.join(sub, n.replace('.jsonl', '.meta.json'))))
    .map(n => ({ type: JSON.parse(fs.readFileSync(path.join(sub, n.replace('.jsonl', '.meta.json')), 'utf8')).agentType, lines: read(path.join(sub, n)) }));
}

const BLOCK = { R: 'route', A: 'plan', B: 'build', C: 'review', close: 'close' };
const blocksOf = o => (o.message && Array.isArray(o.message.content) ? o.message.content : []);
const MISSING = /: command not found|is not recognized as (an internal|the name of)|Python was not found/;
const resultText = b => (typeof b.content === 'string' ? b.content : Array.isArray(b.content) ? b.content.map(x => x.text || '').join('\n') : '');

// What #11 §41 records and a transcript can show; the causes are the trail's to judge. Minutes run from one event to the
// next inside a session, in the block the session was in; a wait that ends in the owner's message, dialog answer or plan
// accept is the owner's share.
function facts(run, dir, hooksLog = []) {
  const out = { planChars: [], beforeReview: null, reviewOpensK: null, closeGapMin: null, closeFresh: null,
    minutes: {}, ownerMinutes: {}, crossed200: null, builderAtCommitsK: [], missingRuntime: 0 };
  let reviewEnd = null, reviewSession = null;
  const count = lines => { for (const o of lines) for (const b of blocksOf(o)) if (b.type === 'tool_result' && MISSING.test(resultText(b))) out.missingRuntime++; };
  for (const s of run.sessions) {
    const file = findSession(dir, s.id), until = (s.extra && s.extra.from) || '\uffff';
    const lines = read(file).filter(o => !o.isSidechain && o.timestamp && o.timestamp < until);
    const main = tagMain(calls(lines), s.start);
    for (const c of main) {
      if (c.phase === 'C' && out.reviewOpensK === null) out.reviewOpensK = Math.round(ctx(c) / 1e3);
      if (c.phase === 'close' && out.closeGapMin === null && reviewEnd) {
        out.closeGapMin = Math.round((Date.parse(c.ts) - Date.parse(reviewEnd)) / 6e4); out.closeFresh = reviewSession !== s.id;
      }
      if (c.phase === 'C') { reviewEnd = c.ts; reviewSession = s.id; }
      if (ctx(c) > 200e3 && !out.crossed200) out.crossed200 = { block: BLOCK[c.phase], at: c.ts };
    }
    const asked = new Set();
    let prev = null, i = 0, phase = s.start;
    // Messages only: the app logs queue and attachment lines at the moment the owner sends, which would hide the wait.
    for (const o of lines.filter(l => l.type === 'user' || l.type === 'assistant')) {
      let at = phase; // the block this stretch belongs to; the call that starts a block still ends the one before
      while (i < main.length && main[i].ts <= o.timestamp) { at = main[i].phase; phase = main[i++].next || at; }
      for (const b of blocksOf(o)) if (b.type === 'tool_use') {
        if (/^(AskUserQuestion|ExitPlanMode)$/.test(b.name)) asked.add(b.id);
        if (b.name === 'ExitPlanMode' && b.input.plan) {
          out.planChars[0] = b.input.plan.length;
          out.beforeReview = (b.input.plan.match(/^Before review:[ \t]*(\S.*)$/m) || [])[1] || null;
        }
      }
      if (prev && BLOCK[at]) {
        const min = (Date.parse(o.timestamp) - Date.parse(prev)) / 6e4, block = BLOCK[at];
        out.minutes[block] = (out.minutes[block] || 0) + min;
        if (ownerText(o) || blocksOf(o).some(b => b.type === 'tool_result' && asked.has(b.tool_use_id))) out.ownerMinutes[block] = (out.ownerMinutes[block] || 0) + min;
      }
      prev = o.timestamp;
    }
    count(lines);
    for (const { type, lines: sub } of subagents(file)) {
      count(sub);
      if (type === 'builder') for (const c of calls(sub)) if (c.u && c.tools.some(t => /\bgit\b[^|;&]*\bcommit\b/.test(String(t.input.command || '')))) out.builderAtCommitsK.push(Math.round(ctx(c) / 1e3));
    }
  }
  for (const m of [out.minutes, out.ownerMinutes]) for (const k of Object.keys(m)) m[k] = Math.round(m[k]);
  // Each size the plan had when it passed its check after G1; D28's handoff-check logs it.
  const sizes = hooksLog.filter(l => l.tool === 'handoff-check' && l.kind === 'plan' && l.result === 'valid' && l.chars && new RegExp(`[\\\\/]${run.issue}[\\\\/]`).test(l.file)).map(l => l.chars);
  for (const n of sizes) if (n !== out.planChars.at(-1)) out.planChars.push(n);
  return out;
}

// The harness's own steps, by the command or tool that does them. A call is priced whole, context included, and counts
// under the first step it matches.
const MECHANICS = [
  ['CI wait', t => /gh pr checks/.test(t.cmd)],
  ['handoff and plan checks', t => /handoff-check/.test(t.cmd) || /[\\/]handoff[\w-]*\.md$/.test(t.file)],
  ['stale-docs list', t => /stale-docs/.test(t.cmd)],
  ['close script', t => /close\.cjs/.test(t.cmd)],
  ['UI kit', t => /ui-kit\.cjs/.test(t.cmd)],
  ['Auto-fix off', t => /set_monitor/.test(t.name)],
  ['plan and handoff comments', t => /gh issue comment/.test(t.cmd)],
  ['marking ready', t => /gh pr ready/.test(t.cmd)],
];
function mechanics(runs, dirOf) {
  const rows = new Map([...MECHANICS.map(([name]) => name), 'a session\'s first call'].map(n => [n, { calls: 0, cost: 0, perRun: [] }]));
  let total = 0;
  for (const run of runs) {
    const seen = new Set(), own = {};
    const put = (name, c) => { const r = rows.get(name); r.calls++; r.cost += price(c); own[name] = (own[name] || 0) + price(c); };
    for (const s of run.sessions) {
      const file = findSession(dirOf(run), s.id), until = (s.extra && s.extra.from) || '\uffff';
      [read(file), ...subagents(file).map(x => x.lines)].forEach((lines, k) => {
        calls(lines).filter(c => c.u && c.ts < until && !(c.id && seen.has(c.id)) && (c.id ? seen.add(c.id) : true)).forEach((c, i) => {
          total += price(c);
          const ts = c.tools.map(t => ({ name: t.name, cmd: String(t.input.command || ''), file: String(t.input.file_path || '') }));
          const hit = MECHANICS.find(([, test]) => ts.some(test));
          if (hit) put(hit[0], c); else if (k === 0 && i === 0) put('a session\'s first call', c);
        });
      });
    }
    for (const [name, r] of rows) r.perRun.push(own[name] || 0);
  }
  return { runs: runs.length, total, rows: [...rows].map(([name, r]) => ({ name, calls: r.calls, cost: r.cost, median: median(r.perRun) })) };
}

function main() {
  const args = process.argv.slice(2);
  const pi = args.indexOf('--projects'), si = args.indexOf('--since');
  const projectsDir = pi >= 0 ? args[pi + 1] : path.join(os.homedir(), '.claude', 'projects');
  const skip = new Set([pi, si].filter(i => i >= 0).map(i => i + 1));
  const pos = args.filter((a, i) => !a.startsWith('--') && !skip.has(i));
  const [cmd, repo, id, ...cuts] = pos;
  if (!cmd || !repo) { console.error('usage: trail.cjs sessions|timeline|windows|facts <repo> [<id or issue> [<cut ISO> ...]] | mechanics <config>'); process.exit(2); }
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'runs.json'), 'utf8'));
  if (cmd === 'mechanics') {
    const m = mechanics(data.runs.filter(r => r.config === repo), r => path.join(projectsDir, data.projects[r.repo]));
    console.log(`${repo}: ${m.runs} runs, $${m.total.toFixed(2)}\n| Step | Calls | Cost | Share | Median per run |\n|---|---|---|---|---|`);
    for (const r of m.rows) console.log(`| ${r.name} | ${r.calls} | $${r.cost.toFixed(2)} | ${(100 * r.cost / m.total).toFixed(1)}% | $${r.median.toFixed(2)} |`);
    return;
  }
  const dir = projectDir(repo, projectsDir);
  if (cmd === 'facts') {
    const name = ALIASES[repo.toUpperCase()] || repo, run = data.runs.find(r => r.repo === name && r.issue === Number(id));
    if (!run) throw new Error(`${name} #${id} isn't in runs.json yet`);
    const log = path.join(__dirname, '..', '..', '..', '..', name, '.harness', 'work', 'hooks.log'); // the project beside this repo
    console.log(JSON.stringify(facts(run, dir, fs.existsSync(log) ? read(log) : [])));
    return;
  }
  if (cmd === 'sessions') for (const s of sessions(dir, si >= 0 ? args[si + 1] : '')) console.log(`${s.id} ${s.start} ${s.end} ${s.owner} ${s.models.join(',')} | ${s.first}`);
  else if (cmd === 'timeline') console.log(timeline(findSession(dir, id)).join('\n'));
  else if (cmd === 'windows') for (const w of windows(findSession(dir, id), cuts))
    console.log(`${w.label.padEnd(40)} ${String(w.calls).padStart(4)} calls ${w.first}k -> ${w.peak}k ${w.from.slice(11, 19)}-${w.to.slice(11, 19)} $${w.cost.toFixed(4)} over200 ${w.over200} images ${w.images} ${w.models.join(',')}`);
  else { console.error(`unknown command: ${cmd}`); process.exit(2); }
}

if (require.main === module) main();
module.exports = { sessions, timeline, windows, facts, mechanics, ownerText, projectDir };
