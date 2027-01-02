// ---------- Practicals (Dec 2026, Mitchell: "a practical section where I have to do an aspect of the game") ----------
// Scenarios are generated each attempt (prPlanGen, prTwGen, prCoGen) using the game's mechanics (tachograph bars, hours rules, job costing), marked with explanations.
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
const prSave=(k,s)=>{if(PXF[k]){s=pxFSc(k,s);setTimeout(()=>pxF2(k),0)}st.pr=st.pr||{};const prev=st.pr[k];if(prev==null||s>prev){if(s>(prev||0))addXP(Math.round((s-(prev||0))/10));st.pr[k]=s;save();refresh()}};
const prRes=(ok,t,why)=>`<li class="${ok?"ok":"no"}">${ic(ok?"check":"x")}<span><b>${esc(t)}</b>${why?`<br><span class="small">${why}</span>`:""}</span></li>`;

// ===================== random helpers (scenarios change every attempt) =====================
const prRi=(a,b,s=1)=>a+Math.floor(Math.random()*(Math.floor((b-a)/s)+1))*s;
const prPk=a=>a[Math.floor(Math.random()*a.length)];
const prShuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const PRNM=["Dan","Kerry","Sam","Priya","Lee","Jo","Marek","Aisha","Tom","Gemma","Rob","Nina","Callum","Sofia","Imran","Beth","Owen","Fatima","Gareth","Mei"];
const PRFEM=new Set(["Kerry","Priya","Jo","Aisha","Gemma","Nina","Sofia","Beth","Fatima","Mei"]);
const prThey=n=>PRFEM.has(n)?["she","her","her"]:["he","him","his"];
window.__pra=window.__pra||{};// test hook: current scenario's answers by practical key
const prNewBtn=(id)=>`<button class="btn ghost wide mt" type="button" id="${id}">${ic("arrow")}Try a new scenario</button>`;

