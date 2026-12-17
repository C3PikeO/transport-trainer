// ---------- v22 "the world reacts" (Mitchell: make it interlink like Football Manager, in a TM role) ----------
// 1 morale drives form (boss_mgr bForm/bEff), 2 drivers ask for things and you make promises you must keep, plus falling-outs,
// 3 an investor sets quarterly targets and judges you (board confidence), 4 customers are accounts that warn, leave and review,
// 5 training plans (courses, mentoring, coaching focus), 6 office and workshop staff with their own skill, 7 the calendar
// schedules 1-to-1s, customer visits, toolbox talks and courses, and they happen on the day.
// Law used: written agreement needed for training-cost repayment (deductions need prior written consent, ERA 1996 s13);
// Acas Code of Practice on discipline and grievance (hold a meeting, allow a companion, put it in writing, right of appeal).
const BINV={n:"Helen Marsh",r:"Investor and director, owns 30% of the firm"};
const BAMB={steady:["Steady","Protect the licence and make a profit",1500,85,55,0],grow:["Grow","Stretch targets, normal backing",2500,90,60,0],expand:["Expand","Big targets: add a lorry this quarter",3500,93,62,1]};
const BCRS={safed:["SAFED (safe and fuel-efficient driving)",250,1,{eco:3},"One-day course with an instructor in the cab. Many are also approved for Driver CPC: book those through the Driver CPC sheet to count the hours."],
 def:["Defensive driving",295,1,{drv:2},"Hazard awareness and space management on the road."],
 cust:["Customer service workshop",150,1,{cust:2},"Delivery manners, handling a refused delivery, paperwork."],
 load:["Load security and checks",180,1,{care:2},"Restraint, walkaround checks and defect reporting."],
 hrs:["Hours and tachograph refresher (you run it)",0,0,{comp:2},"Two hours with you before their shift: no day off the road, but it uses your time."],
 adr:["ADR training and exam (core + packages)",650,3,{},"Three days. Pass and they can carry dangerous goods in packages: the ADR certificate lasts 5 years."],
 ce:["C+E upgrade (training and test)",2400,4,{},"Four days of training plus the test. Pass and they can drive artics."]};
const BSTF={planner:["Transport planner","Planning",27000,36000,"Cuts empty running (fuel), finds backloads, and calms customers when things run late."],
 fitter:["Workshop fitter","Mechanics",30000,39000,"Finds hidden faults in the yard before DVSA does, and repairs cost less."],
 clerk:["Compliance clerk","Admin",23500,29000,"Downloads cards and vehicle units, and runs DVLA checks. You still supervise: it's your licence."]};
const bR=(lo,hi)=>lo+Math.random()*(hi-lo);
function bFMMig(){if(!G||!G.drv)return;G.feud=G.feud||[];G.stf=G.stf||[];G.scand=G.scand||{};G.cact=G.cact||[];G.fmq=G.fmq||[];
 G.drv.forEach(d=>{if(d.agency)return;if(d.trust==null)d.trust=60;d.prom=d.prom||[];d.tc2=d.tc2||[];d.tp=d.tp||{foc:null,men:null};d.awL=d.awL||[];d.satL=d.satL||[]});
 Object.values(G.cust||{}).forEach(c=>{c.h=c.h||[];c.st=c.st||"ok"})}
const bAvgM=()=>{const L=G.drv.filter(d=>!d.agency);return L.length?Math.round(L.reduce((a,d)=>a+d.morale,0)/L.length):0};
const bMor=(d,x)=>{d.morale=Math.max(0,Math.min(100,d.morale+x))};
const bTru=(d,x)=>{d.trust=Math.max(0,Math.min(100,(d.trust==null?60:d.trust)+x))};
function bFMsg(from,txt,k,data,o){(G.fmq=G.fmq||[]).push({from,txt,k,data:Object.assign({fk:k,o},data||{})})}
function bFMsgNow(from,txt,k,data,o){bMsg(from,txt,Object.assign({fk:k,o},data||{}),o?"fm:"+k:"info")}
function bFMFlush(){const q=G.fmq||[];G.fmq=[];q.slice(0,4).forEach(m=>bMsg(m.from,m.txt,m.data,m.data.o?"fm:"+m.k:"info"));if(q.length>4)G.fmq=q.slice(4)}
const _bMOfm=bMsgOpts;bMsgOpts=function(m){if((m.kind||"").startsWith("fm:"))return m.data.o;return _bMOfm(m)};
const _bMAfm=bMsgAns;bMsgAns=function(id,i){const m=G.phone.find(x=>x.id===id);if(m&&m.ans==null&&(m.kind||"").startsWith("fm:")){m.ans=i;try{(FMA[m.data.fk]||(()=>{m.out=["mid","Noted",""]}))(m,i)}catch(e){console.error(e);m.out=m.out||["mid","Noted",""]}
  bSfx(m.out[0]==="bad"?"bad":"tap");bSave();bRender();return}_bMAfm(id,i)};
// ---------- 2. promises ----------
const BPN={raise:"Pay review",nosat:"No Saturday work",night:"No nights out",own:"Same lorry every day",course:"Book the course"};
function bPromise(d,k,days,x){const p=Object.assign({id:G.nid++,k,start:G.day,due:G.day+days,st:"open"},x||{});d.prom.push(p);return p}
function bPromBreak(d,p,why){if(p.st!=="open")return;p.st="broken";p.end=G.day;const hit=d.trust<40?20:15;bMor(d,-hit);bTru(d,-20);
 G.drv.forEach(x=>{if(x!==d&&!x.agency)bMor(x,-2)});bFMsg(d.n,`You promised me: ${BPN[p.k].toLowerCase()}. ${why} I won't forget that.`,"pb",{d:d.id});if(G.brd)G.brd.conf=Math.max(0,G.brd.conf-1)}
function bPromKeep(d,p){if(p.st!=="open")return;p.st="kept";p.end=G.day;bMor(d,6);bTru(d,10);bFMsg(d.n,gpick(["Thanks for keeping your word, boss. It means a lot.","Appreciate you sticking to what you said.","Fair play, you did what you said you would."]),"pk",{d:d.id})}
function bPromDaily(){G.drv.forEach(d=>{if(d.agency)return;(d.prom||[]).filter(p=>p.st==="open").forEach(p=>{
  if(p.k==="raise"&&(d.raise||-1)>=p.start)return bPromKeep(d,p);
  if(p.k==="course"&&((d.tc2||[]).some(c=>c.k===p.c&&c.d0<=p.due+7)||(d.crsDone||[]).some(c=>c.k===p.c&&c.d>=p.start)))return bPromKeep(d,p);
  if(G.day>p.due){if(p.k==="raise")bPromBreak(d,p,"There's been no pay review.");else if(p.k==="course")bPromBreak(d,p,"The course never got booked.");else bPromKeep(d,p)}})})}
// ---------- 2b. requests from drivers (weekly) ----------
function bReqWeek(){const L=G.drv.filter(d=>!d.agency&&!d.quit);let sent=0;
 L.forEach(d=>{if(sent>=2||(d.reqD&&G.day-d.reqD<21)||(d.prom||[]).some(p=>p.st==="open"))return;const C=[];
  if(d.rate<d.want-.3||(d.tr==="ambitious"&&G.day-(d.raise||d.start)>56))C.push(["raise",3]);
  if((d.satL||[]).filter(x=>x>G.day-28).length>=2)C.push(["nosat",3]);
  if((d.awL||[]).filter(x=>x>G.day-14).length>=3)C.push(["night",3]);
  if((d.vsw||0)>=3)C.push(["own",1.5]);
  if(!d.adr||!bCan(d,"CE"))C.push(["course",d.tr==="ambitious"?2:.5]);
  if(!C.length||Math.random()>.22)return;let r=Math.random()*C.reduce((a,c)=>a+c[1],0),k=C[0][0];for(const c of C){r-=c[1];if(r<=0){k=c[0];break}}
  d.reqD=G.day;sent++;bReqSend(d,k)});G.drv.forEach(d=>d.vsw=0)}
