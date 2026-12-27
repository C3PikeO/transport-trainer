// ===================== Exam plan (Dec 2026, Mitchell: work to my exam dates) =====================
// Works out a daily number of topic steps from the exam dates (tt_exd) and puts the most urgent course first.
// Steps = lesson, video, check (and practical) of every topic in a course that has a date. PLR = days kept free before each exam for mocks.
// tt_plan (this device): {d, s:{course: steps done at the start of today}, b:{d0, r, n0, sig}} b = when this plan started, its pace and the steps done then.
const PLR={tm:14,adr:5,neb:7,dgsa:10,p2:7};
st.set=Object.assign({pl:1,pd:7},st.set);
const plGet=()=>{try{return JSON.parse(localStorage.getItem("tt_plan")||"null")||{}}catch(e){return {}}},plPut=o=>{try{localStorage.setItem("tt_plan",JSON.stringify(o))}catch(e){}};
const plCnt=c=>CKEYS(c).reduce((a,k)=>{try{const i=tInfo(k);return[a[0]+i.n,a[1]+i.s.length]}catch(e){return a}},[0,0]);
const plEff=(days)=>Math.max(1,Math.floor(days*st.set.pd/7));
function plState(){
 const D=exdGet(),d=today(),P0=plGet();
 const C=CRSX.map(c=>c[0]).map(c=>({c,days:exdDays(D[c]),date:D[c]})).filter(x=>x.days!=null&&x.days>=0&&CKEYS(x.c).length).sort((a,b)=>a.days-b.days);
 C.forEach(x=>{const n=plCnt(x.c);x.n=n[0];x.tot=n[1];x.left=x.tot-x.n;x.free=Math.min(PLR[x.c]||7,Math.floor(x.days/3));x.study=x.days-x.free});
 if(P0.d!==d||!P0.s){P0.d=d;P0.s={}}
 C.forEach(x=>{if(P0.s[x.c]==null)P0.s[x.c]=x.n;x.today=Math.max(0,x.n-P0.s[x.c]);x.left0=x.left+x.today});
 const on=!!st.set.pl&&C.length>0;let cum=0,r=0;C.forEach(x=>{cum+=x.left0;x.cum=cum;r=Math.max(r,cum/plEff(Math.max(1,x.study)))});
 const need=Math.min(cum,Math.ceil(r-1e-6)),done=C.reduce((a,x)=>a+x.today,0),n=C.reduce((a,x)=>a+x.n,0);
 const sig=C.map(x=>x.c+x.date).join()+"|"+st.set.pd;
 if(!P0.b||P0.b.sig!==sig)P0.b={d0:d,r,n0:n-done,sig};
 plPut(P0);
 const diff=(n-P0.b.n0)-P0.b.r*(d-P0.b.d0)*st.set.pd/7;/* days before today, at the pace the plan started with */
 C.forEach(x=>{x.fin=x.left0?Math.max(0,Math.ceil(x.cum/Math.max(r,.01)*7/st.set.pd)-1):0;x.spare=Math.max(0,x.days-x.fin-1)});
 return{C,on,r,need,done,left:cum-done,diff,new:P0.b.d0===d}}
const plToday=()=>{try{const p=plState();return p.on&&p.need?p.need:0}catch(e){return 0}};
const plTop=()=>{if(!st.set.pl)return null;try{const x=plState().C.find(x=>x.left>0);return x?x.c:null}catch(e){return null}};
// the Continue card follows the plan: carry on in the most urgent course
{const _h=hNext;hNext=function(){const c=plTop();if(!c)return _h();const L=CKEYS(c),lk=st.lastK&&st.lastK.k;if(L.includes(lk)){const k=_h();if(L.includes(k))return k}return L.find(k=>tInfo(k).base<100)||_h()}}
const plNm=c=>CRSS[c]||"Transport Manager";
const plDt=(n,o)=>dayDate(today()+n).toLocaleDateString("en-GB",o||{day:"numeric",month:"short"});
const plS=(n,w)=>`${n} ${w}${n===1?"":"s"}`;
// exam practice to do once the topics are finished
function plMock(c){const ex=st.ex||[],P=[];
 if(c==="tm"){const m=ex.filter(x=>x.n===40&&x.s>=28).length,p=P2.filter(p=>[0,1,2].reduce((s,i)=>s+((st.p2||{})[p.id+i]||0),0)>=30).length,dr=typeof PD!=="undefined"?PD.filter(x=>((st.p2d||{})[x.k]||{}).b>=70).length:0;
  P.push(["Paper 1 mocks passed",Math.min(3,m),3,"practise"],["Paper 2 drills at 70% or more",dr,3,"practise/p2d"],["Paper 2 papers passed",Math.min(6,p),6,"practise/p2"])}
 else if(c==="adr")P.push(["Module tests passed",ADRM.filter(m=>ex.some(x=>x.m==="ADR "+m[1]+" practice test"&&x.s>=m[5])).length,ADRM.length,"practise/adrm"]);
 else if(c==="p2")P.push(["Mock exams passed",Math.min(3,ex.filter(x=>x.m==="PRINCE2 Foundation mock"&&x.s>=36).length),3,"practise/p2f"]);
 else if(c==="neb")P.push(["Practice scenarios started",new Set(Object.keys(st.nb||{}).map(k=>k[0])).size,3,"practise/neb"]);
 else if(c==="dgsa")P.push(["Case studies marked",Math.min(4,Object.keys(st.dgc||{}).length),4,"practise/dgcs"]);
 return P}
