// 國文學習網基礎版：所有課共用的程式。課程內容在 lessons/，規則與欄位說明在 README.md。
{
const $=s=>document.querySelector(s);
const STEP=['看字','認得','寫字','會用'];
const ROUND=5,REST=3,GAP=[1,3,7]; // 一回題數、幾回後提醒休息、複習間隔（天）
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const day=()=>{const d=new Date;return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};

/* ---- 課程：每個字的代號是「課/題號」，讀懂題是「課/r題序」，詞語加強是「課/m題序」 ---- */
const IT={},RD={};
for(const L of LESSONS){
  for(const g of L.groups){g.ids=g.items.map(i=>{const k=L.id+'/'+i.n;IT[k]={...i,k};return k})}
  L.ids=L.groups.flatMap(g=>g.ids);
  L.rids=L.read.q.map((q,i)=>{const k=L.id+'/r'+i;RD[k]=q;return k});
  L.more=MORE[L.id];L.mids=(L.more?.q||[]).map((q,i)=>{const k=L.id+'/m'+i;RD[k]=q;return k});
}
const ALL=Object.keys(IT);

/* ---- 進度：本機＋雲端。每課一份文件，另有一份 meta；逐題取較新的一筆 ---- */
const KEY='gw-base-v1',D={meta:{t:0}};
for(const L of LESSONS)D[L.id]={reset:0,items:{}};
const mergeDoc=(id,b)=>{if(!b)return;if(id=='meta'){if((b.t||0)>D.meta.t)D.meta={...b};return}
  const a=D[id];if(!a)return;const reset=Math.max(a.reset,b.reset||0),items={};
  for(const s of[a.items,b.items||{}])for(const k in s)if(s[k].t>reset&&(!items[k]||s[k].t>items[k].t))items[k]=s[k];
  D[id]={reset,items}};
const ahead=(id,b)=>{if(id=='meta')return D.meta.t>(b?.t||0);
  const a=D[id];return a.reset>(b?.reset||0)||Object.keys(a.items).some(k=>a.items[k].t>(b?.items?.[k]?.t||0))};
try{const o=JSON.parse(localStorage.getItem(KEY))||{};for(const id in o)mergeDoc(id,o[id])}catch{}
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch{}};
// 雲端同步的接口（db 和其他登入方式共用）：
//   GW.snapshot() 取全部進度；GW.receive({id:doc}) 併入雲端資料，回傳本機比較新的 id；GW.onSave 存檔時收到 (id,doc)
const copy=o=>JSON.parse(JSON.stringify(o));
const GW=window.GW={onSave:null,snapshot:()=>copy(D),
  receive(got){const was=JSON.stringify(D);for(const id in got)mergeDoc(id,got[id]);
    if(JSON.stringify(D)!==was){store();if(!R&&route()!='write')render()}
    return Object.keys(D).filter(id=>ahead(id,got[id]))}};
let timer;const dirty=new Set;
const flush=()=>{for(const id of dirty)GW.onSave?.(id,copy(D[id]));dirty.clear()};
const save=id=>{store();dirty.add(id);clearTimeout(timer);timer=setTimeout(flush,700)};
const split=k=>k.split('/');
const rec=k=>{const[l,n]=split(k);return D[l]?.items[n]||{}};
const put=(k,o)=>{const[l,n]=split(k);D[l].items[n]={...rec(k),...o,t:Date.now()};save(l)};
const setMeta=o=>{D.meta={...D.meta,...o,t:Date.now()};save('meta')};
// claude.ai 內建資料庫；同一份文件一次只寫一筆
(async()=>{try{const db=await window.claude?.use?.('db');if(!db)return;
  const col=db.collection('progress'),wait=new Set;let synced=false,busy=false;
  const push=async()=>{if(!synced||busy)return;busy=true;
    for(const id of[...wait]){wait.delete(id);try{await col.doc(id).set(copy(D[id]))}catch(e){console.warn('sync',e)}}
    busy=false;if(wait.size)push()};
  const old=GW.onSave;GW.onSave=(id,doc)=>{old?.(id,doc);wait.add(id);push()};
  col.onSnapshot(s=>{if(s.metadata?.fromCache)return;const got={};for(const d of s.docs)got[d.id]=d.data();
    const mine=GW.receive(got);if(!synced){synced=true;mine.forEach(id=>wait.add(id));push()}},e=>console.warn('sync',e))
}catch(e){console.warn('sync',e)}})();

