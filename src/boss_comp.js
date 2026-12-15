// ---------- Transport Boss: compliance — traffic commissioner public inquiries and DVSA maintenance investigations ----------
// Real process (GOV.UK, Dec 2026): call-up letter at least 21 days before the inquiry for an operator, 28 days for a
// transport manager; records requested in the letter go to the OTC by the stated time; powers under the Goods Vehicles
// (Licensing of Operators) Act 1995: s26 (warning, curtailment, suspension, revocation), s27 (mandatory revocation if a
// standard licence holder no longer has repute, financial standing or professional competence), s28 (disqualification),
// Schedule 3 (transport manager repute). Period of grace for financial standing: up to 6 months. Appeal: Upper Tribunal.
// DVSA maintenance investigation visit report (MIVR): 14 question sections, outcomes satisfactory, mostly satisfactory,
// unsatisfactory (explanation required), report to the traffic commissioners. Maintenance records kept for 15 months.

// "Learn why": a lesson link and, where there is one, the explainer video
function bWhy(keys,lab){keys=[...new Set([].concat(keys).filter(k=>k&&T[k]))];if(!keys.length)return "";
 return `<div class="bwhy"><span>${esc(lab||"Learn why")}</span>${keys.map(k=>`<div class="bwr"><b>${esc(T[k])}</b><a class="gmini" href="#lesson/${k}">${ic("book")}Lesson</a>${typeof VID!=="undefined"&&VID[k]?`<button type="button" class="gmini" data-vid="${k}">${ic("play")}Video</button>`:""}</div>`).join("")}</div>`}

// ---------- record keeping that the inquiry and the examiner look at ----------
// show answer options in a fixed but varied order, so the right one isn't always first
const bRot=(a,n)=>{const r=a.map((o,i)=>[o,i]),k=((n%r.length)+r.length)%r.length;return r.slice(k).concat(r.slice(0,k))};
function bLapse(k,x){(G.lapse=G.lapse||[]).push({d:G.day,k,x});if(G.lapse.length>200)G.lapse.splice(0,G.lapse.length-200)}
const bSince=(arr,days)=>(arr||[]).filter(x=>G.day-x.d<=days&&x.d>=(G.piFrom||-999));
function bAvail(){return G.cash+G.od} // usable cash plus the unused overdraft facility
function bPmiStats(v,days){const L=(v.pmis||[]).filter(p=>G.day-p.d<=(days||456)&&!p.first);
 return{n:L.length,late:L.filter(p=>p.gap>p.lim).length,road:L.filter(p=>p.bm!=="laden").length,miss:L.reduce((a,p)=>a+(p.miss||0),0),od:G.day-v.insp>bInt(v)*7}}

// ---------- undertakings ----------
const BUND={
 pmi6:["Safety inspections at least every 6 weeks, with a laden roller brake test at every one","road"],
 anal:["Tachograph data analysed every week, with infringements debriefed and signed by the driver","tacho"],
 dl:["Driver cards downloaded at least every 28 days and vehicle units at least every 90 days","tacho"],
 ddr:["A written driver defect reporting system, including nil-defect reports","road"],
 audit:["An independent compliance audit within 3 months, sent to the traffic commissioner","enf"],
 tmc:["The transport manager attends a 2-day refresher course within 3 months","mgr"]};
function bUndCheck(){(G.und||[]).forEach(u=>{let br=null;
  if(u.k==="pmi6"&&G.veh.some(v=>G.day-v.insp>42))br="a lorry went past 6 weeks without a safety inspection";
  if(u.k==="anal"&&bLastWeekRecs().length&&!G.did.anal)br="last week's tachograph data wasn't analysed";
  if(u.k==="dl"&&(G.drv.some(d=>G.day-d.card>28)||G.veh.some(v=>G.day-v.vu>90)))br="downloads were overdue";
  if(br){u.br=(u.br||0)+1;bLapse("und",`Undertaking broken: ${br}`);bMsg("Office of the Traffic Commissioner",`A reminder: you gave an undertaking that "${BUND[u.k][0].toLowerCase()}". Our records show ${br}. Breaking an undertaking can lead to regulatory action.`,{why:["enf"]},"info")}})}

// ---------- public inquiry ----------
const BPII={
 proh:{law:"Section 26(1)(c)(iii)",k:"road",ev:["maint","ddr"],t:n=>`Prohibition notices issued to your vehicles or drivers (${n} recently).`},
 mivr:{law:"Section 26(1)(f)",k:"road",ev:["maint","ddr"],t:()=>`DVSA's maintenance investigation was reported to the traffic commissioner. You undertook to keep your vehicles fit and serviceable.`},
 hours:{law:"Section 26(1)(f)",k:"tacho",ev:["tacho"],t:n=>`Drivers' hours and tachograph offences (${n} recently). You undertook that the rules would be observed and records kept.`},
 fs:{law:"Section 27(1)(a)",k:"olic",ev:["fin"],t:()=>`Whether you still have appropriate financial standing: ${gmoney(bFS(G.auth))} for ${G.auth} vehicle${G.auth>1?"s":""}.`},
 und:{law:"Section 26(1)(f)",k:"enf",ev:["maint","tacho"],t:()=>`Undertakings you gave the traffic commissioner have not been kept.`},
 rep:{law:"Section 27(1)(a) and Schedule 3",k:"mgr",ev:["lic"],t:()=>`Whether the operator and its transport manager remain of good repute, and whether you exercise continuous and effective management.`}};
const BEVN={maint:"Maintenance records for every lorry, 15 months: safety inspection sheets, brake test results, repairs",ddr:"Driver defect reports and how each defect was dealt with",tacho:"Tachograph analysis, infringement debriefs, and driver card and vehicle unit downloads",fin:"Bank statements for the last 3 months, with the overdraft facility letter",lic:"Driver licence checks and Driver CPC records",tm:"Your own evidence as transport manager: what you check, how often, and what you do about it"};
function bPIIssues(){const I=[],p=bSince(G.proh,91).length,h=bSince(G.lapse,91).filter(x=>x.k==="hrs").length,ub=(G.und||[]).reduce((a,u)=>a+(u.br||0),0);
 if(p)I.push({k:"proh",n:p});if(h)I.push({k:"hours",n:h});if(ub)I.push({k:"und",n:ub});if(G.rep<=2)I.push({k:"rep"});if(G.fsWarn&&G.fsWarn.n>=2)I.push({k:"fs"});return I}