function plPill(p){if(!p.left)return["ok","Topics done"];if(p.new)return["new","Starts today"];if(p.diff<=-1)return["bad",`${plS(Math.floor(-p.diff),"step")} behind`];if(p.diff>=1)return["ok",`${plS(Math.floor(p.diff),"step")} ahead`];return["ok","On track"]}
function plForm(){const D=exdGet();return `<div class="cxexf plf" hidden>${CRSX.map(c=>`<label class="cxexr"><span>${esc(CXN(c[0]))}</span><input type="date" data-exd="${c[0]}" value="${esc(D[c[0]]||"")}"></label>`).join("")}
 <label class="cxexr"><span>Days you study each week</span><select id="plpd">${[7,6,5,4].map(v=>`<option value="${v}"${v===st.set.pd?" selected":""}>${v} days</option>`).join("")}</select></label>
 <label class="cxexr plck"><span>Let the plan choose what's next on Home</span><input type="checkbox" id="plon"${st.set.pl?" checked":""}></label>
 <p class="small">Clear a date to take that course out of the plan. DGSA sittings in 2027: 4 Mar, 10 Jun, 9 Sep and 25 Nov. Dates are kept on this device.</p></div>`}
function plCard(){const p=plState(),head=(x)=>`<div class="hch"><h2 class="h3">Your exam plan</h2>${x||""}</div>`;
 if(!p.C.length)return `<section class="card hplan">${head()}<p class="small mt8">Add the date of an exam and I'll work out how much to do each day.</p><button class="lnk pled" type="button">Add a date</button>${plForm()}</section>`;
 const [cl,tx]=plPill(p),n1=p.C.find(x=>x.left>0),all=p.C.filter(x=>x.left>0);
 const say=!p.left?`<b>Every topic is done.</b> Now it's exam practice.`:p.r>6?`<b>${p.need} steps a day.</b> That's a lot. Move a date if you can, or study more days.`:`<b>${plS(p.need,"step")} a day</b> finishes ${all.length>1?(all.length===2?"both courses":`all ${all.length} courses`):"the topics"} in time${p.diff<=-1?`. That includes catching up`:""}.`;
 return `<section class="card hplan" aria-label="Your exam plan">${head(st.set.pl?`<span class="plpill ${cl}">${tx}</span>`:`<span class="plpill new">Off</span>`)}
 <p class="plsay">${say}</p>
 <ul class="pll">${p.C.map(x=>`<li><div class="pl1"><b>${esc(plNm(x.c))}</b><span>${x.days?`<b>${x.days}</b> day${x.days===1?"":"s"}`:"<b>Today</b>"}</span></div><span class="hbar"><i style="width:${Math.round(x.n/x.tot*100)}%"></i></span><p>${x.left?`${x===n1?"First: ":""}${plS(x.left,"step")} left. Done by ${plDt(x.fin)}${x.spare?`, with ${plS(x.spare,"day")} spare`:""}`:"All topics done"} · exam ${plDt(x.days,{weekday:"short",day:"numeric",month:"short"})}</p></li>`).join("")}</ul>
 <details class="hmorel"${p.C.some(x=>!x.left&&x.days<60||x.days<=x.free+3)?" open":""}><summary>Exam practice before the day</summary><ul class="plm">${p.C.flatMap(x=>plMock(x.c).map(m=>`<li class="${m[1]>=m[2]?"ok":""}"><a href="#${m[3]}">${esc(plNm(x.c))}: ${m[0].toLowerCase().replace("paper","Paper")}</a><b>${m[1]} of ${m[2]}</b></li>`)).join("")}</ul></details>
 <div class="plb"><a class="lnk" href="#tools/exam">Week by week</a><button class="lnk pled" type="button">Change dates</button></div>${plForm()}</section>`}