/* ---- 計算 ---- */
const LS=()=>LESSONS.find(l=>l.id==D.meta.lesson)||LESSONS[0];
const G=id=>LS().groups.find(g=>g.id==id);
// 注音題只在「認得」考；「寫字」只放考卷要寫國字的題
const lids=(g,l)=>l==2?g.ids.filter(k=>IT[k].type=='w'):g.ids;
const steps=g=>[1,2,3].filter(l=>lids(g,l).length);
const known=k=>!!(rec(k).l2||IT[k].type=='z'&&rec(k).l1);
const done=(g,l)=>lids(g,l).filter(k=>rec(k)['l'+l]).length;
const passed=(g,l)=>done(g,l)>=lids(g,l).length;
const readOk=ks=>ks.filter(k=>rec(k).ok).length;
// 複習和錯題本跨課計算，換到新的一課，舊的字仍會回來
const due=()=>ALL.filter(k=>known(k)&&(rec(k).due||0)<=day()&&(rec(k).box||0)<GAP.length);
const wrong=()=>ALL.filter(k=>rec(k).bad).sort((a,b)=>rec(b).miss-rec(a).miss);
const rounds=()=>D.meta.day==day()?D.meta.rounds||0:0;
const next=()=>{for(const g of LS().groups)for(const l of steps(g))if(!passed(g,l))return{g,l};return null};

/* ---- 朗讀：依序唸詞、意思、例句 ---- */
let voice=null,ctts=null;const sy=window.speechSynthesis;
const pick=()=>{const v=sy?.getVoices()||[];voice=v.find(x=>/zh[-_]TW|Hant/i.test(x.lang))||v.find(x=>/^(zh|cmn)/i.test(x.lang))||null};
pick();sy?.addEventListener?.('voiceschanged',pick);
window.claude?.use?.('tts').then(t=>ctts=t).catch(()=>{});
const hush=()=>{sy?.cancel();try{ctts?.stop?.()}catch{}};
const say=t=>{t=t.replace(/[「」]/g,'');hush();
  if(voice){const u=new SpeechSynthesisUtterance(t);u.voice=voice;u.lang=voice.lang;u.rate=.85;sy.speak(u)}
  else ctts?.speak(t,{rate:.9}).catch(()=>{})};
const sayBtn=it=>voice||ctts?`<button data-say="${it.word}。意思是，${it.mean}。例如，${it.sent.replace('＿＿',it.word)}">唸給我聽</button>`:'';

/* ---- 共用小塊 ---- */
const line=(t,h)=>`<span class="ex"><i>${t}</i><span>${h}</span></span>`;
const sample=it=>it.sent.replace('＿＿',`<u>${it.word}</u>`);
// 答完的解釋：意思、例句、記法，各一行
const info=it=>line('意思',`${it.word}：${it.mean}。`)+line('例句',sample(it))+line('記法',it.hint);
const mark=(it,h)=>it.word.replace(it.ch,`<em>${h}</em>`);
const padHTML='<div id="pad"><canvas width="600" height="600" aria-label="手寫區"></canvas></div>';

/* ---- 目錄 ---- */
let R=null,T=null,look=0,mapOpen=false,findBox=null;
const route=()=>location.hash.slice(1)||'today';
const link=(h,t,sm='',ok)=>`<a href="#${h}" class="${route()==h?'on':''}">${t}${sm?`<small class="${ok?'ok':''}">${sm}</small>`:''}</a>`;
const map=()=>{const L=LS(),d=due().length,w=wrong().length,r=readOk(L.rids),name=l=>`${l.no}　${l.title}`;
  $('#map').innerHTML=`<button id="menu" aria-expanded="${mapOpen}">目錄</button>
<div class="brand">國文學習網<small>${L.book}${LESSONS.length>1?'':name(L)}</small>${LESSONS.length>1?`<select id="lesson" aria-label="選課">${LESSONS.map(l=>`<option value="${l.id}" ${l==L?'selected':''}>${name(l)}</option>`).join('')}</select>`:''}</div>
<div class="in">${link('today','今天')}<h4>學字</h4>${L.groups.map(g=>{const n=g.ids.filter(known).length,a=g.ids.length;return link('g-'+g.id,g.name,`${n}/${a}`,n==a)}).join('')}
<h4>讀懂</h4>${link('read',L.read.name,`${r}/${L.rids.length}`,r==L.rids.length)}${L.more?link('more','詞語加強',`${readOk(L.mids)}/${L.mids.length}`,readOk(L.mids)==L.mids.length):''}
<h4>複習</h4>${link('review','到期複習',d?d+' 個字':'')}${link('wrong','錯題本',w?w+' 個字':'')}${link('write','手寫練習')}${link('parent','給家長')}</div>`;
  $('#map').classList.toggle('open',mapOpen);if(findBox)findBox.hidden=!!R};
const stepbar=(g,on)=>`<div class="steps">${[0,...steps(g)].map(l=>{const ok=l&&passed(g,l);
  return`<button data-step="${l}" data-g="${g.id}" class="${on==l?'on':ok?'done':''}" ${on==l?'aria-current="step"':''}>${ok&&on!=l?'✓ ':''}${STEP[l]}</button>`}).join('')}</div>`;

