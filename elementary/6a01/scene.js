// 六上第一課〈遇見自己〉的插圖：n 從 0 到 5，學完一組就多一些變化。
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
  const tree = (x, y, s = 1, f = '#4c9a5d', t = '#7a5236') => g(x, y, s, p('M-9 0q5-34 0-66h18q-5 32 0 66z', t) + c(-26, -78, 28, f) + c(26, -78, 28, f) + c(0, -104, 32, f) + c(0, -72, 28, f));
  const heart = (x, y, s = 1, f = '#ef6b7b') => g(x, y, s, p('M0 14q-24-16-18-28 8-10 18 2 10-12 18-2 6 12-18 28z', f));
  const spark = (x, y, s = 1, f = '#ffe27a') => g(x, y, s, p('M0-14q2 12 14 14-12 2-14 14-2-12-14-14 12-2 14-14z', f));
  const bubble = (x, y, w, h, t = '', f = '#fff') => r(x, y, w, h, f, 14) + p(`M${x + 22} ${y + h - 2}l-4 18 20-18z`, f) + t;
  const man = (x, y, s = 1, o = {}) => { const { shirt = '#e07a4f', pants = '#3f5573', hair = '#2b2530', skin = '#f3cda6', L = [-26, -38], R = [26, -38] } = o, b = o.robe || o.dress; return g(x, y, s,
    (o.long ? p('M-19-96q-6 34 2 46h34q8-12 2-46z', hair) : '') + (o.sit ? l('M-8-30q2 14 18 14v14M6-30q14 0 20 14v14', b || pants, 11) : b ? '' : l('M-8-32V-3M8-32V-3', pants, 11) + l('M-10-1h-5M10-1h5', '#33302f', 6)) +
    (b ? p(o.robe ? 'M-14-72h28l12 70h-52z' : 'M-13-72h26l14 48h-54z', b) + (o.dress ? l('M-7-24V-2M7-24V-2', skin, 7) + l('M-9-1h-3M9-1h3', '#33302f', 6) : '') : r(-16, -74, 32, 46, shirt, 10)) + l(`M-13-66L${L.join(' ')}M13-66L${R.join(' ')}`, b || shirt, 9) + c(...L, 5, skin) + c(...R, 5, skin) +
    c(0, -92, 18, skin) + p('M-19-92q0-20 19-20t19 20q-6-9-19-9t-19 9z', hair) + (o.bun ? c(0, -115, 7, hair) : '') + (o.cap ? p('M-20-96q0-20 20-20t20 20h12v5h-52z', o.cap) : '') + (o.old ? p('M-9-82q9 6 18 0-1 18-9 22-8-4-9-22z', '#f4f1ea') : '') +
    c(-6, -90, 2.3, '#23242c') + c(7, -90, 2.3, '#23242c') + l(o.sad ? 'M-4-80q5-5 10 0' : 'M-4-83q5 5 10 0', '#a03f36', 2.3)); };
  const say = ["池塘邊靜悄悄的，太陽還沒出來", "風吹池水，照出皺巴巴的倒影", "孩子蹲在池邊，問小魚友情在哪裡", "蝴蝶破蛹飛起，張開彩色的翅膀", "陽光照亮池塘，孩子抬頭微笑", "噴泉升起彩虹，倒影也笑了"][n];
  const sky = at(['#a9b8c4', '#d3dcdc'], ['#b9d6e4', '#e6f1ea'], ['#a9d8ee', '#eef7e6'], ['#bfe0f2', '#fdf2e2'], ['#ffe0a0', '#fff6dc'], ['#8fd0f0', '#fdf6e0']);
  const bank = f => r(0, 170, 800, 60, f) + el(400, 262, 330, 62, at('#8fa9b4', '#7fc4dc')) + el(400, 258, 300, 50, at('#9db6c0', '#94d3e8'));
  const reeds = x => l(`M${x} 250q-4-40-10-70M${x + 10} 252q0-46 6-84M${x + 20} 250q6-36 14-60`, at('#7a8f78', '#5f9a55'), 5) + el(x + 16, 162, 5, 14, at('#7d7062', '#8a5c36'));
  const pondbg = hills(180, at('#9fb0a4', '#a5cf90'), 30) + tree(80, 200, at(1.2, 1.2)) + tree(730, 200, 1.3) + bank(at('#93a78f', '#a5cf80')) + r(0, 300, 800, 24, at('#93a78f', '#a5cf80')) + reeds(120) + reeds(660);
  const ripple = (x, y, k) => each([1, 1.7, 2.4], a => `<ellipse cx="${x}" cy="${y}" rx="${36 * a * k}" ry="${9 * a * k}" fill="none" stroke="#fff" stroke-width="3" opacity="${(1.1 - a * .32).toFixed(2)}"/>`);
  const face = (x, y, s, w, op = .75) => `<g opacity="${op}">` + g(x, y, s, c(0, 0, 24, '#f3cda6') + p('M-25 0q0-26 25-26t25 26q-10-12-25-12T-25 0z', '#2b2530') + c(-8, 2, 3, '#23242c') + c(8, 2, 3, '#23242c') + l(w ? 'M-9 12q3-5 6 0t6 0 6 0' : 'M-9 10q9 9 18 0', '#a03f36', 3) + (w ? l('M-26-8q8-5 16 0t16 0 16 0M-26 6q8-5 16 0t16 0 16 0', '#cfeaf2', 3) : '')) + '</g>';
  const kid = (x, y, s, o) => man(x, y, s, Object.assign({ shirt: '#e08a3c' }, o));
  const koi = (x, y, s, f) => g(x, y, s, el(0, 0, 15, 7, f) + p('M12 0l13-9v18z', f) + c(-8, -2, 1.8, '#333'));
  const bfly = (x, y, s, a, b) => g(x, y, s, p('M0 0q-34-40-44-12-4 22 40 16zM0 0q34-40 44-12 4 22-40 16z', a) + p('M0 4q-28 6-24 24 12 10 24-18zM0 4q28 6 24 24-12 10-24-18z', b) + c(-28, -14, 5, '#fff') + c(28, -14, 5, '#fff') + el(0, 4, 3.5, 14, '#5a4030') + l('M0-8q-4-12-10-16M0-8q4-12 10-16', '#5a4030', 2));
  const p1 = pondbg + ripple(400, 262, 1.5) + face(400, 256, 1.15, 1) + kid(400, 208, .95, { sad: 1 }) + l('M150 110q40-20 70 0t70 0M520 90q40-20 70 0t70 0', '#fff', 5) + each([[90, 120], [60, 100], [110, 96], [720, 110], [750, 90], [700, 86]], (x, y) => c(x, y, 5, '#fff6c0'));
  const p2 = sun(660, 50, 24) + cloud(260, 50, 1) + pondbg + koi(330, 262, 1.3, '#f2923d') + koi(450, 270, 1.1, '#e8604a') + koi(400, 240, .9, '#f2c14e') + kid(560, 226, 1.05, { L: [-34, -50], R: [20, -50] }) + bubble(390, 80, 100, 56) + heart(440, 108, 1) + ripple(330, 266, .8);
  const p3 = sun(120, 54, 26) + cloud(620, 56, 1) + pondbg + g(560, 40, 1, l('M-120 0q80 16 160-6', '#7a5636', 9) + p('M-60 6q-16 20-10 46 10 14 20 0 6-26-10-46z', '#b9c98a') + l('M-70 24q10 5 20 0M-70 38q10 5 20 0', '#93a55f', 2) + p('M-66 30l8 24 6-22z', '#6b7a45')) + bfly(400, 110, 1.7, '#e8708a', '#f2c14e') + bfly(250, 90, .8, '#8a7ae0', '#c9b9ff') + kid(330, 216, 1.05, { L: [-26, -88], R: [26, -88] }) + spark(470, 80, 1) + spark(330, 60, .7) + ripple(480, 266, .8);
  const p4 = sun(400, 58, 40, '#ffd860') + each([0, 1, 2, 3, 4], i => l(`M${400 + Math.round(58 * Math.cos(.3 + i * .63))} ${58 + Math.round(58 * Math.sin(.3 + i * .63))}L${400 + Math.round(90 * Math.cos(.3 + i * .63))} ${58 + Math.round(90 * Math.sin(.3 + i * .63))}`, '#ffd860', 6)) + cloud(180, 60, 1) + cloud(630, 70, .9) + pondbg + face(300, 258, 1, 0) + kid(300, 212, 1.1, { L: [-26, -88], R: [26, -88] }) + koi(480, 262, 1, '#f2923d') + g(500, 206, 1.1, p('M-26 0q-10-16 6-20 4-14 20-10 14-8 22 6 14 2 10 16-4 10-16 8z', '#fff')) + spark(430, 180, .9) + spark(560, 176, .8);
  const arc = (R, f) => `<path d="M${400 - R} 236a${R} ${R} 0 0 1 ${2 * R} 0" fill="none" stroke="${f}" stroke-width="11"/>`;
  const p5 = sun(90, 50, 24) + cloud(700, 50, .9) + each([['#e8604a', 206], ['#f2a03d', 195], ['#f2d34e', 184], ['#6ab46a', 173], ['#5a9ad8', 162], ['#8a7ae0', 151]], (f, R) => arc(R, f)) + pondbg + l('M400 256V130M400 150q-10-40-50-30-26 10-30 90M400 150q10-40 50-30 26 10 30 90M400 140q-6-30-24-32-20 4-24 60M400 140q6-30 24-32 20 4 24 60', '#e6f8ff', 6) + el(400, 254, 60, 12, '#e6f8ff') + face(250, 262, 1, 0) + kid(250, 214, 1.1, { R: [26, -88] }) + kid(560, 216, 1, { shirt: '#4a9a7a', L: [-24, -86] }) + kid(620, 218, .95, { dress: '#e8708a', long: 1, R: [22, -84] }) + koi(480, 280, 1, '#e8604a') + bfly(170, 90, .8, '#e8708a', '#f2c14e') + bfly(650, 100, .7, '#8a7ae0', '#c9b9ff');
  const draw = [pondbg, p1, p2, p3, p4, p5][n];
  return `<svg class="scene" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="〈遇見自己〉插圖：${say}"><defs><linearGradient id="sky6a01" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="800" height="320" fill="url(#sky6a01)"/>${draw}</svg>`;
}
