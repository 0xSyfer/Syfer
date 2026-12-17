const ICONS = {
  tg: '<path d="M21 4 2.6 11.1c-.9.35-.86 1.66.06 1.95l4.6 1.45 1.76 5.2c.25.72 1.16.9 1.66.34l2.55-2.86 4.6 3.38c.6.44 1.45.11 1.6-.62L22.98 5.3C23.17 4.4 22.3 3.6 21 4Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="m7.3 14.5 9.4-6.3-7 7.3" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>',
  x: '<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z" fill="currentColor"/>',
  ig: '<rect x="3" y="3" width="18" height="18" rx="5.2" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.3" cy="6.7" r="1.15" fill="currentColor"/>',
  tt: '<path d="M13.5 3.5v11.2a3.4 3.4 0 1 1-3.4-3.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M13.5 3.5c.4 2.7 2.3 4.6 5 4.9" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
  th: '<circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M15.6 8.4v4.5a2.7 2.7 0 0 0 5.4 0v-.9a9 9 0 1 0-3.53 7.15" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
  gh: '<path d="M12 2.4c-5.3 0-9.6 4.3-9.6 9.6 0 4.25 2.75 7.85 6.57 9.12.48.09.65-.21.65-.46 0-.23-.01-.98-.01-1.78-2.67.49-3.37-.65-3.59-1.25-.12-.31-.65-1.25-1.11-1.5-.38-.2-.92-.7-.01-.71.85-.01 1.46.78 1.66 1.11.97 1.63 2.53 1.17 3.15.89.1-.7.38-1.17.69-1.44-2.37-.27-4.85-1.19-4.85-5.27 0-1.16.41-2.12 1.1-2.87-.11-.27-.48-1.37.1-2.85 0 0 .9-.29 2.95 1.1a9.9 9.9 0 0 1 5.36 0c2.05-1.39 2.95-1.1 2.95-1.1.59 1.48.22 2.58.11 2.85.69.75 1.1 1.7 1.1 2.87 0 4.1-2.49 5-4.86 5.27.39.33.72.97.72 1.96 0 1.42-.01 2.56-.01 2.91 0 .25.17.56.66.46A9.62 9.62 0 0 0 21.6 12c0-5.3-4.3-9.6-9.6-9.6Z" fill="currentColor"/>',
  pump: '<g transform="rotate(-45 12 12)"><rect x="4.2" y="7.2" width="15.6" height="9.6" rx="4.8" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 7.2H9a4.8 4.8 0 0 0 0 9.6h3Z" fill="currentColor"/></g>',
  ax: '<path d="M12 3.2 21 20.2H3L12 3.2Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M12 10 16.2 17.2H7.8L12 10Z" fill="currentColor"/>',
  term: '<rect x="2.5" y="4" width="19" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M6.3 9.3 9.6 12l-3.3 2.7M12.4 14.7h5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>'
};

const SOCIALS = [
  { key: 'x',  name: 'Twitter',  sub: '@0xSyfer',       url: 'https://x.com/0xSyfer' },
  { key: 'tg', name: 'Telegram', sub: '@Syferski',      url: 'https://t.me/syferski' },
  { key: 'pump', name: 'Pump.fun', sub: '@Syfr',        url: 'https://pump.fun/profile/Syfr' },
  // { key: 'ig', name: 'Instagram', sub: '@0xSyfer',      url: 'https://www.instagram.com/0xsyfer/' },
  // { key: 'tt', name: 'TikTok',   sub: '@0xSyfer',       url: 'https://www.tiktok.com/@0xsyfer' },
  // { key: 'th', name: 'Threads',  sub: '@0xSyfer',       url: 'https://www.threads.com/@0xsyfer', mHide: true },
  { key: 'gh', name: 'GitHub',   sub: '0xSyfer', url: 'https://github.com/0xSyfer', barOnly: true }
];
// mHide: icon hidden in the header on phones (still listed in the Socials section).
// barOnly: icon in the header only, not in the Socials section.

const TRADING = [
  { key: 'pump', name: 'Pump.fun', sub: 'Ape the next runner', url: 'https://pump.fun/profile/Syfr' },
  { key: 'ax',   name: 'Axiom',    sub: 'Snipe faster · code SYFR', url: 'https://axiom.trade' },
  // { key: 'term', name: 'Terminal', sub: 'Execution',    url: '#' }  (hidden until it has a real link)
];

const REFERRAL_CODE = 'SYFR';

function createCard(item) {
  const el = document.createElement('a');
  el.className = 'card';
  el.href = item.url;
  if (item.url !== '#') {
    el.target = '_blank';
    el.rel = 'noopener noreferrer';
  }
  el.innerHTML =
    '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[item.key] + '</svg>' +
    '<span class="t"><span class="n">' + item.name + '</span><span class="s">' + item.sub + '</span></span>' +
    '<span class="arr" aria-hidden="true">↗</span>';
  return el;
}

function renderCards(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const frag = document.createDocumentFragment();
  items.forEach(function (item) { frag.appendChild(createCard(item)); });
  container.appendChild(frag);
}

