{
/* 字詞：生字用寫的，形近字用選的 */
const UI = LESSON.ui;
const W = {};
LESSON.groups.forEach(g => g.items.forEach(a => { W[a[0]] = { ch: a[0], zy: a[1], total: a[4], word: a[5], mean: a[6], hint: a[7], sent: a[8], pen: true }; }));
EXTRA.forEach(a => { W[a[0]] = { ch: a[0], zy: a[1], word: a[2], mean: a[3], hint: a[4], sent: a[5], cx: [...a[6]] }; });
const WN = Object.keys(W), Q = {}, SET = id => SETS.find(s => s.id === id);
SETS.forEach(s => s.q.forEach(q => { Q[q.id] = { ...q, set: s }; }));
const SK = ['字形字音', '字詞運用', '句型修辭', '課文理解', '找證據', '文言文', '比較'];
const store = makeStore(UI.key + '-adv-v1', () => { if (!R && !document.querySelector('textarea')) render(); else map(); });
const rec = store.get, seen = store.has, good = k => rec(k).ok === 1, bad = k => rec(k).ok === 0;
let lv = 'a'; try { lv = localStorage.getItem(UI.key + '-adv-lv') === 'c' ? 'c' : 'a'; } catch {}
const setLv = v => { lv = v; try { localStorage.setItem(UI.key + '-adv-lv', v); } catch {} };
let R = null, T = null, open = false;
const route = () => location.hash.slice(1) || 'home';
const tested = () => WN.filter(c => seen('k' + c)), need = () => WN.filter(c => bad('k' + c)), missed = () => Object.keys(Q).filter(k => bad(k) && Q[k].set.lv === lv);
const cnt = s => s.q.filter(q => good(q.id)).length, wrote = () => WRITE.filter(w => rec(w.id).text).length;
/* 插圖：做過的單元越多，來賓越多 */
const units = () => [tested().length === WN.length, ...SETS.map(s => s.q.every(q => seen(q.id))), wrote() === WRITE.length];
const stage = () => { const u = units(), n = u.filter(Boolean).length; return n === u.length ? 5 : Math.min(4, Math.floor(n / 2)); };

/* ---- 版面 ---- */
const link = (h, t, sm = '', ok) => `<a href="#${h}" class="${route() === h ? 'on' : ''}"${route() === h ? ' aria-current="page"' : ''}>${t}${sm !== '' ? `<small class="${ok ? 'ok' : ''}">${sm}</small>` : ''}</a>`;
const setLink = s => link(s.id, s.name, `${cnt(s)}/${s.q.length}`, cnt(s) === s.q.length);
const map = () => {
  const a = lv === 'a', c = SETS.filter(s => s.lv === lv), m = missed().length + (a ? need().length : 0), g = WN.filter(x => good('k' + x)).length;
  $('#map').innerHTML = `<button id="menu" aria-expanded="${open}">目錄</button><div class="brand">國語學習網<small>進階版　${UI.grade}</small></div>
  <div class="lv" role="group" aria-label="路線"><button data-lv="a" aria-pressed="${a}">一般</button><button data-lv="c" aria-pressed="${!a}">挑戰</button></div><div class="in">
  ${link('home', '開始')}${a ? `<h4>字詞</h4>${link('words', '先測再學', `${g}/${WN.length}`, g === WN.length)}${c.slice(0, 3).map(setLink).join('')}<h4>閱讀</h4>${c.slice(3).map(setLink).join('')}` : `<h4>句子</h4>${setLink(c[0])}<h4>閱讀</h4>${c.slice(1, 4).map(setLink).join('')}<h4>綜合</h4>${c.slice(4).map(setLink).join('')}`}
  <h4>寫作</h4>${link('compose', '寫句子', `${wrote()}/${WRITE.length}`, wrote() === WRITE.length)}<h4>整理</h4>${link('miss', '錯題', m ? m + ' 題' : '')}${link('record', '學習紀錄')}</div>`;
  $('#map').classList.toggle('open', open);
};
const card = (h, p, b) => `<div class="block"><h2>${h}</h2><p>${p}</p>${b}</div>`;
const V = {
  home() {
    const a = lv === 'a', list = SETS.filter(s => s.lv === lv), nx = list.find(s => s.q.some(q => !seen(q.id))), left = WN.length - tested().length, n = units().filter(Boolean).length;
    return `${lessonScene(stage())}<p class="cap">完成 ${n} / ${units().length} 個單元。${UI.grow}</p>
    <h1>${a ? '一般' : '挑戰'}</h1><p class="lede">${a ? '先測出不會的，只學那些。再練習從文章裡找證據。' : '第一次答錯，先自己回去找，需要時再看提示。'}</p>
    ${a && left ? card('先測再學', tested().length ? `${WN.length} 個字詞，還有 ${left} 個沒測。` : `這一課的生字和形近字共 ${WN.length} 個，一次測 10 個，會的就不用再學。`, '<button class="go" data-start="words">測 ' + Math.min(10, left) + ' 個</button>') : ''}
    ${nx ? card(nx.name, nx.lede, `<button class="${a && left ? '' : 'go'}" data-open="${nx.id}">打開</button>`) : card('這條路線都做過了', `可以回頭練錯題，或${a ? '換到「挑戰」' : '去寫句子'}。`, '<button class="go" data-open="miss">看錯題</button>')}
    <div class="block"><h2>全部單元</h2><table><tbody>${list.map(s => `<tr><td>${s.name}</td><td class="r nb">${s.q.length} 題</td><td class="r"><button data-open="${s.id}">打開</button></td></tr>`).join('')}</tbody></table></div>`;
  },
  words() {
    const g = WN.filter(c => good('k' + c)).length, x = need(), left = WN.length - tested().length;
    return `<h1>先測再學</h1><p class="lede">生字用寫的，形近字用選的。答對的不再出現，答錯的留下來學。</p>
    <div class="block"><div class="tri"><div><b>${g}</b>會了</div><div><b>${x.length}</b>要學</div><div><b>${left}</b>還沒測</div></div><div class="row">${left ? `<button class="go" data-start="words">測 ${Math.min(10, left)} 個</button>` : ''}${x.length ? `<button class="${left ? '' : 'go'}" data-start="again">再測要學的字</button>` : ''}</div></div>
    ${x.length ? `<div class="block"><h2>要學的字</h2><table><tbody>${x.map(c => W[c]).map(w => `<tr><td class="c kai">${w.ch}</td><td class="nb">${w.zy}</td><td><b>${w.word}</b><br><span class="mu">${w.hint}</span></td></tr>`).join('')}</tbody></table></div>` : ''}`;
  },
  compose() {
    return `<h1>寫句子</h1><p class="lede">先自己寫，再看參考寫法。句子沒有標準答案，請用下面的重點檢查。</p>${WRITE.map(w => {
      const r = rec(w.id); return `<div class="block"><h2>${w.t}</h2><p>${w.q}</p><p class="mu">${w.eg}</p><textarea id="${w.id}" rows="${w.id === 'y4' ? 5 : 2}" aria-label="${w.t}" placeholder="寫在這裡">${esc(r.text || '')}</textarea><div class="row"><button class="go" data-save="${w.id}">寫好了</button></div><div id="c-${w.id}">${r.text ? checkBox(w) : ''}</div></div>`; }).join('')}`;
  },
  miss() {
    const m = missed(), x = lv === 'a' ? need() : [];
    return `<h1>錯題</h1><p class="lede">再做一次，第一次就答對才會拿掉。</p>${x.length ? card('字詞', `有 ${x.length} 個要再練。`, '<button data-start="again">再測一次</button>') : ''}${m.length ? `<div class="block"><h2>題目</h2><table><tbody>${m.map(k => `<tr><td>${Q[k].q}<br><span class="mu">${Q[k].set.name}</span></td></tr>`).join('')}</tbody></table><button class="go" style="margin-top:16px" data-start="miss">練 ${Math.min(5, m.length)} 題</button></div>` : x.length ? '' : '<div class="block"><p style="margin:0">目前沒有錯題。</p></div>'}`;
  },
  record() {
    const all = Object.values(Q);
    return `<h1>學習紀錄</h1><p class="lede">看哪一種能力比較弱。只算第一次就答對的題目。</p><div class="block"><table><thead><tr><th>能力</th><th class="r">做過</th><th class="r">答對</th></tr></thead><tbody><tr><td>字詞（先測再學）</td><td class="r">${tested().length} / ${WN.length}</td><td class="r">${WN.filter(c => good('k' + c)).length}</td></tr>${SK.map(s => { const q = all.filter(x => x.s === s); return `<tr><td>${s}</td><td class="r">${q.filter(x => seen(x.id)).length} / ${q.length}</td><td class="r">${q.filter(x => good(x.id)).length}</td></tr>`; }).join('')}</tbody></table></div>
    <div class="block"><h2>給家長和老師</h2><p>生字、形近字、成語和句型依老師提供的${UI.book}。短文和題目是自編的，文言名句是古籍原文。課文全文沒有放進來，請搭配課本使用。</p><p style="margin:0">寫字會檢查筆順，寫錯兩筆以內算會了。寫句子不會自動評分，請陪他看看檢查重點。</p></div>
    <div class="block"><h2>重新開始</h2><div class="row"><button id="rs">清除所有紀錄</button><button id="rs2" hidden>確定清除</button></div></div>
    <p class="src">筆順資料：中華民國教育部《<a href="https://stroke-order.learningweb.moe.edu.tw/">國字標準字體筆順學習網</a>》，授權 <a href="https://creativecommons.org/licenses/by-nc-nd/3.0/tw/">CC BY-NC-ND 3.0 TW</a>，僅供非商業使用。筆順檢查使用 <a href="https://hanziwriter.org/">Hanzi Writer</a>（MIT）。</p>`;
  }
};
const checkBox = w => `<div class="fb ok"><b>自己檢查</b><ul class="check">${w.check.map(x => `<li>${x}</li>`).join('')}</ul><div class="why"><u>參考寫法</u>${w.ref}</div></div>`;
const passage = (p, i) => `<article class="block txt-a"><h2>${p.t}</h2><p class="mu">${p.src}</p><div class="body">${p.sent.map((x, j) => `${x[0] === '|' ? '<br>' : ''}<span class="s" data-s="${i}-${j}">${x.replace('|', '')}</span>`).join('')}</div>${p.notes ? `<dl>${p.notes.map(n => `<div><dt>${n[0]}</dt><dd>${n[1]}</dd></div>`).join('')}</dl>` : ''}</article>`;
const setPage = s => {
  const done = s.q.filter(q => seen(q.id)).length;
  return `<h1>${s.name}</h1><p class="lede">${s.lede}</p>${s.words ? `<div class="block"><table><tbody>${s.words.map(w => `<tr><td class="kai nb" style="font-size:26px">${w[0]}</td><td>${w[1]}</td></tr>`).join('')}</tbody></table></div>` : ''}${s.P ? `<div class="texts ${s.P.length > 1 ? 'duo' : ''}">${s.P.map(passage).join('')}</div>` : ''}
  <div class="block"><h2>${s.q.length} 題${s.q.length > s.n ? `，一回做 ${s.n} 題` : ''}</h2><p>${done ? `做過 ${done} 題，第一次就答對 ${cnt(s)} 題。` : s.q.some(q => q.ev) ? '有些題目答完後，要再點出支持答案的句子。' : '做完每一題，都會說明其他選項錯在哪裡。'}</p><button class="go" data-start="set" data-id="${s.id}">${done ? '繼續練習' : '開始作答'}</button></div>`;
};
const render = () => {
  R = T = null; const r = route(), s = SET(r), v = $('#view'); if (s) setLv(s.lv); else if (r === 'words') setLv('a');
  map(); v.className = s?.P ? 'wide' : ''; v.innerHTML = s ? setPage(s) : (Object.hasOwn(V, r) ? V[r] : V.home)();
};

/* ---- 練習 ---- */
const start = (m, id) => {
  let q;
  if (m === 'words') q = shuffle(WN.filter(c => !seen('k' + c))).slice(0, 10).map(c => 'k' + c);
  else if (m === 'again') q = shuffle(need()).slice(0, 10).map(c => 'k' + c);
  else if (m === 'miss') q = missed().slice(0, 5);
  else { const s = SET(id), all = s.q.map(x => x.id), rank = k => !seen(k) ? 0 : bad(k) ? 1 : 2; q = (s.P ? all : [...all].sort((a, b) => rank(a) - rank(b))).slice(0, s.n); }
  if (!q.length) return render();
  R = { m, id, q, i: 0, ok: 0, name: id ? SET(id).name : m === 'miss' ? '錯題' : '先測再學' }; ask();
};
const NEXT = '<button class="go" data-next>下一題</button>';
const ops = (o, cls = '') => `<div class="ops ${cls}">${o.map((x, i) => `<button data-op="${i}">${x}</button>`).join('')}</div>`;
const ask = () => {
  open = false; map(); scrollTo(0, 0); if (R.i >= R.q.length) return finish();
  const k = R.q[R.i], v = $('#view'), quit = '<div class="row"><button data-quit>先停在這裡</button></div>'; T = { k, tries: 0, step: 0, clean: true };
  const top = `<div class="cnt"><span>${R.name}　第 ${R.i + 1} 題，共 ${R.q.length} 題</span><i><b style="width:${R.i / R.q.length * 100}%"></b></i></div>`;
  if (k[0] === 'k') {
    v.className = ''; const w = T.w = W[k.slice(1)], big = `<p class="big kai">${w.word.replaceAll(w.ch, `<em>${w.zy}</em>`)}</p>`;
    if (!w.pen) { T.o = shuffle([w.ch, ...w.cx]); T.right = T.o.indexOf(w.ch); }
    v.innerHTML = `<div class="block">${top}<p class="ask">${w.pen ? `照筆順寫出「${w.zy}」這個字。` : `「${w.zy}」是哪個字？`}</p>${big}${w.pen ? '<div id="pad" class="write"></div><p class="mu" id="ps" style="margin:10px 0">從第 1 畫開始寫</p><div class="row" id="wc"><button data-redo>重寫</button><button data-dk>不會</button></div>' : ops(T.o, 'n kai')}<div id="f" aria-live="polite"></div></div>${quit}`;
    if (w.pen) writePad(); return;
  }
  const q = T.q = Q[k], P = q.set.P; T.o = shuffle(q.o); T.right = T.o.indexOf(q.o[0]); v.className = P ? 'wide' : '';
  const body = `<div class="block">${top}<p class="sent">${q.q}</p>${ops(T.o.map(x => x[0]))}<div id="f" aria-live="polite"></div></div>${quit}`;
  v.innerHTML = P ? `<div class="split"><div class="left">${P.map(passage).join('')}</div><div>${body}</div></div>` : body;
};
const writePad = () => {
  const me = T, s = $('#ps');
  T.pad = strokePad($('#pad'), T.w.ch, 'write', {
    stroke: (n, all) => { s.textContent = n < all ? `寫好 ${n} 畫，接著寫第 ${n + 1} 畫` : '寫完了'; },
    mistake: n => { s.textContent = `第 ${n} 畫不太對，看看位置、方向和順序`; },
    done: m => { if (T !== me || T.done) return; $('#wc').hidden = true; settle(m <= 2); wordFb(m <= 2, m <= 2 ? '會了' : '有幾筆不太順，先留下來學'); }
  });
};
const p_ = t => `<p>${t}</p>`;
const fb = (ok, h, p = '', btn = '') => { $('#f').innerHTML = `<div class="fb ${ok ? 'ok' : ''}"><b>${h}</b>${p}${btn ? `<div class="row">${btn}</div>` : ''}</div>`; $('#f').scrollIntoView({ block: 'nearest' }); };
const settle = ok => { if (T.done) return; T.done = true; store.put(T.k, { ok: ok ? 1 : 0 }); if (ok) R.ok++; };
const lock = () => document.querySelectorAll('.ops:not(.ev) button').forEach((b, i) => { b.disabled = true; if (i === T.right) b.classList.add('right'); });
const wordFb = (ok, h) => { const w = T.w; fb(ok, h || (ok ? '會了' : `答案是「${w.ch}」，先留下來學`), `<div class="ex"><i>意思</i><span>${w.word}：${w.mean}。</span><i>例句</i><span>${w.sent.replace('＿＿', `<u>${w.word}</u>`)}</span><i>記法</i><span>${w.hint}</span></div>`, NEXT + Voice.button(`${w.word}。${w.sent.replace('＿＿', w.word)}`)); };
/* 解析：正解的理由，再列出其他選項錯在哪裡 */
const explain = () => { const ok = T.clean, q = T.q; settle(ok); fb(ok, ok ? '答對了' : '看一下解析', p_(q.o[0][1]) + `<div class="why"><b>其他選項</b>${q.o.slice(1).map(x => `<p><u>${x[0]}</u>${x[1]}</p>`).join('')}</div>`, NEXT); };
const evidence = () => {
  const e = T.q.ev; if (!e) return explain(); T.step = 1; T.et = 0; const h = T.clean ? '答對了，再找證據' : '接著找證據';
  if (e.a) {
    fb(true, h, p_(e.q + '（直接點文章裡的句子）'));
    document.querySelectorAll('.s').forEach(s => { s.classList.add('tap'); s.tabIndex = 0; s.setAttribute('role', 'button'); });
    $('.left').insertAdjacentHTML('afterbegin', `<p class="find">${e.q}</p>`); $('.left').scrollIntoView({ block: innerWidth < 900 ? 'start' : 'nearest' });
  } else { T.eo = shuffle(e.o); fb(true, h, p_(e.q) + ops(T.eo, 'ev kai') + '<p id="eh"></p>'); }
};
const endEv = () => {
  $('.find')?.remove(); document.querySelectorAll('.s').forEach(s => { s.classList.remove('tap'); s.removeAttribute('tabindex'); s.removeAttribute('role'); if (T.q.ev.a?.includes(s.dataset.s)) s.classList.add('hit'); });
  T.step = 2; explain(); if (T.q.ev.a && innerWidth < 900) $('#f').scrollIntoView({ block: 'center' });
};
const pickEv = (ok, el) => { if (ok) return endEv(); T.clean = false; T.et++; el.classList.add('no', 'bad'); if (T.et > 1) return endEv(); const t = '這一句還不夠直接，再找一次。'; if ($('#eh')) $('#eh').textContent = t; else { fb(false, t, p_(T.q.ev.q)); $('.find').textContent = t + T.q.ev.q; } };
const answer = (i, el) => {
  if (el.closest('.ev')) return T.step === 1 && pickEv(T.eo[i] === T.q.ev.o[0], el);
  if (T.done || T.step) return;
  if (T.w) { lock(); const ok = i === T.right; if (!ok) el.classList.add('bad'); settle(ok); return wordFb(ok); }
  if (i === T.right) { lock(); return evidence(); }
  T.clean = false; el.classList.add('bad'); el.disabled = true;
  if (++T.tries > 1) { lock(); return evidence(); }
  lv === 'c' ? fb(false, T.q.set.P ? '先回文章再找一次' : '再想一次', p_('需要的話，可以看提示。'), '<button data-hint>看提示</button>') : fb(false, '再想一下', p_(T.q.h));
};
const finish = () => {
  const n = R.q.length, b = n - R.ok, back = R.id || (R.m === 'miss' ? 'miss' : 'words'); $('#view').className = '';
  $('#view').innerHTML = `<h1>${R.name}</h1><div class="block"><h2>這一回 ${n} 題，第一次就答對 ${R.ok} 題</h2><p>${b ? `另外 ${b} 題已放進${back === 'words' ? '「要學的字」' : '「錯題」'}。` : '全部第一次就答對。'}</p><div class="row"><button class="go" data-open="${back}">${back === 'words' ? '看要學的字' : back === 'miss' ? '看錯題' : '回到單元'}</button><button data-open="home">回到開始</button></div></div>`; R = T = null; map();
};

/* ---- 事件 ---- */
document.addEventListener('click', e => {
  const s = e.target.closest('.s.tap'); if (s && T?.step === 1) return pickEv(T.q.ev.a.includes(s.dataset.s), s);
  const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset;
  if (b.id === 'menu') { open = !open; return map(); }
  if (b.id === 'rs') { $('#rs2').hidden = false; return; }
  if (b.id === 'rs2') { store.clear(); return render(); }
  if (b.tagName === 'A' && b.getAttribute('href') === '#' + route()) { open = false; return render(); }
  if (d.lv) { setLv(d.lv); open = false; route() === 'home' ? render() : location.hash = 'home'; return; }
  if (d.open) { open = false; d.open === route() ? render() : location.hash = d.open; return; }
  if (d.start) return start(d.start, d.id);
  if (d.say) return Voice.say(d.say);
  if (d.save) { const w = WRITE.find(x => x.id === d.save), t = $('#' + d.save).value.trim(), box = $('#c-' + d.save); if (t.length < 6) { box.innerHTML = '<div class="fb"><b>再多寫一點</b><p>先寫出完整的句子，再看參考寫法。</p></div>'; return; } store.put(w.id, { text: t }); box.innerHTML = checkBox(w); return map(); }
  if ('quit' in d) { Voice.stop(); return render(); }
  if (!T) return;
  if (d.op != null) return answer(+d.op, b);
  if ('next' in d) { Voice.stop(); R.i++; return ask(); }
  if ('hint' in d) return fb(false, '提示', p_(T.q.h));
  if ('redo' in d) { $('#ps').textContent = '從第 1 畫開始寫'; return T.pad.restart(); }
  if ('dk' in d) { T.pad.reveal(); $('#wc').hidden = true; $('#ps').textContent = `標準字，共 ${T.w.total} 畫`; settle(false); return wordFb(false); }
});
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('tap')) { e.preventDefault(); e.target.click(); } });
addEventListener('hashchange', () => { open = false; Voice.stop(); scrollTo(0, 0); render(); });
/* 改版重新載入時，保留做到一半的題目和還沒存的句子 */
const hot = window.claude?.hot, boot = d => { render(); const f = Object.hasOwn(Q, Find.id) && Q[Find.id].set; if (d?.R?.q) { R = d.R; ask(); } else if (f && f.id === route()) { R = { m: 'set', id: f.id, q: [Find.id], i: 0, ok: 0, name: f.name }; ask(); } for (const [id, t] of Object.entries(d?.text || {})) { const el = document.getElementById(id); if (el) el.value = t; } };
hot?.snapshot?.(() => ({ R, text: Object.fromEntries([...document.querySelectorAll('textarea')].map(t => [t.id, t.value])) }));
hot?.ready ? hot.ready(boot) : boot(hot?.data);
}
