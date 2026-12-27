// 四下第十一課〈最後一片葉子〉的插圖：n 從 0 到 5，學完一組就多一些變化。
function lessonScene(n) {
  const on = (k, a, b = '') => n >= k ? a : b, to = (k, a) => n < k ? a : '', at = (...a) => a[Math.min(n, a.length - 1)];
  const g = (x, y, s, t, o = '') => `<g transform="translate(${x} ${y}) scale(${s})"${o}>${t}</g>`;
  const c = (x, y, r, f, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const el = (x, y, a, b, f, o = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const r = (x, y, w, h, f, q = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`;
  const p = (d, f, o = 1) => `<path d="${d}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const l = (d, k, w = 3, o = 1) => `<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const each = (a, f) => a.map((v, i) => Array.isArray(v) ? f(...v, i) : f(v, i)).join('');
  const flower = (x, y, s = 1, f = '#ff8fa3', m = '#ffd84f') => g(x, y, s, l('M0 0V-20', '#4c8a4f', 3) + each([0, 72, 144, 216, 288], a => `<circle cx="0" cy="-34" r="6.500" fill="${f}" transform="rotate(${a} 0 -27)"/>`) + c(0, -27, 5, m));
  const heart = (x, y, s = 1, f = '#ef6b7b') => g(x, y, s, p('M0 14q-24-16-18-28 8-10 18 2 10-12 18-2 6 12-18 28z', f));
  const spark = (x, y, s = 1, f = '#ffe27a') => g(x, y, s, p('M0-14q2 12 14 14-12 2-14 14-2-12-14-14 12-2 14-14z', f));
  const man = (x, y, s = 1, o = {}) => { const { shirt = '#e07a4f', pants = '#3f5573', hair = '#2b2530', skin = '#f3cda6', L = [-26, -38], R = [26, -38] } = o, b = o.robe || o.dress; return g(x, y, s,
    (o.long ? p('M-19-96q-6 34 2 46h34q8-12 2-46z', hair) : '') + (o.sit ? l('M-8-30q2 14 18 14v14M6-30q14 0 20 14v14', b || pants, 11) : b ? '' : l('M-8-32V-3M8-32V-3', pants, 11) + l('M-10-1h-5M10-1h5', '#33302f', 6)) +
    (b ? p(o.robe ? 'M-14-72h28l12 70h-52z' : 'M-13-72h26l14 48h-54z', b) + (o.dress ? l('M-7-24V-2M7-24V-2', skin, 7) + l('M-9-1h-3M9-1h3', '#33302f', 6) : '') : r(-16, -74, 32, 46, shirt, 10)) + l(`M-13-66L${L.join(' ')}M13-66L${R.join(' ')}`, b || shirt, 9) + c(...L, 5, skin) + c(...R, 5, skin) +
    c(0, -92, 18, skin) + p('M-19-92q0-20 19-20t19 20q-6-9-19-9t-19 9z', hair) + (o.bun ? c(0, -115, 7, hair) : '') + (o.cap ? p('M-20-96q0-20 20-20t20 20h12v5h-52z', o.cap) : '') + (o.old ? p('M-9-82q9 6 18 0-1 18-9 22-8-4-9-22z', '#f4f1ea') : '') +
    c(-6, -90, 2.3, '#23242c') + c(7, -90, 2.3, '#23242c') + l(o.sad ? 'M-4-80q5-5 10 0' : 'M-4-83q5 5 10 0', '#a03f36', 2.3)); };
  const say = ["冬天的窗外，剩下幾片葉子", "冬天到了，兩個人住在頂樓畫室", "喬安躺在床上，望著窗外的葉子", "風雨交加的夜晚，牆邊有一盞燈", "雨停了，最後一片葉子還在牆上", "春天的陽光照進來，喬安好起來了"][n];
  const sky = at(['#d3d2cd', '#e6e4de'], ['#cfd9de', '#eceae2'], ['#b9c6cf', '#dfe0dc'], ['#26324a', '#43506a'], ['#bfe0ea', '#fdf1d6'], ['#a7dcf0', '#fff3cf']);
  const ivy = (x, y, s, f, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` + p('M0 12c-4-6-16-4-17-10l7-5-5-11 11 2 4-12 4 12 11-2-5 11 7 5c-1 6-13 4-17 10z', f) + l('M0 12v-22', '#fff', 1.4, .5) + '</g>';
  const wallc = at('#c9b8ae', '#b9735a', '#a8695a', '#4c3a44', '#bd7760', '#c98468'), lit = n === 3;
  const spots = [[332, 86, -10], [388, 66, 12], [446, 104, 20], [360, 140, -24], [474, 60, -6]];
  const wall = r(290, 40, 220, 200, wallc) + each([...Array(10).keys()], i => l(`M290 ${60 + i * 20}h220`, '#fff', 1.6, .28) + each([...Array(6).keys()], j => l(`M${300 + j * 40 + (i % 2) * 20} ${40 + i * 20}v20`, '#fff', 1.6, .28)))
   + l('M400 240q-10-50 14-90t-30-104M408 170q-40-10-60-50M412 150q40-20 50-70M396 110q-30-20-28-60', at('#8f8778', '#6f5a40', '#6f5a40', '#2f2a30', '#6f5a40', '#6f5a40'), 4)
   + each(n < 2 ? spots : n === 2 ? spots.slice(1, 4) : [], (x, y, a) => ivy(x, y, 1.1, n ? '#5f9a58' : '#9aa38c', a)) + on(3, ivy(424, 128, 1.35, n === 3 ? '#4f8a58' : '#3f9a4f', 8))
   + on(5, each([[330, 180], [364, 90], [470, 84], [446, 186], [384, 56]], (x, y, i) => ivy(x, y, .8, '#8fcf6a', i * 30 - 40)))
   + (lit ? el(424, 140, 74, 66, '#ffe08a', .28) + l('M352 244L386 96M384 244L412 96', '#caa06a', 6) + each([0, 1, 2, 3, 4, 5, 6], i => l(`M${357 + i * 4.6} ${222 - i * 20}h30`, '#caa06a', 5)) + man(392, 190, .62, { shirt: '#5a6a8a', old: 1, cap: '#6a4a3a', R: [26, -92] }) + g(478, 214, 1, r(-8, -20, 16, 20, '#ffd86a', 3) + l('M-8-20q8-12 16 0', '#e8e0c8', 3)) + each([...Array(26).keys()], i => l(`M${296 + (i * 37) % 210} ${46 + (i * 53) % 180}l-9 20`, '#bcd0e6', 2.4, .75)) : '')
   + on(4, l('M290 40h220', '#fff', 2, .5));
  const glass = r(290, 40, 220, 200, 'none') + g(0, 0, 1, r(280, 30, 240, 12, '#efe6d6') + r(280, 236, 240, 14, '#efe6d6') + r(280, 30, 12, 220, '#efe6d6') + r(508, 30, 12, 220, '#efe6d6') + r(396, 40, 7, 198, '#efe6d6', 0, on(3, '', 1) || 0));
  const room = at('#d9d3cb', '#ead9bf', '#d6cdbf', '#4a4452', '#f0dfc2', '#f7e7c8');
  const cur = n > 0 ? p('M262 24h50q-4 110-40 226h-30q24-110 20-226zM538 24h-50q4 110 40 226h30q-24-110-20-226z', at('', '#d98a6a', '#b88a7a', '#5f4a5a', '#e39a72', '#f0a878')) : '';
  const easel = (x, y, s, pic) => g(x, y, s, l('M-34 0L0-130 34 0M-26-44h52', '#8a5f3a', 6) + r(-38, -118, 76, 62, '#fff', 2) + pic);
  const bed = (o) => r(560, 236, 220, 40, '#8a5f3a', 5) + r(764, 170, 14, 110, '#6f4a2e', 4) + r(560, 216, 206, 30, '#fff', 8) + el(730, 212, 36, 15, '#f4efe4') + o;
  const draw = r(0, 0, 290, 260, room) + r(510, 0, 290, 260, room) + r(280, 0, 240, 34, room) + r(280, 240, 240, 30, room) + wall + glass + cur + r(0, 256, 800, 70, at('#b8aca0', '#b98a5e', '#a07a58', '#3a3240', '#b98a5e', '#c49668'))
   + easel(110, 272, 1, on(1, p('M-30-66q14-30 28-12 10-20 32 12z', '#8fc2a0') + c(18, -104, 7, '#f2c14e')))
   + (n === 1 ? man(200, 282, .95, { dress: '#4a86b0', long: 1, L: [-26, -78] }) + man(640, 282, .95, { dress: '#d9776a', bun: 1, R: [22, -80] }) + easel(720, 272, .9, c(0, -88, 16, '#e8a0a8') + l('M0-72v14', '#5f9a58', 4)) : '')
   + on(2, n < 5 ? bed(c(724, 194, 19, n === 4 ? '#f3cda6' : '#f0d8c4') + p('M705 196q-2-26 20-26t20 22q4 16-6 22 4-22-10-26-14 0-24 8z', '#7a4a34') + c(717, 196, 2, '#333') + (n === 4 ? l('M712 203q5 5 10 0', '#a03f36', 2) : l('M713 205h8', '#a03f36', 2)) + p('M560 246v-26q70-22 150-6v32z', at('', '', '#8fa9c4', '#4f6484', '#f0b07a', ''))) : '')
   + (n === 2 || n === 3 ? man(610, 284, .92, { dress: n === 3 ? '#35506a' : '#4a86b0', long: 1, sad: 1, R: [24, -62] }) : '') + (n === 4 ? man(230, 284, .95, { dress: '#4a86b0', long: 1, R: [28, -92] }) + spark(470, 90, 1) : '')
   + on(5, bed(p('M560 246v-20q100-14 200 0v20z', '#f0b07a')) + man(600, 286, 1, { dress: '#d9776a', bun: 1, L: [-28, -84] }) + man(210, 286, 1, { dress: '#4a86b0', long: 1, R: [26, -84] }) + heart(560, 130, .8) + spark(480, 70, .9) + flower(720, 292, 1, '#f2c14e') + flower(746, 294, .8, '#e8708a'));
  return `<svg class="scene" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="〈最後一片葉子〉插圖：${say}"><defs><linearGradient id="sky4b11" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="800" height="320" fill="url(#sky4b11)"/>${draw}</svg>`;
}