function renderBarSocials(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const frag = document.createDocumentFragment();
  items.forEach(function (item) {
    const el = document.createElement('a');
    el.href = item.url;
    el.target = '_blank';
    el.rel = 'noopener noreferrer';
    el.title = item.name;
    el.setAttribute('aria-label', item.name);
    if (item.mHide) el.className = 'm-hide';
    el.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[item.key] + '</svg>';
    frag.appendChild(el);
  });
  container.appendChild(frag);
}

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
  }
  return legacyCopy(text);
}

function legacyCopy(text) {
  return new Promise(function (resolve, reject) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.className = 'copy-helper';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(area);
    ok ? resolve() : reject();
  });
}

function flash(el, message) {
  const original = el.innerHTML;
  el.classList.add('done');
  el.innerHTML = message;
  setTimeout(function () {
    el.innerHTML = original;
    el.classList.remove('done');
  }, 1300);
}

// Home, phones: the "Syfer is live" bar slides in once the hero Pump.fun button scrolls away.
function liveDock() {
  const bar = document.getElementById('hdock');
  const cta = document.querySelector('.hero .btn.pump');
  if (!bar || !cta || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      bar.classList.toggle('show', !e.isIntersecting && e.boundingClientRect.top < 0);
    });
  }, { rootMargin: '-64px 0px 0px 0px' }).observe(cta);
}

// Phones: t.me links open the Telegram app straight away (skips the "Open in Telegram" web page).
// If the app does not open, the normal t.me page loads instead.
function telegramDirect() {
  const ua = navigator.userAgent;
  const phone = /Android|iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  if (!phone) return;
  document.addEventListener('click', function (e) {
    const a = e.target.closest && e.target.closest('a[href^="https://t.me/"]');
    if (!a) return;
    const m = a.href.match(/^https:\/\/t\.me\/([A-Za-z0-9_]{4,})\/?$/);
    if (!m) return;
    e.preventDefault();
    const web = a.href;
    let left = false;
    const onHide = function () { if (document.hidden) left = true; };
    document.addEventListener('visibilitychange', onHide);
    window.location.href = 'tg://resolve?domain=' + m[1];
    setTimeout(function () {
      document.removeEventListener('visibilitychange', onHide);
      if (!left && !document.hidden) window.location.href = web;
    }, 1400);
  });
}

// Home: while the visitor is on another tab, the title says "Syfer is live" and the tab icon
// blinks between the face and the face with a green live dot.
function tabTitle() {
  if (!document.getElementById('hdock')) return;
  const base = document.title;
  const icon = document.querySelector('link[rel="icon"]');
  const face = icon ? icon.getAttribute('href') : null;
  const live = new Image();
  live.src = 'face-live.png';
  let blink = null, on = false;
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      document.title = 'Syfer is live';
      if (icon && !blink) {
        blink = setInterval(function () {
          on = !on;
          icon.setAttribute('href', on ? 'face-live.png' : face);
        }, 1000);
      }
    } else {
      document.title = base;
      clearInterval(blink);
      blink = null;
      on = false;
      if (icon) icon.setAttribute('href', face);
    }
  });
}

// Home: a "Leaving?" bubble offers the Telegram once per visit.
// Desktop: when the mouse leaves through the top of the page.
// Phones: when the visitor, after scrolling down, flicks back up fast.
// Closes on ×, on Esc, or by itself after 9 s.
function exitNudge() {
  const box = document.getElementById('exit');
  if (!box) return;
  let shown = false;
  try { shown = sessionStorage.getItem('exitShown') === '1'; } catch (e) {}
  if (shown) return;
  const mouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  let armed = false, done = false, timer = null;
  setTimeout(function () { armed = true; }, 4000);
  const hide = function () {
    box.classList.remove('show');
    clearTimeout(timer);
    setTimeout(function () { box.hidden = true; }, 300);
  };
  const show = function () {
    if (done || !armed) return;
    done = true;
    document.removeEventListener('mouseout', onOut);
    window.removeEventListener('scroll', onScroll);
    try { sessionStorage.setItem('exitShown', '1'); } catch (err) {}
    box.hidden = false;
    requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add('show'); }); });
    timer = setTimeout(hide, 9000);
  };
  const onOut = function (e) {
    if (!e.relatedTarget && e.clientY <= 8) show();
  };
  // Phones: 220 px or more back up within 300 ms, once the visitor has been 400 px down.
  let deepest = 0, marks = [];
  const onScroll = function () {
    const y = window.scrollY, t = Date.now();
    deepest = Math.max(deepest, y);
    marks.push({ y: y, t: t });
    while (marks.length && t - marks[0].t > 300) marks.shift();
    const top = marks.reduce(function (m, k) { return Math.max(m, k.y); }, y);
    if (deepest > 400 && top - y > 220) show();
  };
  if (mouse) document.addEventListener('mouseout', onOut);
  else window.addEventListener('scroll', onScroll, { passive: true });
  box.querySelector('.exit-x').addEventListener('click', hide);
  box.querySelector('.exit-t').addEventListener('click', hide);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) hide(); });
  box.addEventListener('mouseenter', function () { clearTimeout(timer); });
  box.addEventListener('mouseleave', function () { if (!box.hidden) timer = setTimeout(hide, 4000); });
}

