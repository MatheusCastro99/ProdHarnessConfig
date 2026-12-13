'use strict';
// The /meta-analysis skill's data prep. Everything here is deterministic: line ranges, counts, medians, sizes.
// The workflow's agents cite these figures; they never compute a median themselves.
//
// Usage:
//   node meta.cjs manifest <validation-log.md> [--budget <chars>]
//       The log's parts: its sections, each run's section with its line range, the tracker's changes,
//       the log rows, the questions, the candidates with their status, and read batches under the budget.
//   node meta.cjs stats <rows.json> <config> [<prev-config>]
//       From `runs.js --json`: medians by group (tier and kind), by block and by project, and the config's runs.
//   node meta.cjs weight <harness/.claude>
//       Characters per harness file, and totals by kind (skill, agent, hook, script, template, other).

const fs = require('fs');
const path = require('path');
const { groupKey, median } = require('./runs.js');

const BLOCKS = ['route', 'plan', 'build', 'ui', 'review', 'close'];
const r2 = n => Math.round(n * 100) / 100;

// A Markdown table row's cells, without the outer pipes.
const cells = line => line.replace(/^\|/, '').replace(/\|\s*$/, '').split('|').map(c => c.trim());
const isRow = line => /^\|/.test(line) && !/^\|\s*-/.test(line);

