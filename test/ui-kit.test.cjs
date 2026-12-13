'use strict';
// S6 ui-kit (D28, ProdHarnessConfig#11 §5): the app it serves is the commit asked for, or it serves nothing.

const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const net = require('net');
const path = require('path');
const { HARNESS, harnessRepo, write, commitAll, git, run } = require('./helpers.cjs');
const { validateConfig } = require('../harness/.claude/lib/harness.cjs');
const { area } = require('../harness/.claude/scripts/ui-kit.cjs');

const freePort = () => new Promise(r => { const s = net.createServer().listen(0, '127.0.0.1', () => { const { port } = s.address(); s.close(() => r(port)); }); });
const body = async url => (await fetch(url)).text();

// A tiny web app: `setup` and `build` leave a line each in a log, and the server answers with what was built.
async function project(over = {}) {
  const url = `http://127.0.0.1:${await freePort()}`;
  const node = f => ({ run: [process.execPath, f] });
  const ui = { url, setup: [node('setup.cjs')], build: [node('build.cjs')], start: [node('server.cjs')], env: { GREETING: 'hello' }, ...over };
  const dir = harnessRepo({ defaultBranch: 'main', checks: { fast: [], full: [] }, ui });
  write(dir, '.gitignore', '.harness/work/\nout.txt\nsteps.log\n');
  write(dir, 'package-lock.json', '{}');
  write(dir, 'page.txt', 'v1');
  write(dir, 'setup.cjs', 'require("fs").appendFileSync("steps.log", "setup ")');
  write(dir, 'build.cjs', 'const fs = require("fs"); fs.appendFileSync("steps.log", "build "); fs.writeFileSync("out.txt", process.env.GREETING + " " + fs.readFileSync("page.txt", "utf8"))');
  write(dir, 'touch.cjs', 'require("fs").writeFileSync("page.txt", "changed by the build")');
  write(dir, 'fail.cjs', 'console.error("no such module"); process.exit(1)');
  write(dir, 'server.cjs', `require('http').createServer((q, s) => s.end(require('fs').readFileSync('out.txt'))).listen(${new URL(url).port}, '127.0.0.1')`);
  const first = commitAll(dir, 'v1');
  write(dir, 'page.txt', 'v2');
  const second = commitAll(dir, 'v2');
  return { dir, url, first, second, a: area(dir), steps: () => fs.readFileSync(path.join(area(dir).app, 'steps.log'), 'utf8').trim() };
}
const kit = (dir, ...args) => run('scripts/ui-kit.cjs', args, { cwd: dir });
const cleanUp = dir => { kit(dir, 'stop'); assert.strictEqual(kit(dir, 'remove').code, 0); };

test('up serves exactly the commit asked for, outside the repo, and reuses only what belongs to it', async () => {
  const { dir, url, first, second, a, steps } = await project();
  try {
    const up = kit(dir, 'up', first);
    assert.strictEqual(up.code, 0, up.out);
    const r = JSON.parse(up.stdout);
    assert.deepStrictEqual([r.sha, r.url, r.reused], [first, url, 'nothing']);
    assert.strictEqual(await body(url), 'hello v1', 'the older commit, with ui.env');
    assert.ok(!r.scratch.toLowerCase().startsWith(fs.realpathSync.native(dir).toLowerCase()), 'outside the repo, so outside its globs');
    assert.strictEqual(git(dir, 'status', '--porcelain'), '', 'the checkout is untouched');

    assert.strictEqual(JSON.parse(kit(dir, 'up', first).stdout).reused, 'server');
    const other = kit(dir, 'up', second);
    assert.strictEqual(other.code, 3, 'never another commit under the same address');
    assert.match(other.out, /already running/);
    assert.strictEqual(kit(dir, 'remove').code, 3, 'a close never pulls a running check away');

    assert.strictEqual(kit(dir, 'stop').code, 0);
    await assert.rejects(body(url), 'the server is gone');
    assert.strictEqual(JSON.parse(kit(dir, 'up', first).stdout).reused, 'build');
    assert.strictEqual(steps(), 'setup build');
    kit(dir, 'stop');

    assert.strictEqual(JSON.parse(kit(dir, 'up', second).stdout).reused, 'nothing');
    assert.strictEqual(await body(url), 'hello v2');
    assert.strictEqual(steps(), 'setup build build', 'no new install: no lock file changed');
  } finally { cleanUp(dir); }
  assert.ok(!fs.existsSync(a.scratch));
  assert.strictEqual(git(dir, 'worktree', 'list').split('\n').length, 1);
});

