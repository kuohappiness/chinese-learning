{
const UI = LESSON.ui, LV = ['看字', '認得', '寫字', '會用'], IT = {}, FAMQ = {};
const GROUPS = LESSON.groups.map(g => ({ ...g, ids: g.items.map(a => {
  const [ch, zy, rad, out, total, word, mean, hint, sent, zx, cx, wx, more] = a;
  IT[ch] = { ch, zy, rad, out, total, word, mean, hint, sent, zx: zx.split(' '), cx: [...cx], wx: wx.split(' '), more, g: g.id };
  return ch;
}) }));
const ALL = Object.keys(IT);
const store = makeStore(UI.key + '-basic-v1', () => { if (!R) render(); else map(); });
const rec = store.get, put = store.put;

/* ---- 進度 ---- */
const lvDone = (g, l) => g.ids.filter(c => rec(c)['l' + l]).length, passed = (g, l) => lvDone(g, l) === g.ids.length;
const groupDone = g => [1, 2, 3].every(l => passed(g, l));
const learned = c => [1, 2, 3].every(l => rec(c)['l' + l]);
const due = () => ALL.filter(c => rec(c).l2 && (rec(c).due || 0) <= today() && (rec(c).box || 0) < 3);
const wrong = () => ALL.filter(c => rec(c).miss && !(rec(c).box > 0)).sort((a, b) => rec(b).miss - rec(a).miss);
const readOk = () => READ.filter((_, i) => rec('r' + i).ok).length, famOk = f => !!rec('f-' + f.id).ok;
const polyOk = p => !!rec('p-' + p.ch).ok, pairAll = LESSON.families.length + LESSON.poly.length, pairDone = () => LESSON.families.filter(famOk).length + LESSON.poly.filter(polyOk).length;
const readDone = () => readOk() === READ.length && !!rec('order').ok;
// 插圖依照課文順序變化，所以前一組完成，才會出現下一組的來賓
const stage = () => { let n = 0; for (const g of GROUPS) { if (!groupDone(g)) return n; n++; } return readDone() ? 5 : 4; };

/* ---- 版面 ---- */
let R = null, T = null, look = 0, mapOpen = false, tab = '';
const G = id => GROUPS.find(g => g.id === id), route = () => location.hash.slice(1) || 'today';
const link = (h, t, sm = '', ok) => `<a href="#${h}" class="${route() === h ? 'on' : ''}"${route() === h ? ' aria-current="page"' : ''}>${t}${sm ? `<small class="${ok ? 'ok' : ''}">${sm}</small>` : ''}</a>`;
const map = () => {
  const d = due().length, bad = wrong().length, fam = pairDone();
  $('#map').innerHTML = `<button id="menu" aria-expanded="${mapOpen}">目錄</button><div class="brand">國語學習網<small>${UI.grade}　${UI.title}</small></div><div class="in">
  ${link('today', '今天')}<h4>學生字</h4>${GROUPS.map(g => { const n = g.ids.filter(learned).length; return link('g-' + g.id, g.name, `${n}/${g.ids.length}`, n === g.ids.length); }).join('')}
  <h4>比一比</h4>${link('family', '形近字和多音字', `${fam}/${pairAll}`, fam === pairAll)}
  <h4>讀懂課文</h4>${link('story', UI.flow, rec('order').ok ? '完成' : '', 1)}${link('read', '想一想', `${readOk()}/${READ.length}`, readOk() === READ.length)}
  <h4>複習</h4>${link('review', '到期複習', d ? d + ' 個字' : '')}${link('wrong', '錯題本', bad ? bad + ' 個字' : '')}${link('write', '筆順練習')}${link('parent', '給家長和老師')}</div>`;
  $('#map').classList.toggle('open', mapOpen);
};
const stepbar = (g, on) => `<div class="steps">${LV.map((t, l) => `<button data-step="${l}" data-g="${g.id}" class="${on === l ? 'on' : l && passed(g, l) ? 'done' : ''}"${on === l ? ' aria-current="step"' : ''}>${l && passed(g, l) && on !== l ? '✓ ' : ''}${t}</button>`).join('')}</div>`;
const nextStep = () => { for (const g of GROUPS) for (const l of [1, 2, 3]) if (!passed(g, l)) return { g, l }; return null; };
const fill = (it, tag) => it.sent.replace('＿＿', tag);
const speak = it => `${it.word}。意思是，${it.mean}。例如，${fill(it, it.word)}`;
const V = {
  today() {
    const d = due(), n = nextStep(), s = stage();
    const goal = s < 4 ? UI.next(GROUPS[s].name) : s === 4 ? UI.read : UI.all;
    return `${lessonScene(s)}<p class="cap">${s ? GROUPS[Math.min(s, 4) - 1].done + '。' : UI.start}${goal}</p>
    ${d.length ? `<div class="block"><h2>先複習</h2><p>有 ${d.length} 個寫對過的字，該再寫一次了。</p><button class="go" data-start="v">複習 ${Math.min(5, d.length)} 個字</button></div>` : ''}
    ${n ? `<div class="block"><h2>${store.any() ? '接著學' : '從這裡開始'}：${n.g.name}</h2><p>${n.g.tip}</p><p class="kai" style="font-size:36px;line-height:1.4">${n.g.ids.join('　')}</p><button class="${d.length ? '' : 'go'}" ${n.l === 1 && !lvDone(n.g, 1) ? `data-open="g-${n.g.id}">先看字` : `data-start="${n.l}" data-g="${n.g.id}">練習「${LV[n.l]}」`}</button></div>`
    : readDone() ? '<div class="block"><h2>這一課都學完了</h2><p>可以去比一比長得很像的字，或是換到進階版。</p><button class="go" data-open="family">比一比</button></div>'
    : `<div class="block"><h2>生字都學完了</h2><p>接下來讀懂課文。</p><button class="go" data-open="${rec('order').ok ? 'read' : 'story'}">讀懂課文</button></div>`}`;
  },
  g(id) {
    const g = G(id), i = Math.min(look, g.ids.length - 1), it = IT[g.ids[i]], last = i === g.ids.length - 1;
    return `<h1>${g.name}</h1><p class="lede">${g.tip}</p>${stepbar(g, 0)}<div class="chips kai">${g.ids.map((c, k) => `<button data-look="${k}" class="${k === i ? 'on' : ''}">${c}</button>`).join('')}</div>
    <div class="block"><div class="one"><div><div id="pad" class="write"></div><div class="row" style="margin-top:12px"><button data-play>看筆順</button><button data-trace>描一描</button></div><p class="mu" id="ps" style="margin:8px 0 0">共 ${it.total} 畫</p></div>
    <div><div class="zy">${it.zy}</div><div class="w kai">${it.word}</div><p>${it.mean}。</p><div class="facts"><span>部首「${it.rad}」</span><span>部首外 ${it.out} 畫</span><span>總筆畫 ${it.total} 畫</span></div><p style="margin:8px 0 0">還可以造詞：${it.more}</p></div></div>
    <div class="more"><div class="ex"><i>例句</i><span>${fill(it, `<u>${it.word}</u>`)}</span><i>記法</i><span>${it.hint}</span></div><div class="row" style="margin-top:12px">${Voice.button(speak(it))}</div></div></div>
    <div class="row end"><button data-look="${i - 1}" ${i ? '' : 'disabled style="visibility:hidden"'}>上一個</button>${last ? `<button class="go" data-start="1" data-g="${g.id}">開始練習</button>` : `<button class="go" data-look="${i + 1}">下一個</button>`}</div>`;
  },
  family() {
    const n = LESSON.families.length, i = Math.min(look, n), f = LESSON.families[i];
    return `<h1>${f ? '長得很像的字' : '多音字'}</h1><p class="lede">${f ? '先找出不同的部分，再記讀音和造詞。' : '同一個字，意思不同，讀音就不同。'}</p><div class="chips kai">${LESSON.families.map((f, k) => `<button data-look="${k}" class="${k === i ? 'on' : ''}">${f.items[0][0]}</button>`).join('')}<button data-look="${n}" class="txt ${i === n ? 'on' : ''}">多音字</button></div>
    ${f ? `<div class="block"><h2>都有「${f.same}」</h2><table><thead><tr><th>字</th><th>不同的部分</th><th>讀音</th><th>造詞</th></tr></thead><tbody>${f.items.map(x => `<tr><td class="c kai">${x[0]}</td><td class="p">${x[2]}</td><td class="nb">${x[1]}</td><td>${x.slice(3).join('、')}</td></tr>`).join('')}</tbody></table></div><button class="go" data-start="f" data-g="${f.id}">練習這一組${famOk(f) ? '（已完成）' : ''}</button>`
    : LESSON.poly.map(p => `<div class="block"><h2>「${p.ch}」有兩個讀音</h2><table><thead><tr><th>讀音</th><th>意思</th><th>造詞</th></tr></thead><tbody>${p.rows.map(r => `<tr><td class="zy nb">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table><p style="margin:14px 0">${p.note}</p><button class="go" data-start="p" data-g="${p.ch}">練習「${p.ch}」${polyOk(p) ? '（已完成）' : ''}</button></div>`).join('')}`;
  },
  story() {
    const done = !!rec('order').ok;
    return `<h1>${UI.flow}</h1><p class="lede">${UI.flowLede}</p><div class="block"><ol class="flow">${FLOW.map(x => `<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join('')}</ol></div>
    <div class="block"><h2>排排看</h2><p>${UI.order}${done ? '你已經排對過了，可以再試一次。' : ''}</p><button class="go" data-start="o">開始排順序</button></div>`;
  },
  read() {
    return `<h1>想一想</h1><p class="lede">打開課本${UI.grade.slice(2)}，邊看課文邊作答。</p>${[0, 1].map(h => `<div class="block"><h2>${UI.half[h]}</h2><p>已答對 ${READ.slice(h * 5, h * 5 + 5).filter((_, k) => rec('r' + (h * 5 + k)).ok).length} / 5。</p><button class="${h ? '' : 'go'}" data-start="r" data-g="${h}">做 5 題</button></div>`).join('')}`;
  },
  review() { const d = due(); return `<h1>到期複習</h1><p class="lede">寫對的字，隔 1、3、7 天會再出現一次。</p><div class="block">${d.length ? `<h2>今天有 ${d.length} 個字</h2><button class="go" data-start="v">複習 ${Math.min(5, d.length)} 個字</button>` : '<h2>今天沒有要複習的字</h2><p style="margin:0">先去學新的字吧。</p>'}</div>`; },
  wrong() { const w = wrong(); return `<h1>錯題本</h1><p class="lede">答錯過的字。在這裡寫對，就會拿掉。</p><div class="block">${w.length ? `<table><tbody>${w.slice(0, 8).map(c => `<tr><td class="c kai">${c}</td><td class="nb">${IT[c].zy}</td><td>${IT[c].word}</td></tr>`).join('')}</tbody></table><button class="go" data-start="w" style="margin-top:16px">練 ${Math.min(5, w.length)} 個字</button>` : '<p style="margin:0">目前沒有錯題。</p>'}</div>`; },
  write() {
    const c = ALL[look] || ALL[0], it = IT[c];
    return `<h1>筆順練習</h1><p class="lede">選一個字，看筆順、描一描，再自己寫。</p><div class="chips kai">${ALL.map((x, k) => `<button data-look="${k}" class="${x === c ? 'on' : ''}">${x}</button>`).join('')}</div>
    <div class="block"><div class="row" style="margin-bottom:14px"><button data-play>看筆順</button><button data-trace>描一描</button><button data-free class="go">自己寫</button></div><div id="pad" class="write"></div><p class="mu" id="ps" style="margin:10px 0 0">${it.word}，「${c}」共 ${it.total} 畫</p></div>`;
  },
  parent() {
    return `<h1>給家長和老師</h1><div class="block"><h2>學習進度</h2><table><thead><tr><th>主題</th><th>認得</th><th>寫字</th><th>會用</th></tr></thead><tbody>${GROUPS.map(g => `<tr><td>${g.name}</td>${[1, 2, 3].map(l => `<td>${lvDone(g, l)}/${g.ids.length}</td>`).join('')}</tr>`).join('')}</tbody></table>
    <p style="margin:14px 0 0">形近字完成 ${LESSON.families.filter(famOk).length} / ${LESSON.families.length} 組，多音字完成 ${LESSON.poly.filter(polyOk).length} / ${LESSON.poly.length} 個，讀懂課文答對 ${readOk()} / ${READ.length} 題，課文順序${rec('order').ok ? '已完成' : '還沒完成'}。</p></div>
    <div class="block"><h2>寫字怎麼判斷</h2><p>系統一筆一筆檢查位置、方向和筆順。寫錯兩筆以內算通過；同一筆錯三次會出現提示。</p><p style="margin:0">字寫得端不端正看不出來，請偶爾看看他寫在本子上的字。</p></div>
    <div class="block"><h2>內容來源</h2><p style="margin:0">生字、部首、筆畫、形近字和課文結構依老師提供的${UI.book}。例句、記法和閱讀題是自編的。課文全文沒有放進來，請搭配課本使用。</p></div>
    <div class="block"><h2>重新開始</h2><div class="row"><button id="rs">清除所有進度</button><button id="rs2" hidden>確定清除</button></div></div>
    <p class="src">筆順資料：中華民國教育部《<a href="https://stroke-order.learningweb.moe.edu.tw/">國字標準字體筆順學習網</a>》，授權 <a href="https://creativecommons.org/licenses/by-nc-nd/3.0/tw/">CC BY-NC-ND 3.0 TW</a>，僅供非商業使用。筆順動畫使用 <a href="https://hanziwriter.org/">Hanzi Writer</a>（MIT）。</p>`;
  }
};
let pad = null;
const showPad = (c, mode) => {
  const s = $('#ps');
  pad = strokePad($('#pad'), c, mode, {
    stroke: (n, all) => { s.textContent = `第 ${n} 畫寫好了，共 ${all} 畫`; },
    mistake: n => { s.textContent = `第 ${n} 畫再試一次，看看位置和方向`; },
    done: m => { s.textContent = m ? `寫完了，有 ${m} 次要修正。再寫一次會更熟。` : '寫完了，每一筆都對！'; }
  });
};
const cur = () => { const r = route(), g = r.startsWith('g-') && G(r.slice(2)); return r === 'write' ? ALL[look] || ALL[0] : g ? g.ids[Math.min(look, g.ids.length - 1)] : null; };
const render = () => {
  R = T = null; map(); const r = route(), v = $('#view');
  v.innerHTML = r.startsWith('g-') && G(r.slice(2)) ? V.g(r.slice(2)) : (Object.hasOwn(V, r) && r !== 'g' ? V[r] : V.today)();
  if (cur()) showPad(cur(), r === 'write' ? 'write' : 'show');
};

/* ---- 練習 ---- */
const start = (m, g) => {
  let q; m = String(m);
  if (m === 'o') q = ['order'];
  else if (m === 'r') q = [0, 1, 2, 3, 4].map(i => 'r' + (+g * 5 + i));
  else if (m === 'f') q = shuffle(LESSON.families.find(f => f.id === g).items.map(x => x[0]));
  else if (m === 'p') q = shuffle(LESSON.polyQuiz[g].map((_, i) => 'p' + i));
  else if (m === 'v') q = shuffle(due()).slice(0, 5);
  else if (m === 'w') q = wrong().slice(0, 5);
  else q = shuffle(G(g).ids);
  if (!q.length) return render();
  R = { m, g, q: q.map(k => ({ k })), i: 0, ok: [], n: q.length }; show();
};
const show = () => { mapOpen = false; map(); scrollTo(0, 0); R.i < R.q.length ? ask() : finish(); };
const mark = (word, ch, h) => word.replaceAll(ch, `<em>${h}</em>`);
const choices = (o, right, cls = '') => { T.right = right; return `<div class="ops ${cls}">${o.map(x => `<button data-op="${esc(x)}">${x}</button>`).join('')}</div>`; };
// 注音四選一：正解、兩個易混讀音，再補一個同音不同調
const fourZy = it => { const o = [it.zy, ...it.zx], b = it.zy.replace(/[˙ˊˇˋ]/g, ''); for (const t of shuffle(['', 'ˊ', 'ˇ', 'ˋ'])) if (o.length < 4 && !o.includes(b + t)) o.push(b + t); return o; };
const ask = () => {
  const { k, again } = R.q[R.i], g = '123'.includes(R.m) ? G(R.g) : null; T = { k, tries: 0, step: 0 };
  const title = g ? g.name : { r: '想一想', v: '到期複習', w: '錯題本', f: '長得很像的字', p: '多音字', o: UI.flow }[R.m];
  let h;
  if (R.m === 'o') { T.kind = 'order'; T.pick = []; T.left = shuffle(ORDER); h = '<div id="ord"></div>'; }
  else if (R.m === 'r') { const x = T.r = READ[+k.slice(1)]; T.kind = 'read'; h = `<p class="sent">${x.q}</p>${choices(shuffle(x.o), x.o[0])}`; }
  else if (R.m === 'f') {
    const f = LESSON.families.find(f => f.id === R.g), x = f.items.find(i => i[0] === k), word = shuffle(x.slice(3))[0]; T.f = x; T.kind = 'fam';
    const o = shuffle([k, ...shuffle(f.items.map(i => i[0]).filter(c => c !== k)).slice(0, 3)]);
    h = `<p class="ask">哪一個字才對？</p><p class="big kai">${mark(word, k, x[1])}</p>${choices(o, k, 'n kai')}`; T.word = word;
  } else if (R.m === 'p') {
    const p = LESSON.poly.find(p => p.ch === R.g), [i, s] = LESSON.polyQuiz[R.g][+k.slice(1)], word = s.match(/\[(.+?)\]/)[1]; T.kind = 'poly'; T.p = { ch: p.ch, word, row: p.rows[i] };
    h = `<p class="ask">句子裡的「${p.ch}」怎麼唸？</p><p class="sent">${s.replace(/\[(.+?)\]/, (_, w) => mark(w, p.ch, p.ch))}</p>${choices(p.rows.map(r => r[0]), p.rows[i][0], 'two')}`;
  } else {
    const it = T.it = IT[k];
    T.kind = R.m === '1' ? (R.i % 2 ? 'zy' : 'ch') : R.m === '3' ? 'use' : 'write';
    if (T.kind === 'zy') h = `<p class="ask">「${k}」在這個詞裡怎麼唸？</p><p class="big kai">${mark(it.word, k, k)}</p>${choices(shuffle(fourZy(it)), it.zy, 'two')}`;
    if (T.kind === 'ch') h = `<p class="ask">「${it.zy}」是哪個字？</p><p class="big kai">${mark(it.word, k, it.zy)}</p>${choices(shuffle([k, ...it.cx]), k, 'n kai')}`;
    if (T.kind === 'use') h = `<p class="ask">哪個詞放進去最通順？</p><p class="sent">${fill(it, '<em>　　　</em>')}</p>${choices(shuffle([it.word, ...it.wx]), it.word)}`;
    if (T.kind === 'write') h = `<p class="ask">照筆順寫出「${it.zy}」這個字，共 ${it.total} 畫。</p><p class="big kai">${mark(it.word, k, it.zy)}</p><div id="pad" class="write"></div><p class="mu" id="ps" style="margin:10px 0">從第 1 畫開始寫</p><div class="row" id="wc"><button data-redo>重寫</button><button data-peek>忘記了，看筆順</button></div>`;
  }
  $('#view').innerHTML = `<h1>${title}</h1>${g ? stepbar(g, +R.m) : ''}<div class="block"><div class="cnt"><span>第 ${R.i + 1} 題，共 ${R.q.length} 題${again ? '（再練一次）' : ''}</span><i><b style="width:${R.i / R.q.length * 100}%"></b></i></div>${h}<div id="f" aria-live="polite"></div></div><div class="row"><button data-quit>先停在這裡</button></div>`;
  if (T.kind === 'write') writePad('write'); if (T.kind === 'order') drawOrder();
};
const writePad = mode => {
  const me = T, s = $('#ps');
  pad = strokePad($('#pad'), T.it.ch, mode, {
    stroke: (n, all) => { s.textContent = n < all ? `寫好 ${n} 畫，接著寫第 ${n + 1} 畫` : '寫完了'; },
    mistake: n => { s.textContent = `第 ${n} 畫不太對，看看位置、方向和順序`; },
    done: m => {
      if (T !== me) return; $('#wc').hidden = true; const it = T.it, ok = !T.peek && m <= 2; settle(ok);
      note(ok, ok ? (m ? '寫對了' : '太好了，每一筆都對') : '寫完了，等一下再自己寫一次', info(it), NEXT + Voice.button(speak(it)));
    }
  });
};
const drawOrder = () => { $('#ord').innerHTML = `<p class="sent">${T.pick.length ? UI.orderNext : UI.orderFirst}</p>${T.pick.length ? `<ol class="picked">${T.pick.map(x => `<li>${x}</li>`).join('')}</ol>` : ''}<div class="ops">${T.left.map(x => `<button data-ord="${x}">${x}</button>`).join('')}</div>`; };
const order = (v, el) => {
  if (v !== ORDER[T.pick.length]) { T.tries++; el.classList.add('bad'); el.disabled = true; return note(false, UI.orderNo, UI.orderHint); }
  T.pick.push(v); T.left = T.left.filter(x => x !== v); $('#f').innerHTML = ''; drawOrder();
  if (!T.left.length) { $('#ord .sent').textContent = '排好了'; put('order', { ok: 1 }); R.ok.push('order'); T.done = true; note(true, T.tries ? '排好了' : '全部一次就排對', UI.orderDone, '<button class="go" data-next>完成</button>'); }
};

/* ---- 判定 ---- */
const NEXT = '<button class="go" data-next>下一題</button>';
const info = (it, use) => `<div class="ex"><i>意思</i><span>${it.word}：${it.mean}。</span>${use ? '' : `<i>例句</i><span>${fill(it, `<u>${it.word}</u>`)}</span>`}<i>記法</i><span>${it.hint}</span></div>`;
const note = (ok, h, p = '', btn = '') => { $('#f').innerHTML = `<div class="fb ${ok ? 'ok' : ''}"><b>${h}</b>${p.startsWith('<div') ? p : p && `<p>${p}</p>`}${btn ? `<div class="row">${btn}</div>` : ''}</div>`; $('.fb').scrollIntoView({ block: 'nearest' }); };
const settle = ok => {
  if (T.done) return; T.done = true; const { k } = T, o = R.q[R.i], m = (rec(k).miss || 0) + 1;
  if (R.m === 'r') put(k, ok ? { ok: 1 } : { miss: m });
  else if (R.m === 'v' || R.m === 'w') { const b = rec(k).box || 0; put(k, ok ? { l2: 1, box: b + 1, due: today() + [3, 7, 999][Math.min(b, 2)] } : { box: 0, due: today() + 1, miss: m }); }
  else if (R.m !== 'f' && R.m !== 'p') put(k, ok ? { ['l' + R.m]: 1, ...(R.m === '2' && !rec(k).l2 ? { box: 0, due: today() + 1 } : {}) } : { miss: m });
  if (ok) R.ok.push(k); else if (!o.again) R.q.push({ k, again: 1 });
};
const why = () => T.r ? T.r.w : T.p ? `「${T.p.word}」的「${T.p.ch}」唸${T.p.row[0]}，意思是：${T.p.row[1]}。` : T.f ? `「${T.word}」的「${T.f[0]}」唸${T.f[1]}，不同的部分是「${T.f[2]}」。` : info(T.it, T.kind === 'use');
const readAloud = () => T.it ? Voice.button(speak(T.it)) : '';
const answer = (v, el) => {
  if (T.done) return; const btns = [...el.closest('.ops').querySelectorAll('button')];
  if (v === T.right) {
    el.classList.add('right'); btns.forEach(b => { b.disabled = true; });
    if (T.r?.ev && !T.step) { T.step = 1; const e = T.r.ev; note(true, '答對了，再找證據', e.q); $('.fb').insertAdjacentHTML('beforeend', choices(shuffle(e.o), e.o[0], 'ev kai')); $('.fb').insertAdjacentHTML('afterend', '<div id="f2"></div>'); return $('.fb').scrollIntoView({ block: 'nearest' }); }
    const ok = !T.tries; settle(ok); return note(true, ok ? '答對了' : '這次對了，等一下再練一次', why(), NEXT + readAloud());
  }
  T.tries++; el.classList.add('bad'); el.disabled = true;
  if (T.tries > 1 || T.p) { btns.forEach(b => { b.disabled = true; if (b.dataset.op === T.right) b.classList.add('right'); }); settle(false); return note(false, `答案是「${T.right}」，等一下再練一次`, why(), NEXT + readAloud()); }
  if (T.step) { $('#f2').innerHTML = '<div class="fb"><b>再找一次</b><p>把每一句放回課文裡，看哪一句最能回答問題。</p></div>'; return; }
  note(false, '再想一下', T.r ? T.r.h : T.f ? `這個詞要用的字，不同的部分是「${T.f[2]}」。` : T.kind === 'use' ? `這裡要的意思是「${T.it.mean}」。` : T.it.hint);
};
const finish = () => {
  const u = [...new Set(R.ok)]; Voice.stop();
  if (R.m === 'f' && u.length === R.n) put('f-' + R.g, { ok: 1 });
  if (R.m === 'p' && u.length === R.n) put('p-' + R.g, { ok: 1 });
  map(); const g = '123'.includes(R.m) ? G(R.g) : null, l = +R.m, more = g && !passed(g, l), to = g && (more ? l : [1, 2, 3].find(x => x > l && !passed(g, x)) || 0), whole = g && groupDone(g);
  const words = '123vwf'.includes(R.m) && u.length ? `<p class="kai" style="font-size:30px;margin:8px 0 0">${u.map(k => R.m === '3' ? IT[k].word : k).join('　')}</p>` : '';
  const seen = whole && GROUPS.slice(0, GROUPS.indexOf(g) + 1).every(groupDone) || R.m === 'r' && stage() === 5 || R.m === 'o' && stage() === 5;
  $('#view').innerHTML = `<h1>${whole ? '這一組學完了' : '這一段做完了'}</h1>${seen ? `${lessonScene(stage())}<p class="cap">${stage() === 5 ? UI.all : GROUPS[stage() - 1].done + '。'}</p>` : ''}<div class="block"><p style="font-size:24px;margin:0">${R.m === 'o' ? '六件事都排好了。' : `${R.n} 題，學會 ${u.length} 題。`}</p>${words}${R.m === '3' && u.length ? '<p style="margin:14px 0 0">挑一個詞，用自己的話說一句給旁邊的人聽。</p>' : ''}</div>
  <div class="row">${to ? `<button class="go" data-start="${to}" data-g="${g.id}">${more ? '再練這一步' : `下一步：${LV[to]}`}</button>` : ''}${R.m === 'f' ? '<button class="go" data-open="family">再選一組</button>' : ''}${R.m === 'p' ? `<button class="go" data-look="${LESSON.families.length}">回到多音字</button>` : ''}${R.m === 'o' ? '<button class="go" data-open="read">去想一想</button>' : ''}<button class="${to || R.m === 'p' || R.m === 'f' || R.m === 'o' ? '' : 'go'}" data-open="today">回到今天</button></div>`;
  R = { over: 1 };
};

/* ---- 事件 ---- */
const go = h => { look = 0; mapOpen = false; if (route() === h) render(); else location.hash = h; scrollTo(0, 0); };
addEventListener('hashchange', () => { look = 0; mapOpen = false; Voice.stop(); render(); scrollTo(0, 0); });
document.addEventListener('click', e => {
  const a = e.target.closest('#map a'); if (a) { e.preventDefault(); return go(a.getAttribute('href').slice(1)); }
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (b.id === 'menu') { mapOpen = !mapOpen; return map(); }
  if (d.open) return go(d.open);
  if ('quit' in d) { Voice.stop(); return render(); }
  if (d.step) { if (+d.step) return start(d.step, d.g); look = 0; return route() === 'g-' + d.g ? render() : go('g-' + d.g); }
  if (d.start) return start(d.start, d.g);
  if (d.look != null) { look = +d.look; return render(); }
  if (d.say) return Voice.say(d.say);
  if (d.op != null) return answer(d.op, b);
  if (d.ord) return order(d.ord, b);
  if ('next' in d) { Voice.stop(); R.i++; return show(); }
  if ('play' in d) { showPad(cur(), 'show'); return pad.play(); }
  if ('trace' in d) { showPad(cur(), 'trace'); $('#ps').textContent = '照著淡淡的字，從第 1 畫開始描'; return; }
  if ('free' in d) { showPad(cur(), 'write'); $('#ps').textContent = '從第 1 畫開始寫'; return; }
  if ('redo' in d) { $('#ps').textContent = '從第 1 畫開始寫'; return pad.restart(); }
  if ('peek' in d) { T.peek = 1; writePad('trace'); $('#ps').textContent = '照著淡淡的字描一次，等一下再自己寫'; b.hidden = true; return; }
  if (b.id === 'rs') { $('#rs2').hidden = false; return; }
  if (b.id === 'rs2') { store.clear(); render(); }
});
const hot = window.claude?.hot, boot = d => { if (d?.R?.q && !d.R.over) { R = d.R; show(); } else if (READ[Find.q]) { R = { m: 'r', g: Math.floor(Find.q / 5), q: [{ k: 'r' + Find.q }], i: 0, ok: [], n: 1 }; show(); } else { look = d?.look || Find.look; render(); } };
hot?.snapshot?.(() => ({ R, look }));
hot?.ready ? hot.ready(boot) : boot(hot?.data);
}
