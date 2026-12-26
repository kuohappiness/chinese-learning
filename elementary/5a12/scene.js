// 克林街插圖：n 從 0 到 5，學得越多，街道變得越整潔。順序和課文情節相同。
function lessonScene(n) {
  const on = (k, a, b = '') => n >= k ? a : b;
  const sky = ['#cbc2b0', '#c6ccc9', '#b9d3dd', '#a9d9ea', '#96dbf4', '#86d8f8'][n];
  const house = (x, w, h, wall, roof, door, fixed) => `<g transform="translate(${x} ${232 - h})">
    <path d="M-12 6 ${w / 2} -52 ${w + 12} 6Z" fill="${roof}"/><rect y="4" width="${w}" height="${h - 4}" fill="${wall}"/>
    ${fixed ? '' : `<path d="M8 ${h * .55}l13-9 9 7-5 15-14 2zM${w - 34} 16l18-4 6 12-15 9zM${w * .42} ${h - 18}l12-7 8 12-13 8z" fill="#8d7f6c" opacity=".55"/><path d="M${w * .7} 5l-7 18 9 9-6 17" fill="none" stroke="#6f6353" stroke-width="2"/>`}
    <rect x="${w - 44}" y="${h - 62}" width="30" height="62" fill="${door}"/><circle cx="${w - 20}" cy="${h - 30}" r="2.5" fill="#fff"/></g>`;
  const win = (x, y, lit) => `<rect x="${x}" y="${y}" width="40" height="36" fill="${lit ? '#ffe9a3' : '#6d7780'}" stroke="#fff" stroke-width="4"/><path d="M${x + 20} ${y}v36M${x} ${y + 18}h40" stroke="#fff" stroke-width="3"/>`;
  const slats = [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const x = 268 + i * 21, t = n >= 3 ? 0 : [0, -14, 6, 24, 0, -8, 32, 5][i]; return n < 3 && i == 4 ? '' : `<path transform="rotate(${t} ${x + 6} 248)" d="M${x} 248v-38l6-8 6 8v38z" fill="${on(3, '#fff', '#a08a6c')}" stroke="${on(3, '#c9d6e2', '#7b684d')}"/>`; }).join('');
  const flowers = [276, 300, 324, 348, 372, 396, 420].map((x, i) => `<path d="M${x} 252v-15" stroke="#3f8a4a" stroke-width="3"/><circle cx="${x}" cy="${234 - i % 2 * 4}" r="6.5" fill="${['#f25f5c', '#ffd24a', '#ff9ec4'][i % 3]}"/><circle cx="${x}" cy="${234 - i % 2 * 4}" r="2.3" fill="#fff"/>`).join('');
  const lamp = x => `<path d="M${x} 262V128q0-14 15-14h7" fill="none" stroke="#2c3e57" stroke-width="6" stroke-linecap="round"/><path d="M${x + 14} 114h22l5 13h-32z" fill="#2c3e57"/><ellipse cx="${x + 25}" cy="131" rx="13" ry="6" fill="#ffe27a"/>`;
  const tree = (x, y) => `<path d="M${x} ${y}v-46" stroke="#7a5836" stroke-width="9"/><circle cx="${x}" cy="${y - 66}" r="29" fill="#4d9d57"/><circle cx="${x - 20}" cy="${y - 50}" r="19" fill="#5cb167"/><circle cx="${x + 20}" cy="${y - 50}" r="19" fill="#5cb167"/>`;
  const girl = `<g transform="translate(612 194)">
    ${on(1, '', '<path d="M-23 -13q-5 -36 23 -34t23 36l5 13-11-4-3 9-9-7-6 8-8-8-9 8-2-10-8 3z" fill="#4a3222"/>')}
    <path d="M-9 74v26M9 74v26" stroke="#e8b98f" stroke-width="8"/><path d="M-15 102h13M3 102h13" stroke="${on(1, '#d8413c', '#5c5148')}" stroke-width="7" stroke-linecap="round"/>
    <path d="M-14 34L${on(1, '-34 12', '-27 56')}M14 34L${on(1, '35 14', '27 56')}" stroke="${on(1, '#e8b98f', '#8b8478')}" stroke-width="8" stroke-linecap="round"/>
    ${on(1, '<path d="M-15 22h30l17 56h-64z" fill="#2563c9"/><path d="M-19 44h38" stroke="#fff" stroke-width="4"/><path d="M-9 22l9 9 9-9" fill="#fff"/>', '<path d="M-18 24h36l4 38h-44z" fill="#8b8478"/><path d="M-19 60h38l3 18h-44z" fill="#6f675c"/><path d="M-9 36h10v9h-10z" fill="#736b60"/>')}
    <circle r="21" fill="#f3cda6"/>${on(1, '<path d="M-22 1q-2-26 22-25t22 25q-7-13-19-14-13 1-25 14z" fill="#4a3222"/><circle cx="-24" cy="2" r="8" fill="#4a3222"/><circle cx="24" cy="2" r="8" fill="#4a3222"/><path d="M-30-8l9 5-3-10zM30-8l-9 5 3-10z" fill="#ffd24a"/>', '<path d="M-22 1q-4-25 21-26 27 2 23 27l-8-9-6 6-6-9-8 9-6-7z" fill="#4a3222"/><path d="M-14 9l7 3M9 11l6-4" stroke="#a88560" stroke-width="3"/>')}
    <circle cx="-7" cy="3" r="2.6" fill="#2a2320"/><circle cx="8" cy="3" r="2.6" fill="#2a2320"/><path d="M-6 11q7 ${on(1, 8, 5)} 13 0" fill="none" stroke="#b1493f" stroke-width="2.5" stroke-linecap="round"/></g>`;
  const say = ['街道又髒又亂，小女孩穿著舊毛衣', '小女孩穿上了藍色連身裙', '家裡的飯桌鋪上了桌布', '柵欄修好了，院子裡開了花', '鄰居粉刷了房屋，街上有了路燈和人行道', '克林街成為整潔的街道'][n];
  return `<svg class="scene" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="克林街插圖：${say}">
    <rect width="800" height="320" fill="${sky}"/>${on(2, `<circle cx="716" cy="54" r="${on(5, 34, 28)}" fill="#ffd24a"/>`)}
    <path d="M0 190q120-60 250-22t250-10 300 14v70H0z" fill="${on(3, '#8cc98a', on(1, '#a5ab8c', '#a79f88'))}"/>
    ${on(5, '<path d="M92 48q10-11 19 0 9-11 19 0M170 76q8-9 15 0 8-9 15 0" fill="none" stroke="#2c3e57" stroke-width="3"/><path d="M470 52q6-24 32-18 16-19 37 0 27-3 26 18z" fill="#fff"/>')}
    ${on(5, tree(226, 236) + tree(774, 240))}
    ${house(34, 168, 118, on(4, '#ffc56b', '#b7a88f'), on(4, '#c8503c', '#7d6b5b'), on(4, '#7a4a2b', '#5f5346'), n >= 4)}${win(54, 138, n >= 4)}
    ${house(262, 186, 132, on(3, '#fff3d9', '#b9ad99'), on(3, '#2f6fb7', '#75695e'), on(3, '#2f6fb7', '#5f5346'), n >= 3)}
    <rect x="284" y="122" width="88" height="62" fill="${on(2, '#ffe9a3', '#6d7780')}" stroke="#fff" stroke-width="5"/>
    ${on(2, '<circle cx="350" cy="142" r="9" fill="#f3cda6"/><path d="M341 141q0-12 10-12t9 13q-8-6-19-1z" fill="#4a3222"/><path d="M338 172l5-20h15l5 20z" fill="#d8413c"/><path d="M291 163h52l5 18h-62z" fill="#fff"/><path d="M291 163h52l1 6h-55z" fill="#e2574c"/><path d="M306 163v-9h9v9" fill="#2563c9"/><circle cx="310" cy="149" r="5" fill="#ffd24a"/>', '<path d="M291 164h52M298 164v17M336 164v17" stroke="#4c5258" stroke-width="4"/>')}
    ${house(640, 134, 108, on(4, '#9ddcc4', '#b0a48f'), on(4, '#e08a2e', '#7d6b5b'), on(4, '#fff', '#5f5346'), n >= 4)}${win(656, 148, n >= 4)}
    ${slats}${on(3, flowers)}
    <rect y="250" width="800" height="70" fill="${on(4, '#6b7684', '#a88f6b')}"/>
    ${on(4, `<rect y="246" width="800" height="24" fill="#dfe4e8"/><path d="M0 270h800" stroke="#aab4bd" stroke-width="4"/>${[60, 140, 220, 300, 380, 460, 540, 620, 700, 780].map(x => `<path d="M${x} 247v22" stroke="#bcc5cc" stroke-width="2"/>`).join('')}<path d="M20 299h760" stroke="#fff" stroke-width="4" stroke-dasharray="38 28"/>${lamp(450)}`, `<path d="M40 280q60-14 130 0t120 2M420 300q70-12 150 0M620 276q60-8 120 2" fill="none" stroke="#8b734f" stroke-width="5" stroke-linecap="round"/>${on(2, '', '<g fill="#e3d6bd" opacity=".75"><circle cx="110" cy="256" r="16"/><circle cx="133" cy="250" r="21"/><circle cx="158" cy="258" r="14"/><circle cx="488" cy="262" r="13"/><circle cx="506" cy="256" r="17"/></g>')}<path d="M208 262l22-5 7 13-20 7zM480 288l15-9 13 9-9 12z" fill="#e9e2d2" stroke="#8b734f"/>`)}
    ${on(5, '<path d="M526 262v-62" stroke="#2c3e57" stroke-width="5"/><rect x="491" y="180" width="70" height="25" rx="4" fill="#1f4e9c"/><text x="526" y="198" text-anchor="middle" font-size="16" font-weight="700" fill="#fff" font-family="inherit">克林街</text>')}
    ${girl}</svg>`;
}
