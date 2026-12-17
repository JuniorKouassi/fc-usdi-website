/* Ligue 2 Côte d'Ivoire: one live SofaScore standings widget per category (Poule A, Poule B, Phase finale).
   To switch a category on, paste the src of its SofaScore iframe in `widget` below
   (on sofascore.com: Ligue 2 page > standings > embed / widget code), and its height if given.
   Each category has its own link: /ligue2#poule-a, /ligue2#poule-b, /ligue2#phase-finale. */
var L2 = {
  sofascore: 'https://www.sofascore.com/tournament/football/ivory-coast/ivory-coast-ligue-2/25625',
  cats: {
    'poule-a':      { label: 'l2.cat.a', widget: '', height: 1000 },
    'poule-b':      { label: 'l2.cat.b', widget: '', height: 1000 },
    'phase-finale': { label: 'l2.cat.f', widget: '', height: 700 }
  }
};

(function () {
  var chips = document.getElementById('l2-cats');
  var box = document.getElementById('l2-box');
  if (!chips || !box) return;

  function lang() { try { return localStorage.getItem('usdilang') || 'en'; } catch (_) { return 'en'; } }
  function tr(key, fallback) {
    try { var d = (window.T || T)[lang()]; return (d && d[key]) || fallback; } catch (_) { return fallback; }
  }

  function current() {
    var h = (location.hash || '').slice(1);
    return L2.cats[h] ? h : 'poule-a';
  }

  function render() {
    var id = current(), c = L2.cats[id];
    [].forEach.call(chips.querySelectorAll('[data-cat]'), function (b) {
      b.setAttribute('aria-selected', b.dataset.cat === id ? 'true' : 'false');
    });
    if (c.widget) {
      box.innerHTML = '<iframe src="' + c.widget + '" height="' + c.height + '" loading="lazy" scrolling="no" title="SofaScore"></iframe>';
    } else {
      var final = id === 'phase-finale';
      box.innerHTML =
        '<div class="l2-empty">' +
          '<h2 data-i18n="' + c.label + '">' + tr(c.label, id) + '</h2>' +
          '<p data-i18n="' + (final ? 'l2.final.wait' : 'l2.soon') + '">' + (final
            ? tr('l2.final.wait', 'Le tableau de la phase finale apparaîtra ici quand les poules seront terminées.')
            : tr('l2.soon', 'Le classement en direct arrive ici très bientôt. En attendant, il est disponible sur SofaScore.')) + '</p>' +
          '<a class="l2-btn" href="' + L2.sofascore + '" target="_blank" rel="noopener"><i class="fa-solid fa-table-list"></i><span data-i18n="l2.open">' +
            tr('l2.open', 'Voir le classement sur SofaScore') + '</span></a>' +
        '</div>';
    }
  }

  chips.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cat]');
    if (!b) return;
    history.replaceState(null, '', '#' + b.dataset.cat);
    render();
  });
  window.addEventListener('hashchange', render);
  render();
})();
