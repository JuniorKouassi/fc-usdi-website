/* ── USDI FC — Fiches techniques des joueurs ──
   Utilisé par teams.html (1re fiche seulement) et profiles.html (toutes les fiches).

   Pour ajouter un joueur : ajouter un objet dans PLAYER_SHEETS et déposer sa photo dans img/players/.
   - first / last : prénom(s) et nom (le nom s'affiche en grand, en doré)
   - height       : clé de traduction de la taille (ex. 'sheet.h.kone' → '1,82 m' / '1.82 m' dans js/i18n.js)
   - pos / foot   : clés de traduction du poste et du pied fort
   - traits       : clé de traduction d'une ligne « Qualités » (facultatif)
   - video        : lien YouTube (facultatif ; sans lien, pas de bouton vidéo) */
const PLAYER_SHEETS = [
  {
    first: 'Boubacar Junior',
    last: 'KONE',
    photo: 'img/players/boubacar-junior-kone.jpg',
    height: 'sheet.h.kone',
    weight: '80 kg',
    club: 'Espoir de Koumassi (D3)',
    pos: 'sheet.pos.cb',
    foot: 'sheet.foot.left',
    video: 'https://youtu.be/XGRyCkb25ys'
  },
  {
    first: 'Konan Arthur',
    last: 'KONAN',
    photo: 'img/players/konan-arthur-konan.jpg',
    height: 'sheet.h.konan',
    weight: '65 kg',
    club: 'EFYM',
    pos: 'sheet.pos.cam',
    foot: 'sheet.foot.right',
    video: 'https://youtu.be/XJ-_WLQwqW4'
  },
  {
    first: 'Tony',
    last: 'GUEDE',
    photo: 'img/players/tony-guede.jpg',
    height: 'sheet.h.guede',
    weight: '80 kg',
    club: 'Espoir de Koumassi (D3)',
    pos: 'sheet.pos.st',
    foot: 'sheet.foot.right',
    video: 'https://youtu.be/Z0TVw_7T9AQ'
  },
  {
    first: 'Cheickh',
    last: 'TAPSOBA',
    photo: 'img/players/cheickh-tapsoba.jpg',
    height: 'sheet.h.tapsoba',
    weight: '77 kg',
    club: 'Union Sportive de la Diaspora',
    pos: 'sheet.pos.cdm',
    foot: 'sheet.foot.left'
  },
  {
    first: 'Seydouba',
    last: 'DIAKITE',
    photo: 'img/players/seydouba-diakite.jpg',
    height: 'sheet.h.diakite',
    weight: '70 kg',
    club: 'Union Sportive de la Diaspora',
    pos: 'sheet.pos.cam',
    foot: 'sheet.foot.left',
    video: 'https://youtu.be/BQK90WoxTOY'
  },
  {
    first: 'Jules Arsène',
    last: 'RAMDE',
    photo: 'img/players/jules-arsene-ramde.jpg',
    height: 'sheet.h.ramde',
    weight: '69 kg',
    club: 'Union Sportive de la Diaspora',
    pos: 'sheet.pos.cam',
    foot: 'sheet.foot.right',
    traits: 'sheet.t.ramde'
  },
  {
    first: 'Bénie Christ',
    last: 'TRA',
    photo: 'img/players/benie-christ-tra.jpg',
    height: 'sheet.h.tra',
    weight: '65 kg',
    club: 'Union Sportive de la Diaspora',
    pos: 'sheet.pos.w',
    foot: 'sheet.foot.right',
    traits: 'sheet.t.tra'
  },
  {
    first: 'Hamed',
    last: 'CISSÉ',
    photo: 'img/players/hamed-cisse.jpg',
    height: 'sheet.h.cisse',
    weight: '73 kg',
    club: 'Union Sportive de la Diaspora',
    pos: 'sheet.pos.cb',
    foot: 'sheet.foot.right',
    traits: 'sheet.t.cisse'
  },
  {
    first: 'Jean Baptiste',
    last: 'EMOU',
    photo: 'img/players/jean-baptiste-emou.jpg',
    height: 'sheet.h.emou',
    weight: '61 kg',
    club: 'Union Sportive de la Diaspora',
    pos: 'sheet.pos.backs',
    foot: 'sheet.foot.right',
    traits: 'sheet.t.emou'
  },
  {
    first: 'Ahui Yvan',
    last: 'KOUAME',
    photo: 'img/players/ahui-yvan-kouame.jpg',
    height: 'sheet.h.kouame',
    weight: '59 kg',
    club: 'Union Sportive de la Diaspora',
    pos: 'sheet.pos.gk',
    foot: 'sheet.foot.right',
    traits: 'sheet.t.kouame'
  },
  {
    first: 'Franck Daniel',
    last: 'KRA',
    photo: 'img/players/franck-daniel-kra-full.jpg',
    height: 'sheet.h.kra',
    weight: '62 kg',
    club: 'Union Sportive de la Diaspora',
    pos: 'sheet.pos.st',
    foot: 'sheet.foot.right',
    traits: 'sheet.t.kra'
  },
  {
    first: 'Guy Roger',
    last: 'DIGBE',
    photo: 'img/players/guy-roger-digbe.jpg',
    height: 'sheet.h.digbe',
    weight: '70 kg',
    club: 'Union Sportive de la Diaspora',
    pos: 'sheet.pos.st',
    foot: 'sheet.foot.right',
    traits: 'sheet.t.digbe',
    video: 'https://youtu.be/9p9v4WbKfA4'
  },
  {
    first: 'Franck',
    last: 'YEBOUA',
    photo: 'img/players/franck-yeboua.jpg',
    height: 'sheet.h.yeboua',
    weight: '70 kg',
    club: 'Espoir de Koumassi (D3)',
    pos: 'sheet.pos.cb',
    foot: 'sheet.foot.right',
    traits: 'sheet.t.yeboua'
  },
  {
    first: 'Ismael',
    last: 'KIMA',
    photo: 'img/players/ismael-kima.jpg',
    height: 'sheet.h.kima',
    weight: '64 kg',
    club: 'Union Sportive de la Diaspora',
    pos: 'sheet.pos.cb',
    foot: 'sheet.foot.right',
    traits: 'sheet.t.kima'
  }
];