function bReqSend(d,k){
 if(k==="raise"){const mk=+(Math.max(d.want,d.rate+.6)).toFixed(2);bFMsg(d.n,`Can we talk about my pay? I'm on £${d.rate.toFixed(2)} an hour, and firms round here are paying £${mk.toFixed(2)}.`,"raise",{d:d.id,mk},["Give them £0.75 an hour more now","Promise a pay review within 4 weeks","Say no: the rate is fair"])}
 if(k==="nosat")bFMsg(d.n,`I've done ${(d.satL||[]).filter(x=>x>G.day-28).length} Saturdays this month. Can I have the next four off? My family hardly sees me.`,"nosat",{d:d.id},["Promise: no Saturday work for 4 weeks","Say you'll try, but can't promise","Say no: Saturdays are part of the job"]);
 if(k==="night")bFMsg(d.n,`That's ${(d.awL||[]).filter(x=>x>G.day-14).length} nights out in two weeks. Can you keep me local for a bit?`,"night",{d:d.id},["Promise: no nights out for 2 weeks","Pay a £30 bonus for each night out instead","Say no: trunking is the job"]);
 if(k==="own"){const v=bVeh(d.vlast)||G.veh[0];bFMsg(d.n,`Can I have my own lorry? I keep swapping, and I never know what state the cab's in. ${v?v.reg+" would suit me.":""}`,"own",{d:d.id,v:v&&v.id},["Promise: "+(v?v.reg:"one lorry")+" is theirs for 3 weeks","Explain you need to move lorries about","Ignore it"])}
 if(k==="course"){const c=!d.adr?"adr":"ce";bFMsg(d.n,`I'd like to get my ${c==="adr"?"ADR":"C+E"}. Would the firm pay for the training? It'd make me more useful to you.`,"course",{d:d.id,c},["Yes: book it within 6 weeks","Yes, if they sign a training-cost agreement first","No, not this year"])}}
const FMA={
 raise:(m,i)=>{const d=bDrv(m.data.d);if(!d){m.out=["mid","They've left",""];return}m.k="emp";
  if(i===0){d.rate=+(d.rate+.75).toFixed(2);d.raise=G.day;bMor(d,10);bTru(d,5);m.out=["ok","Pay rise agreed",`${d.n} is now on £${d.rate.toFixed(2)} an hour: about £${Math.round(.75*45*52).toLocaleString("en-GB")} a year more on your wage bill. Pay that keeps up with the local market is cheaper than recruiting.`]}
  else if(i===1){bPromise(d,"raise",28);bMor(d,3);m.out=["mid","Promise made",`It's on your calendar. Give ${d.n} a pay rise from their profile before ${bfds(G.day+28)}, or they'll see it as a broken promise.`]}
  else{bMor(d,d.tr==="ambitious"?-12:-8);bTru(d,-5);m.out=["mid","Refused",`Your call, but if ${d.n} feels underpaid for long they'll start looking elsewhere, and rivals do poach.`]}},
 nosat:(m,i)=>{const d=bDrv(m.data.d);if(!d){m.out=["mid","They've left",""];return}m.k="wt";
  if(i===0){bPromise(d,"nosat",28);bMor(d,5);m.out=["ok","Promise made",`No Saturday work for ${d.n} until ${bfds(G.day+28)}. If you give them a Saturday job before then, it's a broken promise.`]}
  else if(i===1){bTru(d,-2);m.out=["mid","No promise","Honest, but it doesn't fix anything. Watch their weekly rest: two reduced weekly rests in a row need care."]}
  else{bMor(d,-10);m.out=["bad","Refused","Weekend work is only required if the contract says so. Burn-out shows up as sickness and resignations."]}},
 night:(m,i)=>{const d=bDrv(m.data.d);if(!d){m.out=["mid","They've left",""];return}m.k="fat";
  if(i===0){bPromise(d,"night",14);bMor(d,5);m.out=["ok","Promise made",`No two-day trunks for ${d.n} until ${bfds(G.day+14)}.`]}
  else if(i===1){d.nob=1;bMor(d,4);m.out=["ok","Bonus agreed",`£30 for every night out from now on. It's added when they park up.`]}
  else{bMor(d,-8);m.out=["mid","Refused","Nights out are part of trunking, but fatigue and family pressure are real risks. Keep an eye on their tiredness."]}},
 own:(m,i)=>{const d=bDrv(m.data.d);if(!d){m.out=["mid","They've left",""];return}m.k="emp";
  if(i===0&&m.data.v!=null){bPromise(d,"own",21,{v:m.data.v,sw:0});bMor(d,5);m.out=["ok","Promise made",`${bVeh(m.data.v)?bVeh(m.data.v).reg:"That lorry"} is ${d.n}'s for 3 weeks. Put them in another lorry twice and the promise is broken. Drivers who own a cab look after it.`]}
  else if(i===1){m.out=["mid","Explained","Fair enough. Most drivers accept it if you explain why."]}
  else{bMor(d,-5);bTru(d,-5);m.out=["bad","Ignored","Ignoring a reasonable request costs more trust than saying no."]}},
 course:(m,i)=>{const d=bDrv(m.data.d);if(!d){m.out=["mid","They've left",""];return}m.k="emp";const nm=m.data.c==="adr"?"ADR":"C+E";
  if(i<2){bPromise(d,"course",42,{c:m.data.c});if(i===1)d.tca=1;bMor(d,i===0?6:3);m.out=["ok","Promise made",`Book the ${nm} course from ${d.n}'s profile (Training plan) before ${bfds(G.day+42)}.${i===1?" With a signed training-cost agreement you can recover part of the cost if they leave within a year: agreed in writing before the course, it's lawful.":""}`]}
  else{bMor(d,-6);m.out=["mid","Not this year",`Fine, but ${nm} drivers earn you more per job. Ambitious drivers who can't grow tend to leave.`]}},
 feud:(m,i)=>{const F=(G.feud||[]).find(x=>x.id===m.data.f),A=F&&bDrv(F.a),B=F&&bDrv(F.b);if(!F||!A||!B){m.out=["mid","It's blown over",""];return}m.k="emp";
  if(i===0){G.tmx=(G.tmx||0)+1;const p=.55+(A.tr!=="hothead"&&B.tr!=="hothead"?.15:0)+(G.drv.some(x=>x.tr==="team")?.1:0);
   if(Math.random()<p){F.st="done";bMor(A,3);bMor(B,3);m.out=["ok","Sorted",`You got ${A.n} and ${B.n} in together, heard both sides and agreed how lorries are handed over. Talking early stops a grievance.`]}
   else{F.lvl=1;m.out=["mid","Still frosty","You tried, and it's calmer, but they're still not talking. It'll cost a bit of morale each week. Try a 1-to-1 with each of them."]}}
  else if(i===1){bMor(A,5);bMor(B,-10);bTru(B,-10);F.lvl=2;F.side=A.id;m.out=["bad","Sides taken",`${B.n} feels judged without being heard. Under the Acas approach you hear both sides first. Expect a grievance.`];if(Math.random()<.6)bFMsg(B.n,`I want to raise a formal grievance about how I've been treated over the row with ${A.n}.`,"griev",{f:F.id,d:B.id},["Hold a grievance meeting, in writing, with a companion allowed","Tell them to drop it"])}
  else{F.lvl=2;m.out=["mid","Left alone","Rows between drivers rarely fix themselves. Both of their forms will dip, and they'll be worse when they work the same day."]}},
 griev:(m,i)=>{const F=(G.feud||[]).find(x=>x.id===m.data.f),d=bDrv(m.data.d);if(!d){m.out=["mid","They've left",""];return}m.k="staff";
  if(i===0){G.tmx=(G.tmx||0)+2;bTru(d,8);bMor(d,4);if(F&&Math.random()<.6)F.st="done";m.out=["ok","Done properly","Acas Code: meet without unreasonable delay, let them bring a colleague or union rep, decide, confirm it in writing and offer an appeal. Done well, it usually ends the row."]}
  else{bTru(d,-25);bMor(d,-15);m.out=["bad","Grievance ignored","Ignoring a written grievance breaks the Acas Code: a tribunal can raise any award by up to 25%. It also tells the whole yard you don't listen."]}},
 cwarn:(m,i)=>{const c=bCust(m.data.c);m.k="cust";c.watch=G.day+28;c.wl=0;
  if(i===0){c.rel=Math.min(1.15,c.rel+.03);m.out=["ok","Service recovery",`Owning it, explaining the cause and the fix is what customers want. ${c.n} will watch the next 4 weeks closely.`]}
  else if(i===1){const amt=Math.round(Math.max(60,c.h.slice(-5).reduce((a,x)=>a+x[2],0)/Math.max(1,c.h.slice(-5).length))*.1/5)*5;bPay(-amt,`Credit note: 10% goodwill, ${c.n}`,"other");c.rel=Math.min(1.15,c.rel+.05);m.out=["mid","Goodwill credit",`£${amt} credit note. It buys goodwill, but only better service stops it happening again.`]}
  else{c.rel=Math.max(.4,c.rel-.06);m.out=["bad","Blamed the traffic","Customers expect you to plan for traffic. Excuses make them start talking to other hauliers."]}},
 qbr:(m,i)=>{const c=bCust(m.data.c),ot=bCOt(c,91);c.qbrDone=G.q;m.k="mkt";
  if(i===0){if(ot>=.95){c.rel=Math.min(1.15,c.rel+.06);c.gr=G.day+91;bXP(40);m.out=["ok","Great review",`${Math.round(ot*100)}% on time. ${c.n} is giving you more of their work this quarter.`]}
   else if(ot>=.85){c.rel=Math.min(1.15,c.rel+.02);m.out=["mid","Steady",`${Math.round(ot*100)}% on time: they're happy enough, but want to see it improve.`]}
   else{c.rel=Math.max(.4,c.rel-.04);c.watch=G.day+28;m.out=["bad","Tough meeting",`${Math.round(ot*100)}% on time. They've put you on a 4-week improvement watch.`]}}
  else if(i===1){c.rel=Math.min(1.15,c.rel+.06);c.gr=G.day+91;c.cut=.03;m.out=["mid","Volume for price","3% off their rates in return for more work. More jobs, thinner margins: check your costing."]}
  else{c.rel=Math.max(.4,c.rel-.06);if(G.brd)G.brd.conf=Math.max(0,G.brd.conf-2);m.out=["bad","Skipped","Missing a key account's review tells them they're not important. Rivals will be happy to turn up."]}},
 amb:(m,i)=>{const B=G.brd;if(!B){m.out=["mid","Noted",""];return}m.k="mkt";const k=["steady","grow","expand"][i];bBrdSet(k);
  m.out=["ok",`Agreed: ${BAMB[k][0]}`,`Helen will judge the quarter on these targets: see Grow > Board.${k==="expand"?" She's put £12,000 into the firm to help you add a lorry.":""}`]},
 invest:(m,i)=>{m.k="fin";if(i===0){bPay(10000,`Investment from ${BINV.n} (new shares)`,"bank");m.out=["ok","£10,000 invested","Shares, not income: it's not in your profit and loss, but it's cash in the bank and counts toward financial standing."]}
  else{G.drv.forEach(d=>{if(!d.agency)bMor(d,8)});m.out=["ok","Team bonus","Helen funds a thank-you bonus for the drivers. Morale up across the yard."]}},
 bplan:(m,i)=>{const B=G.brd;m.k="mkt";if(!B){m.out=["mid","Noted",""];return}B.focus=["profit","ontime","ocrs","people"][i];m.out=["mid","Improvement plan agreed",`Helen will weigh ${["profit","on-time delivery","compliance (OCRS)","your people"][i]} double next quarter.`]},
 stq:(m,i)=>{const s=(G.stf||[]).find(x=>x.id===m.data.s);if(!s){m.out=["mid","Already gone",""];return}m.k="emp";
  if(i===0){s.sal=Math.round(s.sal*1.08/500)*500;s.mor=70;m.out=["ok","Kept",`${s.n} stays on £${s.sal.toLocaleString("en-GB")} a year.`]}else{s.quit=bWorkAdd(G.day,5);m.out=["mid","Accepted","They work a week's notice."]}}};
