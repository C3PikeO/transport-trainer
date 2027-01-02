// ===================== Move progress between devices (28 Dec 2026, Mitchell: "a save code, so you can move your progress between your phone and Mac") =====================
// A code (TMC1Z: + gzip + base64) holds every key in MVK. Nothing goes to a server: copy and paste it, or send it as a file.
// Pasting shows both sides first. "Use this code" replaces; "Keep the best of both instead" (only if this device has real progress) joins them, MVK says how for each key. tt_undo keeps what was here before.
// A new localStorage key that is progress (not a setting of this device) needs a row in MVK, or it won't travel.
const mvJ=(s,d)=>{try{const v=JSON.parse(s);return v==null?d:v}catch(e){return d}},mvObj=v=>v&&typeof v==="object"&&!Array.isArray(v)?v:{};
const mvMax=(a,b)=>{const o=Object.assign({},mvObj(a));b=mvObj(b);for(const k in b)if(o[k]==null||+b[k]>+o[k])o[k]=b[k];return o};
const mvFill=(a,b)=>Object.assign({},mvObj(b),mvObj(a)),mvUni=(a,b)=>[...new Set([].concat(Array.isArray(a)?a:[],Array.isArray(b)?b:[]))];
// study record: the old merge() does questions, days, tests and papers; the rest is done here
function mvSt(a,b){
 const cl=x=>JSON.parse(JSON.stringify(x)),base=x=>Object.assign({v:2,q:{},hist:{},ex:[],cs:{},p2:{},learn:{},set:{},fp:null,fpu:0},cl(mvObj(x)));a=base(a);b=base(b);
 const keep=st,A=cl(a),B=cl(b);let r;
 try{st=cl(a);st.set=st.set||{};merge(cl(b));r=cl(st)}finally{st=keep}
 for(const k in B)if(r[k]===undefined)r[k]=B[k];
 r.learn={};new Set(Object.keys(A.learn).concat(Object.keys(B.learn))).forEach(k=>{const x=A.learn[k]||{},y=B.learn[k]||{};r.learn[k]=mvMax(x,y)});
 ["pr","nb","dgc","tch","dgh","dgs"].forEach(k=>{if(A[k]||B[k])r[k]=mvMax(A[k],B[k])});
 if(A.prh||B.prh){r.prh={};const x=mvObj(A.prh),y=mvObj(B.prh);new Set(Object.keys(x).concat(Object.keys(y))).forEach(k=>{const p=x[k]||[],q=y[k]||[];r.prh[k]=q.length>p.length?q:p})}
 const la=mvObj(A.lastK),lb=mvObj(B.lastK);if(la.k||lb.k)r.lastK=(lb.at||0)>(la.at||0)?lb:la;
 /* questions to fix: gone if the other device has put them right since */
 const Ma=mvObj(A.ms),Mb=mvObj(B.ms),M={},since=(X,id,e)=>{const q=X.q[id];return q&&q[0]>=1&&q[4]>dayDate((e.d||0)+1).getTime()};
 new Set(Object.keys(Ma).concat(Object.keys(Mb))).forEach(id=>{const x=Ma[id],y=Mb[id];if(x&&y)M[id]=(y.d||0)>(x.d||0)||((y.d||0)===(x.d||0)&&(y.k||0)>(x.k||0))?y:x;else if(x){if(!since(B,id,x))M[id]=x}else if(!since(A,id,y))M[id]=y});r.ms=M;
 delete r.dg;return r}
