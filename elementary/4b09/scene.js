// 四下第九課〈單車遊日月潭〉的插圖：n 從 0 到 5，學完一組就多一些變化。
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
  const peaks = (y, f, h = 100) => p(`M0 ${y}l96-${h * .8 | 0} 70 ${h * .5 | 0} 92-${h} 96 ${h} 74-${h * .5 | 0} 88 ${h * .6 | 0} 96-${h * .9 | 0} 100 ${h * .8 | 0} 88-${h * .5 | 0}V320H0z`, f);
  const ground = (y, f) => p(`M0 ${y}q200-22 400-6 200-18 400 4V320H0z`, f);
  const gull = (x, y, s = 1, k = '#fff') => g(x, y, s, l('M-18-6q10-8 18 4 8-12 18-4', k, 3.5));
  const fly = (x, y, s = 1, f = '#ffc94f') => g(x, y, s, p('M0 0q-20-22-22-4 0 12 22 6 22 6 22-6-2-18-22 4zM0 2q-14 4-10 14 6 6 10-10 4 16 10 10 4-10-10-14z', f) + l('M0-6v18', '#3b2b2b', 2.5));
  const heart = (x, y, s = 1, f = '#ef6b7b') => g(x, y, s, p('M0 14q-24-16-18-28 8-10 18 2 10-12 18-2 6 12-18 28z', f));
  const man = (x, y, s = 1, o = {}) => { const { shirt = '#e07a4f', pants = '#3f5573', hair = '#2b2530', skin = '#f3cda6', L = [-26, -38], R = [26, -38] } = o, b = o.robe || o.dress; return g(x, y, s,
    (o.long ? p('M-19-96q-6 34 2 46h34q8-12 2-46z', hair) : '') + (o.sit ? l('M-8-30q2 14 18 14v14M6-30q14 0 20 14v14', b || pants, 11) : b ? '' : l('M-8-32V-3M8-32V-3', pants, 11) + l('M-10-1h-5M10-1h5', '#33302f', 6)) +
    (b ? p(o.robe ? 'M-14-72h28l12 70h-52z' : 'M-13-72h26l14 48h-54z', b) + (o.dress ? l('M-7-24V-2M7-24V-2', skin, 7) + l('M-9-1h-3M9-1h3', '#33302f', 6) : '') : r(-16, -74, 32, 46, shirt, 10)) + l(`M-13-66L${L.join(' ')}M13-66L${R.join(' ')}`, b || shirt, 9) + c(...L, 5, skin) + c(...R, 5, skin) +
    c(0, -92, 18, skin) + p('M-19-92q0-20 19-20t19 20q-6-9-19-9t-19 9z', hair) + (o.bun ? c(0, -115, 7, hair) : '') + (o.cap ? p('M-20-96q0-20 20-20t20 20h12v5h-52z', o.cap) : '') + (o.old ? p('M-9-82q9 6 18 0-1 18-9 22-8-4-9-22z', '#f4f1ea') : '') +
    c(-6, -90, 2.3, '#23242c') + c(7, -90, 2.3, '#23242c') + l(o.sad ? 'M-4-80q5-5 10 0' : 'M-4-83q5 5 10 0', '#a03f36', 2.3)); };
  const say = ["清晨的湖面，霧還沒散", "單車來到湖邊，準備出發", "太陽升起，車道架在水面上", "木棧道旁，看得見水社大山", "落羽松變紅變黃，站上眺望平臺", "湖光山色都到齊，一家人騎車遊湖"][n];
  const sky = at(['#cfd8da', '#e6ebea'], ['#bfe0ea', '#eef5f2'], ['#ffc98a', '#fff1cc'], ['#a3d8ef', '#eef8f2'], ['#93d0ec', '#f7f5e0'], ['#86caea', '#fdf3d4']);
  const lake = at('#b4c2c4', '#7fb7c4', '#7fb4bd', '#4fa3bd', '#4299b8', '#3b92b4');
  const bike = (x, y, s, f, shirt, o = {}) => g(x, y, s, c(-34, -20, 20, 'none') + each([-34, 34], q => `<circle cx="${q}" cy="-20" r="19" fill="none" stroke="#33414a" stroke-width="4"/>` + l(`M${q}-39v38M${q - 19}-20h38`, '#8b989f', 1.5)) + l('M-34-20l18-32h34l-20 32zM-16-52l14 32M18-52l16 32M18-52l-4-12h12M-22-56h12', f, 5) + (o.empty ? '' : l('M-14-60q18 14 12 30l6 22', '#3f5573', 10) + l('M-14-62L2-102', shirt, 20) + l('M4-96l22 30', shirt, 8) + c(8, -124, 17, '#f3cda6') + p('M-11-126q0-20 19-20t20 18h8v5h-47z', o.cap || '#e2574c') + c(14, -122, 2.2, '#23242c') + l('M12-115q5 3 9-1', '#a03f36', 2)));
  const fir = (x, y, s, f) => g(x, y, s, r(-3, -20, 7, 22, '#7a5236') + p('M0-130q22 60 26 112h-52q4-52 26-112z', f) + l('M-14-50l14 12 14-14M-10-80l10 8 10-10', '#fff', 2, .25));
  const firs = each([[430, '#e08a3a'], [462, '#c9523a'], [494, '#e9b23f'], [526, '#d0693a'], [558, '#b8453a'], [590, '#ecbf4e']], (x, f, i) => fir(x, 238, .75 + (i % 2) * .08, n > 3 ? f : '#7fae72'));
  const draw = (n === 2 ? sun(560, 116, 38, '#fff0b0') : on(3, sun(690, 54, 28))) + (n > 2 ? cloud(150, 56) + cloud(470, 42, .7) : '') + peaks(170, at('#b3c0c0', '#9fc0bf', '#c39a86', '#6fa391', '#649b88', '#5a9380'), 110) + on(3, p('M250 172l110-112 40 34 34-20 120 98z', '#4d8a74') + l('M330 96q24 18 20 40M400 96q4 22 24 34', '#6fae92', 4, .7)) + hills(186, at('#aab8b2', '#8fb89a', '#a99a78', '#7bb07f', '#72ab76', '#6aa56e'), 34)
   + r(0, 184, 800, 110, lake) + each([[120, 204], [300, 214], [470, 202], [640, 216], [220, 236], [560, 240]], (x, y) => l(`M${x} ${y}h46`, '#fff', 3, .5)) + (n === 2 ? el(560, 200, 60, 7, '#fff0b0', .7) : '') + to(2, each([[180, 172, 190], [460, 184, 230], [700, 168, 150], [320, 206, 200]], (x, y, w) => el(x, y, w, 16, '#fff', n ? .4 : .75)))
   + on(3, firs + p('M400 246q100-14 220-4l-10 12q-100-10-200 4z', '#9dba7a')) + on(2, r(0, 262, 800, 12, '#c69a62') + each([...Array(17).keys()], i => r(i * 50 + 6, 270, 8, 26, '#8f6a42')) + l('M0 240H800', '#a87b4a', 5) + each([...Array(17).keys()], i => r(i * 50 + 7, 238, 5, 26, '#a87b4a'))) + ground(on(2, 290, 262), at('#a8b3a0', '#8fc271'))
   + on(4, r(664, 176, 116, 12, '#dfe3e2', 3) + r(676, 188, 8, 100, '#b9c2c2') + r(760, 188, 8, 100, '#b9c2c2') + l('M664 176v-24h116v24M693 152v24M722 152v24M751 152v24', '#8b989f', 3) + man(704, 176, .5, { shirt: '#e8a13c', R: [22, -84] }) + man(738, 176, .5, { dress: '#e8708a', long: 1 }))
   + on(1, bike(at(0, 130, 230, 310, 400, 330), at(0, 306, 306, 306, 306, 306), .85, '#e2574c', '#3f8fc4', { empty: n === 1 })) + on(5, bike(480, 308, .72, '#3f9a6a', '#f2b33d', { cap: '#3f7fc4' }) + bike(190, 308, .78, '#6a5acd', '#e8708a', { cap: '#f2c744' }) + gull(300, 110, .9, '#fff') + gull(350, 130, .7, '#fff') + heart(410, 180, .7) + fly(620, 270, 1));
  return `<svg class="scene" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="〈單車遊日月潭〉插圖：${say}"><defs><linearGradient id="sky4b09" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="800" height="320" fill="url(#sky4b09)"/>${draw}</svg>`;
}
