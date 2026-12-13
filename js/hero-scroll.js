/* Scroll-driven hero: progress through the tall .hs section (0..1) drives
   the camera move over the stadium photos and the three text phases. */
(function () {
  var hero = document.getElementById('hero');
  if (!hero) return;
  var q = function (s) { return hero.querySelector(s); };
  var dep = q('.hs-dep'), fin = q('.hs-fin'), crest = q('.hs-crest');
  var p1 = q('.hs-p1'), p2 = q('.hs-p2'), p3 = q('.hs-p3');
  var bar = q('.hero-score-bar'), hint = q('.hs-hint'), prog = q('.hs-bar i');

  var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var seg = function (t, a, b) { return clamp((t - a) / (b - a)); };
  var ease = function (x) { return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };

  function draw(t) {
    var a = ease(seg(t, 0, .55));
    dep.style.transform = 'scale(' + (1 + a * .7) + ') translateY(' + (-a * 2) + '%)';
    var x = seg(t, .34, .56);
    dep.style.opacity = 1 - x;
    fin.style.opacity = x;
    fin.style.transform = 'scale(' + (1.25 - ease(seg(t, .34, .78)) * .25) + ')';
    var c = ease(seg(t, .62, .86));
    crest.style.opacity = c;
    crest.style.transform = 'translateY(' + (1 - c) * 14 + '%) rotateY(' + (1 - c) * 120 + 'deg) scale(' + (.7 + c * .3) + ')';

    var o1 = 1 - seg(t, 0, .12);
    var o2 = seg(t, .18, .26) * (1 - seg(t, .4, .48));
    var o3 = seg(t, .86, .95);
    p1.style.opacity = o1;
    p1.style.transform = 'translateY(' + (-t * 200) + 'px)';
    p1.style.visibility = o1 > 0 ? 'visible' : 'hidden';
    p2.style.opacity = o2;
    p2.style.transform = 'translateX(' + (1 - o2) * 40 + 'px)';
    p2.style.visibility = o2 > 0 ? 'visible' : 'hidden';
    p3.style.opacity = o3;
    p3.style.transform = 'translateY(' + (1 - o3) * 30 + 'px)';
    p3.style.pointerEvents = o3 > .5 ? 'auto' : 'none';
    p3.style.visibility = o3 > 0 ? 'visible' : 'hidden';
    bar.style.opacity = o3;
    bar.style.transform = 'translateY(' + (1 - o3) * 100 + '%)';
    hint.style.opacity = 1 - seg(t, 0, .05);
    prog.style.height = (t * 100) + '%';
  }

  var target = 0, cur = -1, raf = 0;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function read() {
    var r = hero.getBoundingClientRect();
    var stage = hero.firstElementChild.offsetHeight;
    target = clamp(-r.top / Math.max(1, r.height - stage));
  }
  function tick() {
    cur = (still || cur < 0) ? target : cur + (target - cur) * .12;
    if (Math.abs(target - cur) < 1e-4) cur = target;
    draw(cur);
    raf = cur !== target ? requestAnimationFrame(tick) : 0;
  }
  function onScroll() { read(); if (!raf) raf = requestAnimationFrame(tick); }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
  window.__heroSetT = function (t) { target = cur = t; draw(t); };
})();
