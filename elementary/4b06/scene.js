// 四下第六課〈阿公的祕密〉的插圖：n 從 0 到 5，學完一組就多一些變化。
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
  const hills = (y, f, h = 60) => p(`M0 ${y}q100-${h} 210-${h * .3 | 0} 90-${h} 200 0 110-${h * .9 | 0} 200 4 100-${h * .8 | 0} 190 6V320H0z`, f);
  const peaks = (y, f, h = 100) => p(`M0 ${y}l96-${h * .8 | 0} 70 ${h * .5 | 0} 92-${h} 96 ${h} 74-${h * .5 | 0} 88 ${h * .6 | 0} 96-${h * .9 | 0} 100 ${h * .8 | 0} 88-${h * .5 | 0}V320H0z`, f);
  const ground = (y, f) => p(`M0 ${y}q200-22 400-6 200-18 400 4V320H0z`, f);
  const tree = (x, y, s = 1, f = '#4c9a5d', t = '#7a5236') => g(x, y, s, p('M-9 0q5-34 0-66h18q-5 32 0 66z', t) + c(-26, -78, 28, f) + c(26, -78, 28, f) + c(0, -104, 32, f) + c(0, -72, 28, f));
  const heart = (x, y, s = 1, f = '#ef6b7b') => g(x, y, s, p('M0 14q-24-16-18-28 8-10 18 2 10-12 18-2 6 12-18 28z', f));
  const man = (x, y, s = 1, o = {}) => { const { shirt = '#e07a4f', pants = '#3f5573', hair = '#2b2530', skin = '#f3cda6', L = [-26, -38], R = [26, -38] } = o, b = o.robe || o.dress; return g(x, y, s,
    (o.long ? p('M-19-96q-6 34 2 46h34q8-12 2-46z', hair) : '') + (o.sit ? l('M-8-30q2 14 18 14v14M6-30q14 0 20 14v14', b || pants, 11) : b ? '' : l('M-8-32V-3M8-32V-3', pants, 11) + l('M-10-1h-5M10-1h5', '#33302f', 6)) +
    (b ? p(o.robe ? 'M-14-72h28l12 70h-52z' : 'M-13-72h26l14 48h-54z', b) + (o.dress ? l('M-7-24V-2M7-24V-2', skin, 7) + l('M-9-1h-3M9-1h3', '#33302f', 6) : '') : r(-16, -74, 32, 46, shirt, 10)) + l(`M-13-66L${L.join(' ')}M13-66L${R.join(' ')}`, b || shirt, 9) + c(...L, 5, skin) + c(...R, 5, skin) +
    c(0, -92, 18, skin) + p('M-19-92q0-20 19-20t19 20q-6-9-19-9t-19 9z', hair) + (o.bun ? c(0, -115, 7, hair) : '') + (o.cap ? p('M-20-96q0-20 20-20t20 20h12v5h-52z', o.cap) : '') + (o.old ? p('M-9-82q9 6 18 0-1 18-9 22-8-4-9-22z', '#f4f1ea') : '') +
    c(-6, -90, 2.3, '#23242c') + c(7, -90, 2.3, '#23242c') + l(o.sad ? 'M-4-80q5-5 10 0' : 'M-4-83q5 5 10 0', '#a03f36', 2.3)); };
  const say = ["安靜的山林步道", "山林入口開滿一簇簇白花", "步道鋪滿白花，像新娘的長紗", "微風吹起，花瓣像舞者在空中旋轉", "涼亭裡飄出擂茶的香味", "全家人在涼亭裡喝茶，油桐花也開心跳舞"][n];
  const sky = at(['#ccd6d6', '#e7ebe4'], ['#acdcec', '#f2f7ea'], ['#a2d8ec', '#f6f8ec'], ['#9ad4ec', '#f8f8ea'], ['#92d0ea', '#fbf6e0'], ['#8accea', '#fdf3d4']);
  const lf = at('#8fa38f', '#5f9c5c'), tung = (x, y, s) => tree(x, y, s, lf) + on(1, each([[-40, -84], [-26, -100], [-10, -84], [6, -118], [20, -96], [38, -80], [-4, -132], [-22, -68], [12, -72], [30, -108], [-34, -64], [-16, -116]], (a, b) => c(x + a * s, y + b * s, 6.5 * s, '#fff') + c(x + a * s, y + b * s, 2 * s, '#f3a6a0')));
  const petal = (x, y, a, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` + each([0, 72, 144, 216, 288], q => `<ellipse cx="0" cy="-7" rx="4.500" ry="7" fill="#fff" transform="rotate(${q})"/>`) + c(0, 0, 2.6, '#f08a80') + '</g>';
  const dots = each([[250, 300], [300, 288], [340, 306], [380, 280], [410, 298], [440, 270], [470, 286], [490, 258], [520, 272], [536, 250], [330, 274], [420, 256], [280, 314], [460, 308], [380, 312]], (x, y) => c(x, y, 4.5, '#fff') + c(x, y, 1.4, '#f3a6a0'));
  const pav = r(606, 176, 8, 90, '#8a5a3a') + r(742, 176, 8, 90, '#8a5a3a') + p('M580 184L678 118l98 66q-98-22-196 0z', '#a5523c') + c(678, 116, 6, '#e7b04a') + r(590, 262, 176, 10, '#c9a878', 3);
  const bowl = p('M650 236h56q-2 22-28 24-26-2-28-24z', '#b8784a') + el(678, 236, 28, 6, '#a8b86a') + l('M690 234l16-32', '#7a5236', 6) + each([662, 676, 690], x => l(`M${x} 222q-6-8 0-14t0-14`, '#fff', 3, .8));
  const draw = on(1, sun(80, 60, 28)) + peaks(170, at('#aab8b4', '#8fc0a8'), 80) + hills(200, at('#a3b3a4', '#86b878'), 60) + (n > 1 ? each([[60, 190], [110, 184], [170, 196], [250, 186], [310, 190], [380, 196], [430, 184], [500, 190], [560, 186], [90, 206], [210, 210], [350, 212], [470, 208]], (x, y) => el(x, y, 16, 6, '#fff', .75)) : '') + ground(238, at('#a9b5a0', '#8cc071')) + p('M210 320q60-34 170-46t150-40l28 4q-30 34-110 48t-110 34z', at('#c6c2b2', '#e2cfa2')) + (n > 1 ? dots : '') + tung(70, 288, 1.3) + tung(176, 262, 1) + tung(500, 236, .8) + pav
   + on(3, each([[260, 120, 20], [310, 160, 80], [350, 100, 140], [400, 146, 40], [440, 90, 110], [290, 200, 60], [470, 160, 10], [220, 90, 170], [380, 190, 30]], (x, y, a) => petal(x, y, a, 1.1)) + l('M210 150q60-40 120 0t120-10', '#fff', 3, .6)) + on(4, r(640, 258, 76, 8, '#7a5236', 2) + bowl + man(738, 268, .8, { shirt: '#6a86a8', hair: '#d8d5cc', old: 1, L: [-30, -40] }))
   + on(5, man(626, 268, .62, { shirt: '#f0a040', R: [26, -44] }) + man(584, 284, .56, { dress: '#e8708a', long: 1, L: [-24, -92], R: [24, -92] }) + man(550, 292, .8, { shirt: '#5aa07a', long: 1 }) + heart(690, 160, .8) + petal(560, 130, 30, 1.2) + petal(600, 100, 80, 1));
  return `<svg class="scene" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="〈阿公的祕密〉插圖：${say}"><defs><linearGradient id="sky4b06" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="800" height="320" fill="url(#sky4b06)"/>${draw}</svg>`;
}