// the firm: the one that's further on, with what both of them have learnt
const mvFr=f=>[(f.stg||1)+(f.hf?.5:0),f.g||0,(f.n||{}).sh||0,f.tot||0],mvCmp=(p,q)=>{for(let i=0;i<p.length;i++)if((p[i]||0)!==(q[i]||0))return(p[i]||0)-(q[i]||0);return 0};
function mvFirm(a,b){a=mvObj(a);b=mvObj(b);if(b.v!==2)return a;if(a.v!==2)return b;const[f,o]=mvCmp(mvFr(b),mvFr(a))>0?[b,a]:[a,b],r=JSON.parse(JSON.stringify(f));/* what's been opened: both, or worked out again from an older save */if(f.opn)r.opn=Object.assign({},o.opn||{},f.opn);else delete r.opn;
 r.tp=mvObj(r.tp);for(const k in mvObj(o.tp)){const x=r.tp[k],y=o.tp[k];if(Array.isArray(y)&&(!x||y[0]>x[0]))r.tp[k]=y}
 ["stars","qn","ng"].forEach(k=>r[k]=Math.max(r[k]||0,o[k]||0));r.cf=mvMax(r.cf,o.cf);const zf=x=>{const z=mvObj(x.ad);return[z.st||0,z.g||0,(z.n||{}).sh||0]};/* the dangerous goods chapter: whichever is further on */if(o.ad&&mvCmp(zf(o),zf(r))>0)r.ad=JSON.parse(JSON.stringify(o.ad));const zx=mvObj(r.cx),zo=mvObj(o.cx);["neb","dgsa","p2"].forEach(c=>{const f=z=>{const y=mvObj(z);return[y.st||0,y.g||0,(y.n||{}).sh||0]};if(zo[c]&&mvCmp(f(zo[c]),f(zx[c]))>0)zx[c]=JSON.parse(JSON.stringify(zo[c]))});if(Object.keys(zx).length||o.cx)r.cx=Object.assign({on:""},zx);/* hands-on jobs, rare lorries and the cash box */r.rr=[...new Set([].concat(r.rr||[],o.rr||[]))];r.rs=r.rs||o.rs||"";/* one a month */if(mvObj(o.ml).a||mvObj(r.ml).a)r.ml={a:[...new Set([].concat(mvObj(r.ml).a||[],mvObj(o.ml).a||[],r.rr))],m:Math.max(mvObj(r.ml).m||0,mvObj(o.ml).m||0)};/* their runs and the parts they have earned */{const h=mvObj(r.rx),y=mvObj(o.rx);for(const k in y)h[k]={n:Math.max((h[k]||{}).n||0,y[k].n||0),p:Math.max((h[k]||{}).p||0,y[k].p||0),at:(h[k]||y[k]).at||0};if(Object.keys(h).length)r.rx=h}{const h=mvObj(r.hd),y=mvObj(o.hd);for(const k in y){const a=h[k]||(h[k]={lv:1,s:{},n:0,d:""}),b=y[k];a.lv=Math.max(a.lv||1,b.lv||1);a.n=Math.max(a.n||0,b.n||0);a.d=a.d>b.d?a.d:b.d||"";a.s=mvMax(a.s,b.s)}r.hd=h}r.kx=mvMax(r.kx,o.kx);r.bd=mvMax(r.bd,o.bd);r.rt=mvMax(r.rt,o.rt);{const p=mvObj(r.pt),y=mvObj(o.pt);for(const v in y)p[v]=mvMax(p[v],y[v]);r.pt=p}if(r.pot&&o.pot)r.pot.l=Math.max(r.pot.l||0,o.pot.l||0);r.t=Date.now();return r}
const MVK={trt2:mvSt,tt_job_firm:mvFirm,
 trt2d(a,b){const o=Object.assign({},mvObj(a));b=mvObj(b);for(const k in b)if(String(b[k]||"").length>String(o[k]||"").length)o[k]=b[k];return o},
 tt_vw:mvUni,tt_ls:mvUni,tt_kfb:mvMax,tt_sch:mvMax,tt_job_seen2:mvMax,tt_uth:mvFill,tt_lans:mvFill,
 tt_fc(a,b){const o=Object.assign({},mvObj(a));b=mvObj(b);for(const k in b){const x=o[k],y=b[k];if(Array.isArray(y)&&(!x||y[1]>x[1]||(y[1]===x[1]&&y[0]>x[0])))o[k]=y}return o},
 tt_exd:(a,b,n)=>n?mvFill(b,a):mvFill(a,b),tt_pxd:(a,b,n)=>n?mvFill(b,a):mvFill(a,b),tt_plan:(a,b)=>{const o=Object.assign({},mvObj(a).b?mvObj(a):mvObj(b));delete o.s;delete o.d;return o},
 tt_diary(a,b){const o={};[b,a].forEach(L=>(Array.isArray(L)?L:[]).forEach(x=>{if(x&&x.id!=null)o[x.id]=Object.assign({},x,o[x.id]&&o[x.id].done?{done:o[x.id].done}:{})}));return Object.values(o)},
 tt_gold(a,b){a=mvObj(a);b=mvObj(b);const d=mvMax(a.d,b.d),m=Object.assign({},mvObj(a.m),mvObj(b.m));for(const k in d)delete m[k];return{d,m,g:Object.assign({},mvObj(b.g),mvObj(a.g)),k:a.k||b.k||"",s:a.s||b.s||0}},
 tt_nbra:(a,b)=>JSON.stringify(b||"").length>JSON.stringify(a||"").length?b:a};