/* ---- 看字 ---- */
const partOf=it=>!it.part?'':it.part[0]?`<div class="part kai"><span class="p">${it.part[0]}</span>＋<span>${it.part[1]}</span></div>`:'';
const one=it=>`<div class="one"><div class="ch kai">${it.ch}</div><div><div class="zy">${it.zy}</div>${partOf(it)}<div class="w kai">${it.word}</div><p>${it.mean}。</p></div></div>
<div class="more">${line('例句',sample(it))}${line('記法',it.hint)}</div>${sayBtn(it)?`<div class="row" style="margin-top:14px">${sayBtn(it)}</div>`:''}`;
const compare=g=>{const a=g.ids.map(k=>IT[k]),p=a.some(i=>i.part);
  return`<table><thead><tr><th>字</th>${p?'<th>不同的部分</th>':''}<th>讀音</th><th>詞</th></tr></thead><tbody>${a.map(i=>`<tr><td class="c kai">${i.ch}</td>${p?`<td class="p kai">${i.part?.[0]||'–'}</td>`:''}<td>${i.zy}</td><td>${i.word}</td></tr>`).join('')}</tbody></table>`};

// 一組 5 題；還沒全對的第一組用主要按鈕
const setList=(sets,ks,m)=>{const of=h=>ks.slice(h*ROUND,h*ROUND+ROUND),first=sets.findIndex((x,h)=>readOk(of(h))<of(h).length);
  return sets.map((x,h)=>{const a=of(h);return`<div class="block"><h2>${x.name}</h2><p>${x.note}已答對 ${readOk(a)} / ${a.length}。</p><button class="${h==first?'go':''}" data-start="${m}" data-g="${h}">做 ${a.length} 題</button></div>`}).join('')};

