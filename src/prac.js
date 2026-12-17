// ---------- Practicals (Dec 2026, Mitchell: "a practical section where I have to do an aspect of the game") ----------
// Short, fixed scenarios using the game's mechanics (tachograph bars, hours rules, job costing), marked with explanations.
// Routes: #practise/pr (list) and #practise/pr/<key>. Best scores in st.pr[key] (0-100). Unit tiles: Unit 1 (plan, tacho), Unit 3 (cost).
// Rules (GOV.UK drivers' hours, Dec 2026): 4 h 30 driving then a 45-min break (or 15 then 30); daily driving 9 h, 10 h twice a week;
// weekly 56 h; two weeks 90 h; daily rest 11 h (9 h reduced, max 3 times between weekly rests). Working time (RTWR 2005): no more
// than 6 h work in a row without a break; 30 min of breaks if work is 6-9 h, 45 min if over 9 h; breaks count in blocks of 15 min+.
const PRM=m=>{m=Math.round(m);return String(Math.floor(m/60)%24).padStart(2,"0")+":"+String(m%60).padStart(2,"0")};
const PRD=m=>{m=Math.round(m);return Math.floor(m/60)+" h "+String(m%60).padStart(2,"0")};
const PRT={drive:"Driving",work:"Other work",brk:"Break"};
// segs in minutes [start,end,type]; analysis of one shift
function prDay(segs){
 let run=0,part=0,maxRun=0,breakBad=null,drv=0,work=0,cons=0,maxCons=0,consBad=null,brks=0;
 segs.forEach(g=>{const l=g[1]-g[0];
  if(g[2]==="drive"){run+=l;drv+=l;if(run>270+.5&&breakBad==null)breakBad=g[1]-(run-270);maxRun=Math.max(maxRun,run)}
  if(g[2]==="brk"){if(l>=45||(part&&l>=30)){run=0;part=0}else if(l>=15)part=1;if(l>=15){brks+=l;cons=0}}
  if(g[2]==="drive"||g[2]==="work"){work+=l;cons+=l;if(cons>360+.5&&consBad==null)consBad=g[1]-(cons-360);maxCons=Math.max(maxCons,cons)}});
 const needBrk=work>540?45:work>360?30:0;
 return {drv,work,maxRun,breakBad,maxCons,consBad,brks,needBrk,start:segs[0][0],end:segs[segs.length-1][1]}}
function prBar(segs){const g=s=>s.map(x=>[x[0]/60,x[1]/60,x[2]]);const H=g(segs),gaps=[];
 return `<div class="tbar" role="group" aria-label="Activity bar: tap a block for its times">${H.map(x=>`<i data-tip="${PRT[x[2]]} ${ghm(x[0])}–${ghm(x[1])} · ${gdur(x[1]-x[0])}" title="${PRT[x[2]]} ${ghm(x[0])}–${ghm(x[1])}" style="left:${x[0]/24*100}%;width:${Math.max(.2,(x[1]-x[0])/24*100)}%;background:${BTY[x[2]][1]}${x[2]==="drive"?"":";height:55%;top:22.5%"}"></i>`).join("")}</div>${BAX}`}
const PRKEY=`<div class="prkey"><span><i style="background:${"var(--blue)"}"></i>Driving</span><span><i style="background:#d98a00"></i>Other work</span><span><i style="background:var(--green)"></i>Break</span></div>`;
const prSave=(k,s)=>{st.pr=st.pr||{};const prev=st.pr[k];if(prev==null||s>prev){if(s>(prev||0))addXP(Math.round((s-(prev||0))/10));st.pr[k]=s;save();refresh()}};
const prRes=(ok,t,why)=>`<li class="${ok?"ok":"no"}">${ic(ok?"check":"x")}<span><b>${esc(t)}</b>${why?`<br><span class="small">${why}</span>`:""}</span></li>`;

