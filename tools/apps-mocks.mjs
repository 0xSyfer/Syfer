// Product mockups for the sales pages and the Chrome Web Store frames: static HTML built from the apps'
// real look (mascots, colors, labels). Example accounts and tickers are made up. No inline styles (the site's CSP).

const I = {
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',
  reply: '<path d="M21 12a8 8 0 0 1-11.7 7.1L4 20.5l1.4-4.8A8 8 0 1 1 21 12Z"/>',
  repost: '<path d="M7 7h10l-2.5-2.5M17 17H7l2.5 2.5M17 7v4M7 17v-4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.4-4 4.4-6 8-6s6.6 2 8 6"/>',
  bookmark: '<path d="M6 3h12v18l-6-4-6 4V3Z"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  shield: '<path d="M12 3 4.5 6v5.6c0 4.7 3.2 8.4 7.5 9.4 4.3-1 7.5-4.7 7.5-9.4V6L12 3Z"/>',
  flame: '<path d="M12 22c4 0 7-2.9 7-6.8 0-4.4-3.3-6.6-4.6-10.2-.3.9-.9 2.4-2.4 3.6C11.4 6 10 4.2 9.4 2 8 5.6 5 8.3 5 13c0 5 3 9 7 9Z"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
};
const ic = (n, cls = '') => `<svg class="m-ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

// seeded random, so the charts look the same at every build
function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function win(url, body, cls = '') {
  return `<div class="m-win ${cls}"><div class="m-top"><i></i><i></i><i></i><span class="m-url">${url}</span></div><div class="m-body">${body}</div></div>`;
}
function post({ av, initials, name, handle, ago, text, likes, reposts, replies, extra = '' }) {
  return `<div class="m-post"><span class="m-av ${av}">${initials}</span><div class="m-pc"><div class="m-ph"><b>${name}</b><span>@${handle} · ${ago}</span>${extra}</div><p>${text}</p><div class="m-acts"><span>${ic('reply')}${replies}</span><span>${ic('repost')}${reposts}</span><span>${ic('heart')}${likes}</span><span>${ic('bookmark')}</span></div></div></div>`;
}

// ---------- Aurora
function auroraHero(h) {
  const feed = post({ av: 'a1', initials: 'MB', name: 'Maya Builds', handle: 'mayabuilds', ago: '12m', text: 'shipped my first AI agent today. it booked 3 sales calls while I slept', likes: '214', reposts: '31', replies: '48' })
    + `<div class="m-compose"><span class="m-av a0">YO</span><div class="m-typed"><span>ok this is the dream lol. what did you build it with</span><i class="m-caret"></i></div><span class="m-aurora-btn">${h.mascot('aurora')}Aurora</span></div>`
    + post({ av: 'a2', initials: 'DK', name: 'Dev Kim', handle: 'devkim', ago: '25m', text: 'unpopular opinion: the best growth hack is still replying to people', likes: '1.2K', reposts: '96', replies: '210', extra: '<em class="m-chip ok">Aurora · done: like + reply</em>' });
  const panel = `<div class="m-panel au"><div class="m-ph2">${h.mascot('aurora')}<div><b>Aurora</b><small><i class="m-dot on"></i>Writing a reply to @mayabuilds…</small></div></div>
    <div class="m-sess"><span>Session 3 / 50</span><span class="m-bar"><i class="w62"></i></span></div>
    <div class="m-stats"><span class="c1"><b>128</b>Likes</span><span class="c2"><b>46</b>Replies</span><span class="c3"><b>12</b>Follows</span><span class="c4"><b>9</b>Reposts</span></div>
    <span class="m-btn dark">${ic('pause')}Stop</span></div>`;
  return `<div class="m-scene au">${win('x.com/home', feed)}${panel}<span class="m-fab">${h.mascot('aurora')}<i class="m-ring"></i></span></div>`;
}
function auroraDrafts(h) {
  const d = [
    ['ok this is the dream lol. what did you build it with', 'Posted', 'ok'],
    ['congrats!! what stack did you use', 'Kept as backup', ''],
    ['Love this! Truly the future of sales 🚀', 'Sounds like AI', 'no'],
    ['an AI agent that books sales calls while you sleep, brave', 'AI formula: “…, brave”', 'no'],
  ];
  return `<div class="m-scene au solo"><div class="m-card wide"><div class="m-ch">${h.mascot('aurora')}<div><b>Try Aurora</b><small>4 drafts, best first · why each one was dropped</small></div></div>
  <div class="m-quote"><b>@mayabuilds</b> shipped my first AI agent today. it booked 3 sales calls while I slept</div>
  <ol class="m-drafts">${d.map(([t, why, k], i) => `<li class="${k}"><span class="m-n">${i + 1}</span><p>${t}</p><em>${k === 'ok' ? ic('check') : k === 'no' ? ic('x') : ''}${why}</em></li>`).join('')}</ol>
  <div class="m-foot"><span>Haiku · thinking: low</span><span>$0.0004</span></div></div></div>`;
}
function auroraSettings(h) {
  const models = [['Haiku 5.5', 'Default', '≈ $0.40', 'Replying at volume for almost nothing', 'on'], ['Sonnet 5.5', 'Pro', '≈ $2.40', 'Faster replies, a bit sharper', ''], ['Opus 5.5', 'Pro', '≈ $5.30', 'Catches the deepest references', '']];
  const presets = [['Degen', 'gm ser. we’re so early'], ['Builder', 'shipped it last night, what broke for you'], ['Friendly', 'haha same, coffee first'], ['Expert', 'the real bottleneck is distribution, not code']];
  return `<div class="m-scene au solo"><div class="m-card wide"><div class="m-ch">${h.mascot('aurora')}<div><b>AI brain</b><small>Your own key · you only pay for what you use</small></div></div>
  <div class="m-models">${models.map(([n, t, p, b, on]) => `<div class="m-model ${on}"><small>${t}</small><b>${n}</b><span>${b}</span><em>${p} <small>/ 1,000 replies</small></em></div>`).join('')}</div>
  <div class="m-sub">Your voice</div>
  <div class="m-presets">${presets.map(([n, q], i) => `<div class="m-preset ${i === 1 ? 'on' : ''}"><b>${n}</b><q>${q}</q></div>`).join('')}</div></div></div>`;
}

// ---------- Flock
function candles(seed, n = 44, w = 300, hgt = 118) {
  const r = rng(seed);
  let p = 100;
  const c = [];
  for (let i = 0; i < n; i++) {
    const o = p;
    const drift = i > n * 0.55 ? 1.6 : 0.2;
    const cl = Math.max(20, o + (r() - 0.45) * 7 + drift);
    const hi = Math.max(o, cl) + r() * 4;
    const lo = Math.min(o, cl) - r() * 4;
    c.push([o, hi, lo, cl, 0.2 + r() * (i > n * 0.6 ? 1 : 0.5)]);
    p = cl;
  }
  const max = Math.max(...c.map((x) => x[1]));
  const min = Math.min(...c.map((x) => x[2]));
  const ph = hgt - 26;
  const y = (v) => 4 + ((max - v) / (max - min)) * (ph - 8);
  const step = (w - 44) / n;
  let s = '';
  for (let i = 0; i < 4; i++) s += `<line class="g" x1="0" x2="${w - 40}" y1="${4 + (i * (ph - 8)) / 3}" y2="${4 + (i * (ph - 8)) / 3}"/>`;
  c.forEach(([o, hi, lo, cl, v], i) => {
    const x = 4 + i * step;
    const up = cl >= o;
    s += `<line class="${up ? 'u' : 'd'}" x1="${(x + step / 2 - 0.5).toFixed(1)}" x2="${(x + step / 2 - 0.5).toFixed(1)}" y1="${y(hi).toFixed(1)}" y2="${y(lo).toFixed(1)}"/>`;
    s += `<rect class="${up ? 'u' : 'd'}" x="${(x + 0.8).toFixed(1)}" y="${y(Math.max(o, cl)).toFixed(1)}" width="${(step - 1.6).toFixed(1)}" height="${Math.max(1, Math.abs(y(o) - y(cl))).toFixed(1)}"/>`;
    s += `<rect class="v ${up ? 'u' : 'd'}" x="${(x + 0.8).toFixed(1)}" y="${(hgt - 2 - v * 20).toFixed(1)}" width="${(step - 1.6).toFixed(1)}" height="${(v * 20).toFixed(1)}"/>`;
  });
  const last = c[c.length - 1][3];
  s += `<line class="last" x1="0" x2="${w - 40}" y1="${y(last).toFixed(1)}" y2="${y(last).toFixed(1)}"/><rect class="tagbg" x="${w - 40}" y="${(y(last) - 7).toFixed(1)}" width="40" height="14" rx="3"/><text class="tag" x="${w - 20}" y="${(y(last) + 3.5).toFixed(1)}">0.0₄412</text>`;
  ['0.0₄46', '0.0₄38', '0.0₄30'].forEach((t, i) => (s += `<text class="ax" x="${w - 36}" y="${10 + (i * (ph - 8)) / 2}">${t}</text>`));
  return `<svg class="m-chart" viewBox="0 0 ${w} ${hgt}" preserveAspectRatio="none" aria-hidden="true">${s}</svg>`;
}
const TOK = [
  ['MOONCAT', 'mc', '412', '186 people · 10 min', '$38.2M', '24.1K', 'cult', 84, 'Cult forming'],
  ['GLIMMER', 'gl', '268', '94 people · 12 min', '$4.6M', '6,312', 'rise', 63, 'Rising'],
  ['BONKERS', 'bk', '151', '71 people · 15 min', '$912K', '2,840', 'stir', 41, 'Stirring'],
  ['HOPIUM', 'hp', '88', '40 people · 22 min', '$12.4M', '9,105', 'stir', 35, 'Stirring'],
  ['SOL', 'sl', '1.9K', '1,240 people · 3 min', '$98B', '', 'major', 0, ''],
];
function flockHero(h) {
  const rows = TOK.slice(0, 4).map(([t, k, ph, ppl, mc, hold, st, sc, lbl], i) => `<div class="m-tok"><span class="m-tl ${k}">${t[0]}</span><div class="m-tm"><b>$${t}</b><small>${ppl}</small></div><div class="m-tn"><b>${ph}<small>/h</small></b><small>${mc}${hold ? ` · ${hold} holders` : ''}</small></div><span class="m-score ${st}">${sc}</span></div>`).join('');
  const drawer = `<div class="m-drawer"><div class="m-dh">${h.mascot('flock')}<div><b>Flock<i>.</i></b><small><i class="m-dot on"></i>Live: 24 searches, 1,846 posts read</small></div><span class="m-btn gold">${ic('search')}Scan X</span></div>
  <div class="m-seg"><span class="on">All</span><span>Memes</span><span>Majors</span><span>Early</span><em>Talked about now</em></div>${rows}</div>`;
  const card = `<div class="m-glass">${'<div class="m-gh"><span class="m-tl mc">M</span><div><b>$MOONCAT</b><small>Moon Cat · 7xKp…pump ' + ic('copy') + '</small></div><span class="m-chg up">+38.4%</span></div>'}
  <div class="m-seg sm"><span>1H</span><span class="on">6H</span><span>1D</span><span>7D</span><em>O 0.0₄301 H 0.0₄468 C 0.0₄412</em></div>${candles(7)}
  <div class="m-grid3"><span><small>Market cap</small><b>$38.2M</b></span><span><small>Holders</small><b>24.1K</b></span><span><small>Liquidity</small><b>$1.9M</b></span><span><small>Launched</small><b>2d ago</b></span><span><small>Top 10</small><b>18%</b></span><span><small>On X</small><b>412/h</b></span></div></div>`;
  return `<div class="m-scene fl">${win('x.com/home', drawer, 'tall')}${card}<span class="m-fab gold">${h.mascot('flock')}<i class="m-badge">3</i></span></div>`;
}
function flockPills(h) {
  const pill = (k, t, ago) => `<span class="m-pill"><span class="m-tl ${k}">${t[0]}</span>$${t}<small>${ago}</small></span>`;
  const feed = post({ av: 'a3', initials: 'CK', name: 'Crypto Kai', handle: 'cryptokai', ago: '2h', extra: pill('gl', 'GLIMMER', '3h'), text: 'this chart is clean. not saying anything. just saying it’s clean', likes: '842', reposts: '120', replies: '96' })
    + post({ av: 'a4', initials: 'LN', name: 'Luna Notes', handle: 'lunanotes', ago: '4h', extra: pill('mc', 'MOONCAT', '1h'), text: 'the cat community is the most organized raid team I’ve seen this cycle', likes: '2.4K', reposts: '310', replies: '402' })
    + post({ av: 'a5', initials: 'BT', name: 'Ben Trades', handle: 'bentrades', ago: '5h', extra: pill('sl', 'SOL', '5h'), text: 'gm. charts, coffee, no leverage today', likes: '318', reposts: '12', replies: '40' });
  const toast = `<div class="m-toast">${h.mascot('flock')}<div><small>CULT FORMING</small><b>$MOONCAT</b><p>312 posts/h on X · 94 people in the last hour · $38.2M · 24.1K holders</p><span class="m-btn gold sm">Open</span></div></div>`;
  return `<div class="m-scene fl">${win('x.com/home', feed)}${toast}<span class="m-fab gold">${h.mascot('flock')}</span></div>`;
}

// ---------- Snip
function snipHero(h) {
  const picks = [['Don’t follow back', '412', 'on'], ['Ghosts', '128', ''], ['Eggs', '37', ''], ['Follow-for-follow', '64', ''], ['Big accounts', '21', ''], ['Deleted', '9', ''], ['Everyone', '1,214', '']];
  const rows = [['a6', 'RV', 'Rob Vance', 'robvance', 'No post in 214 days'], ['a2', 'TS', 'Tara Stone', 'tarastone', 'Doesn’t follow back'], ['a7', 'PX', 'pixelnomad', 'pixelnomad', 'No post in 1 year'], ['a3', 'JM', 'Jay Moss', 'jaymoss', 'Doesn’t follow back'], ['a5', 'EL', 'Ella Lin', 'ellalin', 'No photo, no bio']];
  const list = rows.map(([av, ini, n, hd, why], i) => `<div class="m-row"><span class="m-ck ${i < 4 ? 'on' : ''}">${ic('check')}</span><span class="m-av ${av}">${ini}</span><div class="m-rm"><b>${n}</b><small>@${hd} · ${why}</small></div><span class="m-btn line sm">Unfollow</span></div>`).join('');
  const modal = `<div class="m-modal sn"><div class="m-mh">${h.mascot('snip')}<b>Snip<i>.</i></b><div class="m-sw"><span class="on">Following</span><span>Followers</span></div><small>1,214 / 1,214 read</small></div>
  <div class="m-mb"><div class="m-side"><small>QUICK PICK</small>${picks.map(([n, c, on]) => `<span class="m-qp ${on}">${n}<em>${c}</em></span>`).join('')}</div>
  <div class="m-main"><div class="m-tabs"><span class="on">To review <em>412</em></span><span>Protected <em>18</em></span><span>History <em>96</em></span><span>Unfollowed you <em>7</em></span></div>${list}
  <div class="m-qbar"><span>Unfollowing <b>23 / 140</b> · next in 6 s</span><span class="m-bar"><i class="w16"></i></span><span class="m-btn line sm">Pause</span></div></div></div></div>`;
  return `<div class="m-scene sn">${win('x.com/you', '<div class="m-blur"></div>', 'back')}${modal}</div>`;
}
function snipFakes(h) {
  const cats = [['Spam & scams', '41', 'r'], ['Mass followers', '233', 'o'], ['Bought accounts', '512', 'v'], ['Automated', '18', 'b'], ['Dead accounts', '1,204', 'g']];
  const rows = [['a8', 'ji', 'jiolkm88213', 'Bought · certain', 'created the same days as 303 other empty followers · followed you in a row with 25 others like it · default @handle'], ['a6', 'Hc', 'Hot Crypto Signals', 'Spam · certain', 'scam wording in the bio: “DM for 10x signals” · Telegram contact'], ['a7', 'ww', 'wwq_2291', 'Mass follower · likely', 'follows 6,840 accounts · 3 followers · never posted or liked']];
  return `<div class="m-scene sn solo"><div class="m-modal sn wide"><div class="m-mh">${h.mascot('snip')}<b>Snip<i>.</i></b><div class="m-sw"><span>Following</span><span class="on">Followers</span></div><small>14,787 followers checked</small></div>
  <div class="m-cats">${cats.map(([n, c, k]) => `<span class="m-cat ${k}"><b>${c}</b>${n}</span>`).join('')}</div>
  ${rows.map(([av, ini, n, lvl, proof]) => `<div class="m-row tall"><span class="m-ck on">${ic('check')}</span><span class="m-av ${av}">${ini}</span><div class="m-rm"><b>${n} <em class="m-lvl">${lvl}</em></b><small>${proof}</small></div><span class="m-btn red sm">Remove</span></div>`).join('')}
  <div class="m-qbar"><span><b>Fakes only</b> · 786 ticked</span><span class="m-btn red">Remove 786</span></div></div></div>`;
}

// ---------- Sniff
function sniffHero(h) {
  const b = (n, k) => `<span class="m-sb ${k}">${n}</span>`;
  const p = (av, ini, name, handle, text, score, k) => `<div class="m-post"><span class="m-av ${av}">${ini}${b(score, k)}</span><div class="m-pc"><div class="m-ph"><b>${name}</b><span>@${handle} · 1h</span></div><p>${text}</p></div></div>`;
  const feed = p('a2', 'AR', 'Ana Reyes', 'anareyes', 'wrote up everything we learned shipping to 10k users. thread ↓', 92, 'legit')
    + p('a3', 'GG', 'Growth Guru', 'growthguru', '🚀 10X YOUR FOLLOWERS IN 7 DAYS. link in bio. DM “GROW” 🚀', 28, 'fake')
    + p('a5', 'NM', 'Nico M', 'nicom', 'hot take: most launches fail on distribution, not product', 71, 'real');
  const card = `<div class="m-audit"><div class="m-ah"><span class="m-av a3">GG</span><div><b>Growth Guru</b><small>@growthguru · 15.2K followers</small></div></div>
  <div class="m-hero2"><div class="m-big"><b>28</b><small>/100</small></div><div><span class="m-verd fake">Mostly fake</span><span class="m-book no"><i></i>Don’t book</span></div></div>
  <div class="m-price"><span>Fair price per post</span><b>$12–$25</b></div>
  <div class="m-aud"><span class="r w22"></span><span class="g w31"></span><span class="f w47"></span></div>
  <div class="m-lg"><span><i class="r"></i>Real 22%</span><span><i class="g"></i>Inactive 31%</span><span><i class="f"></i>Fake 47% <em>± 5%</em></span></div></div>`;
  return `<div class="m-scene sf">${win('x.com/home', feed)}${card}</div>`;
}
function sniffCard(h) {
  const checks = [['Posting rhythm', 'bad', 'Red flag', '170 posts a day since 2023, no quiet hours'], ['Real reach per post', 'watch', 'Watch', 'Views are 0.4% of followers (healthy: ~4.6%)'], ['Engagement rate', 'bad', 'Red flag', '0.08% of views (X norm: ~1%)'], ['Who replies', 'bad', 'Red flag', 'The same 6 accounts under every post'], ['Newest followers', 'watch', 'Watch', '41% fake among the newest 200']];
  return `<div class="m-scene sf solo"><div class="m-audit wide"><div class="m-ah"><span class="m-av a3">GG</span><div><b>Growth Guru</b><small>@growthguru · 15.2K followers</small></div>${h.mascot('sniff')}</div>
  <div class="m-hero2"><div class="m-big"><b>28</b><small>/100</small></div><div><span class="m-verd fake">Mostly fake</span><span class="m-book no"><i></i>Don’t book</span></div></div>
  <ul class="m-checks">${checks.map(([n, k, s, t]) => `<li class="${k}"><b>${n}</b><em>${s}</em><small>${t}</small></li>`).join('')}</ul>
  <div class="m-proof"><b>The proof</b><p>A follower farm: 14 of the 16 suspicious followers checked all follow the same 212 accounts, which normal followers don’t.</p><p class="hs">@jiolkm88213 @wwq_2291 @kp_bot77 @nnzz102</p></div></div></div>`;
}

// ---------- Pyre
function pyreHero(h) {
  const bars = [['GM / GN', 31], ['Small talk', 22], ['Hype', 14], ['Templates', 9], ['Links', 5], ['Kept', 16]];
  return `<div class="m-scene py"><div class="m-app"><aside class="m-pside">${h.mascot('pyre')}<b>PYRE</b><span class="on">Diagnosis</span><span>Explorer</span><span>Triage</span><span>Burn</span><span>Coach</span></aside>
  <div class="m-pmain"><small class="m-k">@yourhandle · 306,987 replies</small><div class="m-kpis"><div><b>84%</b><small>noise</small></div><div><b>257,869</b><small>to burn</small></div><div class="q"><b>20 → 81</b><small>quality index</small></div></div>
  <div class="m-bars">${bars.map(([n, v]) => `<div class="m-hb"><span>${n}</span><svg viewBox="0 0 100 8" preserveAspectRatio="none"><rect width="${(v / 31) * 100}" height="8" rx="4" class="${n === 'Kept' ? 'k' : ''}"/></svg><em>${v}%</em></div>`).join('')}</div>
  <div class="m-words"><small>Pyre Brain learned that these signal noise:</small><span>gm</span><span>goodnight</span><span>gmski</span><span>wesh</span><span>lfg</span><span>🔥🔥</span><span>this</span></div></div></div></div>`;
}
function pyreBurn(h) {
  const log = [['deleted', '“gm fam”', '1754…3321'], ['deleted', '“lol facts”', '1752…0918'], ['kept', '“here’s the full breakdown of…” · 41 likes', '1749…8810'], ['deleted', '“🔥🔥🔥”', '1748…1205']];
  return `<div class="m-scene py solo"><div class="m-card wide dark"><div class="m-ch">${h.mascot('pyre')}<div><b>Torch</b><small><i class="m-dot on"></i>Burn in progress · method API</small></div></div>
  <div class="m-burn"><b>12,480</b><small>of 257,869 burned · 600 / hour · Balanced pace</small><span class="m-bar fire"><i class="w05"></i></span></div>
  <ul class="m-log">${log.map(([r, t, id]) => `<li class="${r}">${ic(r === 'kept' ? 'shield' : 'flame')}<span>${t}</span><em>${id}</em></li>`).join('')}</ul>
  <div class="m-rule"><span>Autopilot burns only when</span><b>score ≥ 70</b><b>rules ≥ 55</b><b>model ≥ 60%</b></div></div></div>`;
}

export const MOCKS = {
  'aurora-hero': auroraHero,
  'aurora-drafts': auroraDrafts,
  'aurora-settings': auroraSettings,
  'flock-hero': flockHero,
  'flock-pills': flockPills,
  'snip-hero': snipHero,
  'snip-fakes': snipFakes,
  'sniff-hero': sniffHero,
  'sniff-card': sniffCard,
  'pyre-hero': pyreHero,
  'pyre-burn': pyreBurn,
};
