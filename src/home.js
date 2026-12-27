// ---------- v38 Home + 4 tabs (Mitchell picked option E: TX8 olive, light, filled Continue card) ----------
P.rev="M21 12a9 9 0 1 1-3-6.7M21 4v5h-5";
TABS.length=0;TABS.push(["today","Home","home"],["learn","Learn","book"],["practise","Practise","target"],["progress","Progress","chart"]);
const TABOF={lesson:"learn",scenarios:"practise",tools:"practise",game:"practise"};
tabs=function(){const due=dueList().length,v0=view(),v=TABOF[v0]||v0;const h=TABS.map(([k,l,i])=>`<a href="#${k}" aria-current="${v===k?"page":"false"}">${ic(i)}<span>${l}</span>${k==="today"&&due?`<span class="n">${due}</span>`:""}</a>`),g=`<a class="tgame" href="#job" aria-label="Pick a game"><i>${ic("truck")}</i><span>Game</span></a>`;$("#tabs1").innerHTML=h.join("")+g;$("#tabs2").innerHTML=h.slice(0,2).join("")+g+h.slice(2).join("")};
const TMU=()=>CUS("tm");
const cSub=(n,ks)=>n||ks.some(k=>tInfo(k).n)?`${n} of ${ks.length} topics complete`:"Not started";
const cPct=us=>us.length?Math.round(us.reduce((a,mi)=>a+uProg(mi),0)/us.length):0;
// Continue where you left off: the last topic you opened (lesson, video, check or topic page); if that one is complete, the next unfinished topic after it in the same course
const hTouch=k=>{if(!k||!TOPA.includes(k))return;st.lastK={k,at:Date.now()};st.tch=st.tch||{};st.tch[k]=Date.now();save()};
{const _oL=openLesson;openLesson=function(k,a){hTouch(k);return _oL(k,a)}}
{const _vO=vOpen;vOpen=function(k){hTouch(k);return _vO(k)}}
{const _sC=startCheck;startCheck=function(k){hTouch(k);return _sC(k)}}
{const _lT=learnTopic;learnTopic=function(k){hTouch(k);return _lT(k)}}
const hCourse=k=>CKEYS(CK(MODI(k)));
function hNext(){const lk=st.lastK&&st.lastK.k;
 if(lk&&TOPA.includes(lk)){if(tInfo(lk).base<100)return lk;const L=hCourse(lk),i=L.indexOf(lk),nx=L.slice(i+1).concat(L.slice(0,i)).find(t=>tInfo(t).base<100);if(nx)return nx}
 let k=nextTopic();if(!k)k=CKEYS("neb").concat(CKEYS("adr")).find(t=>tInfo(t).base<100);return k||null}
const hGap=k=>{const L=hCourse(k),i=L.indexOf(k);return L.slice(0,i).filter(t=>tInfo(t).base<100)};
function hCont(k){
 const mi=MODI(k),p=PATH[mi],i=tInfo(k),l=st.learn[k]||{},cur=i.s.findIndex(x=>!x[1]),lab=i.s.map(x=>STLB(x[0]));
 const chips=i.s.map((x,n)=>`<span class="hstep${x[1]?" ok":n===cur?" now":""}">${x[1]?ic("check"):n===cur?ic("play"):`<em>${n+1}</em>`}${lab[n]}</span>`).join("");
 const btn=!l.r?`<a class="btn wide" href="#lesson/${k}">${ic("book")}Read the lesson</a>`
  :hasVid(k)&&!vWatched(k)?`<button class="btn wide" type="button" data-vid="${k}">${ic("play")}Watch the video · ${vidMins(k)} min</button>`
  :!l.d||!PRTK[k]?`<button class="btn wide" type="button" id="hchk">${ic("target")}Take the check · 80% to pass</button>`:`<a class="btn wide" href="#practise/pr/${PRTK[k]}">${ic("wrench")}Do the practical</a>`;
 return `<section class="card hcont ${MC(k)}" aria-label="Continue">
 <p class="heb">Continue · ${esc(ULAB(mi))} · Topic ${p.k.indexOf(k)+1} of ${p.k.length}</p>
 <div><h2 class="hct">${esc(T[k])}</h2><p class="hcs">${esc(p.m)}</p></div>
 <div class="hsteps${i.s.length===2?" s2":i.s.length===4?" s4":""}">${chips}</div>${btn}
 <a class="hcl" href="#learn/${k}">Open the topic page${ic("arrow")}</a>${(()=>{const g=hGap(k);if(!g.length)return "";const t=g[0],m=tInfo(t).s.find(x=>!x[1]);return `<a class="hgap" href="${tHref(t)}">${ic("alert")}<span><b>${g.length===1?"1 earlier topic":g.length+" earlier topics"} not finished.</b> ${esc(T[t])}: ${esc(m[0].toLowerCase())}.</span></a>`})()}</section>`}