// ===================== 1. Plan a legal day =====================
// Items: [type, label, minutes, note]; d = deadline {i:item index, by:minutes, what}; finish = latest finish for the next start
const PRPLAN=[
 {k:"plan1",t:"Dan's Leeds and Hull day",u:1,lim:540,
  s:"Dan drives an artic from your Stoke depot. He has already used both of this week's 10-hour driving days, so today's limit is 9 hours. Plan his start time and his breaks so the day is legal and both customers are happy.",
  items:[["work","Walkaround check",15],["drive","Drive Stoke depot → Leeds DC",165],["work","Unload at Leeds DC",60],["drive","Drive Leeds → Hull",110],["work","Load at Hull",75],["drive","Drive Hull → Stoke depot",200],["work","Drop the trailer and paperwork",30]],
  dl:[[1,8*60+30,"arrive at Leeds by 08:30 (booked slot)"],[3,13*60,"arrive at Hull by 13:00 (loading closes)"]],fin:18*60,finTxt:"finish by 18:00, because he starts at 05:00 tomorrow and needs 11 hours' daily rest (he's used his reduced rests)",
  starts:[240,270,300,330,360]},
 {k:"plan2",t:"Kerry's four-drop day",u:1,lim:540,
  s:"Kerry does multi-drop deliveries in a rigid. Her daily driving limit today is 9 hours. Fit her breaks in so the day is legal and the timed drops are on time, without wasting time on more breaks than she needs.",
  items:[["work","Walkaround check and load check",20],["drive","Drive depot → Crewe",90],["work","Drop 1: Crewe",30],["drive","Drive Crewe → Chester",80],["work","Drop 2: Chester",30],["drive","Drive Chester → Wrexham",70],["work","Drop 3: Wrexham",50],["drive","Drive Wrexham → Shrewsbury",105],["work","Drop 4: Shrewsbury",30],["drive","Drive Shrewsbury → depot",145],["work","Wash the lorry and hand in paperwork",20]],
  dl:[[5,11*60+30,"arrive at Wrexham by 11:30"],[7,14*60+45,"arrive at Shrewsbury by 14:45"]],fin:18*60+30,finTxt:"finish by 18:30, so she gets 11 hours' rest before a 05:30 start tomorrow",
  starts:[345,360,375,390]}];
const PRPS={};// per scenario state {start, brk:[minutes after item i]}
function prPlanSegs(sc,S){const segs=[],arr=[];let t=S.start;
 sc.items.forEach((it,i)=>{arr[i]=t;segs.push([t,t+it[2],it[0]]);t+=it[2];const b=S.brk[i]||0;if(b&&i<sc.items.length-1){segs.push([t,t+b,"brk"]);t+=b}});return {segs,arr,end:t}}
