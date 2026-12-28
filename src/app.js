// Courses: PATH units carry c ("neb" NEBOSH, "adr" ADR driver); units without c are the TM CPC.
const CRSN={tm:"Transport Manager CPC",neb:"NEBOSH General Certificate",adr:"ADR dangerous goods driver",dgsa:"DGSA safety adviser",p2:"PRINCE2 Foundation"},CRSS={tm:"",neb:"NEBOSH",adr:"ADR",dgsa:"DGSA",p2:"PRINCE2"};
const CK=mi=>(PATH[mi]&&PATH[mi].c)||"tm";
const CUS=c=>PATH.map((p,i)=>i).filter(i=>CK(i)===c);
const CKEYS=c=>CUS(c).flatMap(i=>PATH[i].k);
const NEBU=CUS("neb"),NEB0=NEBU.length?NEBU[0]:PATH.length,ADRU=CUS("adr"),DGU=CUS("dgsa"),P2U=CUS("p2");
const NEB=new Set(CKEYS("neb")),ADR=new Set(CKEYS("adr")),DGS=new Set(CKEYS("dgsa")),P2S=new Set(CKEYS("p2")),XTM=new Set(PATH.filter(p=>p.c).flatMap(p=>p.k));
const isNebU=mi=>CK(mi)==="neb",isAdrU=mi=>CK(mi)==="adr";
const ULAB=mi=>{const c=CK(mi);return c==="tm"?"Unit "+(mi+1):CRSS[c]+" unit "+(mi-CUS(c)[0]+1)};
const TMQ=()=>Q.filter(q=>!XTM.has(q.t));
const EXQ=()=>Q.filter(q=>!XT.has(q.t)&&!XTM.has(q.t));
// ---------- helpers ----------
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const fmt=m=>{const h=Math.floor(m/60),r=m%60;return h?(h+"h"+(r?String(r).padStart(2,"0"):"")):r+"m"};
const srcLink=k=>SRC[k]?`<a href="${SRC[k][1]}" target="_blank" rel="noopener">${esc(SRC[k][0])}</a>`:"";
const NAME={D:"Drive",B:"Break",O:"Other work",R:"Rest"};
const SCK=[["breaks"],["breaks"],["breaks"],["hours","breaks"],["wt"],["wt"],["breaks"],["hours"],["gb","wt"],["breaks"],["breaks"],["wt"],["weekly"]];
SC.forEach((s,i)=>s.k=SCK[i]||[]);
const TOP=PATH.filter(p=>!p.c).flatMap(p=>p.k),TOPA=PATH.flatMap(p=>p.k);
const MODI=k=>PATH.findIndex(p=>p.k.includes(k));
const MODOF=k=>(PATH[MODI(k)]||{}).m||"";
const MC=k=>"m"+(MODI(k)+1);
const DAY=86400000;
const today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/DAY);
const dayDate=d=>new Date(d*DAY+new Date().getTimezoneOffset()*60000);
const dstr=d=>dayDate(d).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});
const INT=[0,1,3,7,16,35,70];
const pct=(a,b)=>b?Math.round(a/b*100):0;
const P={home:"M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z",map:"M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14",target:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2z",clock:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",wrench:"M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.6-.6-2.4z",chart:"M4 20V11M10 20V5M16 20v-6M21 20H3",flame:"M12 22c4 0 7-2.7 7-6.6 0-3.1-2-5.4-3.6-7-.3 1.8-1.2 3-2.4 3.6.4-3.4-1.2-6.6-4-9 0 3.3-1.6 5.3-3.2 7.1C4.6 11.4 5 13 5 15.4 5 19.3 8 22 12 22z",bolt:"M13 2 4 14h7l-1 8 9-12h-7z",check:"M5 12.5 10 17 19 7",x:"M6 6l12 12M18 6 6 18",book:"M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7",cards:"M8 3h12v14H8zM4 7v14h12",doc:"M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5",trend:"M3 17l6-6 4 4 7-8M14 7h6v6",trophy:"M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4",truck:"M3 6h11v10H3zM14 9h4l3 3v4h-7M6.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM17.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z",star:"M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z",alert:"M12 3 2 20h20zM12 10v4M12 17.5v.5",play:"M7 4v16l13-8z",arrow:"M5 12h14M13 6l6 6-6 6",left:"M19 12H5M11 6l-6 6 6 6",info:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 7.5v.5"};
const ic=(n,cls="i")=>`<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const ring=(p,size,w,col,inner="")=>{const r=(size-w)/2,c=2*Math.PI*r;return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle class="t" cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke-width="${w}"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-Math.min(1,Math.max(0,p)))}" transform="rotate(-90 ${size/2} ${size/2})"/>${inner}</svg>`};

// ---------- state ----------
const KEY="trt2";
let st={v:2,q:{},hist:{},ex:[],cs:{},p2:{},learn:{},set:{np:10,goal:50,su:0},fp:null,fpu:0};
try{
 const v=JSON.parse(localStorage.getItem(KEY)||"null");
 if(v&&v.v===2)st=Object.assign(st,v);
 else{const o=JSON.parse(localStorage.getItem("trt1")||"null");if(o&&o.h){const d=today();for(const id in o.h){const r=o.h[id];st.q[id]=[r[2]>=2?2:1,d,r[0],r[1],Date.now(),d-1]}if(o.fp){st.fp=o.fp;st.fpu=1}}}
}catch(e){}
st.set=Object.assign({np:10,goal:50,su:0},st.set);
let drafts={};try{drafts=JSON.parse(localStorage.getItem("trt2d")||"{}")||{}}catch(e){}
let pushT=null;
function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}clearTimeout(pushT);pushT=setTimeout(push,2500)}
const box=id=>(st.q[id]||[0])[0];
const isM=id=>box(id)>=3;
const strength=id=>{const e=st.q[id];if(!e)return 0;const d=today(),s=Math.min(e[0],4)/4;return e[1]<=d?s*(d-e[1]>28?.8:.9):s};
const readyOf=qs=>qs.length?Math.round(qs.reduce((s,q)=>s+strength(q.id),0)/qs.length*100):0;
const dueIn=qs=>{const d=today();return qs.filter(q=>{const e=st.q[q.id];return e&&e[1]<=d})};
const ready=k=>readyOf(Q.filter(q=>q.t===k));
const dueList=()=>{const d=today();return Q.filter(q=>{const e=st.q[q.id];return e&&e[1]<=d}).sort((a,b)=>st.q[a.id][1]-st.q[b.id][1])};
const newToday=()=>{const d=today();return Object.values(st.q).filter(e=>e[5]===d).length};
const H=d=>st.hist[d]||[0,0,0];
const xpDay=d=>H(d)[2]||0;
const xpTotal=()=>Object.values(st.hist).reduce((s,h)=>s+(h[2]||0),0);
const active=d=>H(d)[0]>0||xpDay(d)>0;
function streak(){let d=today(),n=0;if(!active(d))d--;while(active(d)){n++;d--}return n}
function bestStreak(){const ds=Object.keys(st.hist).map(Number).filter(active).sort((a,b)=>a-b);let b=0,c=0,p=null;ds.forEach(d=>{c=p!==null&&d===p+1?c+1:1;b=Math.max(b,c);p=d});return b}
const level=()=>{const x=xpTotal();return {n:Math.floor(x/250)+1,in:x%250}};
function addXP(n){const d=today(),h=H(d).slice();h[2]=(h[2]||0)+n;st.hist[d]=h}
function pickNew(n){if(n<=0)return [];const rd=k=>st.learn[k]&&st.learn[k].r?0:1;return Q.filter(q=>!st.q[q.id]&&(!XTM.has(q.t)||rd(q.t)===0)).sort((a,b)=>rd(a.t)-rd(b.t)||TOPA.indexOf(a.t)-TOPA.indexOf(b.t)||(+a.id.slice(1))-(+b.id.slice(1))).slice(0,n)}
const XP={knew:10,guess:6,wrong:2};
function record(id,out){
 const d=today();let e=st.q[id];if(!e)e=[0,d,0,0,0,d];
 if(out==="knew"){if(e[0]===0||e[1]<=d){e[0]=Math.min(e[0]+1,6);e[1]=d+INT[e[0]]}e[2]++} // right before it is due again: counted, but the memory step only moves on a spaced review
 else if(out==="guess"){e[0]=1;e[1]=d+1;e[2]++}
 else{e[0]=1;e[1]=d+1;e[3]++}
 e[4]=Date.now();st.q[id]=e;
 const h=H(d).slice();h[0]++;if(out!=="wrong")h[1]++;h[2]=(h[2]||0)+XP[out];st.hist[d]=h;
 save();refresh();return XP[out];
}
const nextTopic=()=>TOP.find(k=>tInfo(k).base<100);

