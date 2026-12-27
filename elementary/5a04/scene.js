// 桌遊插圖：n 從 0 到 5。桌遊店開門、棋盤和撲克牌、骰子和笑聲、全家一起玩，順序和課文相同。
function lessonScene(n) {
  const on = (k, a, b = '') => n >= k ? a : b;
  const eye = (x, y, r = 2.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#22252b"/>`;
  const laugh = on(3, '<path d="M-9-4q9 14 18 0z" fill="#8f2f2f"/>', '<path d="M-6-3q6 5 12 0" stroke="#8f2f2f" stroke-width="2.600" fill="none" stroke-linecap="round"/>');
  const head = (x, y, skin, hair, body, extra = '') => `<g transform="translate(${x} ${y})"><path d="M-36 92q-4-58 36-62 40 4 36 62z" fill="${body}"/><circle r="27" fill="${skin}"/>${hair}${eye(-9, -6)}${eye(9, -6)}<g transform="translate(0 8)">${laugh}</g><ellipse cx="-17" cy="5" rx="5" ry="3" fill="#f08a7a" opacity=".55"/><ellipse cx="17" cy="5" rx="5" ry="3" fill="#f08a7a" opacity=".55"/>${extra}</g>`;
  const short = c => `<path d="M-28-2q-3-32 28-32t28 32q-10-16-28-16t-28 16z" fill="${c}"/>`;
  const bob = c => `<path d="M-29 14q-8-50 29-50t29 50q-8-2-8-18-16-2-26-14-6 12-16 14 0 16-8 18z" fill="${c}"/>`;
  const boy = head(206, 128, '#f4cda6', short('#3a2a24'), '#3f8f7a');
  const mom = head(318, 112, '#f7d5b4', bob('#5a3826'), '#d5703a');
  const grandpa = head(476, 112, '#efc49c', '<path d="M-28 0q-2-16 6-20M28 0q2-16-6-20" stroke="#e3e0da" stroke-width="9" fill="none" stroke-linecap="round"/>', '#6a7fae', '<path d="M-9-6m-9 0a9 9 0 1 0 18 0 9 9 0 1 0-18 0M9-6m-9 0a9 9 0 1 0 18 0 9 9 0 1 0-18 0" fill="none" stroke="#6b6055" stroke-width="2.200"/><path d="M-11 6q11-7 22 0" stroke="#e3e0da" stroke-width="5" fill="none" stroke-linecap="round"/>');
  const girl = head(594, 130, '#f7d5b4', '<circle cx="-27" cy="-18" r="12" fill="#3a2a24"/><circle cx="27" cy="-18" r="12" fill="#3a2a24"/>' + short('#3a2a24'), '#c9527a');
  const table = `<path d="M96 208h608l62 78H34z" fill="${on(1, '#c08a4c', '#a89d90')}"/><path d="M34 286h732v20H34z" fill="${on(1, '#96642f', '#8d8378')}"/>${on(1, '<path d="M150 214h500l44 60H106z" fill="#f3e3bd"/><path d="M160 219h480l36 50H124z" fill="none" stroke="#2f8a74" stroke-width="3" stroke-dasharray="10 7"/>')}`;
  const cell = Array.from({ length: 16 }, (_, i) => { const r = i >> 2, c = i % 4, y = 221 + r * 11, w = 24 + r * 2, x = 400 + (c - 2) * w; return `<path d="M${x} ${y}h${w}l${(c - 1) * .5} 11h${-w - 1}z" fill="${(r + c) % 2 ? '#7b4c22' : '#f0d49c'}"/>`; }).join('');
  const board = `<path d="M340 216h120l12 54H328z" fill="#a86a2e"/>${cell}`;
  const pawn = (x, y, c) => `<g transform="translate(${x} ${y})"><path d="M-8 2q6-6 5-14h6q-1 8 5 14z" fill="${c}"/><circle cy="-13" r="6" fill="${c}"/></g>`;
  const card = (x, y, r, s, c) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(1 .8)"><rect x="-13" y="-19" width="26" height="38" rx="4" fill="#fff" stroke="#c9bfae" stroke-width="1.500"/><path d="${s}" fill="${c}"/></g>`;
  const HT = 'M0 9q-14-9-9-16 5-5 9 1 4-6 9-1 5 7-9 16z', SP = 'M0-10q14 10 9 15-5 4-8-1l2 7h-6l2-7q-3 5-8 1-5-5 9-15z', DI = 'M0-11l8 11-8 11-8-11z';
  const cards = card(238, 240, -24, HT, '#c8323c') + card(258, 236, -8, SP, '#22252b') + card(280, 238, 10, DI, '#c8323c') + card(528, 236, -8, SP, '#22252b') + card(550, 238, 8, HT, '#c8323c');
  const die = (x, y, r, p) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-13" y="-13" width="26" height="26" rx="6" fill="#fff" stroke="#c4b69c" stroke-width="2"/>${p.map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3" fill="#c8323c"/>`).join('')}</g>`;
  const dice = die(304, 196, 18, [[-6, -6], [0, 0], [6, 6]]) + die(500, 190, -20, [[-6, -6], [6, 6], [-6, 6], [6, -6], [0, 0]]) + '<path d="M286 172q8-16 22-10M520 166q-8-14-22-8" stroke="#2f8a74" stroke-width="3.500" fill="none" stroke-linecap="round"/>';
  const ha = [[150, 84, -14], [396, 64, 0], [656, 86, 14]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})" stroke="#e08a1e" stroke-width="5" stroke-linecap="round"><path d="M-16 8l-7-14M0 4v-16M16 8l7-14"/></g>`).join('');
  const shelf = `<g><path d="M20 92h130M650 92h130" stroke="#96642f" stroke-width="8"/>${[[26, 34, '#c8523a'], [62, 28, '#2f8a74'], [92, 48, '#e0a03a'], [656, 30, '#6a7fae'], [688, 46, '#c9527a'], [736, 36, '#2f8a74']].map(([x, w, c], i) => `<rect x="${x}" y="${52 + i % 3 * 8}" width="${w}" height="${36 - i % 3 * 8}" rx="3" fill="${c}"/><path d="M${x + 7} ${70 + i % 3 * 4}h${w - 14}" stroke="#fff" stroke-width="4" opacity=".8"/>`).join('')}</g>`;
  const sign = `<g transform="translate(400 38)"><path d="M-60-38v18M60-38v18" stroke="#96642f" stroke-width="4"/><rect x="-86" y="-22" width="172" height="44" rx="10" fill="#7a5200"/><rect x="-79" y="-15" width="158" height="30" rx="6" fill="none" stroke="#ffd98a" stroke-width="2.500"/><g transform="scale(.8)">${pawn(-60, 8, '#ffd98a')}${pawn(60, 8, '#ffd98a')}</g><path d="M-30 0h60" stroke="#ffd98a" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 14"/></g>`;
  const lamp = '<path d="M250 0v26M550 0v26" stroke="#6b5232" stroke-width="3"/><path d="M226 44q0-20 24-20t24 20zM526 44q0-20 24-20t24 20z" fill="#e0a03a"/><path d="M226 44h48l30 110H196zM526 44h48l30 110H496z" fill="#fff2c0" opacity=".45"/>';
  const bits = Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 97 + 30) % 790}" cy="${(i * 53 + 14) % 160}" r="${3 + i % 3}" fill="${['#e08a1e', '#2f8a74', '#c9527a', '#6a7fae'][i % 4]}"/>`).join('');
  const chairs = '<path d="M176 208v-70h60v70M288 208v-86h60v86M446 208v-86h60v86M564 208v-70h60v70" fill="none" stroke="#9b9186" stroke-width="9" stroke-linejoin="round"/>';
  const say = ['空空的桌子和椅子', '桌遊店開門了，桌子鋪上桌布', '桌上擺好棋盤和撲克牌', '骰子滾動，兩個孩子笑了', '媽媽和爺爺也一起來玩', '全家圍著桌子，玩得好開心'][n];
  return `<svg class="scene" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="桌遊插圖：${say}">
    <rect width="800" height="320" fill="${['#d9d5ce', '#fbeccb', '#fbe8c0', '#fce6b8', '#fde4b2', '#ffe4ac'][n]}"/><path d="M0 250h800v70H0z" fill="${on(1, '#d8b27a', '#c0b8ac')}"/>${on(1, shelf + sign + lamp)}
    ${chairs}${on(3, boy + girl)}${on(4, mom + grandpa)}${table}${on(2, board + cards + pawn(372, 240, '#c8323c') + pawn(428, 252, '#2f8a74') + pawn(402, 230, '#e0a03a'))}${on(3, dice)}${n === 3 ? '' : on(4, ha)}${on(5, bits)}</svg>`;
}
