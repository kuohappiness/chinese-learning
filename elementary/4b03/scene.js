// 四下第三課〈石虎兄妹〉的插圖：n 從 0 到 5，學完一組就多一些變化。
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
  const hills = (y, f, h = 60) => p(`M0 ${y}q100-${h} 210-${h * .3 | 0} 90-${h} 200 0 110-${h * .9 | 0} 200 4 100-${h * .8 | 0} 190 6V320H0z`, f);
  const peaks = (y, f, h = 100) => p(`M0 ${y}l96-${h * .8 | 0} 70 ${h * .5 | 0} 92-${h} 96 ${h} 74-${h * .5 | 0} 88 ${h * .6 | 0} 96-${h * .9 | 0} 100 ${h * .8 | 0} 88-${h * .5 | 0}V320H0z`, f);
  const ground = (y, f) => p(`M0 ${y}q200-22 400-6 200-18 400 4V320H0z`, f);
  const house = (x, y, s = 1, w = '#f4e6cc', f = '#b5553f', win = '#8fc4dd') => g(x, y, s, r(-46, -56, 92, 56, w) + p('M-58-54L0-98l58 44z', f) + r(-10, -34, 20, 34, '#8a5a3a', 2) + r(-36, -42, 18, 18, win, 2) + r(18, -42, 18, 18, win, 2));
  const heart = (x, y, s = 1, f = '#ef6b7b') => g(x, y, s, p('M0 14q-24-16-18-28 8-10 18 2 10-12 18-2 6 12-18 28z', f));
  const man = (x, y, s = 1, o = {}) => { const { shirt = '#e07a4f', pants = '#3f5573', hair = '#2b2530', skin = '#f3cda6', L = [-26, -38], R = [26, -38] } = o, b = o.robe || o.dress; return g(x, y, s,
    (o.long ? p('M-19-96q-6 34 2 46h34q8-12 2-46z', hair) : '') + (o.sit ? l('M-8-30q2 14 18 14v14M6-30q14 0 20 14v14', b || pants, 11) : b ? '' : l('M-8-32V-3M8-32V-3', pants, 11) + l('M-10-1h-5M10-1h5', '#33302f', 6)) +
    (b ? p(o.robe ? 'M-14-72h28l12 70h-52z' : 'M-13-72h26l14 48h-54z', b) + (o.dress ? l('M-7-24V-2M7-24V-2', skin, 7) + l('M-9-1h-3M9-1h3', '#33302f', 6) : '') : r(-16, -74, 32, 46, shirt, 10)) + l(`M-13-66L${L.join(' ')}M13-66L${R.join(' ')}`, b || shirt, 9) + c(...L, 5, skin) + c(...R, 5, skin) +
    c(0, -92, 18, skin) + p('M-19-92q0-20 19-20t19 20q-6-9-19-9t-19 9z', hair) + (o.bun ? c(0, -115, 7, hair) : '') + (o.cap ? p('M-20-96q0-20 20-20t20 20h12v5h-52z', o.cap) : '') + (o.old ? p('M-9-82q9 6 18 0-1 18-9 22-8-4-9-22z', '#f4f1ea') : '') +
    c(-6, -90, 2.3, '#23242c') + c(7, -90, 2.3, '#23242c') + l(o.sad ? 'M-4-80q5-5 10 0' : 'M-4-83q5 5 10 0', '#a03f36', 2.3)); };
  const say = ["安靜的山坡和一棵有樹洞的大樹", "夕陽下，石虎兄妹鑽出樹洞", "山坡上出現灰色的馬路和飛快的車燈", "月光下，石虎妹妹跟著腳印走", "溪邊的農舍亮著燈，哥哥被放回山林", "石虎兄妹在樹洞旁依偎在一起"][n];
  const sky = at(['#c9ccc6', '#e6e4da'], ['#f08c4f', '#ffdf9e'], ['#b8607a', '#ffc48a'], ['#16234a', '#3c5583'], ['#1a2a56', '#4b6a9c'], ['#223a72', '#7f8fc0']);
  const cat = (x, y, s, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})">` + l('M-40-22q-30 2-34-24', '#c98b45', 11) + l('M-72-40l6 6M-66-28l4-8', '#4a2f1c', 5) + r(-44, -36, 66, 26, '#c98b45', 13) + each([-34, -20, 4, 14], x => r(x, -14, 9, 15, '#c98b45', 4)) + each([[-30, -28], [-18, -20], [-8, -30], [4, -22], [-36, -20], [12, -30]], (x, y) => el(x, y, 4, 3, '#4a2f1c')) + p('M14-54l2-16 12 10h8l12-10 2 16z', '#c98b45') + c(32, -44, 18, '#d79a52') + p('M24-60l2 14M40-60l-2 14M32-62v14', '#4a2f1c') + l('M26-60l1 12M38-60l-1 12', '#fff4dc', 3) + el(32, -36, 9, 6, '#fff4dc') + c(25, -46, 3, '#1f1a16') + c(39, -46, 3, '#1f1a16') + p('M29-40h6l-3 4z', '#7a3f34') + '</g>';
  const night = n > 2, gr = at('#a3a994', '#8f9a4e', '#7d8047', '#24483f', '#2a5247', '#33604d');
  const trunk = g(130, 292, 1, p('M-46 0q14-60 2-190h88q-14 130 6 190z', night ? '#4a3a34' : '#7f5b3e') + el(0, -46, 26, 34, night ? '#1f1816' : '#3f2a1d') + each([[-60, -196, 50], [0, -226, 56], [60, -194, 50], [0, -180, 48]], (x, y, q) => c(x, y, q, at('#8e9a86', '#c98a3f', '#a8763e', '#1f4a40', '#235446', '#2b6350'))));
  const road = p('M330 218q160 10 210 40t260 34v-30q-160-8-220-34t-240-22z', night ? '#4b5260' : '#8f9193') + l('M352 212q160 8 214 38t234 30', '#e9e4cf', 3, .7);
  const car = (x, y) => g(x, y, 1, r(-34, -26, 68, 20, '#5b2f3a', 6) + p('M-22-26l8-16h26l12 16z', '#5b2f3a') + c(-18, -6, 7, '#222') + c(18, -6, 7, '#222') + p('M-34-20l-90 14v14z', '#ffeaa0', .55));
  const draw = (n === 1 || n === 2 ? sun(600, 128, 40, '#ffe3a0') : '') + on(3, stars() + moon(610, 62)) + peaks(180, at('#b0b3a6', '#b8713f', '#8a4f5c', '#2a3f6a', '#2f4874', '#3b5786'), 90) + hills(212, at('#a4aa98', '#a87f3e', '#87693f', '#23404c', '#284a52', '#31585c'), 56) + ground(246, gr) + on(2, road) + (n === 2 ? car(640, 262) : '') + trunk + on(4, house(700, 236, .8, '#e9d3a6', '#6a4036', '#ffe08a') + l('M470 320q-10-30 30-46t40-34', '#6f9fd0', 22, .9) + l('M478 312q0-20 26-34', '#dcecff', 3, .8) + man(640, 262, .62, { shirt: '#5c86a8' }) + man(604, 264, .58, { shirt: '#b8705a', long: 1 }))
   + on(1, n < 3 ? cat(260, 298, .95) + (n < 2 ? cat(360, 302, .75) : cat(350, 304, .75)) : '') + (n === 3 ? cat(430, 300, .8) + each([[490, 296], [516, 290], [542, 294], [568, 288], [594, 292]], (x, y) => el(x, y, 5, 3.5, '#101c2c', .8)) : '') + (n === 4 ? cat(420, 300, .95) + cat(236, 304, .75) : '') + on(5, cat(262, 300, .95) + cat(330, 302, .75, -1) + heart(306, 206, .8));
  return `<svg class="scene" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="〈石虎兄妹〉插圖：${say}"><defs><linearGradient id="sky4b03" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="800" height="320" fill="url(#sky4b03)"/>${draw}</svg>`;
}