// ---------- feuds (weekly) ----------
function bFeudWeek(){const L=G.drv.filter(d=>!d.agency&&!d.quit);G.feud=(G.feud||[]).filter(f=>f.st!=="done"||G.day-f.day<60);
 G.feud.filter(f=>f.st!=="done").forEach(f=>{const A=bDrv(f.a),B=bDrv(f.b);if(!A||!B){f.st="done";return}bMor(A,-(f.lvl||1)*2);bMor(B,-(f.lvl||1)*2)});
 if(L.length<3||G.feud.some(f=>f.st!=="done"))return;const hot=L.filter(d=>d.tr==="hothead");if(Math.random()>.05+.06*hot.length)return;
 const A=hot.length?gpick(hot):gpick(L),B=gpick(L.filter(x=>x!==A));if(!B)return;const F={id:G.nid++,a:B.id,b:A.id,day:G.day,st:"on",lvl:1};G.feud.push(F);
 bFMsg(B.n,gpick([`${A.n} keeps taking the good lorry and leaving the cab in a state. I'm not having it.`,`${A.n} had a go at me in the yard this morning in front of everyone.`,`${A.n} keeps leaving me the worst runs and laughing about it.`]),"feud",{f:F.id},["Get them both in and sort it out","Back "+B.n+": tell "+A.n+" to sort themselves out","Leave them to it"])}
function bFeudDay(){(G.feud||[]).filter(f=>f.st!=="done").forEach(f=>{const A=bDrv(f.a),B=bDrv(f.b);if(!A||!B)return;const both=(G.trips||[]).some(t=>t.d===A.id)&&(G.trips||[]).some(t=>t.d===B.id);
  if(both&&Math.random()<.12){bMor(A,-3);bMor(B,-3);bMsg("Yard",`${A.n} and ${B.n} had a shouting match by the fuel pump before they went out. Both left in a mood.`,null,"info")}})}
// ---------- 1. morale contagion and team effects (weekly) ----------
function bTeamWeek(){const L=G.drv.filter(d=>!d.agency);if(!L.length)return;const avg=bAvgM(),team=L.filter(d=>d.tr==="team").length;
 L.forEach(d=>{d.morale=Math.round(d.morale+(avg-d.morale)*.1);if(team&&d.tr!=="team")bMor(d,team>1?2:1);if((d.trust||60)<30)bMor(d,-2)})}
// ---------- 3. board ----------
function bBrdT(k){const a=BAMB[k],v=Math.max(1,G.veh.length),T=[{k:"profit",t:"Profit this quarter",need:a[2]*v,u:"£"},{k:"ontime",t:"Deliveries on time",need:a[3],u:"%"},{k:"ocrs",t:"OCRS green at quarter end",need:1,u:""},{k:"people",t:`Average driver morale ${a[4]}+, at most 1 leaver`,need:a[4],u:""}];
 if(a[5])T.push({k:"growth",t:"Add a lorry this quarter",need:G.veh.length+1,u:""});return T}
function bBrdSet(k){const B=G.brd;B.amb=k;B.tg=bBrdT(k);if(k==="expand"&&B.inv!==G.q){B.inv=G.q;bPay(12000,`Investment from ${BINV.n} to fund growth (new shares)`,"bank")}}
function bBrdNewQ(){const B=G.brd;B.q=G.q;B.c={jobs:0,ot:0};B.left=0;B.v0=G.veh.length;B.amb=B.amb||"grow";B.tg=bBrdT(B.amb);
 bFMsg(BINV.n,`New quarter, new targets. How ambitious are we? I'll judge you on what we agree, and the targets will be in Grow > Board.`,"amb",{},["Steady: protect the licence and make a profit","Grow: stretch targets, normal backing","Expand: big targets, and I'll back a new lorry"]);
 bKeyQbr()}
function bBrdProg(t){const P=G.pl.cur||{},B=G.brd;if(t.k==="profit"){const v=(P.sales||0)-bPlCost(P);return[v,v>=t.need,`£${Math.round(v).toLocaleString("en-GB")} of £${t.need.toLocaleString("en-GB")}`,Math.max(0,Math.min(1,v/t.need))]}
 if(t.k==="ontime"){const r=B.c.jobs?B.c.ot/B.c.jobs*100:100;return[r,r>=t.need,B.c.jobs?`${Math.round(r)}% of ${B.c.jobs} jobs (need ${t.need}%)`:`No deliveries yet (need ${t.need}%)`,Math.min(1,r/100)]}
 if(t.k==="ocrs"){const g=bBand()[0]==="green";return[g?1:0,g,`OCRS ${bBand()[1]} now`,g?1:.3]}
 if(t.k==="people"){const a=bAvgM(),ok=a>=t.need&&(B.left||0)<=1;return[a,ok,`Morale ${a} · ${B.left||0} left`,Math.min(1,a/100)]}
 if(t.k==="growth"){const ok=G.veh.length>=t.need;return[G.veh.length,ok,`${G.veh.length} of ${t.need} lorries`,Math.min(1,G.veh.length/t.need)]}return[0,0,"",0]}
