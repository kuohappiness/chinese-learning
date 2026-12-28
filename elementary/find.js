/* 國小版首頁的關鍵字搜尋：一次找每一課的課程、生字、形近字和多音字、課文、題目。搜尋框本身在 ../search.js。
   第一次搜尋時才讀各課的 lesson.js 和 read.js，所以新增課程只要加進 index.html 的 LESSONS。
   題目不比對提示和說明，選項也照字的順序排，才不會先看到答案。 */
function findLessons(box, LESSONS) {
  const read = async (id, f, names) => { const r = await fetch(`${id}/${f}`); if (!r.ok) throw new Error(`${id}/${f} ${r.status}`); return new Function(`${await r.text()}\nreturn { ${names} };`)(); };
  const one = async l => {
    const [{ LESSON: L }, { FLOW, READ }] = await Promise.all([read(l.id, 'lesson.js', 'LESSON'), read(l.id, 'read.js', 'FLOW, READ')]);
    const at = `${l.no}　${l.title}`, page = h => `${l.id}/basic.html${h}`;
    return [
      { k: 'l', t: l.title, x: l.intro, w: l.no, href: `#${l.id[0]}`, id: l.id },
      ...L.groups.flatMap(g => g.items.map((a, i) => ({ k: 'w', t: `${a[0]} ${a[1]}　${a[5]}`, x: `${a[6]}。${a[8].replace('＿＿', a[5])}　造詞：${a[12]}`, w: `${at}　${g.name}`, href: page(`?look=${i}#g-${g.id}`) }))),
      ...L.families.map((f, i) => ({ k: 'f', t: f.items.map(x => x[0]).join('、'), x: f.items.map(x => `${x[0]} ${x[1]}：${x.slice(3).join('、')}`).join('　'), w: `${at}　長得很像的字`, href: page(`?look=${i}#family`) })),
      ...L.poly.map(p => ({ k: 'f', t: `${p.ch}　${p.rows.map(r => r[0]).join('、')}`, x: p.rows.map(r => `${r[0]}：${r[1]}（${r[2]}）`).join('　'), w: `${at}　多音字`, href: page(`?look=${L.families.length}#family`) })),
      ...FLOW.map(f => ({ k: 's', t: f[0], x: f[1], w: `${at}　${L.ui.flow}`, href: page('#story') })),
      ...READ.map((q, i) => ({ k: 'q', t: q.q, x: [...q.o].sort().join('／'), w: `${at}　想一想`, href: page(`?q=${i}#read`) }))
    ];
  };
  SearchBox({
    box, hint: '搜尋課名、生字、課文、題目', kinds: [['l', '課程'], ['w', '生字'], ['f', '形近字、多音字'], ['s', '課文'], ['q', '題目']],
    rows: async () => (await Promise.all(LESSONS.map(one))).flat(),
    go: r => { if (r.k !== 'l') { location.href = r.href; return; }
      const see = () => document.querySelector(`#home a[href^="${r.id}/"]`)?.closest('.block').scrollIntoView({ block: 'center' });
      if (location.hash === r.href) see(); else { addEventListener('hashchange', see, { once: true }); location.hash = r.href; } }
  });
}