/* Position of each role on the pitch (viewBox 105 × 68, play goes left → right) */
const PITCH_SPOTS = {
  'sheet.pos.cb':  { x: 20, y: 34 },
  'sheet.pos.gk':  { x: 7, y: 34 },
  // left back: his left is the top of the pitch when attacking left → right
  'sheet.pos.lb':  { x: 30, y: 14 },
  // left back + right back + center back (Jean Baptiste EMOU)
  'sheet.pos.backs': [{ x: 30, y: 14 }, { x: 30, y: 54 }, { x: 20, y: 34 }],
  'sheet.pos.cdm': { x: 40, y: 34 },
  'sheet.pos.cam': { x: 66, y: 34 },
  'sheet.pos.st':  { x: 86, y: 34 },
  // wingers: right wing (bottom of the pitch when attacking left → right) and left wing (top)
  'sheet.pos.w':   [{ x: 70, y: 13 }, { x: 70, y: 55 }]
};

function pitchSVG(pos) {
  const raw = PITCH_SPOTS[pos] || { x: 52.5, y: 34 };
  const spots = Array.isArray(raw) ? raw : [raw];   // a winger can play on both sides
  const marks = spots.map(s => `
    <circle class="pf-spot-ring" cx="${s.x}" cy="${s.y}" r="5" fill="rgba(212,160,23,0.25)"/>
    <circle cx="${s.x}" cy="${s.y}" r="3" fill="#D4A017" stroke="#000" stroke-width="0.6"/>
    <!-- arrow: direction of play (left → right), starts at the player's dot -->
    <g stroke="#D4A017" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <line x1="${s.x + 4.6}" y1="${s.y}" x2="${s.x + 12.5}" y2="${s.y}"/>
      <polyline points="${s.x + 10.4},${s.y - 2.1} ${s.x + 12.8},${s.y} ${s.x + 10.4},${s.y + 2.1}"/>
    </g>`).join('');
  return `
  <svg class="pf-pitch" viewBox="0 0 105 68" role="img" aria-hidden="true">
    <defs>
      <pattern id="pf-stripes" width="15" height="68" patternUnits="userSpaceOnUse">
        <rect width="7.5" height="68" fill="#123821"/><rect x="7.5" width="7.5" height="68" fill="#0f311c"/>
      </pattern>
    </defs>
    <rect width="105" height="68" fill="url(#pf-stripes)"/>
    <!-- FC USDI side = left half (we attack left → right): one big dim logo -->
    <clipPath id="pf-half"><rect x="2" y="2" width="50.5" height="64"/></clipPath>
    <image href="img/logo-pitch.png" x="-1" y="7" width="57" height="57" opacity="0.1" clip-path="url(#pf-half)"/>
    <g fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="0.45">
      <rect x="2" y="2" width="101" height="64"/>
      <line x1="52.5" y1="2" x2="52.5" y2="66"/>
      <circle cx="52.5" cy="34" r="9.15"/>
      <rect x="2" y="13.84" width="16.5" height="40.32"/>
      <rect x="2" y="24.84" width="5.5" height="18.32"/>
      <rect x="86.5" y="13.84" width="16.5" height="40.32"/>
      <rect x="97.5" y="24.84" width="5.5" height="18.32"/>
    </g>
    <circle cx="52.5" cy="34" r="0.6" fill="rgba(255,255,255,0.7)"/>
    ${marks}
  </svg>`;
}