function plWire(V){const c=V.querySelector(".hplan");if(!c)return;const f=c.querySelector(".plf");
 const re=()=>{renderToday();const g=document.querySelector("#v-today .plf"),b=document.querySelector("#v-today .pled");if(g){g.hidden=false;b.textContent="Done"}};
 c.querySelectorAll(".pled").forEach(b=>b.addEventListener("click",()=>{f.hidden=!f.hidden;b.textContent=f.hidden?"Change dates":"Done"}));
 c.querySelectorAll("[data-exd]").forEach(i=>i.addEventListener("change",()=>{exdSet(i.dataset.exd,i.value);re()}));
 c.querySelector("#plpd").addEventListener("change",e=>{st.set.pd=+e.target.value;st.set.su=Date.now();save();re()});
 c.querySelector("#plon").addEventListener("change",e=>{st.set.pl=e.target.checked?1:0;st.set.su=Date.now();save();re()})}
{const _rT=renderToday;renderToday=function(){_rT.apply(this,arguments);const V=$("#v-today");if(!V||V.querySelector(".hplan"))return;const h=V.querySelector(".hcont");if(!h)return;
 h.insertAdjacentHTML("afterend",plCard());plWire(V);
 const c=plTop(),e=h.querySelector(".heb");if(c&&e){const x=plState().C.find(y=>y.c===c);if(x&&hNext()&&CKEYS(c).includes(hNext()))e.insertAdjacentHTML("afterend",`<p class="plwhy">${ic("flag")}${esc(plNm(c))} is your next exam, ${x.days?`in ${plS(x.days,"day")}`:"today"}</p>`)}}}
try{plState()}catch(e){}/* start the day's count at load */

// ---------- the exam plan page: week by week from today, other jobs, MDR training-day previews ----------
// weeks are worked out from the steps left, so they move when you do more or less
function plWeeks(){const p=plState(),out=[];if(!p.C.length)return out;const Q0=p.C.flatMap(x=>CKEYS(x.c).map(k=>({k,c:x.c,n:tInfo(k).s.length-tInfo(k).n})).filter(y=>y.n>0));
 const d0=today(),dow=(dayDate(d0).getDay()+6)%7;let s=-dow,q=Q0.slice(),carry=0,first=1;const per=Math.max(p.r,.01)*st.set.pd,last=p.C[p.C.length-1].days;
 while(s<=last&&out.length<60){const w={s,e:s+6,k:[],x:[]};let cap=carry+(first?Math.max(p.r*(7-dow)*st.set.pd/7-p.done,0):per);first=0;while(q.length&&cap>=q[0].n*.5){const y=q.shift();cap-=y.n;w.k.push(y)}carry=q.length?cap:0;
  p.C.forEach(x=>{if(x.days>=s&&x.days<=s+6)w.x.push(x);w[x.c]=x.left===0||!q.some(y=>y.c===x.c)});if(!q.length||!w.k.length)w.m=p.C.filter(x=>x.days>=Math.max(0,s)&&w[x.c]).map(x=>x.c);out.push(w);s+=7}
 return out}