// ===================== 1. Plan a legal day (generated) =====================
const PRPLAN=[{k:"plan1",t:"Plan a trunk day",u:1,ty:"trunk"},{k:"plan2",t:"Plan a multi-drop day",u:1,ty:"multi"}];
/* [depot, unload, load, miles for each leg]. Real places and real distances, so the driving times are ones a lorry could do */
const PRTRUNK=[["Stoke","Newcastle DC","Leeds",175,98,85],["Bristol","Preston DC","Birmingham",190,108,88],["Warrington","Glasgow DC","Carlisle",205,97,115],["Northampton","Hull docks","Leeds",150,60,130],["Doncaster","Edinburgh DC","Newcastle",225,120,115],["Avonmouth","Leeds DC","Nottingham",205,73,140],["Telford","Felixstowe","Cambridge",205,67,130],["Peterborough","Newcastle DC","Leeds",190,98,120],["Exeter","Coventry DC","Bristol",180,95,80],["Carlisle","Birmingham DC","Preston",195,108,88],["Wakefield","Bristol DC","Birmingham",200,88,110],["Ipswich","Leeds DC","Nottingham",200,73,145],["Southampton","Stoke DC","Birmingham",175,47,130],["Crewe","Exeter DC","Bristol",205,80,140]];
/* [depot, four drops], then the miles: out, between the drops, and home from the third or the fourth */
const PRMULTI=[["Bristol",["Taunton","Exeter","Plymouth","Truro"],[50,35,45,55],120,170],["Birmingham",["Worcester","Hereford","Brecon","Swansea"],[30,28,38,42],95,140],["Leeds",["York","Scarborough","Whitby","Middlesbrough"],[27,42,20,32],75,65],["Leicester",["Newark","Lincoln","Boston","King's Lynn"],[40,18,35,37],65,82],["Reading",["Newbury","Salisbury","Dorchester","Yeovil"],[18,42,42,20],115,110],["Norwich",["Ipswich","Colchester","Chelmsford","Cambridge"],[45,19,24,45],85,65],["Newcastle",["Alnwick","Berwick","Kelso","Hawick"],[35,30,24,21],70,60],["Perth",["Dundee","Arbroath","Aberdeen","Inverness"],[22,18,50,105],85,113],["Cardiff",["Swansea","Carmarthen","Haverfordwest","Cardigan"],[42,28,31,27],95,90],["Gloucester",["Swindon","Oxford","Banbury","Northampton"],[30,30,23,30],52,78],["Derby",["Nottingham","Grantham","Peterborough","Cambridge"],[16,25,32,40],65,100]];
function prPlanGen(ty){
 for(let n=0;n<400;n++){const nm=prPk(PRNM),T=prThey(nm),lim=prPk([540,540,600]),items=[],mph=ty==="trunk"?prRi(42,50):prRi(32,40),mn=mi=>Math.round(mi/mph*12)*5;
  if(ty==="trunk"){const [dep,a,b,m1,m2,m3]=pxDraw1("plan.t",PRTRUNK);items.push(["work","Walkaround check",15],["drive",`Drive ${dep} depot → ${a}`,mn(m1)],["work",`Unload at ${a}`,prRi(45,75,5)],["drive",`Drive ${a} → ${b}`,mn(m2)],["work",`Load at ${b}`,prRi(45,90,5)],["drive",`Drive ${b} → ${dep} depot`,mn(m3)],["work","Drop the trailer and paperwork",prRi(20,30,5)])}
  else{const [dep,tw,ml,h3,h4]=pxDraw1("plan.m",PRMULTI),k=prPk([3,4]);items.push(["work","Walkaround check and load check",20]);for(let i=0;i<k;i++)items.push(["drive",`Drive ${i?tw[i-1]:dep+" depot"} → ${tw[i]}`,mn(ml[i])],["work",`Drop ${i+1}: ${tw[i]}`,prRi(20,55,5)]);items.push(["drive",`Drive ${tw[k-1]} → ${dep} depot`,mn(k===3?h3:h4)],["work","Wash the lorry and hand in paperwork",20])}
  const drv=items.filter(x=>x[0]==="drive").reduce((a,x)=>a+x[2],0);if(drv>lim||drv<(ty==="trunk"?lim-75:280)||items.some(x=>x[0]==="drive"&&x[2]>270))continue;
  // build a legal plan: take a 45-minute break at the latest gap before a rule would break
  const brk={};let run=0,cons=0;items.forEach((it,i)=>{if(i){const l=it[2];if((it[0]==="drive"&&run+l>270)||cons+l>360){brk[i-1]=45;run=0;cons=0}}if(it[0]==="drive")run+=it[2];cons+=it[2]});
  const start=prRi(270,390,15),sol={start,brk};let P=prPlanSegs({items},sol),A=prDay(P.segs);
  if(A.brks<A.needBrk){const g=items.findIndex((it,i)=>i>0&&it[0]==="work"&&brk[i]==null&&i<items.length-1);if(g<0)continue;brk[g]=A.needBrk-A.brks>=30?30:15;P=prPlanSegs({items},sol);A=prDay(P.segs)}
  if(A.breakBad!=null||A.consBad!=null||A.brks<A.needBrk||A.drv>lim)continue;
  if(Object.keys(brk).length<1)continue;
  const drives=items.map((x,i)=>x[0]==="drive"?i:-1).filter(i=>i>0&&i<items.length-2),pick=prShuf(drives).slice(0,2).sort((a,b)=>a-b);
  const dl=pick.map(i=>{const at=P.arr[i]+items[i][2],by=Math.ceil((at+prRi(0,10,5))/5)*5,place=items[i][1].split(" → ")[1];return [i,by,`arrive at ${place} by ${PRM(by)}${ty==="trunk"?" (booked slot)":""}`]});
  const fin=Math.ceil((P.end+prRi(0,15,5))/5)*5,tom=fin+660-1440;
  // a plan with no breaks at all must fail, so the task needs thought
  return {k:ty==="trunk"?"plan1":"plan2",ty,nm,lim,items,dl,fin,sol,
   s:`${nm} ${ty==="trunk"?"drives an artic":"does multi-drop deliveries in a rigid"}. ${lim===540?`${T[0][0].toUpperCase()+T[0].slice(1)} has already used both of this week's 10-hour driving days, so today's limit is 9 hours.`:`${T[0][0].toUpperCase()+T[0].slice(1)} can use one of this week's 10-hour driving days today.`} Plan the start time and the breaks so the day is legal and the customers' times are met, without more breaks than needed.`,
   finTxt:tom<180?`finish by ${PRM(fin)}, because the lorry's needed for the next shift`:`finish by ${PRM(fin)}, because ${T[0]} starts at ${PRM(tom)} tomorrow and needs 11 hours' daily rest`,
   starts:[start-30,start-15,start,start+15,start+30]}}
 return null}
const PRPS={};// per practical: {sc scenario, start, brk:{gap:minutes}}
function prPlanSegs(sc,S){const segs=[],arr=[];let t=S.start;
 sc.items.forEach((it,i)=>{arr[i]=t;segs.push([t,t+it[2],it[0]]);t+=it[2];const b=S.brk[i]||0;if(b&&i<sc.items.length-1){segs.push([t,t+b,"brk"]);t+=b}});return {segs,arr,end:t}}
function prPlan(cfg){
 let S=PRPS[cfg.k];if(!S||!S.sc){const sc=prPlanGen(cfg.ty);S=PRPS[cfg.k]={sc,start:sc.starts[2],brk:{}}}
 const sc=S.sc,P=prPlanSegs(sc,S),A=prDay(P.segs),el=$("#v-practise");window.__pra[cfg.k]=()=>sc.sol;
 el.innerHTML=`${BACK("practise/pr","Practicals")}<div class="stack mt8">${PHEAD(cfg.t,`Practical · drivers' hours planning · ${esc(sc.nm)}'s day`)}
 <div class="card"><p class="small" style="font-size:15px;line-height:1.6">${esc(sc.s)}</p><ul class="small mt8" style="padding-left:18px;line-height:1.6">${sc.dl.map(d=>`<li>${esc(d[2])}</li>`).join("")}<li>${esc(sc.finTxt)}</li></ul></div>
 <div class="card"><div class="row" style="justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><h2 class="h3">Plan the day</h2><label class="prst">Start <select id="prstart">${sc.starts.map(m=>`<option value="${m}"${m===S.start?" selected":""}>${PRM(m)}</option>`).join("")}</select></label></div><p class="small mt8">Pick a start time, then choose a break between any two steps. Loading and unloading are other work, not breaks.</p>
  <ol class="prtl">${sc.items.map((it,i)=>`<li class="prit ${it[0]}"><span class="prtm">${PRM(P.arr[i])}</span><span class="prlb"><b>${esc(it[1])}</b><span class="small">${PRT[it[0]]} · ${PRD(it[2])}</span></span></li>${i<sc.items.length-1?`<li class="prbk"><label>Break <select data-bk="${i}">${[0,15,30,45,60].map(m=>`<option value="${m}"${(S.brk[i]||0)===m?" selected":""}>${m?m+" min":"None"}</option>`).join("")}</select></label></li>`:""}`).join("")}</ol></div>
 <div class="card"><div class="row" style="justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><h2 class="h3">The day as planned</h2></div>
  <div class="mt8">${prBar(P.segs)}</div>${PRKEY}
  <div class="prsum"><div><b>${PRD(A.drv)}</b><span>driving</span></div><div><b>${PRD(A.work)}</b><span>work</span></div><div><b>${PRD(A.brks)}</b><span>breaks</span></div><div><b>${PRM(P.end)}</b><span>finish</span></div></div></div>
 <div class="card"><button class="btn wide" type="button" id="prgo">${ic("check")}Check my plan</button><div id="prout"></div>${prNewBtn("prnew")}</div></div>`;
 $("#prstart").onchange=e=>{S.start=+e.target.value;prPlan(cfg)};
 $("#prnew").onclick=()=>{delete PRPS[cfg.k];prPlan(cfg);scrollTo(0,0)};
 el.querySelectorAll("[data-bk]").forEach(s=>s.onchange=()=>{const y=scrollY;S.brk[+s.dataset.bk]=+s.value;prPlan(cfg);scrollTo(0,y)});
 $("#prgo").onclick=()=>{
  const R=[];
  R.push([A.breakBad==null,"4 h 30 driving rule",A.breakBad==null?`Longest driving without a full break: ${PRD(A.maxRun)}.`:`By ${PRM(A.breakBad)} the driver has driven 4 h 30 without a 45-minute break (or 15 then 30). Longest stretch: ${PRD(A.maxRun)}. A break must be real time off: loading and unloading don't count.`]);
  R.push([A.drv<=sc.lim,`Daily driving (limit ${PRD(sc.lim)})`,`Total driving ${PRD(A.drv)}.${A.drv>sc.lim?" That's over today's limit.":""}`]);
  R.push([A.consBad==null,"Working time: no more than 6 hours in a row",A.consBad==null?`Longest run of work without a break of 15 minutes or more: ${PRD(A.maxCons)}.`:`By ${PRM(A.consBad)} the driver has worked 6 hours with no break. Driving counts as work.`]);
  R.push([A.brks>=A.needBrk,"Working time: enough break in total",`${PRD(A.work)} of work needs ${A.needBrk} minutes of breaks (30 if 6 to 9 hours, 45 if over 9). Planned: ${A.brks} minutes.`]);
  sc.dl.forEach(d=>{const at=P.arr[d[0]]+sc.items[d[0]][2];R.push([at<=d[1],esc(d[2].replace(/^./,c=>c.toUpperCase())),`Arrives ${PRM(at)}.`])});
  R.push([P.end<=sc.fin,"Finish time and daily rest",`Finishes ${PRM(P.end)}. Needed: ${esc(sc.finTxt)}.`]);
  const ok=R.filter(r=>r[0]).length,sc100=Math.round(ok/R.length*100);prSave(cfg.k,sc100);
  const ex=prPlanSegs(sc,sc.sol),exb=Object.entries(sc.sol.brk).map(([g,m])=>`${m} min after “${esc(sc.items[+g][1])}”`).join(", ");
  $("#prout").innerHTML=`<p class="mt"><span class="big">${ok}/${R.length}</span> <span class="small">${ok===R.length?"A legal plan that keeps the customers happy.":"Change the start time or breaks and check again."}</span></p><ul class="nbck mt8">${R.map(r=>prRes(r[0],r[1],r[2])).join("")}</ul>${ok===R.length?"":`<p class="small mt8">Hint: work out where the 4 h 30 falls first, then check the customers' times still work.</p>`}${ok===R.length||$("#prout").dataset.n?`<details class="mt8"><summary class="small" style="cursor:pointer;font-weight:700">One plan that works</summary><p class="small mt8">Start ${PRM(sc.sol.start)}; breaks: ${exb}. Finish ${PRM(ex.end)}.</p></details>`:""}<p class="small mt8"><a href="#learn/breaks">Breaks lesson</a> · <a href="#learn/wt">Working time lesson</a></p>`;
  $("#prout").dataset.n="1";$("#prout").scrollIntoView({block:"nearest"})};
}

// ===================== 2. Analyse a week of tachograph records (generated) =====================
const PRTW={k:"tacho1",t:"Analyse a week of records",u:1};
function prTwDay(st,D,fault){// st start minute, D total driving, fault "brk" | "brkw" | null
 for(let n=0;n<200;n++){const d1=prRi(150,255,5),rest=D-d1;let d2=prRi(100,250,5),d3=rest-d2;if(d3<60||d3>255)continue;if(fault&&d1+d2<=275)continue;
  const w1=prRi(20,50,5),s=[];let t=st;const add=(l,ty)=>{s.push([t,t+l,ty]);t+=l};
  add(15,"work");add(d1,"drive");add(w1,"work");
  if(fault==="brk")add(prPk([10,15,20,25]),"brk");else if(fault==="brkw"){}else add(prPk([45,45,60]),"brk");
  add(d2,"drive");add(prPk([45,45,60]),"brk");add(d3,"drive");add(prRi(15,30,5),"work");return s}
 return null}
function prTwGen(){const DN=["Monday","Tuesday","Wednesday","Thursday","Friday"];
 for(let n=0;n<300;n++){const nm=prPk(PRNM);const F=prShuf(["brk","brkw","daily","ext","rest","none","none","brk"]).slice(0,prPk([2,3,3]));
  const fd=[[],[],[],[],[]],days5=prShuf([0,1,2,3,4]);let di=0;
  F.forEach(f=>{if(f==="none")return;if(f==="ext"){const e=prShuf([0,1,2,3,4]).slice(0,3);e.forEach(i=>fd[i].push("x"));return}if(f==="rest"){fd[prPk([0,1,2,3])].push("rest");return}fd[days5[di++%5]].push(f)});
  const days=[];let st=prRi(300,420,15),ok=true,extN=0;
  for(let i=0;i<5;i++){const f=fd[i],D=f.includes("daily")?prRi(605,650,5):f.includes("x")?prRi(545,595,5):prRi(420,535,5);
   const s=prTwDay(st,D,f.includes("brk")?"brk":f.includes("brkw")?"brkw":null);if(!s||s[s.length-1][1]>1430){ok=false;break}
   days.push([DN[i],s]);const end=s[s.length-1][1];const rest=f.includes("rest")?prRi(480,535,5):prRi(660,780,15);st=end+rest-1440;if(st<60||st>660){if(i<4){ok=false;break}}}
  if(!ok)continue;
  const W={nm,days,prev:prRi(38*60,52*60,10),next:prRi(300,420,15)},T=prTachoTruth(W),bad=T.days.filter(d=>d.f.size).length;
  if(bad<2||bad>4)continue;W.T=T;
  W.s=`These are ${nm}'s driver card records for last week, Monday to Friday. ${nm} drove ${PRD(W.prev)} the week before. Tap a block on a bar to see its times, or open the full record. For each day, pick every infringement you find; then answer the two weekly questions.`;
  return W}
 return null}
const PRTI=[["brk","Drove 4 h 30 without a proper break"],["daily","Daily driving over the limit"],["ext","More than two 10-hour days this week"],["rest","Daily rest too short after this shift"]];
function prTachoTruth(W){const out=[];let ext=0,wk=0;
 W.days.forEach(([n,s],i)=>{const A=prDay(s),f=new Set();if(A.breakBad!=null)f.add("brk");
  if(A.drv>600)f.add("daily");else if(A.drv>540){ext++;if(ext>2)f.add("ext")}
  const nextStart=i<W.days.length-1?W.days[i+1][1][0][0]+1440:W.next+1440*3,rest=nextStart-A.end;if(rest<540)f.add("rest");
  wk+=A.drv;out.push({f,A,rest})});
 return {days:out,wk,two:wk+W.prev}}
let PRTS={sel:{},wk:null,two:null,W:null};
function prTacho(){
 if(!PRTS.W)PRTS.W=prTwGen();const W=PRTS.W,T=W.T,el=$("#v-practise");
 window.__pra.tacho1=()=>({days:T.days.map(d=>[...d.f]),wkh:Math.floor(T.wk/60),wkm:T.wk%60,two:T.two>5400?"Yes":"No"});
 el.innerHTML=`${BACK("practise/pr","Practicals")}<div class="stack mt8">${PHEAD(PRTW.t,`Practical · tachograph analysis · ${esc(W.nm)}'s week`)}
 <div class="card"><p class="small" style="font-size:15px;line-height:1.6">${esc(W.s)}</p>${PRKEY}</div>
 ${W.days.map(([n,s],i)=>`<div class="card prday"><div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap"><h2 class="h3">${n}</h2><span class="small">${PRM(s[0][0])} to ${PRM(s[s.length-1][1])}</span></div><div class="mt8">${prBar(s)}</div>
  <details class="mt8"><summary class="small" style="cursor:pointer;font-weight:700">Full record</summary><table class="prrec mt8"><tbody>${s.map(g=>`<tr><td>${PRM(g[0])}–${PRM(g[1])}</td><td>${PRT[g[2]]}</td><td>${PRD(g[1]-g[0])}</td></tr>`).join("")}</tbody></table></details>
  <div class="prch mt8" role="group" aria-label="${n} infringements">${PRTI.map(([k,t])=>`<button type="button" class="prc" data-d="${i}" data-k="${k}" aria-pressed="${!!(PRTS.sel[i]&&PRTS.sel[i][k])}">${t}</button>`).join("")}<button type="button" class="prc" data-d="${i}" data-k="none" aria-pressed="${!!(PRTS.sel[i]&&PRTS.sel[i].none)}">No infringement</button></div><div class="prfb" id="prfb${i}"></div></div>`).join("")}
 <div class="card"><h2 class="h3">The whole week</h2>
  <p class="mt8"><b>How much did ${esc(W.nm)} drive this week?</b> <span class="small">(the weekly limit is 56 hours)</span></p><div class="prf mt8"><label>Hours<input type="number" inputmode="numeric" data-wt="wkh" value="${PRTS.wkh??""}"></label><label>Minutes<input type="number" inputmode="numeric" data-wt="wkm" value="${PRTS.wkm??""}"></label></div><div class="prfb" id="prfbwk"></div>
  <p class="mt"><b>Is ${esc(W.nm)} over the 90-hour limit for the two weeks?</b></p><div class="prch mt8">${["Yes","No"].map(x=>`<button type="button" class="prc" data-w="two" data-v="${x}" aria-pressed="${PRTS.two===x}">${x}</button>`).join("")}</div><div class="prfb" id="prfbtwo"></div></div>
 <div class="card"><button class="btn wide" type="button" id="prgo">${ic("check")}Check my analysis</button><div id="prout"></div>${prNewBtn("prnew")}</div></div>`;
 $("#prnew").onclick=()=>{PRTS={sel:{},two:null,W:null};prTacho();scrollTo(0,0)};
 el.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{const i=+b.dataset.d,k=b.dataset.k,s=PRTS.sel[i]||(PRTS.sel[i]={});if(k==="none"){PRTS.sel[i]=s.none?{}:{none:1}}else{delete s.none;s[k]=!s[k]}
  b.closest(".prch").querySelectorAll(".prc").forEach(x=>x.setAttribute("aria-pressed",!!PRTS.sel[i][x.dataset.k]))});
 el.querySelectorAll("[data-wt]").forEach(f=>f.oninput=()=>{PRTS[f.dataset.wt]=f.value});
 el.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{PRTS[b.dataset.w]=b.dataset.v;b.closest(".prch").querySelectorAll(".prc").forEach(x=>x.setAttribute("aria-pressed",x.dataset.v===b.dataset.v))});
 $("#prgo").onclick=()=>{let ok=0;const tot=W.days.length+2;
  T.days.forEach((d,i)=>{const s=PRTS.sel[i]||{},pick=new Set(Object.keys(s).filter(k=>s[k]&&k!=="none")),right=pick.size===d.f.size&&[...pick].every(k=>d.f.has(k))&&(pick.size||s.none);if(right)ok++;
   const why=[];const A=d.A;
   why.push(d.f.has("brk")?`Driving reached 4 h 30 at ${PRM(A.breakBad)} without a qualifying break. A break under 15 minutes doesn't count, and other work isn't a break.`:`Breaks OK: longest driving without a full break was ${PRD(A.maxRun)}${A.maxRun>=270?" (exactly 4 h 30 is allowed)":""}.`);
   why.push(d.f.has("daily")?`Daily driving ${PRD(A.drv)}: over 10 hours is never allowed.`:d.f.has("ext")?`Daily driving ${PRD(A.drv)}: this is the third day over 9 hours this week, and only two 10-hour days are allowed.`:`Daily driving ${PRD(A.drv)}${A.drv>540?": over 9 hours, using one of the two 10-hour days":""}.`);
   why.push(d.f.has("rest")?`Rest after this shift: ${PRD(d.rest)}. Even a reduced daily rest must be at least 9 hours.`:`Rest after this shift: ${PRD(d.rest)}.`);
   $("#prfb"+i).innerHTML=`<div class="prv ${right?"ok":"no"}">${ic(right?"check":"x")}<span><b>${right?"Correct":"Not quite"}</b>: ${d.f.size?[...d.f].map(k=>PRTI.find(x=>x[0]===k)[1].toLowerCase()).join("; "):"no infringement"}.<br><span class="small">${why.join(" ")}</span></span></div>`});
  const twoY=T.two>5400?"Yes":"No",wkOk=PRTS.wkh!=null&&PRTS.wkh!==""&&(+PRTS.wkh)*60+(+(PRTS.wkm||0))===T.wk;
  if(wkOk)ok++;if(PRTS.two===twoY)ok++;
  $("#prfbwk").innerHTML=`<div class="prv ${wkOk?"ok":"no"}">${ic(wkOk?"check":"x")}<span><b>${PRD(T.wk)}</b>: ${W.days.map((d,i)=>PRD(T.days[i].A.drv)).join(" + ")}. ${T.wk>3360?"That's over the 56-hour weekly limit.":"Under the 56-hour weekly limit."}</span></div>`;
  $("#prfbtwo").innerHTML=`<div class="prv ${PRTS.two===twoY?"ok":"no"}">${ic(PRTS.two===twoY?"check":"x")}<span><b>${twoY}</b>: ${PRD(T.wk)} this week plus ${PRD(W.prev)} last week makes ${PRD(T.two)}, against 90 hours.</span></div>`;
  const s=Math.round(ok/tot*100);prSave(PRTW.k,s);
  $("#prout").innerHTML=`<p class="mt"><span class="big">${ok}/${tot}</span> <span class="small">${ok===tot?"Every infringement found.":"Read the notes under each day, then try again."}</span></p><p class="small mt8">Next step as transport manager: debrief ${esc(W.nm)} on each infringement, record the debrief, and check whether your planning caused any of them.</p><p class="small mt8"><a href="#learn/tacho">Tachographs lesson</a> · <a href="#learn/weekly">Weekly limits lesson</a></p>`;
  $("#prout").scrollIntoView({block:"nearest"})};
}

// ===================== 3. Cost and price three enquiries (generated) =====================
const PRCO={k:"cost1",t:"Price three enquiries",u:3};
/* where the firm is: [town, miles one way] for jobs a lorry can do in a day, and for two-day ones */const PRCOD={Stoke:[[["Southampton",175],["Newcastle",175],["Dover",225],["Exeter",205]],[["Aberdeen",375],["Inverness",395],["Plymouth",245]]],Warrington:[[["Southampton",220],["Newcastle",150],["Glasgow",205]],[["Aberdeen",340],["Inverness",370],["Dover",285]]],Northampton:[[["Newcastle",225],["Exeter",175],["Plymouth",215],["Manchester",135]],[["Glasgow",340],["Edinburgh",345]]],Doncaster:[[["Southampton",215],["Dover",225],["Glasgow",230]],[["Aberdeen",365],["Inverness",390],["Plymouth",300]]],Bristol:[[["Leeds",205],["Dover",205],["Liverpool",180],["Norwich",225]],[["Glasgow",370],["Edinburgh",375],["Newcastle",295]]],Leeds:[[["Glasgow",215],["Bristol",205],["Norwich",175]],[["Inverness",370],["Aberdeen",340],["Plymouth",315]]]};
function prCoGen(){for(let n=0;n<200;n++){const C={sd:prRi(560,640,10),rm:prRi(100,115,5)/100,mg:prPk([10,12,15,20]),dep:prPk(Object.keys(PRCOD))},T=PRCOD[C.dep].map(prPk);
 const J=[{n:`${C.dep} → ${T[0][0]}, back empty`,d:1,mi:T[0][1]*2,x:0,xt:""},{n:prPk([`Local multi-drop, ${prRi(6,12)} drops`,`Two store deliveries near ${C.dep}`,`Shunting between two sites, ${prRi(4,8)} trips`,`Pallets for ${prRi(5,9)} builders' merchants`]),d:1,mi:prRi(80,160,5),x:0,xt:""},{n:`Two-day trunk to ${T[1][0]}`,d:2,mi:T[1][1]*2,x:prPk([55,65,75]),xt:""}];
 J[2].xt=`Night out: £${J[2].x-30} allowance + £30 secure parking = £${J[2].x} extra`;
 const want=prShuf(["Accept","Counter","Decline",prPk(["Accept","Counter","Decline"])]).slice(0,3);
 J.forEach((j,i)=>{const c=C.sd*j.d+C.rm*j.mi+j.x,p=Math.round(c/(1-C.mg/100));j.off=want[i]==="Accept"?Math.ceil((p+prRi(0,60))/10)*10:want[i]==="Counter"?Math.round((c+(p-c)*(prRi(25,75)/100))/10)*10:Math.floor((c-prRi(20,120))/10)*10});
 Object.assign(C,{k:"cost1",jobs:J,s:`Your firm's figures for an artic: standing cost £${C.sd} a day, running cost ${Math.round(C.rm*100)}p a mile. You price for a ${C.mg}% profit margin on the selling price. House rule: accept if the offer meets your price, counter with your price if the offer covers the cost but not the margin, and decline if the offer doesn't cover the cost.`});
 if(new Set(J.map(j=>prDec(C,j))).size<2)continue;return C}}
