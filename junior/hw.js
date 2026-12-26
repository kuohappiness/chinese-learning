// 手寫辨識：在瀏覽器裡執行的小型神經網路，筆跡不會傳出去。
// HWM（hw-model.js）：{chars, layers:[{k,a,b,s,q,sc,bi}|'p'], fc}，權重為 int8。
const HW=(()=>{
const b64=s=>Int8Array.from(atob(s),c=>c.charCodeAt(0));let L=null;const UL={};
const f32=s=>new Float32Array(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer);
const unpack=ls=>ls.map(l=>{if(typeof l=='string')return l;const q=b64(l.q),sc=f32(l.sc),w=new Float32Array(q.length);for(let i=0;i<q.length;i++)w[i]=q[i]*sc[i%l.b];return{...l,w,bi:f32(l.bi)}});
// 筆畫 → 64×64，與訓練時的正規化相同（長邊置中）
const raster=st=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const s of st)for(const[x,y]of s){a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)}
const m=Math.max(c-a,d-b,1),k=56.5/m,cv=document.createElement('canvas');cv.width=cv.height=64;const g=cv.getContext('2d',{willReadFrequently:true});g.lineWidth=2.1;g.lineCap=g.lineJoin='round';
for(const s of st){g.beginPath();s.forEach(([x,y],i)=>{const X=(x-(a+c)/2)*k+32,Y=(y-(b+d)/2)*k+32;i?g.lineTo(X,Y):g.moveTo(X,Y)});if(s.length<2)g.lineTo((s[0][0]-(a+c)/2)*k+32.1,(s[0][1]-(b+d)/2)*k+32);g.stroke()}
const p=g.getImageData(0,0,64,64).data,o=new Float32Array(4096);for(let i=0;i<4096;i++)o[i]=p[i*4+3]/255;return o};
const pool=(x,n,c)=>{const m=n>>1,o=new Float32Array(m*m*c);for(let y=0;y<m;y++)for(let z=0;z<m;z++)for(let k=0;k<c;k++){const i=(2*y*n+2*z)*c+k;o[(y*m+z)*c+k]=Math.max(x[i],x[i+c],x[i+n*c],x[i+n*c+c])}return o};
const conv=(l,x,n,c)=>{const K=l.k,B=l.b,S=l.s,m=Math.ceil(n/S),tot=Math.max((m-1)*S+K-n,0),pd=tot>>1,o=new Float32Array(m*m*B),w=l.w;
for(let y=0;y<m;y++)for(let z=0;z<m;z++){const q=(y*m+z)*B;for(let j=0;j<B;j++)o[q+j]=l.bi[j];
for(let u=0;u<K;u++){const yy=y*S+u-pd;if(yy<0||yy>=n)continue;for(let v=0;v<K;v++){const zz=z*S+v-pd;if(zz<0||zz>=n)continue;const xi=(yy*n+zz)*c,wi=(u*K+v)*c*B;for(let a=0;a<c;a++){const t=x[xi+a];if(t===0)continue;const r=wi+a*B;for(let j=0;j<B;j++)o[q+j]+=t*w[r+j]}}}
for(let j=0;j<B;j++)if(o[q+j]<0)o[q+j]=0}return o};
const run=x=>{if(!L)L=unpack(HWM.layers);let n=64,c=1;
for(const l of L){if(l=='p'){x=pool(x,n,c);n>>=1;continue}
if(l.fc){const f=new Float32Array(4*c),h=n>>1;for(let y=0;y<n;y++)for(let z=0;z<n;z++){const q=((y<h?0:2)+(z<h?0:1))*c;for(let k=0;k<c;k++)f[q+k]+=x[(y*n+z)*c+k]/(h*h)}
const o=Float32Array.from(l.bi);for(let i=0;i<f.length;i++)if(f[i])for(let j=0;j<l.b;j++)o[j]+=f[i]*l.w[i*l.b+j];const mx=Math.max(...o);let s=0;for(let j=0;j<o.length;j++)s+=o[j]=Math.exp(o[j]-mx);return o.map(v=>v/s)}
x=conv(l,x,n,c);n=Math.ceil(n/l.s);c=l.b}};
// 逐筆檢查：回傳每一筆「漏寫」的機率（筆畫順序同 hw-strokes.js）；沒有資料的字回傳 null
const heads=(x,ch,D,id)=>{const hd=D&&D.head[ch];if(!hd)return null;const CL=UL[id]||(UL[id]=unpack(D.layers));
const[W,bi]=hd,K=bi.length,o=Float64Array.from(bi);let n=64,c=1,t=0;
for(const l of CL){if(l=='p'){x=pool(x,n,c);n>>=1;continue}
if(l=='f'){const N=n*n,A=b64(W[t*3]),V=b64(W[t*3+1]),sc=f32(W[t*3+2]),R=A.length/N/K;t++;for(let k=0;k<K;k++)for(let r=0;r<R;r++){const q=k*R+r;let s=0;for(let i=0;i<N;i++){const a=A[q*N+i];if(!a)continue;let d=0;for(let f=0;f<c;f++)d+=x[i*c+f]*V[q*c+f];s+=a*d}o[k]+=s*sc[q]}continue}
x=conv(l,x,n,c);n=Math.ceil(n/l.s);c=l.b}return[...o].map(v=>1/(1+Math.exp(-v)))};
const strokes=(x,ch)=>heads(x,ch,typeof HWC!='undefined'&&HWC,'c');
// 多寫檢查：回傳「多了一筆或一個部件」的機率；沒有資料的字回傳 null
const extra=(x,ch)=>heads(x,ch,typeof HWX!='undefined'&&HWX,'x')?.[0]??null;
const top=p=>[...p].map((v,i)=>[HWM.chars[i]||'',v]).sort((a,b)=>b[1]-a[1]);
// 判斷：ok 寫對；miss 少一筆（k 為第幾筆）；extra 多寫了；other 像另一個字；unsure 看不清楚或不成字
// 標準筆畫數以教育部為準；STK 的「艹」是 3 筆、「辶」是 3 筆，這幾個字要多算一筆
const MORE='慕暮幕募漠遒蔚藤匿遷遜逝摹陵陛',total=c=>typeof STK!='undefined'&&STK[c]?STK[c].length+MORE.includes(c):0;
const pens=st=>st.filter(s=>s.length>1).length;
const judge=(st,want)=>{const x=raster(st),t=top(run(x)),pw=t.find(x=>x[0]==want)?.[1]||0,[c,p]=t[0];
if(c==want&&p>=HWM.accept){const n=pens(st),e=extra(x,want);
// 落筆次數比標準多時，多寫的可能性高，門檻放低
if(e!==null&&e>=(n>total(want)?HWX.few:HWX.full))return{r:'extra',p:e,n,all:total(want)};
const m=strokes(x,want);
// 落筆次數不足時，漏筆的可能性高，門檻放低；次數足夠時，要很確定才說少一筆
if(m){const v=Math.max(...m);if(v>=(n<total(want)?HWC.few:HWC.full))return{r:'miss',k:m.indexOf(v),p:v,n,all:total(want)}}
return{r:'ok',p,n,all:total(want)}}
return c&&c!=want&&p>=HWM.reject&&pw<.15?{r:'other',c,p}:{r:'unsure',p:pw}};
// 模型學過這個字嗎？沒學過就改成自己對照
const has=c=>HWM.chars.includes(c);
return{judge,run,raster,top,strokes,extra,total,has}})();
