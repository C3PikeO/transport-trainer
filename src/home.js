// ---------- v38 Home + 4 tabs (Mitchell picked option E: TX8 olive, light, filled Continue card) ----------
P.rev="M21 12a9 9 0 1 1-3-6.7M21 4v5h-5";
TABS.length=0;TABS.push(["today","Home","home"],["learn","Learn","book"],["practise","Practise","target"],["progress","Progress","chart"]);
const TABOF={lesson:"learn",scenarios:"practise",tools:"practise",game:"practise"};
tabs=function(){const due=dueList().length,v0=view(),v=TABOF[v0]||v0;const h=TABS.map(([k,l,i])=>`<a href="#${k}" aria-current="${v===k?"page":"false"}">${ic(i)}<span>${l}</span>${k==="today"&&due?`<span class="n">${due}</span>`:""}</a>`).join("");$("#tabs1").innerHTML=h;$("#tabs2").innerHTML=h};
const TMU=()=>CUS("tm");
const cPct=us=>us.length?Math.round(us.reduce((a,mi)=>a+uProg(mi),0)/us.length):0;
// Continue where you left off: the last topic you opened (lesson, video, check or topic page); if that one is complete, the next unfinished topic after it in the same course
const hTouch=k=>{if(!k||!TOPA.includes(k))return;st.lastK={k,at:Date.now()};save()};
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
renderToday=function(){
 const due=dueList(),nl=Math.max(0,st.set.np-newToday()),nw=pickNew(nl),tot=due.length+nw.length,d0=today(),hr=new Date().getHours();
 const hi=hr<12?"Good morning":hr<18?"Good afternoon":"Good evening",nk=hNext(),tomorrow=Q.filter(q=>{const e=st.q[q.id];return e&&e[1]===d0+1}).length;
 const fade=TOPA.filter(k=>tInfo(k).fade),tm=TMU(),tmDone=TOP.filter(k=>tInfo(k).base===100).length,nbT=NEBU.flatMap(i=>PATH[i].k),nbDone=nbT.filter(k=>tInfo(k).base===100).length;
 const date=dayDate(d0).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});
 const crow=(t,pc,sub,h)=>`<a class="hcrow" href="${h}"><span class="hcr1"><b>${t}</b><span>${pc}%</span></span><span class="hbar"><i style="width:${pc}%"></i></span><span class="hcr2">${sub}</span></a>`;
 const ec=typeof examCard==="function"?examCard():"";
 $("#v-today").innerHTML=`<div class="home">
 <div class="hhead"><p class="hdate">${esc(date)}</p><h1 class="hh1">${hi}</h1></div>
 <div class="hcols"><div class="stack">
 ${nk?hCont(nk):`<section class="card hcont"><p class="heb">All topics complete</p><h2 class="hct">Every lesson, video and check is done</h2><p class="hcs">Keep revising, sit mock exams and try the practicals.</p><a class="btn wide" href="#practise">${ic("target")}Go to Practise</a></section>`}
 <section class="card hrow"><span class="hri">${ic("rev")}</span><span class="hrt"><b>${tot?`Revise ${tot} question${tot===1?"":"s"}`:"Revision done for today"}</b><span>${tot?`${due.length?`${due.length} from topics you've done`:"No reviews due"}${nw.length?`, ${nw.length} new`:""}. About ${Math.max(1,Math.round(tot*.6))} min.`:`${tomorrow} question${tomorrow===1?"":"s"} come back tomorrow.`}</span></span>${tot?`<button class="btn sm" type="button" id="tgo">Start</button>`:""}</section>
 ${fade.length?`<section class="card hrow"><span class="hri">${ic("clock")}</span><span class="hrt"><b>Recap due: ${esc(T[fade[0]])}</b><span>${fade.length>1?`And ${fade.length-1} more topic${fade.length>2?"s":""}. `:""}8 quick questions put it back to 100%.</span></span><a class="btn sm line" href="#learn/${fade[0]}">Recap</a></section>`:""}
 </div><div class="stack">
 <section class="card hcourses"><div class="hch"><h2 class="h3">Your courses</h2><a href="#learn">All units</a></div>
 ${crow("Transport Manager CPC",cPct(tm),`${tmDone} of ${TOP.length} topics complete`,"#learn/tm")}
 ${NEBU.length?crow("NEBOSH General Certificate",cPct(NEBU),nbDone?`${nbDone} of ${nbT.length} topics complete`:"Not started","#learn/neb"):""}
 ${ADRU.length?(()=>{const aT=CKEYS("adr"),aD=aT.filter(k=>tInfo(k).base===100).length;return crow("ADR dangerous goods driver",cPct(ADRU),aD?`${aD} of ${aT.length} topics complete`:"Not started","#learn/adr")})():""}
 ${DGU.length?(()=>{const gT=CKEYS("dgsa"),gD=gT.filter(k=>tInfo(k).base===100).length;return crow("DGSA safety adviser",cPct(DGU),gD?`${gD} of ${gT.length} topics complete`:"Not started","#learn/dgsa")})():""}
 ${P2U.length?(()=>{const pT=CKEYS("p2"),pD=pT.filter(k=>tInfo(k).base===100).length;return crow("PRINCE2 Foundation",cPct(P2U),pD?`${pD} of ${pT.length} topics complete`:"Not started","#learn/p2")})():""}</section>
 ${ec}
 <a class="card hrow hgame" href="#game"><span class="hri">${ic("truck")}</span><span class="hrt"><b>Put it into practice</b><span>Transport Boss: run your own haulage firm with what you've learned.</span></span>${ic("arrow")}</a>
 </div></div></div>`;
 const tg=$("#tgo");if(tg)tg.addEventListener("click",startToday);
 const hc=$("#hchk");if(hc&&nk)hc.addEventListener("click",()=>startCheck(nk));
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
  {h:"game",c:"var(--green)",i:"truck",t:"Transport Boss",d:"Run your own haulage firm using everything you've learned"}])}</div></div>`)}}
// flashcards carry the colour of the question's unit
{const _rC=renderC;renderC=function(){_rC();const f=$("#flash"),q=cdeck&&cdeck[ci];if(!f||!q)return;f.className=f.className.replace(/\bm\d+\b/g,"").trim()+" "+MC(q.t)}}
