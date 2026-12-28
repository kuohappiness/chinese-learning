/* 國小版首頁的關鍵字搜尋：一次找每一課的課程、生字、形近字和多音字、課文、題目，還有進階版的題目、短文、成語、寫句子。搜尋框本身在 ../search.js。
   第一次搜尋時才讀各課的 lesson.js、read.js 和 bank.js，所以新增課程只要加進 index.html 的 LESSONS。
   題目不比對提示和說明，選項也照字的順序排，才不會先看到答案。
   進階版也一樣，解析、找證據、參考寫法和「先測再學」的字（EXTRA）都不放進來。 */
function findLessons(box, LESSONS) {
  const read = async (id, f, names) => { const r = await fetch(`${id}/${f}`); if (!r.ok) throw new Error(`${id}/${f} ${r.status}`); return new Function(`${await r.text()}\nreturn { ${names} };`)(); };
  /* 題目裡有 <em>、<br> 這些標籤，搜尋結果只要文字 */
  const plain = s => s.replace(/<br>/g, ' ').replace(/<[^>]+>/g, ''), opts = o => o.map(plain).sort().join('／');
  const one = async l => {
    const [{ LESSON: L }, { FLOW, READ }, { SETS, WRITE }] = await Promise.all([read(l.id, 'lesson.js', 'LESSON'), read(l.id, 'read.js', 'FLOW, READ'), read(l.id, 'bank.js', 'SETS, WRITE')]);
    const at = `${l.no}　${l.title}`, page = h => `${l.id}/basic.html${h}`, adv = h => `${l.id}/adv.html${h}`;
    return [
      { k: 'l', t: l.title, x: l.intro, w: l.no, href: `#${l.id[0]}`, id: l.id },
      ...L.groups.flatMap(g => g.items.map((a, i) => ({ k: 'w', t: `${a[0]} ${a[1]}　${a[5]}`, x: `${a[6]}。${a[8].replace('＿＿', a[5])}　造詞：${a[12]}`, w: `${at}　${g.name}`, href: page(`?look=${i}#g-${g.id}`) }))),
      ...L.families.map((f, i) => ({ k: 'f', t: f.items.map(x => x[0]).join('、'), x: f.items.map(x => `${x[0]} ${x[1]}：${x.slice(3).join('、')}`).join('　'), w: `${at}　長得很像的字`, href: page(`?look=${i}#family`) })),
      ...L.poly.map(p => ({ k: 'f', t: `${p.ch}　${p.rows.map(r => r[0]).join('、')}`, x: p.rows.map(r => `${r[0]}：${r[1]}（${r[2]}）`).join('　'), w: `${at}　多音字`, href: page(`?look=${L.families.length}#family`) })),
      ...FLOW.map(f => ({ k: 's', t: f[0], x: f[1], w: `${at}　${L.ui.flow}`, href: page('#story') })),
      ...READ.map((q, i) => ({ k: 'q', t: q.q, x: [...q.o].sort().join('／'), w: `${at}　想一想`, href: page(`?q=${i}#read`) })),
      ...SETS.flatMap(s => { const w = `${at}　進階版${s.lv === 'c' ? '挑戰' : '一般'}　${s.name}`, href = adv(`#${s.id}`); return [
        ...s.q.map(q => ({ k: 'a', t: plain(q.q), x: opts(q.o.map(o => o[0])), w, href: adv(`?q=${q.id}#${s.id}`) })),
        ...(s.words || []).map(a => ({ k: 'a', t: a[0], x: a[1], w, href })),
        ...(s.P || []).map(p => ({ k: 'a', t: p.t, x: [p.sent.join('').replace(/\|/g, ''), ...(p.notes || []).map(n => n.join('：'))].map(plain).join('　'), w, href }))
      ]; }),
      ...WRITE.map(a => ({ k: 'a', t: a.t, x: `${a.q} ${a.eg}`, w: `${at}　進階版　寫句子`, href: adv('#compose') }))
    ];
  };
  SearchBox({
    box, hint: '搜尋課名、生字、課文、題目', kinds: [['l', '課程'], ['w', '生字'], ['f', '形近字、多音字'], ['s', '課文'], ['q', '題目'], ['a', '進階版']],
    rows: async () => (await Promise.all(LESSONS.map(one))).flat(),
    go: r => { if (r.k !== 'l') { location.href = r.href; return; }
      const see = () => document.querySelector(`#home a[href^="${r.id}/"]`)?.closest('.block').scrollIntoView({ block: 'center' });
      if (location.hash === r.href) see(); else { addEventListener('hashchange', see, { once: true }); location.hash = r.href; } }
  });
}
