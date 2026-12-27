// 五下第一課〈鵝鑾鼻詩〉的插圖：n 從 0 到 5，學完一組就多一些變化。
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
  const moon = (x, y, q = 32) => c(x, y, q * 1.7, '#fff6d0', .16) + c(x, y, q, '#fff3c2');
  const stars = () => each([[70, 40], [160, 74], [250, 30], [350, 58], [460, 36], [560, 80], [640, 28], [720, 54], [770, 110], [30, 104]], (x, y) => c(x, y, 2.4, '#fff', .85));
  const cloud = (x, y, s = 1, f = '#fff', o = .9) => g(x, y, s, `<g opacity="${o}">` + c(-26, 0, 18, f) + c(0, -10, 24, f) + c(28, -2, 19, f) + r(-44, 0, 90, 18, f, 9) + '</g>');
  const house = (x, y, s = 1, w = '#f4e6cc', f = '#b5553f', win = '#8fc4dd') => g(x, y, s, r(-46, -56, 92, 56, w) + p('M-58-54L0-98l58 44z', f) + r(-10, -34, 20, 34, '#8a5a3a', 2) + r(-36, -42, 18, 18, win, 2) + r(18, -42, 18, 18, win, 2));
  const gull = (x, y, s = 1, k = '#fff') => g(x, y, s, l('M-18-6q10-8 18 4 8-12 18-4', k, 3.5));
  const note = (x, y, s = 1, f = '#5b4a8a') => g(x, y, s, el(0, 0, 7, 5, f) + l('M6-1v-26q10 2 12 12', f, 3));
  const man = (x, y, s = 1, o = {}) => { const { shirt = '#e07a4f', pants = '#3f5573', hair = '#2b2530', skin = '#f3cda6', L = [-26, -38], R = [26, -38] } = o, b = o.robe || o.dress; return g(x, y, s,
    (o.long ? p('M-19-96q-6 34 2 46h34q8-12 2-46z', hair) : '') + (o.sit ? l('M-8-30q2 14 18 14v14M6-30q14 0 20 14v14', b || pants, 11) : b ? '' : l('M-8-32V-3M8-32V-3', pants, 11) + l('M-10-1h-5M10-1h5', '#33302f', 6)) +
    (b ? p(o.robe ? 'M-14-72h28l12 70h-52z' : 'M-13-72h26l14 48h-54z', b) + (o.dress ? l('M-7-24V-2M7-24V-2', skin, 7) + l('M-9-1h-3M9-1h3', '#33302f', 6) : '') : r(-16, -74, 32, 46, shirt, 10)) + l(`M-13-66L${L.join(' ')}M13-66L${R.join(' ')}`, b || shirt, 9) + c(...L, 5, skin) + c(...R, 5, skin) +
    c(0, -92, 18, skin) + p('M-19-92q0-20 19-20t19 20q-6-9-19-9t-19 9z', hair) + (o.bun ? c(0, -115, 7, hair) : '') + (o.cap ? p('M-20-96q0-20 20-20t20 20h12v5h-52z', o.cap) : '') + (o.old ? p('M-9-82q9 6 18 0-1 18-9 22-8-4-9-22z', '#f4f1ea') : '') +
    c(-6, -90, 2.3, '#23242c') + c(7, -90, 2.3, '#23242c') + l(o.sad ? 'M-4-80q5-5 10 0' : 'M-4-83q5 5 10 0', '#a03f36', 2.3)); };
  const say = ["臺灣的最南方，天還沒亮", "白天到了，燈塔站在海岬上", "海浪湧來，海面看不到邊", "田園、工廠和煙囪出現在平原上", "傍晚，燈塔亮起，遊客望著大海", "燈塔的光照亮海面，滿天都是星星"][n];
  const sky = at(['#c9ced4', '#e3e5e6'], ['#8fd0ee', '#eaf7f8'], ['#7ec6ea', '#e6f6f6'], ['#8accec', '#fdf4d8'], ['#ff9d6a', '#ffdf9e'], ['#1a2a55', '#4a5f96']);
  const sea = at('#a9b6bd', '#3f9ac4', '#3389b8', '#3f9ac4', '#4f7fa8', '#23406e'), grass0 = at('#a9b0a6', '#7fbf6a', '#77ba64', '#7fbf6a', '#8fa35a', '#3f6650');
  const beam = o => p('M600 74L0 20v90z', '#ffe9a0', o) + p('M616 74L800 40v66z', '#ffe9a0', o);
  const tower = g(608, 210, 1, p('M-24 0L-17-106h34L24 0z', '#fff') + p('M4 0L3-106h14L24 0z', '#d9dfe4') + r(-23, -114, 46, 9, at('#8d949a', '#33414e')) + r(-12, -142, 24, 28, n > 3 ? '#ffe08a' : at('#b9c0c4', '#bfe0ea')) + l('M-12-142v28M0-142v28M12-142v28', '#33414e', 2.4) + p('M-17-142q17-24 34 0z', at('#8d949a', '#33414e')) + r(-5, -26, 10, 26, '#6b7a86', 3) + r(-4, -76, 8, 12, '#6b7a86', 3)) + r(652, 176, 70, 36, '#fff') + p('M644 178l43-20 43 20z', at('#a49c98', '#c9604a')) + r(664, 188, 14, 12, '#8fb6c6') + r(696, 188, 14, 24, '#6b7a86');
  const wave = (x, y, s, o = 1) => g(x, y, s, p('M-60 0q14-34 44-30 26 4 18 22-6 8-14 0 6-10-4-12-20-2-24 20z', '#fff', o) + p('M-60 0q30-8 80 0z', '#d9f1f6', o));
  const draw = (n < 3 ? on(1, sun(120, 66, 32)) : n === 3 ? sun(120, 66, 30) : n === 4 ? sun(170, 176, 34, '#fff0b0') : moon(130, 66, 26) + stars(20)) + (n > 0 && n < 4 ? cloud(300, 56) + cloud(470, 40, .7) : '')
   + on(5, beam(.32)) + (n === 4 ? beam(.16) : '') + r(0, 176, 800, 150, sea) + (n === 4 ? el(170, 184, 70, 8, '#fff0b0', .7) : '') + each([[60, 200], [200, 214], [340, 196], [120, 236], [290, 246], [30, 262], [420, 226]], (x, y) => l(`M${x} ${y}q14-8 28 0t28 0`, '#fff', 2.6, n === 5 ? .3 : .55))
   + p('M800 200q-60-10-120 0-90-4-160 14-70 20-90 60-20 30-70 50h440z', grass0) + p('M430 274q-20 30-70 50h90q10-30-20-50z', at('#8f938f', '#a38a6a', '#a38a6a', '#a38a6a', '#8a6f5a', '#3a4450')) + tower
   + on(2, wave(300, 276, 1) + wave(180, 300, 1.2) + wave(380, 306, .8) + (n < 5 ? gull(240, 110, 1, '#fff') + gull(290, 90, .8, '#fff') + gull(380, 124, .7, '#fff') : ''))
   + on(3, p('M0 262q90-40 210-22 60 10 100 38l10 50H0z', at('', '', '', '#a9cf6e', '#a08f55', '#35584a')) + each([0, 1, 2, 3], i => l(`M${10 + i * 6} ${276 + i * 12}q80-22 ${180 + i * 14} 0`, at('', '', '', '#6fae4c', '#7c7040', '#28463c'), 4)) + g(80, 248, .9, r(-34, -26, 70, 26, '#b9c0c6') + r(-26, -66, 11, 42, '#4a5158') + r(-4, -58, 11, 34, '#4a5158') + r(-26, -18, 12, 9, n > 3 ? '#ffd86a' : '#e6eef2') + r(-4, -18, 12, 9, n > 3 ? '#ffd86a' : '#e6eef2') + r(18, -18, 12, 9, n > 3 ? '#ffd86a' : '#e6eef2') + each([[-20, -78, 9], [-10, -90, 12], [4, -72, 9], [14, -84, 11]], (x, y, s) => c(x, y, s, '#fff', .55))) + house(188, 246, .55))
   + on(4, man(520, 284, .8, { shirt: '#e2694c', L: [-24, -88] }) + man(470, 296, .8, { dress: '#4a8ab0', long: 1 })) + on(1, n < 4 ? man(510, 286, .8, { shirt: '#5a6fa8', cap: '#d9b36a', R: [18, -40] }) : '') + on(5, note(250, 210, 1, '#ffe08a') + note(330, 180, .8, '#ffe08a') + note(400, 214, .9, '#ffe08a') + man(570, 292, .8, { shirt: '#5aa36a' }));
  return `<svg class="scene" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="〈鵝鑾鼻詩〉插圖：${say}"><defs><linearGradient id="sky5b01" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="800" height="320" fill="url(#sky5b01)"/>${draw}</svg>`;
}
