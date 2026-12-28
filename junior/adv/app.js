{
const $=s=>document.querySelector(s);
// 字詞取自 words/（和基礎版的 lessons/ 相同）；閱讀題庫在 bank/，以課的代號為名。一次只看一課。
const SK=['字形字音','字詞運用','課文理解','找證據','文言文','比較'];
const ALLW={},ALLQ={};
for(const l of LESSONS){const w=ALLW[l.id]={};l.groups.forEach(g=>g.items.forEach(i=>w[i.n]=i));
  const q=ALLQ[l.id]={};(BANK[l.id]||[]).forEach(s=>s.q.forEach(x=>q[x.id]={...x,set:s}))}
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* 進度：每課一份 {reset,items}，另有 meta（目前的課和路線）。每題記最近一次：ok 1＝第一次就答對，0＝答錯過 */
const KEY='gw-adv-v2',D={meta:{t:0,lv:'a',lesson:''}};for(const l of LESSONS)D[l.id]={reset:0,items:{}};
const mergeDoc=(id,b)=>{if(!b)return;if(id=='meta'){if((b.t||0)>D.meta.t)D.meta={...b};return}
  const a=D[id];if(!a)return;const reset=Math.max(a.reset,b.reset||0),items={};
  for(const s of[a.items,b.items||{}])for(const k in s)if(s[k].t>reset&&(!items[k]||s[k].t>items[k].t))items[k]=s[k];
  D[id]={reset,items}};
const ahead=(id,b)=>{if(id=='meta')return D.meta.t>(b?.t||0);
  const a=D[id];return a.reset>(b?.reset||0)||Object.keys(a.items).some(k=>a.items[k].t>(b?.items?.[k]?.t||0))};
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
{const o=read(KEY)||{};for(const id in o)mergeDoc(id,o[id]);
 // 第九課試用版（v1）的紀錄搬過來
 const v=read('gw-adv-v1');if(v?.items&&!read(KEY))mergeDoc('2a09',{items:v.items})}
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch{}},copy=o=>JSON.parse(JSON.stringify(o));
// 雲端同步的接口，和基礎版相同
const GW=window.GW={onSave:null,snapshot:()=>copy(D),receive(got){const was=JSON.stringify(D);for(const id in got)mergeDoc(id,got[id]);
  if(JSON.stringify(D)!==was){store();if(!R)render()}return Object.keys(D).filter(id=>ahead(id,got[id]))}};