/* Home = the launch pad (Mitchell: "where I come to jump straight into training"): continue, today's training,
   everything started but not finished, things to refresh, then courses and exam dates. */
const hNx=k=>{const l=st.learn[k]||{};return !l.r?["book","Lesson",`href="#lesson/${k}"`,"read the lesson"]:hasVid(k)&&!vWatched(k)?["play","Video",`data-vid="${k}"`,"watch the video"]:!l.d?["target","Check",`data-hck="${k}"`,"take the check"]:PRTK[k]&&(st.pr||{})[PRTK[k]]==null?["wrench","Practical",`href="#practise/pr/${PRTK[k]}"`,"do the practical"]:["arrow","Open",`href="#learn/${k}"`,"open the topic"]};
const hBtn=(k,cls)=>{const n=hNx(k),tag=n[2].startsWith("href")?"a":"button";return `<${tag} class="btn sm ${cls||""}" ${tag==="button"?'type="button" ':""}${n[2]}>${ic(n[0])}${n[1]}</${tag}>`};
const hCrs=k=>CRSS&&CRSS[CK(MODI(k))]||"TM CPC";
function hStarted(skip){const tch=st.tch||{};
 return TOPA.filter(k=>k!==skip&&(()=>{const i=tInfo(k);return i.n>0&&i.base<100})()).sort((a,b)=>(tch[b]||0)-(tch[a]||0)||TOPA.indexOf(a)-TOPA.indexOf(b))}
function hFresh(){const out=[],seen=new Set();
 TOPA.filter(k=>tInfo(k).fade).forEach(k=>{seen.add(k);out.push({k,t:"Recap due",d:`Done ${Math.floor(tInfo(k).age/7)} weeks ago · 8 questions put it back to 100%`,b:`<button class="btn sm line" type="button" data-hrc="${k}">${ic("rev")}Recap</button>`})});
 TOPA.filter(k=>{const l=st.learn[k]||{};return !seen.has(k)&&!l.d&&l.b!=null&&l.b<80}).forEach(k=>{seen.add(k);out.push({k,t:"Check not passed",d:`Best ${st.learn[k].b}% · you need 80%`,b:`<button class="btn sm line" type="button" data-hck="${k}">${ic("target")}Retake</button>`})});
 TOPA.filter(k=>!seen.has(k)&&tInfo(k).base===100&&Q.some(q=>q.t===k&&st.q[q.id])).map(k=>[k,ready(k)]).filter(x=>x[1]<60).sort((a,b)=>a[1]-b[1]).slice(0,4).forEach(([k,r])=>out.push({k,t:"Memory fading",d:`Memory ${r}% · a 20-question practice firms it up`,b:`<button class="btn sm line" type="button" data-hpq="${k}">${ic("bolt")}Practise</button>`}));
 return out}
function hWarm(){const d0=today(),studied=new Set(TOPA.filter(k=>(st.learn[k]||{}).r));
 const pool=Q.filter(q=>studied.has(q.t)&&!(st.q[q.id]&&st.q[q.id][1]<=d0));
 const deck=shuffle(pool).sort((a,b)=>strength(a.id)-strength(b.id)).slice(0,30);
 if(!deck.length)return;session(shuffle(deck).slice(0,5),{mode:"quiz",label:"Warm-up",back:"today",title:"Warm-up done",again:["Another 5",hWarm]})}