// Home: every 1.6–3.2 s one multiple on screen lights up bright green and counts up from 0x
// to its real value (no motion for reduced-motion users).
function tapeTicks() {
  const chips = Array.prototype.slice.call(document.querySelectorAll('.tape .chip'));
  if (!chips.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const count = function (c) {
    const em = c.querySelector('em');
    if (!em || c.classList.contains('tick')) return;
    const final = em.textContent;
    const target = parseFloat(final);
    if (!(target > 0)) return;
    const dec = (final.split('.')[1] || '').replace(/[^0-9]/g, '').length;
    em.style.minWidth = em.getBoundingClientRect().width + 'px';
    c.classList.add('tick');
    const start = performance.now(), ms = 900;
    const step = function (now) {
      const p = Math.min(1, (now - start) / ms);
      const eased = 1 - Math.pow(1 - p, 3);
      em.textContent = (target * eased).toFixed(dec) + 'x';
      if (p < 1) return requestAnimationFrame(step);
      em.textContent = final;
      setTimeout(function () { c.classList.remove('tick'); em.style.minWidth = ''; }, 450);
    };
    requestAnimationFrame(step);
  };
  const next = function () { setTimeout(tick, 1600 + Math.random() * 1600); };
  const tick = function () {
    if (!document.hidden) {
      const w = window.innerWidth;
      const seen = chips.filter(function (c) {
        const r = c.getBoundingClientRect();
        return r.left > 0 && r.right < w && r.bottom > 0 && r.top < window.innerHeight;
      });
      const c = seen[Math.floor(Math.random() * seen.length)];
      if (c) count(c);
    }
    next();
  };
  next();
}

// Home: the headline's second line spins like a slot reel every few seconds, then lands on the next phrase.
// Screen readers and reduced-motion users keep the first phrase.
function headlineReel() {
  const reel = document.querySelector('.reel');
  if (!reel || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const words = (reel.dataset.words || '').split('|').filter(Boolean);
  const w = reel.querySelector('.w');
  if (words.length < 2 || !w) return;
  reel.setAttribute('aria-label', words[0]);
  w.setAttribute('aria-hidden', 'true');
  let i = 0;
  const spin = function () {
    if (document.hidden) return setTimeout(spin, 3200);
    i = (i + 1) % words.length;
    let n = 0;
    const frame = function () {
      w.classList.remove('spin', 'land');
      void w.offsetWidth;
      if (n < 6) {
        w.textContent = words[(i + n) % words.length];
        w.classList.add('spin');
        n++;
        setTimeout(frame, 70);
      } else {
        w.textContent = words[i];
        w.classList.add('land');
        setTimeout(spin, 3200);
      }
    };
    frame();
  };
  setTimeout(spin, 2600);
}

// Home: clicking the Pump.fun buttons or the code pill bursts real multiples out of it, green like the tape.
function multiplierBurst() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const values = ['281x', '96x', '15x', '13x', '11x', '9.4x', '7.8x'];
  document.addEventListener('click', function (e) {
    const btn = e.target.closest && e.target.closest('.btn.pump, .pcode');
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    values.forEach(function (v, k) {
      const el = document.createElement('span');
      el.className = 'pop';
      el.textContent = v;
      const a = (-90 + (k - (values.length - 1) / 2) * 24 + (Math.random() * 12 - 6)) * Math.PI / 180;
      const d = 70 + Math.random() * 60;
      el.style.left = cx + 'px';
      el.style.top = cy + 'px';
      el.style.setProperty('--dx', Math.cos(a) * d * 1.5 + 'px');
      el.style.setProperty('--dy', Math.sin(a) * d + 'px');
      el.style.setProperty('--rot', (Math.random() * 24 - 12) + 'deg');
      el.style.setProperty('--fs', (k === 0 ? 26 : 15 + Math.random() * 6) + 'px');
      el.style.animationDelay = (k * 25) + 'ms';
      document.body.appendChild(el);
      setTimeout(function () { el.remove(); }, 1500);
    });
  });
}

function init() {
  liveDock();
  headlineReel();
  multiplierBurst();
  tapeTicks();
  exitNudge();
  telegramDirect();
  tabTitle();
  renderBarSocials('bar-socials', SOCIALS);
  renderCards('socials', SOCIALS.filter(function (s) { return !s.barOnly; }));
  renderCards('trading', TRADING);

  // Referral code buttons (Trading header, hero pill): click copies the code.
  document.querySelectorAll('button[data-code]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.classList.contains('done')) return;
      copyText(btn.dataset.code || REFERRAL_CODE).then(
        function () { flash(btn, btn.dataset.done || 'copied ✓'); },
        function () {}
      );
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
