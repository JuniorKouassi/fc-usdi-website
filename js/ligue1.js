/* Ligue 1 Côte d'Ivoire — classement, résultats, prochains matchs.
   Data: our Cloudflare Worker at /api/ligue1 (source TheSportsDB, refreshed a few times a day). */
(function () {
  const API = /(^|\.)fcusdi\.org$/.test(location.hostname) ? '/api/ligue1' : 'https://fcusdi.org/api/ligue1';
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let data = null;
  let view = 'table';

  function lang() {
    let l = 'fr';
    try { l = localStorage.getItem('usdilang') || document.documentElement.lang || 'fr'; } catch (_) {}
    return l === 'en' ? 'en' : 'fr';
  }
  const tr = k => (typeof T !== 'undefined' && T[lang()] && T[lang()][k]) || k;
  const locale = () => (lang() === 'en' ? 'en-GB' : 'fr-FR');

  function fmtDay(ts) {
    if (!ts) return '';
    const d = new Date(ts + 'Z');   // source times are UTC = Abidjan time
    return d.toLocaleDateString(locale(), { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Africa/Abidjan' });
  }
  function fmtTime(ts) {
    if (!ts) return '–';
    return new Date(ts + 'Z').toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Abidjan' });
  }
  function fmtAgo(iso) {
    const min = Math.max(1, Math.round((Date.now() - Date.parse(iso)) / 60000));
    const rtf = new Intl.RelativeTimeFormat(locale(), { numeric: 'auto' });
    if (min < 60) return rtf.format(-min, 'minute');
    if (min < 48 * 60) return rtf.format(-Math.round(min / 60), 'hour');
    return rtf.format(-Math.round(min / 1440), 'day');
  }
  const badge = url => url
    ? `<img class="l1-badge" src="${esc(url)}/tiny" alt="" loading="lazy" onerror="this.style.visibility='hidden'">`
    : '<span class="l1-badge"></span>';

  function renderTable() {
    const n = data.table.length;
    $('l1-rows').innerHTML = data.table.map(t => {
      const zone = t.rank <= 2 ? 'z1' : t.rank === 3 ? 'z2' : '';
      const form = [...(t.form || '')].map(c => `<i class="f-${c}">${esc(tr('l1.f.' + c))}</i>`).join('');
      return `<tr class="${zone}">
        <td class="pos">${t.rank}</td>
        <td class="l club"><div class="l1-clubc">${badge(t.badge)}<span>${esc(t.name)}</span></div></td>
        <td>${t.p}</td><td class="hs">${t.w}</td><td class="hs">${t.d}</td><td class="hs">${t.l}</td>
        <td class="hs">${t.gf}:${t.ga}</td><td>${t.gd > 0 ? '+' : ''}${t.gd}</td>
        <td class="pts">${t.pts}</td><td class="hs"><span class="l1-form">${form}</span></td></tr>`;
    }).join('');
    $('l1-count').textContent = n + ' ' + tr('l1.clubs');
  }

  function matchRows(list, upcoming) {
    if (!list.length) return `<p class="l1-empty">${esc(tr('l1.next.none'))}</p>`;
    return list.map(m => `
      <div class="l1-match">
        <span class="h">${esc(m.home)}${badge(m.homeBadge)}</span>
        <span class="sc${upcoming ? ' t' : ''}">${upcoming ? esc(fmtTime(m.ts)) : `${m.hs} – ${m.as}`}</span>
        <span class="a">${badge(m.awayBadge)}${esc(m.away)}</span>
        <span class="d">${esc(fmtDay(m.ts))}${m.venue ? ' · ' + esc(m.venue) : ''}</span>
      </div>`).join('');
  }

  function renderSide() {
    const next = view === 'next';
    $('l1-side-title').textContent = tr(next ? 'l1.next.title' : 'l1.results.title');
    const md = next ? data.nextMatchday : data.matchday;
    $('l1-side-sub').textContent = md ? tr('l1.matchday') + ' ' + md : '';
    $('l1-matches').innerHTML = matchRows(next ? data.upcoming : data.results, next);
  }

  function render() {
    if (!data) return;
    $('l1-season').textContent = data.season.replace('-', ' / ');
    $('l1-md').textContent = data.matchday || '–';
    $('l1-ago').textContent = fmtAgo(data.updatedAt);
    renderTable();
    renderSide();
    const tableView = view === 'table';
    $('l1-table-box').hidden = !tableView;
    $('l1-grid').classList.toggle('one', !tableView);
    document.querySelectorAll('.l1-tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.v === view)));
    $('l1-state').hidden = true;
    $('l1-grid').hidden = false;
  }

  // 'table' = table + latest results beside it; 'results' / 'next' = match list only
  function show(v) { view = v; render(); }

  document.querySelectorAll('.l1-tab').forEach(b => b.addEventListener('click', () => show(b.dataset.v)));

  function load() {
    $('l1-state').hidden = false;
    $('l1-state').textContent = tr('l1.loading');
    fetch(API, { headers: { Accept: 'application/json' } })
      .then(r => r.ok ? r.json() : Promise.reject(r.status))
      .then(j => { if (!j || !j.table) throw new Error('bad data'); data = j; show('table'); })
      .catch(() => { $('l1-state').hidden = false; $('l1-state').textContent = tr('l1.error'); });
  }

  // redraw dates and labels when the visitor switches FR / EN
  window.addEventListener('load', function () {
    if (typeof window.setLang === 'function') {
      const orig = window.setLang;
      window.setLang = function (l) { orig(l); if (data) { show(view); } };
    }
    load();
  });
})();
