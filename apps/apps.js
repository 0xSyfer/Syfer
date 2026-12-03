// syfer.fun: the Syfer apps' pages. Reveal on scroll, the Monthly / Lifetime switch, the checkout buttons,
// and the mobile dock. Loaded in <head> (not deferred) so the reveal class is set before the first paint.
(function () {
  var root = document.documentElement;
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (!reduce && 'IntersectionObserver' in window) root.classList.add('rv');

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };

  // Fade sections in as they scroll into view, staggered among siblings.
  function reveal() {
    if (!root.classList.contains('rv')) return;
    var els = document.querySelectorAll('[data-reveal]');
    each(els, function (el) {
      var sibs = Array.prototype.filter.call(el.parentNode.children, function (c) { return c.hasAttribute('data-reveal'); });
      el.style.setProperty('--d', sibs.indexOf(el) * 90 + 'ms');
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    each(els, function (el) { io.observe(el); });
  }

  // Monthly / Lifetime: switches the prices shown and where the Pro buttons go.
  function plans() {
    each(document.querySelectorAll('section[data-plan]'), function (sec) {
      var buttons = sec.querySelectorAll('[data-set-plan]');
      function set(plan) {
        sec.setAttribute('data-plan', plan);
        each(buttons, function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-set-plan') === plan)); });
        each(document.querySelectorAll('a[data-checkout]'), function (a) {
          if (!sec.contains(a)) return;
          var url = a.getAttribute('data-' + plan);
          if (url) a.setAttribute('href', url);
        });
      }
      each(buttons, function (b) {
        b.addEventListener('click', function () { set(b.getAttribute('data-set-plan')); });
      });
      if (/lifetime/.test(location.hash)) set('lifetime');
    });
  }

  // Before checkout opens (no payment service yet), Pro buttons explain instead of failing.
  var toastEl = null, toastTimer = 0;
  function toast(text) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      toastEl.hidden = true;
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = text;
    requestAnimationFrame(function () { toastEl.hidden = false; });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 5200);
  }
  // Also when Syfer Pay sends a visitor back (?soon=1): it does that for an app not on the Chrome Web Store yet.
  function soon() {
    var text = 'Pro opens when the app is on the Chrome Web Store. Follow @0xSyfer on X for launch day.';
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[data-soon]');
      if (a) toast(a.getAttribute('data-soon') || text);
    });
    if (/[?&]soon=1(&|$)/.test(location.search)) setTimeout(function () { toast(text); }, 400);
  }

  // Phones: a small bar with the price once the hero is out of sight (and the pricing isn't on screen).
  function dock() {
    var d = document.getElementById('dock');
    var hero = document.querySelector('.ah');
    var pricing = document.getElementById('pricing');
    if (!d || !hero || !('IntersectionObserver' in window)) return;
    var seen = { hero: true, pricing: false };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { seen[e.target === hero ? 'hero' : 'pricing'] = e.isIntersecting; });
      d.classList.toggle('show', !seen.hero && !seen.pricing);
    });
    io.observe(hero);
    if (pricing) io.observe(pricing);
  }

  ready(function () {
    reveal();
    plans();
    soon();
    dock();
  });
})();