const prCost=(C,j)=>C.sd*j.d+C.rm*j.mi+j.x;
const prPrice=(C,j)=>prCost(C,j)/(1-C.mg/100);
const prDec=(C,j)=>j.off>=Math.round(prPrice(C,j))?"Accept":j.off>=prCost(C,j)?"Counter":"Decline";
let PRCS={};
function prCosting(){
 if(!PRCS.C)PRCS.C=prCoGen();const C=PRCS.C,el=$("#v-practise");
 window.__pra.cost1=()=>C.jobs.map(j=>({c:+prCost(C,j).toFixed(2),p:Math.round(prPrice(C,j)),d:prDec(C,j)}));
 el.innerHTML=`${BACK("practise/pr","Practicals")}<div class="stack mt8">${PHEAD(PRCO.t,"Practical · job costing")}
 <div class="card"><p class="small" style="font-size:15px;line-height:1.6">${esc(C.s)}</p><p class="small mt8">Job cost = standing cost × days + running cost × miles + extras. Price for a margin = cost ÷ (1 − margin). Round to the nearest pound.</p></div>
 ${C.jobs.map((j,i)=>{const s=PRCS[i]||{};return `<div class="card"><p class="eyebrow">Enquiry ${i+1}</p><h2 class="h3 mt8">${esc(j.n)}</h2>
  <div class="prjs mt8"><span><b>${j.d}</b> day${j.d>1?"s":""}</span><span><b>${j.mi}</b> miles</span><span>Customer offers <b>£${j.off.toLocaleString()}</b></span></div>${j.xt?`<p class="small mt8">${esc(j.xt)}</p>`:""}
  <div class="prf mt"><label>Total cost (£)<input type="number" inputmode="decimal" data-c="${i}" data-f="c" value="${s.c??""}"></label><label>Your price (£)<input type="number" inputmode="decimal" data-c="${i}" data-f="p" value="${s.p??""}"></label></div>
  <div class="prch mt8">${["Accept","Counter","Decline"].map(x=>`<button type="button" class="prc" data-c="${i}" data-dec="${x}" aria-pressed="${s.d===x}">${x}</button>`).join("")}</div><div class="prfb" id="prcf${i}"></div></div>`}).join("")}
 <div class="card"><button class="btn wide" type="button" id="prgo">${ic("check")}Check my prices</button><div id="prout"></div>${prNewBtn("prnew")}</div></div>`;
 $("#prnew").onclick=()=>{PRCS={};prCosting();scrollTo(0,0)};
 el.querySelectorAll("input[data-c]").forEach(f=>f.oninput=()=>{const s=PRCS[f.dataset.c]||(PRCS[f.dataset.c]={});s[f.dataset.f]=f.value});
 el.querySelectorAll("[data-dec]").forEach(b=>b.onclick=()=>{const s=PRCS[b.dataset.c]||(PRCS[b.dataset.c]={});s.d=b.dataset.dec;b.closest(".prch").querySelectorAll(".prc").forEach(x=>x.setAttribute("aria-pressed",x.dataset.dec===s.d))});
 $("#prgo").onclick=()=>{let ok=0,tot=0;const g=v=>"£"+(+v).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});
  C.jobs.forEach((j,i)=>{const s=PRCS[i]||{},c=prCost(C,j),p=Math.round(prPrice(C,j)),dec=prDec(C,j);
   const cOk=s.c!=null&&s.c!==""&&Math.abs(+s.c-c)<=2,pOk=s.p!=null&&s.p!==""&&Math.abs(+s.p-p)<=2,dOk=s.d===dec;tot+=3;ok+=cOk+pOk+dOk;
   $("#prcf"+i).innerHTML=`<ul class="nbck mt8">${prRes(cOk,`Cost ${g(c)}`,`${g(C.sd)} × ${j.d} + ${j.mi} × ${Math.round(C.rm*100)}p${j.x?` + £${j.x} extras`:""} = ${g(C.sd*j.d)} + ${g(C.rm*j.mi)}${j.x?` + ${g(j.x)}`:""}`)}${prRes(pOk,`Price £${p.toLocaleString()}`,`${g(c)} ÷ ${(1-C.mg/100).toFixed(2)} = ${g(c/(1-C.mg/100))}. Check: profit ${g(c/(1-C.mg/100)-c)} is ${C.mg}% of the price.`)}${prRes(dOk,dec,dec==="Accept"?`The offer (£${j.off.toLocaleString()}) meets your price.`:dec==="Counter"?`The offer covers the cost (${g(c)}) but not your margin: counter at £${p.toLocaleString()}.`:`The offer is below your cost (${g(c)}): you'd lose money on every one.`)}</ul>`});
  const s=Math.round(ok/tot*100);prSave(PRCO.k,s);
  $("#prout").innerHTML=`<p class="mt"><span class="big">${ok}/${tot}</span> <span class="small">${ok===tot?"All three priced correctly.":"See the working under each enquiry."}</span></p><p class="small mt8">A margin is a share of the price; a markup is added to the cost. A ${C.mg}% markup would give a lower price than a ${C.mg}% margin.</p><p class="small mt8"><a href="#learn/cost">Costing lesson</a> · <a href="#practise/calc">More calculations</a></p>`;
  $("#prout").scrollIntoView({block:"nearest"})};
}

