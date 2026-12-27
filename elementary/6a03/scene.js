// 六上第三課〈孔子說的話〉的插圖：n 從 0 到 5，學完一組就多一些變化。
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
  const heart = (x, y, s = 1, f = '#ef6b7b') => g(x, y, s, p('M0 14q-24-16-18-28 8-10 18 2 10-12 18-2 6 12-18 28z', f));
  const spark = (x, y, s = 1, f = '#ffe27a') => g(x, y, s, p('M0-14q2 12 14 14-12 2-14 14-2-12-14-14 12-2 14-14z', f));
  const bubble = (x, y, w, h, t = '', f = '#fff') => r(x, y, w, h, f, 14) + p(`M${x + 22} ${y + h - 2}l-4 18 20-18z`, f) + t;
  const man = (x, y, s = 1, o = {}) => { const { shirt = '#e07a4f', pants = '#3f5573', hair = '#2b2530', skin = '#f3cda6', L = [-26, -38], R = [26, -38] } = o, b = o.robe || o.dress; return g(x, y, s,
    (o.long ? p('M-19-96q-6 34 2 46h34q8-12 2-46z', hair) : '') + (o.sit ? l('M-8-30q2 14 18 14v14M6-30q14 0 20 14v14', b || pants, 11) : b ? '' : l('M-8-32V-3M8-32V-3', pants, 11) + l('M-10-1h-5M10-1h5', '#33302f', 6)) +
    (b ? p(o.robe ? 'M-14-72h28l12 70h-52z' : 'M-13-72h26l14 48h-54z', b) + (o.dress ? l('M-7-24V-2M7-24V-2', skin, 7) + l('M-9-1h-3M9-1h3', '#33302f', 6) : '') : r(-16, -74, 32, 46, shirt, 10)) + l(`M-13-66L${L.join(' ')}M13-66L${R.join(' ')}`, b || shirt, 9) + c(...L, 5, skin) + c(...R, 5, skin) +
    c(0, -92, 18, skin) + p('M-19-92q0-20 19-20t19 20q-6-9-19-9t-19 9z', hair) + (o.bun ? c(0, -115, 7, hair) : '') + (o.cap ? p('M-20-96q0-20 20-20t20 20h12v5h-52z', o.cap) : '') + (o.old ? p('M-9-82q9 6 18 0-1 18-9 22-8-4-9-22z', '#f4f1ea') : '') +
    c(-6, -90, 2.3, '#23242c') + c(7, -90, 2.3, '#23242c') + l(o.sad ? 'M-4-80q5-5 10 0' : 'M-4-83q5 5 10 0', '#a03f36', 2.3)); };
  const say = ["杏樹林靜靜的，花還沒開", "孔子在杏樹下教學生", "打開舊竹簡，讀出新的道理", "三個人一起走，互相學習", "照照鏡子，看見更好的自己", "滿樹杏花開，書聲琅琅"][n];
  const sky = at(['#cfd3d6', '#e9e6df'], ['#bfe0ec', '#fbeee6'], ['#f0dcb8', '#fbf3e0'], ['#b9dff0', '#f3f4dc'], ['#e6dcef', '#f8f0ea'], ['#ffd9c9', '#fff5e6']);
  const xing = (x, y, s, on) => g(x, y, s, p('M-8 0Q-4-50-10-84l8-4q4 10 6 20l22-34 6 5-24 42Q6-30 10 0z', '#7a5a48') + l('M-8-80q-20-14-40-18M0-86q-4-24-2-44', '#7a5a48', 6) + (on ? each([[-50, -104], [-28, -122], [0, -138], [28, -124], [44, -100], [-14, -98], [16, -100]], (a, b) => c(a, b, 24, '#f7cdd6')) + each([[-56, -112], [-36, -96], [-20, -130], [4, -146], [8, -112], [34, -130], [50, -104], [-6, -92], [26, -92]], (a, b) => c(a, b, 7, '#fff') + c(a, b, 2.5, '#e07a92')) : ''));
  const petal = a => each(a, (x, y) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="3.6" fill="#f3b4c2" transform="rotate(${x % 70} ${x} ${y})"/>`);
  const kong = (x, y, s, o) => man(x, y, s, Object.assign({ robe: '#8a5c3c', hair: '#4b4038', bun: 1 }, o)) ;
  const beard = (x, y, s) => g(x, y, s, p('M-8-88q8 6 16 0l-4 24q-4 6-8 0z', '#5b5048'));
  const stu = (x, y, f, o) => man(x, y, .95, Object.assign({ robe: f, hair: '#2f2830', bun: 1 }, o));
  const scroll = (x, y, s) => g(x, y, s, r(-80, -26, 160, 52, '#d9b878', 3) + each([...Array(15).keys()], i => l(`M${-70 + i * 10}-26v52`, '#b18d4e', 1.5)) + l('M-80-12h160M-80 12h160', '#8a4a34', 2) + el(-84, 0, 9, 28, '#b98f52') + el(84, 0, 9, 28, '#b98f52'));
  const s0 = hills(210, '#b5bba9', 20) + ground(236, '#bfb79a') + xing(140, 260, 1.2) + xing(400, 252, 1) + xing(650, 262, 1.25);
  const s1 = sun(700, 50, 24) + hills(206, '#b7d69a', 26) + ground(236, '#c0d694') + xing(130, 258, 1.25, 1) + xing(690, 258, 1.2, 1) + el(300, 292, 70, 14, '#d9c39a') + kong(300, 292, 1.2, { R: [40, -70] }) + beard(300, 292, 1.2) + stu(440, 300, '#5a86a8') + stu(510, 306, '#7a9a5a', { R: [22, -90] }) + stu(580, 300, '#b0708a') + petal([[230, 120], [260, 170], [380, 90], [420, 150], [560, 120], [610, 180]]);
  const s2 = xing(110, 262, 1.2, 1) + ground(250, '#d8c08c') + r(270, 246, 300, 14, '#7a4f33', 4) + r(290, 258, 14, 50, '#7a4f33') + r(536, 258, 14, 50, '#7a4f33') + stu(420, 262, '#5a86a8', { L: [-34, -44], R: [34, -44] }) + scroll(420, 226, 1) + r(270, 246, 300, 14, '#7a4f33', 4) + g(420, 90, 1, c(0, 0, 40, '#fff1b8') + `<text x="0" y="12" font-size="34" fill="#a85a24" text-anchor="middle">新</text>`) + spark(350, 110, 1) + spark(490, 110, 1) + each([[640, 300], [640, 282], [650, 264]], (x, y) => r(x, y, 90, 16, '#c9a25f', 8) + c(x + 8, y + 8, 6, '#8a6a3a'));
  const s3 = sun(90, 50, 24) + cloud(560, 50, 1) + hills(196, '#a9cf8c', 34) + ground(232, '#b7d58a') + p('M0 320q200-50 420-60t380-40v26q-220 20-360 40t-200 34z', '#e5d3a6') + xing(690, 236, .95, 1) + stu(270, 300, '#5a86a8', { R: [26, -70] }) + stu(370, 292, '#b0708a', { L: [-24, -64], R: [26, -88] }) + stu(470, 284, '#7a9a5a', { L: [-26, -80] }) + bubble(180, 110, 86, 46) + `<text x="223" y="140" font-size="20" fill="#8a5a3c" text-anchor="middle">善</text>` + heart(420, 130, .9) + spark(330, 120, .8);
  const s4 = ground(250, '#cdb79a') + xing(680, 262, 1.1, 1) + g(430, 270, 1, el(0, -110, 66, 82, '#a8743e') + el(0, -110, 56, 72, '#e4f2f5') + r(-8, -30, 16, 34, '#a8743e') + r(-40, 0, 80, 10, '#a8743e', 4)) + g(430, 214, .8, '') + stu(432, 226, '#5a86a8') + spark(400, 100, .8) + spark(466, 108, .8) + el(430, 160, 56, 72, 'rgba(255,255,255,.18)') + man(290, 304, 1.15, { robe: '#6f8a98', hair: '#2f2830', bun: 1, R: [34, -72] }) + scroll(160, 288, .7);
  const s5 = sun(400, 60, 30, '#ffd27a') + hills(206, '#c4d99a', 26) + ground(236, '#c9dba0') + xing(90, 256, 1.2, 1) + xing(230, 246, .95, 1) + xing(590, 246, .95, 1) + xing(720, 258, 1.25, 1) + kong(400, 296, 1.25, { L: [-36, -64], R: [36, -64] }) + beard(400, 296, 1.25) + stu(290, 306, '#5a86a8') + stu(510, 306, '#b0708a') + stu(570, 310, '#7a9a5a', { R: [22, -90] }) + petal([[160, 170], [300, 120], [340, 180], [460, 110], [500, 160], [660, 200], [400, 140], [260, 220]]) + spark(330, 90, .8) + spark(470, 80, .8);
  const draw = [s0, s1, s2, s3, s4, s5][n];
  return `<svg class="scene" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="〈孔子說的話〉插圖：${say}"><defs><linearGradient id="sky6a03" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="800" height="320" fill="url(#sky6a03)"/>${draw}</svg>`;
}
