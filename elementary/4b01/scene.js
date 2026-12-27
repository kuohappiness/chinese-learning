// 四下第一課〈稻間鴨〉的插圖：n 從 0 到 5，學完一組就多一些變化。
function lessonScene(n) {
  const on = (k, a, b = '') => n >= k ? a : b, to = (k, a) => n < k ? a : '', at = (...a) => a[Math.min(n, a.length - 1)];
  const g = (x, y, s, t, o = '') => `<g transform="translate(${x} ${y}) scale(${s})"${o}>${t}</g>`;
  const c = (x, y, r, f, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const el = (x, y, a, b, f, o = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const r = (x, y, w, h, f, q = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`;
  const p = (d, f, o = 1) => `<path d="${d}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const l = (d, k, w = 3, o = 1) => `<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const sun = (x, y, q = 34, f = '#ffe07a') => c(x, y, q * 1.7, f, .25) + c(x, y, q, f);
  const cloud = (x, y, s = 1, f = '#fff', o = .9) => g(x, y, s, `<g opacity="${o}">` + c(-26, 0, 18, f) + c(0, -10, 24, f) + c(28, -2, 19, f) + r(-44, 0, 90, 18, f, 9) + '</g>');
  const hills = (y, f, h = 60) => p(`M0 ${y}q100-${h} 210-${h * .3 | 0} 90-${h} 200 0 110-${h * .9 | 0} 200 4 100-${h * .8 | 0} 190 6V320H0z`, f);
  const peaks = (y, f, h = 100) => p(`M0 ${y}l96-${h * .8 | 0} 70 ${h * .5 | 0} 92-${h} 96 ${h} 74-${h * .5 | 0} 88 ${h * .6 | 0} 96-${h * .9 | 0} 100 ${h * .8 | 0} 88-${h * .5 | 0}V320H0z`, f);
  const house = (x, y, s = 1, w = '#f4e6cc', f = '#b5553f', win = '#8fc4dd') => g(x, y, s, r(-46, -56, 92, 56, w) + p('M-58-54L0-98l58 44z', f) + r(-10, -34, 20, 34, '#8a5a3a', 2) + r(-36, -42, 18, 18, win, 2) + r(18, -42, 18, 18, win, 2));
  const bird = (x, y, s = 1, f = '#e7855a') => g(x, y, s, p('M-26 4q12-26 40-18 12 4 12 14-6 16-30 16-16 0-22-12zM-24 4l-24-6 8 16z', f) + p('M-6-4q-8-30-34-32 4 28 20 40z', '#fff', .45) + p('M25-8l15 5-14 6z', '#ffb02e') + c(16, -6, 3, '#1b2430'));
  const note = (x, y, s = 1, f = '#5b4a8a') => g(x, y, s, el(0, 0, 7, 5, f) + l('M6-1v-26q10 2 12 12', f, 3));
  const man = (x, y, s = 1, o = {}) => { const { shirt = '#e07a4f', pants = '#3f5573', hair = '#2b2530', skin = '#f3cda6', L = [-26, -38], R = [26, -38] } = o, b = o.robe || o.dress; return g(x, y, s,
    (o.long ? p('M-19-96q-6 34 2 46h34q8-12 2-46z', hair) : '') + (o.sit ? l('M-8-30q2 14 18 14v14M6-30q14 0 20 14v14', b || pants, 11) : b ? '' : l('M-8-32V-3M8-32V-3', pants, 11) + l('M-10-1h-5M10-1h5', '#33302f', 6)) +
    (b ? p(o.robe ? 'M-14-72h28l12 70h-52z' : 'M-13-72h26l14 48h-54z', b) + (o.dress ? l('M-7-24V-2M7-24V-2', skin, 7) + l('M-9-1h-3M9-1h3', '#33302f', 6) : '') : r(-16, -74, 32, 46, shirt, 10)) + l(`M-13-66L${L.join(' ')}M13-66L${R.join(' ')}`, b || shirt, 9) + c(...L, 5, skin) + c(...R, 5, skin) +
    c(0, -92, 18, skin) + p('M-19-92q0-20 19-20t19 20q-6-9-19-9t-19 9z', hair) + (o.bun ? c(0, -115, 7, hair) : '') + (o.cap ? p('M-20-96q0-20 20-20t20 20h12v5h-52z', o.cap) : '') + (o.old ? p('M-9-82q9 6 18 0-1 18-9 22-8-4-9-22z', '#f4f1ea') : '') +
    c(-6, -90, 2.3, '#23242c') + c(7, -90, 2.3, '#23242c') + l(o.sad ? 'M-4-80q5-5 10 0' : 'M-4-83q5 5 10 0', '#a03f36', 2.3)); };
  const say = ["剛插好秧的水田，還沒有人", "小鴨子排隊走進綠色的稻田", "鴨子吃掉害蟲，稻子長高了", "稻田裡冒出點點金黃的稻穗", "太陽升起，稻田一片金黃", "豐收的稻田裡，農夫和鴨子一起唱歌"][n];
  const sky = at(['#cfe0e2', '#eaf1ee'], ['#a9d8ec', '#eaf6f2'], ['#9fd4ee', '#eef8ee'], ['#a6d6ea', '#fdf3d4'], ['#ffc978', '#fff0c4'], ['#ffb869', '#fff0bf']);
  const stem = at('#8dba74', '#7dbb5e', '#4f9b45', '#5b9f45', '#cfa336', '#dba92f'), h = at(12, 16, 34, 40, 42, 42);
  const rice = (x, y, s, i) => g(x, y, s, l(`M0 0q-3-${h * .6} -9-${h}M0 0V-${h + 5}M0 0q3-${h * .6} 9-${h}`, stem, 3.4) + on(3, l(`M0-${h + 5}q9-2 12 9M-9-${h}q-9 0-11 9`, n > 3 || i % 2 ? '#f2b72c' : '#a5c04e', 5)));
  const row = (y, s, d) => { let t = ''; for (let x = 16 + d, i = 0; x < 800; x += 44, i++) t += rice(x, y, s, i); return t; };
  const duck = (x, y, s, a = 0) => g(x, y, s, p('M-30-6q-2 24 26 24 30 0 32-24-16 8-30 2-14-8-28-2z', '#fff8e2') + p('M-30-6l-10-8 4 16z', '#fff8e2') + c(26, -20, 13, '#fff8e2') + p('M37-22l15 4-14 6z', '#ff9d2e') + c(29, -23, 2.5, '#26313a') + p('M-16 0q14-10 24 2-8 12-24-2z', '#f0dfb4') + (a ? note(56, -36, .8, '#7a4a1e') : ''));
  const draw = on(4, sun(650, 74, 40, '#fff0b0')) + cloud(150, 60, 1) + cloud(430, 44, .75) + peaks(170, at('#a9bcbc', '#8fbfae', '#86bb9f', '#8fba94', '#c49a6c', '#c78f5f'), 80) + hills(196, at('#9fb39f', '#8cc07f', '#79b36c', '#8bb568', '#b59a54', '#bb9a4c'), 34) + house(96, 206, .7) + r(0, 200, 800, 120, at('#a9bfb9', '#8fc3c4', '#84bdbb', '#9cc0a4', '#d9b65a', '#e0b84f')) + row(228, .8, 0) + on(1, duck(250, 236, .8) + duck(330, 238, .8) + duck(410, 236, .8, n > 1)) + row(264, 1, 20) + on(2, duck(520, 276, 1) + duck(620, 274, 1, 1)) + (n === 2 ? c(660, 290, 4, '#5a3a22') + c(480, 294, 4, '#5a3a22') : '') + on(5, man(706, 282, 1.05, { shirt: '#4f83b5', cap: '#e8cf8a', L: [-30, -98], R: [30, -98] }) + bird(560, 112, .7) + note(740, 130, 1.1, '#7a4a1e')) + row(306, 1.2, 4);
  return `<svg class="scene" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="〈稻間鴨〉插圖：${say}"><defs><linearGradient id="sky4b01" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="800" height="320" fill="url(#sky4b01)"/>${draw}</svg>`;
}