/* ── Partage : lien direct vers une fiche (profiles.html#prenom-nom) ── */
function playerId(p) {
  return `${p.first}-${p.last}`
    .toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// Share link = the player's own page (joueurs/<slug>.html, made by tools/player-share-pages.cjs):
// it gives social networks the player's preview picture, then opens this sheet.
function playerLink(p) {
  return 'https://fcusdi.org/joueurs/' + playerId(p);
}

function shareHTML(p) {
  const url = playerLink(p);
  const text = `${p.first} ${p.last} — FC USDI`;
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(text);
  const a = (cls, href, icon, label) =>
    `<a class="pf-sh ${cls}" href="${href}" target="_blank" rel="noopener" aria-label="${label}" title="${label}"><i class="${icon}"></i></a>`;
  return `
    <div class="pf-share">
      <span class="pf-share-label"><i class="fa-solid fa-share-nodes"></i> <span data-i18n="sheet.share">Partager</span></span>
      <div class="pf-share-btns">
        ${a('pf-wa', `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, 'fa-brands fa-whatsapp', 'WhatsApp')}
        ${a('pf-fb', `https://www.facebook.com/sharer/sharer.php?u=${u}`, 'fa-brands fa-facebook-f', 'Facebook')}
        ${a('pf-tg', `https://t.me/share/url?url=${u}&text=${t}`, 'fa-brands fa-telegram', 'Telegram')}
        ${a('pf-x', `https://twitter.com/intent/tweet?url=${u}&text=${t}`, 'fa-brands fa-x-twitter', 'X')}
        <button type="button" class="pf-sh pf-copy" data-copy="${url}"><i class="fa-regular fa-copy"></i><span data-i18n="sheet.copy">Copier le lien</span></button>
      </div>
    </div>`;
}

function sheetHTML(p) {
  const full = `${p.first} ${p.last}`;
  const videoBtn = p.video
    ? `<a class="pf-video" href="${p.video}" target="_blank" rel="noopener"><i class="fa-brands fa-youtube"></i><span data-i18n="sheet.video">Voir la vidéo</span></a>`
    : '';
  return `
  <article class="pf-card" id="${playerId(p)}">
    <div class="pf-top">
      <div class="pf-info">
        <div class="pf-kicker" data-i18n="sheet.portfolio">Fiche joueur</div>
        <div class="pf-tag" data-i18n="${p.pos}"></div>
        <h3 class="pf-name"><a href="profiles.html#${playerId(p)}" title="${full}"><span class="pf-first">${p.first}</span><span class="pf-last">${p.last}</span></a></h3>
        <dl class="pf-rows">
          ${p.club ? `<div class="pf-row"><dt data-i18n="sheet.club">Club actuel</dt><dd>${p.club}</dd></div>` : ''}
          <div class="pf-row"><dt data-i18n="sheet.pos">Poste</dt><dd data-i18n="${p.pos}"></dd></div>
          <div class="pf-row"><dt data-i18n="sheet.foot">Pied fort</dt><dd data-i18n="${p.foot}"></dd></div>
          ${p.traits ? `<div class="pf-row"><dt data-i18n="sheet.traits">Qualités</dt><dd data-i18n="${p.traits}"></dd></div>` : ''}
        </dl>
        ${videoBtn}
        ${shareHTML(p)}
      </div>
      <div class="pf-photo">
        <img src="${p.photo}" alt="${full}" loading="lazy" onerror="this.remove();" />
        <img class="pf-badge" src="img/logo-pitch.png" alt="" aria-hidden="true" />
      </div>
    </div>
    <div class="pf-bottom">
      <div class="pf-figs">
        <div class="pf-h" data-i18n="sheet.keyfig">Chiffres clés</div>
        <div class="pf-fig-grid">
          <div><div class="pf-num" data-i18n="${p.height}"></div><div class="pf-lab" data-i18n="sheet.height">Taille</div></div>
          <div><div class="pf-num">${p.weight}</div><div class="pf-lab" data-i18n="sheet.weight">Poids</div></div>
          <div><div class="pf-num" data-i18n="${p.foot}"></div><div class="pf-lab" data-i18n="sheet.foot">Pied fort</div></div>
        </div>
      </div>
      <div class="pf-pitch-box">
        <div class="pf-h" data-i18n="sheet.pitch">Position sur le terrain</div>
        ${pitchSVG(p.pos)}
        <div class="pf-legend">
          <span><i class="pf-dot"></i><span data-i18n="sheet.main">Poste principal</span> : <b data-i18n="${p.pos}"></b></span>
          <span class="pf-dir"><span data-i18n="sheet.dir">Sens du jeu</span> <i class="fa-solid fa-arrow-right-long"></i></span>
        </div>
      </div>
    </div>
  </article>`;
}

/* Render sheets into a container. limit = number of sheets to show (all if omitted). */
function renderSheets(containerId, limit) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const list = limit ? PLAYER_SHEETS.slice(0, limit) : PLAYER_SHEETS;
  el.innerHTML = list.map(sheetHTML).join('');

  /* Lien direct : si l'adresse contient #prenom-nom, aller à la fiche et la mettre en valeur */
  if (document.getElementById('single-nav')) return;   // la page des fiches gère elle-même l'affichage d'une fiche seule
  const target = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
  if (target && el.contains(target)) {
    target.classList.add('pf-target');
    setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350);
  }
}

/* Bouton « Copier le lien » */
document.addEventListener('click', function (e) {
  const btn = e.target.closest('.pf-copy');
  if (!btn) return;
  const url = btn.dataset.copy;
  const done = function () {
    const span = btn.querySelector('span');
    let lang = 'fr';
    try { lang = localStorage.getItem('usdilang') || document.documentElement.lang || 'fr'; } catch (_) {}
    const msg = lang === 'en' ? 'Link copied!' : 'Lien copié !';
    const original = span.textContent;
    span.removeAttribute('data-i18n');
    span.textContent = msg;
    btn.classList.add('is-done');
    setTimeout(function () {
      span.setAttribute('data-i18n', 'sheet.copy');
      span.textContent = original;
      btn.classList.remove('is-done');
    }, 1800);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(done, function () { fallbackCopy(url); done(); });
  } else {
    fallbackCopy(url); done();
  }
});

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch (_) {}
  document.body.removeChild(ta);
}

/* Recherche + filtre par poste (page des fiches) */
const POS_GROUP = {
  'sheet.pos.gk': 'gk',
  'sheet.pos.cb': 'def', 'sheet.pos.lb': 'def', 'sheet.pos.backs': 'def',
  'sheet.pos.cdm': 'mid', 'sheet.pos.cam': 'mid',
  'sheet.pos.st': 'att', 'sheet.pos.w': 'att'
};

function sheetNorm(s) {
  return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

function initSheetFilter() {
  const grid = document.getElementById('sheets-grid');
  const input = document.getElementById('sheet-search');
  const chips = document.querySelectorAll('.filter-chip[data-group]');
  if (!grid || !input || !chips.length) return;
  const empty = document.getElementById('sheet-empty');
  let group = 'all';
  // nombre de joueurs par rubrique
  chips.forEach(function (c) {
    const g = c.dataset.group;
    const n = g === 'all' ? PLAYER_SHEETS.length : PLAYER_SHEETS.filter(function (pl) { return POS_GROUP[pl.pos] === g; }).length;
    const b = c.querySelector('.chip-n');
    if (b) b.textContent = n;
  });

  function lang() {
    let l = 'fr';
    try { l = localStorage.getItem('usdilang') || document.documentElement.lang || 'fr'; } catch (_) {}
    return (typeof T !== 'undefined' && T[l]) ? l : 'fr';
  }

  function apply() {
    const q = sheetNorm(input.value);
    const cards = grid.children;
    let shown = 0;
    PLAYER_SHEETS.forEach(function (pl, i) {
      const card = cards[i];
      if (!card) return;
      // on cherche dans le nom et dans le poste, dans les deux langues
      const tr = (typeof T !== 'undefined') ? T : { fr: {}, en: {} };
      const gk = 'sheet.f.' + POS_GROUP[pl.pos];
      const hay = sheetNorm([pl.first, pl.last, tr.fr[pl.pos], tr.en[pl.pos], tr.fr[gk], tr.en[gk]].join(' '));
      const okText = !q || q.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
      const okGroup = group === 'all' || POS_GROUP[pl.pos] === group;
      const ok = okText && okGroup;
      card.style.display = ok ? '' : 'none';
      if (ok) shown++;
    });
    if (empty) empty.style.display = shown ? 'none' : '';
  }

  window.applySheetFilter = apply;
  input.addEventListener('input', apply);
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      group = c.dataset.group;
      chips.forEach(function (x) { x.classList.toggle('active', x === c); });
      apply();
    });
  });
  apply();
}

/* Page des fiches : une adresse /profiles.html#prenom-nom n'affiche QUE ce joueur ;
   sans #, on voit tous les joueurs (recherche + filtres). */
function initProfilesPage() {
  const grid = document.getElementById('sheets-grid');
  const nav = document.getElementById('single-nav');
  const tools = document.querySelector('.sheet-tools');
  const sub = document.querySelector('.page-header p');
  const hero = document.querySelector('.page-header h1');
  if (!grid || !nav) return;
  const baseTitle = document.title;
  const heroHTML = hero ? hero.innerHTML : '';
  const prevA = document.getElementById('pf-prev');
  const nextA = document.getElementById('pf-next');

  function route() {
    let slug = '';
    try { slug = decodeURIComponent(location.hash.slice(1)); } catch (_) {}
    const idx = PLAYER_SHEETS.findIndex(function (pl) { return playerId(pl) === slug; });
    const cards = grid.children;
    const empty = document.getElementById('sheet-empty');

    if (idx < 0) {                       // liste complète
      nav.style.display = 'none';
      if (tools) tools.style.display = '';
      if (sub) sub.style.display = '';
      if (hero) hero.innerHTML = heroHTML;
      document.title = baseTitle;
      for (let i = 0; i < cards.length; i++) cards[i].style.display = '';
      if (window.applySheetFilter) window.applySheetFilter();
      return;
    }

    // une seule fiche
    const pl = PLAYER_SHEETS[idx];
    const prev = PLAYER_SHEETS[(idx - 1 + PLAYER_SHEETS.length) % PLAYER_SHEETS.length];
    const next = PLAYER_SHEETS[(idx + 1) % PLAYER_SHEETS.length];
    for (let i = 0; i < cards.length; i++) cards[i].style.display = (i === idx) ? '' : 'none';
    if (empty) empty.style.display = 'none';
    if (tools) tools.style.display = 'none';
    if (sub) sub.style.display = 'none';
    nav.style.display = '';
    prevA.href = '#' + playerId(prev);
    nextA.href = '#' + playerId(next);
    prevA.querySelector('b').textContent = prev.first + ' ' + prev.last;
    nextA.querySelector('b').textContent = next.first + ' ' + next.last;
    document.title = pl.first + ' ' + pl.last + ' — USDI FC';
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', route);
  route();
}