function prPlan(sc){
 const S=PRPS[sc.k]||(PRPS[sc.k]={start:sc.starts[1],brk:{}});const P=prPlanSegs(sc,S),A=prDay(P.segs);
 const el=$("#v-practise");
 el.innerHTML=`${BACK("practise/pr","Practicals")}<div class="stack mt8">${PHEAD(sc.t,"Practical · drivers' hours planning")}
 <div class="card"><p class="small" style="font-size:15px;line-height:1.6">${esc(sc.s)}</p><ul class="small mt8" style="padding-left:18px;line-height:1.6">${sc.dl.map(d=>`<li>${esc(d[2])}</li>`).join("")}<li>${esc(sc.finTxt)}</li></ul></div>
 <div class="card"><div class="row" style="justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><h2 class="h3">Plan the day</h2><label class="prst">Start <select id="prstart">${sc.starts.map(m=>`<option value="${m}"${m===S.start?" selected":""}>${PRM(m)}</option>`).join("")}</select></label></div><p class="small mt8">Pick a start time, then choose a break between any two steps. Loading and unloading are other work, not breaks.</p>
  <ol class="prtl">${sc.items.map((it,i)=>`<li class="prit ${it[0]}"><span class="prtm">${PRM(P.arr[i])}</span><span class="prlb"><b>${esc(it[1])}</b><span class="small">${PRT[it[0]]} · ${PRD(it[2])}</span></span></li>${i<sc.items.length-1?`<li class="prbk"><label>Break <select data-bk="${i}">${[0,15,30,45,60].map(m=>`<option value="${m}"${(S.brk[i]||0)===m?" selected":""}>${m?m+" min":"None"}</option>`).join("")}</select></label></li>`:""}`).join("")}</ol></div>
 <div class="card"><div class="row" style="justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><h2 class="h3">The day as planned</h2></div>
  <div class="mt8">${prBar(P.segs)}</div>${PRKEY}
  <div class="prsum"><div><b>${PRD(A.drv)}</b><span>driving</span></div><div><b>${PRD(A.work)}</b><span>work</span></div><div><b>${PRD(A.brks)}</b><span>breaks</span></div><div><b>${PRM(P.end)}</b><span>finish</span></div></div></div>
 <div class="card"><button class="btn wide" type="button" id="prgo">${ic("check")}Check my plan</button><div id="prout"></div></div></div>`;
 $("#prstart").onchange=e=>{S.start=+e.target.value;prPlan(sc)};
 el.querySelectorAll("[data-bk]").forEach(s=>s.onchange=()=>{const y=scrollY;S.brk[+s.dataset.bk]=+s.value;prPlan(sc);scrollTo(0,y)});
 $("#prgo").onclick=()=>{
  const R=[];
  R.push([A.breakBad==null,"4 h 30 driving rule",A.breakBad==null?`Longest driving without a full break: ${PRD(A.maxRun)}.`:`By ${PRM(A.breakBad)} the driver has driven 4 h 30 without a 45-minute break (or 15 then 30). Longest stretch: ${PRD(A.maxRun)}. A break must be real time off: loading and unloading don't count.`]);
  R.push([A.drv<=sc.lim,`Daily driving (limit ${PRD(sc.lim)})`,`Total driving ${PRD(A.drv)}.${A.drv>sc.lim?" That's over today's limit.":""}`]);
  R.push([A.consBad==null,"Working time: no more than 6 hours in a row",A.consBad==null?`Longest run of work without a break of 15 minutes or more: ${PRD(A.maxCons)}.`:`By ${PRM(A.consBad)} the driver has worked 6 hours with no break. Driving counts as work.`]);
  R.push([A.brks>=A.needBrk,"Working time: enough break in total",`${PRD(A.work)} of work needs ${A.needBrk} minutes of breaks (30 if 6 to 9 hours, 45 if over 9). Planned: ${A.brks} minutes.`]);
  sc.dl.forEach(d=>{const at=P.arr[d[0]]+sc.items[d[0]][2];R.push([at<=d[1],esc(d[2].replace(/^./,c=>c.toUpperCase())),`Arrives ${PRM(at)}.`])});
  R.push([P.end<=sc.fin,"Finish time and daily rest",`Finishes ${PRM(P.end)}. Needed: ${esc(sc.finTxt)}.`]);
  const ok=R.filter(r=>r[0]).length,sc100=Math.round(ok/R.length*100);prSave(sc.k,sc100);
  $("#prout").innerHTML=`<p class="mt"><span class="big">${ok}/${R.length}</span> <span class="small">${ok===R.length?"A legal plan that keeps both customers happy.":"Change the start time or breaks and check again."}</span></p><ul class="nbck mt8">${R.map(r=>prRes(r[0],r[1],r[2])).join("")}</ul>${ok===R.length?"":`<p class="small mt8">Hint: work out where the 4 h 30 falls first, then check the customers' times still work.</p>`}<p class="small mt8"><a href="#learn/breaks">Breaks lesson</a> · <a href="#learn/wt">Working time lesson</a></p>`;
  $("#prout").scrollIntoView({block:"nearest"})};
}

// ===================== 2. Analyse a week of tachograph records =====================
const PRTW={k:"tacho1",t:"Analyse Sam's week",u:1,prev:47*60,
 s:"These are Sam's driver card records for last week, Monday to Friday. Sam drove 47 hours the week before. Tap a block on a bar to see its times, or open the full record. For each day, pick every infringement you find; then answer the two weekly questions.",
 days:[["Monday",[[360,375,"work"],[375,630,"drive"],[630,660,"work"],[660,705,"brk"],[705,900,"drive"],[900,945,"brk"],[945,1065,"drive"],[1065,1080,"work"]]],
  ["Tuesday",[[330,345,"work"],[345,495,"drive"],[495,505,"brk"],[505,645,"drive"],[645,690,"work"],[690,735,"brk"],[735,925,"drive"],[925,945,"work"]]],
  ["Wednesday",[[240,255,"work"],[255,495,"drive"],[495,510,"brk"],[510,555,"work"],[555,585,"drive"],[585,615,"brk"],[615,885,"drive"],[885,930,"brk"],[930,990,"drive"],[990,1005,"work"]]],
  ["Thursday",[[540,555,"work"],[555,780,"drive"],[780,840,"work"],[840,885,"brk"],[885,1080,"drive"],[1080,1125,"brk"],[1125,1215,"drive"],[1215,1260,"work"]]],
  ["Friday",[[330,345,"work"],[345,600,"drive"],[600,645,"brk"],[645,840,"drive"],[840,885,"brk"],[885,995,"drive"],[995,1020,"work"]]]],
 next:5*60+30};// Monday's start next week