function bPITrig(){if(G.pi&&G.pi.st!=="done")return 0;if(G.day<(G.piCool||0))return 0;
 return bSince(G.proh,91).length>=2||G.rep<=1.5||(G.fsWarn&&G.fsWarn.n>=2)||(G.und||[]).reduce((a,u)=>a+(u.br||0),0)>=2||bSince(G.lapse,91).filter(x=>x.k==="hrs").length>=4}
function bPICall(extra){if(G.pi&&G.pi.st!=="done"){if(extra&&!G.pi.iss.some(x=>x.k===extra))G.pi.iss.push({k:extra,n:1});return}
 const iss=bPIIssues();if(extra&&!iss.some(x=>x.k===extra))iss.unshift({k:extra,n:1});if(!iss.length)iss.push({k:"rep"});
 if(!iss.some(x=>x.k==="rep"))iss.push({k:"rep"});
 let date=G.day+28;while(bDow(date)>4)date++;const ev=[...new Set(iss.flatMap(x=>BPII[x.k].ev).concat(["maint","tm"]))];
 G.pi={st:"called",called:G.day,date,due:date-7,iss,ev,got:{},sent:0,prep:{},qa:null,step:0,und:{},res:null,venue:"Jubilee House, Bristol"};
 bMsg("Office of the Traffic Commissioner",`Call-up letter: ${G.co} and you as transport manager are called to a public inquiry on ${bfdl(date)} at 10:00. Send the evidence listed in the letter by ${bfds(date-7)}. Open the Office tab to read the letter and prepare.`,{why:["enf","olic"]},"info");
 G.rep=Math.max(G.rep,.5);if(G.tab!=="office")bToast("Letter from the traffic commissioner. See the Office tab.")}
function bEval(k){const L=[],ok=(g,t)=>L.push([g,t]);let q=1;
 if(k==="maint"){let n=0,late=0,road=0,miss=0,od=0;G.veh.forEach(v=>{const s=bPmiStats(v);n+=s.n;late+=s.late;road+=s.road;miss+=s.miss;od+=s.od?1:0});
  const due=G.veh.some(v=>G.day-((v.pmis||[])[0]||{d:v.insp}).d>bInt(v)*7);ok(n>0||!due,n?`${n} safety inspection record${n===1?"":"s"} on file for ${G.veh.length} lorr${G.veh.length===1?"y":"ies"}.`:due?"No safety inspection records on file, though inspections were due.":"No inspections due yet: the lorries are new to the fleet.");
  ok(!late,late?`${late} inspection${late>1?"s were":" was"} done late, past the planned interval.`:"Every inspection was done on time.");
  ok(!road,road?`${road} inspection${road>1?"s":""} without a laden roller brake test.`:"Laden roller brake test at every inspection.");
  ok(!miss,miss?`${miss} defect${miss>1?"s":""} on inspection sheets signed off without repair.`:"Every defect found at inspection was repaired before sign-off.");
  ok(!od,od?`${od} lorr${od>1?"ies are":"y is"} overdue an inspection right now.`:"Every lorry is in date for its inspection today.");
  q=1-Math.min(1,late*.12+road*.05+miss*.12+od*.25)}
 if(k==="ddr"){const D=G.ddr||{ok:0,bad:0};
  if(!D.ok&&!D.bad){ok(0,"No defect reports on file at all. With no nil-defect reports, there's no proof the checks happen.");q=.55}
  else{ok(1,`${D.ok+D.bad} driver defect report${D.ok+D.bad>1?"s":""} on file.`);ok(!D.bad,D.bad?`${D.bad} lorr${D.bad>1?"ies were":"y was"} sent out with a defect that should have been fixed first.`:"Every reported defect was dealt with correctly.");q=1-Math.min(1,D.bad*.2)}}
 if(k==="tacho"){const wk=Object.keys(G.anw||{}).length,an=Object.keys(G.anl||{}).length,dl=bSince(G.lapse,180).filter(x=>x.k==="tacho").length,hr=bSince(G.lapse,91).filter(x=>x.k==="hrs").length;
  ok(!wk||an>=wk,wk?`Tachograph analysis done for ${Math.min(an,wk)} of ${wk} weeks with driving.`:"No full weeks of records yet.");
  ok(!dl,dl?`${dl} download${dl>1?"s were":" was"} overdue.`:"Every card and unit downloaded on time.");
  ok(!hr,hr?`${hr} drivers' hours or tachograph offence${hr>1?"s":""} found by DVSA.`:"No drivers' hours offences found by DVSA.");
  q=1-Math.min(1,(wk?Math.max(0,wk-an)/wk*.6:0)+dl*.1+hr*.08)}
 if(k==="fin"){const a=G.fs3&&G.fs3.length?G.fs3.reduce((x,y)=>x+y,0)/G.fs3.length:bAvail(),need=bFS(G.auth);
  ok(a>=need,`Average available funds over 3 months: ${gmoney(a)} (bank balance plus unused overdraft). Needed: ${gmoney(need)}.`);
  ok(bAvail()>=need,`Available today: ${gmoney(bAvail())}.`);q=a>=need?1:Math.max(0,a/need-.4)}
 if(k==="lic"){const lc=bSince(G.lapse,180).filter(x=>x.k==="mgr").length,nc=G.drv.filter(d=>d.seen==="Not checked").length,cpc=G.drv.filter(d=>d.cpcExp<bWeek()&&d.cpch<35).length;
  ok(!lc&&!nc,nc?`${nc} driver${nc>1?"s have":" has"} never had a licence check.`:lc?`${lc} licence check${lc>1?"s were":" was"} overdue.`:"Licence checks done on time for every driver.");
  ok(!cpc,cpc?`${cpc} driver${cpc>1?"s":""} without a valid Driver CPC.`:"Every driver holds a valid Driver CPC.");q=1-Math.min(1,lc*.15+nc*.3+cpc*.3)}
 if(k==="tm"){const l=bSince(G.lapse,91).length;ok(l<3,l?`${l} compliance lapse${l>1?"s":""} in the last 3 months: missed downloads, checks or inspections.`:"No compliance lapses in the last 3 months.");
  ok(!!G.did.anal,G.did.anal?"Tachograph analysis is done for this week.":"This week's tachograph analysis isn't done yet.");q=1-Math.min(1,l*.1)+(G.did.anal?0:-.1)}
 return{q:Math.max(0,Math.min(1,q)),L,d:G.day}}
