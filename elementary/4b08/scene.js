// 四下第八課〈夢幻全壘打〉的插圖：n 從 0 到 5，學完一組就多一些變化。
function lessonScene(n) {
  const on = (k, a, b = '') => n >= k ? a : b, to = (k, a) => n < k ? a : '', at = (...a) => a[Math.min(n, a.length - 1)];
  const g = (x, y, s, t, o = '') => `<g transform="translate(${x} ${y}) scale(${s})"${o}>${t}</g>`;
  const c = (x, y, r, f, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const el = (x, y, a, b, f, o = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const r = (x, y, w, h, f, q = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`;
  const p = (d, f, o = 1) => `<path d="${d}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const l = (d, k, w = 3, o = 1) => `<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const each = (a, f) => a.map((v, i) => Array.isArray(v) ? f(...v, i) : f(v, i)).join('');
  const sun = (x, y, q = 34, f = '#ffe07a') => c(x, y, q * 1.7, f, .25) + c(x, y, q, f);
  const cloud = (x, y, s = 1, f = '#fff', o = .9) => g(x, y, s, `<g opacity="${o}">` + c(-26, 0, 18, f) + c(0, -10, 24, f) + c(28, -2, 19, f) + r(-44, 0, 90, 18, f, 9) + '</g>');
  const hills = (y, f, h = 60) => p(`M0 ${y}q100-${h} 210-${h * .3 | 0} 90-${h} 200 0 110-${h * .9 | 0} 200 4 100-${h * .8 | 0} 190 6V320H0z`, f);
  const heart = (x, y, s = 1, f = '#ef6b7b') => g(x, y, s, p('M0 14q-24-16-18-28 8-10 18 2 10-12 18-2 6 12-18 28z', f));
  const spark = (x, y, s = 1, f = '#ffe27a') => g(x, y, s, p('M0-14q2 12 14 14-12 2-14 14-2-12-14-14 12-2 14-14z', f));
  const man = (x, y, s = 1, o = {}) => { const { shirt = '#e07a4f', pants = '#3f5573', hair = '#2b2530', skin = '#f3cda6', L = [-26, -38], R = [26, -38] } = o, b = o.robe || o.dress; return g(x, y, s,
    (o.long ? p('M-19-96q-6 34 2 46h34q8-12 2-46z', hair) : '') + (o.sit ? l('M-8-30q2 14 18 14v14M6-30q14 0 20 14v14', b || pants, 11) : b ? '' : l('M-8-32V-3M8-32V-3', pants, 11) + l('M-10-1h-5M10-1h5', '#33302f', 6)) +
    (b ? p(o.robe ? 'M-14-72h28l12 70h-52z' : 'M-13-72h26l14 48h-54z', b) + (o.dress ? l('M-7-24V-2M7-24V-2', skin, 7) + l('M-9-1h-3M9-1h3', '#33302f', 6) : '') : r(-16, -74, 32, 46, shirt, 10)) + l(`M-13-66L${L.join(' ')}M13-66L${R.join(' ')}`, b || shirt, 9) + c(...L, 5, skin) + c(...R, 5, skin) +
    c(0, -92, 18, skin) + p('M-19-92q0-20 19-20t19 20q-6-9-19-9t-19 9z', hair) + (o.bun ? c(0, -115, 7, hair) : '') + (o.cap ? p('M-20-96q0-20 20-20t20 20h12v5h-52z', o.cap) : '') + (o.old ? p('M-9-82q9 6 18 0-1 18-9 22-8-4-9-22z', '#f4f1ea') : '') +
    c(-6, -90, 2.3, '#23242c') + c(7, -90, 2.3, '#23242c') + l(o.sad ? 'M-4-80q5-5 10 0' : 'M-4-83q5 5 10 0', '#a03f36', 2.3)); };
  const say = ["緊張安靜的球場", "我站上打擊區，祖母氣喘如牛的跑來", "球飛上天空，我往一壘衝", "我站在三壘，祖母插著腰等在本壘", "隊友大喊，我衝向本壘", "贏球了，隊友歡呼，祖母抓住我的耳朵"][n];
  const sky = at(['#cfd4d6', '#e8e6df'], ['#ffd08a', '#fff0cf'], ['#ffc27a', '#ffeec8'], ['#ffb26a', '#ffe6ba'], ['#ff9f63', '#ffe0b0'], ['#ff8f5e', '#ffd9a0']);
  const gr = at('#a5b09c', '#8dbd62', '#86b65c', '#83b058', '#7eaa55', '#7aa552');
  const base = (x, y, s) => g(x, y, s, p('M0-9l22 9-22 9-22-9z', '#fff'));
  const ball = (x, y, s = 1) => g(x, y, s, c(0, 0, 10, '#fff') + l('M-6-7q6 7 0 14M6-7q-6 7 0 14', '#d8473d', 1.8));
  const kid = (x, y, s, L, R) => man(x, y, s, { shirt: '#fff', pants: '#e9edf0', cap: '#2f6db0', L, R }) + g(x, y, s, r(-16, -52, 32, 5, '#2f6db0'));
  const granny = (x, y, s, L, R) => man(x, y, s, { robe: '#7a5a8c', hair: '#dcd8d0', bun: 1, sad: 1, L, R }) + g(x, y, s, l('M-10-98l7 3M11-98l-7 3', '#6b655c', 2.5) + el(0, -40, 15, 22, '#f2e6cf'));
  const mate = (x, y, s, f) => man(x, y, s, { shirt: '#fff', pants: '#e9edf0', cap: f, L: [-26, -100], R: [26, -100] });
  const draw = on(1, sun(690, 96, 40, '#ffe9a6')) + cloud(180, 54, .9, '#fff', .8) + cloud(480, 40, .7, '#fff', .8) + hills(180, at('#a9b1a6', '#a8b06a', '#9fa663', '#98995c', '#928f56', '#8c8550'), 44) + r(0, 190, 800, 24, at('#959e98', '#3a7f60')) + r(0, 212, 800, 108, gr) + p('M400 200l340 120H60z', at('#b9ad97', '#d8a268')) + p('M400 226l180 66H220z', gr)
   + base(400, 308, 1.2) + base(640, 270, .85) + base(400, 220, .6) + base(160, 270, .85) + l('M400 330L60 216M400 330L740 216', '#fff', 3, .8)
   + (n === 1 ? kid(340, 306, 1, [-30, -76], [-22, -84]) + g(318, 226, 1, `<g transform="rotate(-28)">${p('M-4 0l-3-62q0-10 7-10t7 10L4 0z', '#d6a25e')}</g>`) + granny(700, 304, .95, [-32, -66], [30, -80]) + l('M742 222h20M744 240h26M740 258h18', '#fff', 3, .8) + man(420, 236, .55, { shirt: '#c8573f', pants: '#dfe4e8', cap: '#8a2f22' }) : '')
   + (n === 2 ? kid(560, 296, 1, [-34, -62], [32, -76]) + granny(430, 306, .95, [-34, -86], [30, -92]) + ball(320, 60, 1.2) + l('M400 250Q360 120 326 72', '#fff', 3, .8) + l('M516 230h-22M512 250h-28M518 268h-18', '#fff', 3, .8) : '')
   + (n === 3 ? kid(170, 284, 1, [-28, -52], [26, -52]) + granny(400, 304, 1.05, [-30, -40], [34, -84]) + l('M196 176q6-14 14-4t-6 14v6M205 200v1', '#fff', 4) : '')
   + (n === 4 ? kid(300, 304, 1.05, [-34, -60], [34, -78]) + granny(420, 306, 1.05, [-30, -88], [34, -96]) + each([[560, '#2f6db0'], [610, '#d8473d'], [660, '#2f6db0'], [710, '#3f9a5f']], (x, f) => mate(x, 304, .7, f)) + l('M250 236h-24M246 256h-30M252 276h-20', '#fff', 3, .9) : '')
   + on(5, kid(384, 306, 1, [-26, -30], [22, -30]) + granny(438, 306, 1.05, [-34, -88], [30, -40]) + each([[70, '#3f9a5f'], [130, '#2f6db0'], [190, '#d8473d'], [250, '#2f6db0'], [560, '#2f6db0'], [620, '#d8473d'], [680, '#2f6db0'], [740, '#3f9a5f']], (x, f, i) => mate(x, 300 - (i % 2) * 10, .72, f)) + spark(330, 150, 1.3) + spark(500, 130, 1.1) + spark(410, 110, 1) + heart(480, 170, .7));
  return `<svg class="scene" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="〈夢幻全壘打〉插圖：${say}"><defs><linearGradient id="sky4b08" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="800" height="320" fill="url(#sky4b08)"/>${draw}</svg>`;
}
