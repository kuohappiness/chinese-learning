// 四下第七課〈棒球英雄夢〉的插圖：n 從 0 到 5，學完一組就多一些變化。
function lessonScene(n) {
  const on = (k, a, b = '') => n >= k ? a : b, to = (k, a) => n < k ? a : '', at = (...a) => a[Math.min(n, a.length - 1)];
  const g = (x, y, s, t, o = '') => `<g transform="translate(${x} ${y}) scale(${s})"${o}>${t}</g>`;
  const c = (x, y, r, f, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const r = (x, y, w, h, f, q = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`;
  const p = (d, f, o = 1) => `<path d="${d}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const l = (d, k, w = 3, o = 1) => `<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const each = (a, f) => a.map((v, i) => Array.isArray(v) ? f(...v, i) : f(v, i)).join('');
  const sun = (x, y, q = 34, f = '#ffe07a') => c(x, y, q * 1.7, f, .25) + c(x, y, q, f);
  const moon = (x, y, q = 32) => c(x, y, q * 1.7, '#fff6d0', .16) + c(x, y, q, '#fff3c2');
  const stars = () => each([[70, 40], [160, 74], [250, 30], [350, 58], [460, 36], [560, 80], [640, 28], [720, 54], [770, 110], [30, 104]], (x, y) => c(x, y, 2.4, '#fff', .85));
  const cloud = (x, y, s = 1, f = '#fff', o = .9) => g(x, y, s, `<g opacity="${o}">` + c(-26, 0, 18, f) + c(0, -10, 24, f) + c(28, -2, 19, f) + r(-44, 0, 90, 18, f, 9) + '</g>');
  const spark = (x, y, s = 1, f = '#ffe27a') => g(x, y, s, p('M0-14q2 12 14 14-12 2-14 14-2-12-14-14 12-2 14-14z', f));
  const man = (x, y, s = 1, o = {}) => { const { shirt = '#e07a4f', pants = '#3f5573', hair = '#2b2530', skin = '#f3cda6', L = [-26, -38], R = [26, -38] } = o, b = o.robe || o.dress; return g(x, y, s,
    (o.long ? p('M-19-96q-6 34 2 46h34q8-12 2-46z', hair) : '') + (o.sit ? l('M-8-30q2 14 18 14v14M6-30q14 0 20 14v14', b || pants, 11) : b ? '' : l('M-8-32V-3M8-32V-3', pants, 11) + l('M-10-1h-5M10-1h5', '#33302f', 6)) +
    (b ? p(o.robe ? 'M-14-72h28l12 70h-52z' : 'M-13-72h26l14 48h-54z', b) + (o.dress ? l('M-7-24V-2M7-24V-2', skin, 7) + l('M-9-1h-3M9-1h3', '#33302f', 6) : '') : r(-16, -74, 32, 46, shirt, 10)) + l(`M-13-66L${L.join(' ')}M13-66L${R.join(' ')}`, b || shirt, 9) + c(...L, 5, skin) + c(...R, 5, skin) +
    c(0, -92, 18, skin) + p('M-19-92q0-20 19-20t19 20q-6-9-19-9t-19 9z', hair) + (o.bun ? c(0, -115, 7, hair) : '') + (o.cap ? p('M-20-96q0-20 20-20t20 20h12v5h-52z', o.cap) : '') + (o.old ? p('M-9-82q9 6 18 0-1 18-9 22-8-4-9-22z', '#f4f1ea') : '') +
    c(-6, -90, 2.3, '#23242c') + c(7, -90, 2.3, '#23242c') + l(o.sad ? 'M-4-80q5-5 10 0' : 'M-4-83q5 5 10 0', '#a03f36', 2.3)); };
  const say = ["空空的棒球場", "天亮了，球場畫好白線和壘包", "小小孩戴著球帽，站上打擊區", "投手把球投過來", "球棒一揮，球高高飛起", "夢裡的全壘打飛過夜空，大家都在歡呼"][n];
  const sky = at(['#cfd6d8', '#e8ebe6'], ['#ffd9a0', '#fff3d6'], ['#a9dcf3', '#f1f8ee'], ['#9bd5f1', '#f1f8ee'], ['#86ccf0', '#f8f8e4'], ['#1c2f63', '#7c6fae']);
  const night = n === 5, grass1 = at('#a4b29c', '#8cc46a', '#7fc060', '#7abd5c', '#74ba58', '#3f7d58');
  const base = (x, y, s) => g(x, y, s, p('M0-9l22 9-22 9-22-9z', '#fff'));
  const crowd = each([...Array(26).keys()], i => c(16 + i * 31, 176 + (i % 3) * 5 - (n > 3 ? (i % 2) * 8 : 0), 11, ['#ef8a7a', '#f4c65a', '#7ab8dc', '#8fcf86', '#c79be0'][i % 5], n > 1 ? 1 : .35));
  const lamp = (x) => l(`M${x} 200V70`, '#8b949c', 6) + r(x - 26, 52, 52, 24, '#6b757e', 4) + each([-15, 0, 15], d => c(x + d, 64, 6, night ? '#fff6c8' : '#e6ecef')) + (night ? p(`M${x - 26} 76l-60 130h172l-60-130z`, '#fff6c8', .14) : '');
  const ball = (x, y, s = 1) => g(x, y, s, c(0, 0, 10, '#fff') + l('M-6-7q6 7 0 14M6-7q-6 7 0 14', '#d8473d', 1.8));
  const bat = (x, y, a, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` + p('M-4 0l-3-62q0-10 7-10t7 10L4 0z', '#d6a25e') + r(-5, 0, 10, 5, '#7a4a24', 2) + '</g>';
  const kid = (x, y, up) => man(x, y, 1.05, { shirt: '#fff', pants: '#e9edf0', cap: '#d8473d', L: up ? [-30, -78] : [-28, -58], R: up ? [-20, -84] : [-20, -64] }) + g(x, y, 1.05, r(-16, -52, 32, 5, '#d8473d'));
  const draw = (n === 1 ? sun(640, 120, 40) : '') + on(5, stars() + moon(700, 60, 26)) + (n > 1 && n < 5 ? cloud(200, 60) + cloud(520, 44, .8) : '') + lamp(70) + lamp(730) + r(0, 178, 800, 40, at('#a9b2b0', '#7fa0a8', '#5f8fa0', '#5f8fa0', '#5f8fa0', '#3b4f86')) + crowd + r(0, 196, 800, 30, at('#8f9c98', '#2f7f62')) + r(0, 218, 800, 102, grass1) + p('M400 208l330 112H70z', at('#b9ae98', '#d9a56a', '#d59e62', '#d59e62', '#d59e62', '#9a7258')) + p('M400 232l170 60H230z', grass1)
   + on(1, l('M400 330L60 226M400 330L740 226', '#fff', 4) + base(400, 306, 1.1) + base(620, 272, .8) + base(180, 272, .8) + base(400, 226, .6)) + on(2, (n > 3 ? bat(286, 226, 78) : bat(284, 238, -30)) + kid(310, 304, n > 3)) + on(3, man(420, 262, .62, { shirt: '#4f7fb8', pants: '#dfe4e8', cap: '#2f5d9a', R: [30, -84] })) + (n === 3 ? ball(374, 226, .8) + l('M384 224l22-5M384 230l18-1', '#fff', 2.5, .8) : '')
   + (n === 4 ? ball(560, 82, 1.2) + l('M340 220Q440 120 546 88', '#fff', 3, .8) : '') + on(5, ball(600, 70, 1.4) + l('M340 220Q450 100 582 76', '#ffe27a', 4, .9) + spark(150, 90, 1.2) + spark(450, 60, 1) + spark(560, 130, .9) + man(200, 300, .7, { shirt: '#fff', pants: '#e9edf0', cap: '#d8473d', L: [-26, -100], R: [26, -100] }) + man(560, 306, .7, { shirt: '#fff', pants: '#e9edf0', cap: '#d8473d', L: [-26, -100], R: [26, -100] }));
  return `<svg class="scene" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="〈棒球英雄夢〉插圖：${say}"><defs><linearGradient id="sky4b07" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="800" height="320" fill="url(#sky4b07)"/>${draw}</svg>`;
}