// hearing questions: [question, [answer, score, why]]
const BPIQ={
 proh:["Your lorries have had prohibitions. Who is responsible for a vehicle's roadworthiness, and what went wrong?",[
  ["The operator is. I accept our system didn't catch it, and here is what I've changed since.",1,"Right. The operator can't hand the responsibility to the driver or the garage. Owning it and showing change is what persuades a traffic commissioner."],
  ["The driver should have spotted it on his walkaround.",-1,"Blaming drivers suggests you don't understand your own duty. The operator is responsible for roadworthiness."],
  ["The garage inspected it, so it's really their fault.",-1,"You can contract the work out but not the responsibility. The operator answers for it."]]],
 mivr:["DVSA's examiner found your maintenance system unsatisfactory. Why should I believe it's fixed?",[
  ["Here's the forward planner, every inspection since, the laden brake test results and the repairs, all signed off.",1,"Evidence beats promises. Records showing the system now works are what counts."],
  ["We've had a lot on, but I'll sort it.",-1,"A promise without evidence carries little weight."],
  ["The examiner was picky. The lorries are fine.",-1,"Challenging the findings without evidence damages your credibility."]]],
 hours:["Your drivers have hours and tachograph offences. What do you do with the tachograph data?",[
  ["I analyse it every week, debrief every infringement with the driver, get it signed, and escalate repeat offences.",1,"That's the system DVSA and traffic commissioners expect to see."],
  ["The software flags anything wrong, so I rely on that.",0,"Software only finds infringements. You have to act on them: debrief, train and discipline."],
  ["My drivers are experienced. They know the rules.",-1,"Trusting drivers without checking is exactly what leads to offences. The operator must monitor."]]],
 fs:["How can you show me you have the money to run this licence properly?",[
  ["Three months of bank statements and the overdraft facility letter, averaging above the level needed.",1,"Right. Usable cash and an undrawn overdraft can count. It must be shown over time, not on one day."],
  ["A director will put money in next week.",-1,"Short-term fixes aren't enough. The traffic commissioner wants to see the money is reliably available."],
  ["We're owed a lot by customers.",0,"Collectable debts can help, but you'd need to evidence them, and they don't replace money in the bank."]]],
 und:["You gave undertakings and didn't keep them. Why should I accept new ones?",[
  ["I accept that. I'm offering an independent audit so you don't have to rely on my word.",1,"Independent verification rebuilds trust after broken promises."],
  ["I forgot about some of them.",-1,"Undertakings are binding promises to the traffic commissioner. Forgetting them is a serious failing."],
  ["They were too strict for a small firm.",-1,"If you couldn't keep them, you shouldn't have given them."]]],
 rep:["As transport manager, how do you exercise continuous and effective management of the transport operation?",[
  ["Weekly tacho analysis and debriefs, downloads on time, licence checks, a maintenance planner, and I check the records myself.",1,"That describes real, continuous management: the test in Schedule 3."],
  ["I'm also the director, so I'm busy with the business. The drivers know what to do.",-1,"A transport manager who doesn't actively manage puts their repute at risk."],
  ["I sign whatever the drivers and the garage hand me.",-1,"Signing without checking isn't management. Repute is at stake."]]]};
function bPIStart(){const p=G.pi;p.qa=p.iss.map(x=>x.k).filter((k,i,a)=>a.indexOf(k)===i).slice(0,3);if(!p.qa.includes("rep"))p.qa.push("rep");p.ans={};p.step=1}
function bPIDecide(){const p=G.pi,iss=p.iss,W={proh:1.6,mivr:3,hours:1,fs:1.5,und:1.2,rep:.8};let sev=0,mit=0;const why=[];
 iss.forEach(x=>{sev+=x.k==="proh"?Math.min(6,1.6*x.n):x.k==="hours"?Math.min(4,.6*x.n+.6):x.k==="und"?Math.min(4,1.2*x.n):W[x.k]});
 if(G.rep<=1)sev+=1.5;if((G.piLog||[]).some(l=>G.day-l.day<730))sev+=2;
 const ev=p.ev.map(k=>p.got[k]?p.got[k].q:0),eq=ev.reduce((a,b)=>a+b,0)/ev.length;
 if(!p.sent){mit-=1.5;why.push([0,"You sent no evidence, so the traffic commissioner had little to go on."])}
 else if(p.sent>p.due){mit+=.4;why.push([0,"Your evidence arrived late, so it carried less weight."])}else{mit+=1;why.push([1,"Your evidence arrived on time."])}
 if(p.sent){mit+=eq*3;why.push([eq>=.7,`The records themselves were ${eq>=.85?"strong":eq>=.6?"mixed":"poor"}.`])}if(eq<.5){sev+=1;why.push([0,"The records show the failings were systemic, not one-offs."])}
 const imp=[["No lorry overdue an inspection",!G.veh.some(v=>G.day-v.insp>bInt(v)*7)],["Tachograph analysis done since the call-up",Object.keys(G.anl||{}).some(w=>+w>=bWk(p.called))],["Downloads in date",!G.drv.some(d=>G.day-d.card>28)&&!G.veh.some(v=>G.day-v.vu>90)],["No open safety defects",!G.veh.some(v=>v.faults.some(f=>!f.fixed&&f.sev>=2))]];
 if(iss.some(x=>x.k==="fs"))imp.push(["Financial standing met now",bAvail()>=bFS(G.auth)]);
 const im=imp.filter(x=>x[1]).length;mit+=im*.35;why.push([im>=imp.length-1,`Improvements since the call-up: ${im} of ${imp.length}.`]);
 if(p.prep.audit){mit+=1;why.push([1,"You commissioned an independent compliance audit: insight, not just promises."])}
 if(p.prep.tmc){mit+=.6;why.push([1,"You've already done a transport manager refresher course."])}
 if(p.prep.sol){mit+=.4}
 let qs=0;Object.keys(p.ans).forEach(k=>{const s=BPIQ[k][1][p.ans[k]][1];qs+=s;mit+=s>0?.6:s<0?-1.2:0});
 why.push([qs>0,qs>0?"Your answers showed you understand your duties.":"Some answers suggested you don't fully understand your duties."]);
 const uo=Object.keys(p.und).filter(k=>p.und[k]),rel=uo.filter(k=>iss.some(x=>BUND[k][1]===BPII[x.k].k||(k==="audit")||(k==="tmc"&&x.k==="rep")||(k==="pmi6"&&(x.k==="proh"||x.k==="mivr"))||(k==="anal"&&x.k==="hours"))).length;
 mit+=Math.min(1.2,rel*.4);if(uo.length)why.push([1,`You offered ${uo.length} undertaking${uo.length>1?"s":""}.`]);
 const net=sev-mit;let out=net<=-3?"none":net<=1?"warn":net<=3?"curt":net<=5?"susp":"revoke";
 if(out==="none"&&iss.some(x=>x.k==="mivr"||(x.k==="proh"&&x.n>=2)))out="warn";
 // financial standing is mandatory under section 27: revoke unless a period of grace is still available
 let grace=0;if(iss.some(x=>x.k==="fs")){const a=G.fs3&&G.fs3.length?G.fs3.reduce((x,y)=>x+y,0)/G.fs3.length:bAvail();if(a<bFS(G.auth)&&bAvail()<bFS(G.auth)){if(!G.fsGrace){grace=1;if(out==="none")out="warn"}else out="revoke"}}
 if(out==="curt"&&G.auth<=1)out="susp";
 const tm=out==="revoke"?"lost":out==="susp"||out==="curt"?"tarnished":"retained";
 p.res={out,tm,net,sev,mit,why,grace,und:uo,day:G.day};return p.res}