// the story week travels as one piece: the save, the copy of this morning and the scores
const MVS=["tt_job","tt_job_day","tt_job_done1","tt_job_best","tt_job_bestw","tt_job_diff","tt_job_last"];
const mvAll=Object.keys(MVK).concat(MVS),mvRead=()=>{const o={};mvAll.forEach(k=>{try{const v=localStorage.getItem(k);if(v!=null)o[k]=v}catch(e){}});return o};
function mvNow(){try{if(TJ.s&&!TJ.s.tut&&!TJ.s.over&&TJ.ui.scr==="play")tjSave()}catch(e){}save();fmSave();try{localStorage.setItem("tt_pxd",JSON.stringify(PXD))}catch(e){}return mvRead()}
function mvMix(a,b){const A={},B={},out={};mvAll.forEach(k=>{A[k]=mvJ(a[k],null);B[k]=mvJ(b[k],null)});const nw=mvLast(b)>mvLast(a);
 for(const k in MVK){const v=b[k]==null?A[k]:a[k]==null?(k==="trt2"?mvSt(null,B[k]):B[k]):MVK[k](A[k],B[k],nw);if(v!=null)out[k]=JSON.stringify(v)}
 const sr=o=>{const s=mvJ(o.tt_job,null);return[+(o.tt_job_done1==="1"),s?(s.day||1):0,s?s.t||0:0]},[f,o]=mvCmp(sr(b),sr(a))>0?[b,a]:[a,b];MVS.forEach(k=>{if(f[k]!=null)out[k]=f[k]});
 ["tt_job_best","tt_job_bestw"].forEach(k=>{const m=Math.max(+f[k]||0,+o[k]||0);if(m)out[k]=String(m)});return out}
// ---------- the code
const mvB64=u=>{let s="";for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)};
async function mvZip(raw){if(window.CompressionStream)try{const b=await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer();return "TMC1Z:"+mvB64(new Uint8Array(b))+":"}catch(e){}return "TMC1T:"+mvB64(new TextEncoder().encode(raw))+":"}
const mvCode=o=>mvZip(JSON.stringify({k:"tmc",v:1,at:Date.now(),d:o}));
async function mvOpen(txt){const s=String(txt||"").replace(/\s+/g,""),i=s.indexOf("TMC1");if(i<0)throw new Error("none");const m=/^TMC1([ZT]):([A-Za-z0-9+/=]+):/.exec(s.slice(i));if(!m)throw new Error("part");
 let raw;try{const u=Uint8Array.from(atob(m[2]),c=>c.charCodeAt(0));if(m[1]==="Z"){if(!window.DecompressionStream)throw new Error("old");raw=await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).text()}else raw=new TextDecoder().decode(u)}catch(e){throw new Error(e.message==="old"?"old":"part")}
 const o=mvJ(raw,null);if(!o||o.k!=="tmc"||!o.d||typeof o.d!=="object")throw new Error("part");const d={};mvAll.forEach(k=>{const v=o.d[k];if(typeof v!=="string")return;if(MVK[k]||k==="tt_job"||k==="tt_job_day"){if(mvJ(v,null)==null)return}d[k]=v});
 const t=mvJ(d.trt2,null);if(!t||t.v!==2||typeof mvObj(t).q!=="object")throw new Error("part");return{at:+o.at||0,d}}
