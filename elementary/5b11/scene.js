// 五下第十一課〈草船借箭〉的插圖：n 從 0 到 5，學完一組就多一些變化。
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
  const hills = (y, f, h = 60) => p(`M0 ${y}q100-${h} 210-${h * .3 | 0} 90-${h} 200 0 110-${h * .9 | 0} 200 4 100-${h * .8 | 0} 190 6V320H0z`, f);
  const tree = (x, y, s = 1, f = '#4c9a5d', t = '#7a5236') => g(x, y, s, p('M-9 0q5-34 0-66h18q-5 32 0 66z', t) + c(-26, -78, 28, f) + c(26, -78, 28, f) + c(0, -104, 32, f) + c(0, -72, 28, f));
  const spark = (x, y, s = 1, f = '#ffe27a') => g(x, y, s, p('M0-14q2 12 14 14-12 2-14 14-2-12-14-14 12-2 14-14z', f));
  const bubble = (x, y, w, h, t = '', f = '#fff') => r(x, y, w, h, f, 14) + p(`M${x + 22} ${y + h - 2}l-4 18 20-18z`, f) + t;
  const man = (x, y, s = 1, o = {}) => { const { shirt = '#e07a4f', pants = '#3f5573', hair = '#2b2530', skin = '#f3cda6', L = [-26, -38], R = [26, -38] } = o, b = o.robe || o.dress; return g(x, y, s,
    (o.long ? p('M-19-96q-6 34 2 46h34q8-12 2-46z', hair) : '') + (o.sit ? l('M-8-30q2 14 18 14v14M6-30q14 0 20 14v14', b || pants, 11) : b ? '' : l('M-8-32V-3M8-32V-3', pants, 11) + l('M-10-1h-5M10-1h5', '#33302f', 6)) +
    (b ? p(o.robe ? 'M-14-72h28l12 70h-52z' : 'M-13-72h26l14 48h-54z', b) + (o.dress ? l('M-7-24V-2M7-24V-2', skin, 7) + l('M-9-1h-3M9-1h3', '#33302f', 6) : '') : r(-16, -74, 32, 46, shirt, 10)) + l(`M-13-66L${L.join(' ')}M13-66L${R.join(' ')}`, b || shirt, 9) + c(...L, 5, skin) + c(...R, 5, skin) +
    c(0, -92, 18, skin) + p('M-19-92q0-20 19-20t19 20q-6-9-19-9t-19 9z', hair) + (o.bun ? c(0, -115, 7, hair) : '') + (o.cap ? p('M-20-96q0-20 20-20t20 20h12v5h-52z', o.cap) : '') + (o.old ? p('M-9-82q9 6 18 0-1 18-9 22-8-4-9-22z', '#f4f1ea') : '') +
    c(-6, -90, 2.3, '#23242c') + c(7, -90, 2.3, '#23242c') + l(o.sad ? 'M-4-80q5-5 10 0' : 'M-4-83q5 5 10 0', '#a03f36', 2.3)); };
  const say = ["江邊停著草船，還沒出發", "孔明在軍帳裡簽下軍令狀", "孔明向魯肅借二十艘小船", "大霧中，草船向曹營前進", "船上插滿了箭，孔明笑著回航", "十萬枝箭堆在岸上，大家都佩服"][n];
  const sky = at(['#aebcc4', '#dfe5e6'], ['#c9a878', '#ead7b4'], ['#3c4f78', '#8a93b0'], ['#c3ccd2', '#e6eaec'], ['#ffc98a', '#fff0cf'], ['#9fd4ea', '#f7f1dc']);
  const riv = f => r(0, 214, 800, 110, f) + l('M40 244q30-10 60 0t60 0M300 262q30-10 60 0t60 0M560 240q30-10 60 0t60 0M120 298q30-10 60 0t60 0M600 300q30-10 60 0t60 0', '#ffffff', 3);
  const straw = (x, y, s) => g(x, y, s, l('M0 0V-44M-14-30h28', '#d9b25a', 9) + c(0, -52, 9, '#e6c670') + l('M-6-8l-4 8M6-8l4 8M0-8v8', '#c99a3f', 3));
  const arw = (x, y, a, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` + l('M0 0h30', '#7a5636', 3) + p('M28-5l12 0-5 5 5 5h-12l-4-5z', '#e2694c') + '</g>';
  const boat = (x, y, s, k) => g(x, y, s, p('M-90-20h180l-22 34H-70z', '#8a5c36') + r(-92, -26, 184, 8, '#a8754a', 3) + each([-60, -30, 0, 30, 60], a => straw(a, -24, .9)) + (k ? each([...Array(k).keys()], i => arw(-66 + (i * 29) % 134, -30 - (i * 17) % 42, -20 - (i * 7) % 24, .62)) : ''));
  const kong = (x, y, s, o) => man(x, y, s, Object.assign({ robe: '#f4f1ea', hair: '#2b2530' }, o)) + g(x, y, s, p('M-13-106h26l-3-18h-20z', '#4a5a6a') + l('M0-66V-6', '#4a5a6a', 4) + p('M-5-78q5 10 10 0l-2 20h-6z', '#2b2530'));
  const fan = (x, y, s) => g(x, y, s, p('M0 0q-26-14-22-44 22-12 44 0 4 30-22 44z', '#fff') + l('M0 0V-44M0-2L-14-42M0-2L14-42', '#cfd6da', 2) + l('M0 0v16', '#8a5c36', 4));
  const zhou = (x, y, s, o) => man(x, y, s, Object.assign({ robe: '#c0392b', hair: '#2b2530' }, o)) + g(x, y, s, p('M-19-98q0-20 19-20t19 20z', '#8a6a2a') + l('M0-118v-14', '#c0392b', 5) + r(-14, -46, 28, 7, '#e8b84a'));
  const lu = (x, y, s, o) => man(x, y, s, Object.assign({ robe: '#4f7a5a', hair: '#2b2530' }, o)) + g(x, y, s, r(-14, -116, 28, 12, '#2f3f38', 3) + p('M-6-79q6 6 12 0l-3 12h-6z', '#2b2530'));
  const s0 = hills(206, '#9fb0b0', 40) + riv('#8fb0c0') + boat(180, 262, 1) + boat(420, 250, .8) + boat(640, 268, 1) + tree(40, 210, .8);
  const tent = r(0, 0, 800, 330, '#d9b888') + p('M0 0h800L640 60H160z', '#b98a52') + l('M160 60L60 330M640 60l100 270', '#b98a52', 6) + r(0, 262, 800, 70, '#a87b4a') + r(300, 80, 200, 110, '#f6ecd0', 4) + l('M320 110q40 20 70-6t80 20M330 150q50-20 90 4t60-4', '#7fa8b8', 5) + c(400, 126, 6, '#c0392b') + r(120, 90, 8, 180, '#7a5636') + p('M128 92l50 16-50 18z', '#c0392b') + r(672, 90, 8, 180, '#7a5636') + p('M680 92l50 16-50 18z', '#c0392b');
  const desk = r(300, 222, 200, 16, '#7a4a2a', 3) + r(316, 236, 14, 60, '#6b3f22') + r(470, 236, 14, 60, '#6b3f22') + r(366, 210, 70, 14, '#fff8e6', 2) + l('M376 217h44', '#333', 2);
  const s1 = tent + kong(400, 300, 1.2, { R: [12, -66], L: [-20, -52] }) + desk + g(424, 212, 1, l('M0 0l14-26', '#7a5636', 4) + p('M0 0l-3 6 8-4z', '#222')) + zhou(600, 304, 1.25, { L: [-30, -78] }) + lu(210, 304, 1.15) + bubble(620, 70, 120, 50) + `<text x="680" y="103" font-size="22" fill="#b5561f" text-anchor="middle">十萬枝箭</text>`;
  const s2 = moon(680, 60, 24) + stars() + hills(206, '#5a6a80', 40) + riv('#5f7ba0') + r(0, 268, 800, 60, '#8a7a5a') + each([0, 1, 2, 3, 4, 5, 6], i => g(60 + i * 110, 232 + (i % 2) * 14, .55, p('M-90-20h180l-22 34H-70z', '#8a5c36') + p('M-70-24q0-50 70-50t70 50z', '#3f7a9a') + r(-92, -26, 184, 8, '#a8754a', 3))) + kong(340, 312, 1.2, { R: [30, -84] }) + fan(380, 212, .8) + lu(460, 312, 1.2, { L: [-14, -86] }) + bubble(190, 60, 140, 52) + `<text x="260" y="94" font-size="22" fill="#2f5d73" text-anchor="middle">借我二十艘</text>`;
  const fog = (y, o) => each([...Array(7).keys()], i => el(i * 134 + (y % 60), y + (i % 3) * 8, 120, 22, '#fff', o));
  const camp = each([560, 640, 720, 790], (x, i) => g(x, 200, .8, p('M-50 0L0-70 50 0z', '#8f98a0') + r(-1, -96, 3, 30, '#7d868e') + p('M2-96l26 8-26 9z', '#6d7780'))) + r(500, 196, 320, 14, '#9aa3aa');
  const s3 = camp + riv('#a9bcc6') + boat(160, 270, 1.05, 4) + boat(380, 252, .85, 3) + kong(290, 262, .8, {}) + g(70, 246, .8, el(0, -18, 24, 20, '#c0392b') + el(0, -30, 24, 9, '#f2dcae')) + each([[470, 120, 168], [520, 150, 170], [440, 170, 172], [560, 100, 166], [600, 140, 170], [400, 130, 168], [350, 150, 172], [480, 80, 164]], (x, y, a) => arw(x, y, a, .9)) + fog(110, .5) + fog(205, .55) + fog(300, .5) + `<text x="70" y="196" font-size="26" fill="#b5561f" text-anchor="middle">咚咚咚</text>`;
  const s4 = sun(640, 70, 34) + hills(206, '#d9b890', 40) + riv('#8fc0cc') + boat(150, 266, 1.05, 22) + boat(620, 262, 1, 22) + g(390, 284, 1.2, p('M-90-20h180l-22 34H-70z', '#8a5c36') + r(-92, -26, 184, 8, '#a8754a', 3) + each([-70, 70], a => straw(a, -24, 1)) + each([0, 1, 2, 3], i => arw(-88 + i * 8, -40 - i * 8, -20, .6) + arw(58 + i * 6, -38 - i * 9, -24, .6))) + kong(370, 266, 1.05, { R: [28, -80] }) + fan(404, 172, .75) + lu(440, 266, 1, { L: [-24, -86], R: [24, -86] }) + bubble(220, 40, 150, 52) + `<text x="295" y="74" font-size="22" fill="#b5561f" text-anchor="middle">謝丞相賜箭！</text>`;
  const pile = (x, y, s) => g(x, y, s, each([0, 1, 2], j => each([...Array(5 - j).keys()], i => g(-80 + i * 40 + j * 20, -j * 26, 1, r(-18, -24, 36, 24, '#a8754a', 4) + each([-10, 0, 10], a => l(`M${a}-24v-16`, '#7a5636', 3) + p(`M${a - 4}-46h8l-4 12z`, '#e2694c'))))));
  const s5 = sun(120, 60, 28) + cloud(300, 50, 1) + cloud(560, 44, .9) + hills(206, '#9fc08a', 40) + r(0, 210, 800, 50, '#8fc6dc') + boat(420, 228, .5, 0) + boat(560, 232, .5, 0) + r(0, 248, 800, 80, '#d9c08a') + pile(150, 306, 1) + pile(650, 306, 1) + kong(400, 308, 1.25, { R: [30, -66] }) + fan(438, 232, .8) + zhou(500, 308, 1.2, { L: [-14, -58], R: [-6, -56] }) + lu(300, 308, 1.15, { L: [-26, -86], R: [26, -86] }) + spark(400, 130, 1.2) + spark(330, 150, .8) + spark(470, 150, .8);
  const draw = [s0, s1, s2, s3, s4, s5][n];
  return `<svg class="scene" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="〈草船借箭〉插圖：${say}"><defs><linearGradient id="sky5b11" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="800" height="320" fill="url(#sky5b11)"/>${draw}</svg>`;
}