function bPIApply(){const p=G.pi,r=p.res;p.st="done";(G.piLog=G.piLog||[]).unshift({day:G.day,out:r.out,tm:r.tm});G.piCool=G.day+56;G.piFrom=G.day;
 (G.und=G.und||[]);r.und.forEach(k=>{if(!G.und.some(u=>u.k===k))G.und.push({k,from:G.day,br:0})});
 if(r.und.includes("pmi6"))G.mplan=Math.min(G.mplan||6,6),G.rbt=1;if(r.und.includes("audit")&&!p.prep.audit)bPay(-1200,"Independent compliance audit (undertaking)","lic");if(r.und.includes("tmc")&&!p.prep.tmc)bPay(-395,"Transport manager refresher course (undertaking)","lic");
 if(r.grace){G.fsGrace=G.day+182;G.fsWarn={n:0}}
 if(r.out==="none")G.rep=Math.max(G.rep,3.5);if(r.out==="warn")G.rep=Math.max(G.rep,3);
 if(r.out==="curt"){G.rep=Math.max(G.rep,2.5);const v=G.veh[G.veh.length-1];G.lic.cur={until:bWorkAdd(G.day,20),v:v.id};bMsg("Office of the Traffic Commissioner",`Curtailment: your authority is reduced by one vehicle until ${bfds(G.lic.cur.until)}. ${v.reg} must not be used until then.`,{why:["enf"]},"info")}
 if(r.out==="susp"){G.rep=Math.max(G.rep,2);G.lic.sus=bWorkAdd(G.day,10);bMsg("Office of the Traffic Commissioner",`Suspension: your licence is suspended until ${bfds(G.lic.sus)}. None of your lorries may be used for hire or reward. You can subcontract work to another licensed haulier.`,{why:["enf"]},"info")}
 if(r.out==="revoke")G.over="revoked";G.ts=null;bSave()}
const BPIO={none:["No further action","The traffic commissioner is satisfied, for now, that you can be trusted to comply. The issues stay on your record."],
 warn:["Formal warning","A formal warning is recorded on your licence. Any further failings will be viewed seriously."],
 curt:["Curtailment","Your authority is cut by one vehicle for 4 weeks. Leases and wages still have to be paid."],
 susp:["Suspension","Your licence is suspended for 2 weeks. No lorry can run for hire or reward, but your costs keep going."],
 revoke:["Revocation","Your licence is revoked. You're disqualified from holding a licence (section 28), and you lose your good repute as a transport manager (Schedule 3). You could appeal to the Upper Tribunal, but the firm can't trade meanwhile."]};