const MVE={none:"That isn't a progress code. On your other device, tap Copy code first.",part:"Part of the code is missing. Copy it again on your other device, or send it as a file.",old:"This browser is too old to open the code. Update it, then try again."};
// ---------- what's on each side
const mvLast=o=>{const s=mvObj(mvJ(o.trt2,{}));let t=(s.lastK||{}).at||0;for(const e of Object.values(mvObj(s.q)))if(e&&e[4]>t)t=e[4];return t};
function mvSum(o){const s=mvObj(mvJ(o.trt2,{})),vw=mvJ(o.tt_vw,[]),L=mvObj(s.learn),pr=mvObj(s.pr),f=mvObj(mvJ(o.tt_job_firm,{}));
 return{tp:TOPA.filter(k=>{const l=L[k]||{};return l.r&&(!VID[k]||vw.includes(k))&&l.d&&(!PRTK[k]||pr[PRTK[k]]!=null)}).length,q:Object.keys(mvObj(s.q)).length,d:Object.values(mvObj(s.hist)).filter(h=>h&&(h[0]>0||h[2]>0)).length,stg:f.v===2?FD.sep?f.stg||1:2*(f.stg||1)-1+(f.hf?1:0):1,sh:f.v===2?(f.n||{}).sh||0:0,b:f.v===2?f.b||0:0,last:mvLast(o)}}