let timer;const dirty=new Set,save=id=>{store();dirty.add(id);clearTimeout(timer);timer=setTimeout(()=>{for(const i of dirty)GW.onSave?.(i,copy(D[i]));dirty.clear()},700)};
const setMeta=o=>{D.meta={...D.meta,...o,t:Date.now()};save('meta')};
const LS=()=>LESSONS.find(l=>l.id==D.meta.lesson)||LESSONS[0],lv=()=>D.meta.lv=='c'?'c':'a';
const SETS=()=>BANK[LS().id]||[],SET=id=>SETS().find(s=>s.id==id),WD=()=>ALLW[LS().id],QS=()=>ALLQ[LS().id],WN=()=>Object.keys(WD()).map(Number);
const rec=k=>D[LS().id].items[k],put=(k,ok)=>{const id=LS().id;D[id].items[k]={ok:ok?1:0,t:Date.now()};save(id)};
const good=k=>rec(k)?.ok===1,bad=k=>rec(k)?.ok===0;
let R=null,T=null,open=false,findBox=null;
const route=()=>location.hash.slice(1)||'home';
const tested=()=>WN().filter(n=>rec('k'+n)),need=()=>WN().filter(n=>bad('k'+n)),missed=()=>Object.keys(QS()).filter(k=>bad(k)&&QS()[k].set.lv==lv());
const cnt=s=>s.q.filter(q=>good(q.id)).length;
const link=(h,t,sm='',ok)=>`<a href="#${h}" class="${route()==h?'on':''}" ${route()==h?'aria-current="page"':''}>${t}${sm!==''?`<small class="${ok?'ok':''}">${sm}</small>`:''}</a>`;
const setLink=s=>link(s.id,s.name,`${cnt(s)}/${s.q.length}`,cnt(s)==s.q.length);
const N=()=>WN().length,lname=l=>`${l.no}　${l.title}`;
const map=()=>{const a=lv()=='a',L=LS(),c=SETS().filter(s=>s.lv==lv()),m=missed().length+(a?need().length:0),grp=[...new Set(c.map(s=>s.g))];
$('#map').innerHTML=`<button id="menu" aria-expanded="${open}">目錄</button><div class="brand">國文學習網<small>進階版　${L.book}</small><select id="lesson" aria-label="選課">${LESSONS.map(l=>`<option value="${l.id}" ${l==L?'selected':''}>${lname(l)}</option>`).join('')}</select></div>
<div class="lv" role="group" aria-label="路線"><button data-lv="a" aria-pressed="${a}">一般</button><button data-lv="c" aria-pressed="${!a}">挑戰</button></div><div class="in">
${link('home','開始')}${grp.map(g=>`<h4>${g}</h4>${g=='字詞'&&a?link('words','先測再學',`${WN().filter(n=>good('k'+n)).length}/${N()}`):''}${c.filter(s=>s.g==g).map(setLink).join('')}`).join('')}
<h4>整理</h4>${link('miss','錯題',m?m+' 題':'')}${link('record','學習紀錄')}</div>`;$('#map').classList.toggle('open',open);if(findBox)findBox.hidden=!!R};
const card=(h,p,b)=>`<div class="block"><h2>${h}</h2><p>${p}</p>${b}</div>`;
const V={
home(){const a=lv()=='a',list=SETS().filter(s=>s.lv==lv()),nx=list.find(s=>s.q.some(q=>!rec(q.id)));
if(a){const left=N()-tested().length;return`<h1>一般</h1><p class="lede">先測出不會的，只學那些。再練習從文章裡找證據。</p>
${left?card('先測再學',tested().length?`${LS().no}的 ${N()} 個字詞，還有 ${left} 個沒測。`:`${LS().no}有 ${N()} 個字詞，一次測 10 個，會的就不用再學。`,'<button class="go" data-start="words">測 10 個</button>'):''}
${nx?card(nx.name,nx.lede,`<button class="${left?'':'go'}" data-open="${nx.id}">打開</button>`):card('這一課都做過了','可以回頭練錯題，或換到「挑戰」。','<button class="go" data-open="miss">看錯題</button>')}`}
return`<h1>挑戰</h1><p class="lede">第一次答錯，先自己回原文找，需要時再看提示。</p>${nx?card(nx.name,nx.lede,`<button class="go" data-open="${nx.id}">打開</button>`):card('這一課都做過了','可以回頭練錯題。','<button class="go" data-open="miss">看錯題</button>')}
<div class="block"><h2>全部單元</h2><table><tbody>${list.map(s=>`<tr><td>${s.name}</td><td class="r">${s.q.length} 題</td><td class="r"><button data-open="${s.id}">打開</button></td></tr>`).join('')}</tbody></table></div>`},
words(){const g=WN().filter(n=>good('k'+n)).length,x=need(),left=N()-tested().length;return`<h1>先測再學</h1><p class="lede">寫國字和選注音都有。答對的不再出現，答錯的留下來學。</p>
<div class="block"><div class="tri"><div><b>${g}</b>會了</div><div><b>${x.length}</b>要學</div><div><b>${left}</b>還沒測</div></div><div class="row">${left?`<button class="go" data-start="words">測 ${Math.min(10,left)} 個</button>`:''}${x.length?`<button class="${left?'':'go'}" data-start="again">再測要學的字</button>`:''}</div></div>
${x.length?`<div class="block"><h2>要學的字</h2><table><tbody>${x.map(n=>WD()[n]).map(w=>`<tr><td class="c kai">${w.ch}</td><td class="nb">${w.zy}</td><td><b>${w.word}</b><br><span class="mu">${w.hint}</span></td></tr>`).join('')}</tbody></table></div>`:''}`},
miss(){const m=missed(),x=lv()=='a'?need():[];return`<h1>錯題</h1><p class="lede">再做一次，第一次就答對才會拿掉。</p>${x.length?card('字詞',`有 ${x.length} 個要再練。`,'<button data-start="again">再測一次</button>'):''}${m.length?`<div class="block"><h2>題目</h2><table><tbody>${m.map(k=>`<tr><td>${QS()[k].q}<br><span class="mu">${QS()[k].set.name}</span></td></tr>`).join('')}</tbody></table><button class="go" style="margin-top:16px" data-start="miss">練 ${Math.min(5,m.length)} 題</button></div>`:x.length?'':'<div class="block"><p style="margin:0">目前沒有錯題。</p></div>'}`},
record(){const all=Object.values(QS());return`<h1>學習紀錄</h1><p class="lede">看哪一種能力比較弱。只算第一次就答對的題目。</p><div class="block"><table><thead><tr><th>能力</th><th class="r">做過</th><th class="r">答對</th></tr></thead><tbody>
<tr><td>字詞（先測再學）</td><td class="r">${tested().length} / ${N()}</td><td class="r">${WN().filter(n=>good('k'+n)).length}</td></tr>${SK.map(s=>{const q=all.filter(x=>x.s==s);return`<tr><td>${s}</td><td class="r">${q.filter(x=>rec(x.id)).length} / ${q.length}</td><td class="r">${q.filter(x=>good(x.id)).length}</td></tr>`}).join('')}</tbody></table></div>
<div class="block"><h2>系統做不到的事</h2><p>這是 ${LS().no}的紀錄，不保證考試分數。</p><p style="margin:0">手寫能分辨寫成哪個字，也會提醒少一筆或多寫，但有時會漏掉，請和標準字比一比。</p></div>
<div class="block"><h2>重新開始</h2><div class="row"><button id="rs">清除這一課的紀錄</button><button id="rs2" hidden>確定清除</button></div></div><p class="src">手寫辨識以 AI.FREE Team「Traditional Chinese Handwriting Dataset」訓練，授權 CC BY-NC-SA 4.0，僅供非商業使用。標準筆畫改作自 Hanzi Writer Data（Arphic Public License，<a href="ARPHICPL.txt">授權全文</a>）。</p>`}};
const setPage=s=>{const done=s.q.filter(q=>rec(q.id)).length,ev=s.q.some(q=>q.ev);return`<h1>${s.name}</h1><p class="lede">${s.lede}</p>${s.P?`<div class="texts ${s.P.length>1?'duo':''}">${s.P.map((p,i)=>passage(p,i)).join('')}</div>`:''}
<div class="block"><h2>${s.q.length} 題${s.q.length>s.n?`，一回做 ${s.n} 題`:''}</h2><p>${done?`做過 ${done} 題，第一次就答對 ${cnt(s)} 題。`:ev?'有些題目答完後，要再點出支持答案的句子。':'做完每一題，都會說明其他選項錯在哪裡。'}</p><button class="go" data-start="set" data-id="${s.id}">${done?'繼續練習':'開始作答'}</button></div>`};
const passage=(p,i)=>`<article class="block txt"><h2>${p.t}</h2><p class="mu">${p.src}</p><div class="body ${p.poem?'poem':''}">${p.sent.map((x,j)=>`${x[0]=='|'?'<br>':''}<span class="s" data-s="${i}-${j}">${x.replace('|','')}</span>`).join('')}</div>${p.notes?`<dl>${p.notes.map(n=>`<div><dt>${n[0]}</dt><dd>${n[1]}</dd></div>`).join('')}</dl>`:''}</article>`;
const render=()=>{R=T=null;const r=route(),s=SET(r);const want=s?s.lv:r=='words'?'a':lv();if(want!=lv())setMeta({lv:want});map();$('#view').className=s?.P?'wide':'';$('#view').innerHTML=s?setPage(s):(Object.hasOwn(V,r)?V[r]:V.home)()};