// ---------- top bar ----------
const TABS=[["learn","Units","map"],["today","Daily","flame"],["practise","Practise","target"],["scenarios","Scenarios","clock"],["tools","Tools","wrench"],["progress","Progress","chart"]];
function tabs(){const due=dueList().length,v0=view(),v=v0==="lesson"||(v0==="practise"&&/^#practise\/cards/.test(location.hash)&&/^u\d$/.test(cardsTopic))?"learn":v0;const h=TABS.map(([k,l,i])=>`<a href="#${k}" aria-current="${v===k?"page":"false"}">${ic(i)}<span>${l}</span>${k==="today"&&due?`<span class="n">${due}</span>`:""}</a>`).join("");$("#tabs1").innerHTML=h;$("#tabs2").innerHTML=h}
function refresh(){
 const s=streak(),x=xpDay(today()),g=st.set.goal;
 $("#p-streak").className="pill flame"+(active(today())?"":" off");
 $("#p-streak").innerHTML=`${ic("flame")}${s}<span class="sub">day${s===1?"":"s"}</span>`;
 $("#p-xp").innerHTML=`${ic("bolt")}${x}<span class="sub">/ ${g} XP</span>`;
 tabs();
}
$("#logo").innerHTML=ic("book");$("#gback").innerHTML=ic("truck")+"<span>Play the game</span>";

// ---------- sync between devices ----------
let dbRef=null,synced=false,syncing=false,again=false,syncMsg="Saved on this device";
function setSync(t){syncMsg=t;const el=$("#syncmsg");if(el)el.textContent=t}
function merge(r){
 if(!r||typeof r!=="object")return;
 for(const id in (r.q||{})){const a=st.q[id],b=r.q[id];if(Array.isArray(b)&&(!a||b[4]>a[4]))st.q[id]=b.slice()}
 for(const d in (r.hist||{})){const a=st.hist[d]||[0,0,0],b=r.hist[d];if(Array.isArray(b))st.hist[d]=[0,1,2].map(i=>Math.max(a[i]||0,b[i]||0))}
 const seen=new Set(st.ex.map(x=>x.t));(r.ex||[]).forEach(x=>{if(x&&!seen.has(x.t))st.ex.push(x)});st.ex.sort((a,b)=>a.t-b.t);st.ex=st.ex.slice(-40);
 for(const i in (r.cs||{}))st.cs[i]=Math.max(st.cs[i]||0,+r.cs[i]||0);
 st.ut=st.ut||{};for(const i in (r.ut||{}))st.ut[i]=Math.max(st.ut[i]||0,+r.ut[i]||0);
 st.p2d=st.p2d||{};for(const i in (r.p2d||{})){const a=st.p2d[i],b=r.p2d[i];if(b&&(!a||b.n>a.n))st.p2d[i]=Object.assign({},b,{b:Math.max(b.b||0,a?a.b||0:0)});else if(a&&b)a.b=Math.max(a.b||0,b.b||0)}st.p2=st.p2||{};for(const i in (r.p2||{}))st.p2[i]=Math.max(st.p2[i]||0,+r.p2[i]||0);
 for(const k in (r.learn||{})){const a=st.learn[k]||{},b=r.learn[k]||{};st.learn[k]={r:Math.max(a.r||0,b.r||0),b:Math.max(a.b||0,b.b||0),d:Math.max(a.d||0,b.d||0)}}
 if(r.set&&(r.set.su||0)>(st.set.su||0))st.set=Object.assign({np:10,goal:50},r.set);
 if(r.fp&&(r.fpu||0)>(st.fpu||0)){st.fp=r.fp;st.fpu=r.fpu}
 if(r.tv&&typeof r.tv==="object"){
  // tool data: the newer copy wins, except plan ticks and own tasks, which merge item by item (newest change wins)
  const mine=st.tv||{},theirs=r.tv,out=Object.assign({},(r.tvu||0)>(st.tvu||0)?theirs:mine),P={},U={},D={},X={};
  [mine,theirs].forEach(o=>{for(const k in (o.plan||{}))P[k]=Math.max(P[k]||0,+o.plan[k]||1);for(const k in (o.planu||{}))U[k]=Math.max(U[k]||0,+o.planu[k]||0);for(const k in (o.planxd||{}))D[k]=Math.max(D[k]||0,+o.planxd[k]||0)});
  [mine,theirs].forEach(o=>(Array.isArray(o.planx)?o.planx:[]).forEach(x=>{if(x&&x.id&&!D[x.id]&&!X[x.id])X[x.id]=x}));
  out.plan={};for(const k in P)if(P[k]>(U[k]||0))out.plan[k]=P[k];out.planu=U;out.planx=Object.values(X);out.planxd=D;
  if(JSON.stringify(out)!==JSON.stringify(mine)){st.tv=out;st.tvu=Math.max(r.tvu||0,st.tvu||0)}
 }
}
async function initSync(){
 try{
  if(typeof claude==="undefined"||!claude.use)return;
  const [db,user]=await Promise.all([claude.use("db"),claude.use("user")]);
  if(!db||!user)return;
  const id=await user.id();if(!id)return;
  dbRef=db.doc("data/users/"+id+"/trainer");
  setSync("Syncing…");
  const snap=await Promise.race([dbRef.get(),new Promise((_,j)=>setTimeout(()=>j(new Error("timeout")),10000))]);
  if(snap.exists)merge(snap.data());
  synced=true;try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}
  refresh();if(!SES||!SES.live)rerender();push();
 }catch(e){setSync("Saved on this device")}
}
async function push(){
 if(!dbRef||!synced)return;
 if(syncing){again=true;return}
 syncing=true;
 try{const snap=await dbRef.get();if(snap.exists&&!snap.metadata?.fromCache)merge(snap.data());await dbRef.set(JSON.parse(JSON.stringify(st)));setSync("Synced across your devices")}
 catch(e){setSync("Sync paused, saved on this device")}
 syncing=false;if(again){again=false;push()}
}

// ---------- focus session ----------
let SES=null;
function session(deck,opt){
 if(SES)clearInterval(SES.tick);
 const R={deck:deck.slice(),i:0,right:0,ans:[],phase:"q",opt,seen:{},tick:null,live:true,combo:0,best:0,xp:0,t0:Date.now(),newIds:opt.newIds||new Set(),xsure:false};
 if(opt.mins){R.tEnd=Date.now()+opt.mins*60000;R.tick=setInterval(()=>timer(R),1000)}
 SES=R;document.body.classList.add("focus");
 VIEWS.forEach(x=>$("#v-"+x).hidden=true);document.body.classList.remove("gm");
 $("#v-session").hidden=false;scrollTo(0,0);renderR(R);return R;
}
function endSession(go){
 document.querySelectorAll(".confetti").forEach(c=>c.remove());
 if(!SES)return;clearInterval(SES.tick);SES.live=false;SES=null;hideSheet();
 document.body.classList.remove("focus");$("#v-session").hidden=true;$("#v-session").innerHTML="";
 if(go&&location.hash!=="#"+go)location.hash=go;else route();
}
function timer(R){
 const left=Math.max(0,R.tEnd-Date.now()),el=document.querySelector("#v-session .timer");
 if(el){el.textContent=String(Math.floor(left/3600000))+":"+String(Math.floor(left/60000)%60).padStart(2,"0")+":"+String(Math.floor(left/1000)%60).padStart(2,"0");el.classList.toggle("low",left<600000)}
 if(!left&&R.i<R.deck.length&&R.live){R.i=R.deck.length;hideSheet();renderR(R)}
}
function topbar(R,p){
 const exam=R.opt.mode==="exam";
 return `<div class="stop"><button type="button" class="xbtn" id="xq" aria-label="Quit session">${ic("x")}</button><div class="sbar" role="progressbar" aria-valuenow="${Math.round(p*100)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p*100}%"></i></div>${exam?`<span class="timer"></span>`:R.combo>=3?`<span class="combo">${ic("flame")}${R.combo} in a row</span>`:`<span class="small">${Math.min(R.i+1,R.deck.length)}/${R.deck.length}</span>`}${thmBtn()}</div>`;
}
function renderR(R){
 if(R.i>=R.deck.length)return finishR(R);
 const q=R.deck[R.i],exam=R.opt.mode==="exam";R.phase="q";R.order=shuffle(q.o.map((_,i)=>i));R.xsure=false;
 const tags=`<span class="tag utag ${MC(q.t)}">${esc(T[q.t])}</span>`+(R.newIds.has(q.id)&&!R.seen[q.id]?'<span class="tag new">New question</span>':(R.opt.mode==="today"&&!R.seen[q.id]?'<span class="tag">Review</span>':""))+(R.seen[q.id]?'<span class="tag bad">Try again</span>':"")+(q.h?'<span class="tag app">Work it out</span>':"");
 $("#v-session").innerHTML=`<div class="wrap">${topbar(R,R.i/R.deck.length)}<div class="sbody"><div class="qmeta">${tags}</div><div class="qtext">${esc(q.q)}</div><div class="opts">${R.order.map((i,n)=>`<button type="button" class="opt" data-i="${i}"><span class="k">${n+1}</span><span>${esc(q.o[i])}</span></button>`).join("")}</div><p class="kbd">${exam?"No feedback until the end. Keys 1 to 4 answer.":"Tip: keys 1 to 4 answer. Enter continues, G marks a lucky guess."}</p></div></div>`;
 if(exam)timer(R);
}
function answerR(R,pick){
 if(R.phase!=="q")return;R.phase="a";
 const q=R.deck[R.i],ok=pick===0;R.pend={q,pick,ok};
 if(R.opt.mode==="exam"){confR(R,ok?"knew":"wrong");return}
 document.querySelectorAll("#v-session .opt").forEach(b=>{b.disabled=true;const i=+b.dataset.i;if(i===0)b.classList.add("right");else if(!ok&&i===pick)b.classList.add("wrong");else b.classList.add("dim")});
 /* reasons too short to help ("No.", "Not the rule.") are left out: the explanation and the lesson paragraph do the job */
 const wOK=j=>{const w=q.w&&q.w[j-1];return !!w&&(w.length>=18||/\d|^That|^It/.test(w))},others=q.w?[1,2,3].filter(j=>j!==pick&&wOK(j)):[];
 const praise=["Nice one!","Spot on!","Correct!","Great work!","You know this!"],pr=praise[Math.floor(Math.random()*praise.length)];
 showSheet(ok?"ok":"no",`<div class="verdict"><span class="vi">${ic(ok?"check":"x")}</span>${ok?pr:"Not quite"}</div>
 ${ok?"":`<p><strong>Correct answer:</strong> ${esc(q.o[0])}</p>${wOK(pick)?`<p><strong>Why “${esc(q.o[pick])}” is wrong:</strong> ${esc(q.w[pick-1])}</p>`:""}`}
 <p>${esc(q.e)}</p>${typeof lRefHTML==="function"?lRefHTML(q,ok):""}
 ${others.length?`<details class="more why"><summary>${ic("info")}Why the other answers are wrong</summary><ul>${others.map(j=>`<li><strong>${esc(q.o[j])}:</strong> ${esc(q.w[j-1])}</li>`).join("")}</ul></details>`:""}
 <p class="src">Source: ${srcLink(q.s)}</p>
 ${ok?`<p class="ask">Did you know it, or was it a guess?</p><div class="acts"><button class="btn line" type="button" data-c="guess">Lucky guess</button><button class="btn ok" type="button" data-c="knew">I knew it</button></div>`:`<div class="acts"><button class="btn bad" type="button" data-c="wrong">Got it, continue</button></div>`}`);
 $("#sheet [data-c]:last-child").focus({preventScroll:true});
}
function showSheet(kind,html){const s=$("#sheet");s.className="sheet "+kind;s.innerHTML=`<div class="wrap">${html}</div>`;requestAnimationFrame(()=>{s.classList.add("show");document.querySelector("#v-session .sbody").style.paddingBottom=(s.offsetHeight+24)+"px"})}
function hideSheet(){const s=$("#sheet");s.className="sheet";s.innerHTML=""}
function confR(R,c){
 if(!R.pend)return;const {q,pick,ok}=R.pend;R.pend=null;hideSheet();
 const again=R.seen[q.id];R.seen[q.id]=(R.seen[q.id]||0)+1;
 R.xp+=record(q.id,again&&c==="knew"?"guess":c);
 if(!again){R.ans.push({q,pick,ok});if(ok)R.right++}
 R.combo=ok?R.combo+1:0;R.best=Math.max(R.best,R.combo);
 if(!ok&&R.opt.mode==="today"&&!again)R.deck.push(q);
 R.i++;renderR(R);scrollTo(0,0);
}
function confetti(){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const c=document.createElement("div");c.className="confetti";const cols=["var(--blue)","var(--green)","var(--gold)","var(--flame)","var(--purple)"];for(let i=0;i<60;i++){const s=document.createElement("i");s.style.left=Math.random()*100+"%";s.style.background=cols[i%5];s.style.animationDelay=Math.random()*.5+"s";s.style.animationDuration=1.2+Math.random()*1.2+"s";c.appendChild(s)}document.body.appendChild(c);setTimeout(()=>c.remove(),3200)}
function finishR(R){
 clearInterval(R.tick);R.live=false;
 const n=R.ans.length,total=R.opt.mode==="today"?n:R.deck.length,p=pct(R.right,total),miss=R.ans.filter(a=>!a.ok),exam=R.opt.mode==="exam";
 if(exam||R.opt.mode==="quiz"){st.ex.push({t:Date.now(),s:R.right,n:total,m:R.opt.label});st.ex=st.ex.slice(-40)}
 let bonus=0;if(R.opt.done)bonus=R.opt.done(R)||0;
 if(bonus){addXP(bonus);R.xp+=bonus}
 save();refresh();
 const pass=R.opt.pass?R.right>=R.opt.pass:null,mins=Math.max(1,Math.round((Date.now()-R.t0)/60000)),g=st.set.goal,xd=xpDay(today());
 const title=exam?(pass?"You passed the mock exam":"Mock exam finished"):R.opt.title||(p>=80?"Session complete":"Session done");
 const sub=exam?`${R.opt.passTxt||"Pass mark is 28 out of 40."} ${total-n?`${total-n} unanswered when time ran out.`:""}`:R.opt.mode==="today"?"Questions you knew move further out. Misses come back tomorrow.":R.opt.sub||"";
 $("#v-session").innerHTML=`<div class="wrap"><div class="end"><div class="burst${pass===false?" green":""}">${pass===false?ic("trend"):ic("star")}</div><h1 class="h2" style="font-size:28px">${esc(title)}</h1><p class="muted mt8">${esc(sub)}</p>
 <div class="tiles"><div class="tile gold"><b>+${R.xp}</b><span>XP earned</span></div><div class="tile green"><b>${p}%</b><span>${R.right} of ${total} right</span></div><div class="tile blue"><b>${mins}m</b><span>time</span></div></div>${R.opt.after?R.opt.after(R):""}
 <p class="small mt">${xd>=g?`Daily goal reached: ${xd} of ${g} XP.`:`${g-xd} XP to go for today's goal.`} ${streak()?`Streak: ${streak()} day${streak()===1?"":"s"}.`:""}${R.best>=5?` Best run: ${R.best} in a row.`:""}</p>
 <div class="row mt" style="justify-content:center"><button class="btn" type="button" id="endgo">Continue</button>${R.opt.again?`<button class="btn line" type="button" id="endagain">${esc(R.opt.again[0])}</button>`:""}</div>
 ${miss.length?`<details class="more" style="text-align:left;margin-top:26px"><summary>${ic("info")}Review ${miss.length} miss${miss.length===1?"":"es"}</summary><ul class="rev">${miss.map(a=>`<li><b>${esc(a.q.q)}</b><div class="ya">Your answer: ${esc(a.q.o[a.pick])}</div><div class="ca">Correct: ${esc(a.q.o[0])}</div><p style="margin:6px 0 0">${esc(a.q.e)}</p><p class="small mt8">Source: ${srcLink(a.q.s)}</p></li>`).join("")}</ul></details>`:""}</div></div>`;
 $("#endgo").addEventListener("click",()=>endSession(R.opt.back||"today"));
 const ag=$("#endagain");if(ag)ag.addEventListener("click",()=>R.opt.again[1]());
 if(p>=70||pass)confetti();
 $("#endgo").focus();
}
document.addEventListener("click",e=>{
 const R=SES;if(!R||!R.live)return;
 if(e.target.closest("#xq")){const b=$("#xq");if(R.xsure||R.ans.length===0)return endSession(R.opt.back||"today");R.xsure=true;b.classList.add("sure");b.textContent="Quit? Tap again";setTimeout(()=>{if(SES===R&&R.xsure){R.xsure=false;const x=$("#xq");if(x){x.classList.remove("sure");x.innerHTML=ic("x")}}},3000);return}
 const o=e.target.closest("#v-session .opt");if(o&&!o.disabled)return answerR(R,+o.dataset.i);
 const c=e.target.closest("#sheet [data-c]");if(c)return confR(R,c.dataset.c);
});

// ---------- home ----------
function startToday(){
 const due=dueList(),nw=pickNew(Math.max(0,st.set.np-newToday()));
 if(!due.length&&!nw.length)return;
 session(shuffle(due.concat(nw)),{mode:"today",label:"Today",newIds:new Set(nw.map(q=>q.id)),back:"today"});
}
function renderToday(){
 const due=dueList(),nl=Math.max(0,st.set.np-newToday()),nw=pickNew(nl),tot=due.length+nw.length;
 const x=xpDay(today()),g=st.set.goal,s=streak(),nk=nextTopic(),hr=new Date().getHours();
 const hi=hr<12?"Good morning":hr<18?"Good afternoon":"Good evening";
 const d0=today(),dow=(dayDate(d0).getDay()+6)%7,wk=[...Array(7)].map((_,i)=>d0-dow+i);
 const byT={};due.forEach(q=>byT[q.t]=(byT[q.t]||0)+1);
 const tomorrow=Q.filter(q=>{const e=st.q[q.id];return e&&e[1]===d0+1}).length;
 const weak=TOP.filter(k=>Q.some(q=>q.t===k&&st.q[q.id])).sort((a,b)=>ready(a)-ready(b))[0];
 $("#v-today").innerHTML=`<div class="cols"><div class="stack">
 <div class="card hello"><div class="goalring">${ring(x/g,108,12,"var(--gold)")}<div class="c"><div><b>${x}</b><span>of ${g} XP</span></div></div></div>
 <div><p class="eyebrow">${hi}</p><h1 class="h2" style="font-size:24px;margin-top:2px">${x>=g?"Daily goal reached. Great work.":s?`Keep your ${s}-day streak going`:"Start a streak today"}</h1>
 </div><div class="week" aria-label="This week">${wk.map((d,i)=>`<div class="wd${active(d)?" on":""}${d===d0?" today":""}" title="${esc(dstr(d))}"><i>${active(d)?ic("flame").replace('class="i"','class="i" style="fill:#fff"'):""}</i>${"MTWTFSS"[i]}</div>`).join("")}</div></div>
 <div class="card cta${tot?"":" done"}"><p class="eyebrow">${tot?"Today's session":"All caught up"}</p><h2 class="h2" style="color:#fff;font-size:24px;margin-top:2px">${tot?"Your daily review is ready":"Nothing due right now"}</h2>
 ${tot?`<div class="nums"><div><b>${due.length}</b><span>reviews due</span></div><div><b>${nw.length}</b><span>new questions</span></div><div><b>~${Math.max(1,Math.round(tot*.6))}</b><span>minutes</span></div></div><button class="btn wide" type="button" id="tgo">${ic("play")}Start session</button>`:`<p class="small mt8">${tomorrow} question${tomorrow===1?"":"s"} due tomorrow. Keep going with a lesson or a quick test.</p><div class="row mt"><a class="btn" href="#learn${nk?"/"+nk:""}">${ic("book")}Next lesson</a><a class="btn" href="#practise" style="background:rgb(255 255 255 / .2);color:#fff">${ic("target")}Quick test</a></div>`}</div>
 ${Object.keys(byT).length?`<div class="card"><h3 class="h3">What's due today</h3><div class="chiprow mt8">${Object.entries(byT).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`<span class="chipx">${esc(T[k])} <b>${n}</b></span>`).join("")}</div></div>`:""}
 </div><div class="stack">
 ${nk?`<a class="card nextup ${MC(nk)}" href="${tHref(nk)}"><span class="nodeico">${ic("book")}</span><span><span class="eyebrow">Continue your path · ${esc(MODOF(nk))}</span><br><b style="font-size:18px">${esc(T[nk])}</b><br><span class="small">${esc(tNext(nk))}</span></span></a>`:`<div class="card"><h3 class="h3">Path complete</h3><p class="small mt8">Every topic is done. Keep your daily reviews going and sit mock exams.</p></div>`}${typeof examCard==="function"?examCard():""}${typeof planCard==="function"?planCard():""}
 <div class="card"><div class="row" style="justify-content:space-between"><h3 class="h3">Exam readiness</h3><span class="tag ${readyOf(EXQ())>=80?"good":""}">${readyOf(EXQ())}%</span></div><div class="bar mt8"><i style="width:${readyOf(EXQ())}%;background:var(--blue)"></i></div><p class="small mt8">Rises as you recall questions at longer gaps. Aim for 80% before booking the exam.</p>${weak?`<button class="btn line wide mt" type="button" id="tweak">${ic("target")}Practise your weakest: ${esc(T[weak])}</button>`:""}</div>
 <div class="card"><h3 class="h3">Daily settings</h3><label class="small" for="goal" style="display:block;margin-top:10px">Daily XP goal</label><select id="goal" style="width:100%;margin-top:6px">${[[30,"30 XP · casual"],[50,"50 XP · regular"],[100,"100 XP · serious"],[150,"150 XP · intense"]].map(([v,l])=>`<option value="${v}"${g===v?" selected":""}>${l}</option>`).join("")}</select><label class="small" for="np" style="display:block;margin-top:12px">New questions a day</label><select id="np" style="width:100%;margin-top:6px">${[[5,"5 · light"],[10,"10 · steady"],[20,"20 · intensive"],[40,"40 · cramming"]].map(([v,l])=>`<option value="${v}"${st.set.np===v?" selected":""}>${l}</option>`).join("")}</select>
 <details class="more"><summary>${ic("info")}How XP and reviews work</summary><p class="small mt8">Each question returns at growing gaps: 1 day, 3, 7, 16, 35, then 70. If you knew it, the gap grows. A guess or a miss brings it back tomorrow. You earn 10 XP for answers you knew, 6 for guesses and 2 for misses, plus bonuses for passing topic checks and reading lessons.</p></details></div>
 </div></div>`;
 const tg=$("#tgo");if(tg)tg.addEventListener("click",startToday);
 const tw=$("#tweak");if(tw)tw.addEventListener("click",()=>topicQuiz(weak,"today"));
 $("#goal").addEventListener("change",e=>{st.set.goal=+e.target.value;st.set.su=Date.now();save();refresh();renderToday()});
 $("#np").addEventListener("change",e=>{st.set.np=+e.target.value;st.set.su=Date.now();save();renderToday()});
}

// ---------- learn ----------
function lstate(k){const i=tInfo(k);return i.fade?"Recap due":i.base===100?"Complete":i.n?`${i.n} of ${i.s.length} steps`:"Not started"}

// ---------- hub pages: boxes that open one section at a time ----------
const UC=["var(--u1)","var(--u2)","var(--u3)","var(--u4)","var(--u5)","var(--u6)","var(--u1)","var(--u2)","var(--u3)","var(--u4)","var(--u5)","var(--u1)","var(--u2)","var(--u3)","var(--u4)","var(--u5)","var(--u6)","var(--u1)","var(--u2)","var(--u3)","var(--u4)","var(--u5)","var(--u6)","var(--u1)","var(--u2)","var(--u3)","var(--u4)","var(--u5)","var(--u6)"];
const UICO=["users","shield","truck","chart","star","target","shield","users","chart","alert","bolt","book","flame","alert","doc","truck","shield","users","flame","box","doc","truck","target","star","users","chart","alert","doc","target"];
function UHUB(p,mi){const done=p.k.filter(t=>tInfo(t).base===100).length,np=PRALL().filter(x=>x.u===mi+1).length,pp=uProg(mi);return {h:"learn/u"+(mi+1),c:UC[mi],i:UICO[mi]||"book",t:p.m,d:`${ULAB(mi)} · ${p.k.length} topics${np?` · ${np} practical${np===1?"":"s"}`:""}`,p:pp,m:`${pp}% complete · ${done} of ${p.k.length} topics`}}
const USAME=(a,b)=>!!(PATH[a]&&PATH[b])&&CK(a)===CK(b);
const HUB=items=>`<div class="hub">${items.map(x=>`<a class="hcard" href="#${x.h}" style="--tc:${x.c||"var(--blue)"}"><span class="hi">${ic(x.i)}</span><span class="ht"><b>${esc(x.t)}</b>${x.d?`<span class="hd">${esc(x.d)}</span>`:""}${x.p!=null?`<span class="hbar" aria-hidden="true"><i style="width:${Math.max(0,Math.min(100,x.p))}%"></i></span>`:""}${x.m?`<span class="hm">${esc(x.m)}</span>`:""}</span></a>`).join("")}</div>`;
const BACK=(h,t)=>`<a class="back" href="#${h}">${ic("left")}${esc(t)}</a>`;
const PHEAD=(t,d)=>`<div><h1 class="h2" style="font-size:26px">${esc(t)}</h1>${d?`<p class="muted mt8">${d}</p>`:""}</div>`;
function renderLearn(k){
 if(k&&T[k])return learnTopic(k);
 const V=$("#v-learn"),um=/^u(\d+)$/.exec(k||"");
 if(um&&PATH[um[1]-1])return learnUnit(+um[1]-1);
 const vm=/^v(\d+)$/.exec(k||"");if(vm&&PATH[vm[1]-1])return learnVids(+vm[1]-1);
 const sm=/^s(\d+)$/.exec(k||"");if(sm&&PATH[sm[1]-1])return learnSheet(+sm[1]-1);
 if(k==="about"){V.innerHTML=`${BACK("learn/tm","Transport Manager CPC")}<div class="stack mt8">
 <div class="card"><h2 class="h2">How the path works</h2><div class="legend mt8"><span><i style="background:var(--blue)"></i>Done or current</span><span><i style="background:var(--soft);border:1px solid var(--line)"></i>Still to do</span></div><p class="small mt8">Each topic has three steps: read the lesson, pass a check with 80%, then apply it. The ring round each circle is your readiness for that topic. You can open any topic at any time.</p></div>
 <div class="card"><h2 class="h2">About the exam</h2><div class="stack mt8" style="gap:10px"><div class="tile"><b style="font-size:16px">Paper 1 · knowledge test</b><span>Multiple choice, closed book, 2 hours. 40 marks, pass mark 28 (70%).</span></div><div class="tile"><b style="font-size:16px">Paper 2 · case study</b><span>Open book, 2 hours 15 minutes. 3 questions of 20 marks, pass mark 30. Based on case studies published in advance.</span></div><div class="tile"><b style="font-size:16px">Passing</b><span>Pass both papers. Fail one and you resit only that one.</span></div><div class="tile"><b style="font-size:16px">Check your exam body</b><span>This is the CILT(UK) format. Other awarding bodies may use a different number of questions, so check with yours.</span></div></div><p class="small mt8">Source: ${srcLink("cpc")}</p></div></div>`;return}
 if(k==="terms"){V.innerHTML=`${BACK("learn/tm","Transport Manager CPC")}<div class="card mt8"><h2 class="h2">Key terms</h2><input type="search" id="gq" placeholder="Search terms" style="width:100%;margin-top:10px" aria-label="Search key terms"><dl class="gl" id="gl" style="grid-template-columns:1fr"></dl></div>`;
  const gl=()=>{const s=($("#gq").value||"").toLowerCase();$("#gl").innerHTML=GLOSS.filter(([a,b])=>(a+b).toLowerCase().includes(s)).map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")||'<p class="small">No matching terms.</p>'};
  $("#gq").addEventListener("input",gl);gl();return}
 const tmU=CUS("tm"),adT=CKEYS("adr"),dgT=CKEYS("dgsa"),p2T=CKEYS("p2"),tmT=tmU.flatMap(mi=>PATH[mi].k),nbT=NEBU.flatMap(mi=>PATH[mi].k),cp=us=>us.length?Math.round(us.reduce((a,mi)=>a+uProg(mi),0)/us.length):0,dn=ks=>ks.filter(t=>tInfo(t).base===100).length;
 if(k==="tm"){V.innerHTML=`${BACK("learn","Learn")}<div class="stack mt8">${PHEAD("Transport Manager CPC","Work through each unit in order. Every topic has 3 steps: read the lesson, watch the video, pass the check.")}
 ${HUB(tmU.map(mi=>UHUB(PATH[mi],mi)).concat([
  {h:"learn/about",c:"var(--rest)",i:"info",t:"How it works and the exam",d:"The three steps, and the Paper 1 and Paper 2 format"},
  {h:"learn/terms",c:"var(--rest)",i:"book",t:"Key terms",d:"Searchable glossary of the words used"}]))}</div>`;return}
 if(k==="neb"&&NEBU.length){V.innerHTML=`${BACK("learn","Learn")}<div class="stack mt8">${PHEAD("NEBOSH General Certificate","Health and safety, built on the NEBOSH National General Certificate syllabus: 11 elements in "+NEBU.length+" units. Every topic: read the lesson, watch the video and pass the check, then practise with the GNC1 scenarios and the GNC2 risk assessment builder.")}
 ${HUB(NEBU.map(mi=>UHUB(PATH[mi],mi)))}</div>`;return}
 if(k==="dgsa"&&DGU.length){V.innerHTML=`${BACK("learn","Learn")}<div class="stack mt8">${PHEAD("DGSA safety adviser","Dangerous Goods Safety Adviser, road: the Core, All classes and Road exam syllabus in "+DGU.length+" units, with ADR and CDG 2009 references. Every topic: read the lesson, watch the video and pass the check, then practise with written papers, case studies and drills.")}
 ${HUB(DGU.map(mi=>UHUB(PATH[mi],mi)))}</div>`;return}
 if(k==="p2"&&P2U.length){V.innerHTML=`${BACK("learn","Learn")}<div class="stack mt8">${PHEAD("PRINCE2 Foundation","PRINCE2 7 project management, built on the PeopleCert Foundation syllabus: key concepts, principles, people, the seven practices and the seven processes, in "+P2U.length+" units. Every topic: read the lesson, watch the video, pass the check, then practise with mock exams.")}
 ${HUB(P2U.map(mi=>UHUB(PATH[mi],mi)))}</div>`;return}
 if(k==="adr"&&ADRU.length){V.innerHTML=`${BACK("learn","Learn")}<div class="stack mt8">${PHEAD("ADR dangerous goods driver","The initial ADR driver course: core, packages, tanks and the classes, in "+ADRU.length+" units. Every topic: read the lesson, watch the video, pass the check and complete the practical.")}
 ${HUB(ADRU.map(mi=>UHUB(PATH[mi],mi)))}</div>`;return}
 const cc=(h,ic0,t,d,pc,done,all,nxt)=>`<a class="ccard" href="#${h}"><span class="cci">${ic(ic0)}</span><span class="cct"><b>${t}</b><span class="ccd">${d}</span><span class="hbar"><i style="width:${pc}%"></i></span><span class="ccm">${pc}% complete · ${done} of ${all} topics${nxt?` · next: ${esc(T[nxt])}`:""}</span></span>${ic("arrow")}</a>`;
 const tmN=tmT.find(t=>tInfo(t).base<100),nbN=nbT.find(t=>tInfo(t).base<100),adN=adT.find(t=>tInfo(t).base<100),dgN=dgT.find(t=>tInfo(t).base<100),p2N=p2T.find(t=>tInfo(t).base<100);
 V.innerHTML=`<div class="stack">${PHEAD("Learn","Choose a course.")}
 <div class="ccards">${cc("learn/tm","truck","Transport Manager CPC",`${tmU.length} units · ${tmT.length} topics · CILT exam`,cp(tmU),dn(tmT),tmT.length,tmN)}
 ${NEBU.length?cc("learn/neb","shield","NEBOSH General Certificate",`${NEBU.length} units · ${nbT.length} topics · health and safety`,cp(NEBU),dn(nbT),nbT.length,nbN):""}
 ${ADRU.length?cc("learn/adr","alert","ADR dangerous goods driver",`${ADRU.length} units · ${adT.length} topics · core, packages and tanks`,cp(ADRU),dn(adT),adT.length,adN):""}
 ${DGU.length?cc("learn/dgsa","doc","DGSA safety adviser",`${DGU.length} units · ${dgT.length} topics · Core, All classes and Road`,cp(DGU),dn(dgT),dgT.length,dgN):""}
 ${P2U.length?cc("learn/p2","target","PRINCE2 Foundation",`${P2U.length} units · ${p2T.length} topics · project management`,cp(P2U),dn(p2T),p2T.length,p2N):""}</div></div>`;
}
const UTILES=mi=>{const p=PATH[mi],vk=p.k.filter(k=>typeof VID!=="undefined"&&VID[k]),u=mi+1,w=vk.filter(vWatched).length;
 return `<div class="utiles m${u}${vk.length?"":" n4"}">${vk.length?`<a class="utile" href="#learn/v${u}"><span class="ui">${ic("film")}</span><b>Videos</b><span>${w} of ${vk.length} watched</span></a>`:""}
 <button type="button" class="utile" data-ucards="${u}"><span class="ui">${ic("cards")}</span><b>Flashcards</b><span>${Q.filter(q=>p.k.includes(q.t)).length} cards</span></button>
 ${vk.length?`<a class="utile" href="#learn/l${u}"><span class="ui">${ic("ear")}</span><b>Listen</b><span>Audio only</span></a>`:""}
 <a class="utile" href="#learn/f${u}"><span class="ui">${ic("hash")}</span><b>Key figures</b><span>${(()=>{const b=(SLS("tt_kfb")||{})["u"+u];return b!=null?"Best "+b+"%":"Fast-fire drill"})()}</span></a>
 <button type="button" class="utile" data-utest="${u}"><span class="ui">${ic("target")}</span><b>Unit test</b><span>${st.ut&&st.ut[u]!=null?`Best ${st.ut[u]}%`:"20 questions"}</span></button>
 <a class="utile" href="#learn/s${u}"><span class="ui">${ic("doc")}</span><b>Summary sheet</b><span>Key rules and figures</span></a></div>`};
const vWatched=k=>{try{return (JSON.parse(localStorage.getItem("tt_vw")||"[]")).includes(k)}catch(e){return false}};
/* v37 topic progress = steps done (lesson, video, check 80%), then fades after 3 weeks until a quick recap */
const hasVid=k=>typeof VID!=="undefined"&&!!VID[k];
var PRTK={};// topic key -> practical key (ADR practicals register here)
const tSteps=k=>{const l=st.learn[k]||{},s=[["Read the lesson",!!l.r]];if(hasVid(k))s.push(["Watch the video",vWatched(k)]);s.push(["Pass the check (80% or more)",!!l.d]);if(PRTK[k])s.push(["Complete the practical",(st.pr||{})[PRTK[k]]!=null]);return s};
const STLB=n=>({"Read the lesson":"Lesson","Watch the video":"Video","Complete the practical":"Practical"})[n]||"Check";
function tInfo(k){const s=tSteps(k),n=s.filter(x=>x[1]).length,base=Math.round(n/s.length*100);let age=0,p=base;
 if(base===100){const l=st.learn[k]=st.learn[k]||{};if(!l.rc){l.rc=today();save()}age=today()-l.rc;p=age>=42?80:age>=21?90:100}
 return {s,n,base,p,age,fade:base===100&&age>=21}}
const tprog=k=>tInfo(k).p;
const tNext=k=>{const i=tInfo(k);if(i.fade)return "Quick recap due: 8 questions.";const m=i.s.find(x=>!x[1]);return m?(i.n?`${i.n} of ${i.s.length} steps done. Next: ${m[0].toLowerCase()}.`:"Start with the lesson."):"Complete."};
const tHref=k=>"#"+(st.learn[k]&&st.learn[k].r?"learn":"lesson")+"/"+k;
const uPr=mi=>{try{return PRALL().filter(p=>p.u===mi+1&&!p.tk)}catch(e){return []}};
function uProg(mi){const p=PATH[mi],pr=uPr(mi),v=p.k.reduce((a,t)=>a+tprog(t),0)+pr.reduce((a,x)=>a+((st.pr||{})[x.k]!=null?100:0),0);return Math.round(v/(p.k.length+pr.length))}
// Fair unit test: every topic gets a share of the 20, and questions from the last few tests are held back.
function utPick(u,n){const p=PATH[u-1],pool=Q.filter(q=>p.k.includes(q.t));let H={};try{H=JSON.parse(localStorage.getItem("tt_uth")||"{}")}catch(e){}
 const seen=new Set(H[u]||[]),by={};p.k.forEach(k=>by[k]=[]);
 shuffle(pool).forEach(q=>by[q.t].push(q));p.k.forEach(k=>by[k].sort((a,b)=>seen.has(a.id)-seen.has(b.id)));
 const out=[],ks=shuffle(p.k);let g=0;while(out.length<Math.min(n,pool.length)&&g++<500)for(const k of ks){if(out.length>=n)break;const q=by[k].shift();if(q)out.push(q)}
 const keep=Math.max(0,pool.length-n);H[u]=[...out.map(q=>q.id),...(H[u]||[]).filter(id=>!out.some(q=>q.id===id))].slice(0,keep);
 try{localStorage.setItem("tt_uth",JSON.stringify(H))}catch(e){}return shuffle(out)}
function unitTest(u){const p=PATH[u-1];
 session(utPick(u,20),{mode:"quiz",label:`${ULAB(u-1)} test`,back:"learn/u"+u,title:`${ULAB(u-1)} test complete`,again:["Take another",()=>unitTest(u)],done:R=>{st.ut=st.ut||{};st.ut[u]=Math.max(st.ut[u]||0,pct(R.right,R.deck.length));return 0}});
}
function learnVids(mi){const p=PATH[mi],u=mi+1;
 $("#v-learn").innerHTML=`${BACK("learn/u"+u,ULAB(mi))}<div class="stack mt8"><div class="unit m${u}"><div><p class="eyebrow">${ULAB(mi)} · explainer videos</p><h1 class="h2">${esc(p.m)}</h1></div><span class="prog">${p.k.filter(vWatched).length} / ${p.k.filter(k=>VID[k]).length}</span></div>
 <p class="muted">Short narrated explainers with a quick question in each. Tap one to play.</p>
 <div class="vlist">${p.k.map((k,n)=>VID[k]?`<button type="button" class="vrow m${u}" data-vid="${k}"><span class="vth">${ic("play")}</span><span class="vtx"><b>${esc(T[k])}</b><span class="small">${n+1} of ${p.k.length} · about ${vidMins(k)} min${vWatched(k)?" · watched":""}</span></span>${vWatched(k)?`<span class="vok">${ic("check")}</span>`:""}</button>`:`<div class="vrow m${u} off"><span class="vth">${ic("film")}</span><span class="vtx"><b>${esc(T[k])}</b><span class="small">Video coming soon · <a href="#lesson/${k}">read the lesson</a></span></span></div>`).join("")}</div>
 ${USAME(mi,mi+1)&&PATH[mi+1].k.some(k=>VID[k])?`<a class="btn line wide" href="#learn/v${u+1}">Next: ${ULAB(mi+1)} videos${ic("arrow")}</a>`:""}</div>`;
}
function learnUnit(mi){
 const p=PATH[mi],nk=CK(mi)!=="tm"?CKEYS(CK(mi)).find(k=>tInfo(k).base<100):nextTopic(),zz=[0,1,1.5,1,0,-1,-1.5,-1],done=uProg(mi);
 $("#v-learn").innerHTML=`${BACK("learn/"+CK(mi),CRSN[CK(mi)])}<div class="stack mt8"><div class="unit m${mi+1}"><div><p class="eyebrow">${ULAB(mi)}${typeof XT!=="undefined"&&p.k.every(k=>XT.has(k))?" · not in the exam":""}</p><h1 class="h2">${esc(p.m)}</h1></div><span class="prog">${done}%</span></div>
 ${UTILES(mi)}
 <div class="path">${p.k.map((t,n)=>{const x=zz[n%8],l=st.learn[t]||{},ti=tInfo(t),cls=ti.base===100?"done":t===nk?"cur":"",r=ti.p/100;return `<a class="node m${mi+1} ${cls}" href="#learn/${t}" style="--x:${x}" aria-label="${esc(T[t])}: ${esc(lstate(t))}, ${ti.p}% complete">${t===nk?`<span class="bubble">${l.r?"Continue":"Start"}</span>`:""}<span class="disc">${ring(r,78,6,"var(--mc)")}<span class="face">${ti.base===100?ic("check"):t===nk?ic("book"):n+1}</span></span><span class="lbl">${esc(T[t])}</span><span class="st">${esc(lstate(t))} · ${ti.p}%</span></a>`}).join("")}</div>
 <a class="btn ghost wide" href="#learn/s${mi+1}">${ic("doc")}${ULAB(mi)} summary sheet</a>
 ${USAME(mi,mi+1)?`<a class="btn line wide" href="#learn/u${mi+2}">Next unit: ${esc(PATH[mi+1].m)}${ic("arrow")}</a>`:""}</div>`;
}
function topicQuiz(k,back){
 session(shuffle(Q.filter(q=>q.t===k)).slice(0,20),{mode:"quiz",label:T[k],back:back||"practise",title:`${T[k]} practice`,again:["Go again",()=>topicQuiz(k,back)]});
}
const rcapNeed=n=>Math.max(1,Math.ceil(n*.85));
function topicRecap(k){
 const qs=Q.filter(q=>q.t===k),d0=today(),due=dueIn(qs).sort((a,b)=>st.q[a.id][1]-st.q[b.id][1]),rest=shuffle(qs.filter(q=>!due.includes(q))).sort((a,b)=>box(a.id)-box(b.id)),deck=shuffle(due.concat(rest).slice(0,8)),ids=new Set(deck.map(q=>q.id));
 session(deck,{mode:"quiz",label:T[k]+" recap",back:"learn/"+k,title:`${T[k]} recap`,done:R=>{
  if(R.right<rcapNeed(deck.length))return 0;
  const d=today();st.learn[k]=Object.assign({},st.learn[k],{rc:d});
  dueIn(qs).forEach(q=>{if(ids.has(q.id))return;const e=st.q[q.id];e[1]=d+INT[Math.max(1,e[0])]});save();return 0}});
}
function learnTopic(k){
 const n=NOTES[k],l=st.learn[k]||{},qs=Q.filter(q=>q.t===k),scs=SC.map((s,i)=>[s,i]).filter(([s])=>s.k.includes(k)),tool=TOOLS.filter(t=>t.k.includes(k)),r=ready(k),ti=tInfo(k);
 $("#v-learn").innerHTML=`${BACK("learn/u"+(MODI(k)+1),MODOF(k))}
 <div class="cols mt8 ${MC(k)}"><div class="stack">
 <div class="card"><div class="topichead"><div style="position:relative;width:86px;height:86px;flex:none">${ring(ti.p/100,86,8,"var(--mc)")}<div style="position:absolute;inset:0;display:grid;place-items:center;font-weight:800">${ti.p}%</div></div><div><p class="eyebrow">${esc(MODOF(k))}</p><h1 class="h2" style="font-size:26px">${esc(T[k])}</h1><p class="small">${ti.fade?"Recap due":ti.base===100?"Complete":`${ti.n} of ${ti.s.length} steps done`} · memory ${r}%</p></div></div>
 ${ti.fade?`<div class="rcap"><div><b>Quick recap · ${Math.min(8,qs.length)} questions</b><span class="small">It's been ${Math.floor(ti.age/7)} weeks. Get ${rcapNeed(Math.min(8,qs.length))} right to put it back to 100%.</span></div><button class="btn" type="button" id="lrcap">${ic("play")}Recap</button></div>`:""}
 <div class="stepper${ti.s.length===2?" s2":ti.s.length===4?" s4":""}">${ti.s.map((x,i,A)=>{const lb=STLB(x[0]),cl=x[1]?" ok":A.findIndex(y=>!y[1])===i?" nx":"",sub=x[1]?(lb==="Check"?`Best ${l.b}%`:lb==="Video"?"Watched":"Read"):(lb==="Check"?(l.b?`Best ${l.b}%`:"80% to pass"):"To do");return lb==="Practical"?`<a class="stp${cl}" href="#practise/pr/${PRTK[k]}" style="text-decoration:none;color:inherit"><b>${x[1]?ic("check"):i+1} ${lb}</b>${x[1]?`Best ${(st.pr||{})[PRTK[k]]}%`:"Do it"}</a>`:lb==="Video"?`<button type="button" class="stp${cl}" data-vid="${k}"><b>${x[1]?ic("check"):i+1} ${lb}</b>${x[1]?sub:"Watch it"}</button>`:lb==="Lesson"?`<a class="stp${cl}" href="#lesson/${k}" style="text-decoration:none;color:inherit"><b>${x[1]?ic("check"):i+1} ${lb}</b>${sub}</a>`:`<button type="button" class="stp${cl}" id="stck"><b>${x[1]?ic("check"):i+1} ${lb}</b>${sub}</button>`}).join("")}</div>
 <details class="mexp"><summary>${ti.base<100?"How do I get this to 100%?":"How does it stay at 100%?"}</summary><p class="small">${ti.s.length} steps make a topic 100%: ${ti.s.map(x=>x[0].toLowerCase()).join(", ").replace(/, ([^,]*)$/," and $1")}. Each step is ${Math.round(100/ti.s.length)}%.</p><p class="small mt8">Once it's complete it stays at 100% for 3 weeks, then slips to 90% (80% after 6 weeks) until you do a quick 8-question recap. Get 7 or more right and it's back to 100%.</p><p class="small mt8">Memory (${r}%) is separate: it's how well the ${qs.length} questions have stuck in your Daily reviews, and it feeds your exam readiness.</p></details></div>
 <div class="card lesson" id="lesson"></div>
 </div><div class="stack">
 <div class="card"><h3 class="h3">Check yourself</h3><p class="small mt8">${qs.length} questions on this topic. Score 80% to complete it and earn a 50 XP bonus.${l.b?` Your best: ${l.b}%.`:""}</p><button class="btn wide mt" type="button" id="lgo">${ic("play")}${l.b?"Retake the check":"Start the check"}</button></div>
 <div class="card"><h3 class="h3">Apply it</h3>${PRTK[k]?`<p class="small mt8">A practical on this topic, with a new scenario every go.</p><a class="btn wide mt8" href="#practise/pr/${PRTK[k]}">${ic("wrench")}${esc((PRX.find(p=>p.k===PRTK[k])||{}).t||"Practical")}</a>`:""}${scs.length?`<p class="small mt8">Shift scenarios on this topic:</p><div class="row mt8">${scs.map(([s,i])=>`<a class="btn line" href="#scenarios/${i}">Scenario ${i+1}</a>`).join("")}</div>`:""}${tool.map(t=>`<a class="btn line wide mt" href="#tools/${t.id}">${ic("wrench")}${esc(t.n)}</a>`).join("")}<button class="btn ghost wide mt" type="button" id="lcards">${ic("cards")}Flashcards for this topic</button></div>
 </div></div>`;
 renderLesson(k);
 const lr=$("#lread");if(lr)lr.addEventListener("click",()=>{if(!(st.learn[k]&&st.learn[k].r))addXP(20);st.learn[k]=Object.assign({},st.learn[k],{r:1});save();refresh();learnTopic(k)});
 $("#lcards").addEventListener("click",()=>{cardsTopic=k;location.hash="practise/cards"});
 const rc=$("#lrcap");if(rc)rc.addEventListener("click",()=>topicRecap(k));
 $("#lgo").addEventListener("click",()=>startCheck(k));{const e=$("#stck");if(e)e.onclick=()=>startCheck(k)}
}
function startCheck(k){
 st.learn[k]=Object.assign({},st.learn[k],{r:1});save();
 session(shuffle(Q.filter(q=>q.t===k)),{mode:"learn",label:T[k],back:"learn/"+k,again:["Retake",()=>startCheck(k)],done:R=>{const p=pct(R.right,R.deck.length),o=st.learn[k]||{},first=!o.d&&p>=80;st.learn[k]={r:1,b:Math.max(o.b||0,p),d:(o.d||p>=80)?1:0};R.opt.title=p>=80?`${T[k]} complete`:"Not quite 80% yet";R.opt.sub=p>=80?(first?"Topic complete. +50 XP bonus. Today will keep these questions fresh.":"You've passed this check before."):"Read the lesson again, then retake the check.";return first?50:0}});
}

// ---------- practise ----------
let cardsTopic="all";
const MODES=[["quick","Quick test","20 mixed questions with feedback.","20 questions · ~10 min","trend","m1"],["exam","Paper 1 mock exam","40 questions in 2 hours. No feedback until the end, like the real test.","40 questions · 2 hours","clock","m4"],["weak","Weak spots","The ones you get wrong, asked a different way, then questions you haven't mastered.","Up to 20 questions","target","m3"],["hard","Work it out","Harder applied questions: calculations and real situations.","20 questions","bolt","m2"],["cards","Flashcards","Flip through questions and answers for quick revision.","Self-paced","cards","m1"],["p2","Paper 2 mock papers","Full case study papers: 3 questions of 20 marks in 2 h 15 min, with model answers.","9 papers · 60 marks each","doc","m2"],["p2d","Paper 2 drills","A driver schedule, a maintenance plan and a costing, with new figures every go.","3 drills · about 15 minutes each","wrench","m3"],["case","Short case questions","Quick Paper 2 practice on one company: write an answer, then mark it.","4 questions · 20 marks each","doc","m4"]];
function renderPractise(sub){
 if(sub==="boss"){location.replace("#job");return}
 if(sub==="cards")return cards();
 if(sub==="case")return caseStudy(0);
 if(sub==="p2"){const h=location.hash.slice(1).split("/");return h[2]!=null&&P2[+h[2]]?p2Paper(+h[2]):p2Home()}
 if(sub==="topics"){$("#v-practise").innerHTML=`${BACK("practise","Practise")}<div class="stack mt8">${PHEAD("Practise one topic","Pick a topic to drill up to 20 of its questions. The figure is your readiness.")}${PATH.map((p,mi)=>`<div class="card m${mi+1}"><h2 class="h3">${CRSS[CK(mi)]?CRSS[CK(mi)]+" · ":""}${esc(p.m)}</h2><div class="tlist mt8">${p.k.map(k=>`<button type="button" class="trow" data-t="${k}"><span>${esc(T[k])}</span><span class="tr"><b>${ready(k)}%</b>${ic("arrow")}</span></button>`).join("")}</div></div>`).join("")}</div>`;
  $("#v-practise").querySelectorAll("[data-t]").forEach(b=>b.addEventListener("click",()=>topicQuiz(b.dataset.t,"practise/topics")));return}
 $("#v-practise").innerHTML=`<div class="stack">${PHEAD("Practise","Choose how you want to practise. Every answer also feeds your daily reviews and readiness.")}
 <div class="modes hubmodes">${MODES.map(([k,t,d,m,i,c])=>`<button type="button" class="mode ${c}" data-p="${k}"><span class="mi">${ic(i)}</span><span><b>${t}</b><span class="small">${d}</span><span class="meta" style="display:block">${m}</span></span></button>`).join("")}</div>
 <a class="mode m5" href="#practise/topics" style="text-decoration:none;color:inherit"><span class="mi">${ic("list")}</span><span><b>One topic</b><span class="small">Pick a topic and drill up to 20 of its questions.</span><span class="meta" style="display:block">${PATH.reduce((a,p)=>a+p.k.length,0)} topics</span></span></a></div></div>`;
 $("#v-practise").querySelectorAll("[data-p]").forEach(b=>b.addEventListener("click",()=>startP(b.dataset.p)));
 $("#v-practise").querySelectorAll("[data-t]").forEach(b=>b.addEventListener("click",()=>topicQuiz(b.dataset.t,"practise")));
}
function startP(m){
 if(m==="cards"){location.hash="practise/cards";return}
 if(m==="case"){location.hash="practise/case";return}
 if(m==="p2"){location.hash="practise/p2";return}
 if(m==="p2d"){location.hash="practise/p2d";return}
 const again=["Go again",()=>startP(m)];
 if(m==="quick")return session(shuffle(TMQ()).slice(0,20),{mode:"quiz",label:"Quick test",back:"practise",title:"Quick test complete",again});
 if(m==="exam")return session(shuffle(EXQ()).slice(0,40),{mode:"exam",label:"Paper 1 mock exam",mins:120,pass:28,back:"practise",again:["Sit another",()=>startP(m)]});
 if(m==="weak"){let d=shuffle(TMQ().filter(q=>!isM(q.id))).sort((a,b)=>((st.q[b.id]||[0,0,0,0])[3])-((st.q[a.id]||[0,0,0,0])[3])).slice(0,20);if(!d.length)d=shuffle(TMQ()).slice(0,20);return session(d,{mode:"quiz",label:"Weak spots",back:"practise",title:"Weak spots done",again})}
 if(m==="hard")return session(shuffle(TMQ().filter(q=>q.h)).slice(0,20),{mode:"quiz",label:"Work it out",back:"practise",title:"Applied set complete",again});
}

// flashcards
let cdeck=[],ci=0,flip=false;
function fcDeal(topic,n){
 const um=/^u(\d+)$/.exec(topic),pool=k=>k==="all"?TMQ():k==="weak"?TMQ().filter(q=>!isM(q.id)):k==="neb"?Q.filter(q=>NEB.has(q.t)):k==="adr"?Q.filter(q=>ADR.has(q.t)):k==="dgsa"?Q.filter(q=>DGS.has(q.t)):k==="p2"?Q.filter(q=>P2S.has(q.t)):um?Q.filter(q=>PATH[um[1]-1].k.includes(q.t)):Q.filter(q=>q.t===k);
 /* cards that only make sense with the options showing are left out; key figures are added as quick recall cards */
 const opt=/which (?:of|one|two|statement)|\blooks? like\b|:$|\bcorrect\?|\bmatch|\bNOT\b|\n1\. |missing word|\.\.\.|which (?:document|term|role|approach|response|report|process|driver|firm|job|change|label|entry|finding|check|control|system)s?\b.*(?:is|are|fits?|best|shows?)\b/i;
 const base=pool(topic),ts=new Set(base.map(q=>q.t)),kf=topic!=="weak"&&typeof KF!=="undefined"?KF.filter(x=>ts.has(x[0])).map(x=>({id:"k:"+x[0]+":"+x[1],t:x[0],q:x[1],o:[x[2]],e:"",kf:1})):[];
 let all=base.filter(q=>!opt.test(q.q)).concat(kf);if(!all.length)all=TMQ().filter(q=>!opt.test(q.q));
 const F=fcAll(),d=today(),rank=q=>{const f=F[q.id];return !f?1:f[0]===0?0:d-f[1]>=[1,3,7,14,30][Math.min(4,f[0]-1)]?.5:2+f[0]};
 return shuffle(shuffle(all).sort((a,b)=>rank(a)-rank(b)).slice(0,n))}
function cards(){
 const el=$("#v-practise"),um=/^u(\d+)$/.exec(cardsTopic);
 cdeck=fcDeal(cardsTopic,20);ci=0;flip=false;FC={n:cdeck.length,ok:0,first:0,again:{}};
 el.innerHTML=`${um?BACK("learn/u"+um[1],ULAB(um[1]-1)):T[cardsTopic]?BACK("learn/"+cardsTopic,T[cardsTopic]):BACK("practise","Practise")}<div class="card mt8" style="max-width:760px"><div class="row" style="justify-content:space-between"><h1 class="h2">Flashcards</h1><span class="small" id="cpos"></span></div><div class="row mt"><select id="ctopic" aria-label="Flashcard topic"><option value="all">All TM CPC topics</option><option value="weak">TM CPC: not yet mastered</option>${NEBU.length?`<option value="neb">All NEBOSH topics</option>`:""}${ADRU.length?`<option value="adr">All ADR topics</option>`:""}${DGU.length?`<option value="dgsa">All DGSA topics</option>`:""}${P2U.length?`<option value="p2">All PRINCE2 topics</option>`:""}${PATH.map((p,mi)=>`<optgroup label="${CRSS[CK(mi)]?CRSS[CK(mi)]+": ":""}${esc(p.m)}"><option value="u${mi+1}">Whole of ${ULAB(mi).replace(/^Unit/,"unit")}</option>${p.k.map(k=>`<option value="${k}">${esc(T[k])}</option>`).join("")}</optgroup>`).join("")}</select></div>
 <div class="fcbar mt" aria-hidden="true"><i id="fcb"></i></div><div class="flash mt" id="flash" role="button" tabindex="0" aria-label="Flip card"></div><div class="fcact mt" id="fcact"></div><p class="kbd">Keys: space flips, 1 = not yet, 2 = got it.</p></div>`;
 $("#ctopic").value=cardsTopic;
 $("#ctopic").addEventListener("change",e=>{cardsTopic=e.target.value;cards()});
 $("#flash").addEventListener("click",flipC);
 renderC();
}
/* flashcard memory: tt_fc {id:[times known in a row, day]}; missed cards come first next time */
let FC={n:0,ok:0,first:0,again:{}};
const fcAll=()=>{try{return JSON.parse(localStorage.getItem("tt_fc")||"{}")||{}}catch(e){return {}}};
function fcKeep(q,ok,again){const F=fcAll(),o=F[q.id]||[0,0];F[q.id]=[ok?Math.min(5,(again?0:o[0])+1):0,today()];try{localStorage.setItem("tt_fc",JSON.stringify(F))}catch(e){}}
const fcWhy=q=>{let e=String(q.e||"");const a=String(q.o[0]).toLowerCase().replace(/[.:]+$/,"");if(e.toLowerCase().startsWith(a))e=e.slice(a.length).replace(/^[.:,;\s]+/,"");return e.charAt(0).toUpperCase()+e.slice(1)};
function fcRate(ok){const q=cdeck[ci];if(!q||!flip)return;fcKeep(q,ok,FC.again[q.id]);
 cdeck.splice(ci,1);if(ok){FC.ok++;if(!FC.again[q.id])FC.first++}else{FC.again[q.id]=1;cdeck.splice(Math.min(cdeck.length,4),0,q)}
 ci=0;flip=false;if(!cdeck.length&&FC.n)addXP(10),refresh();renderC()}
function renderC(){const q=cdeck[ci],f=$("#flash");if(!f)return;const A=$("#fcact"),bar=$("#fcb");f.classList.toggle("back",flip);if(bar)bar.style.width=(FC.n?FC.ok/FC.n*100:0)+"%";
 if(!q){f.className="flash fcend";f.innerHTML=`<div class="lab ok">Round done</div><div class="ft">${FC.first} of ${FC.n} first time</div><div class="fe">${FC.first===FC.n?"Every card right first time.":"The ones you missed will come up first next time."}</div>`;$("#cpos").textContent="Finished · +10 XP";
  A.innerHTML=`<button class="btn wide" type="button" id="fcnew">Another round${ic("arrow")}</button>`;$("#fcnew").addEventListener("click",()=>cards());return}
 f.innerHTML=flip?`<div class="fq">${esc(q.q)}</div><div class="lab ok">Answer</div><div class="ft">${esc(q.o[0])}</div>${(()=>{const e=fcWhy(q);return e?`<div class="fe fwhy"><b>Why</b>${esc(e)}</div>`:""})()}`:`<div class="lab">${esc(T[q.t])}${q.kf?" · Key figure":""}</div><div class="ft">${esc(q.q)}</div><div class="fe">Say the answer out loud, then tap to check</div>`;
 $("#cpos").textContent=`${cdeck.length} left`;
 A.innerHTML=flip?`<button class="btn line" type="button" data-fc="0">${ic("again")}Not yet</button><button class="btn" type="button" data-fc="1">${ic("check")}Got it</button>`:`<button class="btn line" type="button" data-fcs>Skip</button><button class="btn" type="button" data-fcf>Show answer</button>`;
 A.querySelectorAll("[data-fc]").forEach(b=>b.addEventListener("click",()=>fcRate(b.dataset.fc==="1")));const s1=A.querySelector("[data-fcs]"),s2=A.querySelector("[data-fcf]");if(s1)s1.addEventListener("click",()=>moveC(1));if(s2)s2.addEventListener("click",flipC)}
const flipC=()=>{if(!cdeck[ci])return;flip=!flip;renderC()};
const moveC=d=>{if(cdeck.length>1){d>0?cdeck.push(cdeck.shift()):cdeck.unshift(cdeck.pop())}ci=0;flip=false;renderC()};

// case study
function caseStudy(i){
 const el=$("#v-practise"),c=CS[i];
 el.innerHTML=`<a class="back" href="#practise">${ic("left")}Practise</a><div class="cols mt8"><div class="card"><div class="segtabs">${CS.map((_,j)=>`<button type="button" data-cs="${j}" aria-pressed="${i===j}">Question ${j+1}${st.cs[j]?` · ${st.cs[j]}/20`:""}</button>`).join("")}</div>
 <div class="qtext mt" style="font-size:21px">${esc(c.q)}</div>
 <label class="small" for="csans">Your answer</label><textarea id="csans" class="mt8" placeholder="Write clear points, each applied to the company.">${esc(drafts[i]||"")}</textarea>
 <button class="btn wide mt" type="button" id="csmark">Mark my answer</button><div id="cspts"></div></div>
 <div class="stack"><div class="card"><p class="eyebrow">Practice company</p><h2 class="h2 mt8">${esc(CASE.name)}</h2><p class="small mt8">${esc(CASE.about)}</p></div><div class="card"><h3 class="h3">How to use this</h3><p class="small mt8">20 marks per question. In the exam allow about 45 minutes each. Write first, then tick the points you covered to score yourself. Half marks is a pass. The real exam uses CILT's six published case studies, so practise on those too.</p></div></div></div>`;
 el.querySelectorAll("[data-cs]").forEach(b=>b.addEventListener("click",()=>caseStudy(+b.dataset.cs)));
 $("#csans").addEventListener("input",e=>{drafts[i]=e.target.value;try{localStorage.setItem("trt2d",JSON.stringify(drafts))}catch(x){}});
 $("#csmark").addEventListener("click",()=>{
  $("#cspts").innerHTML=`<h3 class="h3 mt">Marking points</h3><p class="small mt8">Tick each point your answer covered clearly. Each is worth 2 marks.</p><ul class="pts">${c.p.map((p,j)=>`<li><label><input type="checkbox" data-pt="${j}"><span>${esc(p)}</span></label></li>`).join("")}</ul><div class="row mt" style="justify-content:space-between"><p><span class="big" id="csscore">0</span> <span class="small">/ 20</span></p><button class="btn" type="button" id="cssave">Save score</button></div>`;
  const cnt=()=>$("#cspts").querySelectorAll("input:checked").length*2;
  $("#cspts").addEventListener("change",()=>{$("#csscore").textContent=cnt()});
  $("#cssave").addEventListener("click",()=>{const s=cnt(),prev=st.cs[i]||0;if(s>prev)addXP(s-prev);st.cs[i]=Math.max(prev,s);save();refresh();$("#cssave").textContent=s>=10?"Saved · pass":"Saved";$("#cssave").disabled=true});
  $("#cspts").scrollIntoView({block:"nearest"});
 });
}

// ---------- scenarios ----------
const clk=m=>{m=((m%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0")};
const toMin=s=>{const p=(s||"").split(":").map(Number);return p.length<2||isNaN(p[0])?null:p[0]*60+p[1]};
function tl(g){const tot=g.reduce((s,x)=>s+x[1],0)||1;return g.map(([k,m])=>{const w=m/tot*100;return `<div class="${k}" style="width:${w}%" title="${NAME[k]} ${fmt(m)}">${w>9?fmt(m):""}</div>`}).join("")}
function cap(g,start){let t=toMin(start);const out=g.map(([k,m])=>{const s=t!=null?clk(t)+" ":"";if(t!=null)t+=m;return `<span>${s}<i class="k ${k}"></i>${NAME[k]} ${fmt(m)}</span>`});if(t!=null)out.push(`<span>${clk(t)} end</span>`);return out.join(" · ")}
let si=0,sdone=false;
function renderS(){
 const s=SC[si];sdone=false;const order=shuffle(s.o.map((_,i)=>i));
 $("#spanel").innerHTML=`<div class="row" style="justify-content:space-between"><span class="eyebrow">Scenario ${si+1} of ${SC.length}</span><span class="row" style="gap:6px">${s.k.map(k=>`<span class="tag">${esc(T[k])}</span>`).join("")}</span></div><div class="sbar mt8" style="height:10px"><i style="width:${(si+1)/SC.length*100}%"></i></div><p class="mt" style="font-size:17px">${esc(s.c)}</p><div class="tl" style="margin-top:14px">${tl(s.g)}</div><div class="cap">${cap(s.g,s.t)}</div><div class="qtext" style="font-size:22px">${esc(s.q)}</div><div class="opts">${order.map((i,n)=>`<button type="button" class="opt" data-i="${i}"><span class="k">${n+1}</span><span>${esc(s.o[i])}</span></button>`).join("")}</div><div id="sexp"></div><div class="row mt"><button class="btn ghost" type="button" data-sprev>${ic("left")}Previous</button><button class="btn ghost" type="button" data-snext2>Skip${ic("arrow")}</button></div>`;
}
$("#spanel").addEventListener("click",e=>{
 const o=e.target.closest(".opt");
 if(o&&!sdone){sdone=true;const ok=o.dataset.i==="0";$("#spanel").querySelectorAll(".opt").forEach(b=>{b.disabled=true;if(b.dataset.i==="0")b.classList.add("right");else if(b!==o)b.classList.add("dim")});if(!ok)o.classList.add("wrong");if(ok){addXP(10);save();refresh()}
  $("#sexp").innerHTML=`<div class="exp ${ok?"ok":"no"}"><b class="v">${ok?"Correct! +10 XP":"Not quite"}</b><p>${esc(SC[si].e)}</p><p class="small mt8">Sources: ${srcLink("hours")} · ${srcLink("wt")}</p></div><div class="row mt"><button class="btn" type="button" data-snext>${si+1<SC.length?"Next scenario":"Start again"}${ic("arrow")}</button></div>`;$("#sexp [data-snext]").focus({preventScroll:true});return}
 if(e.target.closest("[data-snext],[data-snext2]")){si=(si+1)%SC.length;renderS()}
 if(e.target.closest("[data-sprev]")){si=(si-1+SC.length)%SC.length;renderS()}
});

// ---------- tools: shift checker ----------
const EX=[["O",30],["D",150],["B",15],["D",120],["B",30],["D",180],["O",30]];
let segs=EX.slice();
function check(){
 const out=[],t0=toMin($("#segstart").value)??360;let acc=0,first=false,w=0,td=0,brk=0,work=0,dh=null,wt=null,t=t0,night=false;
 for(const [k,m] of segs){
  if(k==="D"){acc+=m;td+=m;w+=m;work+=m;if(acc>270&&!dh)dh=`Driving reached ${fmt(acc)} without a qualifying break (limit 4h30). The break was due by ${clk(t+m-(acc-270))}.`}
  if(k==="O"){w+=m;work+=m}
  if(k==="D"||k==="O"){if(w>360&&!wt)wt=`${fmt(w)} of work without a break of at least 15 minutes (working time limit 6 hours). A break was due by ${clk(t+m-(w-360))}.`;for(let x=t;x<t+m&&!night;x+=5)if(((x%1440)+1440)%1440<240)night=true}
  if(k==="B"){if(m>=45){acc=0;first=false}else if(m>=30&&first){acc=0;first=false}else if(m>=15)first=true;if(m>=15){w=0;brk+=m}}
  t+=m;
 }
 if(!segs.length)return [["w","Add activities to check a shift."]];
 out.push(["p",`Shift ${clk(t0)} to ${clk(t)}, ${fmt(t-t0)} long. ${fmt(td)} driving, ${fmt(work)} ${$("#segrules")&&$("#segrules").value==="gb"?"duty":"working time"}.`]);
 if($("#segrules")&&$("#segrules").value==="gb"){
  out.push(td>600?["f",`Daily driving ${fmt(td)}: over the 10-hour GB domestic limit (driving on and off the road both count).`]:["p",`Daily driving ${fmt(td)}: within the 10-hour GB domestic limit.`]);
  out.push(work>660?(td<=240?["w",`Duty ${fmt(work)} is over 11 hours. The duty limit doesn't apply if the driver drives no more than 4 hours on every day of the week.`]:["f",`Duty ${fmt(work)}: over the 11-hour GB domestic duty limit.`]):["p",`Duty ${fmt(work)}: within the 11-hour GB domestic limit.`]);
  out.push(["w","GB domestic rules set no specific breaks or rest periods for goods vehicle drivers: the employer must make sure they get adequate rest. Working time comes under the Working Time Regulations 1998."]);
  return out;
 }
 out.push(dh?["f",dh]:["p",td?"Breaks after driving: met. No more than 4h30 of driving without a qualifying break.":"No driving to check against the break rule."]);
 if(td>600)out.push(["f",`Daily driving ${fmt(td)}: over the 10-hour maximum.`]);else if(td>540)out.push(["w",`Daily driving ${fmt(td)}: uses one of the two 10-hour days allowed this week.`]);else if(td)out.push(["p",`Daily driving ${fmt(td)}: within 9 hours.`]);
 out.push(wt?["f",wt]:["p","Working time: no more than 6 hours of work without a break."]);
 const need=work>540?45:work>360?30:0;
 if(need)out.push(brk>=need?["p",`Working time breaks: ${fmt(work)} of work needs ${need} minutes of breaks; ${brk} minutes taken.`]:["f",`Working time breaks: ${fmt(work)} of work needs ${need} minutes of breaks; only ${brk} minutes taken.`]);
 if(night)out.push(work>600?["f",`Night work: work fell between 00:00 and 04:00, so working time is limited to 10 hours in 24 hours. This shift has ${fmt(work)}.`]:["w",`Night work: work fell between 00:00 and 04:00, so the 10-hour working time limit applies. This shift has ${fmt(work)}.`]);
 return out;
}
function renderK(){
 let t=toMin($("#segstart").value)??360;
 $("#cktl").innerHTML=segs.length?tl(segs):"";
 $("#seglist").innerHTML=segs.map(([k,m],i)=>{const s=clk(t),e=clk(t+m);t+=m;return `<li><span><i class="k ${k}"></i>${s}–${e} &nbsp;${NAME[k]} ${fmt(m)}</span><button type="button" data-del="${i}" aria-label="Remove ${NAME[k]} ${fmt(m)}">Remove</button></li>`}).join("");
 $("#ckres").innerHTML=check().map(([c,x])=>`<li class="${c==="f"?"f":c==="w"?"w":""}">${esc(x)}</li>`).join("");
}
$("#segadd").addEventListener("click",()=>{const m=Math.round(+$("#segmin").value);if(m>0&&m<=900){segs.push([$("#segtype").value,m]);renderK()}});
$("#segmin").addEventListener("keydown",e=>{if(e.key==="Enter")$("#segadd").click()});
$("#segstart").addEventListener("input",renderK);
$("#segundo").addEventListener("click",()=>{segs.pop();renderK()});
$("#segclear").addEventListener("click",()=>{segs=[];renderK()});
$("#segeg").addEventListener("click",()=>{segs=EX.slice();$("#segstart").value="06:00";renderK()});
$("#seglist").addEventListener("click",e=>{const b=e.target.closest("[data-del]");if(b){segs.splice(+b.dataset.del,1);renderK()}});

// fortnight planner
const DAYS=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],FPEX=[[9,10,9,10,9,4,0],[9,9,10,9,0,0,0]];
let fpv=(st.fp&&st.fp.length===2)?st.fp.map(r=>r.slice()):FPEX.map(r=>r.slice());
function buildFp(){$("#fp").innerHTML=`<span class="sp"></span>${DAYS.map(d=>`<span class="hd">${d}</span>`).join("")}<span class="hd sp">Total</span>`+[0,1].map(w=>`<span class="wl">Week ${w+1}</span>${DAYS.map((d,i)=>`<input type="number" min="0" max="15" step="0.25" inputmode="decimal" data-w="${w}" data-d="${i}" aria-label="Week ${w+1} ${d} driving hours" value="${fpv[w][i]||""}" placeholder="0">`).join("")}<span class="tot" id="fpt${w}"></span>`).join("")}
const hm=x=>fmt(Math.round(x*60));
function fpCheck(user){
 const out=[],sum=[0,0];
 document.querySelectorAll("#fp input").forEach(inp=>{const v=Math.max(0,+inp.value||0),w=+inp.dataset.w;fpv[w][+inp.dataset.d]=v;sum[w]+=v;inp.classList.toggle("over",v>10);inp.classList.toggle("ten",v>9&&v<=10)});
 if(user){st.fp=fpv.map(r=>r.slice());st.fpu=Date.now();save()}
 [0,1].forEach(w=>{$("#fpt"+w).textContent=hm(sum[w]);fpv[w].forEach((v,i)=>{if(v>10)out.push(["f",`Week ${w+1} ${DAYS[i]}: ${hm(v)} is over the 10-hour daily maximum.`])});const tens=fpv[w].filter(v=>v>9).length;if(tens>2)out.push(["f",`Week ${w+1}: ${tens} days over 9 hours. Only two 10-hour days are allowed in a fixed week.`]);else if(tens)out.push(["p",`Week ${w+1}: ${tens} of 2 ten-hour days used.`]);out.push(sum[w]>56?["f",`Week ${w+1}: ${hm(sum[w])} is over the 56-hour weekly limit.`]:["p",`Week ${w+1}: ${hm(sum[w])}, within 56 hours.`])});
 const f=sum[0]+sum[1];out.push(f>90?["f",`Fortnight: ${hm(f)} is over the 90-hour limit.`]:["p",`Fortnight: ${hm(f)} of 90 hours.`]);
 $("#fpres").innerHTML=out.map(([c,x])=>`<li class="${c==="f"?"f":""}">${esc(x)}</li>`).join("");
 const capW=Math.min(56,90-sum[0]),left=Math.max(0,capW-sum[1]);
 $("#left").textContent=hm(left);
 $("#leftnote").textContent=`driving left in week 2. ${capW<56?`The 90-hour fortnight limit caps week 2 at ${hm(capW)}.`:"The 56-hour weekly limit applies."} Each day is still limited to 9 hours (10 on two days a week).`;
}
$("#fp").addEventListener("input",()=>fpCheck(true));
$("#fpclear").addEventListener("click",()=>{document.querySelectorAll("#fp input").forEach(i=>i.value="");fpCheck(true)});
$("#fpeg").addEventListener("click",()=>{document.querySelectorAll("#fp input").forEach(i=>i.value=FPEX[+i.dataset.w][+i.dataset.d]||"");fpCheck(true)});

// ---------- progress ----------
function achievements(){
 const mast=Q.filter(q=>isM(q.id)).length,bs=bestStreak(),anyDone=TOP.some(k=>st.learn[k]&&st.learn[k].d),modDone=PATH.some(p=>p.k.every(k=>st.learn[k]&&st.learn[k].d)),allDone=TOP.every(k=>st.learn[k]&&st.learn[k].d);
 const mock=st.ex.some(x=>x.n===40&&x.s>=28),cs=Object.values(st.cs).some(s=>s>=10),rd=TOP.some(k=>ready(k)>=80),xp=xpTotal();
 return [["First steps","Answer your first question",Object.keys(st.hist).length>0,"play"],["On a roll","3-day streak",bs>=3,"flame"],["Week warrior","7-day streak",bs>=7,"flame"],["Habit formed","30-day streak",bs>=30,"flame"],["Topic done","Complete a topic check",anyDone,"check"],["Unit cleared","Complete every topic in a unit",modDone,"map"],["Road ready","Get a topic to 80% readiness",rd,"target"],["Half century","Master 50 questions",mast>=50,"star"],["Century","Master 100 questions",mast>=100,"star"],["Mock pass","Pass a Paper 1 mock exam",mock,"trophy"],["Case cracker","Score 10 or more on a case study",cs,"doc"],["Power learner","Earn 1,000 XP",xp>=1000,"bolt"],["Path complete","Finish every topic",allDone,"trophy"]];
}
function renderProgress(sub){
 const ans=Object.values(st.hist).reduce((s,h)=>s+h[0],0),cor=Object.values(st.hist).reduce((s,h)=>s+h[1],0),L=level(),A=achievements(),got=A.filter(a=>a[2]).length;
 const ex=st.ex.slice(-10).reverse(),V=$("#v-progress"),bk=BACK("progress","Progress");
 const xp28=(()=>{const d=today();let t=0;for(let i=0;i<28;i++)t+=(H(d-i)[2]||0);return t})();
 if(sub==="achievements"){V.innerHTML=`${bk}<div class="card mt8"><div class="row" style="justify-content:space-between"><h1 class="h2">Achievements</h1><span class="tag">${got} of ${A.length}</span></div><div class="ach mt">${A.map(([t,d,on,i])=>`<div class="a${on?" on":""}"><span class="ai">${ic(i)}</span><span><b>${t}</b><span>${d}</span></span></div>`).join("")}</div></div>`;return}
 if(sub==="activity"){V.innerHTML=`${bk}<div class="card mt8"><h1 class="h2">XP over the last 28 days</h1><p class="small mt8">Little and often beats cramming. Hover or tap a bar for the day.</p><div class="chart" id="chart"></div><details class="more"><summary>${ic("info")}Show as a list</summary><ul id="chartlist" class="small"></ul></details></div>`;drawChart();return}
 if(sub==="tests"){V.innerHTML=`${bk}<div class="stack mt8"><div class="card"><h1 class="h2">Test history</h1>${ex.length?`<ul class="hist mt">${ex.map(x=>{const p=pct(x.s,x.n);return `<li><span>${new Date(x.t).toLocaleDateString("en-GB",{day:"numeric",month:"short"})} · ${esc(x.m)}</span><span><b>${x.s}/${x.n}</b> ${p}% ${x.n===40?(x.s>=28?'<span class="tag good">Pass</span>':'<span class="tag bad">Below 28</span>'):""}</span></li>`}).join("")}</ul>`:`<p class="small mt8">No tests yet. Try a quick test or a mock exam in Practise.</p>`}</div>
 <div class="card"><h2 class="h2">Paper 2 mock papers</h2><ul class="hist mt">${P2.map((p,pi)=>{const sc=p.q.map((_,qi)=>(st.p2||{})[p.id+qi]),d=sc.filter(x=>x!=null).length,t=sc.reduce((s,x)=>s+(x||0),0);return `<li><span><a href="#practise/p2/${pi}">${esc(p.name)}</a></span><span>${d?`<b>${t}/60</b> <span class="small">${d} of 3 marked</span> ${d===3&&t>=30?'<span class="tag good">Pass</span>':""}`:'<span class="small">Not tried</span>'}</span></li>`}).join("")}</ul></div>
 <div class="card"><h2 class="h2">Short case questions</h2><ul class="hist mt">${CS.map((_,i)=>`<li><span>Question ${i+1}</span><span>${st.cs[i]?`<b>${st.cs[i]}/20</b> ${st.cs[i]>=10?'<span class="tag good">Pass</span>':""}`:'<span class="small">Not tried</span>'}</span></li>`).join("")}</ul></div></div>`;return}
 if(sub==="readiness"){V.innerHTML=`${bk}<div class="card mt8"><h1 class="h2">Readiness by topic</h1><p class="small mt8">80% or more is exam-ready. Tap a topic to open it.</p><div class="mt">${PATH.map((p,mi)=>`<div class="mod">${CRSS[CK(mi)]?CRSS[CK(mi)]+" · ":""}${esc(p.m)}</div>`+p.k.map(k=>{const r=ready(k);return `<a class="mrow m${mi+1}" href="#learn/${k}" style="display:block;text-decoration:none;color:inherit"><div><span>${esc(T[k])}${r>=80?' <span class="tag good">Ready</span>':""}</span><span>${r}%</span></div><div class="bar"><i style="width:${r}%"></i></div></a>`}).join("")).join("")}</div></div>`;return}
 if(sub==="data"){V.innerHTML=`${bk}<div class="mt8">${acctHTML()}</div>`;wireReset();acctWire();return}
 const rdy=readyOf(EXQ()),cases=CS.filter((_,i)=>st.cs[i]).length;
 V.innerHTML=`<div class="stack">
 <div class="card"><div class="lvl"><div class="badge">${L.n}</div><div style="flex:1"><p class="eyebrow">Level ${L.n}</p><h1 class="h2">${xpTotal().toLocaleString("en-GB")} XP earned</h1><div class="bar mt8"><i style="width:${L.in/250*100}%;background:var(--gold)"></i></div><p class="small mt8">${250-L.in} XP to level ${L.n+1}</p></div></div>
 <div class="tiles mt"><div class="tile"><b style="color:var(--flame)">${streak()}</b><span>day streak (best ${bestStreak()})</span></div><div class="tile"><b>${ans}</b><span>answers</span></div><div class="tile"><b>${ans?pct(cor,ans)+"%":"–"}</b><span>accuracy</span></div><div class="tile"><b>${TMQ().filter(q=>isM(q.id)).length}<span style="font-size:15px;color:var(--mute)"> / ${TMQ().length}</span></b><span>TM CPC mastered</span></div><div class="tile"><b style="color:var(--blue)">${rdy}%</b><span>exam readiness</span></div></div></div>
 ${HUB([
  {h:"progress/readiness",c:"var(--blue)",i:"target",t:"Readiness by topic",d:"Every topic's readiness, weakest to strongest",p:rdy,m:`${rdy}% exam-ready`},
  {h:"progress/tests",c:"var(--purple)",i:"clock",t:"Tests and case studies",d:"Mock exam and quick test scores",m:`${st.ex.length} tests · ${cases} of ${CS.length} case studies`},
  {h:"progress/achievements",c:"var(--gold)",i:"trophy",t:"Achievements",d:"Badges for streaks, topics and exams",p:got/A.length*100,m:`${got} of ${A.length} unlocked`},
  {h:"progress/activity",c:"var(--flame)",i:"chart",t:"Activity",d:"XP earned each day over the last 28 days",m:`${xp28} XP in 28 days`},
  {h:"progress/data",c:"var(--rest)",i:"doc",t:"Your data",d:"Where progress is saved, and reset"}])}
 </div>`;
}
function drawChart(){
 const bx=$("#chart");if(!bx)return;
 const d=today(),days=[...Array(28)].map((_,i)=>d-27+i),vals=days.map(x=>H(x));
 const W=Math.max(280,bx.clientWidth||600),Hh=160,gap=2,bw=(W-gap*27)/28,max=Math.max(st.set.goal,...vals.map(v=>v[2]||0));
 const gy=Hh-st.set.goal/max*(Hh-8);
 let bars="",hits="";
 vals.forEach((v,i)=>{const x=i*(bw+gap),xp=v[2]||0;if(xp){const h=Math.max(3,xp/max*(Hh-8)),y=Hh-h,r=Math.min(4,bw/2,h);bars+=`<path d="M${x},${Hh}V${y+r}Q${x},${y} ${x+r},${y}H${x+bw-r}Q${x+bw},${y} ${x+bw},${y+r}V${Hh}Z" fill="${xp>=st.set.goal?"var(--gold)":"var(--blue)"}"/>`}
  hits+=`<rect x="${x-gap/2}" y="0" width="${bw+gap}" height="${Hh}" fill="transparent" data-i="${i}" tabindex="0" aria-label="${esc(dstr(days[i]))}: ${xp} XP"/>`});
 bx.innerHTML=`<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="XP earned per day over the last 28 days"><line x1="0" x2="${W}" y1="${gy}" y2="${gy}" stroke="var(--gold)" stroke-dasharray="4 4" opacity=".7"/><text x="0" y="${gy-6}" font-size="12" fill="var(--mute)">Daily goal ${st.set.goal} XP</text><line x1="0" x2="${W}" y1="${Hh-.5}" y2="${Hh-.5}" stroke="var(--line)"/>${bars}${hits}</svg><div class="tip" id="tip"></div><div class="axis"><span>${dstr(days[0])}</span><span>Today</span></div>`;
 const tip=$("#tip"),show=i=>{const v=vals[i],x=i*(bw+gap)+bw/2,xp=v[2]||0;tip.innerHTML=`<b>${esc(dstr(days[i]))}</b> · ${xp} XP${v[0]?`, ${v[0]} answers, ${pct(v[1],v[0])}% right`:""}`;tip.style.opacity=0;tip.style.left="0px";const tw=tip.offsetWidth;tip.style.left=Math.min(Math.max(x,tw/2),W-tw/2)+"px";tip.style.top=(Hh-Math.max(3,xp/max*(Hh-8)))+"px";tip.style.opacity=1};
 bx.querySelectorAll("rect[data-i]").forEach(r=>{r.addEventListener("mouseenter",()=>show(+r.dataset.i));r.addEventListener("focus",()=>show(+r.dataset.i));r.addEventListener("click",()=>show(+r.dataset.i));r.addEventListener("mouseleave",()=>tip.style.opacity=0);r.addEventListener("blur",()=>tip.style.opacity=0)});
 $("#chartlist").innerHTML=days.map((x,i)=>vals[i][2]||vals[i][0]?`<li>${esc(dstr(x))}: ${vals[i][2]||0} XP, ${vals[i][0]} answers</li>`:"").join("")||"<li>No activity yet.</li>";
}
addEventListener("resize",()=>{if(!$("#v-progress").hidden)drawChart()});

// ---------- keyboard ----------
addEventListener("keydown",e=>{
 if(e.target.closest("input,select,textarea")||e.metaKey||e.ctrlKey||e.altKey)return;
 const R=SES;
 if(R&&R.live){
  if(R.phase==="q"&&/^[1-4]$/.test(e.key)){const b=document.querySelectorAll("#v-session .opt")[+e.key-1];if(b){e.preventDefault();answerR(R,+b.dataset.i)}return}
  if(R.phase==="a"&&R.pend){const k=e.key.toLowerCase();if(e.key==="Enter"&&!e.target.closest("button")){e.preventDefault();confR(R,R.pend.ok?"knew":"wrong")}else if(R.pend.ok&&k==="g"){confR(R,"guess")}return}
  if(e.key==="Escape")$("#xq")&&$("#xq").click();
  return;
 }
 const v=view();
 if(v==="scenarios"){if(/^[1-4]$/.test(e.key)){const b=$("#spanel").querySelectorAll(".opt:not([disabled])")[+e.key-1];if(b)b.click()}if(e.key==="Enter"&&!e.target.closest("button")){const n=$("#spanel [data-snext]");if(n){e.preventDefault();n.click()}}}
 if(location.hash==="#practise/cards"){if(e.key==="ArrowRight")moveC(1);if(e.key==="ArrowLeft")moveC(-1);if(flip&&(e.key==="1"||e.key==="2"))fcRate(e.key==="2");if(e.key===" "&&!e.target.closest("button")){e.preventDefault();flipC()}}
});

// ---------- routing ----------
const VIEWS=["game","today","learn","practise","scenarios","tools","progress"];
const view=()=>{const v=location.hash.slice(1).split("/")[0];return v==="lesson"?"lesson":VIEWS.includes(v)?v:"today"};
let RLAST="",LFROM=null;
function route(){
 const prev=RLAST;RLAST=location.hash.slice(1).split("/")[0]||"today";
 if(RLAST==="job"){if(SES){clearInterval(SES.tick);SES.live=false;SES=null;hideSheet();document.body.classList.remove("focus");$("#v-session").hidden=true}if(typeof bLeave==="function")bLeave();document.querySelectorAll(".gsheet,.gtoast").forEach(x=>x.remove());tjOpen();return} /* The Job: a full-screen layer over whatever was there */
 if(prev==="job")tjClose();
 if(RLAST!=="game")document.querySelectorAll(".gsheet,.gtoast").forEach(x=>x.remove());
 if(SES||document.body.classList.contains("focus")){if(SES){clearInterval(SES.tick);SES.live=false}SES=null;hideSheet();document.body.classList.remove("focus");$("#v-session").hidden=true;document.querySelectorAll(".confetti").forEach(c=>c.remove())}
 const hv=location.hash.slice(1).split("/");if(hv[0]==="lesson"&&typeof LES!=="undefined"&&LES[hv[1]]){if(prev==="game"||prev==="job")LFROM=prev;else if(prev!=="lesson")LFROM=null;VIEWS.forEach(x=>$("#v-"+x).hidden=true);document.body.classList.remove("gm");if(typeof bLeave==="function")bLeave();openLesson(hv[1],hv[2]==="all");refresh();scrollTo(0,0);return}
 const v=view(),sub=location.hash.slice(1).split("/")[1];
 VIEWS.forEach(x=>$("#v-"+x).hidden=x!==v);
 document.body.classList.toggle("gm",v==="game");
 if(v!=="game"&&typeof bLeave==="function")bLeave();
 if(v==="game"){bossGame();scrollTo(0,0);return}
 if(v==="today")renderToday();
 if(v==="learn")renderLearn(sub);
 if(v==="practise")renderPractise(sub);
 if(v==="scenarios"&&sub!=null&&SC[+sub]){si=+sub;renderS()}
 if(v==="progress")renderProgress(sub);
 if(v==="tools")renderTools(sub);
 refresh();scrollTo(0,0);
}
function rerender(){const v=view();if(v==="today")renderToday();if(v==="learn")renderLearn(location.hash.slice(1).split("/")[1]);if(v==="progress")renderProgress(location.hash.slice(1).split("/")[1]);fpv=(st.fp&&st.fp.length===2)?st.fp.map(r=>r.slice()):fpv;buildFp();fpCheck(false);if(typeof toolsReload==="function")toolsReload()}
addEventListener("hashchange",route);
document.addEventListener("click",e=>{const c=e.target.closest&&e.target.closest("[data-ucards],[data-utest]");if(!c)return;if(c.dataset.ucards){cardsTopic="u"+c.dataset.ucards;location.hash="practise/cards"}else unitTest(+c.dataset.utest)});



function wireReset(){
const rb=$("#reset");if(rb)rb.addEventListener("click",e=>{const b=e.currentTarget;if(b.dataset.sure){st={v:2,q:{},hist:{},ex:[],cs:{},learn:{},set:Object.assign({},st.set,{su:Date.now()}),fp:null,fpu:0};try{localStorage.setItem(KEY,JSON.stringify(st))}catch(x){}if(dbRef&&synced)dbRef.set(JSON.parse(JSON.stringify(st))).catch(()=>{});refresh();renderProgress("data")}else{b.dataset.sure="1";b.textContent="Tap again to erase everything";b.classList.add("bad")}});
}