/* ---- 各頁 ---- */
const V={
today(){
  const d=due().length,n=next(),fresh=!LS().ids.some(k=>rec(k).t),rest=rounds()>=REST;
  const learn=n&&(n.l==1&&!done(n.g,1)?`data-open="g-${n.g.id}"`:`data-start="${n.l}" data-g="${n.g.id}"`);
  // 一個畫面只推薦一件事，其他放成下面的小連結
  let box,alt='';
  if(rest){box=`<h2>今天做了 ${rounds()} 回，可以休息了</h2><p style="margin:0">明天再來，記得會更牢。</p>`;
    alt=d?'<button class="link" data-start="v">還想再做一回</button>':n?`<button class="link" ${learn}>還想再做一回</button>`:''}
  else if(d){box=`<h2>先複習</h2><p>有 ${d} 個以前答對的字，該再看一次了。</p><button class="go" data-start="v">複習 ${Math.min(ROUND,d)} 題</button>`;
    alt=n?`<button class="link" ${learn}>先學「${n.g.name}」</button>`:''}
  else if(n){box=`<h2>${fresh?'從這裡開始':'接著學'}：${n.g.name}</h2><p>${n.g.tip}</p><p class="kai" style="font-size:30px;line-height:1.5">${n.g.ids.map(i=>IT[i].ch).join('　')}</p><button class="go" ${learn}>${n.l==1&&!done(n.g,1)?'先看字':`練習「${STEP[n.l]}」`}</button>`;
    alt=fresh?'<button class="link" data-start="d">先試 5 題，看看哪些字已經會了</button>':''}
  else box='<h2>這一課的字都學完了</h2><p>接著讀懂課文。</p><button class="go" data-open="read">去讀懂課文</button>';
  return`<h1>今天</h1><p class="lede">一回 ${ROUND} 題，大約 3 分鐘。</p><div class="block">${box}</div>${alt}`},
g(id){
  const g=G(id),n=g.ids.length,i=Math.min(look,n),last=i==n;
  return`<h1>${g.name}</h1><p class="lede">${g.tip}</p>${stepbar(g,0)}
<div class="chips kai">${g.ids.map((k,j)=>`<button data-look="${j}" class="${j==i?'on':''}">${IT[k].ch}</button>`).join('')}<button data-look="${n}" class="${last?'on':''}" style="font-size:17px;font-family:inherit">放在一起比</button></div>
<div class="block">${last?compare(g):one(IT[g.ids[i]])}</div>
<div class="row end"><button data-look="${i-1}" ${i?'':'disabled style="visibility:hidden"'}>上一個</button>${last?`<button class="go" data-start="1" data-g="${g.id}">開始練習</button>`:`<button class="go" data-look="${i+1}">${i==n-1?'放在一起比':'下一個'}</button>`}</div>`},
read(){
  const r=LS().read,ks=LS().rids,n=r.stages.length,i=Math.min(look,n),s=r.stages[i];
  return`<h1>${r.name}</h1><p class="lede">${r.tip}</p>
<div class="steps">${[...r.stages.map(x=>x.name),'練習'].map((t,k)=>`<button data-look="${k}" class="${k==i?'on':''}">${t}</button>`).join('')}</div>
${s?`<div class="block"><h2>${s.name}</h2><p>${s.say}</p><p>課文這樣寫：</p><p class="kai" style="font-size:28px;margin:0">「${s.quote}」</p></div><div class="row end"><span></span><button class="go" data-look="${i+1}">${i<n-1?'下一段':'去練習'}</button></div>`
:setList(r.sets,ks,'r')}`},
more(){const L=LS();return L.more?`<h1>詞語加強</h1><p class="lede">課文的詞、成語，和考卷常考的題型。</p>${setList(L.more.sets,L.mids,'m')}`:V.today()},
review(){const d=due().length;
  return`<h1>到期複習</h1><p class="lede">答對的字，隔 ${GAP.join('、')} 天會再出現。</p><div class="block">${d?`<h2>今天有 ${d} 個字</h2><button class="go" data-start="v">複習 ${Math.min(ROUND,d)} 題</button>`:'<h2>今天沒有要複習的字</h2><p style="margin:0">先去學新的字吧。</p>'}</div>`},
wrong(){const w=wrong();
  return`<h1>錯題本</h1><p class="lede">複習時一次就答對，就會從這裡拿掉。</p><div class="block">${w.length?`<table><tbody>${w.slice(0,ROUND).map(k=>`<tr><td class="c kai">${IT[k].ch}</td><td>${IT[k].zy}</td><td>${IT[k].word}</td></tr>`).join('')}</tbody></table>${w.length>ROUND?`<p style="margin:12px 0 0">還有 ${w.length-ROUND} 個字，先練這幾個。</p>`:''}<button class="go" data-start="w" style="margin-top:16px">練 ${Math.min(ROUND,w.length)} 題</button>`:'<p style="margin:0">目前沒有錯題。</p>'}</div>`},
write(){const it=freeChar();
  return`<h1>手寫練習</h1><p class="lede">寫寫看。系統會判斷你寫的是哪個字。</p><details><summary>換一個字（現在是「${it.ch}」）</summary><div class="chips kai">${LS().ids.map((k,j)=>`<button data-look="${j}" class="${k==it.k?'on':''}">${IT[k].ch}</button>`).join('')}</div></details>
<div class="block"><p class="big kai">${it.word}</p>${padHTML}<div class="row" id="wc"><button data-undo>退一筆</button><button data-clear>擦掉</button><button class="go" data-try>寫好了</button></div><div id="f"></div></div>`},
parent(){
  const L=LS(),x=L.exam,no=L.ids.map(k=>IT[k]).filter(i=>i.type=='w'&&!HW.has(i.ch)).map(i=>i.ch);
  return`<h1>給家長</h1><p class="lede">${L.book}${L.no}〈${L.title}〉</p>
<div class="block"><h2>各組進度</h2><table><thead><tr><th>主題</th>${[1,2,3].map(l=>`<th>${STEP[l]}</th>`).join('')}</tr></thead><tbody>${L.groups.map(g=>`<tr><td>${g.name}</td>${[1,2,3].map(l=>`<td>${lids(g,l).length?`${done(g,l)}/${lids(g,l).length}`:'–'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
<div class="block"><h2>對照${x.name}</h2><p>國字注音 ${x.words} 題，已答對 ${L.ids.filter(known).length} 題，其中 ${L.ids.filter(k=>rec(k).box>0).length} 題隔天仍記得。</p><p style="margin:0">綜合題 ${x.read} 題，自編同類題已答對 ${readOk(L.rids)} 題。${L.more?`詞語加強 ${L.mids.length} 題，已答對 ${readOk(L.mids)} 題。`:''}這是練習紀錄，不保證考試分數。</p></div>
<div class="block"><h2>系統做不到的事</h2><p>手寫能分辨寫的是哪個字，也會指出漏掉的一筆，但大約每三個漏筆會放過一個。多寫的筆畫大多會提醒，但只多一小橫有時抓不到，請偶爾一起跟標準字比一比。</p>${no.length?`<p>這幾個字還不能自動判斷，要自己對照：${no.join('、')}。</p>`:''}<p>注音在這裡用選的，考卷上要自己寫。考前請他把不熟的注音寫一次。</p><p style="margin:0">筆跡只在這台裝置上判斷，不會傳出去，也不會儲存。</p></div>
<div class="block"><h2>重新開始</h2><div class="row"><button id="rs">清除這一課的進度</button><button id="rs2" hidden>確定清除</button></div></div>
<p class="src">手寫辨識以 AI.FREE Team「Traditional Chinese Handwriting Dataset」訓練，授權 CC BY-NC-SA 4.0，僅供非商業使用。標準筆畫改作自 Hanzi Writer Data（Arphic Public License，<a href="ARPHICPL.txt">授權全文</a>）。</p>`}
};
const freeChar=()=>IT[LS().ids[look]||LS().ids[0]];
const render=()=>{R=null;T=null;map();const r=route(),id=r.startsWith('g-')&&r.slice(2);
  $('#view').innerHTML=id&&G(id)?V.g(id):(r!='g'&&V[r]||V.today)();
  if(r=='write'){T={it:freeChar()};pad(false)}};

/* ---- 練習：m＝1 認得、2 寫字、3 會用、r 讀懂、m 詞語加強、v 複習、w 錯題、d 先試 5 題 ---- */
const start=(m,g)=>{m=String(m);let q;
  if(m=='r'||m=='m')q=(m=='r'?LS().rids:LS().mids).slice(g*ROUND,g*ROUND+ROUND);
  else if(m=='v')q=shuf(due());
  else if(m=='w')q=wrong();
  else if(m=='d')q=LS().groups.map((x,i)=>x.ids[i%x.ids.length]);
  else{const ids=lids(G(g),+m);q=[...shuf(ids.filter(k=>!rec(k)['l'+m])),...shuf(ids.filter(k=>rec(k)['l'+m]))]}
  q=q.slice(0,ROUND);R={m,g,q:q.map(k=>({k})),i:0,ok:[],n:q.length};show()};
const show=()=>{mapOpen=false;map();scrollTo(0,0);R.i<R.q.length?ask():finish()};
const quiz=()=>R.m=='r'||R.m=='m'; // 讀懂和詞語加強都是文字選擇題
const kind=it=>R.m=='3'?'use':it.type=='z'?'pz':R.m=='1'||R.m=='d'?'pc':'wr';
const choice=(o,right,cols,kai)=>{T.right=right;return`<div id="ops" class="${cols?'n':''} ${cols==2?'two':''} ${kai?'kai':''}" style="--n:${o.length}">${shuf(o).map(x=>`<button data-op="${x}">${x}</button>`).join('')}</div>`};
// 注音選項：正解、易混讀音，不足 4 個時補同音不同調
const four=it=>{const o=[it.zy,...it.zx].slice(0,4),b=it.zy.replace(/[ˊˇˋ˙]/g,'');for(const t of shuf(['','ˊ','ˇ','ˋ']))if(o.length<4&&!o.includes(b+t))o.push(b+t);return o};
const ask=()=>{const{k,again}=R.q[R.i];T={k,tries:0,un:0};const g=R.g!=null&&!quiz()?G(R.g):null;let h;
  const head=g?`<h1>${g.name}</h1>${stepbar(g,+R.m)}`:`<h1>${{r:LS().read.name,m:'詞語加強',v:'到期複習',w:'錯題本',d:'先試 5 題'}[R.m]}</h1>`;
  if(quiz()){const x=T.r=RD[k];T.step=0;h=`<p class="sent">${x.q}</p>${choice(x.o,x.o[0])}`}
  else{const it=T.it=IT[k],kd=T.kd=kind(it);
    if(kd=='pz')h=`<p class="ask">「${it.ch}」怎麼唸？</p><p class="big kai">${mark(it,it.ch)}</p>${choice(four(it),it.zy,2)}`;
    if(kd=='pc')h=`<p class="ask">「${it.zy}」在這裡是哪個字？</p><p class="big kai">${mark(it,it.zy)}</p>${choice([it.ch,...it.cx].slice(0,4),it.ch,1,1)}`;
    if(kd=='use')h=`<p class="ask">哪個詞放進去最通順？</p><p class="sent">${it.sent.replace('＿＿','<em>　　　</em>')}</p>${choice([it.word,...it.wx].slice(0,4),it.word)}`;
    if(kd=='wr')h=`<p class="ask">寫出「${it.zy}」這個字。</p><p class="big kai">${mark(it,it.zy)}</p>${padHTML}<div class="row" id="wc"><button data-undo>退一筆</button><button data-clear>擦掉</button><button data-tip>提示</button><button class="go" data-try>寫好了</button></div>`}
  $('#view').innerHTML=`${head}<div class="block"><div class="cnt"><span>第 ${R.i+1} 題，共 ${R.q.length} 題${again?'（再練一次）':''}</span><i><b style="width:${R.i/R.q.length*100}%"></b></i></div>${h}<div id="f"></div></div><div class="row"><button data-quit>先停在這裡</button></div>`;
  if(T.kd=='wr')pad(false)};

/* ---- 手寫板 ---- */
const pad=ghost=>{const c=$('#pad canvas'),x=c.getContext('2d'),me=T;T.st=[];T.ghost=ghost;T.lock=false;
  const draw=T.draw=()=>{if(T!==me)return;x.clearRect(0,0,600,600);
    x.strokeStyle='#d5e0de';x.lineWidth=3;x.setLineDash([12,12]);x.beginPath();x.moveTo(300,0);x.lineTo(300,600);x.moveTo(0,300);x.lineTo(600,300);x.stroke();x.setLineDash([]);
    if(T.ghost){x.fillStyle='rgba(12,116,133,.28)';x.font='470px "Iansui","BiauKai","DFKai-SB",serif';x.textAlign='center';x.textBaseline='middle';x.fillText(T.it.ch,300,310)}
    x.strokeStyle='#1c2a33';x.lineWidth=15;x.lineCap=x.lineJoin='round';
    for(const s of T.st){x.beginPath();x.moveTo(...s[0]);s.length<2?x.lineTo(s[0][0]+.1,s[0][1]):s.slice(1).forEach(p=>x.lineTo(...p));x.stroke()}};
  const pt=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*600/r.width,(e.clientY-r.top)*600/r.height]};let pid=null;
  c.onpointerdown=e=>{if(T.lock||pid!==null)return;pid=e.pointerId;try{c.setPointerCapture(pid)}catch{}T.st.push([pt(e)]);draw();e.preventDefault()};
  c.onpointermove=e=>{if(e.pointerId!==pid)return;const l=e.getCoalescedEvents?.()||[];for(const v of l.length?l:[e])T.st.at(-1)?.push(pt(v));draw()};
  c.onpointerup=c.onpointercancel=e=>{if(e.pointerId===pid)pid=null};
  draw();document.fonts?.load('470px "Iansui"',T.it.ch).then(draw).catch(()=>{})};