function bTSpi(t){const p=G.pi;if(!p)return `<p class="muted">No inquiry.</p>`;
 const letter=`<div class="gform otc"><div class="otch"><span>Office of the Traffic Commissioner</span><small>Western Traffic Area</small></div>
  <p class="small">${bfd(p.called)}</p><p><b>Goods Vehicles (Licensing of Operators) Act 1995: call to public inquiry</b></p>
  <p class="small">${esc(G.co)}, and you as nominated transport manager, are called to a public inquiry at ${esc(p.venue)} on <b>${bfdl(p.date)} at 10:00</b>. The traffic commissioner will consider:</p>
  <ol class="small">${p.iss.map(x=>`<li><b>${BPII[x.k].law}:</b> ${esc(BPII[x.k].t(x.n||1))}</li>`).join("")}</ol>
  <p class="small">If the traffic commissioner finds these matters proved, the powers available include a warning, curtailment, suspension or revocation of the licence, disqualification, and a finding that the transport manager has lost good repute.</p>
  <p class="small"><b>Send the following to this office by ${bfdl(p.due)}:</b></p><ul class="small">${p.ev.map(k=>`<li>${esc(BEVN[k])}</li>`).join("")}</ul></div>`;
 if(p.step===0){const days=p.date-G.day;
  return `<h2>Public inquiry</h2>${letter}
  <h3 class="gh">Your evidence bundle</h3><p class="muted small">Pull each set of records and read what they show. Fix what you can before you send it: improvements since the call-up count.</p>
  ${p.ev.map(k=>{const g=p.got[k];return `<div class="gform"><div class="gfh"><b>${esc(BEVN[k])}</b>${g?`<small>Pulled ${bfds(g.d)}</small>`:""}</div>${g?`<ul class="pil">${g.L.map(l=>`<li class="${l[0]?"ok":"bad"}">${ic(l[0]?"check":"alert")}${esc(l[1])}</li>`).join("")}</ul>`:""}${p.sent?"":`<button type="button" class="gmini" data-a="pig" data-v="${k}">${ic("doc")}${g?"Pull again":"Pull the records"}</button>`}</div>`}).join("")}
  ${p.sent?`<div class="gok">${ic("check")}<span>Bundle sent ${bfds(p.sent)}${p.sent>p.due?" (late)":""}.</span></div>`:`<button type="button" class="btn wide" data-a="pisend" ${p.ev.every(k=>p.got[k])?"":"disabled"}>Send the bundle to the OTC${G.day>p.due?" (late)":""}</button><p class="small muted">${G.day<=p.due?`Due by ${bfds(p.due)}.`:"Past the deadline: late evidence carries less weight."}</p>`}
  <h3 class="gh">Before the hearing</h3>
  ${[["audit","Commission an independent compliance audit","£1,200. An outside auditor checks your systems and reports. Shows the traffic commissioner you want to know what's wrong."],["tmc","Transport manager refresher course","£395, 2 days. Brings your knowledge up to date."],["sol","Instruct a transport solicitor","£2,500. Helps you present your case. It doesn't change the facts."]].map(x=>`<div class="gtask ${p.prep[x[0]]?"done":""}"><div><b>${x[1]}</b><small>${x[2]}</small></div>${p.prep[x[0]]?`<span class="gdone">${ic("check")}Done</span>`:`<button type="button" class="btn line sm" data-a="piprep" data-v="${x[0]}">Book</button>`}</div>`).join("")}
  ${p.audit?`<div class="gform"><div class="gfh"><b>Compliance audit report</b><small>${bfds(p.audit.d)}</small></div><ul class="pil">${p.audit.L.map(l=>`<li class="${l[0]?"ok":"bad"}">${ic(l[0]?"check":"alert")}${esc(l[1])}</li>`).join("")}</ul></div>`:""}
  <p class="small muted">The hearing is ${days>0?`in ${days} day${days>1?"s":""}, `:""}on ${bfds(p.date)}. Until then, run the business as normal and put things right.</p>
  ${bWhy(["enf","olic","mgr"],"Read up first")}`}
 if(p.step===1){const k=p.qa.find(k=>p.ans[k]==null);
  if(k){const Q=BPIQ[k],n=p.qa.indexOf(k)+1;return `<h2>Public inquiry</h2><div class="pihd"><span class="gav">TC</span><div><b>Traffic Commissioner</b><small>${esc(p.venue)} · ${bfds(G.day)} 10:${String(5+n*12).padStart(2,"0")}</small></div></div>
   <p class="small muted">Question ${n} of ${p.qa.length}. Answer as you would in the tribunal room.</p><p class="bbub">${esc(Q[0])}</p>
   <div class="gopts">${bRot(Q[1],k.charCodeAt(0)+p.called).map(([o,i])=>`<button type="button" class="gopt" data-a="pians" data-v="${k}|${i}">${esc(o[0])}</button>`).join("")}</div>`}
  return `<h2>Public inquiry</h2><div class="pihd"><span class="gav">TC</span><div><b>Traffic Commissioner</b><small>Closing</small></div></div>
   <p class="bbub">Before I decide: are you offering any undertakings? They'd be recorded on your licence, and breaking one is itself a ground for action.</p>
   <div class="gform">${Object.keys(BUND).map(k=>`<label class="gchk"><input type="checkbox" data-a="piund" data-v="${k}" ${p.und[k]?"checked":""}><span><b>${esc(BUND[k][0])}</b>${k==="audit"&&!p.prep.audit?"<small>£1,200</small>":k==="tmc"&&!p.prep.tmc?"<small>£395</small>":""}</span></label>`).join("")}</div>
   <p class="small muted">Only offer what you will keep: the system checks them every week.</p>
   <button type="button" class="btn wide" data-a="pidec">Hear the decision</button>`}
 const r=p.res,O=BPIO[r.out];
 return `<h2>Written decision</h2><div class="gform otc"><div class="otch"><span>Decision of the Traffic Commissioner</span><small>${bfd(G.day)}</small></div>
  <div class="pires ${r.out}"><b>${esc(O[0])}</b><p>${esc(O[1])}</p></div>
  <p class="small"><b>Transport manager:</b> ${r.tm==="retained"?"good repute retained.":r.tm==="tarnished"?"good repute retained, but tarnished.":"good repute lost. Disqualified from acting as a transport manager."}</p>
  ${r.grace?`<p class="small"><b>Financial standing:</b> a period of grace is allowed until ${bfds(G.day+182)} to show you meet it again.</p>`:""}
  ${r.und.length?`<p class="small"><b>Undertakings recorded on the licence:</b></p><ul class="small">${r.und.map(k=>`<li>${esc(BUND[k][0])}</li>`).join("")}</ul>`:""}
  <p class="small"><b>What weighed with the traffic commissioner</b></p><ul class="pil">${r.why.map(l=>`<li class="${l[0]?"ok":"bad"}">${ic(l[0]?"check":"alert")}${esc(l[1])}</li>`).join("")}</ul>
  <p class="small muted">The questions every traffic commissioner asks: how likely is it that this operator will comply in future, and is the conduct so serious that the operator should be put out of business?</p></div>
  ${(p.qa||[]).map(k=>{const o=BPIQ[k][1][p.ans[k]];return `<div class="gout ${o[1]>0?"ok":o[1]<0?"bad":"mid"}"><b>${esc(BPIQ[k][0])}</b><p>You said: "${esc(o[0])}"</p><p>${esc(o[2])}</p></div>`}).join("")}
  ${bWhy([...new Set(p.iss.map(x=>BPII[x.k].k).concat(["enf"]))])}
  <button type="button" class="btn wide" data-a="pidone">${r.out==="revoke"?"See the result":"Back to the office"}</button>`}

