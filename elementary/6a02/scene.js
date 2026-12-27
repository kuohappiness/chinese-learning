// 六上第二課〈為什麼大家不理我？〉的插圖：n 從 0 到 5，學完一組就多一些變化。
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
  const cloud = (x, y, s = 1, f = '#fff', o = .9) => g(x, y, s, `<g opacity="${o}">` + c(-26, 0, 18, f) + c(0, -10, 24, f) + c(28, -2, 19, f) + r(-44, 0, 90, 18, f, 9) + '</g>');
  const hills = (y, f, h = 60) => p(`M0 ${y}q100-${h} 210-${h * .3 | 0} 90-${h} 200 0 110-${h * .9 | 0} 200 4 100-${h * .8 | 0} 190 6V320H0z`, f);
  const ground = (y, f) => p(`M0 ${y}q200-22 400-6 200-18 400 4V320H0z`, f);
  const tree = (x, y, s = 1, f = '#4c9a5d', t = '#7a5236') => g(x, y, s, p('M-9 0q5-34 0-66h18q-5 32 0 66z', t) + c(-26, -78, 28, f) + c(26, -78, 28, f) + c(0, -104, 32, f) + c(0, -72, 28, f));
  const flower = (x, y, s = 1, f = '#ff8fa3', m = '#ffd84f') => g(x, y, s, l('M0 0V-20', '#4c8a4f', 3) + each([0, 72, 144, 216, 288], a => `<circle cx="0" cy="-34" r="6.500" fill="${f}" transform="rotate(${a} 0 -27)"/>`) + c(0, -27, 5, m));
  const heart = (x, y, s = 1, f = '#ef6b7b') => g(x, y, s, p('M0 14q-24-16-18-28 8-10 18 2 10-12 18-2 6 12-18 28z', f));
  const spark = (x, y, s = 1, f = '#ffe27a') => g(x, y, s, p('M0-14q2 12 14 14-12 2-14 14-2-12-14-14 12-2 14-14z', f));
  const bubble = (x, y, w, h, t = '', f = '#fff') => r(x, y, w, h, f, 14) + p(`M${x + 22} ${y + h - 2}l-4 18 20-18z`, f) + t;
  const man = (x, y, s = 1, o = {}) => { const { shirt = '#e07a4f', pants = '#3f5573', hair = '#2b2530', skin = '#f3cda6', L = [-26, -38], R = [26, -38] } = o, b = o.robe || o.dress; return g(x, y, s,
    (o.long ? p('M-19-96q-6 34 2 46h34q8-12 2-46z', hair) : '') + (o.sit ? l('M-8-30q2 14 18 14v14M6-30q14 0 20 14v14', b || pants, 11) : b ? '' : l('M-8-32V-3M8-32V-3', pants, 11) + l('M-10-1h-5M10-1h5', '#33302f', 6)) +
    (b ? p(o.robe ? 'M-14-72h28l12 70h-52z' : 'M-13-72h26l14 48h-54z', b) + (o.dress ? l('M-7-24V-2M7-24V-2', skin, 7) + l('M-9-1h-3M9-1h3', '#33302f', 6) : '') : r(-16, -74, 32, 46, shirt, 10)) + l(`M-13-66L${L.join(' ')}M13-66L${R.join(' ')}`, b || shirt, 9) + c(...L, 5, skin) + c(...R, 5, skin) +
    c(0, -92, 18, skin) + p('M-19-92q0-20 19-20t19 20q-6-9-19-9t-19 9z', hair) + (o.bun ? c(0, -115, 7, hair) : '') + (o.cap ? p('M-20-96q0-20 20-20t20 20h12v5h-52z', o.cap) : '') + (o.old ? p('M-9-82q9 6 18 0-1 18-9 22-8-4-9-22z', '#f4f1ea') : '') +
    c(-6, -90, 2.3, '#23242c') + c(7, -90, 2.3, '#23242c') + l(o.sad ? 'M-4-80q5-5 10 0' : 'M-4-83q5 5 10 0', '#a03f36', 2.3)); };
  const say = ["書桌上攤著一張信紙", "小時候，爸爸和許達三一起上學", "拿出郵票，好朋友卻不理他", "一個人放學回家，掉下眼淚", "好朋友和好，兩個人都笑了", "女兒讀完信，心裡暖暖的"][n];
  const sky = at(['#cfd4de', '#e8eaee'], ['#a9d8ee', '#f6f3e0'], ['#d9d3c6', '#efeadf'], ['#b0708a', '#f2b88a'], ['#ffe2a8', '#fff6e0'], ['#f6dcc0', '#fdf3e4']);
  const kid = (x, y, s, f, o) => man(x, y, s, Object.assign({ shirt: f }, o));
  const wall = f => r(0, 250, 800, 80, f) + r(0, 246, 800, 6, '#fff');
  const deskt = (x, y, w, f) => r(x, y, w, 12, f, 3) + r(x + 12, y + 10, 10, 60, f) + r(x + w - 22, y + 10, 10, 60, f);
  const letter = (x, y, s) => g(x, y, s, r(-50, -8, 100, 10, '#fff', 1) + l('M-38-3h76', '#8a9ab8', 2));
  const env = (x, y, s) => g(x, y, s, r(-26, -17, 52, 34, '#fff', 2) + l('M-26-17l26 20 26-20', '#c3cbd9', 3) + r(12, -13, 10, 12, '#d9604a'));
  const s0 = wall('#b9b2aa') + r(560, 46, 130, 110, '#fff', 4) + r(568, 54, 114, 94, '#b9c4d6') + r(621, 54, 8, 94, '#fff') + deskt(220, 210, 360, '#93857a') + letter(390, 208, 1.3) + env(500, 194, .9) + g(280, 210, 1, r(-14, -34, 28, 34, '#8f9db8', 3) + l('M-6-34l-6-24M4-34l6-28', '#6d7280', 4)) + g(520, 210, 1, '');
  const school = (x, y) => g(x, y, 1, r(-130, -110, 260, 112, '#f2dcc0') + r(-140, -122, 280, 14, '#b5604a') + r(-34, -150, 68, 30, '#f2dcc0') + p('M-44-150L0-176l44 26z', '#b5604a') + c(0, -134, 9, '#fff') + each([-110, -66, 40, 84], a => r(a, -92, 28, 32, '#8fc0d8')) + each([-110, -66, 40, 84], a => r(a, -46, 28, 32, '#8fc0d8')) + r(-20, -54, 40, 56, '#8a5c36'));
  const s1 = sun(90, 54, 26) + cloud(240, 56, 1) + cloud(700, 50, .9) + hills(206, '#9fcf8a', 30) + school(560, 240) + ground(236, '#a5cf80') + p('M0 300q300-30 520-56h80q-200 40-300 80H0z', '#e2cfa5') + tree(60, 240, 1.2) + kid(240, 304, 1.15, '#43619a', { R: [26, -86], hair: '#2b2530' }) + kid(320, 304, 1.15, '#43619a', { L: [-26, -84], hair: '#2b2530' }) + r(219, 226, 8, 40, '#8a5c36', 3) + r(334, 226, 8, 40, '#8a5c36', 3) + heart(282, 150, 1.2) + flower(420, 300, .7, '#f2c14e') + flower(740, 296, .7, '#e8708a');
  const board = r(180, 34, 440, 120, '#8a5c36', 3) + r(190, 44, 420, 100, '#3f6a55') + `<text x="400" y="102" font-size="26" fill="#dfeee2" text-anchor="middle">今天的功課</text>`;
  const stamp = (x, y, f, a) => `<g transform="translate(${x} ${y}) rotate(${a})">` + r(-13, -16, 26, 32, '#fff') + r(-9, -12, 18, 24, f) + '</g>';
  const s2 = wall('#c9a87a') + board + kid(560, 304, 1.2, '#43619a', { hair: '#2b2530', sad: 1 }) + kid(660, 304, 1.15, '#7a9a5a', { L: [-30, -66], hair: '#5a4030' }) + kid(250, 304, 1.2, '#43619a', { R: [36, -84], L: [-20, -50], hair: '#2b2530', sad: 1 }) + stamp(316, 186, '#e2694c', -8) + stamp(346, 184, '#4a9ab0', 6) + stamp(330, 158, '#f2c14e', 2) + l('M420 200l14 14M434 200l-14 14', '#8a8f9a', 5) + deskt(60, 250, 110, '#a87b4a');
  const s3 = sun(640, 120, 36, '#ffd08a') + hills(210, '#8a7a90', 40) + ground(240, '#a08f7a') + p('M0 312q400-60 800-60v30q-400 0-800 60z', '#c9b08f') + each([[80, 130], [180, 110], [560, 120], [700, 100]], (x, h) => r(x, 244 - h, 80, h, '#8f7a8a') + each([14, 46], a => each([18, 56], b => r(x + a, 244 - h + b, 18, 22, '#ffe0a0')))) + kid(380, 304, 1.25, '#43619a', { sad: 1, hair: '#2b2530' }) + el(368, 204, 3, 5, '#8fd0f0') + el(393, 210, 3, 5, '#8fd0f0') + el(330, 306, 60, 7, '#7a6a5a') + r(352, 224, 8, 40, '#8a5c36', 3);
  const s4 = wall('#d9b382') + board + kid(350, 304, 1.25, '#43619a', { R: [36, -64], hair: '#2b2530' }) + kid(440, 304, 1.25, '#43619a', { L: [-36, -64], hair: '#2b2530' }) + heart(396, 176, 1.4) + stamp(540, 230, '#e2694c', -8) + stamp(570, 226, '#4a9ab0', 6) + stamp(600, 232, '#f2c14e', 2) + deskt(510, 250, 130, '#a87b4a') + kid(190, 304, 1.1, '#7a9a5a', { R: [26, -86], hair: '#5a4030' }) + spark(300, 170, .9) + spark(500, 170, .9);
  const s5 = wall('#d9a878') + r(560, 46, 130, 110, '#fff', 4) + r(568, 54, 114, 94, '#3f4f80') + moon(640, 90, 16) + r(621, 54, 8, 94, '#fff') + kid(400, 292, 1.15, '#e88aa0', { dress: '#e88aa0', long: 1, L: [-20, -58], R: [20, -58] }) + g(400, 218, 1, r(-34, -4, 68, 40, '#fff', 1) + l('M-24 8h48M-24 18h48M-24 28h30', '#8a9ab8', 2)) + man(250, 304, 1.3, { shirt: '#6a7a9a', hair: '#4a4046', R: [40, -78] }) + bubble(440, 60, 100, 56) + heart(490, 88, 1.1) + g(130, 304, 1, r(-40, -60, 80, 60, '#a87b4a', 4) + r(-34, -54, 68, 22, '#c99a62', 2) + r(-34, -28, 68, 22, '#c99a62', 2) + r(-20, -92, 40, 32, '#fff', 2) + heart(0, -76, .7)) + heart(330, 120, .8) + spark(560, 220, .8);
  const draw = [s0, s1, s2, s3, s4, s5][n];
  return `<svg class="scene" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="〈為什麼大家不理我？〉插圖：${say}"><defs><linearGradient id="sky6a02" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="800" height="320" fill="url(#sky6a02)"/>${draw}</svg>`;
}