function sections(lines) {
  const out = [];
  lines.forEach((l, i) => { if (/^## /.test(l)) out.push({ title: l.slice(3).trim(), start: i + 1 }); });
  out.forEach((s, i) => { s.end = i + 1 < out.length ? out[i + 1].start - 1 : lines.length; });
  return out;
}

function runHeading(h) {
  const m = h.match(/^(\S+) #(\d+)/);
  const paren = (h.match(/\(([^)]*)\)/) || [])[1] || '';
  const tier = paren.match(/\b(Standard|Small|Light)\b/) || (/\bclose\b/i.test(paren) ? [null, 'Close'] : null);
  const trial = h.match(/the `([\w-]+)` trial/);
  const pr = h.match(/PR #(\d+)/);
  return { repo: m ? m[1] : null, issue: m ? Number(m[2]) : null, tier: tier ? tier[1] : null, trial: trial ? trial[1] : null, pr: pr ? Number(pr[1]) : null };
}

function candidateStatus(row) {
  if (/Taken by the owner/i.test(row)) return 'taken';
  if (/\b(withdrawn|dropped|declined by the owner|not taken)\b/i.test(row)) return 'dropped';
  if (/Closed by (R\d+-\d+|the owner)/.test(row)) return 'closed';
  if (/Research only/i.test(row)) return 'research';
  if (/Seen once/i.test(row)) return 'seen once';
  if (/may go to #?\d*/i.test(row)) return 'may go';
  return 'open';
}

// Consecutive runs, in the log's order, in ceil(total / budget) batches of about equal size: a run goes to
// the batch its midpoint falls in, so a batch can pass the budget by up to half a run.
function batches(runs, budget) {
  const total = runs.reduce((n, r) => n + r.chars, 0);
  const n = Math.max(1, Math.ceil(total / budget)), target = total / n;
  const out = Array.from({ length: n }, () => ({ runs: [], chars: 0 }));
  let cum = 0;
  for (const r of runs) {
    const b = out[Math.min(n - 1, Math.floor((cum + r.chars / 2) / target))];
    b.runs.push(r);
    b.chars += r.chars;
    cum += r.chars;
  }
  return out.filter(b => b.runs.length).map((b, k) => ({
    label: `batch-${k + 1}`,
    runs: b.runs.map(r => `${r.repo} #${r.issue}`),
    ranges: b.runs.map(r => [r.start, r.end]),
    chars: b.chars,
  }));
}

function manifest(text, budget = 100000) {
  const lines = text.split(/\r?\n/);
  const secs = sections(lines);
  const find = re => secs.find(s => re.test(s.title));
  const within = (s, f) => (s ? lines.slice(s.start, s.end).map((l, j) => f(l, s.start + 1 + j)).filter(Boolean) : []);

  const runsSec = find(/^Runs$/);
  const runs = [];
  within(runsSec, (l, n) => (/^### /.test(l) ? n : null)).forEach((start, i, starts) => {
    const end = i + 1 < starts.length ? starts[i + 1] - 1 : runsSec.end;
    const heading = lines[start - 1].slice(4).trim();
    const chars = lines.slice(start - 1, end).join('\n').length;
    runs.push({ heading, ...runHeading(heading), start, end, chars });
  });

  let header = true;
  const tracker = within(find(/^Criteria tracker/), (l, n) => {
    if (!isRow(l)) return null;
    if (header) { header = false; return null; }
    const c = cells(l);
    return { change: c[0], criterion: c[1], line: n, chars: l.length };
  });
  header = true;
  const logRows = within(find(/^Log$/), (l, n) => {
    if (!isRow(l)) return null;
    if (header) { header = false; return null; }
    const c = cells(l);
    return { issue: c[0], repo: c[1], config: c[2], tier: c[3], line: n };
  });
  const questions = within(find(/^Questions/), (l, n) => {
    const m = l.match(/^- \*\*(.+?)\*\*/);
    return m ? { title: m[1], line: n } : null;
  });
  const candidates = within(find(/^Candidates/), (l, n) => {
    if (!/^\| R\d+-\d+ /.test(l)) return null;
    const c = cells(l);
    return { id: c[0], source: c[1], status: candidateStatus(l), line: n };
  });

  return {
    lines: lines.length, chars: text.length,
    sections: secs, runs, tracker, logRows, questions, candidates,
    batches: batches(runs, budget),
  };
}

function summarize(rows) {
  const g = rows.map(r => r.groups || {});
  return {
    runs: rows.length,
    cost: r2(median(rows.map(r => r.total))),
    blocks: Object.fromEntries(BLOCKS.map(b => [b, r2(median(g.map(x => x[b] || 0)))])),
    uiCheck: r2(median(rows.map(r => r.uiCheck || 0))),
    turns: median(rows.map(r => r.recorded.turns)),
    mainPeak: median(rows.map(r => r.mainPeak)),
    diffLines: median(rows.filter(r => r.diff).map(r => r.diff[1] + r.diff[2])),
  };
}

function byKey(rows, key) {
  const out = {};
  for (const k of [...new Set(rows.map(key))]) out[k] = summarize(rows.filter(r => key(r) === k));
  return out;
}

function stats(rows, config, prev) {
  const of = c => rows.filter(r => r.config === c);
  const key = r => groupKey(r).split('|').slice(1).join(' ').replace(/^(\S+) (\S+)$/, '$1 ($2)') + (r.trial ? ` [${r.trial}]` : '');
  const cur = of(config), project = r => `${r.repo} · ${key(r)}`;
  return {
    config, prev: prev || null,
    groups: byKey(cur, key),
    prevGroups: prev ? byKey(of(prev), key) : null,
    byProject: byKey(cur, project),
    prevByProject: prev ? byKey(of(prev), project) : null,
    runs: cur.map(r => ({
      repo: r.repo, issue: r.issue, group: key(r), total: r.total, blocks: r.groups, turns: r.recorded.turns,
      mainPeak: r.mainPeak, diffLines: r.diff ? r.diff[1] + r.diff[2] : null, trial: r.trial || null,
    })),
  };
}

function kindOf(rel) {
  const p = rel.split(path.sep).join('/');
  if (/(^|\/)skills\//.test(p)) return 'skill';
  if (/(^|\/)agents\//.test(p)) return 'agent';
  if (/(^|\/)hooks\//.test(p)) return 'hook';
  if (/(^|\/)(scripts|lib)\//.test(p)) return 'script';
  if (/(^|\/)(CLAUDE\.md|settings\.json)$/.test(p)) return 'template';
  return 'other';
}

function weight(dir) {
  const files = [];
  (function walk(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const f = path.join(d, e.name);
      if (e.isDirectory()) walk(f);
      else files.push({ path: path.relative(dir, f).split(path.sep).join('/'), chars: fs.readFileSync(f, 'utf8').length });
    }
  })(dir);
  files.sort((a, b) => a.path.localeCompare(b.path));
  const totals = {};
  for (const f of files) { f.kind = kindOf(f.path); totals[f.kind] = (totals[f.kind] || 0) + f.chars; }
  return { files, totals, chars: files.reduce((n, f) => n + f.chars, 0) };
}

function main() {
  const [cmd, ...a] = process.argv.slice(2);
  const opt = name => { const i = a.indexOf(name); return i >= 0 ? a[i + 1] : undefined; };
  let out;
  if (cmd === 'manifest' && a[0]) out = manifest(fs.readFileSync(a[0], 'utf8'), Number(opt('--budget')) || undefined);
  else if (cmd === 'stats' && a[0] && a[1]) out = stats(JSON.parse(fs.readFileSync(a[0], 'utf8')), a[1], a[2]);
  else if (cmd === 'weight' && a[0]) out = weight(a[0]);
  else {
    console.error('usage: meta.cjs manifest <log.md> [--budget <chars>] | stats <rows.json> <config> [<prev>] | weight <harness/.claude>');
    process.exit(2);
  }
  console.log(JSON.stringify(out, null, 1));
}

if (require.main === module) main();
module.exports = { manifest, stats, weight, batches, runHeading, candidateStatus };
