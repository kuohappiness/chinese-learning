// 各課共用：進度儲存、朗讀、筆順手寫板。網站版的雲端存檔由 google.js 接上 window.GW。
const $ = s => document.querySelector(s);
const shuffle = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.floor(Math.random() * i--); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const today = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };

/* 從首頁的搜尋結果進來：網址的 ?look= 是第幾個字（或第幾組），?q= 是「想一想」的第幾題，都從 0 開始；進階版的 ?q= 是題號（例 t1），放在 id */
const Find = (p => ({ look: +p.get('look') || 0, q: p.has('q') ? +p.get('q') : -1, id: p.get('q') }))(new URLSearchParams(location.search));

/* 進度：先存在這台裝置，登入後由 google.js 同步到帳號。每一題各取較新的一筆。key 同時是雲端紀錄裡的名稱，不要改。 */
function makeStore(key, onRemote) {
  const clean = x => ({ reset: +x?.reset || 0, items: { ...x?.items } });
  // b 有沒有 a 還沒有的紀錄
  const newer = (a, b) => b.reset > a.reset || Object.keys(b.items).some(k => b.items[k]?.t > Math.max(a.reset, a.items[k]?.t || 0));
  const merge = (a, b) => {
    const reset = Math.max(a.reset, b.reset), items = {};
    for (const s of [a, b]) for (const k in s.items) { const v = s.items[k]; if (v && v.t > reset && (!items[k] || v.t > items[k].t)) items[k] = v; }
    return { reset, items };
  };
  let state = clean(null), timer;
  try { state = clean(JSON.parse(localStorage.getItem(key))); } catch {}
  const local = () => { try { localStorage.setItem(key, JSON.stringify(state)); } catch {} };
  const save = () => { local(); clearTimeout(timer); timer = setTimeout(() => window.GW.onSave?.(key, state), 700); };
  window.GW = {
    snapshot: () => ({ [key]: JSON.parse(JSON.stringify(state)) }),
    // 併入雲端紀錄，回傳還沒上傳的項目
    receive(all) {
      const had = clean(all[key]), mine = newer(had, state);
      if (newer(state, had)) { state = merge(state, had); local(); onRemote(); }
      return mine ? [key] : [];
    }
  };
  return {
    get: k => state.items[k] || {},
    has: k => !!state.items[k],
    any: () => Object.keys(state.items).length > 0,
    put(k, o) { state.items[k] = { ...state.items[k], ...o, t: Date.now() }; save(); },
    clear() { state = { reset: Date.now(), items: {} }; save(); }
  };
}

/* 朗讀：優先用裝置裡的臺灣中文語音。 */
const Voice = (() => {
  const synth = window.speechSynthesis; let voice = null, cloud = null;
  const pick = () => { const v = synth?.getVoices() || []; voice = v.find(x => /zh[-_]TW|Hant/i.test(x.lang)) || v.find(x => /^(zh|cmn)/i.test(x.lang)) || null; };
  pick(); synth?.addEventListener?.('voiceschanged', pick);
  window.claude?.use?.('tts').then(t => { cloud = t; }).catch(() => {});
  return {
    button: (text, label = '唸給我聽') => voice || cloud ? `<button data-say="${esc(text)}">${label}</button>` : '',
    say(text) {
      text = text.replace(/[「」]/g, '');
      if (voice) { synth.cancel(); const u = new SpeechSynthesisUtterance(text); u.voice = voice; u.lang = voice.lang; u.rate = .85; synth.speak(u); }
      else cloud?.speak(text, { rate: .9 }).catch(() => {});
    },
    stop() { synth?.cancel(); try { cloud?.stop?.(); } catch {} }
  };
})();

/* 手寫板：一筆一筆檢查筆順。mode：show 看筆順、trace 描寫、write 自己寫。 */
function strokePad(box, ch, mode, on = {}) {
  box.innerHTML = '<div class="pad"><svg class="grid" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 0V100M0 50H100"/></svg><div class="ink"></div></div>';
  const ink = box.querySelector('.ink'), size = Math.min(320, box.clientWidth || 320);
  box.querySelector('.pad').style.width = size + 'px';
  const w = HanziWriter.create(ink, ch, {
    width: size, height: size, padding: size * .06, charDataLoader: (c, done) => done(STROKES[c]),
    showCharacter: mode === 'show', showOutline: mode !== 'write', strokeColor: '#1b2a41', outlineColor: '#d5dbe5', drawingColor: '#1b2a41', drawingWidth: 14,
    highlightColor: '#f0a92e', strokeAnimationSpeed: 1.3, delayBetweenStrokes: 180
  });
  const total = STROKES[ch].strokes.length;
  const quiz = () => w.quiz({
    showHintAfterMisses: mode === 'trace' ? 2 : 3, leniency: 1.15,
    onMistake: d => on.mistake?.(d.strokeNum + 1, d.mistakesOnStroke, total),
    onCorrectStroke: d => on.stroke?.(d.strokeNum + 1, total),
    onComplete: d => on.done?.(d.totalMistakes)
  });
  if (mode !== 'show') quiz();
  return { total, play: () => w.animateCharacter(), restart: () => { w.cancelQuiz(); quiz(); }, reveal: () => { w.cancelQuiz(); w.showCharacter(); } };
}