// 標準字，把漏掉的那一筆畫成紅色
const miss1=k=>{$('.model')?.remove();$('#pad').insertAdjacentHTML('beforeend','<canvas class="model miss" width="600" height="600" aria-label="標準字，紅色是少寫的那一筆"></canvas>');
  const c=$('.model'),x=c.getContext('2d'),ch=T.it.ch,A=STK[ch],P=A.flat(),X=P.filter((_,i)=>i%2==0),Y=P.filter((_,i)=>i%2),a=Math.min(...X),b=Math.max(...X),e=Math.min(...Y),f=Math.max(...Y),h=11;
  const draw=()=>{x.clearRect(0,0,600,600);x.font='450px "Iansui","BiauKai","DFKai-SB",serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#b9c4c6';x.fillText(ch,300,310);
    const m=x.measureText(ch),L=300-m.actualBoundingBoxLeft,W=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,U=310-m.actualBoundingBoxAscent,H=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;
    x.strokeStyle='#c8321f';x.lineWidth=26;x.lineCap=x.lineJoin='round';x.beginPath();
    for(let i=0;i<A[k].length;i+=2)x.lineTo(L+h+(A[k][i]-a)/(b-a)*(W-2*h),U+h+(A[k][i+1]-e)/(f-e)*(H-2*h));x.stroke()};
  draw();document.fonts?.load('450px "Iansui"',ch).then(draw).catch(()=>{})};