const PLJOB=EWK.flatMap((w,i)=>w[3].map((t,j)=>({id:"ew"+i+"-x"+j,t,d:w[0]}))).filter(x=>!/^(Read the six|Paper [12]|Weak spots|Do one quick|Short case|Prepare RHCS|Exam sums|Readiness)/.test(x.t));
{const T0=TOOLS.find(t=>t.id==="exam");if(T0)Object.assign(T0,{n:"Exam plan, week by week",d:"What to finish each week for your exam dates, other jobs to tick off, and a preview for each MDR training day."})}
TP.exam={html:()=>`<div class="segtabs" id="exm"><button type="button" data-v="w" aria-pressed="true">Week by week</button><button type="button" data-v="j" aria-pressed="false">Other jobs</button><button type="button" data-v="m" aria-pressed="false">MDR previews</button></div><div id="exl" class="mt"></div>`,
 init(){let v="w";const draw=()=>{const t=TODAY(),d=tv.plan||{};
   if(v==="w"){const W=plWeeks(),p=plState();$("#exl").innerHTML=!W.length?`<p class="small">Add an exam date on Home and the weeks appear here.</p>`:`<p class="small">Worked out from the steps you have left, at about ${plS(p.need,"step")} a day. It updates as you go, so there's nothing to tick.</p>`+W.map((w,i)=>`<section class="psec plw${i?"":" now"}"><div class="psh"><h3 class="h3">${plDt(w.s,{weekday:"short",day:"numeric",month:"short"})}${i?"":' <span class="tag">This week</span>'}</h3></div>
    ${w.x.map(x=>`<p class="plx">${ic("flag")}<span><b>${esc(EXDN[x.c])}</b><br>${plDt(x.days,{weekday:"long",day:"numeric",month:"long"})}</span></p>`).join("")}
    ${w.k.length?`<ul class="plk">${w.k.map(y=>`<li class="${MC(y.k)}"><a href="#learn/${y.k}"><b>${esc(T[y.k])}</b><span>${esc(plNm(y.c))} · ${plS(y.n,"step")}</span></a></li>`).join("")}</ul>`:""}
    ${(w.m||[]).filter(c=>plMock(c).length).map(c=>`<p class="small mt8">${esc(plNm(c))} exam practice: ${plMock(c).map(m=>`<a class="plink" href="#${m[3]}">${m[0].replace(/ (passed|at 70% or more|marked|started)$/,"")}</a>`).join(", ")}</p>`).join("")}</section>`).join("")}
   else if(v==="j")$("#exl").innerHTML=`<ul class="chk">${PLJOB.map(x=>`<li><label><input type="checkbox" data-pl="${x.id}"${d[x.id]?" checked":""}><span><b>${esc(x.t)}</b><span class="pmeta">Week of ${fdt(pd(x.d))}${pd(x.d)<t&&!d[x.id]&&dayDiff(pd(x.d),t)>6?" · overdue":""}</span></span></label></li>`).join("")}</ul>`;
   else $("#exl").innerHTML=`<p class="small">Suggested topics for each training day, in the order of the CILT modules. When MDR send their timetable, follow theirs. Read the preview the night before.</p>`+MDRD.map(([ds,h,ks])=>{const day=pd(ds),dd=dayDiff(t,day);
    return `<details class="rh mt"${dd>=0&&dd<=1?" open":""}><summary><b>${fdt(day)}</b> · ${esc(h)}${dd===1?' <span class="tag">Tomorrow</span>':dd===0?' <span class="tag">Today</span>':""}</summary>${ks.length?ks.map(k=>`<div class="mt"><a href="#lesson/${k}"><b>${esc(T[k])}</b></a><ul class="small mt8" style="padding-left:18px;line-height:1.6">${[].concat(NOTES[k].b).slice(0,3).map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`).join(""):`<ul class="small mt8" style="padding-left:18px;line-height:1.6"><li>Bring your list of questions from the week.</li><li>Ask the tutor to go through a Paper 2 answer of yours.</li><li>Do a Paper 1 mock in the evening, then rest.</li></ul>`}</details>`}).join("");
   runT("exam")};
  $("#exm").addEventListener("click",e=>{const b=e.target.closest("[data-v]");if(!b)return;v=b.dataset.v;document.querySelectorAll("#exm button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.v===v));draw()});
  $("#exl").addEventListener("change",e=>{const x=e.target;if(!x.dataset.pl)return;tv.plan=tv.plan||{};tv.planu=tv.planu||{};if(x.checked){tv.plan[x.dataset.pl]=Date.now();delete tv.planu[x.dataset.pl]}else{delete tv.plan[x.dataset.pl];tv.planu[x.dataset.pl]=Date.now()}tsave();draw()});
  draw()},
 run(){const p=plState(),d=tv.plan||{},t=TODAY(),late=PLJOB.filter(x=>!d[x.id]&&dayDiff(pd(x.d),t)>6).length,rd=readyOf(EXQ()),n=p.C[0],mdr=dayDiff(t,MDR1);
  return TILES([[n?String(n.days):"–",n?`days to ${plNm(n.c)}`:"no exam date set","var(--blue)"],[String(p.need||0),"steps a day",""],[mdr>=0?String(mdr):"–","days to MDR training",""],[rd+"%","TM CPC readiness",rd>=80?"var(--green)":""]])+'<div class="mt">'+RES([!p.C.length?["w","No exam dates set. Add one on Home."]:p.diff<=-1?["f",`You're <b>${plS(Math.floor(-p.diff),"step")} behind</b>. ${plS(p.need,"step")} a day puts it right.`]:["p",p.left?"You're on track for your exam dates.":"Every topic is done. Spend the time on exam practice."],...(late?[["f",`<b>${plS(late,"other job")}</b> overdue.`]]:[]),["p","TM CPC Paper 1: 40 questions, 2 hours, pass 28. Paper 2: 3 case study questions, 2 h 15 min, pass 30 out of 60."],["w","MDR dates are from your booking. Check them against their joining instructions."]])+"</div>"}};