const mvWhen=t=>{if(!t)return "Never";const d=new Date(t),n=new Date(),hm=d.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"});return d.toDateString()===n.toDateString()?"Today, "+hm:d.toDateString()===new Date(n-864e5).toDateString()?"Yesterday, "+hm:d.toLocaleDateString("en-GB",{day:"numeric",month:"short"})};
const mvTbl=C=>{const R=[["Topics finished",s=>s.tp],["Questions answered",s=>s.q.toLocaleString("en-GB")],["Days studied",s=>s.d],["Game stage",s=>s.stg],["Shifts done",s=>s.sh],["Money in the game",s=>fmGb(s.b)],["Last studied",s=>mvWhen(s.last)]];
 return `<table class="mvt"><thead><tr><td></td>${C.map(c=>`<th scope="col">${c[0]}</th>`).join("")}</tr></thead><tbody>${R.map((r,i)=>i===6&&C.length>2?`<tr><th scope="row">${r[0]}</th><td>${r[1](C[0][1])}</td><td>${r[1](C[1][1])}</td><td></td></tr>`:`<tr><th scope="row">${r[0]}</th>${C.map(c=>`<td>${r[1](c[1])}</td>`).join("")}</tr>`).join("")}</tbody></table>`};
// ---------- writing it: all or nothing, then a fresh start so nothing in memory can overwrite it
let MVLOCK=0;{const P=Storage.prototype;["setItem","removeItem"].forEach(f=>{const _f=P[f];P[f]=function(...a){if(MVLOCK===1&&this===localStorage)return;return _f.apply(this,a)}})}
function mvPut(o){mvAll.forEach(k=>{if(o[k]==null)localStorage.removeItem(k);else localStorage.setItem(k,o[k])})}
async function mvDo(kind,next){const was=mvNow();let ud=null;try{if(kind!=="undo"){ud=await mvCode(was);localStorage.setItem("tt_undo",ud)}mvPut(next);if(kind==="undo")localStorage.removeItem("tt_undo")}
 catch(e){try{localStorage.removeItem("tt_undo")}catch(x){}try{mvPut(was)}catch(x){}return false}
 try{sessionStorage.setItem("tt_mvd",JSON.stringify({k:kind,s:mvObj(mvJ(next.trt2,{})).dgs||{}}))}catch(e){}try{sessionStorage.setItem("tt_nw","1")}catch(e){}MVLOCK=1;location.reload();return true}
// ---------- the sheet
let MV=null;
function mvHTML(){const M=MV,x=`<button type="button" class="mvx" data-mv="x" aria-label="Close">${ic("x")}</button>`,msg=`<p class="mvm${M.bad?" bad":""}" role="status">${M.msg||""}</p>`;
 if(M.v==="done"){const w={mix:["Progress combined","This device now has the best of both."],use:["Progress moved","This device now matches the code."],undo:["Put back","This device is as it was before."]}[M.k]||["Done",""];
  return `<div class="mvh"><h2>${w[0]}</h2>${x}</div><p>${w[1]}</p>${mvTbl([["Now",mvSum(mvRead())]])}${M.k==="mix"?`<p class="mvs">To match the other device as well, copy a new code from here and paste it there.</p>`:""}<div class="mvr">${M.k!=="undo"?`<button type="button" class="mvb" data-mv="undo">Undo</button>`:""}<button type="button" class="mvb p" data-mv="x">Done</button></div>${msg}`}
 if(M.v==="look"){const a=mvSum(M.a),b=mvSum(M.b),real=a.q>=10||a.d>=2||a.sh>=3||a.tp>0,ahead=a.sh>b.sh||a.q>b.q;/* joining the two is only worth offering if there's something real on this device, and it's never the main button (Mitchell, 2 Jan 2027) */
  return `<div class="mvh"><h2>Check it first</h2>${x}</div>${mvTbl([["This device",a],["The code",b]])}${real&&ahead?`<p class="mvs"><b>Careful:</b> this device is further on than the code in places.</p>`:""}<button type="button" class="mvb p" data-mv="use">Use this code<small>${real?"Replaces what's on this device":"Puts your progress on this device"}</small></button><p class="mvs">Code made ${mvWhen(M.at).replace(/^T/,"t").replace(/^Y/,"y")}. You can undo this afterwards.</p>${real?`<button type="button" class="mvl" data-mv="mix">Keep the best of both instead</button>`:""}<button type="button" class="mvl" data-mv="back">Go back</button>${msg}`}
 return `<div class="mvh"><h2>Move your progress</h2>${x}</div>
 <section><h3>1. On the device you've been using</h3><button type="button" class="mvb p" data-mv="copy"${M.code?"":" disabled"}>${M.code?"Copy code":"Getting it ready"}</button><button type="button" class="mvl" data-mv="file"${M.code?"":" disabled"}>Send it as a file instead</button></section>
 <section><h3>2. On the other device</h3><button type="button" class="mvb p" data-mv="paste">Paste code</button><label class="mvl">Open a file<input type="file" accept=".txt,text/plain" class="mvf"></label>${M.box?`<textarea class="mvta" rows="3" placeholder="Paste the code here" aria-label="Progress code" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea>`:""}</section>${msg}
 <p class="mvs">On an iPhone and a Mac with the same Apple ID, you can copy on one and paste on the other. Study from the same place each time: Safari and a Home Screen icon keep separate progress.</p>${M.ud?`<button type="button" class="mvl" data-mv="undo">Undo the last move</button>`:""}`}
function mvPaint(){const e=document.querySelector(".mvsh .mvc");if(e){e.innerHTML=mvHTML();const f=e.querySelector(MV.box?".mvta":MV.foc||".mvb.p:not(:disabled)");if(f)f.focus({preventScroll:true});MV.foc=null}}
function mvSay(t,bad){MV.msg=t;MV.bad=bad;const m=document.querySelector(".mvm");if(m){m.textContent=t;m.className="mvm"+(bad?" bad":"");m.scrollIntoView&&m.scrollIntoView({block:"nearest"})}}
function mvShut(){const e=document.querySelector(".mvsh");if(e)e.remove();const f=MV&&MV.from;MV=null;if(f&&document.contains(f))f.focus({preventScroll:true})}
async function mvGot(t){try{const r=await mvOpen(t);if(!MV)return;const a=mvNow();Object.assign(MV,{v:"look",a,b:r.d,c:mvMix(a,r.d),at:r.at,msg:"",box:0,foc:"[data-mv=use]"});mvPaint()}catch(e){if(MV)mvSay(MVE[e.message]||MVE.part,1)}}
const mvFileNm=()=>"Training progress "+new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})+".txt";
function mvSave(){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([MV.code],{type:"text/plain"}));a.download=mvFileNm();document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},800);mvSay("Saved to your downloads. Send it to your other device, then tap Open a file there.")}
const MVA={x:mvShut,back(){MV.v="home";MV.msg="";mvPaint()},
 copy(){const t=MV.code,no=()=>{MV.box=1;mvPaint();const b=document.querySelector(".mvta");b.value=t;b.select();mvSay("Copy the code from the box.")};if(!navigator.clipboard||!navigator.clipboard.writeText)return no();navigator.clipboard.writeText(t).then(()=>MV&&mvSay("Copied. Now open this page on your other device and tap Paste code."),()=>MV&&no())},
 file(){let f=null;try{f=new File([MV.code],mvFileNm(),{type:"text/plain"})}catch(e){}if(f&&navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).then(()=>MV&&mvSay("Sent. On your other device, tap Open a file."),e=>{if(MV&&e.name!=="AbortError")mvSave()});else mvSave()},
 paste(){const b=document.querySelector(".mvta");if(b&&b.value.trim())return mvGot(b.value);const no=()=>{MV.box=1;mvPaint();mvSay("Paste the code into the box.")};if(!navigator.clipboard||!navigator.clipboard.readText)return no();navigator.clipboard.readText().then(t=>MV&&mvGot(t),()=>MV&&no())},
 async mix(){mvSay("One moment");if(!await mvDo("mix",mvMix(mvNow(),MV.b)))mvSay("There isn't enough room on this device to save it. Nothing has changed.",1)},
 async use(){mvSay("One moment");if(!await mvDo("use",MV.b))mvSay("There isn't enough room on this device to save it. Nothing has changed.",1)},
 async undo(){let r=null;try{r=await mvOpen(localStorage.getItem("tt_undo"))}catch(e){}if(!r)return mvSay("There's nothing to undo.",1);mvSay("One moment");if(!await mvDo("undo",r.d))mvSay("That didn't work. Nothing has changed.",1)}};