const same=j=>j.n<j.all?`你寫了 ${j.n} 筆，標準是 ${j.all} 筆。可能是連筆，也可能少一筆。`:j.n>j.all?`你寫了 ${j.n} 筆，標準是 ${j.all} 筆。看看有沒有多寫。`:'再跟標準字比一比，有沒有多一橫。';
const model=()=>{$('.model.miss')?.remove();if(!$('.model'))$('#pad').insertAdjacentHTML('beforeend',`<div class="model kai" aria-label="標準字">${T.it.ch}</div>`)};
const lockPad=()=>{T.lock=true;$('#wc').hidden=true;model()};

/* ---- 判定與回饋 ---- */
const NEXT='<button class="go" data-next>下一題</button>';
const note=(ok,h,p,btn)=>{$('#f').innerHTML=`<div class="fb ${ok?'ok':''}"><b>${h}</b>${p?`<p>${p}</p>`:''}${btn?`<div class="row">${btn}</div>`:''}</div>`;$('.fb').scrollIntoView({block:'nearest'})};
const settle=ok=>{T.done=true;const{k}=T,o=R.q[R.i],r=rec(k),miss=(r.miss||0)+1;
  if(quiz())put(k,ok?{ok:1}:{miss});
  else if(!ok)put(k,{miss,bad:1,...(known(k)?{box:0,due:day()+GAP[0]}:{})});
  else{const u={},had=known(k),review=R.m=='v'||R.m=='w';
    u['l'+(review?(T.it.type=='z'?1:2):R.m=='d'?1:R.m)]=1;
    if(review&&!o.again){u.bad=0;
      if(had&&(r.due||0)<=day()){const b=(r.box||0)+1;u.box=b;u.due=day()+(GAP[b]??0)}}
    put(k,u);if(!had&&known(k))put(k,{box:0,due:day()+GAP[0]})}
  if(ok)R.ok.push(k);else if(!o.again)R.q.push({k,again:1})};
const explain=h=>note(h=='答對了',h,T.r?T.r.w:info(T.it),NEXT+(T.r?'':sayBtn(T.it)));
const answer=v=>{if(T.done)return;const b=[...document.querySelectorAll('#ops button')],el=b.find(x=>x.dataset.op===v);
  if(v===T.right){el.classList.add('right');b.forEach(x=>x.disabled=true);
    if(T.r?.ev&&!T.step){T.step=1;const e=T.r.ev;note(true,'答對了，再找證據',e.q,'');
      $('#ops').id='old';$('#f').insertAdjacentHTML('beforeend',`<div style="height:12px"></div>${choice(e.o,e.o[0],0,1)}<div id="f2"></div>`);$('#f').id='f1';$('#f2').id='f';$('#f').scrollIntoView({block:'nearest'});return}
    const ok=!T.tries;settle(ok);explain(ok?'答對了':'這次對了，等一下再練一次')}
  else{T.tries++;el.classList.add('bad');el.disabled=true;
    if(T.tries>1){b.forEach(x=>{x.disabled=true;if(x.dataset.op===T.right)x.classList.add('right')});settle(false);
      explain(`答案是「${T.r?T.right:T.kd=='use'?T.it.word:T.it.ch+' '+T.it.zy}」，等一下再練一次`)}
    else note(false,'再想一下',T.step?'把每個選項放回課文裡，看哪個最能回答問題。':T.r?T.r.h:T.kd=='use'?`提示：這裡要的意思是「${T.it.mean}」。`:T.it.hint)}};
