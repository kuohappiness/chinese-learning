// 四下第二課〈綠色魔法學校〉的插圖：n 從 0 到 5，學完一組就多一些變化。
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
  const ground = (y, f) => p(`M0 ${y}q200-22 400-6 200-18 400 4V320H0z`, f);
  const tree = (x, y, s = 1, f = '#4c9a5d', t = '#7a5236') => g(x, y, s, p('M-9 0q5-34 0-66h18q-5 32 0 66z', t) + c(-26, -78, 28, f) + c(26, -78, 28, f) + c(0, -104, 32, f) + c(0, -72, 28, f));
  const pine = (x, y, s = 1, f = '#3f7f56') => g(x, y, s, r(-5, -14, 10, 16, '#6b4a35') + p('M0-104l24 38h-12l22 32H18l20 24h-76l20-24h-16l22-32h-12z', f));
  const flower = (x, y, s = 1, f = '#ff8fa3', m = '#ffd84f') => g(x, y, s, l('M0 0V-20', '#4c8a4f', 3) + each([0, 72, 144, 216, 288], a => `<circle cx="0" cy="-34" r="6.500" fill="${f}" transform="rotate(${a} 0 -27)"/>`) + c(0, -27, 5, m));
  const fly = (x, y, s = 1, f = '#ffc94f') => g(x, y, s, p('M0 0q-20-22-22-4 0 12 22 6 22 6 22-6-2-18-22 4zM0 2q-14 4-10 14 6 6 10-10 4 16 10 10 4-10-10-14z', f) + l('M0-6v18', '#3b2b2b', 2.5));
  const heart = (x, y, s = 1, f = '#ef6b7b') => g(x, y, s, p('M0 14q-24-16-18-28 8-10 18 2 10-12 18-2 6 12-18 28z', f));
  const spark = (x, y, s = 1, f = '#ffe27a') => g(x, y, s, p('M0-14q2 12 14 14-12 2-14 14-2-12-14-14 12-2 14-14z', f));
  const man = (x, y, s = 1, o = {}) => { const { shirt = '#e07a4f', pants = '#3f5573', hair = '#2b2530', skin = '#f3cda6', L = [-26, -38], R = [26, -38] } = o, b = o.robe || o.dress; return g(x, y, s,
    (o.long ? p('M-19-96q-6 34 2 46h34q8-12 2-46z', hair) : '') + (o.sit ? l('M-8-30q2 14 18 14v14M6-30q14 0 20 14v14', b || pants, 11) : b ? '' : l('M-8-32V-3M8-32V-3', pants, 11) + l('M-10-1h-5M10-1h5', '#33302f', 6)) +
    (b ? p(o.robe ? 'M-14-72h28l12 70h-52z' : 'M-13-72h26l14 48h-54z', b) + (o.dress ? l('M-7-24V-2M7-24V-2', skin, 7) + l('M-9-1h-3M9-1h3', '#33302f', 6) : '') : r(-16, -74, 32, 46, shirt, 10)) + l(`M-13-66L${L.join(' ')}M13-66L${R.join(' ')}`, b || shirt, 9) + c(...L, 5, skin) + c(...R, 5, skin) +
    c(0, -92, 18, skin) + p('M-19-92q0-20 19-20t19 20q-6-9-19-9t-19 9z', hair) + (o.bun ? c(0, -115, 7, hair) : '') + (o.cap ? p('M-20-96q0-20 20-20t20 20h12v5h-52z', o.cap) : '') + (o.old ? p('M-9-82q9 6 18 0-1 18-9 22-8-4-9-22z', '#f4f1ea') : '') +
    c(-6, -90, 2.3, '#23242c') + c(7, -90, 2.3, '#23242c') + l(o.sad ? 'M-4-80q5-5 10 0' : 'M-4-83q5 5 10 0', '#a03f36', 2.3)); };
  const say = ["一棟灰色的房子", "房子刷上新顏色，旁邊長出大樹", "屋頂多了通風塔，熱空氣往上跑", "百葉門打開，涼風吹進屋裡", "屋頂有空中花園、瓢蟲和葉子形狀的太陽能板", "會呼吸的綠色房子，一家人開心參觀"][n];
  const sky = at(['#cdd5d6', '#e8ecea'], ['#a9d9ee', '#eef8f4'], ['#a2d6ee', '#eef8f0'], ['#9ad4ec', '#eefaf0'], ['#8fd0ee', '#f1fbea'], ['#84ccf0', '#fdf8dd']);
  const wall = at('#c3c6c4', '#f5e7c8'), roof = at('#9a9f9d', '#5a9b84');
  const wind = (x, y, s, k) => g(x, y, s, l('M0 0h60q16 0 16-12t-14-11M10 14h74q14 0 14 11t-12 10', k, 4, .85));
  const leaf = (x, y, s) => g(x, y, s, l('M0 34V6', '#4b7f56', 5) + p('M-46 4Q-20-34 46-26 34 10-6 14-32 16-46 4z', '#2f6f8f') + l('M-40 3Q0-8 42-24M-14-20l10 32M10-26l12 32', '#bfe4ee', 2));
  const slats = each([0, 1, 2, 3, 4], i => r(0, i * 17, 46, on(3, 7, 15), on(3, '#7fc0a8', '#9db0a8'), 2));
  const draw = on(1, sun(80, 64, 30)) + cloud(230, 54, .9) + cloud(610, 46, .8) + hills(210, at('#aab5ac', '#9cc58c'), 46) + ground(264, at('#a5ada4', '#7dbb68')) + on(1, tree(90, 272, 1.15) + tree(160, 280, .9, '#63ab64') + tree(720, 274, 1.2) + pine(660, 270, .9))
   + r(240, 130, 360, 146, wall, 6) + r(226, 118, 388, 18, roof, 6) + each([262, 520], x => each([150, 206], y => r(x, y, 56, 36, at('#8c9a9e', '#9fd4e6'), 4))) + g(346, 166, 1.1, slats) + g(400, 166, 1.1, slats) + g(470, 196, 1, p('M0 10q30 26 60 0l-8 26H8z', at('#a4a8a6', '#e08a4e')) + l('M30 8v-34', '#7a5a3c', 4) + p('M32-26l22 26H32z', '#fff'))
   + on(2, r(404, 34, 46, 86, '#d98b5f', 4) + r(396, 26, 62, 14, '#b9683f', 4) + each([[416, 20], [430, 6], [446, 18]], (x, y) => l(`M${x} ${y}q-8-8 0-16t0-14`, '#f0a070', 4, .8)))
   + on(3, wind(120, 210, .9, '#fff') + wind(196, 176, .7, '#dff4ff') + wind(620, 226, .7, '#fff')) + on(4, r(236, 106, 156, 14, '#6d9d4b', 4) + r(466, 106, 140, 14, '#6d9d4b', 4) + each([[250, '#ff8fa3'], [276, '#ffd24f'], [302, '#c58cf0'], [576, '#ff8fa3'], [594, '#ffb14f']], (x, f) => flower(x, 108, .8, f)) + leaf(350, 76, .9) + leaf(510, 76, .9) + g(518, 58, .9, el(0, 0, 10, 8, '#d8382f') + l('M0-8V8', '#3a1a18', 2) + c(-5, 0, 2, '#3a1a18') + c(5, 1, 2, '#3a1a18') + c(0, -9, 4, '#3a1a18')))
   + on(5, man(250, 304, .95, { shirt: '#4f83b5' }) + man(306, 306, .75, { shirt: '#f0b23c', R: [28, -96] }) + man(352, 306, .65, { dress: '#e8708a', long: 1, L: [-26, -90] }) + heart(420, 236, .8) + spark(640, 90, 1) + spark(190, 110, .8) + fly(560, 60, .9));
  return `<svg class="scene" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="〈綠色魔法學校〉插圖：${say}"><defs><linearGradient id="sky4b02" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="800" height="320" fill="url(#sky4b02)"/>${draw}</svg>`;
}