// ---------- DVSA maintenance investigation ----------
const BMVS=["Operator legal entity","Condition of vehicles examined at the fleet check","Operating centre","Inspection and maintenance records","Driver defect reporting","Maintenance facilities and arrangements","Vehicle emissions","Wheel and tyre management","Load security","Prohibition assessment","Security requirements","Previous reported shortcomings, conditions and undertakings","Transport manager","Request for explanation response"];
const BMVO=[["S","Satisfactory"],["M","Mostly satisfactory"],["U","Unsatisfactory"],["R","Report to the traffic commissioners"]];
// [MIVR section number (1-based), question, answers, rule]
const BMVQ=[
 [4,"How are the brakes tested at each safety inspection?",[["A laden roller brake test at every inspection, and the printout kept with the sheet",1],["A road test by the inspector",0],["The annual test checks the brakes, so we don't at inspections",-1]],"DVSA strongly advises a laden roller brake test at every safety inspection, using a calibrated tester, with the result recorded."],
 [4,"How long do you keep inspection and repair records?",[["At least 15 months",1],["12 months",-1],["Until the next annual test",-1]],"Maintenance records must be kept for at least 15 months and be available on request."],
 [5,"How do drivers report defects, and what happens then?",[["Written report every shift, including nil defects; I decide if it's roadworthy and the repair is signed off before it goes out",1],["They ring me if there's a problem",0],["They tell the garage at the next inspection",-1]],"A written defect reporting system, with each repair recorded and signed off, is what DVSA expects. Nil-defect reports prove the checks happen."],
 [8,"After a wheel is removed and refitted, what do you do about the wheel nuts?",[["Torque them to the setting, then re-check after a short distance as the manufacturer says, and record it",1],["Tighten them as hard as possible with a bar",-1],["Nothing more once the tyre fitter has finished",-1]],"Wheel nuts must be torqued correctly and re-checked after fitting, with a record kept. Wheel loss is a known cause of serious crashes."],
 [6,"How do you make sure inspections, tests and calibrations aren't missed?",[["A forward planner showing every lorry's inspections, annual tests and calibrations well in advance",1],["The garage reminds me",0],["I keep it in my head",-1]],"The guide expects a forward planner so nothing becomes overdue. The operator, not the garage, is responsible."],
 [7,"A driver says his AdBlue warning keeps coming on. What do you do?",[["Repair the emissions system. Emulators and tampering are illegal",1],["Fit a cheap emulator to stop the warning",-1],["Ignore it until the next service",-1]],"Tampering with emissions systems is illegal. DVSA checks for emulators and issues prohibitions."],
 [9,"How do you make sure loads are secure?",[["Loads secured to the industry standard, drivers trained, straps and equipment checked",1],["Drivers sort it out themselves",0],["Heavy loads don't move, so we don't strap them",-1]],"An insecure load is dangerous and can bring a prohibition. Train drivers and check equipment."]];
function bMVBook(why){if(G.mv&&G.mv.st!=="done")return;if(G.mvLog&&G.mvLog[0]&&G.day-G.mvLog[0].day<56)return;
 const date=bWorkAdd(G.day,gri(4,6));G.mv={st:"booked",date,why,step:0,ans:{},qs:shuffle(BMVQ.map((q,i)=>i)).slice(0,3)};
 bMsg("DVSA vehicle examiner",`I'll be visiting your operating centre on ${bfds(date)} at 08:00 to carry out a maintenance investigation${why?` (${why})`:""}. Please have 15 months of safety inspection records, driver defect reports and your maintenance planner ready. I'll also examine any vehicles in the yard.`,{why:["road","enf"]},"info")}
function bMVFleet(){const out=[];G.veh.forEach(v=>{const f=[];
  v.faults.filter(x=>!x.fixed).forEach(x=>f.push([x.sev>=3?"R":x.sev===2?"U":"M",x.txt,x]));
  v.ty.forEach((mm,i)=>{const age=27-+v.dot[i].slice(2);if(mm<1)f.push(["R",`Tyre ${BV[v.t].pos[i]} tread below 1 mm`]);else if(mm<2)f.push(["M",`Tyre ${BV[v.t].pos[i]} at ${mm.toFixed(1)} mm: plan a replacement`]);if(i<2&&age>10)f.push(["R",`Steer tyre ${BV[v.t].pos[i]} over 10 years old`])});
  if(G.day>v.test)f.push(["R","No valid annual test certificate"]);out.push({v:v.id,reg:v.reg,f})});return out}
function bMVRun(){const M=G.mv,fl=bMVFleet(),sec=BMVS.map(()=>"S"),note=BMVS.map(()=>"");const worst=(a,b)=>"SMUR".indexOf(a)>"SMUR".indexOf(b)?a:b;
 M.fleet=fl;let pro=0;fl.forEach(x=>x.f.forEach(f=>{sec[1]=worst(sec[1],f[0]);if(f[0]==="R")pro++}));
 note[1]=pro?`${pro} prohibition${pro>1?"s":""} issued at the fleet check.`:fl.some(x=>x.f.length)?"Minor defects found.":"No defects found.";
 if(pro){fl.forEach(x=>{if(x.f.some(f=>f[0]==="R")){const v=bVeh(x.v);v.vor=1;v.pn=1;(G.proh=G.proh||[]).push({d:G.day,v:v.id,x:`${v.reg}: prohibition at DVSA fleet check`});G.stats.prohib++;v.faults.forEach(f=>f.hidden=0)}})}
 let late=0,road=0,miss=0,od=0;G.veh.forEach(v=>{const s=bPmiStats(v);late+=s.late;road+=s.road;miss+=s.miss;od+=s.od?1:0});
 sec[3]=od>1||late>3||miss>2?"R":od||late>1||miss?"U":late||road?"M":"S";note[3]=`${late} late inspection${late===1?"":"s"}, ${road} without a laden brake test, ${miss} defect${miss===1?"":"s"} signed off without repair${od?`, ${od} overdue now`:""}.`;
 const D=G.ddr||{ok:0,bad:0};sec[4]=D.bad>=4?"R":D.bad>=2?"U":D.bad||(!D.ok)?"M":"S";note[4]=!D.ok&&!D.bad?"No defect reports at all: no evidence that walkaround checks happen.":`${D.ok+D.bad} reports, ${D.bad} handled wrongly.`;
 let ty=0,tyM=0;G.veh.forEach(v=>v.ty.forEach((mm,i)=>{const age=27-+v.dot[i].slice(2);if(mm<1||(i<2&&age>10))ty++;else if(mm<2)tyM++}));sec[7]=ty?"U":tyM?"M":"S";note[7]=ty?`${ty} tyre${ty>1?"s":""} not legal or not fit for a steer axle.`:tyM?"Some tyres close to the limit.":"Tyres in good order.";
 const lw=G.miss.wts||0;sec[8]=lw>=2?"U":lw?"M":"S";
 const pr=bSince(G.proh,730).length;sec[9]=pr>=3?"R":pr===2?"U":pr?"M":"S";note[9]=`${pr} prohibition${pr===1?"":"s"} in the last 2 years.`;
 const ub=(G.und||[]).reduce((a,u)=>a+(u.br||0),0);sec[11]=ub>=2?"R":ub?"U":"S";note[11]=(G.und||[]).length?`${(G.und||[]).length} undertaking${G.und.length>1?"s":""} on the licence, ${ub} breach${ub===1?"":"es"}.`:"No previous shortcomings or undertakings.";
 const l=bSince(G.lapse,91).filter(x=>x.k!=="hrs").length;sec[12]=l>=5?"R":l>=3?"U":l?"M":"S";note[12]=`${l} compliance lapse${l===1?"":"s"} in 3 months.`;
 M.qs.forEach(i=>{const Q=BMVQ[i],x=Q[0]-1,s=Q[2][M.ans[i]][1],c=s>0?"S":s===0?"M":"U";sec[x]=worst(sec[x],c);if(s<1)note[x]=(note[x]?note[x]+" ":"")+Q[3]});
 sec[13]="";note[13]="";const ov=sec.slice(0,13).reduce(worst,"S");if(ov==="U"||ov==="R"){sec[13]="pending";note[13]="Explanation required."}
 M.sec=sec;M.note=note;M.ov=ov;M.step=3}