const PRTI=[["brk","Drove 4 h 30 without a proper break"],["daily","Daily driving over the limit"],["ext","More than two 10-hour days this week"],["rest","Daily rest too short after this shift"]];
function prTachoTruth(){const W=PRTW,out=[];let ext=0,wk=0;
 W.days.forEach(([n,s],i)=>{const A=prDay(s),f=new Set();if(A.breakBad!=null)f.add("brk");
  if(A.drv>600)f.add("daily");else if(A.drv>540){ext++;if(ext>2)f.add("ext")}
  const nextStart=i<W.days.length-1?W.days[i+1][1][0][0]+1440:W.next+1440*3,rest=nextStart-A.end;if(rest<540)f.add("rest");
  wk+=A.drv;out.push({f,A,rest})});
 return {days:out,wk,two:wk+W.prev}}
const PRTS={sel:{},wk:null,two:null};
function prTacho(){
 const W=PRTW,T=prTachoTruth(),el=$("#v-practise");
 el.innerHTML=`${BACK("practise/pr","Practicals")}<div class="stack mt8">${PHEAD(W.t,"Practical · tachograph analysis")}
 <div class="card"><p class="small" style="font-size:15px;line-height:1.6">${esc(W.s)}</p>${PRKEY}</div>
 ${W.days.map(([n,s],i)=>`<div class="card prday"><div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap"><h2 class="h3">${n}</h2><span class="small">${PRM(s[0][0])} to ${PRM(s[s.length-1][1])}</span></div><div class="mt8">${prBar(s)}</div>
  <details class="mt8"><summary class="small" style="cursor:pointer;font-weight:700">Full record</summary><table class="prrec mt8"><tbody>${s.map(g=>`<tr><td>${PRM(g[0])}–${PRM(g[1])}</td><td>${PRT[g[2]]}</td><td>${PRD(g[1]-g[0])}</td></tr>`).join("")}</tbody></table></details>
  <div class="prch mt8" role="group" aria-label="${n} infringements">${PRTI.map(([k,t])=>`<button type="button" class="prc" data-d="${i}" data-k="${k}" aria-pressed="${!!(PRTS.sel[i]&&PRTS.sel[i][k])}">${t}</button>`).join("")}<button type="button" class="prc" data-d="${i}" data-k="none" aria-pressed="${!!(PRTS.sel[i]&&PRTS.sel[i].none)}">No infringement</button></div><div class="prfb" id="prfb${i}"></div></div>`).join("")}
 <div class="card"><h2 class="h3">The whole week</h2>
  <p class="mt8"><b>Is Sam over the 56-hour weekly driving limit?</b></p><div class="prch mt8">${["Yes","No"].map(x=>`<button type="button" class="prc" data-w="wk" data-v="${x}" aria-pressed="${PRTS.wk===x}">${x}</button>`).join("")}</div><div class="prfb" id="prfbwk"></div>
  <p class="mt"><b>Is Sam over the 90-hour limit for the two weeks?</b></p><div class="prch mt8">${["Yes","No"].map(x=>`<button type="button" class="prc" data-w="two" data-v="${x}" aria-pressed="${PRTS.two===x}">${x}</button>`).join("")}</div><div class="prfb" id="prfbtwo"></div></div>
 <div class="card"><button class="btn wide" type="button" id="prgo">${ic("check")}Check my analysis</button><div id="prout"></div></div></div>`;
 el.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{const i=+b.dataset.d,k=b.dataset.k,s=PRTS.sel[i]||(PRTS.sel[i]={});if(k==="none"){PRTS.sel[i]=s.none?{}:{none:1}}else{delete s.none;s[k]=!s[k]}
  b.closest(".prch").querySelectorAll(".prc").forEach(x=>x.setAttribute("aria-pressed",!!PRTS.sel[i][x.dataset.k]))});
 el.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{PRTS[b.dataset.w]=b.dataset.v;b.closest(".prch").querySelectorAll(".prc").forEach(x=>x.setAttribute("aria-pressed",x.dataset.v===b.dataset.v))});
 $("#prgo").onclick=()=>{let ok=0;const tot=W.days.length+2;
  T.days.forEach((d,i)=>{const s=PRTS.sel[i]||{},pick=new Set(Object.keys(s).filter(k=>s[k]&&k!=="none")),right=pick.size===d.f.size&&[...pick].every(k=>d.f.has(k))&&(pick.size||s.none);if(right)ok++;
   const why=[];const A=d.A;
   why.push(d.f.has("brk")?`Driving reached 4 h 30 at ${PRM(A.breakBad)} without a qualifying break. A break under 15 minutes doesn't count, and other work isn't a break.`:`Breaks OK: longest driving without a full break was ${PRD(A.maxRun)}${A.maxRun>=270?" (exactly 4 h 30 is allowed)":""}.`);
   why.push(d.f.has("daily")?`Daily driving ${PRD(A.drv)}: over 10 hours is never allowed.`:d.f.has("ext")?`Daily driving ${PRD(A.drv)}: this is the third day over 9 hours this week, and only two 10-hour days are allowed.`:`Daily driving ${PRD(A.drv)}${A.drv>540?": over 9 hours, using one of the two 10-hour days":""}.`);
   why.push(d.f.has("rest")?`Rest after this shift: ${PRD(d.rest)}. Even a reduced daily rest must be at least 9 hours.`:`Rest after this shift: ${PRD(d.rest)}.`);
   $("#prfb"+i).innerHTML=`<div class="prv ${right?"ok":"no"}">${ic(right?"check":"x")}<span><b>${right?"Correct":"Not quite"}</b>: ${d.f.size?[...d.f].map(k=>PRTI.find(x=>x[0]===k)[1].toLowerCase()).join("; "):"no infringement"}.<br><span class="small">${why.join(" ")}</span></span></div>`});
  const wkY=T.wk>3360?"Yes":"No",twoY=T.two>5400?"Yes":"No";
  if(PRTS.wk===wkY)ok++;if(PRTS.two===twoY)ok++;
  $("#prfbwk").innerHTML=`<div class="prv ${PRTS.wk===wkY?"ok":"no"}">${ic(PRTS.wk===wkY?"check":"x")}<span><b>${wkY}</b>: ${PRD(T.wk)} driven this week, against 56 hours.</span></div>`;
  $("#prfbtwo").innerHTML=`<div class="prv ${PRTS.two===twoY?"ok":"no"}">${ic(PRTS.two===twoY?"check":"x")}<span><b>${twoY}</b>: ${PRD(T.wk)} this week plus ${PRD(W.prev)} last week makes ${PRD(T.two)}, against 90 hours.</span></div>`;
  const s=Math.round(ok/tot*100);prSave(W.k,s);
  $("#prout").innerHTML=`<p class="mt"><span class="big">${ok}/${tot}</span> <span class="small">${ok===tot?"Every infringement found.":"Read the notes under each day, then try again."}</span></p><p class="small mt8">Next step as transport manager: debrief Sam on each infringement, record the debrief, and look at whether the planning caused them (Thursday's late finish before an early Friday start).</p><p class="small mt8"><a href="#learn/tacho">Tachographs lesson</a> · <a href="#learn/weekly">Weekly limits lesson</a></p>`;
  $("#prout").scrollIntoView({block:"nearest"})};
}