renderToday=function(){
 const due=dueList(),nl=Math.max(0,st.set.np-newToday()),nw=pickNew(nl),tot=due.length+nw.length,d0=today(),hr=new Date().getHours();
 const hi=hr<12?"Good morning":hr<18?"Good afternoon":"Good evening",nk=hNext(),tomorrow=Q.filter(q=>{const e=st.q[q.id];return e&&e[1]===d0+1}).length;
 const tm=TMU(),tmDone=TOP.filter(k=>tInfo(k).base===100).length,nbT=NEBU.flatMap(i=>PATH[i].k),nbDone=nbT.filter(k=>tInfo(k).base===100).length;
 const date=dayDate(d0).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});
 const x=xpDay(d0),g=st.set.goal;
 const crow=(t,pc,sub,h)=>`<a class="hcrow" href="${h}"><span class="hcr1"><b>${t}</b><span>${pc}%</span></span><span class="hbar"><i style="width:${pc}%"></i></span><span class="hcr2">${sub}</span></a>`;
 const studied=TOPA.some(k=>(st.learn[k]||{}).r),ku=nk?MODI(nk)+1:0,kfN=nk?KF.filter(r=>kfUnit(r[0])===ku).length:0;
 const started=hStarted(nk),SHOW=4,fresh=hFresh();
 const srow=k=>{const i=tInfo(k),mi=MODI(k),n=hNx(k);return `<li class="hli ${MC(k)}"><a class="hlt" href="#learn/${k}"><b>${esc(T[k])}</b><span>${esc(hCrs(k))} · ${esc(ULAB(mi))} · ${i.n} of ${i.s.length} steps · next: ${n[3]}</span><span class="hdots">${i.s.map(s=>`<i class="${s[1]?"ok":""}"></i>`).join("")}</span></a>${hBtn(k,"line")}</li>`};
 $("#v-today").innerHTML=`<div class="home">
 <div class="hhead"><p class="hdate">${esc(date)}</p><h1 class="hh1">${hi}</h1>
 <div class="hstat"><span>${ic("rev")}<b>${due.length}</b> due today</span><span>${ic("bolt")}<b>${x}</b>of ${g} XP</span>${(()=>{if(typeof exdGet!=="function")return "";const D=exdGet(),n=Object.entries(D).map(([c,v])=>[c,exdDays(v)]).filter(e=>e[1]!=null&&e[1]>=0).sort((a,b)=>a[1]-b[1])[0];return n?`<span>${ic("flag")}${esc((CRSS[n[0]]||"TM CPC"))} exam in <b>${n[1]}</b>d</span>`:""})()}</div></div>
 <div class="hcols"><div class="stack">
 ${nk?hCont(nk):`<section class="card hcont"><p class="heb">All topics complete</p><h2 class="hct">Every lesson, video and check is done</h2><p class="hcs">Keep revising, sit mock exams and try the practicals.</p><a class="btn wide" href="#practise">${ic("target")}Go to Practise</a></section>`}
 <section class="card htrain"><h2 class="h3">Today's training</h2><ul class="htl">
  <li><span class="hri">${ic("rev")}</span><span class="hrt"><b>${tot?`Revise ${tot} question${tot===1?"":"s"}`:"Revision done for today"}</b><span>${tot?`${due.length?`${due.length} due from topics you've studied`:"Nothing due"}${nw.length?`, ${nw.length} new`:""} · about ${Math.max(1,Math.round(tot*.6))} min`:tomorrow?`${tomorrow} come back tomorrow`:"Nothing due tomorrow either"}</span></span>${tot?`<button class="btn sm" type="button" id="tgo">${ic("play")}Start</button>`:`<span class="hok">${ic("check")}</span>`}</li>
  ${studied?`<li><span class="hri">${ic("bolt")}</span><span class="hrt"><b>Warm-up · 5 questions</b><span>Quick refresher from topics you've already read · 2 min</span></span><button class="btn sm line" type="button" id="hwarm">Go</button></li>`:""}
  ${kfN?`<li><span class="hri">${ic("hash")}</span><span class="hrt"><b>Key figures · ${esc(ULAB(ku-1))}</b><span>Fast-fire limits, fees and deadlines from the unit you're on</span></span><a class="btn sm line" href="#learn/f${ku}">Go</a></li>`:""}
 </ul></section>
 ${started.length?`<section class="card hstart"><div class="hch"><h2 class="h3">Started, not finished</h2><span class="hcnt">${started.length}</span></div><ul class="hlist">${started.slice(0,SHOW).map(srow).join("")}</ul>${started.length>SHOW?`<details class="hmorel"><summary>Show ${started.length-SHOW} more</summary><ul class="hlist">${started.slice(SHOW).map(srow).join("")}</ul></details>`:""}</section>`:""}
 </div><div class="stack">
 ${fresh.length?`<section class="card hfresh"><div class="hch"><h2 class="h3">Keep it fresh</h2><span class="hcnt">${fresh.length}</span></div><ul class="hlist">${fresh.slice(0,5).map(f=>`<li class="hli ${MC(f.k)}"><a class="hlt" href="#learn/${f.k}"><b>${esc(T[f.k])}</b><span><em>${f.t}</em> · ${esc(f.d)}</span></a>${f.b}</li>`).join("")}</ul>${fresh.length>5?`<details class="hmorel"><summary>Show ${fresh.length-5} more</summary><ul class="hlist">${fresh.slice(5).map(f=>`<li class="hli ${MC(f.k)}"><a class="hlt" href="#learn/${f.k}"><b>${esc(T[f.k])}</b><span><em>${f.t}</em> · ${esc(f.d)}</span></a>${f.b}</li>`).join("")}</ul></details>`:""}</section>`:""}
 <section class="card hcourses"><div class="hch"><h2 class="h3">Your courses</h2><a href="#learn">All units</a></div>
 ${crow("Transport Manager CPC",cPct(tm),`${tmDone} of ${TOP.length} topics complete`,"#learn/tm")}
 ${NEBU.length?crow("NEBOSH General Certificate",cPct(NEBU),cSub(nbDone,nbT),"#learn/neb"):""}
 ${ADRU.length?(()=>{const aT=CKEYS("adr"),aD=aT.filter(k=>tInfo(k).base===100).length;return crow("ADR dangerous goods driver",cPct(ADRU),cSub(aD,aT),"#learn/adr")})():""}
 ${DGU.length?(()=>{const gT=CKEYS("dgsa"),gD=gT.filter(k=>tInfo(k).base===100).length;return crow("DGSA safety adviser",cPct(DGU),cSub(gD,gT),"#learn/dgsa")})():""}
 ${P2U.length?(()=>{const pT=CKEYS("p2"),pD=pT.filter(k=>tInfo(k).base===100).length;return crow("PRINCE2 Foundation",cPct(P2U),cSub(pD,pT),"#learn/p2")})():""}</section>
 <a class="tjent" href="idle/" style="background-image:url(job/yard_l.webp?v=2)"><small>New</small><b>The Yard</b><span>Start with one van and build a haulage firm. It keeps earning while you're away.</span></a>
 <a class="tjent" href="#job" style="background-image:url(job/title_l.webp?v=1)"><b>The Job</b><span>Your first week as a transport manager. Then DVSA come to visit, and then there's the public inquiry.</span></a>
 <a class="card hrow hgame" href="#game"><span class="hri">${ic("truck")}</span><span class="hrt"><b>Put it into practice</b><span>Transport Boss: run your own haulage firm with what you've learned.</span></span>${ic("arrow")}</a>
 </div></div></div>`;
 const V=$("#v-today");
 const tg=$("#tgo");if(tg)tg.addEventListener("click",startToday);
 const hw=$("#hwarm");if(hw)hw.addEventListener("click",hWarm);
 const hc=$("#hchk");if(hc&&nk)hc.addEventListener("click",()=>startCheck(nk));
 V.querySelectorAll("[data-hck]").forEach(b=>b.addEventListener("click",()=>startCheck(b.dataset.hck)));
 V.querySelectorAll("[data-hrc]").forEach(b=>b.addEventListener("click",()=>{hTouch(b.dataset.hrc);topicRecap(b.dataset.hrc)}));
 V.querySelectorAll("[data-hpq]").forEach(b=>b.addEventListener("click",()=>{hTouch(b.dataset.hpq);topicQuiz(b.dataset.hpq,"today")}));
};
// Progress: daily settings and personal plan move here from the old Daily page
{const _rPr=renderProgress;renderProgress=function(sub){_rPr(sub);if(sub)return;const V=$("#v-progress"),s=V&&V.querySelector(".stack");if(!s)return;const g=st.set.goal;
 s.insertAdjacentHTML("beforeend",`${typeof planCard==="function"?planCard():""}<div class="card"><h2 class="h3">Daily settings</h2><label class="small" for="goal" style="display:block;margin-top:10px">Daily XP goal</label><select id="goal" style="width:100%;margin-top:6px">${[[30,"30 XP · casual"],[50,"50 XP · regular"],[100,"100 XP · serious"],[150,"150 XP · intense"]].map(([v,l])=>`<option value="${v}"${g===v?" selected":""}>${l}</option>`).join("")}</select><label class="small" for="np" style="display:block;margin-top:12px">New questions a day</label><select id="np" style="width:100%;margin-top:6px">${[[5,"5 · light"],[10,"10 · steady"],[20,"20 · intensive"],[40,"40 · cramming"]].map(([v,l])=>`<option value="${v}"${st.set.np===v?" selected":""}>${l}</option>`).join("")}</select>
 <details class="more"><summary>${ic("info")}How XP and revision work</summary><p class="small mt8">Each question comes back at growing gaps: 1 day, 3, 7, 16, 35, then 70. If you knew it, the gap grows. A guess or a miss brings it back tomorrow. You earn 10 XP for answers you knew, 6 for guesses and 2 for misses, plus bonuses for passing topic checks and reading lessons.</p></details></div>`);
 $("#goal").addEventListener("change",e=>{st.set.goal=+e.target.value;st.set.su=Date.now();save();refresh()});
 $("#np").addEventListener("change",e=>{st.set.np=+e.target.value;st.set.su=Date.now();save()})}}
// Practise: scenarios, tools and the game live here now
{const _rPh=renderPractise;renderPractise=function(sub){_rPh(sub);if(sub)return;const V=$("#v-practise"),s=V&&V.querySelector(".stack");if(!s||s.querySelector(".hmore"))return;
 s.insertAdjacentHTML("beforeend",`<div class="hmore"><h2 class="h3">More ways to practise</h2><div class="mt8">${HUB([
  {h:"scenarios",c:"var(--purple)",i:"clock",t:"Scenarios",d:"Short real-world situations: is it legal, what do you do?"},
  {h:"tools",c:"var(--rest)",i:"wrench",t:"Tools and plans",d:"Calculators, checklists, your exam plan and your plan to February 2028"},
  {h:"job",c:"var(--green)",i:"doc",t:"The Job",d:"Your first day as a transport manager, minute by minute"},
  {h:"game",c:"var(--green)",i:"truck",t:"Run your own firm",d:"Transport Boss: build a haulage firm using everything you've learned"}])}</div></div>`)}}
// flashcards carry the colour of the question's unit
{const _rC=renderC;renderC=function(){_rC();const f=$("#flash"),q=cdeck&&cdeck[ci];if(!f||!q)return;f.className=f.className.replace(/\bm\d+\b/g,"").trim()+" "+MC(q.t)}}