const BMVX={1:"Repair every defect found at the fleet check and review how they were missed",3:"Book overdue inspections, keep a forward planner, laden roller brake test at every inspection",4:"Retrain drivers on walkaround checks; written defect reports every shift, including nil defects",7:"Weekly tyre checks recorded; replace tyres before the limit; record wheel re-torque",8:"Load security training for all drivers; check straps and equipment",9:"Review every prohibition with the driver and the garage, and record what changed",11:"Put every undertaking into the planner and check them weekly",12:"Weekly compliance review: downloads, analysis, licence checks, inspections",5:"Agree a written maintenance contract and planner with the garage",6:"Repair the emissions system; check every lorry for tampering"};
function bTSmv(t){const M=G.mv;if(!M)return "";
 if(M.step===0)return `<h2>DVSA maintenance investigation</h2><div class="pihd"><span class="gav">VE</span><div><b>DVSA vehicle examiner</b><small>${esc(G.oc.n)} · ${bfds(G.day)} 08:00</small></div></div>
  <p class="bbub">Morning. I'm here to check your maintenance systems. I'll look at the lorries in the yard first, then your records, then ask you some questions. The report covers 14 sections, and each one is marked satisfactory, mostly satisfactory, unsatisfactory, or reported to the traffic commissioner.</p>
  <ol class="small">${BMVS.slice(0,13).map(s=>`<li>${esc(s)}</li>`).join("")}</ol><button type="button" class="btn wide" data-a="mvgo">Start the fleet check</button>`;
 if(M.step===1){const fl=M.fleet||(M.fleet=bMVFleet());
  return `<h2>Fleet check</h2><p class="muted small">The examiner walks round every lorry in the yard.</p>${fl.map(x=>`<div class="gform"><div class="gfh"><b>${esc(x.reg)}</b><small>${x.f.length?x.f.length+" finding"+(x.f.length>1?"s":""):"No defects"}</small></div>${x.f.length?`<ul class="pil">${x.f.map(f=>`<li class="${f[0]==="M"?"mid":"bad"}">${ic(f[0]==="M"?"info":"alert")}${esc(f[1])}${f[0]==="R"?" <b>· immediate prohibition</b>":f[0]==="U"?" <b>· prohibition, delayed</b>":" · advisory"}</li>`).join("")}</ul>`:`<p class="small pos">${ic("check")} Satisfactory.</p>`}</div>`).join("")}
  <button type="button" class="btn wide" data-a="mvrec">Show the examiner your records</button>`}
 if(M.step===2){const i=M.qs.find(i=>M.ans[i]==null);
  if(i==null){bMVRun();return bTSmv(t)}
  const v=G.veh.slice().sort((a,b)=>bPmiStats(b).late-bPmiStats(a).late)[0],L=(v.pmis||[]).slice(-6).reverse();
  return `<h2>Records and questions</h2>${M.qs.indexOf(i)===0?`<div class="gform"><div class="gfh"><b>Inspection records: ${esc(v.reg)}</b><small>The examiner picks a lorry and reads its file</small></div>
   <table class="ptab"><tr><th>Date</th><th>Gap</th><th>Brakes</th><th>Defects</th></tr>${L.map(p=>`<tr class="${p.gap>p.lim?"missr":""}"><td>${bfds(p.d)}</td><td>${p.first?"First":Math.round(p.gap/7)+" wk"+(p.gap>p.lim?` (plan ${Math.round(p.lim/7)})`:"")}</td><td>${p.first?"":p.bm==="laden"?"Laden RBT":"Road test"}</td><td>${p.first?"":p.miss?p.miss+" left":"All fixed"}</td></tr>`).join("")||`<tr><td colspan="4">No inspections yet.</td></tr>`}</table></div>`:""}
   <div class="pihd"><span class="gav">VE</span><div><b>DVSA vehicle examiner</b><small>Question ${M.qs.indexOf(i)+1} of 3</small></div></div><p class="bbub">${esc(BMVQ[i][1])}</p>
   <div class="gopts">${bRot(BMVQ[i][2],i+M.date).map(([o,j])=>`<button type="button" class="gopt" data-a="mvans" data-v="${i}|${j}">${esc(o[0])}</button>`).join("")}</div>`}
 const fail=M.sec.map((s,i)=>s==="U"||s==="R"?i:-1).filter(i=>i>=0&&i<13);
 const rep=`<div class="gform mivr"><div class="gfh"><b>Maintenance investigation visit report</b><small>${esc(G.co)} · ${bfd(G.day)}</small></div>
  <table class="ptab">${BMVS.map((s,i)=>{const o=M.sec[i];return `<tr><td>${i+1}. ${esc(s)}${M.note[i]?`<small>${esc(M.note[i])}</small>`:""}</td><td><span class="mvo ${o||"na"}">${o==="pending"?"Explanation required":o?BMVO["SMUR".indexOf(o)][1]:"Not applicable"}</span></td></tr>`}).join("")}</table>
  <p><b>Overall: ${BMVO["SMUR".indexOf(M.ov)][1]}</b></p></div>`;
 if(M.step===3){if(M.ov==="S"||M.ov==="M")return `<h2>Visit report</h2>${rep}<div class="gok">${ic("check")}<span>${M.ov==="S"?"No action needed.":"DVSA has given advice. Follow it."}</span></div>${bWhy(["road"],"Read more")}<button type="button" class="btn wide" data-a="mvdone">File the report</button>`;
  if(M.ov==="R")return `<h2>Visit report</h2>${rep}<div class="gwarn">${ic("alert")}<span>The report goes to the traffic commissioner with your explanation. Expect a call-up letter.</span></div>${bWhy(["road","enf"])}<button type="button" class="btn wide" data-a="mvx">Write your explanation</button>`;
  return `<h2>Visit report</h2>${rep}<p class="muted">Unsatisfactory: you must explain what you'll do about each failing section. DVSA may close the case, check again later, or send it to the traffic commissioner.</p>${bWhy(fail.map(i=>i===12||i===11?"enf":i===8?"wts":"road"))}<button type="button" class="btn wide" data-a="mvx">Write your explanation</button>`}
 return `<h2>Your explanation</h2><p class="muted">Tick the actions you'll take. Cover every failing section: DVSA will check you did them.</p>
  <div class="gform">${Object.keys(BMVX).map(Number).filter(i=>fail.includes(i)||[3,4,12].includes(i)).map(i=>`<label class="gchk"><input type="checkbox" data-a="mvxc" data-v="${i}" ${M.x&&M.x[i]?"checked":""}><span><b>${esc(BMVX[i])}</b><small>${esc(BMVS[i])}${fail.includes(i)?" · failed":""}</small></span></label>`).join("")}</div>
  <button type="button" class="btn wide" data-a="mvsend">Send the explanation</button>`}
