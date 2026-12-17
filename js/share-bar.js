/* Share bar at the bottom of a page: WhatsApp, Facebook, Telegram, X, Copy link.
   Put <div class="pf-share page-share" data-share></div> in the page.
   The link shared is the page's own address (its og:url), so each page shows its own preview. */
(function () {
  var box = document.querySelector('[data-share]');
  if (!box) return;
  var meta = document.querySelector('meta[property="og:url"]');
  var url = meta ? meta.content : location.href.split('#')[0];
  var titleMeta = document.querySelector('meta[property="og:title"]');
  var text = titleMeta ? titleMeta.content : document.title;
  var u = encodeURIComponent(url), t = encodeURIComponent(text);
  function a(cls, href, icon, label) {
    return '<a class="pf-sh ' + cls + '" href="' + href + '" target="_blank" rel="noopener" aria-label="' + label + '" title="' + label + '"><i class="' + icon + '"></i></a>';
  }
  box.innerHTML =
    '<span class="pf-share-label"><i class="fa-solid fa-share-nodes"></i> <span data-i18n="share.page">Partager cette page</span></span>' +
    '<div class="pf-share-btns">' +
      a('pf-wa', 'https://wa.me/?text=' + encodeURIComponent(text + ' ' + url), 'fa-brands fa-whatsapp', 'WhatsApp') +
      a('pf-fb', 'https://www.facebook.com/sharer/sharer.php?u=' + u, 'fa-brands fa-facebook-f', 'Facebook') +
      a('pf-tg', 'https://t.me/share/url?url=' + u + '&text=' + t, 'fa-brands fa-telegram', 'Telegram') +
      a('pf-x', 'https://twitter.com/intent/tweet?url=' + u + '&text=' + t, 'fa-brands fa-x-twitter', 'X') +
      '<button type="button" class="pf-sh pf-copy ps-copy"><i class="fa-regular fa-copy"></i><span data-i18n="sheet.copy">Copier le lien</span></button>' +
    '</div>';

  box.querySelector('.ps-copy').addEventListener('click', function () {
    var btn = this, span = btn.querySelector('span');
    function done() {
      var lang = 'fr';
      try { lang = localStorage.getItem('usdilang') || document.documentElement.lang || 'fr'; } catch (_) {}
      span.removeAttribute('data-i18n');
      var before = span.textContent;
      span.textContent = lang === 'en' ? 'Link copied!' : 'Lien copié !';
      btn.classList.add('is-done');
      setTimeout(function () { span.textContent = before; span.setAttribute('data-i18n', 'sheet.copy'); btn.classList.remove('is-done'); }, 2000);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done, function () { window.prompt('', url); });
    } else {
      window.prompt('', url);
    }
  });
})();