const TRACE='<button class="go" data-trace>照著描一次</button><button data-next>先跳過</button>';
const tryWrite=()=>{if(!T.st.length)return note(false,'先寫寫看','寫錯沒關係。');const it=T.it,free=!R;
  if(T.ghost){$('#wc').hidden=true;T.lock=true;return note(true,'描好了','等一下不看提示，再寫一次。',NEXT)}
  // 模型沒學過的字：放標準字，自己對照
  if(!HW.has(it.ch)){lockPad();return note(false,'跟標準字比一比',it.hint,free?`<button class="go" data-look="${look}">再寫一次</button>`:'<button class="go" data-same="1">一樣</button><button data-same="0">不一樣</button>')}
  let j=HW.judge(T.st,it.ch);if((j.r=='miss'||j.r=='extra')&&T.had)j={...j,r:'ok'};
  if(j.r=='miss'&&(free||T.tries<1)){if(!free)T.tries++;miss1(j.k);return note(false,'差一點，少了一筆','標準字紅色的那一筆，你的字裡好像沒有。補上去，再按「寫好了」。','<button data-had>我有寫這一筆</button>')}
  if(j.r=='extra'&&(free||T.tries<1)){if(!free)T.tries++;model();$('.model').classList.add('miss');return note(false,'差一點，好像多寫了',`${j.n>j.all?`標準是 ${j.all} 筆，你寫了 ${j.n} 筆。`:''}跟旁邊的標準字比一比，找出多出來的部分。擦掉再寫一次。`,'<button data-had>我沒有多寫</button>')}
  const like=`這個字比較像「${j.c}」`;
  if(free){lockPad();return note(j.r=='ok',j.r=='ok'?`認得，這是「${it.ch}」`:j.r=='other'?like:'看不出來是哪個字',j.r=='ok'?same(j):j.r=='other'?it.hint:'寫大一點，一筆一筆寫清楚。',`<button class="go" data-look="${look}">再寫一次</button>`)}
  if(j.r=='ok'){lockPad();const ok=!T.tries;settle(ok);
    return note(true,ok?`寫對了，這是「${it.ch}」`:'這次對了，等一下再寫一次',same(j)+info(it),NEXT+(ok?'<button data-self>有地方不一樣</button>':'')+sayBtn(it))}
  if(j.r=='unsure'&&!T.un){T.un=1;return note(false,'看不清楚','寫大一點，一筆一筆分開寫。可以擦掉重寫。')}
  if(++T.tries<2)return note(false,j.r=='other'?like:'還是看不出來是哪個字',`${it.hint}擦掉再寫一次。`);
  lockPad();if(j.r=='miss')miss1(j.k);note(false,(j.r=='other'?like+'，':j.r=='miss'?'還是少一筆，':j.r=='extra'?'還是多寫了，':'')+`答案是「${it.ch}」`,info(it),TRACE+'<button data-fine>我寫的沒錯</button>')};
const advance=()=>{hush();R.i++;show()};
const finish=()=>{const u=[...new Set(R.ok)];if(!R.fin){R.fin=1;setMeta({rounds:rounds()+1,day:day()})}
  map();const g=R.g!=null&&!quiz()?G(R.g):null,l=+R.m,more=g&&!passed(g,l),rest=rounds()>=REST,to=g&&(more?l:steps(g).find(x=>x>l)||0);
  $('#view').innerHTML=`<h1>這一回做完了</h1><div class="block"><p style="font-size:24px;margin:0">${R.n} 題，答對 ${u.length} 題。</p>${!quiz()&&u.length?`<p class="kai" style="font-size:26px;margin:8px 0 0">${u.map(k=>R.m=='3'?IT[k].word:IT[k].ch).join('　')}</p>`:''}${R.m=='3'&&u.length?'<p style="margin:14px 0 0">挑一個詞，用自己的話說一句給旁邊的人聽。</p>':''}</div>${rest?`<p>今天已經做了 ${rounds()} 回，可以休息了。</p>`:''}
<div class="row">${to?`<button class="${rest?'':'go'}" data-start="${to}" data-g="${g.id}">${more?'把剩下的字做完':`下一步：${STEP[to]}`}</button>`:''}<button class="${rest||!to?'go':''}" data-home>回到今天</button></div>`};