// ===================== list, routes and unit tiles =====================
const PRX=[];// extra practicals pushed by prac2.js: {k,t,u,d,i,run}
const PRALL=()=>[...PRPLAN.map(p=>({k:p.k,t:p.t,u:p.u,d:p.ty==="trunk"?"Plan an artic's trunk day: start time and breaks against the hours and working time rules. New day every time.":"Plan a multi-drop day: fit the breaks round timed drops. New day every time.",i:"clock",go:"#practise/pr/"+p.k})),
 {k:PRTW.k,t:PRTW.t,u:PRTW.u,d:"Read a week of driver card records and find every infringement. A different week every time.",i:"chart",go:"#practise/pr/"+PRTW.k},
 {k:PRCO.k,t:PRCO.t,u:PRCO.u,d:"Cost three enquiries, price them for your margin and decide which to take. New figures every time.",i:"trend",go:"#practise/pr/"+PRCO.k},
 ...PRX.map(p=>({k:p.k,tk:p.tk,t:p.t,u:p.u,d:p.d,i:p.i,go:"#practise/pr/"+p.k}))];
const prCard=p=>{const b=(st.pr||{})[p.k];return {h:p.go.slice(1),c:UC[p.u-1],i:p.i,t:p.t,d:p.d,p:b,m:b!=null?`Best ${b}%`:"Not tried"}};
function prHome(){
 $("#v-practise").innerHTML=`${BACK("practise","Practise")}<div class="stack mt8">${PHEAD("Practicals","Do the job, not just the quiz: realistic tasks built on the game's own rules and records. Each one is marked and explained.")}
 ${[...new Set(PRALL().map(p=>p.u))].sort((a,b)=>a-b).map(u=>`<h2 class="h3 mt">${esc(ULAB(u-1))}: ${esc(PATH[u-1].m)}</h2>${HUB(PRALL().filter(p=>p.u===u).map(prCard))}`).join("")}
 <div class="card"><p class="small">Want the whole job? The Job puts it all together. It's the round Game button.</p></div></div>`}
{const _rP=renderPractise;renderPractise=function(sub){
 if(sub==="pr"){const k=location.hash.slice(1).split("/")[2];const pl=PRPLAN.find(p=>p.k===k);if(pl)return prPlan(pl);if(k===PRTW.k)return prTacho();if(k===PRCO.k)return prCosting();const x=PRX.find(p=>p.k===k);if(x)return x.run();return prHome()}
 _rP(sub);
 const hm=$("#v-practise .hubmodes");if(hm&&!hm.querySelector("[data-prm]"))hm.insertAdjacentHTML("afterbegin",
 `<a class="mode m2" data-prm href="#practise/pr" style="text-decoration:none;color:inherit"><span class="mi">${ic("wrench")}</span><span><b>Practicals</b><span class="small">Do the job: plan a legal day, check tachographs, walk round a lorry, face a public inquiry, hunt hazards and more.</span><span class="meta" style="display:block">${PRALL().length} tasks</span></span></a>`)}}
{const _rL=renderLearn;renderLearn=function(k){_rL(k);
 const um=/^u(\d+)$/.exec(k||"");if(!um)return;const u=+um[1],L=PRALL().filter(p=>p.u===u);if(!L.length)return;
 const t=$("#v-learn .utiles");if(t&&!$("#v-learn [data-prx]"))t.insertAdjacentHTML("afterend",`<div data-prx class="prux"><h2 class="h3">Practicals</h2><p class="small mt8">Do the job: realistic tasks, marked and explained.</p><div class="mt8">${HUB(L.map(prCard))}</div></div>`)}}