// ===================== 3. Cost and price three enquiries =====================
const PRCO={k:"cost1",t:"Price three enquiries",u:3,sd:320,rm:.95,mg:12,
 s:"Your firm's figures for an artic: standing cost £320 a day, running cost 95p a mile. You price for a 12% profit margin on the selling price. House rule: accept if the offer meets your price, counter with your price if the offer covers the cost but not the margin, and decline if the offer doesn't cover the cost.",
 jobs:[{n:"Stoke → Glasgow, back empty",d:1,mi:560,x:0,xt:"",off:1050},{n:"Local multi-drop, 9 drops",d:1,mi:140,x:0,xt:"",off:480},{n:"Two-day trunk to Aberdeen",d:2,mi:780,x:65,xt:"Night out: £35 allowance + £30 secure parking = £65 extra",off:1400}]};
const prCost=j=>PRCO.sd*j.d+PRCO.rm*j.mi+j.x;
const prPrice=j=>prCost(j)/(1-PRCO.mg/100);
const prDec=j=>j.off>=Math.round(prPrice(j))?"Accept":j.off>=prCost(j)?"Counter":"Decline";
const PRCS={};
function prCosting(){
 const C=PRCO,el=$("#v-practise");
 el.innerHTML=`${BACK("practise/pr","Practicals")}<div class="stack mt8">${PHEAD(C.t,"Practical · job costing")}
 <div class="card"><p class="small" style="font-size:15px;line-height:1.6">${esc(C.s)}</p><p class="small mt8">Job cost = standing cost × days + running cost × miles + extras. Price for a margin = cost ÷ (1 − margin). Round to the nearest pound.</p></div>
 ${C.jobs.map((j,i)=>{const s=PRCS[i]||{};return `<div class="card"><p class="eyebrow">Enquiry ${i+1}</p><h2 class="h3 mt8">${esc(j.n)}</h2>
  <div class="prjs mt8"><span><b>${j.d}</b> day${j.d>1?"s":""}</span><span><b>${j.mi}</b> miles</span><span>Customer offers <b>£${j.off.toLocaleString()}</b></span></div>${j.xt?`<p class="small mt8">${esc(j.xt)}</p>`:""}
  <div class="prf mt"><label>Total cost (£)<input type="number" inputmode="decimal" data-c="${i}" data-f="c" value="${s.c??""}"></label><label>Your price (£)<input type="number" inputmode="decimal" data-c="${i}" data-f="p" value="${s.p??""}"></label></div>
  <div class="prch mt8">${["Accept","Counter","Decline"].map(x=>`<button type="button" class="prc" data-c="${i}" data-dec="${x}" aria-pressed="${s.d===x}">${x}</button>`).join("")}</div><div class="prfb" id="prcf${i}"></div></div>`}).join("")}
 <div class="card"><button class="btn wide" type="button" id="prgo">${ic("check")}Check my prices</button><div id="prout"></div></div></div>`;
 el.querySelectorAll("input[data-c]").forEach(f=>f.oninput=()=>{const s=PRCS[f.dataset.c]||(PRCS[f.dataset.c]={});s[f.dataset.f]=f.value});
 el.querySelectorAll("[data-dec]").forEach(b=>b.onclick=()=>{const s=PRCS[b.dataset.c]||(PRCS[b.dataset.c]={});s.d=b.dataset.dec;b.closest(".prch").querySelectorAll(".prc").forEach(x=>x.setAttribute("aria-pressed",x.dataset.dec===s.d))});
 $("#prgo").onclick=()=>{let ok=0,tot=0;const g=v=>"£"+(+v).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});
  C.jobs.forEach((j,i)=>{const s=PRCS[i]||{},c=prCost(j),p=Math.round(prPrice(j)),dec=prDec(j);
   const cOk=s.c!=null&&s.c!==""&&Math.abs(+s.c-c)<=2,pOk=s.p!=null&&s.p!==""&&Math.abs(+s.p-p)<=2,dOk=s.d===dec;tot+=3;ok+=cOk+pOk+dOk;
   $("#prcf"+i).innerHTML=`<ul class="nbck mt8">${prRes(cOk,`Cost ${g(c)}`,`${g(C.sd)} × ${j.d} + ${j.mi} × ${C.rm*100}p${j.x?` + £${j.x} extras`:""} = ${g(C.sd*j.d)} + ${g(C.rm*j.mi)}${j.x?` + ${g(j.x)}`:""}`)}${prRes(pOk,`Price £${p.toLocaleString()}`,`${g(c)} ÷ ${(1-C.mg/100).toFixed(2)} = ${g(c/(1-C.mg/100))}. Check: profit ${g(c/(1-C.mg/100)-c)} is ${C.mg}% of the price.`)}${prRes(dOk,dec,dec==="Accept"?`The offer (£${j.off.toLocaleString()}) meets your price.`:dec==="Counter"?`The offer covers the cost (${g(c)}) but not your margin: counter at £${p.toLocaleString()}.`:`The offer is below your cost (${g(c)}): you'd lose money on every one.`)}</ul>`});
  const s=Math.round(ok/tot*100);prSave(C.k,s);
  $("#prout").innerHTML=`<p class="mt"><span class="big">${ok}/${tot}</span> <span class="small">${ok===tot?"All three priced correctly.":"See the working under each enquiry."}</span></p><p class="small mt8">A margin is a share of the price; a markup is added to the cost. A 12% markup would give a lower price than a 12% margin.</p><p class="small mt8"><a href="#learn/cost">Costing lesson</a> · <a href="#practise/calc">More calculations</a></p>`;
  $("#prout").scrollIntoView({block:"nearest"})};
}