test('a changed lock file installs again', async () => {
  const { dir, first, steps } = await project();
  write(dir, 'package-lock.json', '{"a":1}');
  const third = commitAll(dir, 'new dependency');
  try {
    kit(dir, 'up', first); kit(dir, 'stop');
    assert.strictEqual(kit(dir, 'up', third).code, 0);
    assert.strictEqual(steps(), 'setup build setup build');
  } finally { cleanUp(dir); }
});

test('an address something else answers at is refused, and left alone', async () => {
  const { dir, url, first } = await project();
  const server = require('http').createServer((q, s) => s.end('the owner\'s dev server'));
  await new Promise(r => server.listen(new URL(url).port, '127.0.0.1', r));
  try {
    // Async on purpose: this process has to answer the kit's probe.
    const r = await new Promise(done => require('child_process').execFile(process.execPath, [path.join(HARNESS, 'scripts/ui-kit.cjs'), 'up', first],
      { cwd: dir, env: { ...process.env, CLAUDE_PROJECT_DIR: dir } }, (e, out, err) => done({ code: e ? e.code : 0, out: out + err })));
    assert.strictEqual(r.code, 3, r.out);
    assert.match(r.out, /something else already answers/);
    assert.strictEqual(await body(url), 'the owner\'s dev server');
  } finally { server.close(); }
});

test('a copy that no longer matches its commit is not served or opened', async () => {
  const { dir, first, a } = await project();
  try {
    assert.strictEqual(kit(dir, 'up', first).code, 0);
    write(a.app, 'page.txt', 'edited in the copy');
    assert.strictEqual(kit(dir, 'up', first).code, 3);
    const script = write(dir, '.harness/work/open.cjs', `require(${JSON.stringify(path.join(HARNESS, 'scripts/ui-page.cjs'))}).open({ issue: 42 }).catch(e => { console.error(e.message); process.exit(1); })`);
    const open = () => require('child_process').spawnSync(process.execPath, [script], { cwd: dir, encoding: 'utf8', env: { ...process.env, CLAUDE_PROJECT_DIR: dir } }).stderr;
    assert.match(open(), /no longer matches/);
    git(a.app, 'checkout', '--', 'page.txt');
    assert.match(open(), /no Playwright; use the browser pane/);
    kit(dir, 'stop');
    assert.match(open(), /isn't running/);
  } finally { cleanUp(dir); }
  const changed = await project({ build: [{ run: [process.execPath, 'touch.cjs'] }] });
  try {
    const r = kit(changed.dir, 'up', changed.first);
    assert.strictEqual(r.code, 1);
    assert.match(r.out, /changed a tracked file/);
  } finally { cleanUp(changed.dir); }
});

test('a failed build or start is reported with its output, and a failed build is never reused', async () => {
  const bad = [{ run: [process.execPath, 'fail.cjs'] }], unsafe = [{ run: [process.execPath, 'a"b'] }];
  const cases = [[{ build: bad }, /build failed[\s\S]*no such module/], [{ start: bad }, /stopped while starting[\s\S]*no such module/]];
  if (process.platform === 'win32') cases.push([{ start: unsafe }, /stopped while starting[\s\S]*can't be passed safely/]);
  for (const [over, says] of cases) {
    const { dir, first } = await project(over);
    try { for (let i = 0; i < 2; i++) { const r = kit(dir, 'up', first); assert.strictEqual(r.code, 1, r.out); assert.match(r.out, says); } }
    finally { cleanUp(dir); }
  }
});

test('no `ui` is exit 4, and a wrong one is a config error', () => {
  const base = { defaultBranch: 'main', checks: { fast: [], full: [] } };
  const dir = harnessRepo(base);
  commitAll(dir, 'base');
  assert.strictEqual(kit(dir, 'up', 'HEAD').code, 4);
  assert.strictEqual(kit(dir, 'up').code, 2);
  const start = [{ run: ['node', 'x'] }], url = 'http://localhost:3217';
  assert.doesNotThrow(() => validateConfig({ ...base, ui: { url, start } }));
  for (const ui of [null, 'x', { start }, { url: 'https://example.com', start }, { url: 'http://localhost.example.com:80', start }, { url }, { url, start: [] }, { url, start: ['npm start'] },
    { url, start, build: 'npm run build' }, { url, start, env: { A: 1 } }, { url, start, block: 'x' }])
    assert.throws(() => validateConfig({ ...base, ui }), /ui/, JSON.stringify(ui));
});
