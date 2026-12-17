// ===================== Practicals part 5 (Unit 6 + NEBOSH units 1 and 2) =====================
// Generated each attempt (P3G). Uses helpers from prac.js (prRi, prPk, prShuf) and prac3.js (p3*).

// ===================== J. VAT and payroll (Unit 6) =====================
// Facts (GOV.UK, Dec 2026): VAT 20%; input tax blocked on business entertainment and on cars available for private use;
// staff entertainment can be reclaimed; insurance is exempt (no VAT, IPT instead); VED and wages are outside the scope of VAT;
// freight transport to or from a place outside the UK is zero-rated. Return and payment due 1 month + 7 days after the period.
// Employer NI 2026/27: 15% above £96 a week. Auto-enrolment: employer at least 3% of qualifying earnings, £120 to £967 a week.
const PRVTI=[["dsl","Diesel from the fuel card supplier",()=>prRi(28,55)*1000,1,"Fuel used for the business: VAT can be reclaimed."],
 ["tyr","Tyres and fitting",()=>prRi(3,9)*1000,1,"A normal business cost with VAT."],
 ["trk","New tractor unit",()=>prRi(85,110)*1000,1,"A lorry is a commercial vehicle, so the VAT can be reclaimed. The block only applies to cars."],
 ["prt","Workshop parts",()=>prRi(2,6)*1000,1,"A normal business cost with VAT."],
 ["xms","Staff Christmas party for all the drivers and office",()=>prRi(15,30)*100,1,"Entertaining your own staff isn't business entertainment, so the VAT can be reclaimed."],
 ["car","Car for the managing director, available for private use",()=>prRi(28,40)*1000,0,"VAT on a car available for private use is blocked: it can't be reclaimed."],
 ["ent","Hospitality box at the football for two big UK customers",()=>prRi(15,35)*100,0,"Business entertainment of UK customers: the VAT is blocked."],
 ["ins","Fleet insurance renewal",()=>prRi(9,16)*1000,0,"Insurance is exempt from VAT (it carries Insurance Premium Tax instead), so there's no VAT to reclaim."],
 ["ved","Vehicle tax (VED) and HGV levy",()=>prRi(4,9)*1000,0,"VED is outside the scope of VAT: no VAT is charged."],
 ["wag","Drivers' wages",()=>prRi(60,95)*1000,0,"Wages are outside the scope of VAT."]];
function prVtGen(){const q=prPk([["1 October to 31 December","7 February"],["1 January to 31 March","7 May"],["1 April to 30 June","7 August"],["1 July to 30 September","7 November"]]);
 const items=prShuf(PRVTI).slice(0,8).map(x=>{const net=x[2]();return {k:x[0],t:x[1],net,vat:x[3]?Math.round(net*.2):0,rec:x[3],why:x[4],noVat:["ins","ved","wag"].includes(x[0])}});
 const uk=prRi(150,260)*1000,intl=prRi(20,60)*1000,out=Math.round(uk*.2),inp=items.filter(i=>i.rec).reduce((a,i)=>a+i.vat,0);
 const rate=prPk([16.5,17,17.25,17.75,18]),hrs=prPk([45,48,50,52]),ot=prPk([1,1.25,1.5]),base=Math.min(hrs,45),g=+(base*rate+Math.max(0,hrs-45)*rate*ot).toFixed(2);
 const ni=+(Math.max(0,g-96)*.15).toFixed(2),pen=+(Math.max(0,Math.min(g,967)-120)*.03).toFixed(2);
 return {q,items,uk,intl,out,inp,net:out-inp,rate,hrs,ot,g,ni,pen,cost:+(g+ni+pen).toFixed(2),nm:prPk(PRNM)}}
