/* 網站版的 Google 登入與紀錄。由 junior/google.js 改來，多了選課頁和課次連結。
   做法比照公民、地理學習網：先登入才看得到內容，紀錄存在 Firestore chineseRecords/{uid}，只有本人能讀寫。
   學習網的程式不用改：登入後才載入 SITE.scripts，再接上它的 window.GW。
   SITE.keys 是學習網用到的 localStorage 名稱。換帳號時，前一個人的紀錄收在 chinese-{版本}-acct-{uid}。
   SITE.links 是目錄下方的連結；選課頁沒有學習紀錄（沒有 window.GW），帳號放在 #acct。
   SITE.cover 是登入畫面的插圖，由各課 scene.js 畫出後存成 cover.svg。
   SITE.id 是版本（junior 國中、elementary 國小）：兩版的紀錄在同一份文件裡分開放，不會混在一起。 */
(function(){
  const V='10.12.2', base=window.FIREBASE_SDK||`https://www.gstatic.com/firebasejs/${V}/`, SITE=window.SITE;
  const OWN=`chinese-${SITE.id}-owner`,ACC=`chinese-${SITE.id}-acct-`;
  const ls={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}},del:k=>{try{localStorage.removeItem(k)}catch{}}};
  const parse=t=>{try{const o=JSON.parse(t);return o&&typeof o=='object'&&!Array.isArray(o)?o:null}catch{return null}};
  const el=(t,p,...kids)=>{const e=Object.assign(document.createElement(t),p);e.append(...kids);return e};
  let user=null,ready=false,err=null,auth,A,started=false;

  /* ---------- iPhone、iPad 的登入 ----------
     Firebase 的登入視窗在 iPhone、iPad 會失敗，所以比照歷史、數學學習網：同一頁前往 Google，登入後帶著 id_token 回來。
     不管從哪一頁登入，都先回到網站最上層（ROOT），再由那裡的 index.html 轉回原本的頁面，
     所以 Google Cloud「OAuth 2.0 用戶端」的「已授權的重新導向 URI」只要登記 ROOT 一個。 */
  const UA=navigator.userAgent, IOS=/iPhone|iPad|iPod/.test(UA)||(/Macintosh/.test(UA)&&navigator.maxTouchPoints>1), TRIP='chinese-oauth';
  const ROOT=document.currentScript.src.replace(/(junior|elementary)\/(adv\/)?google\.js.*$/,'');
  function goGoogle(){
    const rnd=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join(''), o={state:rnd(),nonce:rnd(),to:location.href};
    try{ localStorage.setItem(TRIP,JSON.stringify(o)); }catch(e){ render('這個瀏覽器不能存資料，請關掉私密瀏覽再試一次。'); return; }
    location.assign('https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id:window.FIREBASE_CONFIG.googleClientId,redirect_uri:ROOT,
      response_type:'id_token',scope:'openid email profile',nonce:o.nonce,state:o.state,prompt:'select_account'}));
  }
  // 從 Google 回來：先把 token 從網址拿掉、換回原本的 #頁面，再核對是不是這台裝置剛才送出的登入
  const back=(()=>{
    const q=new URLSearchParams(location.hash.slice(1)); if(!q.has('state')||!(q.has('id_token')||q.has('error'))) return null;
    let o={}, hash=''; try{ o=JSON.parse(localStorage.getItem(TRIP))||{}; localStorage.removeItem(TRIP); hash=new URL(o.to).hash; }catch(e){}
    history.replaceState(null,'',location.pathname+location.search+hash);
    if(!o.state||q.get('state')!==o.state) return {error:'state-mismatch'};
    if(q.has('error')) return {error:q.get('error')};
    try{ const c=JSON.parse(atob(q.get('id_token').split('.')[1].replace(/-/g,'+').replace(/_/g,'/')));
      return c.nonce===o.nonce?{token:q.get('id_token')}:{error:'nonce-mismatch'}; }catch(e){ return {error:'bad-token'}; }
  })();
  let bad=back&&back.error;
  const failText=c=>c==='access_denied'?'還沒有登入，請再按一次。':`登入失敗（${c||'請再試一次'}）。如果是從 LINE 或 FB 開啟，請改用 Safari 或 Chrome。`;

  /* ---------- 登入畫面 ---------- */
  const btn=el('button',{type:'button',className:'go',disabled:true,textContent:'用 Google 帳號進來'}),status=el('p',{className:'gate-s'});
  status.setAttribute('role','status');
  const gate=el('section',{className:'gate',id:'gate'},el('div',{className:'gate-card'},el('img',{src:SITE.cover,alt:''}),el('div',{className:'gate-in'},
    el('p',{className:'gate-s',textContent:SITE.label}),el('h1',{textContent:'嗨，一起來學國語'}),
    el('p',{textContent:'練過的字、答對的題目，我都會幫你記住。下次換平板或電腦，也能接著學。'}),btn,status)));
  document.body.append(gate);
  const render=msg=>{gate.hidden=!!user;document.body.classList.toggle('gated',!user);btn.disabled=!ready;
    status.textContent=msg||(err?`登入服務載入失敗（${err}），請重新整理頁面再試一次。`:ready?'第一次來，可以請爸爸、媽媽或老師幫忙按。紀錄只有你自己看得到。':'正在開門，請等一下…')};

  /* ---------- 目錄裡的帳號與存檔狀態 ---------- */
  const TXT={wait:'正在讀取紀錄…',cloud:'紀錄已存到你的帳號',readonly:'帳號還不能存紀錄，先存在這台裝置',err:'雲端暫時連不上，先存在這台裝置'};
  const pill=el('p',{className:'acct-s'}),box=el('div',{className:'acct'});
  box.onclick=e=>e.stopPropagation(); // 目錄會攔下自己的連結，這裡的連結要照常換頁
  const sync=m=>{pill.textContent=TXT[m];pill.dataset.s=m};
  const place=()=>{const m=document.querySelector('#map'),to=m?m.querySelector('.in')||m:document.querySelector('#acct');if(user&&to&&!to.contains(box))to.append(box)};
  function account(){box.replaceChildren(...(SITE.links||[]).map(([href,textContent])=>el('a',{href,textContent})));
    if(/^https:\/\//.test(user.photoURL||''))box.append(el('img',{src:user.photoURL,alt:'',referrerPolicy:'no-referrer'}));
    const out=el('button',{type:'button',textContent:'登出'});out.onclick=async e=>{e.stopPropagation();out.disabled=true;
      await Promise.race([last(),new Promise(r=>setTimeout(r,4000))]);try{await A.signOut(auth)}catch{out.disabled=false}};
    box.append(el('span',{textContent:'嗨，'+(user.displayName||user.email||'你來了')}),out);if(SITE.scripts.length)box.append(pill);place()}

  /* ---------- 存檔：每題取較新的一筆，兩台裝置不會互相蓋掉 ---------- */
  function mergeDoc(id,a,b){if(!a||!b)return a||b;if(id=='meta')return(b.t||0)>(a.t||0)?b:a;
    const reset=Math.max(a.reset||0,b.reset||0),items={};
    for(const s of[a.items||{},b.items||{}])for(const k in s)if(s[k].t>reset&&(!items[k]||s[k].t>items[k].t))items[k]=s[k];
    return{reset,items}}
  let flush=async()=>{};
  // 學習網的接口：GW.snapshot() 取全部進度、GW.receive(雲端) 併入並回傳還沒上傳的課、GW.onSave 存檔時呼叫
  function link(F,db,uid){
    const GW=window.GW,ref=F.doc(db,'chineseRecords',uid);let dirty=false,busy=null,retry;
    const read=s=>(s.exists()&&parse(s.data().data))||{},denied=e=>e?.code==='permission-denied';
    async function write(){
      clearTimeout(retry);dirty=false;let late=false,timer;
      // 網路半斷時交易會一直等；逾時就作廢這一次，免得晚到的舊紀錄蓋掉新的
      const limit=new Promise((_,no)=>{timer=setTimeout(()=>{late=true;no(new Error('timeout'))},12000)});
      try{if(navigator.onLine===false)throw new Error('offline');const now=GW.snapshot();
        const job=F.runTransaction(db,async tx=>{const all=read(await tx.get(ref)),out=all[SITE.id]={...all[SITE.id]};if(late)throw new Error('late');
          for(const id in now)out[id]=mergeDoc(id,out[id],now[id]);
          tx.set(ref,{v:1,updated:Date.now(),data:JSON.stringify(all),savedAt:F.serverTimestamp()})});
        job.catch(()=>{});await Promise.race([job,limit]);sync('cloud')}
      catch(e){dirty=true;sync(denied(e)?'readonly':'err');if(!denied(e))retry=setTimeout(flush,8000)}
      finally{clearTimeout(timer)}}
    flush=async()=>{if(busy)await busy;if(dirty)await(busy=write().finally(()=>{busy=null}))};
    const old=GW.onSave;GW.onSave=(id,doc)=>{old?.(id,doc);dirty=true;flush()};
    addEventListener('online',()=>flush());
    document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='hidden')flush()});
    (function listen(){F.onSnapshot(ref,{includeMetadataChanges:true},s=>{if(s.metadata.fromCache||s.metadata.hasPendingWrites)return;
      if(GW.receive(read(s)[SITE.id]||{}).length){dirty=true;flush()}else if(!dirty)sync('cloud')},
      e=>{sync(denied(e)?'readonly':'err');if(!denied(e))setTimeout(listen,8000)})})();
    // 登出前：不等 0.7 秒的存檔間隔，直接把目前進度送出去
    return()=>{dirty=true;return flush()}}
  let last=async()=>{};

  /* ---------- 換人：localStorage 只留目前這個人的紀錄 ---------- */
  const mine=()=>{try{return Object.keys(localStorage).filter(k=>SITE.keys.some(p=>p.endsWith('*')?k.startsWith(p.slice(0,-1)):k===p))}catch{return[]}};
  function stash(){const o=ls.get(OWN);if(!o)return;const all={};for(const k of mine()){all[k]=ls.get(k);ls.del(k)}
    ls.set(ACC+o,JSON.stringify(all));ls.del(OWN)}
  function restore(uid){if(ls.get(OWN)===uid)return;stash();const all=parse(ls.get(ACC+uid));
    if(all){for(const k in all)ls.set(k,all[k]);ls.del(ACC+uid)}ls.set(OWN,uid)}

  function enter(F,db,u){
    if(started){if(user.uid!==u.uid)location.reload();return}
    started=true;user=u;restore(u.uid);
    sync('wait');render();account();const m=document.querySelector('#map');if(m)new MutationObserver(place).observe(m,{childList:true});
    SITE.scripts.reduce((p,src)=>p.then(()=>new Promise((ok,no)=>document.body.append(el('script',{src,onload:ok,onerror:()=>no(new Error(src))})))),Promise.resolve())
      .then(()=>{if(window.GW)last=link(F,db,u.uid)})
      .catch(e=>{console.error(e);gate.hidden=false;status.textContent='網頁沒有載入完整，請重新整理。'})}
  function leave(){stash();if(started)location.reload();else render()}

  /* ---------- 啟動 ---------- */
  render();
  setTimeout(()=>{if(!ready&&!err){err='連線逾時';render()}},15000);
  (async()=>{try{
    const[{initializeApp},a,F]=await Promise.all(['firebase-app.js','firebase-auth.js','firebase-firestore.js'].map(f=>import(base+f)));A=a;
    const app=initializeApp(window.FIREBASE_CONFIG),db=F.getFirestore(app);auth=A.getAuth(app);
    btn.onclick=async()=>{if(IOS)return goGoogle();const p=new A.GoogleAuthProvider;p.setCustomParameters({prompt:'select_account'});
      try{await A.signInWithPopup(auth,p)}catch(e){const c=e?.code||'';if(c=='auth/popup-closed-by-user'||c=='auth/cancelled-popup-request')return;
        render(c=='auth/popup-blocked'?'登入視窗被瀏覽器擋住了，請允許彈出式視窗再試一次。':c=='auth/unauthorized-domain'?'這個網址還沒加入 Firebase 的授權網域，請通知家長。':failText(c))}};
    if(back?.token)try{await A.signInWithCredential(auth,A.GoogleAuthProvider.credential(back.token))}catch(e){bad=e?.code||'unknown'}
    A.onAuthStateChanged(auth,u=>{ready=true;err=null;u?.providerData.some(p=>p.providerId=='google.com')?enter(F,db,u):leave();if(bad){if(!user)render(failText(bad));bad=null}})
  }catch(e){console.error(e);err=String(e?.code||e?.message||'unknown').slice(0,80);render()}})();
})();
