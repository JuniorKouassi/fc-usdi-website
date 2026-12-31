/* Group standings drawn from a hand-kept data file (data/ligue3.js, later data/ligue2.js).
   Same look as the Ligue 1 table. Each group has its own link: #poule-a, #poule-b ... */
(function () {
  var D = window.USDI_STANDINGS;
  var root = document.getElementById('st-root');
  if (!D || !root) return;

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function lang() { try { return localStorage.getItem('usdilang') || 'en'; } catch (_) { return 'en'; } }
  function tr(k, fb) { try { return (T[lang()] && T[lang()][k]) || fb; } catch (_) { return fb; } }
  function span(k, fb) { return '<span data-i18n="' + k + '">' + esc(tr(k, fb)) + '</span>'; }

  // meta chips
  var played = 0;
  D.groups.forEach(function (g) { g.rows.forEach(function (r) { if (r[1] > played) played = r[1]; }); });
  var p = D.updated.split('-');
  var setChip = function (id, v) { var el = document.getElementById(id); if (el) el.textContent = v; };
  setChip('st-season', D.season);
  setChip('st-md', String(played));
  setChip('st-updated', p[2] + '/' + p[1] + '/' + p[0]);

  var html = '';
  D.groups.forEach(function (g) {
    var n = g.rows.length;
    var rows = g.rows.map(function (r, i) {
      var known = r[5] != null;   // goals unknown: the difference is given in r[8]
      var diff = known ? r[5] - r[6] : r[8];
      var zone = i < D.promoted ? ' st-up' : (i >= n - D.relegated ? ' st-down' : '');
      return '<tr class="' + zone.trim() + '">' +
        '<td><span class="st-pos">' + (i + 1) + '</span></td>' +
        '<td class="l st-club">' + esc(r[0]) + '</td>' +
        '<td>' + r[1] + '</td>' +
        '<td class="hs">' + r[2] + '</td><td class="hs">' + r[3] + '</td><td class="hs">' + r[4] + '</td>' +
        '<td class="hs">' + (known ? r[5] + ':' + r[6] : '–') + '</td>' +
        '<td>' + (diff > 0 ? '+' : '') + diff + '</td>' +
        '<td class="st-pts">' + r[7] + '</td>' +
      '</tr>';
    }).join('');
    html +=
      '<div class="l1-box st-box" id="poule-' + g.id.toLowerCase() + '">' +
        '<div class="l1-boxh"><h2>' + span('st.group', 'Poule') + ' ' + esc(g.id) + '</h2><small>' + n + ' ' + span('l1.clubs', 'clubs') + '</small></div>' +
        '<div class="l1-scroll"><table class="l1-table st-table">' +
          '<thead><tr><th>#</th><th class="l">' + span('l1.c.club', 'Club') + '</th><th>' + span('l1.c.p', 'J') + '</th>' +
          '<th class="hs">' + span('l1.c.w', 'G') + '</th><th class="hs">' + span('l1.c.d', 'N') + '</th><th class="hs">' + span('l1.c.l', 'P') + '</th>' +
          '<th class="hs">' + span('l1.c.goals', 'Buts') + '</th><th>' + span('l1.c.gd', 'Diff') + '</th><th>' + span('l1.c.pts', 'Pts') + '</th></tr></thead>' +
          '<tbody>' + rows + '</tbody></table></div>' +
      '</div>';
  });
  root.innerHTML = html;

  // open on the group in the link
  var h = (location.hash || '').slice(1);
  if (h) { var t = document.getElementById(h); if (t) setTimeout(function () { t.scrollIntoView({ block: 'start' }); }, 50); }
})();