const BCONF=c=>c>=80?["Delighted","atg"]:c>=60?["Happy","atg"]:c>=40?["Watching closely","atm"]:c>=25?["Concerned","atw"]:["Losing patience","atb"];
function bBrdQuarterEnd(Q){const B=G.brd;if(!B||!B.tg)return;const res=B.tg.map(t=>{const p=bBrdProg(t);if(t.k==="profit"&&Q){const ok=Q.profit>=t.need;return{t:t.t,ok,s:`£${Math.round(Q.profit).toLocaleString("en-GB")} of £${t.need.toLocaleString("en-GB")}`,k:t.k}}return{t:t.t,ok:!!p[1],s:p[2],k:t.k}});
 const mul=B.amb==="expand"?1.3:B.amb==="steady"?.7:1;let d=0;res.forEach(r=>{const w=B.focus===r.k?2:1;d+=(r.ok?5*mul:-8/mul)*w});const c0=B.conf;B.conf=Math.round(Math.max(0,Math.min(100,B.conf+d)));B.focus=null;
 const R={q:B.q,amb:B.amb,res,c0,c1:B.conf,day:G.day};(B.hist=B.hist||[]).push(R);G.brdRes=R;
 if(B.conf>=80)bFMsg(BINV.n,`A really good quarter. I'd like to back you: tell me how.`,"invest",{},["Invest £10,000 in the firm","Fund a thank-you bonus for the drivers"]);
 else if(B.conf<35){B.low=(B.low||0)+1;if(B.conf<20&&B.low>=2&&!B.pulled){B.pulled=1;const cut=Math.min(G.od||0,10000);G.od=(G.od||0)-cut;bFMsg(BINV.n,`Two poor quarters in a row. I'm withdrawing my personal guarantee on the overdraft: the bank has cut it by £${cut.toLocaleString("en-GB")}.`,"pull",{})}
  else bFMsg(BINV.n,`This isn't good enough. I want an improvement plan: which do we fix first?`,"bplan",{},["Profit","On-time delivery","Compliance (OCRS)","Our people"])}else B.low=0;
 bBrdNewQ()}
function bBrdWeek(){const B=G.brd;if(!B)return;const H=bHist(),w=H.w[H.w.length-1];if(w)B.conf+=w.p>0?(B.conf<70?.5:0):-1;
 const pr=G.stats&&G.stats.prohib||0;if(pr>(B.pr||0))B.conf-=4*(pr-(B.pr||0));B.pr=pr;
 if(G.pi&&G.pi.st!=="done"&&B.pi!==G.pi.date){B.pi=G.pi.date;B.conf-=12;bFMsg(BINV.n,"A public inquiry? Our whole business depends on that licence. I need to know what went wrong.","info",{})}
 const nc=(G.con||[]).length;if(nc>(B.nc||0))B.conf+=5;B.nc=nc;B.conf=Math.max(0,Math.min(100,Math.round(B.conf)));
 if(bWeek()%4===0&&bWeek()%13!==0&&B.tg){const worst=B.tg.map(t=>[t,bBrdProg(t)]).filter(x=>!x[1][1]).sort((a,b)=>a[1][3]-b[1][3])[0];
  bFMsg(BINV.n,`Monthly catch-up. I'm ${BCONF(B.conf)[0].toLowerCase()}. ${worst?`My worry: ${worst[0].t.toLowerCase()} (${worst[1][2]}).`:"Everything's on track: keep it up."}`,"info",{})}}
// ---------- 4. customer accounts ----------
const bCOt=(c,days)=>{const L=(c.h||[]).filter(x=>x[0]>G.day-days);return L.length?L.filter(x=>!x[1]).length/L.length:1};
const bCRev=(c,days)=>(c.h||[]).filter(x=>x[0]>G.day-days).reduce((a,x)=>a+x[2],0);
function bKeyAcc(){return Object.values(G.cust||{}).filter(c=>c.st!=="lost"&&(c.h||[]).filter(x=>x[0]>G.day-56).length>=3).sort((a,b)=>bCRev(b,56)-bCRev(a,56)).slice(0,3)}
function bKeyQbr(){const day=bWorkAdd(G.day+32,1);bKeyAcc().forEach(c=>{if(c.qbr==null||c.qbr<G.day)c.qbr=day})}
function bCustLate(c){const L=c.h.filter(x=>x[0]>G.day-14&&x[1]).length,pl=(G.stf||[]).find(s=>s.r==="planner");
 if(pl)c.rel=Math.min(1.15,c.rel+.02*pl.sk/20);
 if(c.st==="lost")return;
 if(c.watch&&G.day<=c.watch){c.wl=(c.wl||0)+1;if(c.wl>=2){const key=bKeyAcc().includes(c);c.st="lost";c.back=G.day+56;c.watch=null;const rv=(G.riv||[]).find(r=>r.alive);
   bFMsg(c.n,`We've given you every chance. We're moving our work to ${rv?rv.n:"another haulier"}. Please invoice anything outstanding.`,"lost",{c:c.n});if(G.brd)G.brd.conf=Math.max(0,G.brd.conf-(key?10:4))}return}
 if(L>=2&&!(c.wd>G.day-21)){c.wd=G.day;bFMsg(c.n,`That's ${L} late or missed deliveries in two weeks. Our customers are complaining to us. What are you doing about it?`,"cwarn",{c:c.n},["Apologise, explain the cause and the fix","Offer 10% off as a goodwill credit","Blame the traffic"])}}
function bCustDay(R){(R&&R.jobs||[]).forEach(j=>{if(j.transit)return;const c=bCust(j.c);c.h=c.h||[];c.h.push([G.day,j.ok&&!j.late?0:1,j.amt||0]);if(c.h.length>40)c.h.shift();
  if(G.brd&&G.brd.c){G.brd.c.jobs++;if(j.ok&&!j.late)G.brd.c.ot++}if(!j.ok||j.late)bCustLate(c)})}
const _bMakeJobFm=bMakeJob;bMakeJob=function(date){let j;for(let t=0;t<12;t++){j=_bMakeJobFm(date);const c=G.cust&&G.cust[j.c];if(!c)break;if(c.st==="lost")continue;
  const w=.65+Math.max(0,Math.min(.45,(c.rel-.8)))+(c.gr>G.day?.5:0);if(Math.random()<w/1.6||t>=4)break}
 const c=G.cust&&G.cust[j.c];if(c&&c.cut&&c.gr>G.day){j.mkt=Math.round(j.mkt*(1-c.cut));if(j.offer)j.offer=Math.round(j.offer*(1-c.cut)/5)*5}return j};
// ---------- 5. training ----------
function bCrsFree(d,day,n){for(let i=0,x=day;i<n;i++,x=bWorkAdd(x,1)){if((d.hol||[]).includes(x)||(d.crsL||[]).some(c=>c.d===x)||(d.tc2||[]).some(c=>x>=c.d0&&x<=c.d1)||(typeof bGFor==="function"&&bGFor(x).some(b=>b.d===d.id)))return false}return true}
function bCrsBook(d,k,day){const C=BCRS[k],n=Math.max(1,C[2]),d1=C[2]?(()=>{let x=day;for(let i=1;i<n;i++)x=bWorkAdd(x,1);return x})():day;
 d.tc2.push({id:G.nid++,k,d0:day,d1,cost:C[1]});if(C[1])bPay(-C[1],`Training booked: ${C[0]}, ${d.n}`,"staff");
 G.jobs.forEach(j=>{if(j.a&&j.a.d===d.id&&j.date>=day&&j.date<=d1&&j.leg!==2)j.a=null})}
function bCrsMorning(){G.drv.forEach(d=>{if(d.agency)return;(d.tc2||[]).forEach(c=>{if(G.day>=c.d0&&G.day<=c.d1&&BCRS[c.k][2]){d.off=1;G.jobs.forEach(j=>{if(j.a&&j.a.d===d.id&&j.date===G.day)j.a=null})}})})}
function bCrsEnd(){G.drv.forEach(d=>{if(d.agency)return;(d.tc2||[]).filter(c=>c.d1<=G.day&&!c.done).forEach(c=>{c.done=1;const C=BCRS[c.k];
  Object.entries(C[3]).forEach(([a,n])=>{if(d.at)d.at[a]=bClamp(d.at[a]+n)});
  if(c.k==="adr"){d.adr=1;d.adrExp=bWeek()+260}
  if(c.k==="ce"&&d.lic&&!bCan(d,"CE")){const cc=(d.lic.cats||[]).find(x=>x[0]==="C");d.lic.cats.push(["CE",cc?cc[1]:bWeek()+260,bDate(G.day).toLocaleDateString("en-GB")]);if(d.seen==="C")d.seen="C+E"}
  if(c.k==="hrs")G.tmx=(G.tmx||0)+2;
  (d.crsDone=d.crsDone||[]).push({k:c.k,d:G.day});bMor(d,4);bXP(15);bMsg(d.n,`Finished the ${C[0].replace(/ \(.*\)/,"")} today.${c.k==="adr"?" Passed the exam!":c.k==="ce"?" Passed the test: I can drive artics now!":" Picked up a few good tips."}`,null,"info")});
  d.tc2=d.tc2.filter(c=>!c.done)})}
function bTrainWeek(){G.drv.forEach(d=>{if(d.agency||!d.at||!d.tp)return;const f=d.tp.foc;if(!f||d.age>=58)return;let p=.12;const M=d.tp.men!=null&&bDrv(d.tp.men);
  if(M&&M.at&&!(G.feud||[]).some(x=>x.st!=="done"&&[x.a,x.b].includes(M.id)&&[x.a,x.b].includes(d.id))){if(M.at[f]>=d.at[f]+3)p+=.25;else p+=.08;bMor(M,(M.fat||0)>=70?-1:2)}
  if(Math.random()<p&&d.at[f]<20){d.at[f]=bClamp(d.at[f]+1);d.tpUp=(d.tpUp||0)+1}})}
