#!/usr/bin/env node
// Builds the Syfer apps' pages. Static HTML, no runtime dependency, no inline script or style (the site's CSP).
//
//   /aurora/ /flock/ /snip/ /sniff/ /pyre/   one sales page per app
//   /apps/                                    every app + the all-apps bundle (catalog suite.name)
//   /apps/welcome/                            where Stripe sends buyers back: shows the key and hands it to the apps
//   /apps/privacy/  /apps/terms/
//   /apps/frames/                             Chrome Web Store screenshots, promo tiles and link previews, as pages
//                                             (syfer-pay/scripts/render-store.mjs turns them into PNGs)
//
// Words: tools/apps-content.mjs · mockups: tools/apps-mocks.mjs · prices and links: apps/catalog.js
// (written by syfer-pay's `npm run configure`, which also runs this script).
//
//   node tools/build-apps.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { ORDER, ICONS, APPS, HUB, FEATURE_TITLES } from './apps-content.mjs';
import { MOCKS } from './apps-mocks.mjs';

const SITE = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const ROOT = path.dirname(SITE);
const ORIGIN = 'https://syfer.fun';
const read = (rel) => fs.readFileSync(path.join(SITE, rel), 'utf8');
const written = [];
function write(rel, text) {
  const file = path.join(SITE, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
  written.push(rel);
}
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const plain = (s) => String(s).replace(/<[^>]+>/g, '');

// ---------- catalog (prices, plans, links)
const box = { window: {} };
vm.runInNewContext(read('apps/catalog.js'), box);
const C = box.window.SYFER;
if (!C?.apps) throw new Error('apps/catalog.js is missing: run `npm run configure` in syfer-pay');
const money = (n) => `$${Number(n) % 1 ? Number(n).toFixed(2) : n}`;
const sum = (k) => ORDER.reduce((t, id) => t + C.apps[id][k], 0);
// The all-apps bundle: its name comes from catalog.json (internal id stays 'suite'), its anchor from the name.
const BUNDLE = C.suite.name;
const BID = BUNDLE.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const SAVE = { monthly: Math.round((1 - C.suite.monthly / sum('monthly')) * 100), lifetime: Math.round((1 - C.suite.lifetime / sum('lifetime')) * 100) };
// Once some apps are on the Chrome Web Store, the bundle copy names the ones still on their way (no `store` link yet).
const andList = (w) => (w.length < 3 ? w.join(' and ') : `${w.slice(0, -1).join(', ')} and ${w[w.length - 1]}`);
// Apps on the Chrome Web Store have a `store` link. Before the first one lands, the whole site says "coming soon"
// and sells nothing; after, only the apps still on their way do.
const FOLLOW = 'https://x.com/0xSyfer';
const LISTED = ORDER.filter((id) => C.apps[id].store);
const PRELAUNCH = !LISTED.length;
const COMING_IDS = ORDER.filter((id) => !C.apps[id].store);
const COMING = LISTED.length ? COMING_IDS.map((id) => C.apps[id].name) : [];
const soonMsg = (app) =>
  PRELAUNCH || app === 'suite'
    ? 'Coming soon to the Chrome Web Store. Follow @0xSyfer on X for launch day.'
    : `${C.apps[app].name} Pro opens when ${C.apps[app].name} lands on the Chrome Web Store. Follow @0xSyfer on X to know when.`;
const COMING_NOTE = COMING.length
  ? `${andList(COMING)} ${COMING.length > 1 ? 'arrive' : 'arrives'} on the Chrome Web Store soon: the same key turns ${COMING.length > 1 ? 'them' : 'it'} on.`
  : '';

// ---------- mascots: the apps' own icons, copied next to the site so it builds without the app folders
const MASCOT_SRC = { aurora: 'Aurora/icons/icon.svg', flock: 'Flock/icons/icon.svg', snip: 'Snip/icons/icon.svg', sniff: 'Sniff/icons/icon.svg', pyre: 'Pyre/web/favicon.svg' };
const RAW = {};
for (const [id, rel] of Object.entries(MASCOT_SRC)) {
  const src = path.join(ROOT, rel);
  const copy = path.join(SITE, 'apps', 'mascots', `${id}.svg`);
  if (fs.existsSync(src)) {
    fs.mkdirSync(path.dirname(copy), { recursive: true });
    fs.copyFileSync(src, copy);
  }
  RAW[id] = fs
    .readFileSync(copy, 'utf8')
    .replace(/<\?xml[^>]*>\s*/, '')
    .trim()
    .replace(/<svg\b[^>]*>/, (tag) => tag.replace(/\s(width|height|aria-hidden|class)="[^"]*"/g, '').replace('<svg', '<svg class="mascot" aria-hidden="true" focusable="false"'));
}
let uid = 0;
/** A mascot as inline SVG, its gradient ids made unique so many can share a page. */
function mascot(id, cls = '') {
  const u = (uid += 1).toString(36);
  return RAW[id]
    .replace(/id="([^"]+)"/g, `id="$1-${u}"`)
    .replace(/url\(#([^)]+)\)/g, `url(#$1-${u})`)
    .replace(/href="#([^"]+)"/g, `href="#$1-${u}"`)
    .replace('class="mascot"', `class="mascot${cls ? ' ' + cls : ''}"`);
}
const H = { mascot: (id) => mascot(id) };
const IC = { ...ICONS, x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>' };
const icon = (n, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;

// ---------- links
function install(id) {
  const a = C.apps[id];
  if (a.store) return { href: a.store, label: 'Add to Chrome, free', short: 'Add to Chrome', note: '' };
  const out = ' target="_blank" rel="noopener noreferrer"';
  return {
    href: FOLLOW,
    label: 'Coming soon · Follow for launch',
    short: 'Coming soon',
    note: `Coming soon to the Chrome Web Store. Follow <a href="${FOLLOW}"${out}>@0xSyfer</a> for launch day. Developers can load it early from <a href="${a.repo}"${out}>GitHub</a>.`,
  };
}
const ext = (href) => (/^https?:/.test(href) && !href.startsWith(ORIGIN) ? ' target="_blank" rel="noopener noreferrer"' : '');
const checkout = (app, plan) => (C.api ? `${C.api}/checkout?app=${encodeURIComponent(app)}&plan=${plan}` : null);
function proLink(app, label, cls, fallback, soonLabel = label) {
  // An app still on its way to the Chrome Web Store sells no Pro of its own yet, and the bundle waits for the first
  // app: the button says so, and a click explains why.
  const closed = app === 'suite' ? PRELAUNCH : COMING_IDS.includes(app);
  const m = closed ? null : checkout(app, 'monthly');
  if (!m) return `<a class="${cls}" href="${fallback}" data-soon="${esc(soonMsg(app))}">${closed ? soonLabel : label} <span class="a">→</span></a>`;
  return `<a class="${cls}" href="${esc(m)}" data-checkout data-monthly="${esc(m)}" data-lifetime="${esc(checkout(app, 'lifetime'))}">${label} <span class="a">→</span></a>`;
}

// ---------- assets, cache-busted by content
const hash = (rel) => crypto.createHash('sha256').update(read(rel)).digest('hex').slice(0, 8);
const V = { base: hash('styles.css'), css: hash('apps/apps.css'), js: hash('apps/apps.js'), welcome: hash('apps/welcome.js') };

const CSP = (connect = "'none'") =>
  `default-src 'self'; base-uri 'none'; form-action 'none'; img-src 'self' data:; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'self'; connect-src ${connect}; object-src 'none'`;
const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;700&family=Space+Mono:wght@400;700&display=swap">`;

function head({ title, desc, url, image, imageAlt, up, noindex = false, connect, favicon, scripts = [], ld = null }) {
  const meta = noindex
    ? '<meta name="robots" content="noindex">'
    : `<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Syfer">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(imageAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@0xSyfer">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${image}">`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="color-scheme" content="light">
<meta name="theme-color" content="#ffffff">
<meta http-equiv="Content-Security-Policy" content="${CSP(connect)}">
<meta name="referrer" content="strict-origin-when-cross-origin">
${meta}
<link rel="icon" href="${favicon}">
${FONTS}
<link rel="stylesheet" href="${up}styles.css?v=${V.base}">
<link rel="stylesheet" href="${up}apps/apps.css?v=${V.css}">
${scripts.map((s) => `<script src="${s}"></script>`).join('\n')}
${ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>` : ''}
</head>`;
}

function bar(up, current, ins) {
  const nav = ORDER.map((id) => `<a class="t-${id}" href="${up}${id}/"${id === current ? ' aria-current="page"' : ''} title="${C.apps[id].name}">${mascot(id)}<span>${C.apps[id].name}</span></a>`).join('');
  const cta = ins
    ? `<a class="btn primary sm shine" href="${esc(ins.href)}"${ext(ins.href)}>${ins.short}<span class="a">→</span></a>`
    : `<a class="btn primary sm shine" href="#${BID}">Get ${BUNDLE}<span class="a">→</span></a>`;
  return `<header class="bar">
  <a class="brand" href="${up}">SYFER</a>
  <nav class="appnav" aria-label="Syfer apps">${nav}</nav>
  <span class="spacer"></span>
  <a class="btn ghost sm hide-m" href="${ins ? '#pricing' : `#${BID}`}">Pricing</a>
  ${cta}
</header>`;
}

function footer(up, privacyHash = '') {
  return `<footer class="afoot">
  <nav aria-label="More">
    <a href="${up}apps/">All apps</a>
    <a href="${up}apps/#${BID}">${BUNDLE}</a>
    <a href="${up}ai/">AI Cheat Code</a>
    <a href="${up}apps/privacy/${privacyHash}">Privacy</a>
    <a href="${up}apps/terms/">Terms</a>
    <a href="https://github.com/0xSyfer" target="_blank" rel="noopener noreferrer">GitHub</a>
    <a href="https://x.com/0xSyfer" target="_blank" rel="noopener noreferrer">@0xSyfer</a>
  </nav>
  <p>© 2027 · SYFER · built in the trenches</p>
  <p class="nx">Not affiliated with X Corp.</p>
</footer>`;
}

const ticks = (list, cls = 'ticks') => `<ul class="${cls}">${list.map((t) => `<li>${icon('check')}<span>${esc(t)}</span></li>`).join('')}</ul>`;
const both = (m, l) => `<span class="pm">${m}</span><span class="pl">${l}</span>`;
const toggle = `<div class="plans" role="group" aria-label="Billing">
      <button type="button" data-set-plan="monthly" aria-pressed="true">Monthly</button>
      <button type="button" data-set-plan="lifetime" aria-pressed="false">Lifetime <em>pay once</em></button>
    </div>`;

function suiteBand(up) {
  return `<a class="suite-band" href="${up}apps/#${BID}" data-reveal>
      <span class="sb-m">${ORDER.map((id) => mascot(id)).join('')}</span>
      <span class="sb-t"><b>Want all five? Get ${BUNDLE}.</b><span>Every app, Pro, for ${both(`${money(C.suite.monthly)} a month`, `${money(C.suite.lifetime)} once`)}. That’s ${both(SAVE.monthly, SAVE.lifetime)}% off.</span></span>
      <span class="sb-a">See ${BUNDLE} <span class="a">→</span></span>
    </a>`;
}

function more(up, current) {
  const list = ORDER.filter((id) => id !== current);
  return `<section class="more">
    <div class="shead"><h2>More from Syfer</h2><span class="ln"></span></div>
    <div class="more-grid">${list
      .map(
        (id) => `<a class="mcard t-${id}" href="${up}${id}/">${mascot(id)}<span class="t"><b>${C.apps[id].name}</b><span>${esc(C.apps[id].tagline)}</span></span><span class="arr">→</span></a>`,
      )
      .join('')}</div>
    <p class="more-note">Every app is free to start. <a href="${up}apps/#${BID}">All five, Pro, from ${money(C.suite.monthly)}/month →</a></p>
  </section>`;
}

// ---------- one sales page per app
function appPage(id) {
  const A = APPS[id];
  const P = C.apps[id];
  const ins = install(id);
  const up = '../';
  const url = `${ORIGIN}/${id}/`;
  const perDay = money((P.monthly / 30).toFixed(2));
  const payback = Math.ceil(P.lifetime / P.monthly);
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: P.name,
    description: A.meta,
    url,
    applicationCategory: 'BrowserApplication',
    operatingSystem: 'Chrome',
    offers: [
      { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'USD' },
      { '@type': 'Offer', name: `${P.name} Pro, monthly`, price: String(P.monthly), priceCurrency: 'USD' },
      { '@type': 'Offer', name: `${P.name} Pro, lifetime`, price: String(P.lifetime), priceCurrency: 'USD' },
    ],
  };

  return `${head({ title: A.title, desc: A.meta, url, image: `${ORIGIN}/${id}/og.png`, imageAlt: `${P.name}: ${P.tagline}`, up, favicon: `${up}apps/mascots/${id}.svg`, scripts: [`${up}apps/apps.js?v=${V.js}`], ld })}
<body class="apps t-${id}">
${bar(up, id, ins)}

<main>
  <section class="ah">
    <span class="eyebrow">${mascot(id)}${esc(A.eyebrow)}</span>
    <h1>${A.h1}</h1>
    <p class="sub">${A.sub}</p>
    <div class="cta">
      <a class="btn primary brand buzz shine" href="${esc(ins.href)}"${ext(ins.href)}>${ins.label} <span class="a">→</span></a>
      <a class="btn ghost" href="#pricing">See Pro <span class="a">↓</span></a>
    </div>
    <ul class="trust">${A.trust.map((t) => `<li>${icon('check')}${esc(t)}</li>`).join('')}</ul>
    ${ins.note ? `<p class="soon">${ins.note}</p>` : ''}
  </section>

  <div class="stage" data-reveal><div class="glow"></div>${MOCKS[`${id}-hero`](H)}</div>

  <section class="stats">${A.stats.map(([n, t]) => `<div data-reveal><b>${esc(n)}</b><span>${esc(t)}</span></div>`).join('')}</section>

  <section class="pain" data-reveal>
    <div class="pain-l"><span class="kicker">The problem</span><h2>${A.problem.title}</h2></div>
    <ul class="pain-r">${A.problem.pains.map((p) => `<li>${icon('x')}<span>${p}</span></li>`).join('')}</ul>
    <p class="pain-fix">${mascot(id)}<span>${A.problem.fix}</span></p>
  </section>

  <section class="sec" id="features">
    <div class="sh"><span class="kicker">What ${P.name} does</span><h2>${FEATURE_TITLES[id]}</h2></div>
    <div class="feats">${A.features.map(([ic, t, d]) => `<article class="feat" data-reveal><span class="fi">${icon(ic)}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}</div>
  </section>

  <section class="sec show">
    <div class="sh"><span class="kicker">See it work</span><h2>${A.show.title}</h2><p>${A.show.text}</p></div>
    <div class="stage" data-reveal><div class="glow"></div>${MOCKS[A.show.mock](H)}</div>
  </section>

  <section class="sec">
    <div class="sh"><span class="kicker">How it works</span><h2>Up and running <em>in three steps.</em></h2></div>
    <ol class="how">${A.how.map(([t, d], i) => `<li data-reveal><span class="num">0${i + 1}</span><b>${t}</b><p>${d}</p></li>`).join('')}</ol>
  </section>

  <section class="sec pricing" id="pricing" data-plan="monthly">
    <div class="sh"><span class="kicker">Pricing</span><h2>Start free. <em>Go Pro when it pays.</em></h2></div>
    ${toggle}
    <div class="tiers">
      <div class="tier free" data-reveal>
        <span class="tn">Free</span>
        <div class="price"><b>$0</b><small>forever</small></div>
        <p class="pnote">No card, no account, no time limit.</p>
        ${ticks(P.free)}
        <a class="btn ghost" href="${esc(ins.href)}"${ext(ins.href)}>${ins.label} <span class="a">→</span></a>
      </div>
      <div class="tier pro" data-reveal>
        <span class="tn">${mascot(id)}${P.name} Pro <i>No limits</i></span>
        <div class="price">${both(`<b>${money(P.monthly)}</b><small>/ month</small>`, `<b>${money(P.lifetime)}</b><small>once</small>`)}</div>
        <p class="pnote">${both(`About ${perDay} a day. Cancel anytime.`, `Yours for good. Pays for itself in ${payback} months.`)}</p>
        <p class="plus">Everything in Free, plus:</p>
        ${ticks(P.pro)}
        ${proLink(id, `Get ${P.name} Pro`, 'btn invert brand shine', '#pricing', `${P.name} Pro · coming soon`)}
        <p class="secure">${icon('lock')}Secure checkout by Stripe. Your key shows up right after payment.</p>
      </div>
    </div>
    ${suiteBand(up)}
  </section>

  <section class="sec" id="faq">
    <div class="sh"><span class="kicker">FAQ</span><h2>Questions, <em>answered.</em></h2></div>
    <div class="faq">${A.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
  </section>

  <section class="final" data-reveal>
    <div class="final-m">${mascot(id)}</div>
    <h2>${A.final}</h2>
    <p>Free to start. Pro from ${money(P.monthly)} a month, or ${money(P.lifetime)} once.</p>
    <div class="cta">
      <a class="btn invert ring shine" href="${esc(ins.href)}"${ext(ins.href)}>${ins.label} <span class="a">→</span></a>
      <a class="btn line" href="#pricing">Compare plans</a>
    </div>
    <p class="note">Works in Chrome and other Chromium browsers on desktop.</p>
  </section>

  ${more(up, id)}
</main>

${footer(up, `#${id}`)}

<div class="dock" id="dock"><span class="dock-t">${mascot(id)}<b>${P.name}</b><span>Free · Pro ${money(P.monthly)}/mo</span></span><a class="btn primary sm" href="#pricing">See plans</a></div>
</body>
</html>
`;
}

// ---------- the hub: every app and the bundle
function hubPage() {
  const up = '../';
  const url = `${ORIGIN}/apps/`;
  const cards = ORDER.map((id) => {
    const P = C.apps[id];
    return `<a class="acard t-${id}" href="${up}${id}/" data-reveal>
      <span class="ac-top">${mascot(id)}<span><b>${P.name}</b><small>${esc(APPS[id].eyebrow.split('·')[1] || '').trim()}</small></span></span>
      <p>${esc(P.tagline)}</p>
      ${ticks(P.free.slice(0, 3), 'ticks sm')}
      <span class="ac-foot"><span>${P.store ? 'Free' : 'Coming soon'} · Pro from ${money(P.monthly)}/mo</span><span class="arr">→</span></span>
    </a>`;
  }).join('');
  const rows = ORDER.map((id) => `<li class="t-${id}">${mascot(id)}<span><b>${C.apps[id].name} Pro</b><small>${esc(C.apps[id].pro[0])}</small></span></li>`).join('');
  const faq = [
    ['What’s free?', 'Every app has a free plan with no time limit and no card. Pro removes the daily limits and unlocks the extras listed on each app’s page.'],
    ['Does one key unlock every app?', `A ${BUNDLE} key does: all five apps, Pro, including any app you install later. A single-app key unlocks that app.${COMING_NOTE ? ` ${COMING_NOTE}` : ''}`],
    ['Is the code public?', 'Yes. Every app’s code is on GitHub under the PolyForm Noncommercial license, so you can read exactly what it does. Developers can run it unpacked for free, for their own use. The Chrome Web Store version is the easy way, and Pro keeps the apps going.'],
    ['Do the apps collect my data?', 'No. They run in your browser, with no account, no analytics and no trackers. The privacy page lists what each app talks to.'],
    ['How do I cancel?', 'Monthly plans cancel anytime from the link in your Stripe receipt, and Pro stays on until the end of the period you paid for. Lifetime is paid once.'],
    ['I lost my key.', 'Open any Go Pro button in the app, choose “Lost your key? Restore it”, and enter the email you paid with and the receipt number from Stripe’s email.'],
  ];
  return `${head({ title: HUB.title, desc: HUB.meta, url, image: `${ORIGIN}/apps/og.png`, imageAlt: 'Syfer apps: Aurora, Flock, Snip, Sniff and Pyre', up, favicon: `${up}face.webp`, scripts: [`${up}apps/apps.js?v=${V.js}`] })}
<body class="apps t-suite">
${bar(up, null, null)}

<main>
  <section class="ah hub">
    <div class="mrow">${ORDER.map((id) => `<a class="t-${id}" href="${up}${id}/" title="${C.apps[id].name}">${mascot(id)}</a>`).join('')}</div>
    <span class="eyebrow">Syfer apps · ${PRELAUNCH ? 'Coming soon to Chrome' : 'Chrome extensions for X'}</span>
    <h1>${HUB.h1}</h1>
    <p class="sub">${HUB.sub}</p>
    <div class="cta">
      <a class="btn primary buzz shine" href="#apps">Browse the apps <span class="a">↓</span></a>
      <a class="btn ghost" href="#${BID}">Get ${BUNDLE} <span class="a">→</span></a>
    </div>
  </section>

  <section class="sec" id="apps"><div class="appcards">${cards}</div></section>

  <section class="sec pricing" id="${BID}" data-plan="monthly">
    <div class="sh" id="pricing"><span class="kicker"${BID === 'suite' ? '' : ' id="suite"'}>${BUNDLE}</span><h2>Every app. Every Pro feature. <em>One key.</em></h2></div>
    ${toggle}
    <div class="suite-card" data-reveal>
      <div class="sc-l">
        <span class="tn">${BUNDLE}</span>
        <div class="price">${both(`<b>${money(C.suite.monthly)}</b><small>/ month</small>`, `<b>${money(C.suite.lifetime)}</b><small>once</small>`)}</div>
        <p class="pnote">${both(`Separately: ${money(sum('monthly'))} a month. You save ${SAVE.monthly}%.`, `Separately: ${money(sum('lifetime'))}. You save ${SAVE.lifetime}%.`)}</p>
        ${proLink('suite', `Get ${BUNDLE}`, 'btn invert shine', `#${BID}`, `${BUNDLE} · coming soon`)}
        <p class="secure">${icon('lock')}Secure checkout by Stripe. One key for all five apps.</p>
        ${COMING_NOTE ? `<p class="pnote">${COMING_NOTE}</p>` : ''}
      </div>
      <ul class="sc-r">${rows}</ul>
    </div>
  </section>

  <section class="sec">
    <div class="sh"><span class="kicker">How Pro works</span><h2>Pay once with Stripe. <em>Pro everywhere.</em></h2></div>
    <ol class="how">
      <li data-reveal><span class="num">01</span><b>Pick a plan</b><p>Monthly or lifetime, one app or all five with ${BUNDLE}. Card or wallet, through Stripe.</p></li>
      <li data-reveal><span class="num">02</span><b>Get your key</b><p>It shows up right after payment, and the page hands it to your apps by itself when it can.</p></li>
      <li data-reveal><span class="num">03</span><b>Use it everywhere</b><p>Signed in to Chrome? The key follows you to your other computers.</p></li>
    </ol>
  </section>

  <section class="sec" id="faq">
    <div class="sh"><span class="kicker">FAQ</span><h2>Questions, <em>answered.</em></h2></div>
    <div class="faq">${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
  </section>

  <section class="final" data-reveal>
    <div class="final-m row">${ORDER.map((id) => mascot(id)).join('')}</div>
    <h2>Start free. <em>Win on X.</em></h2>
    <p>Five apps, each free to start. All five, Pro, from ${money(C.suite.monthly)} a month.</p>
    <div class="cta">
      <a class="btn invert ring shine" href="#${BID}">Get ${BUNDLE} <span class="a">→</span></a>
      <a class="btn line" href="#apps">Browse the apps</a>
    </div>
  </section>
</main>

${footer(up)}
</body>
</html>
`;
}

// ---------- after checkout
function welcomePage() {
  const up = '../../';
  const connect = C.api ? C.api : "'none'";
  return `${head({ title: 'Welcome to Pro · Syfer apps', desc: 'Your Syfer Pro key.', up, noindex: true, connect, favicon: `${up}face.webp`, scripts: [`${up}apps/apps.js?v=${V.js}`] })}
<body class="apps t-suite">
${bar(up, null, null).replace(`href="#${BID}">Get ${BUNDLE}`, `href="${up}apps/">All apps`).replace(/<a class="btn ghost sm hide-m"[^>]*>Pricing<\/a>/, '')}
<main class="welcome">
  <section class="wc" id="wc" data-state="loading">
    <div class="mrow">${ORDER.map((id) => `<span class="t-${id}" data-app="${id}">${mascot(id)}</span>`).join('')}</div>
    <h1 id="wc-title">Unlocking Pro…</h1>
    <p class="sub" id="wc-sub">Checking your payment with Stripe.</p>
    <div class="keybox" id="keybox" hidden>
      <code id="key" tabindex="0"></code>
      <button class="btn primary sm" type="button" id="copy">Copy key</button>
    </div>
    <ul class="activ" id="activ" hidden></ul>
    <div class="manual" id="manual" hidden>
      <b>To activate by hand</b>
      <ol>
        <li>Open the app and click any <em>Go Pro</em> button.</li>
        <li>Choose <em>Already paid? Activate your key</em>.</li>
        <li>Paste the key and press Activate.</li>
      </ol>
    </div>
    <p class="fine" id="fine" hidden>Keep this key somewhere safe: it’s your proof of purchase. Lost it? In the app, choose <em>Lost your key? Restore it</em> and enter the email you paid with and the receipt number from Stripe’s email.</p>
    <div class="cta" id="wc-cta"><a class="btn ghost" href="${up}apps/">All Syfer apps <span class="a">→</span></a></div>
  </section>
</main>
${footer(up)}
<script src="${up}apps/catalog.js?v=${hash('apps/catalog.js')}"></script>
<script src="${up}apps/welcome.js?v=${V.welcome}"></script>
</body>
</html>
`;
}

// ---------- privacy and terms
const UPDATED = 'December 2, 2026';
const PRIVACY_APPS = {
  aurora: [
    'Reads the posts on the X pages you open: the text, up to two pictures, the post it quotes, the link preview, and the author’s public profile and latest posts.',
    'Sends that to Anthropic’s API (api.anthropic.com) with your own API key, to write replies and pick bookmarks. Anthropic handles it under its commercial terms. Nothing goes through a Syfer server.',
    'Keeps your settings, your API key and the list of posts it already handled in Chrome’s storage on your computer.',
    'Likes, replies, follows, reposts and bookmarks happen in your own X tab, as you.',
  ],
  flock: [
    'Reads the posts your X tab loads and runs its own searches on X in a hidden frame of that tab.',
    'Sends token tickers and contract addresses (never your account, never your posts) to DexScreener, GeckoTerminal and CoinGecko for market data, and loads token pictures from their CDNs and ipfs.io.',
    'Keeps its radar, alerts and settings in Chrome’s storage on your computer.',
    'Never posts, likes or follows anything.',
  ],
  snip: [
    'Reads your following and followers lists through X’s website, in your own logged-in X tab.',
    'Keeps those lists, your protected accounts and your history in Chrome’s storage on your computer.',
    'Unfollows, removes followers and follows again only the accounts you pick, in your X tab.',
  ],
  sniff: [
    'Reads public profiles, posts, repliers and followers through X’s website, in your own X tab.',
    'Keeps scores and audits in Chrome’s storage on your computer, so it doesn’t ask X twice.',
    'Never posts, likes or follows anything, and nobody is told you looked.',
  ],
  pyre: [
    'Opens your X archive zip in your browser. The archive and the analysis stay in your browser’s storage (IndexedDB) on your computer.',
    'Deletes the replies you choose on x.com, from your own logged-in session, and refuses to run if that account isn’t the one in the archive.',
    'Asks X’s public embed service (cdn.syndication.twimg.com) whether a deleted reply is really gone, by its ID, and loads X’s own public web scripts from abs.twimg.com to talk to X the way the website does.',
  ],
};
function docPage(slug, title, desc, body) {
  const up = '../../';
  return `${head({ title: `${title} · Syfer apps`, desc, url: `${ORIGIN}/apps/${slug}/`, image: `${ORIGIN}/apps/og.png`, imageAlt: 'Syfer apps', up, favicon: `${up}face.webp`, scripts: [`${up}apps/apps.js?v=${V.js}`] })}
<body class="apps t-suite">
${bar(up, null, null).replace(`href="#${BID}">Get ${BUNDLE}`, `href="${up}apps/#${BID}">Get ${BUNDLE}`).replace(/<a class="btn ghost sm hide-m"[^>]*>Pricing<\/a>/, `<a class="btn ghost sm hide-m" href="${up}apps/">All apps</a>`)}
<main class="doc">
  <h1>${title}</h1>
  <p class="upd">Last updated ${UPDATED}</p>
  ${body}
</main>
${footer(up)}
</body>
</html>
`;
}
function privacyPage() {
  const body = `
  <p>Aurora, Flock, Snip, Sniff and Pyre are Chrome extensions made by Syfer. This page says what each one touches. In short: they run in your browser, they have no account, no analytics, no ads and no trackers, and Syfer runs no server that receives what you see or do on X.</p>

  <h2>All the apps</h2>
  <ul>
    <li><b>On your computer.</b> Settings, lists and results stay in Chrome’s storage on your computer. Uninstalling the app deletes them.</li>
    <li><b>Your Pro key.</b> If you buy Pro, your key is kept in Chrome’s synced storage, so it follows you to the other computers where you’re signed in to Chrome. A key holds the app or apps it unlocks, the plan, your Stripe customer ID, the subscription or payment reference, and its dates. It holds no name and no email.</li>
    <li><b>Payments.</b> Checkout is run by Stripe, which handles your card and email under <a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer">its privacy policy</a>. Syfer never sees your card.</li>
    <li><b>Syfer Pay.</b> A small license service on Cloudflare. It’s contacted only to make your key after checkout, to renew a monthly key near its end date, and when you ask to restore a key (with the email and receipt number you type, used once to find the purchase at Stripe). It keeps no database and stores none of this. Cloudflare may keep standard request logs.</li>
    <li><b>Never.</b> No app asks for your X password, reads your direct messages, sells data, or shares it with anyone for ads.</li>
  </ul>
  ${ORDER.map((id) => `<h2 id="${id}" class="t-${id}">${mascot(id)}${C.apps[id].name}</h2>${'<ul>' + PRIVACY_APPS[id].map((t) => `<li>${t}</li>`).join('') + '</ul>'}`).join('\n  ')}

  <h2>Chrome Web Store</h2>
  <p>The apps’ use of information complies with the Chrome Web Store User Data Policy, including its Limited Use requirements. Data is used only to provide each app’s single purpose, described above.</p>

  <h2>Contact</h2>
  <p>Questions or requests: a message to <a href="https://x.com/0xSyfer" target="_blank" rel="noopener noreferrer">@0xSyfer on X</a>, or an issue on the app’s <a href="https://github.com/0xSyfer" target="_blank" rel="noopener noreferrer">GitHub repository</a>.</p>`;
  return docPage('privacy', 'Privacy', 'What the Syfer apps touch: they run in your browser, with no account, no analytics and no trackers.', body);
}
function termsPage() {
  const body = `
  <p>These terms cover the Syfer apps (Aurora, Flock, Snip, Sniff and Pyre) and their Pro plans. By installing an app or buying Pro, you agree to them.</p>

  <h2>The apps</h2>
  <ul>
    <li>Each app has a free plan with daily limits, and a Pro plan that removes them and adds features, as described on its page.</li>
    <li>The apps act in your own browser and your own X session. You decide what they do, and you’re responsible for your X account and for following <a href="https://x.com/en/tos" target="_blank" rel="noopener noreferrer">X’s rules</a>. Automating too much can get an account limited: keep a reasonable pace.</li>
    <li>Flock and Sniff show estimates from public data. Flock is not financial advice and never trades. Sniff’s scores are hints, not verdicts on people.</li>
    <li>The apps are provided as they are. They depend on X, which can change at any time; Syfer fixes what it can, as fast as it can, with no guarantee.</li>
  </ul>

  <h2>Pro</h2>
  <ul>
    <li><b>Monthly</b> renews every month until you cancel, from the link in your Stripe receipt. Pro stays on until the end of the period you paid for.</li>
    <li><b>Lifetime</b> is paid once and unlocks that app’s Pro, or every app’s with ${BUNDLE}, for as long as the app exists.</li>
    <li>Your key is for you. Sharing or reselling it isn’t allowed, and a key that’s abused can be revoked.</li>
    <li>Pro is digital content you get right away: by checking out, you ask for it to start immediately and, where the law allows, you waive the 14-day withdrawal right. If something’s wrong, write to <a href="https://x.com/0xSyfer" target="_blank" rel="noopener noreferrer">@0xSyfer</a>.</li>
    <li>Prices are in US dollars. Taxes may apply depending on where you live.</li>
  </ul>

  <h2>Changes</h2>
  <p>These terms can change; the date above says when they last did. The terms you accepted when you paid apply to that payment.</p>`;
  return docPage('terms', 'Terms', 'The terms of the Syfer apps and their Pro plans.', body);
}

// ---------- Chrome Web Store frames and link previews
function frame(name, size, cls, inner, up = '../../') {
  const [w, h] = size;
  write(
    `apps/frames/${name}.html`,
    `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=${w}">
<title>${name}</title>
<meta name="robots" content="noindex">
<meta http-equiv="Content-Security-Policy" content="${CSP()}">
${FONTS}
<link rel="stylesheet" href="${up}styles.css?v=${V.base}">
<link rel="stylesheet" href="${up}apps/apps.css?v=${V.css}">
</head>
<body class="apps frame">
<div class="fr fr-${w}x${h} ${cls}">${inner}</div>
</body>
</html>
`,
  );
  return { name, w, h };
}
function frames() {
  const list = [];
  for (const id of ORDER) {
    const A = APPS[id];
    const P = C.apps[id];
    const brand = `<span class="fr-brand">${mascot(id)}<b>${P.name}</b></span>`;
    list.push(
      frame(`${id}-shot-1`, [1280, 800], `t-${id} fr-shot`, `<div class="fr-copy">${brand}<h1>${A.h1}</h1><ul class="trust col">${A.trust.map((t) => `<li>${icon('check')}${esc(t)}</li>`).join('')}</ul></div><div class="fr-mock">${MOCKS[`${id}-hero`](H)}</div>`),
      frame(`${id}-shot-2`, [1280, 800], `t-${id} fr-shot`, `<div class="fr-copy">${brand}<h1>${A.show.title}</h1><p>${A.show.text}</p></div><div class="fr-mock">${MOCKS[A.show.mock](H)}</div>`),
      frame(`${id}-shot-3`, [1280, 800], `t-${id} fr-feats`, `<div class="fr-head">${brand}<h1>${FEATURE_TITLES[id]}</h1></div><div class="feats">${A.features.map(([ic, t, d]) => `<article class="feat"><span class="fi">${icon(ic)}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}</div>`),
      frame(`${id}-promo-small`, [440, 280], `t-${id} fr-small`, `${mascot(id)}<b>${P.name}</b><span>${esc(P.tagline)}</span>`),
      frame(`${id}-promo-marquee`, [1400, 560], `t-${id} fr-wide`, `<div class="fr-copy">${brand}<h1>${A.h1}</h1><span class="fr-url">Free on the Chrome Web Store</span></div><div class="fr-mock">${MOCKS[`${id}-hero`](H)}</div>`),
      frame(`${id}-og`, [1200, 630], `t-${id} fr-wide fr-og`, `<div class="fr-copy">${brand}<h1>${A.h1}</h1><span class="fr-url">syfer.fun/${id}</span></div><div class="fr-mock">${MOCKS[`${id}-hero`](H)}</div>`),
    );
  }
  list.push(frame('apps-og', [1200, 630], 't-suite fr-hub', `<div class="mrow">${ORDER.map((id) => `<span class="t-${id}">${mascot(id)}</span>`).join('')}</div><h1>${HUB.h1}</h1><span class="fr-url">syfer.fun/apps · Aurora · Flock · Snip · Sniff · Pyre</span>`));
  write('apps/frames/frames.json', JSON.stringify(list, null, 2) + '\n');
}

// ---------- write everything
for (const id of ORDER) write(`${id}/index.html`, appPage(id));
write('apps/index.html', hubPage());
write('apps/welcome/index.html', welcomePage());
write('apps/privacy/index.html', privacyPage());
write('apps/terms/index.html', termsPage());
frames();

// ---------- the home page: an Apps section above Featured (between the apps:start / apps:end markers)
const HOME_SUB = { aurora: 'AI agent for X', flock: 'Crypto cult radar', snip: 'Unfollow cleaner', sniff: 'Truth score', pyre: 'Reply burner' };
{
  const home = read('index.html');
  const mark = /(<!-- apps:start[^>]*-->)[\s\S]*?(<!-- apps:end -->)/;
  if (!mark.test(home)) throw new Error('index.html lost its <!-- apps:start --> / <!-- apps:end --> markers');
  const cards = ORDER.map((id) => `<a class="card app" href="${id}/"><img class="mc" src="apps/mascots/${id}.svg" alt="" width="34" height="34"><span class="t"><span class="n">${C.apps[id].name}</span><span class="s">${HOME_SUB[id]}</span></span><span class="arr">→</span></a>`);
  cards.push(`<a class="card app suite" href="apps/#${BID}"><span class="stack">${ORDER.map((id) => `<img src="apps/mascots/${id}.svg" alt="" width="22" height="22">`).join('')}</span><span class="t"><span class="n">${BUNDLE}</span><span class="s">All Pro · ${money(C.suite.monthly)}/mo</span></span><span class="arr">→</span></a>`);
  const block = `<section class="block">
    <div class="shead"><h2>Apps</h2><span class="new">${PRELAUNCH ? 'Soon' : 'New'}</span><span class="ln"></span><a class="all" href="apps/">All apps →</a></div>
    <div class="grid two">
      ${cards.join('\n      ')}
    </div>
  </section>`;
  const next = home.replace(mark, (_, a, b) => `${a}\n  ${block}\n  ${b}`);
  if (next !== home) write('index.html', next);
}

const pages = ['', 'ai/', 'apps/', ...ORDER.map((id) => `${id}/`), 'apps/privacy/', 'apps/terms/'];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${ORIGIN}/${p}</loc></url>`).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *
Disallow: /apps/welcome/
Disallow: /apps/frames/
Disallow: /ai/welcome/
Sitemap: ${ORIGIN}/sitemap.xml
`);

console.log(`Built ${written.length} files${C.api ? '' : ' (no checkout yet: Pro buttons open the pricing section)'}.`);