// ===================== list, routes and unit tiles =====================
const PRX=[];// extra practicals pushed by prac2.js: {k,t,u,d,i,run}
const PRALL=()=>[...PRPLAN.map(p=>({k:p.k,t:p.t,u:p.u,d:"Plan a driver's day: start time and breaks, checked against the hours and working time rules.",i:"clock",go:"#practise/pr/"+p.k})),
 {k:PRTW.k,t:PRTW.t,u:PRTW.u,d:"Read a week of driver card records and find every infringement.",i:"chart",go:"#practise/pr/"+PRTW.k},
 {k:PRCO.k,t:PRCO.t,u:PRCO.u,d:"Cost three enquiries, price them for your margin and decide which to take.",i:"trend",go:"#practise/pr/"+PRCO.k},
 ...PRX.map(p=>({k:p.k,t:p.t,u:p.u,d:p.d,i:p.i,go:"#practise/pr/"+p.k}))];
const prCard=p=>{const b=(st.pr||{})[p.k];return {h:p.go.slice(1),c:UC[p.u-1],i:p.i,t:p.t,d:p.d,p:b,m:b!=null?`Best ${b}%`:"Not tried"}};
function prHome(){
 $("#v-practise").innerHTML=`${BACK("practise","Practise")}<div class="stack mt8">${PHEAD("Practicals","Do the job, not just the quiz: realistic tasks built on the game's own rules and records. Each one is marked and explained.")}
 ${[...new Set(PRALL().map(p=>p.u))].sort((a,b)=>a-b).map(u=>`<h2 class="h3 mt">${esc(ULAB(u-1))}: ${esc(PATH[u-1].m)}</h2>${HUB(PRALL().filter(p=>p.u===u).map(prCard))}`).join("")}
 <div class="card"><p class="small">Want the whole job? The full Transport Boss game is still there: tap <b>Your firm</b> at the top.</p></div></div>`}
{const _rP=renderPractise;renderPractise=function(sub){
 if(sub==="pr"){const k=location.hash.slice(1).split("/")[2];const pl=PRPLAN.find(p=>p.k===k);if(pl)return prPlan(pl);if(k===PRTW.k)return prTacho();if(k===PRCO.k)return prCosting();const x=PRX.find(p=>p.k===k);if(x)return x.run();return prHome()}
 _rP(sub);
 const hm=$("#v-practise .hubmodes");if(hm&&!hm.querySelector("[data-prm]"))hm.insertAdjacentHTML("afterbegin",
 `<a class="mode m2" data-prm href="#practise/pr" style="text-decoration:none;color:inherit"><span class="mi">${ic("wrench")}</span><span><b>Practicals</b><span class="small">Do the job: plan a legal day, check tachographs, walk round a lorry, face a public inquiry, hunt hazards and more.</span><span class="meta" style="display:block">${PRALL().length} tasks</span></span></a>`)}}
{const _rL=renderLearn;renderLearn=function(k){_rL(k);
 const um=/^u(\d+)$/.exec(k||"");if(!um)return;const u=+um[1],L=PRALL().filter(p=>p.u===u);if(!L.length)return;
 const t=$("#v-learn .utiles");if(t&&!$("#v-learn [data-prx]"))t.insertAdjacentHTML("afterend",`<div data-prx class="prux"><h2 class="h3">Practicals</h2><p class="small mt8">Do the job: realistic tasks, marked and explained.</p><div class="mt8">${HUB(L.map(prCard))}</div></div>`)}}