// ---------- 6. office and workshop staff ----------
function bStfCand(r){const S=BSTF[r];return [0,1,2].map(()=>{const c=bCand(G.day),sk=Math.round(bR(5,19));return{n:c.n,full:c.full,sk,unc:3,sal:Math.round((S[2]+(S[3]-S[2])*(sk-5)/14)/500)*500}})}
const bStf=r=>(G.stf||[]).find(s=>s.r===r&&!s.gone);
function bStfMorning(){G.stf=(G.stf||[]).filter(s=>{if(s.quit&&G.day>=s.quit){bMsg("Office",`${s.n}, your ${BSTF[s.r][0].toLowerCase()}, has left.`,null,"info");return false}return true});
 const F=bStf("fitter");if(F){const fx=[];G.veh.forEach(v=>(v.faults||[]).filter(f=>f.hidden&&!f.fixed).forEach(f=>{if(Math.random()<F.sk/30){f.fixed=1;f.hidden=0;v.hist.unshift({d:G.day,t:"Found and fixed in the yard: "+f.txt});fx.push(`${v.reg}: ${f.txt.toLowerCase()}`)}}));
  if(fx.length){bPay(-fx.length*gri(30,90),`Parts: ${fx.length} fault${fx.length>1?"s":""} found by ${F.n}`,"maint");bMsg(F.n,`Found and fixed in the yard this morning: ${fx.join("; ")}. Nobody had reported ${fx.length>1?"them":"it"}.`,null,"info")}}
 const C=bStf("clerk");if(C){const miss=[];G.drv.filter(d=>!d.agency).forEach(d=>{if(G.day-d.card>=24){if(Math.random()<(20-C.sk)/70)miss.push(`${d.n}'s card download`);else d.card=G.day}
   if(G.day-d.chk>=88){if(Math.random()<(20-C.sk)/80)miss.push(`${d.n}'s DVLA check`);else{d.chk=G.day;if(d.seen==="Not checked")d.seen=bCan(d,"CE")?"C+E":bCan(d,"C")?"C":"none"}}});
  G.veh.forEach(v=>{if(G.day-v.vu>=84){if(Math.random()<(20-C.sk)/70)miss.push(`${v.reg}'s unit download`);else v.vu=G.day}});
  if(miss.length)bMsg(C.n,`Sorry, I didn't get to ${miss.join(", ")} yesterday. Can you check?`,null,"info")}}
function bStfWeek(){const L=(G.stf||[]).filter(s=>!s.gone);if(!L.length)return;const w=L.reduce((a,s)=>a+s.sal/52*1.12,0);bPay(-w,`Office and workshop salaries (${L.length}), with employer's NI and pension`,"staff");G.tmx=(G.tmx||0)+.5*L.length;
 L.forEach(s=>{s.mor=Math.max(0,Math.min(100,(s.mor||70)+(G.cash<0?-3:1)+(Math.random()-.5)*4));if(s.mor<35&&!s.qa&&!s.quit){s.qa=1;bFMsg(s.n,`${gpick(G.riv||[{n:"Another firm"}]).n} have offered me more money. I'll go unless you can match it.`,"stq",{s:s.id},["Match it: 8% pay rise","Let them go"])}})}
const _bPayFm=bPay;bPay=function(amt,txt,cat){try{if(G&&amt<0){const P=bStf("planner"),F=bStf("fitter");if(P&&/^Fuel cards/.test(txt||""))amt*=1-Math.max(0,(P.sk-6))*.005;if(F&&cat==="maint"&&/^Repair/.test(txt||""))amt*=.75}}catch(e){}return _bPayFm(amt,txt,cat)};
const _bBoardFm=bBoard;bBoard=function(){_bBoardFm();try{const P=bStf("planner");if(P&&Math.random()<P.sk/25){const base=G.jobs.filter(j=>j.state==="enq"&&j.date===G.day&&!j.two&&!j.bl);const j=gpick(base);if(j){const b=bBackload(j);if(b){G.jobs.push(b);b.pl=1}}}}catch(e){}};
// ---------- 7. scheduled actions (calendar) ----------
const BCA={"121":"1-to-1","visit":"Customer visit","tbt":"Toolbox talk"};
const BTBTF={comp:"Hours and breaks",care:"Walkaround checks",drv:"Safe driving",eco:"Fuel-efficient driving",cust:"Customer care"};
function bCaMorning(){const today=(G.cact||[]).filter(a=>a.day===G.day);G.cact=(G.cact||[]).filter(a=>a.day>G.day);
 today.forEach(a=>{if(a.k==="121"){const d=bDrv(a.d);if(!d)return;G.tmx=(G.tmx||0)+1;bMor(d,d.trust<40?3:6);bTru(d,5);const C=[];
   if((d.fat||0)>=60)C.push("They're tired: the long days are catching up with them.");if(d.rate<d.want)C.push(`They think they're underpaid: they want about £${d.want.toFixed(2)} an hour.`);
   if((d.awL||[]).filter(x=>x>G.day-14).length>=3)C.push("Too many nights away from home.");const F=(G.feud||[]).find(x=>x.st!=="done"&&(x.a===d.id||x.b===d.id));if(F){const o=bDrv(F.a===d.id?F.b:F.a);C.push(`They're still not getting on with ${o?o.n:"a colleague"}.`);if(Math.random()<.35){F.st="done";C.push("Talking it through helped: they've agreed to clear the air.")}}
   if(d.tr==="ambitious"&&!d.tp.foc)C.push("They want a development plan: set a training focus.");if(!C.length)C.push("All good: they're happy with the work and the team.");
   bMsg(d.n,`1-to-1 today. ${C.join(" ")}`,null,"info")}
  if(a.k==="visit"){const c=bCust(a.c);c.vis=G.day;if(c.st==="lost"){const ot=G.brd&&G.brd.c&&G.brd.c.jobs?G.brd.c.ot/G.brd.c.jobs:.9,p=.2+Math.max(0,ot-.8)*2.5+(G.day>=c.back-28?.15:0);
    if(Math.random()<p){c.st="ok";c.rel=.9;c.watch=G.day+28;c.wl=0;bMsg(c.n,"Thanks for coming over. We'll give you another chance: you're back on our list.",null,"info");if(G.brd)G.brd.conf=Math.min(100,G.brd.conf+3)}
    else bMsg(c.n,"Good of you to visit, but we're staying with our new haulier for now. Try again in a few weeks.",null,"info")}
   else{c.rel=Math.min(1.15,c.rel+.04);if(c.watch)c.wl=0;bMsg(c.n,`Good meeting today. ${c.watch?"We appreciate you taking our concerns seriously.":"Keep it up."}`,null,"info")}}
  if(a.k==="tbt"){G.tmx=(G.tmx||0)+1;const f=a.f||"comp";let up=0;G.drv.forEach(d=>{if(d.agency||!d.at)return;bMor(d,1);if(Math.random()<.25){d.at[f]=bClamp(d.at[f]+1);up++}});bMsg("Your calendar",`Toolbox talk today: ${BTBTF[f]}. ${up?`${up} driver${up>1?"s":""} improved.`:"Everyone took it in."}`,null,"info")}})}
// ---------- hooks into the engine ----------
const _bMorFm=bMorning;bMorning=function(){const before=(G.drv||[]).filter(d=>!d.agency).map(d=>d.id);_bMorFm();try{bFMMig();
 const gone=before.filter(id=>!G.drv.some(d=>d.id===id));if(gone.length&&G.brd)G.brd.left=(G.brd.left||0)+gone.length;
 if(G.stage==="run"&&G.day>=1&&!G.brd){G.brd={conf:60,amb:"grow",hist:[]};bBrdNewQ()}
 bCrsMorning();bPromDaily();bStfMorning();bCaMorning();
 Object.values(G.cust||{}).forEach(c=>{if(c.qbr===G.day&&c.st!=="lost")bFMsg(c.n,`It's our quarterly business review today. We'd like to see your figures for our work: ${Math.round(bCOt(c,91)*100)}% on time this quarter.`,"qbr",{c:c.n},["Show them the figures and your improvement plan","Offer 3% off rates for more volume","Skip it: too busy"])});
 bFMFlush()}catch(e){console.error(e)}};
