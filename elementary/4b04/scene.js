// 四下第四課〈阿里棒棒〉的插圖：n 從 0 到 5，學完一組就多一些變化。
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
  const water = (y, f, k = '#fff') => r(0, y, 800, 320 - y, f) + each([[60, 14], [220, 34], [400, 16], [560, 40], [700, 20], [130, 60], [330, 62], [650, 66]], (x, d) => y + d < 312 ? l(`M${x} ${y + d}q14-7 28 0t28 0`, k, 3, .55) : '');
  const gull = (x, y, s = 1, k = '#fff') => g(x, y, s, l('M-18-6q10-8 18 4 8-12 18-4', k, 3.5));
  const heart = (x, y, s = 1, f = '#ef6b7b') => g(x, y, s, p('M0 14q-24-16-18-28 8-10 18 2 10-12 18-2 6 12-18 28z', f));
  const man = (x, y, s = 1, o = {}) => { const { shirt = '#e07a4f', pants = '#3f5573', hair = '#2b2530', skin = '#f3cda6', L = [-26, -38], R = [26, -38] } = o, b = o.robe || o.dress; return g(x, y, s,
    (o.long ? p('M-19-96q-6 34 2 46h34q8-12 2-46z', hair) : '') + (o.sit ? l('M-8-30q2 14 18 14v14M6-30q14 0 20 14v14', b || pants, 11) : b ? '' : l('M-8-32V-3M8-32V-3', pants, 11) + l('M-10-1h-5M10-1h5', '#33302f', 6)) +
    (b ? p(o.robe ? 'M-14-72h28l12 70h-52z' : 'M-13-72h26l14 48h-54z', b) + (o.dress ? l('M-7-24V-2M7-24V-2', skin, 7) + l('M-9-1h-3M9-1h3', '#33302f', 6) : '') : r(-16, -74, 32, 46, shirt, 10)) + l(`M-13-66L${L.join(' ')}M13-66L${R.join(' ')}`, b || shirt, 9) + c(...L, 5, skin) + c(...R, 5, skin) +
    c(0, -92, 18, skin) + p('M-19-92q0-20 19-20t19 20q-6-9-19-9t-19 9z', hair) + (o.bun ? c(0, -115, 7, hair) : '') + (o.cap ? p('M-20-96q0-20 20-20t20 20h12v5h-52z', o.cap) : '') + (o.old ? p('M-9-82q9 6 18 0-1 18-9 22-8-4-9-22z', '#f4f1ea') : '') +
    c(-6, -90, 2.3, '#23242c') + c(7, -90, 2.3, '#23242c') + l(o.sad ? 'M-4-80q5-5 10 0' : 'M-4-83q5 5 10 0', '#a03f36', 2.3)); };
  const say = ["清晨安靜的蘭嶼海邊", "海邊排好一艘艘拼板舟", "達悟勇士頭戴銀盔，對著大海召喚飛魚", "飛魚跳出海面，屋前掛著一串串飛魚", "族人在海邊歡聚", "夕陽下，豐收的海邊和飛躍的飛魚"][n];
  const sky = at(['#cbd8dc', '#e6eceb'], ['#9fd6ef', '#e6f6f7'], ['#8fcdec', '#fbeed0'], ['#7cc6ea', '#e2f5f8'], ['#ffc27d', '#ffeccb'], ['#ff9f68', '#ffe3ab']);
  const sea = at('#9db7bd', '#3f97bd', '#2f8ab8', '#2581b2', '#2c7da8', '#2b6f9e');
  const boat = (x, y, s) => g(x, y, s, p('M-64-44q8 34 28 40h72q20-6 28-40l-10 18q-14 12-54 12t-54-12z', '#f6f1e4') + p('M-56-24q16 14 56 14t56-14l-6 12q-14 16-50 16t-50-16z', '#b5362b') + l('M-44-10l8 7 8-7 8 7 8-7 8 7 8-7 8 7 8-7 8 7 8-7', '#f6f1e4', 2.5) + each([-54, 54], x => c(x, -30, 5, '#23242c') + c(x, -30, 2, '#fff')));
  const ff = (x, y, s, a = -14) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` + p('M-34 0q26-14 60-2 6 2 8 4-28 14-68 2z', '#5f8fb8') + p('M-30 2q24 8 58 2-26 10-58-2z', '#eaf4f8') + p('M4-4q-10-26-34-30 4 20 18 32zM6 2q-8 16-24 20 2-12 12-22z', '#cfe6f2') + p('M-34 0l-16-12 6 14-4 12z', '#4c7aa3') + c(24, -1, 2.6, '#16202b') + '</g>';
  const helm = (x, y) => g(x, y, 1, p('M-20 6L0-44 20 6z', '#d9dfe4') + l('M-15-6h30M-10-18h20M-5-30h10', '#9aa7b0', 2.5) + r(-9, 2, 6, 5, '#33393f') + r(3, 2, 6, 5, '#33393f'));
  const taoman = (x, y, s, o) => g(x, y, s, man(0, 0, 1, { shirt: '#eef1f2', pants: '#3a5f8a', skin: '#d99e6c', ...o }) + r(-16, -58, 32, 5, '#2f5d8c') + r(-16, -46, 32, 5, '#2f5d8c'));
  const hen = (x, y) => g(x, y, .8, el(0, 0, 17, 12, '#a8452a') + p('M-14-2q-16-14-10-24 10 4 16 16z', '#3a2a55') + c(15, -12, 8, '#c25a34') + p('M10-20l4-7 4 5 5-4-1 8z', '#e23b32') + p('M22-12l8 3-8 3z', '#ffb02e') + c(17, -13, 1.6, '#111'));
  const rackx = g(660, 262, 1, l('M-90 0V-70M90 0V-70M-96-68H96', '#7a5236', 6) + each([-72, -48, -24, 0, 24, 48, 72], x => l(`M${x}-68v12`, '#7a5236', 2) + p(`M${x}-56q11 16 0 36-11-20 0-36zM${x}-22l-7 10h14z`, '#6f98b8')));
  const draw = (n > 3 ? sun(620, 128, 42, '#fff0b8') : on(1, sun(690, 60, 30))) + cloud(160, 52, .9) + cloud(420, 40, .7) + p('M0 182q40-62 92-66 44-34 84 6 60 20 84 60z', at('#8ba39a', '#4d9470', '#458c69', '#3f8762', '#5b7f5a', '#54714f')) + water(178, sea) + on(3, ff(380, 150, 1) + ff(470, 126, .85, -20) + ff(300, 172, .75, -8)) + on(5, ff(540, 162, .95, -10) + ff(230, 128, .8, -24)) + p('M0 262q180-26 400-10t400-16v84H0z', at('#c6c4b4', '#ead7a6', '#ecd9a8', '#ecd9a8', '#e6c48c', '#dfb77c')) + on(1, boat(120, 294, .9) + boat(270, 300, .9) + on(2, '', boat(420, 300, .9)))
   + on(2, taoman(430, 304, 1, { L: [-26, -100], R: [26, -100] }) + helm(430, 208) + hen(430, 178)) + on(3, rackx) + on(4, taoman(520, 306, .9, { R: [30, -80] }) + man(568, 308, .62, { shirt: '#e0a04a', skin: '#d99e6c', L: [-24, -94] }) + man(612, 308, .85, { dress: '#c94f4f', long: 1, skin: '#d99e6c' })) + on(5, heart(566, 214, .7) + gull(340, 80, .8, '#fff') + gull(390, 96, .6, '#fff'));
  return `<svg class="scene" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="〈阿里棒棒〉插圖：${say}"><defs><linearGradient id="sky4b04" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="800" height="320" fill="url(#sky4b04)"/>${draw}</svg>`;
}
