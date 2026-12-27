// 五下第二課〈山與海的交響樂〉的插圖：n 從 0 到 5，學完一組就多一些變化。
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
  const peaks = (y, f, h = 100) => p(`M0 ${y}l96-${h * .8 | 0} 70 ${h * .5 | 0} 92-${h} 96 ${h} 74-${h * .5 | 0} 88 ${h * .6 | 0} 96-${h * .9 | 0} 100 ${h * .8 | 0} 88-${h * .5 | 0}V320H0z`, f);
  const house = (x, y, s = 1, w = '#f4e6cc', f = '#b5553f', win = '#8fc4dd') => g(x, y, s, r(-46, -56, 92, 56, w) + p('M-58-54L0-98l58 44z', f) + r(-10, -34, 20, 34, '#8a5a3a', 2) + r(-36, -42, 18, 18, win, 2) + r(18, -42, 18, 18, win, 2));
  const gull = (x, y, s = 1, k = '#fff') => g(x, y, s, l('M-18-6q10-8 18 4 8-12 18-4', k, 3.5));
  const spark = (x, y, s = 1, f = '#ffe27a') => g(x, y, s, p('M0-14q2 12 14 14-12 2-14 14-2-12-14-14 12-2 14-14z', f));
  const note = (x, y, s = 1, f = '#5b4a8a') => g(x, y, s, el(0, 0, 7, 5, f) + l('M6-1v-26q10 2 12 12', f, 3));
  const say = ["東海岸的鐵路，等火車開來", "火車離開城市，開進山裡", "山谷裡，白鷺鷥慢慢飛過", "出了隧道，太平洋就在窗外", "夜晚，火車追著月光往前跑", "山、海、火車，一起演奏交響樂"][n];
  const sky = at(['#cdd2d6', '#e5e8e8'], ['#b9d8e8', '#eef4f0'], ['#9fd4ec', '#eef8ee'], ['#6fc3ec', '#dff4f6'], ['#1d2b58', '#4c5f98'], ['#ff9e6e', '#ffe2a6']);
  const night = n === 4, eg = (x, y, s) => g(x, y, s, p('M-30 2q14-16 30-4 14-16 34-10-16 4-22 16-20 10-42-2z', '#fff') + l('M30 2q8-4 12-10', '#fff', 4) + l('M42-9l12 4', '#e8a13c', 3) + l('M-28 4l-18 4', '#44505a', 2.4));
  const train = (x, y, f) => g(x, y, 1, each([0, 1, 2], i => r(-300 + i * 104, -46, 100, 40, '#f4f1ea', 6) + r(-300 + i * 104, -20, 100, 10, f) + each([0, 1, 2, 3], j => r(-292 + i * 104 + j * 23, -40, 17, 15, night ? '#ffe08a' : '#8fc6dc', 3))) + p('M12-46h54q34 6 40 34 0 6-8 6H12z', '#f4f1ea') + r(12, -20, 92, 10, f) + p('M66-40h8q18 6 22 16H66z', night ? '#ffe08a' : '#8fc6dc') + each([0, 1], j => r(20 + j * 23, -40, 17, 15, night ? '#ffe08a' : '#8fc6dc', 3)) + c(100, -14, 4, '#ffd24a') + each([-280, -222, -176, -118, -72, -14, 32, 84], q => c(q, -4, 6, '#33414a')));
  const sea = at('#aab7be', '#8fb4a6', '#8fb97c', '#2f94c0', '#2a4476', '#e08a5a'), city = each([[20, 90], [66, 120], [118, 76], [160, 134], [214, 100]], (x, h, i) => r(x, 214 - h, 40, h, ['#8f9fb0', '#a9b4c0', '#7f8fa3'][i % 3]) + each([...Array(Math.floor(h / 22)).keys()], k => r(x + 7, 222 - h + k * 20, 9, 10, '#e9eef2') + r(x + 23, 222 - h + k * 20, 9, 10, '#e9eef2')));
  const far = n === 1 ? peaks(216, '#7ba68c', 120) + city : n === 2 ? peaks(200, '#7fb28f', 130) + hills(214, '#8fc27a', 40) + house(150, 222, .7) + house(220, 230, .6) + house(600, 226, .7) + each([0, 1, 2, 3], i => r(300 + i * 62, 214, 50, 18, ['#6aa84f', '#86bd5a', '#5f9e52', '#9ac66a'][i], 3)) + eg(360, 120, 1) + eg(460, 90, .8) + eg(540, 140, .7) + eg(280, 86, .6)
   : r(0, 150, 800, 100, sea) + each([[60, 176], [180, 196], [320, 170], [430, 202], [120, 222], [280, 220]], (x, y) => l(`M${x} ${y}q14-8 28 0t28 0`, '#fff', 2.6, .5)) + p('M800 20q-70 20-110 70-40 30-70 80-40 30-70 70l-20 14h270z', at('#a5b0a8', '', '', '#4f8f66', '#263f4a', '#6f7f52')) + p('M800 70q-60 30-90 90-30 40-60 94h150z', at('#97a49b', '', '', '#3f7f58', '#1f353f', '#5d6f47'))
   + on(3, p('M620 262v-34q0-26 26-26t26 26v34z', at('', '', '', '#33414a', '#16232c', '#3a3a34'))) + (n === 3 ? each([[80, 190], [220, 180], [340, 192]], (x, y) => spark(x, y, .5)) + gull(200, 90, 1, '#fff') + gull(260, 70, .8, '#fff') : '');
  const draw = (n === 3 ? sun(110, 60, 32) : n === 4 ? moon(180, 60, 26) + stars(20) + p('M150 150h60l30 100H120z', '#fff3c4', .35) : n === 5 ? sun(200, 146, 36, '#fff0b0') : '') + (n && !night ? cloud(420, 50, .9) + cloud(300, 36, .6) : '') + far
   + r(0, 248, 800, 80, at('#b1b6ae', '#a9b98a', '#9cc46c', '#c9b98a', '#33465a', '#b8945a')) + r(0, 280, 800, 9, '#8d8478') + each([...Array(32).keys()], i => r(i * 26, 286, 14, 8, '#6f5a48')) + l('M0 282H800', '#dfe3e6', 3)
   + on(1, train(at(0, 420, 470, 560, 520, 540), 280, at('', '#e2694c', '#e2694c', '#2f7fb4', '#2f7fb4', '#e2694c')))
   + on(5, `<g fill="#fff">` + note(90, 90, 1, '#fff') + note(330, 110, .9, '#fff') + note(440, 80, 1, '#fff') + note(540, 120, .8, '#fff') + '</g>' + l('M40 70q120-40 240 0t260-6', '#fff', 2.4, .6) + l('M40 84q120-40 240 0t260-6', '#fff', 2.4, .6) + g(330, 60, .8, p('M-36 0l44-9 30-2-6 6-22 4-30 12-8-1 12-9z', '#5a6a7a')));
  return `<svg class="scene" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="〈山與海的交響樂〉插圖：${say}"><defs><linearGradient id="sky5b02" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="800" height="320" fill="url(#sky5b02)"/>${draw}</svg>`;
}