const _bEndFm=bEndDay;bEndDay=function(){let pre=[];try{bFMMig();pre=(G.trips||[]).map(t=>({d:t.d,v:t.v}))}catch(e){}const r=_bEndFm.apply(this,arguments);
 try{const R=G.res;bCustDay(R);bFeudDay();bCrsEnd();
  pre.forEach(p=>{const d=bDrv(p.d);if(!d||d.agency)return;if(d.vlast!=null&&d.vlast!==p.v)d.vsw=(d.vsw||0)+1;d.vlast=p.v;
   const own=(d.prom||[]).find(x=>x.st==="open"&&x.k==="own");if(own&&p.v!==own.v){own.sw=(own.sw||0)+1;if(own.sw>=2)bPromBreak(d,own,"You've had me in other lorries.")}
   if(d.loc){d.awL.push(G.day);const pn=(d.prom||[]).find(x=>x.st==="open"&&x.k==="night");if(pn)bPromBreak(d,pn,"I've been sent away overnight again.");if(d.nob)bPay(-30,`Night-out bonus, ${d.n}`,"wage")}})}catch(e){console.error(e)}return r};
const _bSatFm=bSatAns;bSatAns=function(m,i){const r=_bSatFm(m,i);try{const d=bDrv(m.data.ids[i]);if(d&&!d.agency){(d.satL=d.satL||[]).push(G.day);const p=(d.prom||[]).find(x=>x.st==="open"&&x.k==="nosat");if(p)bPromBreak(d,p,"You've given me Saturday work.")}}catch(e){}return r};
const _bWkFm=bWeekClose;bWeekClose=function(){const q0=G.q;const r=_bWkFm.apply(this,arguments);try{bFMMig();bStfWeek();bTeamWeek();bTrainWeek();bFeudWeek();bReqWeek();
  if(G.brd){if(G.q!==q0)bBrdQuarterEnd(G.qres);else bBrdWeek()}}catch(e){console.error(e)}return r};
// ---------- UI ----------
const bBar2=(f,cls)=>`<i class="dab ${cls||""}"><i style="width:${Math.round(Math.max(0,Math.min(1,f))*100)}%"></i></i>`;
function bSqTags(d){const t=[];if((G.feud||[]).some(x=>x.st!=="done"&&(x.a===d.id||x.b===d.id)))t.push("⚡ row");const op=(d.prom||[]).filter(p=>p.st==="open").length;if(op)t.push(`${op} promise${op>1?"s":""}`);if((d.tc2||[]).length)t.push("course");else if(d.tp&&d.tp.foc)t.push("coaching");return t.length?`<em class="sqtg">${t.slice(0,2).join(" · ")}</em>`:""}
const PXS={};
function bDayChips(d,n,tag){const L=[];let x=G.day;for(let i=0;L.length<8&&i<40;i++){x=bWorkAdd(x,1);if(bCrsFree(d,x,n))L.push(x)}
 return `<div class="pxd">${L.map(x=>`<button type="button" class="gmini" data-fx="${tag}" data-fv="${x}">${bfds(x)}</button>`).join("")}</div>`}
function bProfX(d){bFMMig();const st=PXS[d.id]||{},P=(d.prom||[]).filter(p=>p.st==="open"||G.day-(p.end||0)<28),F=(G.feud||[]).filter(x=>x.st!=="done"&&(x.a===d.id||x.b===d.id)),M=G.drv.filter(x=>x!==d&&!x.agency);
 const men=d.tp.men!=null?bDrv(d.tp.men):null,mentees=G.drv.filter(x=>x.tp&&x.tp.men===d.id);
 return `<div class="dpx"><div class="dtrust"><span>Trust in you</span>${bBar2((d.trust||60)/100,(d.trust||60)>=60?"atg":(d.trust||60)>=35?"atw":"atb")}<b>${Math.round(d.trust||60)}</b></div>
 ${P.length?`<h3 class="gh">Promises</h3><div class="pxl">${P.map(p=>`<div class="pxr ${p.st}"><b>${BPN[p.k]}${p.k==="course"?`: ${p.c==="adr"?"ADR":"C+E"}`:""}${p.k==="own"&&bVeh(p.v)?`: ${bVeh(p.v).reg}`:""}</b><small>${p.st==="open"?`Until ${bfds(p.due)}`:p.st==="kept"?"Kept":"Broken"}</small></div>`).join("")}</div>`:""}
 ${F.length||men||mentees.length?`<h3 class="gh">Relationships</h3><div class="pxl">${F.map(f=>{const o=bDrv(f.a===d.id?f.b:f.a);return `<div class="pxr broken"><b>⚡ Not getting on with ${o?esc(o.n):"a colleague"}</b><small>Form down. Book 1-to-1s or mediate.</small></div>`}).join("")}${men?`<div class="pxr"><b>Mentored by ${esc(men.n)}</b><small>${BATS[d.tp.foc]||""}</small></div>`:""}${mentees.map(x=>`<div class="pxr"><b>Mentoring ${esc(x.n)}</b><small>Feels valued: morale up each week</small></div>`).join("")}</div>`:""}
 <h3 class="gh">Training plan</h3><p class="small muted">A focus is coached every week (better with a mentor who is strong at it). Courses take them off the road and appear on your calendar.</p>
 <div class="pxf">${BATT.map(([k])=>`<button type="button" class="gmini${d.tp.foc===k?" on":""}" data-fx="foc" data-fv="${k}" aria-pressed="${d.tp.foc===k}">${BATS[k]} ${bEff(d,k)}</button>`).join("")}</div>
 ${d.tp.foc?`<div class="pxm"><small>Mentor for ${BATS[d.tp.foc].toLowerCase()}:</small>${M.length?M.map(x=>`<button type="button" class="gmini${d.tp.men===x.id?" on":""}" data-fx="men" data-fv="${x.id}" aria-pressed="${d.tp.men===x.id}">${esc(x.n)} ${x.at?x.at[d.tp.foc]:""}</button>`).join(""):`<small>Nobody else yet.</small>`}${d.tp.men!=null?`<button type="button" class="gmini" data-fx="men" data-fv="">No mentor</button>`:""}</div>`:""}
 ${d.tpUp?`<p class="small">Improved ${d.tpUp} time${d.tpUp>1?"s":""} through coaching.</p>`:""}
 ${(d.tc2||[]).length?`<div class="pxl">${d.tc2.map(c=>`<div class="pxr"><b>${esc(BCRS[c.k][0])}</b><small>${bfds(c.d0)}${c.d1!==c.d0?" to "+bfds(c.d1):""}</small></div>`).join("")}</div>`:""}
 ${st.crs?`<div class="pxc"><b>${esc(BCRS[st.crs][0])}</b><small>${esc(BCRS[st.crs][4])} ${BCRS[st.crs][1]?"£"+BCRS[st.crs][1]:"Free"}${BCRS[st.crs][2]>1?` · ${BCRS[st.crs][2]} days`:""}. Pick a day:</small>${bDayChips(d,Math.max(1,BCRS[st.crs][2]),"crsd")}<button type="button" class="gmini" data-fx="crs" data-fv="">Cancel</button></div>`
  :`<div class="pxcl">${Object.entries(BCRS).filter(([k])=>!(k==="adr"&&d.adr)&&!(k==="ce"&&bCan(d,"CE"))).map(([k,C])=>`<button type="button" class="gmini" data-fx="crs" data-fv="${k}"><b>${esc(C[0].replace(/ \(.*\)/,""))}</b><small>${C[1]?"£"+C[1]:"Free"} · ${C[2]?C[2]+" day"+(C[2]>1?"s":""):"2 h of your time"} · ${Object.keys(C[3]).map(a=>BATS[a]+" +"+C[3][a]).join(", ")||(k==="adr"?"ADR certificate":"C+E entitlement")}</small></button>`).join("")}</div>`}
 <h3 class="gh">Talk</h3>${st.m121?`<div class="pxc"><small>Book a 1-to-1 (1 h of your time) on:</small>${bDayChips(d,1,"121d")}</div>`:`<button type="button" class="btn line sm" data-fx="121" data-fv="1">Book a 1-to-1</button>`}
 ${(G.cact||[]).filter(a=>a.k==="121"&&a.d===d.id).map(a=>`<p class="small">1-to-1 booked for ${bfds(a.day)}.</p>`).join("")}</div>`}
function bProfXAct(d,a,v,U){const st=PXS[d.id]=PXS[d.id]||{};
 if(a==="foc"){d.tp.foc=d.tp.foc===v?null:v;if(!d.tp.foc)d.tp.men=null;U.draw();return}
 if(a==="men"){d.tp.men=v===""?null:+v;U.draw();return}
 if(a==="crs"){st.crs=v||null;U.draw();return}
 if(a==="crsd"){const k=st.crs;if(!k)return;const C=BCRS[k];if(C[1]&&G.cash-C[1]<-(G.od||0)){U.say("Not enough money for that course right now.","bad");return}
  if(!C[2]){d.tc2.push({id:G.nid++,k,d0:+v,d1:+v,cost:0})}else bCrsBook(d,k,+v);st.crs=null;U.say(`${esc(C[0])} booked for ${bfds(+v)}. It's on your calendar${C[2]?`, and ${esc(d.n)} is off the road that day`:""}.`);return}
 if(a==="121"){st.m121=1;U.draw();return}
 if(a==="121d"){st.m121=0;G.cact.push({id:G.nid++,day:+v,k:"121",d:d.id});U.say(`1-to-1 with ${esc(d.n)} booked for ${bfds(+v)}.`);return}}
