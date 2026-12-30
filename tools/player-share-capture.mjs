// Takes the share picture of one or more players from the live site (French version):
// a 1200x630 screenshot of their sheet, saved as img/share/players/<slug>.jpg.
//
//   node tools/player-share-capture.mjs franck-yeboua [other-slug ...]
//   node tools/player-share-capture.mjs --all
//
// Needs Google Chrome and ffmpeg. Push the new player first, so the sheet is live.
// Then run: node tools/player-share-pages.cjs
import { spawn, execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync, rmSync, mkdtempSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const SITE = process.env.SITE || 'https://fcusdi.org';   // SITE=http://localhost:8080 to use a local copy
const PORT = 9300 + Math.floor(Math.random() * 500);
const sleep = ms => new Promise(r => setTimeout(r, ms));

const args = process.argv.slice(2);
let slugs = args.filter(a => !a.startsWith('--'));
if (args.includes('--all')) {
  const src = readFileSync(join(ROOT, 'js/profiles.js'), 'utf8');
  slugs = [...src.matchAll(/first:\s*'([^']+)',\s*last:\s*'([^']+)'/g)].map(([, f, l]) =>
    `${f}-${l}`.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
}
if (!slugs.length) { console.log('Usage: node tools/player-share-capture.mjs <slug...> | --all'); process.exit(1); }

const profile = mkdtempSync(join(tmpdir(), 'usdi-cap-'));
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  '--hide-scrollbars', '--no-first-run', 'about:blank'], { stdio: 'ignore' });

try {
  let ws;
  for (let i = 0; i < 40 && !ws; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
      const pg = list.find(x => x.type === 'page');
      if (pg) ws = new WebSocket(pg.webSocketDebuggerUrl);
    } catch {}
    if (!ws) await sleep(500);
  }
  if (!ws) throw new Error('Chrome did not start');
  await new Promise(r => (ws.onopen = r));
  let id = 0; const pend = new Map();
  ws.onmessage = e => { const m = JSON.parse(e.data); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });

  await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 2, mobile: false });
  await send('Page.navigate', { url: SITE + '/profiles' }); await sleep(3000);
  await send('Runtime.evaluate', { expression: "localStorage.setItem('usdilang','fr')" });
  const out = join(ROOT, 'img/share/players');
  mkdirSync(out, { recursive: true });
  for (const s of slugs) {
    await send('Page.navigate', { url: 'about:blank' }); await sleep(300);   // full reload, so the page opens in French
    await send('Page.navigate', { url: SITE + '/profiles#' + s }); await sleep(5000);
    // Sheet at the top, just under the sticky bar with the club logo
    await send('Runtime.evaluate', { expression: "document.documentElement.style.scrollBehavior='auto';const c=[...document.querySelectorAll('.pf-card')].find(e=>e.offsetParent);scrollTo(0,c.getBoundingClientRect().top+scrollY-60)" });
    await sleep(900);
    const r = await send('Page.captureScreenshot', { format: 'png' });
    const png = join(profile, s + '.png');
    writeFileSync(png, Buffer.from(r.result.data, 'base64'));
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', png, '-vf', 'scale=1200:630:flags=lanczos', '-q:v', '3', join(out, s + '.jpg')]);
    console.log('saved img/share/players/' + s + '.jpg');
  }
  ws.close();
} finally {
  chrome.kill();
  await sleep(800);
  try { rmSync(profile, { recursive: true, force: true }); } catch {}
}
