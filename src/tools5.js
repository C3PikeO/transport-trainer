// ---------- exam plan to 13 April 2027, MDR day previews, Paper 2 crib sheet ----------
const EXAMD=new Date(2027,3,13),MDR1=new Date(2027,2,16);
// Weekly plan: [Monday date, heading, topic keys, extra tasks]
const EWK=[
 ["2026-12-14","Managing drivers 1",["lic","drv","hours"],["Read your exam body's six case studies once (specification, Appendix 1)"]],
 ["2026-12-21","Managing drivers 2 (Christmas week: keep it light)",["breaks","weekly"],[]],
 ["2026-12-28","Managing drivers 3",["wt","gb","tacho"],["Do one quick test of 20 questions"]],
 ["2027-01-04","Compliance and risk 1",["olic","mgr"],["Submit the ELCAS claim for the MDR course (provider 5682, course CILTTMCPC)"]],
 ["2027-01-11","Compliance and risk 2",["road","wts"],["Short case questions 1 and 2"]],
 ["2027-01-18","Compliance and risk 3",["reg","dg"],[]],
 ["2027-01-25","Compliance and risk 4",["enf","spec","ins"],["Short case questions 3 and 4"]],
 ["2027-02-01","Transport operations 1",["intl","carr","border"],[]],
 ["2027-02-08","Transport operations 2",["cost","env","data"],["Exam sums drill: 20 minutes"]],
 ["2027-02-15","Business operations 1",["biz","fin"],[]],
 ["2027-02-22","Business operations 2",["hr","comm","mkt"],["Paper 1 mock exam"]],
 ["2027-03-01","Mocks and weak spots",[],["Paper 1 mock exam","Weak spots twice","Paper 2 mock: Moorland Haulage"]],
 ["2027-03-08","Paper 2 practice",[],["Paper 2 mock: Severn Fresh Logistics","Prepare case studies 1 to 3","Print the Paper 2 crib sheet and check with MDR if you can use it"]],
 ["2027-03-15","MDR week 1",[],["MDR training 16 and 17 March","Paper 2 mock: Peak Bulk Haulage"]],
 ["2027-03-22","MDR week 2",[],["MDR training 22 and 23 March","Prepare case studies 4 to 6"]],
 ["2027-03-29","MDR week 3",[],["MDR training 30 and 31 March","Paper 1 mock exam"]],
 ["2027-04-05","MDR week 4",[],["MDR training 6 and 7 April","Readiness 80% or more"]],
 ["2027-04-12","Exam week",[],["MDR training 12 April","Pack ID, calculator, pens and allowed course materials","Exam: 13 April"]]
];
// Suggested topics for each MDR training day, in CILT module order. MDR's own timetable may differ.
const MDRD=[
 ["2027-03-16","Business law and commercial",["biz","comm"]],
 ["2027-03-17","Finance, people and performance",["fin","hr","mkt"]],
 ["2027-03-22","Drivers: licensing, CPC and hours",["lic","drv","hours","breaks"]],
 ["2027-03-23","Drivers: rest, working time and tachographs",["weekly","wt","gb","tacho"]],
 ["2027-03-30","Operator licensing and roadworthiness",["olic","mgr","road"]],
 ["2027-03-31","Weights, loads, accidents and insurance",["wts","spec","dg","reg","ins","enf"]],
 ["2027-04-06","Contracts, international and customs",["carr","intl","border"]],
 ["2027-04-07","Costing, vehicles, environment and data",["cost","env","data"]],
 ["2027-04-12","Revision and Paper 2 technique",[]]
];
const pd=s=>{const[y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)};
const fdt=d=>d.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});
const ewItems=(w,i)=>w[2].map(k=>["ew"+i+"-"+k,`Lesson and check: ${T[k]}`,k]).concat(w[3].map((x,j)=>["ew"+i+"-x"+j,x,null]));
const ewAll=()=>EWK.flatMap(ewItems);
function examCard(){const t=TODAY(),days=Math.max(0,dayDiff(t,EXAMD)),all=ewAll(),d=tv.plan||{},done=all.filter(x=>d[x[0]]).length;
 const nx=MDRD.find(x=>pd(x[0])>=t),nd=nx?dayDiff(t,pd(nx[0])):null;
 return `<a class="card plancard" href="#tools/exam"><span class="ti" style="--tc:var(--blue)">${ic("cal")}</span><span style="flex:1;min-width:0"><span class="eyebrow">Transport Manager exam · 13 April 2027</span><br><b style="font-size:17px">${days} days to go · ${done} of ${all.length} plan tasks done</b><div class="bar mt8"><i style="width:${all.length?done/all.length*100:0}%;background:var(--blue)"></i></div><span class="small">${nx&&nd<=1?`${nd?"Tomorrow":"Today"}: MDR training, ${esc(nx[1])}. Read the preview.`:nx?`Next MDR training day: ${fdt(pd(nx[0]))}`:"Good luck in the exam."}</span></span>${ic("arrow")}</a>`}