// people the avatar code doesn't know (the investor, office staff) get faces, not company icons
const _bAvHfm=bAvH;bAvH=function(name,big){try{const n=String(name||"");if(n===BINV.n||(G&&(G.stf||[]).some(s=>s.n===n||s.full===n)))return `<span class="gav gpt${big?" big":""}" title="${esc(n)}">${bFace(n)}</span>`}catch(e){}return _bAvHfm(name,big)};
try{BFEM.add("Helen")}catch(e){}
// Grow: Board, Customers, Staff
function bBoardHTML(){const B=G.brd;if(!B)return `<h3 class="gh">Board</h3><div class="gempty">${ic("user")}<b>No targets yet</b><span>Your investor sets targets from your first full day.</span></div>`;const cf=BCONF(B.conf);
 return `<h3 class="gh">Board</h3><div class="gform brd"><div class="brdh">${bAvH(BINV.n,1)}<div><b>${BINV.n}</b><small>${BINV.r}</small></div></div>
 <div class="brdc"><span>Confidence in you</span>${bBar2(B.conf/100,cf[1])}<b class="${cf[1]}">${B.conf}</b></div><p class="small"><b class="${cf[1]}">${cf[0]}.</b> Ambition this quarter: <b>${BAMB[B.amb][0]}</b> (${BAMB[B.amb][1].toLowerCase()}).</p>
 <div class="brdt">${(B.tg||[]).map(t=>{const p=bBrdProg(t);return `<div class="brdr${B.focus===t.k?" foc":""}"><div><b>${esc(t.t)}</b><small>${esc(p[2])}${B.focus===t.k?" · counts double":""}</small></div>${bBar2(p[3],p[1]?"atg":"atw")}<em class="${p[1]?"atg":"atw"}">${p[1]?"On track":"Behind"}</em></div>`}).join("")}</div>
 <p class="small muted">Judged at the end of each 13-week quarter: each target met lifts confidence, each missed drops it. High confidence brings investment; very low confidence costs you her overdraft guarantee. Broken promises, lost customers, prohibitions and public inquiries all knock it.</p>
 ${(B.hist||[]).length?`<details class="small"><summary>Past quarters (${B.hist.length})</summary>${B.hist.slice().reverse().map(h=>`<p class="small">Q${h.q} (${BAMB[h.amb][0]}): ${h.res.filter(r=>r.ok).length} of ${h.res.length} met · confidence ${h.c0} → ${h.c1}</p>`).join("")}</details>`:""}</div>`}
function bCustHTML(){const L=Object.values(G.cust||{}).filter(c=>(c.h||[]).length||c.st==="lost").sort((a,b)=>bCRev(b,56)-bCRev(a,56)),K=bKeyAcc();
 return `<h3 class="gh">Customers</h3><div class="gform accs"><div class="gfh"><b>Your accounts</b><small>Late deliveries cost trust; trusted customers send more work</small></div>
 ${L.length?L.map(c=>{const ot=bCOt(c,56),h=Math.max(0,Math.min(1,(c.rel-.5)/.65)),tag=c.st==="lost"?["Lost","atb"]:c.watch&&G.day<=c.watch?["On watch","atw"]:c.gr>G.day?["Growing","atg"]:["Steady","atm"];
  return `<button type="button" class="accr" data-a="acc" data-v="${esc(c.n)}"><span class="accn"><b>${K.includes(c)?"★ ":""}${esc(c.n)}</b><small>${Math.round(ot*100)}% on time · £${Math.round(bCRev(c,56)).toLocaleString("en-GB")} in 8 weeks${c.qbr>=G.day?` · review ${bfds(c.qbr)}`:""}</small></span><span class="acch">${bBar2(h,h>=.6?"atg":h>=.35?"atw":"atb")}<em class="${tag[1]}">${tag[0]}</em></span></button>`}).join(""):`<p class="small muted">Deliver some jobs and your customers appear here.</p>`}
 <p class="small muted">★ key accounts: your top 3 by revenue get a business review each quarter.</p></div>`}
function bStaffHTML(){const has=r=>bStf(r);
 return `<h3 class="gh">Office and workshop staff</h3>${Object.entries(BSTF).map(([r,S])=>{const s=has(r),C=(G.scand||{})[r]||[];
  if(s)return `<div class="gform stfc"><div class="stfh">${bAvH(s.n)}<div><b>${esc(s.full)}</b><small>${S[0]} · £${s.sal.toLocaleString("en-GB")} a year</small></div></div><div class="darow"><span>${S[1]}</span>${bBar2(s.sk/20,bAttCol(s.sk))}<b class="${bAttCol(s.sk)}">${s.sk}</b></div><div class="darow"><span>Morale</span>${bBar2((s.mor||70)/100)}<b>${Math.round(s.mor||70)}</b></div><p class="small muted">${S[4]}</p>${s.quit?`<p class="small">Leaving ${bfds(s.quit)}.</p>`:`<button type="button" class="btn line sm" data-a="stfgo" data-v="${s.id}">Let them go (a week's notice)</button>`}</div>`;
  return `<div class="gform stfc"><div class="gfh"><b>${S[0]}</b><small>${S[4]}</small></div>${C.length?C.map((c,i)=>`<div class="stfk"><div><b>${esc(c.full)}</b><small>${S[1]} ${c.unc?`${Math.max(1,c.sk-c.unc)}–${Math.min(20,c.sk+c.unc)}`:c.sk} · wants £${c.sal.toLocaleString("en-GB")}</small></div><div class="stfb">${c.unc?`<button type="button" class="gmini" data-a="stfint" data-v="${r}|${i}">Interview</button>`:""}<button type="button" class="gmini" data-a="stfhire" data-v="${r}|${i}">Hire</button></div></div>`).join(""):`<button type="button" class="btn line sm" data-a="stfad" data-v="${r}">Advertise · £150</button>`}</div>`}).join("")}`}
const _bGrowFm=bGrow;bGrow=function(){let h=_bGrowFm();if(!G||G.stage!=="run")return h;try{bFMMig();const bc=bBoardHTML()+bCustHTML();
 const i=h.indexOf('<h3 class="gh">Season</h3>')>=0?h.indexOf('<h3 class="gh">Season</h3>'):h.indexOf('<h3 class="gh">Rivals');h=i>=0?h.slice(0,i)+bc+h.slice(i):h+bc;
 const j=h.indexOf('<h3 class="gh">Recruit')>=0?h.indexOf('<h3 class="gh">Recruit'):h.indexOf('<h3 class="gh">Agency drivers');h=j>=0?h.slice(0,j)+bStaffHTML()+h.slice(j):h+bStaffHTML()}catch(e){console.error(e)}return h};