/* 練習 */
const start=(m,id)=>{let q;if(m=='words')q=shuf(WN().filter(n=>!rec('k'+n))).slice(0,10).map(n=>'k'+n);else if(m=='again')q=shuf(need()).slice(0,10).map(n=>'k'+n);else if(m=='miss')q=missed().slice(0,5);
else{const s=SET(id),all=s.q.map(x=>x.id),r=k=>!rec(k)?0:bad(k)?1:2;q=(s.P?all:all.slice().sort((a,b)=>r(a)-r(b))).slice(0,s.n)}
if(!q.length)return render();R={m,id,q,i:0,ok:0,name:id?SET(id).name:m=='miss'?'錯題':'先測再學'};ask()};
const NEXT='<button class="go" data-next>下一題</button>';
const top=()=>`<div class="cnt"><span>${R.name}　第 ${R.i+1} 題，共 ${R.q.length} 題</span><i><b style="width:${R.i/R.q.length*100}%"></b></i></div>`;
const ops=(o,cls='')=>`<div class="ops ${cls}">${o.map((x,i)=>`<button data-op="${i}">${x}</button>`).join('')}</div>`;
const ask=()=>{open=false;map();scrollTo(0,0);if(R.i>=R.q.length)return finish();const k=R.q[R.i],v=$('#view');T={k,tries:0,step:0,clean:true};
const quit='<div class="row"><button data-quit>先停在這裡</button></div>';
if(k[0]=='k'){v.className='';const w=T.w=WD()[k.slice(1)],mk=h=>w.word.replace(w.ch,`<em>${h}</em>`);
if(w.type=='z'){const o=[w.zy,...w.zx],b=w.zy.replace(/[ˊˇˋ]/g,'');for(const t of shuf(['','ˊ','ˇ','ˋ']))if(o.length<4&&!o.includes(b+t))o.push(b+t);T.o=shuf(o);T.right=T.o.indexOf(w.zy)}
v.innerHTML=`<div class="block">${top()}<p class="ask">${w.type=='z'?`「${w.ch}」怎麼唸？`:`寫出「${w.zy}」這個字。`}</p><p class="big kai">${mk(w.type=='z'?w.ch:w.zy)}</p>${w.type=='z'?ops(T.o,'two zy'):'<div id="pad"><canvas width="600" height="600" aria-label="手寫區"></canvas></div><div class="row" id="wc"><button data-undo>退一筆</button><button data-clear>擦掉</button><button data-dk>不會</button><button class="go" data-try>寫好了</button></div>'}<div id="f" aria-live="polite"></div></div>${quit}`;if(w.type=='w')pad();return}
const q=T.q=QS()[k],P=q.set.P;T.o=shuf(q.o);T.right=T.o.indexOf(q.o[0]);v.className=P?'wide':'';
const body=`<div class="block">${top()}<p class="sent">${q.q}</p>${ops(T.o.map(x=>x[0]))}<div id="f" aria-live="polite"></div></div>${quit}`;
v.innerHTML=P?`<div class="split"><div class="left">${P.map((p,i)=>passage(p,i)).join('')}</div><div>${body}</div></div>`:body};
const fb=(ok,h,p='',btn='')=>{$('#f').innerHTML=`<div class="fb ${ok?'ok':''}"><b>${h}</b>${p}${btn?`<div class="row">${btn}</div>`:''}</div>`;$('#f').scrollIntoView({block:'nearest'})};
const P_=t=>`<p>${t}</p>`;
const settle=ok=>{if(T.done)return;T.done=true;put(T.k,ok);if(ok)R.ok++};
const lock=()=>document.querySelectorAll('.ops:not(.ev) button').forEach((b,i)=>{b.disabled=true;if(i==T.right)b.classList.add('right')});
/* 解析：正解的理由，再列出其他選項錯在哪裡 */
const explain=()=>{const ok=T.clean,q=T.q;settle(ok);fb(ok,ok?'答對了':'看一下解析',P_(q.o[0][1])+`<div class="why"><b>其他選項</b>${q.o.slice(1).map(x=>`<p><u>${x[0]}</u>${x[1]}</p>`).join('')}</div>`,NEXT)};
const evidence=()=>{const e=T.q.ev;if(!e)return explain();T.step=1;T.et=0;if(e.a){fb(true,T.clean?'答對了，再找證據':'接著找證據',P_(e.q+'（直接點文章裡的句子）'));document.querySelectorAll('.s').forEach(s=>{s.classList.add('tap');s.tabIndex=0;s.setAttribute('role','button')});$('.left').insertAdjacentHTML('afterbegin',`<p class="find">${e.q}</p>`);$('.left').scrollIntoView({block:innerWidth<900?'start':'nearest'})}
else{T.eo=shuf(e.o);fb(true,T.clean?'答對了，再找證據':'接著找證據',P_(e.q)+ops(T.eo,'ev kai')+'<p id="eh"></p>')}};
const endEv=()=>{$('.find')?.remove();document.querySelectorAll('.s').forEach(s=>{s.classList.remove('tap');s.removeAttribute('tabindex');s.removeAttribute('role');if(T.q.ev.a?.includes(s.dataset.s))s.classList.add('hit')});T.step=2;explain();if(T.q.ev.a&&innerWidth<900)$('#f').scrollIntoView({block:'center'})};
const pickEv=(ok,el)=>{if(ok)return endEv();T.clean=false;T.et++;el.classList.add('no');if(T.et>1)return endEv();const t='這一句還不夠直接，再找一次。';if($('#eh'))$('#eh').textContent=t;else fb(false,t,P_(T.q.ev.q))};
const answer=(i,el)=>{if(el.closest('.ev'))return T.step==1&&pickEv(T.eo[i]==T.q.ev.o[0],el);if(T.done||T.step)return;
if(T.w){lock();const ok=i==T.right;if(!ok)el.classList.add('bad');settle(ok);return wordFb(ok)}
if(i==T.right){lock();return evidence()}T.clean=false;el.classList.add('bad');el.disabled=true;
if(++T.tries>1){lock();return evidence()}
lv()=='c'?fb(false,T.q.set.P||T.q.set.book?'先回原文再找一次':'再想一次',P_('需要的話，可以看提示。'),'<button data-hint>看提示</button>'):fb(false,'再想一下',P_(T.q.h))};
const wordFb=(ok,h)=>{const w=T.w;fb(ok,h||(ok?'會了':`答案是「${w.ch} ${w.zy}」，先留下來學`),`<div class="ex"><i>意思</i><span>${w.word}：${w.mean}。</span><i>例句</i><span>${w.sent.replace('＿＿',`<u>${w.word}</u>`)}</span><i>記法</i><span>${w.hint}</span></div>`,NEXT+(T.over?`<button data-over>${HW.has(T.w.ch)?'我寫對了，系統看錯':'我寫對了'}</button>`:''))};
const finish=()=>{const n=R.q.length,b=n-R.ok,back=R.id||(R.m=='miss'?'miss':'words');$('#view').className='';$('#view').innerHTML=`<h1>${R.name}</h1><div class="block"><h2>這一回：${n} 題，第一次就答對 ${R.ok} 題</h2><p>${b?`另外 ${b} 題已放進${R.m=='words'||R.m=='again'?'「要學的字」':'「錯題」'}。`:'全部第一次就答對。'}</p><div class="row"><button class="go" data-open="${back}">${back=='words'?'看要學的字':'回到單元'}</button><button data-open="home">回到開始</button></div></div>`;R=T=null;map()};
/* 手寫 */
const pad=()=>{const c=$('#pad canvas'),x=c.getContext('2d'),me=T;T.st=[];let pid=null;
const draw=T.draw=()=>{if(T!==me)return;x.clearRect(0,0,600,600);x.strokeStyle='#d5e0de';x.lineWidth=3;x.setLineDash([12,12]);x.beginPath();x.moveTo(300,0);x.lineTo(300,600);x.moveTo(0,300);x.lineTo(600,300);x.stroke();x.setLineDash([]);x.strokeStyle='#1c2a33';x.lineWidth=15;x.lineCap=x.lineJoin='round';for(const s of T.st){x.beginPath();x.moveTo(...s[0]);s.length<2?x.lineTo(s[0][0]+.1,s[0][1]):s.slice(1).forEach(p=>x.lineTo(...p));x.stroke()}};
const pt=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*600/r.width,(e.clientY-r.top)*600/r.height]};
c.onpointerdown=e=>{if(me.done||pid!==null)return;pid=e.pointerId;try{c.setPointerCapture(pid)}catch{}T.st.push([pt(e)]);draw();e.preventDefault()};
c.onpointermove=e=>{if(e.pointerId!==pid)return;const l=e.getCoalescedEvents?.()||[];for(const v of l.length?l:[e])T.st.at(-1).push(pt(v));draw()};
c.onpointerup=c.onpointercancel=e=>{if(e.pointerId===pid)pid=null};draw()};
const wrote=dk=>{const w=T.w,own=!dk&&!HW.has(w.ch);if(!dk&&!T.st.length)return fb(false,'先寫寫看，不會可以按「不會」');if(own){T.over=true;$('#wc').hidden=true;$('#pad').insertAdjacentHTML('beforeend',`<div class="model kai" aria-label="標準字">${w.ch}</div>`);settle(false);return wordFb(false,'和標準字比一比，一樣就按「我寫對了」')}
const j=dk?null:HW.judge(T.st,w.ch);if((j?.r=='miss'||j?.r=='extra')&&!T.chk){T.chk=1;T.sameSt=T.st.length;return fb(false,j.r=='miss'?'好像少了一筆':'好像多寫了',P_(`標準是 ${j.all} 筆，你寫了 ${j.n} 筆。檢查一下，可以擦掉重寫；確定沒錯就再按一次「寫好了」。`))}
if(j?.r=='unsure'&&!T.un){T.un=1;return fb(false,'看不清楚是哪個字',P_('寫大一點，一筆一筆寫清楚，再試一次。'))}
const ok=j?.r=='ok'||T.chk&&T.sameSt===T.st.length&&(j?.r=='miss'||j?.r=='extra');T.over=!ok&&!dk;$('#wc').hidden=true;$('#pad').insertAdjacentHTML('beforeend',`<div class="model kai" aria-label="標準字">${w.ch}</div>`);settle(ok);wordFb(ok,ok?'會了，再和標準字比一比':j?.r=='other'?`看起來比較像「${j.c}」，答案是「${w.ch}」`:'')};

