// 四下第五課〈快樂兒童日〉的插圖：n 從 0 到 5，學完一組就多一些變化。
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
  const block = (x, y, w, h, f, win = '#ffe9a8') => { let t = r(x, y - h, w, h, f, 3); for (let i = x + 9; i < x + w - 12; i += 20) for (let j = y - h + 12; j < y - 18; j += 24) t += r(i, j, 10, 13, win, 1); return t; };
  const heart = (x, y, s = 1, f = '#ef6b7b') => g(x, y, s, p('M0 14q-24-16-18-28 8-10 18 2 10-12 18-2 6 12-18 28z', f));
  const note = (x, y, s = 1, f = '#5b4a8a') => g(x, y, s, el(0, 0, 7, 5, f) + l('M6-1v-26q10 2 12 12', f, 3));
  const man = (x, y, s = 1, o = {}) => { const { shirt = '#e07a4f', pants = '#3f5573', hair = '#2b2530', skin = '#f3cda6', L = [-26, -38], R = [26, -38] } = o, b = o.robe || o.dress; return g(x, y, s,
    (o.long ? p('M-19-96q-6 34 2 46h34q8-12 2-46z', hair) : '') + (o.sit ? l('M-8-30q2 14 18 14v14M6-30q14 0 20 14v14', b || pants, 11) : b ? '' : l('M-8-32V-3M8-32V-3', pants, 11) + l('M-10-1h-5M10-1h5', '#33302f', 6)) +
    (b ? p(o.robe ? 'M-14-72h28l12 70h-52z' : 'M-13-72h26l14 48h-54z', b) + (o.dress ? l('M-7-24V-2M7-24V-2', skin, 7) + l('M-9-1h-3M9-1h3', '#33302f', 6) : '') : r(-16, -74, 32, 46, shirt, 10)) + l(`M-13-66L${L.join(' ')}M13-66L${R.join(' ')}`, b || shirt, 9) + c(...L, 5, skin) + c(...R, 5, skin) +
    c(0, -92, 18, skin) + p('M-19-92q0-20 19-20t19 20q-6-9-19-9t-19 9z', hair) + (o.bun ? c(0, -115, 7, hair) : '') + (o.cap ? p('M-20-96q0-20 20-20t20 20h12v5h-52z', o.cap) : '') + (o.old ? p('M-9-82q9 6 18 0-1 18-9 22-8-4-9-22z', '#f4f1ea') : '') +
    c(-6, -90, 2.3, '#23242c') + c(7, -90, 2.3, '#23242c') + l(o.sad ? 'M-4-80q5-5 10 0' : 'M-4-83q5 5 10 0', '#a03f36', 2.3)); };
  const say = ["空空的廣場", "廣場掛上彩旗，熱鬧起來", "穿燈籠褲和披白紗的小朋友來了", "戴頭巾、穿泡泡袖的朋友一起跳舞", "鯉魚旗在風中游來游去", "世界各國的小朋友手牽手慶祝兒童節"][n];
  const sky = at(['#d3d7dc', '#ecebe8'], ['#a5d8f2', '#f3f6e6'], ['#98d3f2', '#fbf1dc'], ['#8ccff2', '#fdf0d8'], ['#7fc8f2', '#fdf2dc'], ['#74c1f0', '#fff0c8']);
  const flags = each([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], i => { const x = 20 + i * 58, y = 36 + Math.sin(i / 13 * Math.PI * 2 - 1.57) * -14 + 14; return p(`M${x} ${y}h34l-17 30z`, ['#ef6b7b', '#ffc94f', '#58a8d8', '#79bf6a', '#b18be0'][i % 5]); });
  const koi = (x, y, s, f, b) => g(x, y, s, p('M0-16q60-14 120 0l26-14-8 30 8 30-26-14q-60 14-120 0-10-16 0-32z', f) + el(2, 0, 7, 15, '#fff') + c(24, -4, 8, '#fff') + c(25, -4, 4, '#222') + each([50, 72, 94], q => l(`M${q}-11q12 11 0 22`, b, 4, .8)));
  const turk = (x, y, s) => man(x, y, s, { shirt: '#c8413b', pants: '#2f5d9a', L: [-28, -56], R: [28, -56] }) + g(x, y, s, p('M-18-38h36l6 22q-10 8-20 0l-4-8-4 8q-10 8-20 0z', '#2f5d9a') + p('M-12-104h24l3-16h-30z', '#c8413b') + l('M10-120l8 12', '#ffd24f', 3) + p('M-16-74h10v36h-10zM6-74h10v36H6z', '#ffd24f'));
  const veil = (x, y, s) => g(x, y, s, p('M-24-98q24-32 48 0 8 50 22 86h-92q14-36 22-86z', '#fff', .92)) + man(x, y, s, { robe: '#e58fb0', long: 1, L: [-28, -56], R: [28, -56] });
  const china = (x, y, s) => man(x, y, s, { shirt: '#e0342f', pants: '#e0342f', L: [-28, -56], R: [28, -56] }) + g(x, y, s, c(-18, -110, 9, '#2b2530') + c(18, -110, 9, '#2b2530') + r(-3, -70, 6, 34, '#ffd24f'));
  const india = (x, y, s) => man(x, y, s, { robe: '#f0a03c', skin: '#c98d5e', L: [-28, -56], R: [28, -56] }) + g(x, y, s, p('M-22-94q-4-26 22-28 26 2 22 28-22-12-44 0z', '#2f9a8a') + c(0, -110, 4, '#ffd24f'));
  const rom = (x, y, s) => man(x, y, s, { dress: '#c94f4f', long: 1, hair: '#8a5a2c', L: [-28, -56], R: [28, -56] }) + g(x, y, s, c(-17, -66, 10, '#fff') + c(17, -66, 10, '#fff') + l('M-14-34h28', '#ffd24f', 4));
  const draw = on(1, sun(720, 90, 30)) + cloud(560, 96, .8) + block(20, 236, 60, 100, at('#bfc4c8', '#f2c9a0')) + block(92, 236, 50, 70, at('#c6cace', '#e9a7a0')) + block(640, 236, 58, 86, at('#c1c6ca', '#b9d3a8')) + block(710, 236, 70, 116, at('#c8ccce', '#a9c6e2')) + r(0, 234, 800, 90, at('#c9c8c2', '#efdcb8')) + el(400, 284, 330, 30, at('#c0bfb8', '#e4c894')) + on(1, l('M0 44Q200 80 400 50T800 44', '#8a6a4a', 2) + flags)
   + on(2, turk(300, 300, .95) + veil(376, 300, .95)) + on(3, china(224, 300, .9) + india(450, 300, .95) + rom(524, 300, .92) + note(180, 180, 1.1) + note(580, 170, 1))
   + on(4, l('M640 304V86', '#7a5a3c', 6) + c(640, 84, 7, '#ffd24f') + koi(646, 108, .82, '#2f4a6a', '#9fb8d0') + koi(646, 144, .72, '#e0453f', '#ffc4bd') + koi(646, 176, .6, '#3f8fd0', '#cfe6f8')) + on(5, man(150, 302, .85, { shirt: '#4faa6a', cap: '#ffd24f', L: [-28, -96], R: [28, -56] }) + heart(260, 158, .8) + heart(490, 160, .8) + each([[120, 130, '#ef6b7b'], [400, 118, '#ffc94f'], [90, 160, '#58a8d8']], (x, y, f) => l(`M${x} ${y + 18}q6 20-2 40`, '#9a8a7a', 1.5) + el(x, y, 14, 18, f)));
  return `<svg class="scene" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="〈快樂兒童日〉插圖：${say}"><defs><linearGradient id="sky4b05" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="800" height="320" fill="url(#sky4b05)"/>${draw}</svg>`;
}
