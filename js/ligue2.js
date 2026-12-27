/* Ligue 2 Côte d'Ivoire — same look as the Ligue 1 page, one tab per group.
   Data: data/ligue2.js. Direct links: #poule-a, #poule-b. */
(function () {
  const D = window.USDI_LIGUE2;
  const $ = id => document.getElementById(id);
  if (!D || !$('l2-rows')) return;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const lang = () => { try { return localStorage.getItem('usdilang') || 'en'; } catch (_) { return 'en'; } };
  const tr = k => (typeof T !== 'undefined' && T[lang()] && T[lang()][k]) || k;
  const fromHash = () => D.groups.find(g => '#poule-' + g.id.toLowerCase() === location.hash);
  let group = fromHash() || D.groups.find(g => g.rows.length) || D.groups[0];

  function move(n) {
    if (!n) return '<span class="l2-mv">–</span>';
    return `<span class="l2-mv ${n > 0 ? 'up' : 'down'}">${n > 0 ? '▲' : '▼'} ${Math.abs(n)}</span>`;
  }

  function render() {
    const has = group.rows.length > 0;
    $('l2-season').textContent = D.season;
    $('l2-md').textContent = group.matchday || '–';
    $('l2-updated').textContent = D.updated.split('-').reverse().join('/');
    $('l2-name').textContent = tr('st.group') + ' ' + group.id;
    $('l2-count').textContent = has ? group.rows.length + ' ' + tr('l1.clubs') + (group.provisional ? ' · ' + tr('l2.prov') : '') : '';
    $('l2-rows').innerHTML = group.rows.map((r, i) => {
      const gd = r[3] - r[4];
      const zone = i < D.promoted ? 'st-up' : i >= group.rows.length - D.relegated ? 'st-down' : '';
      return `<tr class="${zone}">
        <td><span class="st-pos">${i + 1}</span></td>
        <td class="hs">${move(r[6])}</td>
        <td class="l club"><div class="l1-clubc"><img class="l1-badge l2-badge" src="img/clubs/${esc(r[1])}.png" alt="" loading="lazy"><span>${esc(r[0])}</span></div></td>
        <td>${r[2]}</td><td class="hs">${r[3]}</td><td class="hs">${r[4]}</td>
        <td>${gd > 0 ? '+' : ''}${gd}</td><td class="pts">${r[5]}</td></tr>`;
    }).join('');
    $('l2-table').hidden = !has;
    $('l2-empty').hidden = has;
    $('l2-legend').hidden = !has;
    document.querySelectorAll('.l1-tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.g === group.id)));
  }

  document.querySelectorAll('.l1-tab').forEach(b => b.addEventListener('click', () => {
    group = D.groups.find(g => g.id === b.dataset.g) || group;
    history.replaceState(null, '', '#poule-' + group.id.toLowerCase());
    render();
  }));
  window.addEventListener('hashchange', () => { group = fromHash() || group; render(); });

  // redraw labels when the visitor switches FR / EN
  window.addEventListener('load', () => {
    if (typeof window.setLang === 'function') {
      const orig = window.setLang;
      window.setLang = l => { orig(l); render(); };
    }
    render();
  });
})();