document.addEventListener('click',e=>{const s=e.target.closest('.s.tap');if(s&&T?.step==1)return pickEv(T.q.ev.a.includes(s.dataset.s),s);
const b=e.target.closest('button,a');if(!b)return;const d=b.dataset;
if(b.id=='menu'){open=!open;return map()}if(b.id=='rs'){$('#rs2').hidden=false;return}if(b.id=='rs2'){const id=LS().id;D[id]={reset:Date.now(),items:{}};save(id);return render()}
if(b.tagName=='A'&&b.getAttribute('href')=='#'+route()){open=false;return render()}
if(d.lv){setMeta({lv:d.lv});open=false;route()=='home'?render():location.hash='home';return}
if(d.open){open=false;d.open==route()?render():location.hash=d.open;return}
if(d.start)return start(d.start,d.id);if('quit'in d)return render();if(!T)return;
if(d.op!=null)return answer(+d.op,b);if('next'in d){R.i++;return ask()}if('hint'in d)return fb(false,'提示',P_(T.q.h));
if('undo'in d){T.st.pop();return T.draw()}if('clear'in d){T.st=[];return T.draw()}if('try'in d)return wrote();if('dk'in d)return wrote(1);
if('over'in d){put(T.k,true);R.ok++;b.closest('.row').innerHTML=NEXT;$('.fb').classList.add('ok');$('.fb>b').textContent='已改成「會了」'}});
document.addEventListener('keydown',e=>{if((e.key=='Enter'||e.key==' ')&&e.target.classList?.contains('tap')){e.preventDefault();e.target.click()}});
document.addEventListener('change',e=>{if(e.target.id=='lesson'){setMeta({lesson:e.target.value});open=false;route()=='home'?render():location.hash='home'}});
/* 關鍵字搜尋（搜尋框在 ../../search.js）：一次找所有的課。練習時先收起來。題目的選項照字的順序排，才看不出哪個是答案 */
if(window.SearchBox){findBox=document.createElement('div');$('#view').before(findBox);
SearchBox({box:findBox,hint:'搜尋題目、文章',kinds:[['q','題目'],['p','文章']],
rows:()=>LESSONS.flatMap(L=>(BANK[L.id]||[]).flatMap(s=>{const w=`${L.book}${L.no}　${L.title}　${s.name}（${s.lv=='c'?'挑戰':'一般'}）`,at={w,l:L.id,s:s.id};
return[...(s.P||[]).map((p,i)=>({k:'p',t:p.t,x:p.sent.map(x=>x.replace('|','')).join(''),i,...at})),...s.q.map(q=>({k:'q',t:q.q,x:q.o.map(o=>o[0]).sort().join('／'),id:q.id,...at}))]})),
go:r=>{if(r.l!=LS().id)setMeta({lesson:r.l});if(route()!=r.s)history.pushState(null,'','#'+r.s);open=false;render();scrollTo(0,0);
if(r.k=='q'){R={m:'set',id:r.s,q:[r.id],i:0,ok:0,name:SET(r.s).name};ask()}else document.querySelectorAll('.txt')[r.i]?.scrollIntoView()}})}

addEventListener('hashchange',()=>{open=false;scrollTo(0,0);render()});render();
}