TOOLS.unshift({id:"exam",g:"Your plan",n:"Exam plan to 13 April",d:"Countdown, a week-by-week study plan and a preview to read the night before each MDR training day.",i:"cal",c:"var(--blue)",s:["cilt"],k:[]});
TP.exam={html:()=>`<div class="segtabs" id="exm"><button type="button" data-v="w" aria-pressed="true">Weekly plan</button><button type="button" data-v="m" aria-pressed="false">MDR day previews</button></div><div id="exl" class="mt"></div>`,
 init(){let v="w";const draw=()=>{const d=tv.plan||{},t=TODAY();
   if(v==="w")$("#exl").innerHTML=EWK.map((w,i)=>{const its=ewItems(w,i),dn=its.filter(x=>d[x[0]]).length,s=pd(w[0]),e=new Date(s.getTime()+6*86400000),now=t>=s&&t<=e,past=t>e;
    return `<section class="psec"${now?' style="outline:2px solid var(--blue);outline-offset:4px;border-radius:12px"':""}><div class="psh"><div><h3 class="h3">${fdt(s)}: ${esc(w[1])}${now?' <span class="tag">This week</span>':""}</h3></div><span class="stat ${dn===its.length?"good":past&&dn<its.length?"bad":dn?"info":""}">${dn}/${its.length}</span></div>
    <ul class="chk mt8">${its.map(([id,tx,k])=>`<li><label><input type="checkbox" data-pl="${id}"${d[id]?" checked":""}><span><b>${esc(tx)}</b>${k?`<span class="pmeta"><a class="plink" href="#lesson/${k}">Open lesson</a> <a class="plink" href="#learn/${k}">Notes</a></span>`:""}</span></label></li>`).join("")}</ul></section>`}).join("");
   else $("#exl").innerHTML=`<p class="small">Suggested topics for each training day, in the order of the course modules. When MDR send their timetable, follow theirs. Read the preview the night before.</p>`+MDRD.map(([ds,h,ks])=>{const day=pd(ds),dd=dayDiff(t,day);
    return `<details class="rh mt"${dd>=0&&dd<=1?" open":""}><summary><b>${fdt(day)}</b> · ${esc(h)}${dd===1?' <span class="tag">Tomorrow</span>':dd===0?' <span class="tag">Today</span>':""}</summary>${ks.length?ks.map(k=>`<div class="mt"><a href="#lesson/${k}"><b>${esc(T[k])}</b></a><ul class="small mt8" style="padding-left:18px;line-height:1.6">${[].concat(NOTES[k].b).slice(0,3).map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`).join(""):`<ul class="small mt8" style="padding-left:18px;line-height:1.6"><li>Bring your list of questions from the week.</li><li>Ask the tutor to go through a Paper 2 answer of yours.</li><li>Do a Paper 1 mock in the evening, then rest.</li></ul>`}</details>`}).join("");
   runT("exam")};
  $("#exm").addEventListener("click",e=>{const b=e.target.closest("[data-v]");if(!b)return;v=b.dataset.v;document.querySelectorAll("#exm button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.v===v));draw()});
  $("#exl").addEventListener("change",e=>{const x=e.target;if(!x.dataset.pl)return;tv.plan=tv.plan||{};tv.planu=tv.planu||{};if(x.checked){tv.plan[x.dataset.pl]=Date.now();delete tv.planu[x.dataset.pl]}else{delete tv.plan[x.dataset.pl];tv.planu[x.dataset.pl]=Date.now()}tsave();draw()});
  draw()},
 run(){const t=TODAY(),all=ewAll(),d=tv.plan||{},done=all.filter(x=>d[x[0]]).length,late=EWK.reduce((a,w,i)=>a+(pd(w[0]).getTime()+7*86400000<=t.getTime()?ewItems(w,i).filter(x=>!d[x[0]]).length:0),0),rd=readyOf(EXQ());
  return TILES([[String(Math.max(0,dayDiff(t,EXAMD))),"days to the exam","var(--blue)"],[String(Math.max(0,dayDiff(t,MDR1))),"days to MDR training",""],[`${done}/${all.length}`,"plan tasks done",done===all.length?"var(--green)":""],[rd+"%","exam readiness",rd>=80?"var(--green)":""]])+'<div class="mt">'+RES([late?["f",`<b>${late} task${late===1?"":"s"}</b> from past weeks still to do.`]:["p","You're on track with the weekly plan."],["p","Paper 1: 40 questions, 2 hours, pass 28. Paper 2: 3 case study questions, 2 h 15 min, pass 30 out of 60."],["w","Exam dates and course times are from your MDR booking: check them against MDR's joining instructions."]])+"</div>"}};

// ---------- Paper 2 crib sheet ----------
ONE.push("crib");
TOOLS.push({id:"crib",g:"Exam and reference",n:"Paper 2 crib sheet",d:"One printable sheet of the figures Paper 2 questions lean on: hours, working time, maintenance, weights, costing formulas and key limits.",i:"print",c:"var(--teal, #0a8f8f)",s:["cilt"],k:[]});
const CRIB=[
 ["Drivers' hours (GB/EU rules)",["Daily driving 9 h; 10 h twice a week","Weekly 56 h; any 2 weeks 90 h","Break 45 min after 4 h 30 driving, or 15 then 30","Daily rest 11 h (or 3 + 9 split); reduced 9 h up to 3 times between weekly rests","Daily rest within 24 h of the start of duty","Weekly rest 45 h (reduced 24 h, compensate within 3 weeks); start within 6 × 24 h","Regular weekly rest not in the cab; daily rest in the cab if sleeper and stationary"]],
 ["Working time (RTWTR)",["Average 48 h a week (17 or 26 weeks); max 60 h in a week","Break: 30 min if 6 to 9 h; 45 min over 9 h; never more than 6 h without one","Night work (00:00 to 04:00 for goods vehicles): 10 h working limit in 24 h","Keep records 2 years"]],
 ["Records and downloads",["Driver cards every 28 days; vehicle units every 90 days","Keep tachograph data at least 1 year","Maintenance records and defect reports 15 months"]],
 ["Maintenance",["Safety inspections every 4 to 13 weeks, by age and use","Vehicles or trailers 12 years or older: 6 weeks","Forward planner at least 6 months ahead","Brake performance at every inspection; without EBPMS at least 4 laden roller tests a year","Walkaround before use and at least once every 24 h; nil reports too","Tachograph calibration every 2 years","Tail lifts lifting people: LOLER thorough exam every 6 months (12 for goods only)"]],
 ["Costing",["Depreciation = (cost − residual) ÷ years","Standing cost per day = yearly standing costs ÷ working days","Fuel per mile = 4.546 ÷ mpg × price per litre","Running cost per mile = fuel + tyres + maintenance + AdBlue","Job cost = days × standing per day + miles × running per mile","Price for margin m% = cost ÷ (1 − m); mark-up m% = cost × (1 + m)"]],
 ["Weights and loads",["44 t 6-axle artic; 32 t 4-axle rigid (with road-friendly suspension)","Abnormal loads: up to 80 t 2 clear working days to road and bridge authorities; 80 to 150 t 5 days, plus 2 to police; over 150 t special order","STGO Cat 1 50 t (6 axles); Cat 2 80 t; Cat 3 150 t"]],
 ["Licensing and money",["Financial standing (standard): £8,000 first HGV, £4,500 each extra","Report relevant changes to the traffic commissioner within 28 days","CMR 8.33 SDR per kg; RHA £1,300 per tonne","Late payment: 8% + base rate; £40, £70 or £100 fixed sum","Employers' liability at least £5 million"]]
];
TP.crib={html:()=>`<p class="small">Paper 2 is open book: you can use the learning materials from your course, but not sample papers, mark schemes or full pages of handwritten notes. Ask MDR whether a printed sheet like this is allowed; if not, use it to revise and to tab your course book.</p><div class="crib mt">${CRIB.map(([h,l])=>`<section><h3 class="h3">${esc(h)}</h3><ul>${l.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></section>`).join("")}</div>`,init(){},run(){}};