function mvStart(o){if(document.querySelector(".mvsh"))return;MV=Object.assign({v:"home",msg:"",from:document.activeElement},o);try{MV.ud=!!localStorage.getItem("tt_undo")}catch(e){}
 const el=document.createElement("div");el.className="mvsh"+(/tjon|gypg/.test(document.documentElement.className)?" gm2":"");el.innerHTML=`<div class="mvc" role="dialog" aria-modal="true" aria-label="Move your progress"></div>`;
 el.addEventListener("click",e=>{if(e.target===el)return mvShut();const b=e.target.closest("[data-mv]");if(b&&!b.disabled)MVA[b.dataset.mv]()});
 el.addEventListener("change",e=>{const f=e.target.matches(".mvf")&&e.target.files[0];if(f)f.text().then(mvGot,()=>mvSay("That file wouldn't open. Try again.",1))});
 el.addEventListener("input",e=>{if(e.target.matches(".mvta")&&/TMC1[ZT]:[A-Za-z0-9+/=\s]+:/.test(e.target.value)&&e.target.value.replace(/\s/g,"")!==MV.code)mvGot(e.target.value)});
 el.addEventListener("keydown",e=>{e.stopPropagation();if(e.key==="Escape")mvShut();if(e.key==="Tab"){const f=[...el.querySelectorAll("button:not(:disabled),input,textarea")],a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
 document.body.appendChild(el);mvPaint();if(MV.v==="home"){const M=MV;/* made ready first: Safari only lets a tap copy or share if the code is there already */mvCode(mvNow()).then(c=>{if(MV!==M)return;M.code=c;if(M.v==="home")mvPaint()})}}
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("[data-mvopen]")){e.preventDefault();mvStart()}});
// after the reload: today's steps carry over, and say what happened
{let d=null;try{d=JSON.parse(sessionStorage.getItem("tt_mvd")||"null");sessionStorage.removeItem("tt_mvd")}catch(e){}
 if(d){try{const t=today();st.dg={d:t,s0:dgSum()-(mvObj(d.s)[t]||0)};save();dgSteps()}catch(e){}setTimeout(()=>mvStart({v:"done",k:d.k}),600)}}
window.__mv={lock:v=>MVLOCK=v,today,TOPA,Q,FD,mvStart,dgSteps,mvMix,mvCode,mvOpen,all:mvAll};/* test hook */