try{BSUBG.grow["Office and workshop staff"]="Fleet and staff"}catch(e){}
function bAccSheet(n){const c=bCust(n);bFMMig();const el=document.createElement("div");el.className="gsheet accsh";let pick=0;
 const draw=()=>{const ot=bCOt(c,56),L=(c.h||[]).slice(-12).reverse(),vis=(G.cact||[]).filter(a=>a.k==="visit"&&a.c===c.n);
  el.innerHTML=`<div class="gsb"><div class="gsh"><b>${esc(c.n)}</b><small>${c.r==="good"?"Pays on time":c.r==="slow"?"Slow payer":"Credit risk"}${bKeyAcc().includes(c)?" · key account":""}</small></div>
  <div class="dgrid"><div><small>On time (8 wks)</small><b>${Math.round(ot*100)}%</b></div><div><small>Revenue (8 wks)</small><b>£${Math.round(bCRev(c,56)).toLocaleString("en-GB")}</b></div><div><small>Relationship</small><b>${Math.round(c.rel*100)}</b></div></div>
  <p class="small">${c.st==="lost"?`<b class="atb">Lost to a rival.</b> They'll consider coming back from about ${bfds(c.back-28)}: a visit is your chance.`:c.watch&&G.day<=c.watch?`<b class="atw">On watch until ${bfds(c.watch)}.</b> Two more late deliveries and they'll leave.`:c.gr>G.day?`<b class="atg">Growing:</b> sending you more work until ${bfds(c.gr)}.`:"Steady."}${c.qbr>=G.day?` Business review ${bfds(c.qbr)}.`:""}</p>
  ${L.length?`<h3 class="gh">Recent deliveries</h3><div class="pxl">${L.map(x=>`<div class="pxr ${x[1]?"broken":"kept"}"><b>${bfds(x[0])}</b><small>${x[1]?"Late or missed":"On time"} · £${Math.round(x[2])}</small></div>`).join("")}</div>`:""}
  ${vis.length?vis.map(a=>`<p class="small">Visit booked for ${bfds(a.day)}.</p>`).join(""):pick?`<div class="pxc"><small>Visit them on:</small><div class="pxd">${bNextWD(8).map(x=>`<button type="button" class="gmini" data-vd="${x}">${bfds(x)}</button>`).join("")}</div></div>`:`<button type="button" class="btn line wide" data-vp="1">${c.st==="lost"?"Ask for a meeting to win them back":"Book a visit"}</button>`}
  <div class="grow2"><button type="button" class="btn" data-x="1">Close</button></div></div>`};draw();
 el.addEventListener("click",e=>{const b=e.target.closest("button");if(e.target===el||(b&&b.dataset.x)){el.remove();bRender();return}if(!b)return;
  if(b.dataset.vp){pick=1;draw()}else if(b.dataset.vd){G.cact.push({id:G.nid++,day:+b.dataset.vd,k:"visit",c:c.n});pick=0;bSave();draw();bToast(`Visit booked for ${bfds(+b.dataset.vd)}: it's on your calendar.`)}});
 document.body.appendChild(el);setTimeout(()=>el.classList.add("on"),30)}
function bNextWD(n){const L=[];let x=G.day;while(L.length<n){x=bWorkAdd(x,1);L.push(x)}return L}
const _bActFm=bAct;bAct=function(a,v,el){try{
 if(a==="acc"){bAccSheet(v);return}
 if(a==="stfad"){if((G.scand[v]||[]).length)return;bPay(-150,`Job advert: ${BSTF[v][0].toLowerCase()}`,"staff");G.scand[v]=bStfCand(v);bSave();bRender();return}
 if(a==="stfint"){const [r,i]=v.split("|"),c=(G.scand[r]||[])[+i];if(c){c.unc=0;G.tmx=(G.tmx||0)+1;bSave();bRender()}return}
 if(a==="stfhire"){const [r,i]=v.split("|"),c=(G.scand[r]||[])[+i];if(c&&!bStf(r)){G.stf.push({id:G.nid++,r,n:c.n,full:c.full,sk:c.sk,sal:c.sal,mor:72,start:G.day});G.scand[r]=[];bToast(`${c.n} starts as your ${BSTF[r][0].toLowerCase()} tomorrow.`);bSave();bRender()}return}
 if(a==="stfgo"){const s=(G.stf||[]).find(x=>x.id===+v);if(s&&confirm(`Let ${s.n} go? They work a week's notice.`)){s.quit=bWorkAdd(G.day,5);bSave();bRender()}return}
}catch(e){console.error(e)}return _bActFm(a,v,el)};
// calendar: show everything scheduled, and plan from it
const _bWItFm=bWItems;bWItems=function(){const L=_bWItFm();try{bFMMig();const add=(d,c,t,s,a,v)=>L.push({d,c,t,s:s||"",a:a||"",v:v==null?"":v});
 (G.cact||[]).forEach(a=>{const d=a.d!=null?bDrv(a.d):null;add(a.day,a.k==="visit"?"job":a.k==="tbt"?"off":"drv",a.k==="121"?`1-to-1: ${d?d.n:"driver"}`:a.k==="visit"?`Visit: ${a.c}`:`Toolbox talk: ${BTBTF[a.f]||""}`,a.k==="visit"?"Customer relationship":"1 h of your time","cax",a.id)});
 G.drv.forEach(d=>{(d.tc2||[]).forEach(c=>add(c.d0,"drv",`${d.n}: ${BCRS[c.k][0].replace(/ \(.*\)/,"")}`,c.d1!==c.d0?`Until ${bfds(c.d1)} · off the road`:BCRS[c.k][2]?"Off the road":"Before their shift"));(d.prom||[]).filter(p=>p.st==="open").forEach(p=>add(p.due,"drv",`Promise ends: ${d.n}`,BPN[p.k]))});
 Object.values(G.cust||{}).forEach(c=>{if(c.qbr>=G.day&&c.st!=="lost")add(c.qbr,"job",`Business review: ${c.n}`,"Key account");if(c.watch>=G.day)add(c.watch,"job",`Watch ends: ${c.n}`,"No more late deliveries before this")});
 if(G.brd){const qe=(()=>{let d=G.day;while(!(bWk(d)%13===0&&bDow(d)===4))d++;return d})();add(qe,"off","Quarter review with "+BINV.n,"Board targets judged")}
 (G.stf||[]).filter(s=>s.quit).forEach(s=>add(s.quit,"off",`${s.n} leaves`,BSTF[s.r][0]));L.sort((a,b)=>a.d-b.d||(a.c<b.c?-1:1))}catch(e){console.error(e)}return L};
function bWPlanHTML(day){if(!G||day<=G.day||bDow(day)>4)return"";const p=WCS.p||"";
 let inner="";if(p==="121")inner=G.drv.filter(d=>!d.agency).map(d=>`<button type="button" class="gmini" data-wp="121|${d.id}">${esc(d.n)}</button>`).join("");
 else if(p==="visit")inner=Object.values(G.cust||{}).filter(c=>(c.h||[]).length||c.st==="lost").map(c=>`<button type="button" class="gmini" data-wp="visit|${esc(c.n)}">${esc(c.n)}</button>`).join("")||`<small>No customers yet.</small>`;
 else if(p==="tbt")inner=Object.entries(BTBTF).map(([k,t])=>`<button type="button" class="gmini" data-wp="tbt|${k}">${t}</button>`).join("");
 return `<div class="wplan"><small>Plan for this day</small><div class="pxd">${[["121","1-to-1"],["visit","Customer visit"],["tbt","Toolbox talk"]].map(([k,t])=>`<button type="button" class="gmini${p===k?" on":""}" data-wp="${k}" aria-pressed="${p===k}">${t}</button>`).join("")}</div>${inner?`<div class="pxd">${inner}</div>`:""}</div>`}
function bWPlanAct(v,day){const [k,x]=v.split("|");if(x==null){WCS.p=WCS.p===k?"":k;return}
 const a={id:G.nid++,day,k};if(k==="121")a.d=+x;if(k==="visit")a.c=x;if(k==="tbt")a.f=x;G.cact.push(a);WCS.p="";bSave();bToast(`${BCA[k]} planned for ${bfds(day)}.`)}
// Yard: "On today" card
const _bRenFm=bRender;bRender=function(){_bRenFm();if(typeof document==="undefined"||!G||G.stage!=="run")return;try{const el=bEl();if(!el||G.tab!=="today"||G.phase!=="plan")return;if(el.querySelector(".bontd"))return;
 const L=bWItems().filter(x=>x.d===G.day&&x.c!=="job"||x.d===G.day&&/^(Business review|Visit|Watch)/.test(x.t));const anchor=el.querySelector(".baway")||el.querySelector(".bdepot");if(!anchor||!L.length)return;
 anchor.insertAdjacentHTML("afterend",`<div class="gform bontd"><div class="gfh"><b>On today</b><small>From your calendar</small></div>${L.slice(0,6).map(x=>`<div class="wit"><i style="background:${BWC[x.c][1]}"></i><span><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span></div>`).join("")}${L.length>6?`<small class="muted">+${L.length-6} more in the calendar</small>`:""}</div>`)}catch(e){console.error(e)}};
// week screen: quarter review with the investor
const _bWeekFm=bWeekScr;bWeekScr=function(){let h=_bWeekFm();try{const R=G.brdRes;if(R&&R.day===G.day){const cf=BCONF(R.c1);h=`<div class="gform brdq"><div class="brdh">${bAvH(BINV.n,1)}<div><b>Quarter ${R.q} review</b><small>${BINV.n} · ambition ${BAMB[R.amb][0]}</small></div></div>${R.res.map(r=>`<div class="pxr ${r.ok?"kept":"broken"}"><b>${r.ok?"✓":"✗"} ${esc(r.t)}</b><small>${esc(r.s)}</small></div>`).join("")}<div class="brdc"><span>Confidence</span>${bBar2(R.c1/100,cf[1])}<b class="${cf[1]}">${R.c0} → ${R.c1}</b></div></div>`+h}}catch(e){console.error(e)}return h};
try{Object.assign(window.__boss,{bHire,bCand,bBrdNewQ,bBrdQuarterEnd,bReqWeek,bFeudWeek,bKeyAcc,bProfX,bWItems})}catch(e){}
