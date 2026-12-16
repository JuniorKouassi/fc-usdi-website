// Builds one share page per player: joueurs/<slug>.html (served as fcusdi.org/joueurs/<slug>).
// Each page carries the player's own preview (og:image = img/share/players/<slug>.jpg)
// and sends visitors straight on to their sheet at /profiles#<slug>.
//
//   node tools/player-share-pages.cjs
//
// Run it after adding or changing a player in js/profiles.js. Make the picture first with
//   node tools/player-share-capture.mjs <slug>
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://fcusdi.org';

function load() {
  const ctx = {
    console, window: {}, localStorage: { getItem() { return null; }, setItem() {} },
    document: { querySelectorAll: () => [], querySelector: () => null, getElementById: () => null,
      addEventListener() {}, documentElement: { lang: 'fr' } },
    location: { href: SITE + '/', hash: '' }, addEventListener() {},
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/i18n.js'), 'utf8') + ';this.__T=T;', ctx);
  const src = fs.readFileSync(path.join(ROOT, 'js/profiles.js'), 'utf8');
  const m = src.match(/const PLAYER_SHEETS = (\[[\s\S]*?\n\]);/);
  if (!m) throw new Error('PLAYER_SHEETS not found in js/profiles.js');
  return { players: vm.runInNewContext(m[1]), fr: ctx.__T.fr };
}

const slug = p => `${p.first}-${p.last}`.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function page(p, fr) {
  const s = slug(p);
  const name = `${p.first} ${p.last}`;
  const pos = fr[p.pos] || '';
  const foot = fr[p.foot] ? 'Pied ' + fr[p.foot].toLowerCase() : '';
  const traits = fr[p.traits] || '';
  const title = `${name} — ${pos} | FC USDI`;
  const desc = [pos, p.club, fr[p.height], p.weight, foot].filter(Boolean).join(' · ') + (traits ? '. ' + traits + '.' : '');
  const url = `${SITE}/joueurs/${s}`;
  const img = `${SITE}/img/share/players/${s}.jpg`;
  const to = `/profiles#${s}`;
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}" />
  <meta name="robots" content="noindex, follow" />
  <meta property="og:type" content="profile" />
  <meta property="og:site_name" content="USDI FC" />
  <meta property="og:locale" content="fr_FR" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${img}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${esc('Fiche joueur de ' + name)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(desc)}" />
  <meta name="twitter:image" content="${img}" />
  <script>location.replace(${JSON.stringify(to)});</script>
</head>
<body style="margin:0;background:#0b0b0c;color:#eee;font:16px system-ui,sans-serif;display:grid;place-items:center;min-height:100vh">
  <a href="${to}" style="color:#e8b923">Voir la fiche de ${esc(name)}</a>
</body>
</html>
`;
}

const { players, fr } = load();
const dir = path.join(ROOT, 'joueurs');
fs.mkdirSync(dir, { recursive: true });
for (const p of players) {
  const s = slug(p);
  fs.writeFileSync(path.join(dir, s + '.html'), page(p, fr));
  const pic = path.join(ROOT, 'img/share/players', s + '.jpg');
  console.log((fs.existsSync(pic) ? 'ok      ' : 'NO IMAGE ') + s);
}
