// 四下第十二課〈閱讀課〉的插圖：n 從 0 到 5，學完一組就多一些變化。
function lessonScene(n) {
  const on = (k, a, b = '') => n >= k ? a : b, to = (k, a) => n < k ? a : '', at = (...a) => a[Math.min(n, a.length - 1)];
  const g = (x, y, s, t, o = '') => `<g transform="translate(${x} ${y}) scale(${s})"${o}>${t}</g>`;
  const c = (x, y, r, f, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const el = (x, y, a, b, f, o = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const r = (x, y, w, h, f, q = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`;
  const p = (d, f, o = 1) => `<path d="${d}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const l = (d, k, w = 3, o = 1) => `<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const each = (a, f) => a.map((v, i) => Array.isArray(v) ? f(...v, i) : f(v, i)).join('');
  const book = (x, y, s = 1, f = '#c9584a') => g(x, y, s, p('M-40 8q20-10 40 0 20-10 40 0v-32q-20-10-40 0-20-10-40 0z', f) + p('M-36 3q18-9 36 0 18-9 36 0v-30q-18-9-36 0-18-9-36 0z', '#fffdf5') + l('M0 2v-28M-29-20q12-4 22 0M-29-11q12-4 22 0M7-20q12-4 22 0M7-11q12-4 22 0', '#b9ad95', 2));
  const heart = (x, y, s = 1, f = '#ef6b7b') => g(x, y, s, p('M0 14q-24-16-18-28 8-10 18 2 10-12 18-2 6 12-18 28z', f));
  const spark = (x, y, s = 1, f = '#ffe27a') => g(x, y, s, p('M0-14q2 12 14 14-12 2-14 14-2-12-14-14 12-2 14-14z', f));
  const bubble = (x, y, w, h, t = '', f = '#fff') => r(x, y, w, h, f, 14) + p(`M${x + 22} ${y + h - 2}l-4 18 20-18z`, f) + t;
  const man = (x, y, s = 1, o = {}) => { const { shirt = '#e07a4f', pants = '#3f5573', hair = '#2b2530', skin = '#f3cda6', L = [-26, -38], R = [26, -38] } = o, b = o.robe || o.dress; return g(x, y, s,
    (o.long ? p('M-19-96q-6 34 2 46h34q8-12 2-46z', hair) : '') + (o.sit ? l('M-8-30q2 14 18 14v14M6-30q14 0 20 14v14', b || pants, 11) : b ? '' : l('M-8-32V-3M8-32V-3', pants, 11) + l('M-10-1h-5M10-1h5', '#33302f', 6)) +
    (b ? p(o.robe ? 'M-14-72h28l12 70h-52z' : 'M-13-72h26l14 48h-54z', b) + (o.dress ? l('M-7-24V-2M7-24V-2', skin, 7) + l('M-9-1h-3M9-1h3', '#33302f', 6) : '') : r(-16, -74, 32, 46, shirt, 10)) + l(`M-13-66L${L.join(' ')}M13-66L${R.join(' ')}`, b || shirt, 9) + c(...L, 5, skin) + c(...R, 5, skin) +
    c(0, -92, 18, skin) + p('M-19-92q0-20 19-20t19 20q-6-9-19-9t-19 9z', hair) + (o.bun ? c(0, -115, 7, hair) : '') + (o.cap ? p('M-20-96q0-20 20-20t20 20h12v5h-52z', o.cap) : '') + (o.old ? p('M-9-82q9 6 18 0-1 18-9 22-8-4-9-22z', '#f4f1ea') : '') +
    c(-6, -90, 2.3, '#23242c') + c(7, -90, 2.3, '#23242c') + l(o.sad ? 'M-4-80q5-5 10 0' : 'M-4-83q5 5 10 0', '#a03f36', 2.3)); };
  const say = ["安靜的教室，布告欄還是空的", "老師拿著書，問大家一個問題", "大家熱烈的舉手發言", "老師給大家一個小任務", "布告欄慢慢貼滿心得報告", "貼滿心得，也貼滿了溫暖"][n];
  const sky = at(['#d8d5dc', '#e6e3e8'], ['#e3ecf2', '#f3efe6'], ['#dcebf2', '#f7f0df'], ['#dcebf2', '#f8f0dc'], ['#fbe8c8', '#fdf4e2'], ['#ffe2b8', '#fff3da']);
  const board = n < 4 ? r(230, 44, 340, 128, '#a87b4a', 6) + r(240, 54, 320, 108, at('#8d9a94', '#3f7a62', '#3f7a62', '#3f7a62')) + r(230, 170, 340, 8, '#8f6a42', 3) + on(1, l('M292 92q34-14 68 0v44q-34-14-68 0zM360 92q34-14 68 0v44q-34-14-68 0z', '#fff', 4, .85) + (n === 3 ? l('M456 90h80M456 112h80M456 134h50', '#ffe08a', 5) : l('M480 80q22-14 34 4 4 18-18 26v10M496 134v2', '#ffe08a', 6)))
   : r(200, 30, 400, 160, '#a87b4a', 8) + r(212, 42, 376, 136, '#e9c993') + each([...Array(n === 4 ? 6 : 12).keys()], i => { const x = 224 + (i % 6) * 60, y = 50 + Math.floor(i / 6) * 64; return `<g transform="rotate(${(i % 3 - 1) * 4} ${x + 24} ${y + 26})">` + r(x, y, 48, 54, ['#fff', '#fff3c4', '#dff0fa', '#fde0e4', '#e2f3dc', '#fff'][i % 6], 2) + l(`M${x + 8} ${y + 30}h32M${x + 8} ${y + 38}h32M${x + 8} ${y + 46}h20`, '#a9a4b4', 2.4) + c(x + 24, y + 4, 3.5, '#e2574c') + (i % 2 ? heart(x + 24, y + 20, .34) : leafy(x + 24, y + 20)) + '</g>'; });
  function leafy(x, y) { return p(`M${x} ${y + 9}q-13-9 0-20 13 11 0 20z`, '#4f9a58') }
  const win = x => r(x, 50, 120, 120, '#fff', 4) + r(x + 8, 58, 104, 104, at('#c8ced4', '#a9d8ee', '#a9d8ee', '#a9d8ee', '#ffd59a', '#ffbf86')) + el(x + 60, 158, 50, 22, at('#a9b5a8', '#8fc271', '#8fc271', '#8fc271', '#a8bf6a', '#a8bf6a'), .9) + r(x + 56, 58, 8, 104, '#fff') + r(x + 8, 106, 104, 7, '#fff');
  const desk = (x) => r(x - 34, 246, 68, 9, '#d6a368', 3) + r(x - 28, 255, 6, 38, '#9a7448') + r(x + 22, 255, 6, 38, '#9a7448');
  const kids = [[120, '#e8708a', 1], [240, '#4a90c0', 0], [360, '#f0a83c', 1], [480, '#5aa36a', 0], [600, '#8a6ac0', 1], [710, '#e2694c', 0]];
  const draw = win(56) + win(624) + board + r(0, 232, 800, 90, at('#b9b1ac', '#d9b98c')) + r(0, 226, 800, 7, at('#a59c98', '#b99468'))
   + on(1, n < 4 ? man(620, 236, .92, { dress: '#6a7fc0', bun: 1, L: [-26, -88] }) + g(592, 154, 1, r(-16, -20, 30, 24, '#4f9a58', 2) + r(-14, -18, 26, 20, '#6fba70', 2)) : '')
   + (n === 0 ? each(kids, x => desk(x)) + book(360, 244, .7) : n < 4 ? each(kids, (x, f, q, i) => man(x, 284, .72, Object.assign({ shirt: f, long: q }, n === 2 ? (i % 2 ? { R: [20, -90] } : { L: [-20, -90] }) : {})) + desk(x) + (n === 3 ? r(x - 16, 236, 32, 10, '#fff', 1) + l(`M${x + 6} 238l12-14`, '#e2574c', 3) : '')) : '')
   + (n === 2 ? bubble(80, 176, 70, 34) + heart(114, 192, .5) + bubble(420, 178, 70, 34) + p('M455 204q-14-10 0-22 14 12 0 22z', '#4f9a58') : '')
   + on(4, each(kids, (x, f, q, i) => man(x, 298, .9, { shirt: f, long: q, [i < 3 ? 'R' : 'L']: [i < 3 ? 24 : -24, -84] }))) + on(5, man(780 - 740 + 20, 296, 1, { dress: '#6a7fc0', bun: 1 }) + heart(180, 60, .7) + heart(620, 40, .6) + spark(170, 130, .8) + spark(628, 120, .8));
  return `<svg class="scene" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="〈閱讀課〉插圖：${say}"><defs><linearGradient id="sky4b12" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="800" height="320" fill="url(#sky4b12)"/>${draw}</svg>`;
}