function bMVFinish(){const M=G.mv,fail=M.sec.map((s,i)=>s==="U"||s==="R"?i:-1).filter(i=>i>=0&&i<13),cov=fail.every(i=>M.x&&M.x[i]);
 if(M.x&&M.x[3])G.rbt=1;if(M.x&&M.x[4])G.ddrSys=1;
 const res=M.ov==="R"||!cov?"R":"U";(G.mvLog=G.mvLog||[]).unshift({day:G.day,ov:M.ov,res});M.st="done";M.sec[13]=cov?"S":"U";
 if(res==="R"){bPICall("mivr");return ["bad","Sent to the traffic commissioner",M.ov==="R"?"Serious shortcomings are always reported. Your explanation goes with the report.":"Your explanation didn't cover every failing section, so DVSA has referred you."]}
 G.ocrs+=4;return ["mid","Case closed for now","DVSA accepted your explanation and will check again in a few months. Do what you promised."]}
function bActComp(a,v){
 if(a==="pig"){G.pi.got[v]=bEval(v);bSave();bRender();return 1}
 if(a==="pisend"){G.pi.sent=G.day;bToast(G.day>G.pi.due?"Sent, but late.":"Bundle sent to the OTC.");bSave();bRender();return 1}
 if(a==="piprep"){const c={audit:1200,tmc:395,sol:2500}[v];G.pi.prep[v]=1;bPay(-c,{audit:"Independent compliance audit",tmc:"Transport manager refresher course",sol:"Transport solicitor"}[v],"lic");
  if(v==="audit"){const L=[];["maint","ddr","tacho","lic"].forEach(k=>{const e=bEval(k);e.L.filter(l=>!l[0]).forEach(l=>L.push(l))});if(!L.length)L.push([1,"No significant weaknesses found."]);G.pi.audit={d:G.day,L}}
  bSave();bRender();return 1}
 if(a==="pihear"){G.ts={k:"pi"};bPIStart();bSave();bRender();scrollTo(0,0);return 1}
 if(a==="pians"){const[k,i]=v.split("|");G.pi.ans[k]=+i;const o=BPIQ[k][1][+i];if(o[1]<=0)G.miss[BPII[k].k]=(G.miss[BPII[k].k]||0)+1;bSave();bRender();scrollTo(0,0);return 1}
 if(a==="piund"){G.pi.und[v]=!G.pi.und[v];bSave();return 1}
 if(a==="pidec"){bPIDecide();G.pi.step=2;bSave();bRender();scrollTo(0,0);return 1}
 if(a==="pidone"){bPIApply();bRender();scrollTo(0,0);return 1}
 if(a==="mvvisit"){G.ts={k:"mv"};G.mv.st="visit";bSave();bRender();scrollTo(0,0);return 1}
 if(a==="mvgo"){G.mv.step=1;G.mv.fleet=bMVFleet();bSave();bRender();scrollTo(0,0);return 1}
 if(a==="mvrec"){G.mv.step=2;bSave();bRender();scrollTo(0,0);return 1}
 if(a==="mvans"){const[i,j]=v.split("|");G.mv.ans[i]=+j;if(BMVQ[+i][2][+j][1]<1)G.miss.road=(G.miss.road||0)+1;if(G.mv.qs.every(q=>G.mv.ans[q]!=null))bMVRun();bSave();bRender();scrollTo(0,0);return 1}
 if(a==="mvx"){G.mv.step=4;G.mv.x={};bSave();bRender();scrollTo(0,0);return 1}
 if(a==="mvxc"){G.mv.x[v]=!G.mv.x[v];bSave();return 1}
 if(a==="mvsend"||a==="mvdone"){let out;if(a==="mvdone"){(G.mvLog=G.mvLog||[]).unshift({day:G.day,ov:G.mv.ov,res:G.mv.ov});G.mv.st="done";if(G.mv.ov==="S")G.ocrs=Math.max(0,G.ocrs-3);out=null}else out=bMVFinish();
  G.ts=null;G.lastOut=out?out.concat([["road","enf"]]):null;bSave();bRender();scrollTo(0,0);return 1}
 return 0}