/* ---- 關鍵字搜尋（搜尋框在 ../search.js）：一次找所有的課。練習時先收起來。
   題目的選項照字的順序排，才看不出哪個是答案 ---- */
const jump=(l,h,then)=>{hush();mapOpen=false;if(l!=LS().id)setMeta({lesson:l});if(route()!=h)history.pushState(null,'','#'+h);then();scrollTo(0,0)};
if(window.SearchBox){findBox=document.createElement('div');$('#view').before(findBox);
  SearchBox({box:findBox,hint:'搜尋字詞、課文、題目',kinds:[['w','字詞'],['s','課文'],['q','題目']],
    rows:()=>LESSONS.flatMap(L=>{const at=`${L.book}${L.no}　${L.title}`,qs=(ids,r,name)=>ids.map((k,i)=>({k:'q',t:RD[k].q,x:[...RD[k].o].sort().join('／'),w:`${at}　${name}`,l:L.id,r,id:k}));
      return[...L.groups.flatMap(g=>g.ids.map((k,i)=>{const it=IT[k];return{k:'w',t:`${it.word}　${it.ch} ${it.zy}`,x:`${it.mean}。${it.sent.replace('＿＿',it.word)}　${it.hint}`,w:`${at}　${g.name}`,l:L.id,g:g.id,i}})),
        ...L.read.stages.map((s,i)=>({k:'s',t:s.name,x:`${s.say}課文：「${s.quote}」`,w:`${at}　${L.read.name}`,l:L.id,i})),
        ...qs(L.rids,'read',L.read.name),...qs(L.mids,'more','詞語加強')]}),
    go:r=>r.k=='q'?jump(r.l,r.r,()=>{R={m:r.r=='read'?'r':'m',g:0,q:[{k:r.id}],i:0,ok:[],n:1,fin:1};show()}):jump(r.l,r.k=='w'?'g-'+r.g:'read',()=>{look=r.i;render()})})}

/* ---- 事件 ---- */
const go=h=>{hush();look=0;mapOpen=false;if(route()==h)render();else location.hash=h;scrollTo(0,0)};
addEventListener('hashchange',()=>{look=0;mapOpen=false;render();scrollTo(0,0)});
document.addEventListener('change',e=>{if(e.target.id=='lesson'){setMeta({lesson:e.target.value});go('today')}});
document.addEventListener('click',e=>{const a=e.target.closest('#map a');if(a){e.preventDefault();return go(a.getAttribute('href').slice(1))}
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(b.id=='menu'){mapOpen=!mapOpen;return map()}
  if(d.open)return go(d.open);
  if('home'in d)return go('today');
  if('quit'in d){hush();return render()}
  if(d.step)return+d.step?start(d.step,d.g):(R=null,look=0,route()=='g-'+d.g?render():go('g-'+d.g));
  if(d.start)return start(d.start,d.g);
  if(d.look!=null){hush();look=+d.look;return render()}
  if(d.say)return say(d.say);
  if(d.op)return answer(d.op);
  if('next'in d){if(!T.done)settle(false);return advance()}
  if('undo'in d){T.st.pop();return T.draw()}
  if('had'in d){T.had=1;if(R)T.tries--;return tryWrite()}
  if('clear'in d){T.st=[];T.had=0;$('.model.miss')?.remove();$('#f').innerHTML='';return T.draw()}
  if('tip'in d){T.tries=Math.max(T.tries,1);return note(false,'提示',T.it.hint)}
  if('try'in d)return tryWrite();
  if('trace'in d){$('.model')?.remove();$('#wc').hidden=false;$('[data-tip]').hidden=true;$('[data-try]').textContent='描好了';$('#f').innerHTML='';return pad(true)}
  if(d.same){const ok=d.same=='1'&&!T.tries;settle(ok);return explain(ok?'答對了':'等一下再寫一次')}
  if('fine'in d){T.done=true;return advance()}
  if('self'in d){put(T.k,{l2:0,box:0,due:0,bad:1,miss:(rec(T.k).miss||0)+1});return note(false,'有發現就好',`${T.it.hint}這個字放進錯題本了。`,NEXT)}
  if(b.id=='rs'){$('#rs2').hidden=false;return}
  if(b.id=='rs2'){const id=LS().id;D[id]={reset:Date.now(),items:{}};save(id);render()}});
document.addEventListener('keydown',e=>{if(!R||e.target.closest('select')||e.target.closest('button')&&e.key=='Enter')return;
  if(/^[1-4]$/.test(e.key))[...document.querySelectorAll('#ops button')][e.key-1]?.click();
  if(e.key=='Enter')$('[data-next]')?.click()});
// 網頁更新時，保留做到一半的題目
const hot=window.claude?.hot,boot=d=>{if(d?.R&&d.R.q.every(x=>IT[x.k]||RD[x.k])){R=d.R;show()}else{look=d?.look||0;render()}};
hot?.snapshot?.(()=>({R,look}));hot?.ready?hot.ready(boot):boot(hot?.data);
}