P3G.vat1=prVtGen;
const PRVTQ={due:null,
 reg:[["90","When taxable turnover over the last 12 months goes over £90,000",3,"Or if you expect to go over it in the next 30 days alone."],["85","When turnover in a single tax year reaches £85,000",0,"The threshold is £90,000, measured over any rolling 12 months."],["any","As soon as the firm employs its first driver",0,"Employing people has nothing to do with VAT registration."]],
 ea:[["ea","It can cut the year's employer NI bill by up to £10,500, if the firm is eligible",3,""],["pay","It pays the drivers' pension contributions for the first year",0,""],["vat","It reduces the VAT the firm owes each quarter",0,""]]};
function prVat(){
 const S=p3S("vat1"),G=S.sc,el=$("#v-practise"),re=prVat,f=v=>"£"+v.toLocaleString(undefined,{minimumFractionDigits:0,maximumFractionDigits:2}),f2=v=>"£"+v.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});
 const dueO=[["ok",`${G.q[1]}: one month and seven days after the quarter ends`,3,"That's the deadline for both the return (through Making Tax Digital software) and the payment."],["end",`The day the quarter ends`,0,""],["3m","Three months after the quarter ends",0,""]];
 window.__pra.vat1=()=>({many:{rec:G.items.filter(i=>i.rec).map(i=>i.k)},n:{out:G.out,inp:G.inp,net:G.net,g:G.g,ni:G.ni,pen:G.pen,cost:G.cost},one:{due:"ok",reg:"90",ea:"ea"}});
 const steps=["VAT return","Payroll","Results"];let body="";
 if(S.st===0)body=`<div class="card"><p class="small" style="font-size:15px;line-height:1.6">You're preparing the VAT return for the quarter <b>${G.q[0]}</b>. Standard rate is 20%.</p>
  <table class="prrec mt8"><tbody><tr><td>UK haulage invoiced (net)</td><td style="text-align:right">${f(G.uk)}</td></tr><tr><td>International haulage, UK to France and back (net)</td><td style="text-align:right">${f(G.intl)}</td></tr></tbody></table><p class="small mt8">Carriage of goods to or from a place outside the UK is zero-rated: VAT at 0%.</p></div>
  ${p3Q("Which purchases can you reclaim VAT on?",`<p class="small mt8">Net amounts this quarter. Pick every one with VAT you can reclaim as input tax.</p>${p3Many(S,"rec",G.items.map(i=>[i.k,`${i.t} · ${f(i.net)}${i.noVat?"":` + VAT ${f(Math.round(i.net*.2))}`}`,i.rec,i.why]))}`)}
  ${p3Q("The return",`<div class="prf mt8">${p3In(S,"out","Output VAT on sales (£)")}${p3In(S,"inp","Input VAT you can reclaim (£)")}${p3In(S,"net","VAT to pay HMRC (£)")}</div>`)}
  ${p3Q("When are the return and payment due?",p3One(S,"due",dueO))}<div class="card"><button class="btn wide" type="button" data-p3st="1">Next: payroll${ic("arrow")}</button></div>`;
 else if(S.st===1)body=`<div class="card"><p class="small" style="font-size:15px;line-height:1.6">${esc(G.nm)} worked <b>${G.hrs} hours</b> last week at <b>${f2(G.rate)} an hour</b>. The first 45 hours are paid at the basic rate; any more are overtime at ${G.ot===1?"the basic rate":G.ot===1.25?"time and a quarter":"time and a half"}.</p>
  <table class="prrec mt8"><tbody><tr><td>Employer NI</td><td>15% of weekly pay above £96</td></tr><tr><td>Workplace pension (employer)</td><td>3% of qualifying earnings: weekly pay between £120 and £967</td></tr></tbody></table></div>
  ${p3Q("What does this week cost the firm?",`<div class="prf mt8">${p3In(S,"g","Gross pay (£)")}${p3In(S,"ni","Employer NI (£)")}${p3In(S,"pen","Employer pension (£)")}${p3In(S,"cost","Total cost to the firm (£)")}</div>`)}
  ${p3Q("What does the Employment Allowance do?",p3One(S,"ea",PRVTQ.ea))}${p3Q("When must a firm register for VAT?",p3One(S,"reg",PRVTQ.reg))}<div class="card"><button class="btn wide" type="button" data-p3st="2">Mark it${ic("check")}</button></div>`;
 else{const rec=p3MarkMany(S,"rec",G.items.map(i=>[i.k,`${i.t}`,i.rec,i.why])),N=k=>S.n[k],o1=p3Near(N("out"),G.out,1),o2=p3Near(N("inp"),G.inp,1),o3=p3Near(N("net"),G.net,1),
  p1=p3Near(N("g"),G.g,.02),p2=p3Near(N("ni"),G.ni,.02),p3=p3Near(N("pen"),G.pen,.02),p4=p3Near(N("cost"),G.cost,.05),due=p3MarkOne(S,"due","The deadline",dueO),ea=p3MarkOne(S,"ea","Employment Allowance",PRVTQ.ea),rg=p3MarkOne(S,"reg","VAT registration",PRVTQ.reg);
  const sc=p3Score("vat1",[[rec[0]/rec[1]*3,3],[o1+o2+o3,3],[due[0]/3,1],[p1+p2+p3+p4,4],[ea[0]/3,1],[rg[0]/3,1]]);
  const reclaim=G.items.filter(i=>i.rec);
  body=`<div class="card pilet"><p class="eyebrow">VAT and payroll</p>${p3Big(sc,sc>=85?"Your return and payroll would both be right first time.":"See the working below.")}</div>
  <div class="card"><h2 class="h3">Input tax</h2><ul class="nbck mt8">${rec[2]}</ul></div>
  <div class="card"><h2 class="h3">The return</h2><ul class="nbck mt8">${prRes(o1,`Output VAT ${f(G.out)}`,`20% of UK haulage ${f(G.uk)}. The international work is zero-rated: it goes on the return, but with no VAT.`)}${prRes(o2,`Input VAT ${f(G.inp)}`,reclaim.map(i=>f(i.vat)).join(" + "))}${prRes(o3,`To pay HMRC ${f(G.net)}`,`${f(G.out)} − ${f(G.inp)}.${G.net<0?" A negative figure means HMRC repays you.":""}`)}${due[2]}</ul></div>
  <div class="card"><h2 class="h3">Payroll</h2><ul class="nbck mt8">${prRes(p1,`Gross pay ${f2(G.g)}`,G.hrs>45?`45 × ${f2(G.rate)} + ${G.hrs-45} × ${f2(G.rate)} × ${G.ot}`:`${G.hrs} × ${f2(G.rate)}`)}${prRes(p2,`Employer NI ${f2(G.ni)}`,`(${f2(G.g)} − £96) × 15%`)}${prRes(p3,`Employer pension ${f2(G.pen)}`,`(${f2(Math.min(G.g,967))} − £120) × 3%`)}${prRes(p4,`Total cost ${f2(G.cost)}`,`About ${Math.round((G.cost/G.g-1)*100)}% on top of gross pay, before holiday pay. That's why the cost of a driver is more than the hourly rate.`)}${ea[2]}${rg[2]}</ul></div>
  <div class="card"><p class="small">Figures are for 2026/27. <a href="#learn/tax">Tax lesson</a> · <a href="#learn/pay">Payroll lesson</a></p><button class="btn ghost wide mt" type="button" data-p3re="vat1">${ic("arrow")}Try a new quarter</button></div>`}
 el.innerHTML=p3Top("VAT and payroll","Practical · tax and the cost of employing drivers",steps,S.st)+body+"</div>";p3Wire(el,S,re);
}
PRX.push({k:"vat1",t:"VAT and payroll",u:6,i:"chart",d:"Do a quarter's VAT return (what you can reclaim and what you can't) and work out what a driver's week really costs. New figures every time.",run:prVat});

// ===================== K. The inspector calls (NEBOSH unit 1) =====================
// Facts (HSE, legislation.gov.uk, Dec 2026): improvement notice gives at least 21 days and an appeal suspends it; a prohibition notice
// can take effect at once and an appeal doesn't suspend it; appeals go to an employment tribunal within 21 days; fee for intervention
// £188 an hour when there's a material breach. Fines can't be insured against.
const PRINC=[["emp","Compensation to the injured driver, paid by the employer's liability insurer",1],["veh","Repairs to the damaged lorry, under the motor policy",1],["exc","Insurance excess on the motor claim",0],["sick","Sick pay while the driver was off",0],["ot","Overtime to cover the work",0],["inv","Managers' time on the investigation",0],["ffi","HSE's fee for intervention",0],["fine","Court fine after the prosecution",0],["prem","Higher insurance premium at renewal",0],["lost","A contract lost because deliveries were missed",0]];
function prInsGen(){const costs=PRINC.map(c=>[c[0],c[1],c[2],c[0]==="emp"?prRi(18,45)*1000:c[0]==="veh"?prRi(6,14)*1000:c[0]==="ffi"?188*prRi(8,20):c[0]==="fine"?prRi(8,40)*1000:prRi(5,60)*100]);
 const sh=prShuf(costs).slice(0,8);if(!sh.some(c=>c[2]))sh[0]=costs[0];const un=sh.filter(c=>!c[2]).reduce((a,c)=>a+c[3],0),ins=sh.filter(c=>c[2]).reduce((a,c)=>a+c[3],0);
 return {costs:sh,un,ins,ffiH:(sh.find(c=>c[0]==="ffi")||[0,0,0,0])[3]/188}}
P3G.ins1=prInsGen;
const PRINQ={
 guard:[["pro","A prohibition notice: stop using it until it's made safe",3,"There's a risk of serious personal injury, so the inspector can stop the activity straight away."],["imp","An improvement notice with 21 days to fit a guard",0,"Too slow for a risk of serious injury: the machine would stay in use meanwhile."],["adv","Verbal advice: it's only one machine",0,""]],
 ra:[["imp","An improvement notice, giving at least 21 days to do it",3,"A breach that needs putting right, without an immediate risk of serious injury."],["pro","A prohibition notice stopping all loading",0,""],["pros","Straight to prosecution",0,"Possible for serious breaches, but a notice is the usual first step here."]],
 app:[["imp","The improvement notice is suspended until the appeal is decided; the prohibition notice stays in force",3,""],["both","Both are suspended until the appeal is heard",0,"A prohibition notice stays in force: the danger can't wait for the hearing."],["none","Neither is suspended",0,"An appeal does suspend an improvement notice."]],
 where:[["et","An employment tribunal, within 21 days",3,""],["mag","The magistrates' court, within 28 days",0,""],["hse","HSE's own complaints team, within 3 months",0,""]],
 duty:[["s2","The firm's duty to its own drivers and staff",0,"s2"],["s3","The firm's duty to visiting drivers and the public",0,"s3"],["s7","An employee's duty to take care and cooperate",0,"s7"],["s37","A director personally, for neglect or consent",0,"s37"]],
 proof:[["brd","Criminal: beyond reasonable doubt. Civil: on the balance of probabilities.",3,""],["same","Both on the balance of probabilities",0,""],["rev","Civil: beyond reasonable doubt. Criminal: on the balance of probabilities.",0,""]]};
const PRINDQ=[["A visiting driver is hit by your forklift in your yard","s3"],["Your yard manager ignores the one-way system and reverses without a banksman","s7"],["You don't train your own drivers on the tail lift","s2"],["The managing director knew the forklift brakes were faulty and told staff to carry on","s37"]];
function prIns(){
 const S=p3S("ins1"),G=S.sc,el=$("#v-practise"),re=prIns,f=v=>"£"+v.toLocaleString(),Q=PRINQ;S.ord.dq=S.ord.dq||prShuf(PRINDQ.map((_,i)=>i));
 window.__pra.ins1=()=>({many:{uni:G.costs.filter(c=>!c[2]).map(c=>c[0])},n:{un:G.un},one:{guard:"pro",ra:"imp",app:"imp",where:"et",proof:"brd",...Object.fromEntries(PRINDQ.map((d,i)=>["d"+i,d[1]]))}});
 const steps=["The cost","The visit","The law","Results"];let body="";
 if(S.st===0)body=`<div class="card"><p class="small" style="font-size:15px;line-height:1.6">Last year one of your drivers was crushed between a lorry and a loading bay while reversing. The board wants to know what it really cost. These are the costs:</p>
  <table class="prrec mt8"><tbody>${G.costs.map(c=>`<tr><td>${c[1]}</td><td style="text-align:right">${f(c[3])}</td></tr>`).join("")}</tbody></table></div>
  ${p3Q("Which of these were uninsured?",`<p class="small mt8">Pick every cost the firm had to pay itself.</p>${p3Many(S,"uni",G.costs.map(c=>[c[0],c[1],!c[2],""]))}`)}
  ${p3Q("Uninsured total",`<div class="prf mt8">${p3In(S,"un","Total uninsured cost (£)")}</div>`)}<div class="card"><button class="btn wide" type="button" data-p3st="1">Next: the inspector calls${ic("arrow")}</button></div>`;
 else if(S.st===1)body=`<div class="card p3ev"><p class="eyebrow">HSE visit · Tuesday</p><p class="small mt8" style="font-size:15px;line-height:1.6">An HSE inspector visits after a complaint. In the workshop, the tyre-changing machine's guard has been removed and a fitter is using it. In the warehouse there's no manual handling risk assessment for the 12 people who unload by hand.</p></div>
  ${p3Q("The tyre machine: what's the inspector likely to do?",p3One(S,"guard",Q.guard))}${p3Q("The missing risk assessment?",p3One(S,"ra",Q.ra))}
  ${p3Q("You appeal both notices. What happens meanwhile?",p3One(S,"app",Q.app))}${p3Q("Where do you appeal, and by when?",p3One(S,"where",Q.where))}
  <div class="card"><p class="small">The inspector found material breaches, so HSE will charge its fee for intervention: £188 an hour for the time spent.</p></div><div class="card"><button class="btn wide" type="button" data-p3st="2">Next: the law${ic("arrow")}</button></div>`;
 else if(S.st===2)body=`<div class="card"><h2 class="h3">Whose duty is it?</h2><p class="small mt8">Health and Safety at Work etc. Act 1974. Match each situation to the duty it falls under.</p>
  <div class="ivl mt8">${S.ord.dq.map(i=>{const d=PRINDQ[i];return `<div class="ivc"><p><b>${d[0]}</b></p><div class="prch mt8">${Q.duty.map(o=>`<button type="button" class="prc" data-p3o="d${i}" data-v="${o[0]}" aria-pressed="${S.a["d"+i]===o[0]}">${o[0].replace("s","Section ")}</button>`).join("")}</div></div>`}).join("")}</div>
  <dl class="p3fx2 mt">${Q.duty.map(o=>`<dt>${o[0].replace("s","Section ")}</dt><dd>${o[1]}</dd>`).join("")}</dl></div>
  ${p3Q("The injured driver sues for compensation and HSE also prosecutes. What standard of proof applies?",p3One(S,"proof",Q.proof))}<div class="card"><button class="btn wide" type="button" data-p3st="3">Mark it${ic("check")}</button></div>`;
 else{const uni=p3MarkMany(S,"uni",G.costs.map(c=>[c[0],c[1],!c[2],c[2]?"Covered by insurance.":c[0]==="fine"?"You can't insure against a fine.":c[0]==="ffi"?"HSE's fee is billed to the firm, which pays it itself.":"Not covered by insurance."])),un=p3Near(S.n.un,G.un,1);
  const ones=[["guard","The missing guard"],["ra","The missing risk assessment"],["app","Appeals"],["where","Where to appeal"],["proof","Standard of proof"]].map(([id,q])=>p3MarkOne(S,id,q,Q[id]));
  const dq=PRINDQ.map((d,i)=>{const r=S.a["d"+i]===d[1];return [r,prRes(r,`${d[0]}: ${d[1].replace("s","section ")}`,Q.duty.find(o=>o[0]===d[1])[1]+".")]});
  const sc=p3Score("ins1",[[uni[0]/uni[1]*3,3],[un?2:0,2],...ones.map(o=>[o[0]/o[1],1]),[dq.filter(x=>x[0]).length,dq.length]]);
  body=`<div class="card pilet"><p class="eyebrow">After the visit</p>${p3Big(sc,sc>=85?"You'd handle the inspector and the board well.":"See the notes below.")}<p class="small mt8">Insured costs were ${f(G.ins)}; uninsured ${f(G.un)}. The hidden, uninsured costs are usually the bigger part, and the business pays them itself: a strong financial reason to manage safety.</p></div>
  <div class="card"><h2 class="h3">The cost</h2><ul class="nbck mt8">${uni[2]}${prRes(un,`Uninsured total ${f(G.un)}`,G.costs.filter(c=>!c[2]).map(c=>f(c[3])).join(" + "))}</ul></div>
  <div class="card"><h2 class="h3">The visit and the law</h2><ul class="nbck mt8">${ones.map(o=>o[2]).join("")}${dq.map(x=>x[1]).join("")}</ul></div>
  <div class="card"><p class="small"><a href="#learn/nbwhy">Why manage safety lesson</a> · <a href="#learn/nblaw">The law lesson</a></p><button class="btn ghost wide mt" type="button" data-p3re="ins1">${ic("arrow")}Try new figures</button></div>`}
 el.innerHTML=p3Top("The inspector calls","Practical · NEBOSH why and how we manage safety",steps,S.st)+body+"</div>";p3Wire(el,S,re);
}
PRX.push({k:"ins1",t:"The inspector calls",u:7,i:"alert",d:"Work out what an accident really cost, handle an HSE visit and its notices, and match duties to the law.",run:prIns});

// ===================== L. Safe system of work (NEBOSH unit 2) =====================
// Risk = likelihood × severity on a 5 × 5 matrix: 1-4 low, 5-12 medium, 15-25 high (a common scheme, stated in the task).
const PRSSH=["Reversing lorries in the workshop yard","Working under a lorry on axle stands","Tyre inflation without a cage","Brake cleaner used in a closed pit","Climbing onto trailer roofs to check them","Lifting batteries by hand","Slippery oil on the workshop floor","Using the pressure washer near electrics"];
function prSsGen(){const hz=prShuf(PRSSH).slice(0,6).map(t=>{const L=prRi(1,5),Sv=prRi(1,5);return [t,L,Sv,L*Sv]});return {hz}}
P3G.ssw1=prSsGen;
const PRSSL=[["tell","Tell everyone affected and agree the job plan"],["off","Switch off the engine and take the key"],["iso","Turn off the battery isolator and lock it with your own padlock and tag"],["stor","Release stored energy: chock the wheels, drain the air tanks or cage the spring brakes"],["try","Try to start it, to prove it's safe"],["work","Do the work"]];
const PRSSP=[["tank","Going inside an empty diesel tank to clean it",1,"A confined space: permit, gas testing, rescue plan."],["hot","Welding near the fuel island",1,"Hot work where there's fuel: a permit controls fire risk."],["hv","Working on a live electrical panel",1,"Live electrical work needs a permit, if it's allowed at all."],["roof","Fixing the workshop roof lights",1,"Fragile roof work at height: a permit is usual."],["wip","Changing a wiper blade",0,"Low risk and routine: a normal safe working method is enough."],["tyre","Checking tyre pressures",0,"Routine work: no permit needed."]];
const PRSSC=[["nm","Near misses are reported every week and people hear what was done about them",1],["walk","Managers walk past people not wearing hi-vis",0],["help","Fitters helped write the new procedures",1],["acc","Training only happens after an accident",0],["tgt","When targets are tight, safety checks get skipped and nobody minds",0],["rep","The safety rep is asked before changes are made",1],["blame","After incidents, the first question is whose fault it was",0],["stop","Anyone can stop a job they think is unsafe, without trouble",1]];
const prSsBand=r=>r>=15?"High":r>=5?"Medium":"Low";
function prSsw(){
 const S=p3S("ssw1"),G=S.sc,el=$("#v-practise"),re=prSsw;S.seq=S.seq||[];S.ord.lo=S.ord.lo||prShuf(PRSSL.map((_,i)=>i));S.ord.cu=S.ord.cu||prShuf(PRSSC.map((_,i)=>i));
 const top=G.hz.map((h,i)=>[i,h[3]]).sort((a,b)=>b[1]-a[1]||a[0]-b[0]);
 window.__pra.ssw1=()=>({n:Object.fromEntries(G.hz.map((h,i)=>["r"+i,h[3]])),band:Object.fromEntries(G.hz.map((h,i)=>["b"+i,prSsBand(h[3])])),top:top[0][0],seq:PRSSL.map(x=>x[0]),many:{ptw:PRSSP.filter(x=>x[2]).map(x=>x[0])},cu:Object.fromEntries(PRSSC.map(c=>[c[0],c[2]?"pos":"neg"]))});
 const steps=["Rate the risks","Isolate it","Permits and culture","Results"];let body="";
 if(S.st===0)body=`<div class="card"><p class="small" style="font-size:15px;line-height:1.6">You're reviewing the workshop risk assessment. Score each hazard: risk = likelihood × severity (each 1 to 5). Bands: <b>1–4 low</b>, <b>5–12 medium</b>, <b>15–25 high</b>.</p></div>
  <div class="card"><div class="ivl">${G.hz.map((h,i)=>`<div class="ivc"><p><b>${h[0]}</b></p><p class="small mt8">Likelihood ${h[1]} · Severity ${h[2]}</p><div class="prf mt8">${p3In(S,"r"+i,"Risk score")}</div><div class="prch mt8">${["Low","Medium","High"].map(b=>`<button type="button" class="prc" data-p3o="b${i}" data-v="${b}" aria-pressed="${S.a["b"+i]===b}">${b}</button>`).join("")}</div></div>`).join("")}</div></div>
  ${p3Q("Which do you deal with first?",p3One(S,"top",G.hz.map((h,i)=>[String(i),h[0]]),0))}<div class="card"><button class="btn wide" type="button" data-p3st="1">Next: isolate a lorry${ic("arrow")}</button></div>`;
 else if(S.st===1)body=`<div class="card"><p class="small" style="font-size:15px;line-height:1.6">A fitter is about to replace a brake chamber. Put the safe system of work in order: tap the steps in the order they should happen.</p>
  <div class="fsl mt8">${S.ord.lo.map(i=>{const s=PRSSL[i],at=S.seq.indexOf(s[0]);return `<button type="button" class="prc fsi sqb" data-sq="${s[0]}" aria-pressed="${at>=0}"><span class="sqn">${at>=0?at+1:""}</span>${s[1]}</button>`}).join("")}</div>
  ${S.seq.length?`<button class="btn ghost wide mt" type="button" id="sqclr">Clear the order</button>`:""}</div><div class="card"><button class="btn wide" type="button" data-p3st="2">Next: permits and culture${ic("arrow")}</button></div>`;
 else if(S.st===2)body=`${p3Q("Which jobs need a permit to work?",p3Many(S,"ptw",PRSSP))}
  <div class="card"><h2 class="h3">Safety culture</h2><p class="small mt8">Is each a sign of a positive or a negative safety culture?</p><div class="ivl mt8">${S.ord.cu.map(i=>{const c=PRSSC[i];return `<div class="ivc"><p><b>${c[1]}</b></p><div class="prch mt8">${[["pos","Positive"],["neg","Negative"]].map(([v,t])=>`<button type="button" class="prc" data-p3o="c_${c[0]}" data-v="${v}" aria-pressed="${S.a["c_"+c[0]]===v}">${t}</button>`).join("")}</div></div>`}).join("")}</div></div>
  <div class="card"><button class="btn wide" type="button" data-p3st="3">Mark it${ic("check")}</button></div>`;
 else{let rg=0;const rh=G.hz.map((h,i)=>{const n=p3Near(S.n["r"+i],h[3],0),b=S.a["b"+i]===prSsBand(h[3]);rg+=(n?.5:0)+(b?.5:0);return prRes(n&&b,`${h[0]}: ${h[3]} (${prSsBand(h[3]).toLowerCase()})`,`${h[1]} × ${h[2]} = ${h[3]}.`)}).join("");
  const tp=S.a.top===String(top[0][0])||G.hz[+S.a.top]&&G.hz[+S.a.top][3]===top[0][1],sqOk=S.seq.join()===PRSSL.map(x=>x[0]).join(),ptw=p3MarkMany(S,"ptw",PRSSP);
  let cg=0;const ch=PRSSC.map(c=>{const r=S.a["c_"+c[0]]===(c[2]?"pos":"neg");if(r)cg++;return prRes(r,`${c[2]?"Positive":"Negative"}: ${c[1]}`,"")}).join("");
  const sc=p3Score("ssw1",[[rg,G.hz.length],[tp?1:0,1],[sqOk?3:0,3],[ptw[0]/ptw[1]*2,2],[cg/PRSSC.length*3,3]]);
  body=`<div class="card pilet"><p class="eyebrow">Workshop review</p>${p3Big(sc,sc>=85?"A safe system and a culture that keeps it working.":"See the notes below.")}</div>
  <div class="card"><h2 class="h3">Risk scores</h2><ul class="nbck mt8">${rh}${prRes(tp,`First priority: ${G.hz[top[0][0]][0]} (${top[0][1]})`,"Deal with the highest risk first; high risks need action before the work carries on.")}</ul></div>
  <div class="card"><h2 class="h3">Isolation</h2><ul class="nbck mt8">${prRes(sqOk,"Plan, switch off, isolate and lock off, release stored energy, prove it, then work",`${PRSSL.map((x,i)=>`${i+1}. ${x[1]}`).join(" ")}. Your order: ${S.seq.length?S.seq.map(k=>PRSSL.findIndex(x=>x[0]===k)+1).join(", "):"none"}. Proving it's dead comes after isolating and releasing stored energy, and before anyone starts work.`)}</ul></div>
  <div class="card"><h2 class="h3">Permits to work</h2><ul class="nbck mt8">${ptw[2]}</ul></div>
  <div class="card"><h2 class="h3">Safety culture</h2><ul class="nbck mt8">${ch}</ul></div>
  <div class="card"><p class="small"><a href="#learn/nbssw">Safe systems lesson</a> · <a href="#learn/nbcul">Culture lesson</a></p><button class="btn ghost wide mt" type="button" data-p3re="ssw1">${ic("arrow")}Try new risks</button></div>`}
 el.innerHTML=p3Top("Safe system of work","Practical · NEBOSH risk, safe systems and culture",steps,S.st)+body+"</div>";p3Wire(el,S,re);
 el.querySelectorAll("[data-sq]").forEach(b=>b.onclick=()=>{const k=b.dataset.sq,at=S.seq.indexOf(k);if(at>=0)S.seq.splice(at,1);else S.seq.push(k);const y=scrollY;re();scrollTo(0,y)});
 const c=$("#sqclr");if(c)c.onclick=()=>{S.seq=[];const y=scrollY;re();scrollTo(0,y)};
}
PRX.push({k:"ssw1",t:"Safe system of work",u:8,i:"wrench",d:"Score workshop risks, put a lock-off in the right order, decide which jobs need a permit and read the safety culture. New risks every time.",run:prSsw});
