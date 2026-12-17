// ---------- Transport Boss v5: qualifications, event variety, growth, contracts, rivals, weekly check, story, sound ----------
// ===== driver qualifications =====
function bQMig(d){if(d.age==null)d.age=gri(26,58);if(d.adr&&d.adrExp==null)d.adrExp=bWeek()+gri(12,240);d.rem=d.rem||{};d.nt=d.nt||{};
 if(!d.cpv){if(d.cpch>=35){d.cpcExp=Math.max(d.cpcExp,bWeek())+260;d.cpch=0}d.cpv=1}return d}
const bAdrOk=d=>!!d.adr&&(d.adrExp==null||d.adrExp>=bWeek());
const bLicExp=d=>Math.min(...d.lic.cats.map(c=>c[1]));
function bQItems(d){bQMig(d);const L=[{k:"lic",t:"Lorry licence",exp:bLicExp(d),sub:d.age>=45?`Age ${d.age}: renewal needs a D4 medical`:"Renewed every 5 years"},
 {k:"cpc",t:"Driver CPC",exp:d.cpcExp,sub:`${d.cpch} of 35 hours done for the next card`},{k:"tc",t:"Tachograph card",exp:d.tc,sub:"Lasts 5 years"}];
 if(d.adr)L.push({k:"adr",t:"ADR certificate",exp:d.adrExp,sub:"Refresher allowed in the final year"});return L}
function bQSt(exp){const w=exp-bWeek();return w<0?["bad","Expired"]:w<=12?["warn",w<=1?"Expires this week":`${w} weeks left`]:["ok","Valid to "+bfd(exp*7)]}
function bQDue(){let n=0,bad=0;G.drv.filter(d=>!d.agency).forEach(d=>bQItems(d).forEach(q=>{const s=bQSt(q.exp)[0];if(s!=="ok")n++;if(s==="bad")bad++}));return[n,bad]}
const BQPAY={lic:[120,"D4 medical, paid by the firm"],cpc:[120,"7-hour Driver CPC course, today"],tc:[32,"Tachograph card renewal fee"],adr:[450,"ADR refresher course and exam"]};
const BQWHY={lic:["lic"],cpc:["lic","drv"],tc:["tacho"],adr:["dg"]};
function bTSqual(){const [n]=bQDue();
 return `<h2>Driver qualifications</h2><p class="muted">The qualification belongs to the driver, but you must not let anyone drive without it. Track the dates, remind them early, and decide what the firm pays for.</p>
 <div class="gnote">${ic("info")}<span><b>Who does what.</b> Licence: DVLA sends the forms 56 days before expiry and the driver applies; from 45 a D4 medical is needed every 5 years, yearly from 65. Driver CPC: 35 hours every 5 years. ADR: 5 years; refresher in the final year, exam at least 2 weeks before expiry. Tacho card: apply at least 15 working days before it runs out.</span></div>
 ${G.drv.filter(d=>!d.agency).map(d=>`<div class="gform qd"><div class="gfh"><b>${esc(d.full||d.n)}</b><small>Age ${d.age} · morale ${Math.round(d.morale)}</small></div>
  ${bQItems(d).map(q=>{const s=bQSt(q.exp),r=d.rem[q.k],bk=(d.crsL||[]).find(x=>x.k===q.k),busy=!!bk;return `<div class="qrow ${s[0]}"><div><b>${q.t}</b><small>${q.sub}</small></div><em class="qst ${s[0]}">${s[1]}</em>
   ${q.exp-bWeek()<=52?`<div class="qact">${busy?`<small class="pos">Booked: off the road ${bfds(bk&&bk.d)}</small>`:r!=null?`<small class="muted">Reminded ${bfds(r)}</small>`:`<button type="button" class="gmini" data-a="qrem" data-v="${d.id}|${q.k}">Remind ${esc(d.n)}</button>`}
   ${busy?"":`<button type="button" class="gmini" data-a="qpay" data-v="${d.id}|${q.k}">${q.k==="lic"&&d.age<45?"Nothing to pay":`Firm pays · £${BQPAY[q.k][0]}`}</button>`}</div>`:""}</div>`}).join("")}</div>`).join("")||`<p class="muted">No drivers yet.</p>`}
 ${n?bWhy(["lic","tacho","dg"]):""}<button type="button" class="btn wide" data-a="tsx">Done</button>`}
function bQRenew(d,k){const w=bWeek();
 if(k==="lic")d.lic.cats.forEach(c=>c[1]=Math.max(c[1],w)+(d.age>=65?52:260));
 if(k==="cpc"){d.cpch=Math.min(35,d.cpch+7);if(d.cpch>=35){d.cpcExp=Math.max(d.cpcExp,w)+260;d.cpch=0}}
 if(k==="tc")d.tc=Math.max(d.tc,w)+260;
 if(k==="adr")d.adrExp=(d.adrExp-w<=52&&d.adrExp>=w?d.adrExp:w)+260;
 delete d.rem[k];d.nt[k]=0}
function bQPay(d,k){if(k==="lic"&&d.age<45){bToast("Under 45: renewal is free and the driver just applies. Remind them.");return}
 const [c,t]=BQPAY[k];bPay(-c,`${t}, ${d.n}`,k==="lic"?"med":"staff");d.morale=Math.min(100,d.morale+3);
 if(k==="cpc"||k==="adr"){d.crsL=d.crsL||[];const day=bWorkAdd(Math.max(G.day,...d.crsL.map(x=>x.d)),1);d.crsL.push({k,d:day});bToast(`${d.n} is on the course ${bfds(day)}: plan round it.`)}else{bQRenew(d,k);bToast(k==="tc"?"New card applied for: valid 5 years.":"D4 done: DVLA renews the entitlement.")}}
function bQualMorning(){G.drv.forEach(d=>{bQMig(d);if(d.crs){d.crsL=[{k:d.crs,d:d.crd||G.day}];d.crs=null}const cx=(d.crsL||[]).find(x=>x.d<=G.day);if(cx){d.crsL=d.crsL.filter(x=>x!==cx);d.off=1;const k=cx.k;bQRenew(d,k);
   G.jobs.forEach(j=>{if(j.a&&j.a.d===d.id&&j.date===G.day)j.a=null});bMsg(d.n,k==="cpc"?`On my Driver CPC course today. That's ${d.cpch?d.cpch+" of 35 hours":"35 hours done: new card on its way"}.`:`On the ADR refresher today. Exam this afternoon.`,null,"info")}
  if(d.agency)return;bQItems(d).forEach(q=>{const w=q.exp-bWeek();
   if(q.k==="lic"&&w<=8&&w>=0&&!d.nt.lic){d.nt.lic=1;bMsg(d.n,`DVLA have sent my licence renewal forms${d.age>=45?" and a D4 medical form. The GP wants £140 for the medical. Is the firm paying?":"."}`,{d:d.id,q:"lic"},d.age>=45?"qask":"info")}
   if(q.k==="cpc"&&w<=16&&w>=0&&!d.nt.cpc&&d.cpch<35){d.nt.cpc=1;bMsg(d.n,`My Driver CPC card runs out ${bfds(q.exp*7)}. I've only done ${d.cpch} of the 35 hours. Will you book me on the courses, and is it in work time?`,{d:d.id,q:"cpc"},"qask")}
   if(q.k==="adr"&&w<=20&&w>=0&&!d.nt.adr){d.nt.adr=1;bMsg(d.n,`My ADR card runs out ${bfds(q.exp*7)}. I need the refresher course and exam before then. Are you sorting it?`,{d:d.id,q:"adr"},"qask")}})})}
function bQualWeek(){G.drv.forEach(d=>{if(d.agency)return;Object.keys(d.rem||{}).forEach(k=>{const p=(k==="lic"||k==="tc"?.45:.2)+d.morale/300;
  if(Math.random()<p){if(k==="cpc"||k==="adr"){if(Math.random()<.5){bMsg(d.n,`I've booked my ${k==="cpc"?"CPC course":"ADR refresher"} on my day off, paid it myself. Not happy about it, mind.`,null,"info");d.morale=Math.max(0,d.morale-6);bQRenew(d,k);if(k==="cpc"&&d.cpch)d.rem.cpc=G.day}}
   else{bQRenew(d,k);bMsg(d.n,k==="tc"?"Applied for my new tacho card. It's sorted.":"Licence renewal's gone off to DVLA and come back. All valid.",null,"info")}}})})}
function bQualAsk(m,i){const d=bDrv(m.data.d),k=m.data.q;if(!d){m.out=["mid","Noted","They've left."];return}
 if(i===0){if(k==="lic"){bQPay(d,"lic");m.out=["ok","Sorted",`Firm paid the D4. From 45 a lorry licence needs a D4 every 5 years, then every year from 65. Paying it keeps a good driver on the road.`,["lic"]]}
  else{bQPay(d,k);m.out=["ok","Booked",k==="cpc"?`Booked and paid, in work time. Most firms pay for Driver CPC, often with a clawback if the driver leaves soon after. Driving without a valid card can mean a fine of up to £1,000 for the driver and for the operator.`:`Booked. ADR refresher training can start a year before expiry; the exam must be passed at least 2 weeks before the card runs out, and the new card runs 5 years from the old expiry date.`,BQWHY[k]]}}
 else{d.morale=Math.max(0,d.morale-10);d.rem[k]=G.day;m.out=["mid","Their responsibility",k==="lic"?`True: renewal is the driver's job. But if it lapses they can't drive for you, and the D4 costs them money. Expect some grumbling. Track the date.`:`Legally it's their qualification, but you can't let them drive without it. Expect a dip in morale, and they may not get round to it in time. Track the date.`,BQWHY[k]]}}

// ===== event variety =====
const BX={
 closure:{w:.018,where:"drive",txt:n=>`The motorway's shut ${n}: police say 2 hours at least. I'll run out of driving time before I reach the drop.`,o:["Wait, then stop at the first safe place when hours run out; tell the customer",
  "Drive on past my limit: the emergency rule covers it","Take a lorry-legal diversion the sat nav suggests, even with the extra miles"],good:[0,2],
  ok:[["ok","Correct","The Article 12 exception is only to reach a suitable stopping place in an unforeseen situation, and must be written on the printout. It isn't permission to finish the job.",["hours"]],["ok","Good call","A lorry-legal diversion keeps him within his hours. The customer gets told the new time."]],
  bad:["bad","Not what it's for","Article 12 lets a driver go beyond the limits only to reach a suitable stopping place, with the reason recorded. Planned delivery isn't a reason.",["hours"]],cost:[0,0,0],delay:[2,0,.9],fine:[0,300,0]},
 tacho:{w:.01,where:"drive",txt:()=>`The tachograph's showing a fault code and won't record properly. Lorry drives fine.`,o:["Carry on, keep a manual record of all activities on the back of a printout, and get it repaired within 7 days","Carry on; it'll record when it wakes up","Park it up and wait for a technician"],good:[0],
  ok:[["ok","Correct","With a faulty tachograph the driver records every activity by hand on the printout or a temporary sheet. Repair must be within 7 days, or on the return to base if sooner.",["tacho"]]],
  bad:["bad","Incomplete records","Without a manual record the day has gaps. DVSA treats missing records as seriously as hours offences.",["tacho"]],alt:{2:["mid","Legal, but costly","Safe, but he can drive on if he keeps a manual record. Repair within 7 days.",["tacho"]]},cost:[180,0,180],delay:[0,0,3],fine:[0,300,0]},
 refuse:{w:.02,where:"un",txt:()=>`They're refusing the delivery. Two pallets have crushed corners and they say it's our damage.`,o:["Get it noted on the delivery note or CMR, photograph everything, ring the customer and bring it back","Leave it anyway and get a signature","Dump the damaged pallets and deliver the rest"],good:[0],
  ok:[["ok","Correct","A clear note on the paperwork and photos protect you. Your goods in transit cover and the contract terms decide who pays.",["carr","cust"]]],
  bad:["bad","Weak position","With no notes or photos the claim lands on you. Paperwork is your evidence.",["carr"]],cost:[0,450,900],delay:[1,0,.3],fine:[0,0,0]},
 dgleak:{w:.06,where:"drive",adr:1,txt:()=>`One of the drums is leaking. Strong smell in the trailer. I'm on the hard shoulder.`,o:["Engine off, no smoking, warn others, keep upwind, call 999 and follow the instructions in writing","Find where it's coming from and plug it","Drive slowly to the next services"],good:[0],
  ok:[["ok","Correct","Follow the instructions in writing: stop, isolate, warn, call emergency services and keep people away. Don't try to tackle the load.",["dg"]]],
  bad:["bad","Dangerous","Never tackle a dangerous goods leak or move on with it. The instructions in writing say: stop, warn, call 999 and keep upwind.",["dg"]],cost:[600,2200,2200],delay:[3,3,3],fine:[0,1500,1500]},
 phone:{w:.012,where:"drive",txt:(n,d)=>`Dashcam footage from a member of the public: ${d.n} using a handheld phone ${n}. They've sent it to us and the police.`,o:["Investigate, speak to the driver, follow your disciplinary process and tell the insurer","Ignore it, it's only a video","Sack them on the spot"],good:[0],
  ok:[["ok","Fair and firm","Handheld phone use while driving is 6 points and a £200 fine; the traffic commissioner can act on a vocational licence too. Investigate fairly, then act.",["emp","lic"]]],
  bad:["bad","Not good enough","A handheld phone offence is 6 points and £200. Ignoring evidence is a culture problem, and a dismissal without a fair process invites a tribunal claim.",["emp","lic"]],alt:{2:["bad","Unfair process","Serious, but even gross misconduct needs an investigation and a hearing. Skipping that risks an unfair dismissal claim.",["emp"]]},cost:[0,0,0],delay:[0,0,0],fine:[0,0,0],rep:[0,.5,.25]}
};
Object.keys(BX).forEach(k=>BINC[k]=1);
// morning variety: one-off dilemmas that come back after a while
const BMX={
 recall:{p:.04,need:()=>G.veh.length,txt:()=>`Manufacturer recall notice for ${G.mxv.reg}: brake air pipe may chafe. Free fix at the dealer, half a day off the road.`,from:"Dealer",o:["Book it in today","Leave it till the next inspection"],
  out:[["ok","Correct","Recalls are safety defects. Get them done and keep the paperwork in the vehicle file.",["road"]],["bad","Risky","A known safety defect left unfixed is exactly what DVSA and the traffic commissioner look for.",["road"]]]},
 points:{p:.035,need:()=>G.drv.length,txt:()=>`Got 3 points for doing 58 in a 50 at the weekend. In my car. Thought I'd better tell you.`,o:["Thank them, note it, check the licence with DVLA and tell the insurer","Doesn't matter, it was in their car"],
  out:[["ok","Correct","Points count whatever vehicle they're in. Update your licence check and tell the insurer: they can void cover on undisclosed points.",["lic","ins"]],["bad","It does matter","Points on any vehicle go on the same licence. Insurers expect to be told, and 12 points means a ban.",["lic","ins"]]]},
 apnoea:{p:.015,need:()=>G.drv.length,txt:()=>`Doctor's diagnosed sleep apnoea. Says I mustn't drive till it's treated. I can't afford time off.`,o:["Take them off driving; they must tell DVLA. Find yard or office work meanwhile","Keep it quiet till treatment starts"],
  out:[["ok","Correct","A driver with untreated sleep apnoea causing excessive sleepiness must stop driving and tell DVLA. Supporting them keeps a good driver.",["fat","lic"]],["bad","Dangerous and illegal","Untreated sleepiness causes fatal crashes. The driver must stop and notify DVLA; knowingly letting them drive puts your licence at risk.",["fat"]]],eff:(i,d)=>{if(i===0&&d){d.inj=G.day+10;d.morale=Math.min(100,d.morale+6)}}},
 ratecut:{p:.03,need:()=>G.cust&&Object.keys(G.cust).length,txt:()=>`We need 8% off your rates from next week or we'll look elsewhere.`,from:"cust",o:["Show them your costs and offer 3% for a 13-week commitment","Agree to 8%","Say no"],
  out:[["ok","Good negotiating","Know your costs. Trade a smaller cut for volume or a longer commitment.",["cost","comm"]],["mid","Busy for nothing?","An 8% cut can wipe out your margin. Check your real costs before agreeing.",["cost"]],["mid","Fair, but risky","Holding your price is fine if your costs justify it. You may lose some work.",["comm"]]],eff:i=>{if(i===1)G.rc=Math.max(5,(G.rc||25)-5);if(i===2)G.relHit=(G.relHit||0)+1}},
 poach:{p:.025,need:()=>G.riv&&G.drv.some(d=>!d.agency&&d.rate<bMktRate(d)+.75),txt:()=>`${G.mxr.n} have offered me £1.50 an hour more. I'd rather stay, but…`,o:["Match it","Thank them and let them go","Offer 50p and better hours"],
  out:[["ok","Kept","Good drivers are hard to find. Matching is cheaper than recruiting.",["emp"]],["mid","Gone","Recruitment and training cost far more than £1.50 an hour.",["emp"]],["ok","Kept, for now","Pay isn't everything: predictable hours and respect keep drivers.",["emp","fat"]]],eff:(i,d)=>{if(!d)return;if(i===0)d.rate+=1.5;if(i===1)d.quit=bWorkAdd(G.day,5);if(i===2){d.rate+=.5;d.morale=Math.min(100,d.morale+12)}}},
 fuelthief:{p:.02,need:()=>G.veh.length,txt:()=>`Someone's drilled the fuel tank on ${G.mxv.reg} overnight. About 300 litres gone.`,o:["Report it to police, check the yard security and tell the insurer","Just refill it"],
  out:[["ok","Correct","Crime number, insurer told, and look at lighting, locking caps and CCTV. Fuel theft is common at unsecured yards.",["depot","ins"]],["mid","Costly","Without a report there's no claim, and nothing changes at the yard.",["depot"]]],eff:i=>{bPay(i===0?-150:-420,`Fuel theft${i===0?": insurance excess":""}`,"fuel")}}
};
function bMorningMix(){G.mxd=G.mxd||{};if(Math.random()>.32)return;const ks=Object.keys(BMX).filter(k=>BMX[k].need()&&!(G.mxd[k]>G.day-25));if(!ks.length)return;
 const k=gpick(ks);G.mxd[k]=G.day;G.mxv=gpick(G.veh)||{reg:"the lorry"};G.mxr=G.riv?gpick(G.riv.filter(r=>r.alive)):{n:"A rival"};const B=BMX[k],d=gpick(G.drv.filter(x=>!x.agency&&(k!=="poach"||x.rate<bMktRate(x)+.75)));
 const from=B.from==="cust"?gpick(Object.keys(G.cust)):B.from||(d?d.n:"Driver");bMsg(from,B.txt(),{d:d&&d.id,v:G.mxv.id},"mx:"+k)}

// ===== rivals =====
const BRIV=[["Kennet Haulage",.97],["Severn Freight",1],["Vale Logistics",1.03],["Downland Transport",.99]];
function bRivInit(){if(!G.riv)G.riv=BRIV.slice(0,3).map(r=>({n:r[0],ag:r[1],size:gri(4,9),alive:1,won:0}))}
function bRivF(){bRivInit();const live=G.riv.filter(r=>r.alive);if(!live.length)return 1.15;const ag=live.reduce((a,r)=>a+r.ag,0)/live.length;return Math.max(.75,Math.min(1.2,1+(ag-1)*4-(live.length-3)*.03+(G.pwar>G.day?-.12:0)))}
function bRivWeek(){bRivInit();const live=G.riv.filter(r=>r.alive);if(!live.length||Math.random()>.2)return;const r=gpick(live),e=Math.random();
 if(e<.35){G.pwar=G.day+14;r.ag=Math.max(.92,r.ag-.02);bMsg("Trade news",`${r.n} are cutting rates to win work. Expect a tougher two weeks on quotes. Don't chase them below your costs.`,{why:["cost","comm"]},"info")}
 else if(e<.6){r.size+=2;bMsg("Trade news",`${r.n} have taken on two more lorries and are recruiting drivers.`,null,"info")}
 else if(e<.8&&r.size>3){r.alive=0;bMsg("Trade news",`${r.n} lost their operator licence at a public inquiry: repeated drivers' hours offences and missed safety inspections. Their customers are ringing round.`,{why:["olic","enf"]},"info");for(let i=0;i<3;i++){const j=bMakeJob(bWorkAdd(G.day,gri(1,3)));j.offer=bRound5(j.mkt*1.02);G.jobs.push(j)}
  if(live.length<=2){const n=BRIV.find(x=>!G.riv.some(y=>y.n===x[0]));if(n)G.riv.push({n:n[0],ag:n[1],size:2,alive:1,won:0})}}
 else{r.ag=Math.min(1.08,r.ag+.02);bMsg("Trade news",`${r.n} have put their prices up after the latest diesel rise.`,null,"info")}}
function bRivPick(){bRivInit();const live=G.riv.filter(r=>r.alive);if(!live.length)return null;const w=live.map(r=>r.size/r.ag);let x=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<live.length;i++){x-=w[i];if(x<=0)return live[i]}return live[0]}

// ===== contracts (tenders) =====
function bTenderNew(){if(G.tender||!G.lic||!G.lic.granted||G.veh.length<1||G.day<5)return;if((G.tnext||0)>G.day)return;if((G.con||[]).filter(c=>!c.ended&&c.until>=G.day).reduce((a,c)=>a+c.days.length,0)>=G.veh.length*3)return;if(Math.random()>.35)return;
 let j;for(let n=0;n<20;n++){j=bMakeJob(G.day+1);if(!j.adr&&!j.two&&!j.sp&&j.hrs+j.loadT+j.unT<8.5&&j.kg<=Math.max(...G.veh.map(v=>BV[v.t].pay)))break}
 const days=gpick([[0,2,4],[1,3],[0,1,2,3,4],[0,3],[1,2,4]]);bRivInit();
 G.tender={c:j.c,j0:Object.assign({},j,{state:"open",a:null,offer:null,q:null}),days,wks:13,due:bWorkAdd(G.day,3),cost:Math.round(bCostOf(j).tot),mkt:j.mkt,bids:G.riv.filter(r=>r.alive).map(r=>({n:r.n,p:bRound5(j.mkt*r.ag*(.8+Math.random()*.13)*(G.pwar>G.day?.95:1))})),bid:null};
 bMsg(j.c,`We're tendering a contract: ${j.load}, ${BPL[j.from][0].split(",")[0]} to ${BPL[j.to][0].split(",")[0]}, every ${days.map(x=>["Mon","Tue","Wed","Thu","Fri"][x]).join(", ")} for 13 weeks. Bids by ${bfds(G.tender.due)}.`,{why:["comm","cost"]},"info")}
function bTenderDecide(){const T=G.tender;if(!T||G.day<T.due)return;G.tender=null;G.tnext=G.day+gri(8,15);if(!T.bid){return}
 const adj=1-(G.rep-3)*.02-(bBand()[0]==="green"?.02:bBand()[0]==="red"?-.05:0)-((G.con||[]).some(c=>c.c===T.c)?.02:0),me=T.bid*adj,best=T.bids.reduce((a,b)=>b.p<a.p?b:a,{p:1e9});
 if(me<best.p){G.con=G.con||[];G.con.push({id:G.nid++,c:T.c,j0:T.j0,days:T.days,price:T.bid,until:G.day+T.wks*7,fails:0,done:0});G.tot.con=(G.tot.con||0)+1;
  bMsg(T.c,`You've won the contract at ${gmoney(T.bid)} a load. First load ${bfds(bWorkAdd(G.day,1))}. Three failed loads and we'll end it.`,null,"info")}
 else{const r=G.riv.find(x=>x.n===best.n);if(r)r.won++;bMsg(T.c,`Thanks for bidding. ${best.n} won it at ${gmoney(best.p)} a load. You bid ${gmoney(T.bid)}.`,{why:["comm"]},"info")}}
function bConMorning(){(G.con||[]).forEach(c=>{if(G.day>c.until||c.ended)return;if(c.days.includes(bDow(G.day))&&!G.jobs.some(j=>j.con===c.id&&j.date===G.day)){
  const j=Object.assign({},c.j0,{id:G.nid++,date:G.day,state:"open",pay:c.price,a:null,con:c.id,notified:0});G.jobs.push(j)}});
 G.con=(G.con||[]).filter(c=>c.until>=G.day-7&&!c.ended)}
function bConEnd(R){(R.jobs||[]).forEach(r=>{const j=r.con;if(!j)return;const c=(G.con||[]).find(x=>x.id===j);if(!c)return;if(r.ok)c.done++;else{c.fails++;if(c.fails>=3){c.ended=1;G.rep=Math.max(0,G.rep-.5);bMsg(c.c,"That's the third failed load. We're ending the contract.",{why:["cust"]},"info")}}})}
function bTenderSheet(){const T=G.tender;if(!T)return "";const per=T.days.length*13,mn=T.cost;
 return `<div class="gform tnd"><div class="gfh"><b>${ic("doc")}Tender: ${esc(T.c)}</b><small>${esc(T.j0.load)} · ${esc(BPL[T.j0.from][0].split(",")[0])} → ${esc(BPL[T.j0.to][0].split(",")[0])} · ${T.days.map(x=>["Mon","Tue","Wed","Thu","Fri"][x]).join(", ")} · ${per} loads over 13 weeks</small></div>
 <div class="gsum"><div><small>Your full cost</small><b>${gmoney(mn)}</b></div><div><small>Typical rate</small><b>${gmoney(T.mkt)}</b></div><div><small>Bids close</small><b>${bfds(T.due)}</b></div></div>
 <p class="small muted">${T.bids.length} other firm${T.bids.length===1?"":"s"} bidding. Your repute and OCRS band count in your favour. A contract fills your lorries on fixed days, so you can price a little sharper than one-off work, but never below cost.</p>
 ${T.bid?`<p class="small pos">${ic("check")}Bid in: ${gmoney(T.bid)} a load (${Math.round((T.bid/mn-1)*100)}% over cost). Result ${bfds(T.due)}.</p>`:`<div class="tpick">${[1.05,1.12,1.2,1.3].map(m=>`<button type="button" data-a="tbid" data-v="${bRound5(mn*m)}">${gmoney(bRound5(mn*m))}<small>cost +${Math.round((m-1)*100)}%</small></button>`).join("")}</div>`}</div>`}
function bConList(){const C=(G.con||[]).filter(c=>!c.ended&&c.until>=G.day);if(!C.length)return "";
 return `<h3 class="gh">Contracts</h3>${C.map(c=>`<div class="gform"><div class="gfh"><b>${esc(c.c)}</b><small>${gmoney(c.price)} a load · ${c.days.map(x=>["Mon","Tue","Wed","Thu","Fri"][x]).join(", ")} · ends ${bfds(c.until)}</small></div><p class="small">${c.done} delivered · ${c.fails} failed${c.fails?" (3 ends it)":""}</p></div>`).join("")}`}

// ===== growth path and firm value =====
const BGOAL=[["Licensed and first load delivered",()=>G.tot&&G.tot.jobs>=1],["Three lorries on the road",()=>G.veh.length>=3],["Win your first contract",()=>(G.tot.con||0)>=1],
 ["Five lorries (apply for a variation first)",()=>G.veh.length>=5],["First job abroad on a standard international licence",()=>(G.tot.intl||0)>=1],["£100,000 sales in one quarter",()=>(G.pl.cur.sales||0)>=100000||(G.qh||[]).some(q=>q.sales>=100000)],
 ["Eight lorries",()=>G.veh.length>=8],["A full year in the green OCRS band",()=>(G.tot.greenq||0)>=4],["Firm valued at £500,000",()=>bFirmVal().tot>=500000]];
function bGoalAt(){G.gdone=G.gdone||{};BGOAL.forEach((g,i)=>{if(!G.gdone[i]&&g[1]()){G.gdone[i]=G.day;if(G.phase)setTimeout(()=>{bToast("Goal reached: "+g[0]);bSfx("ach")},600)}});return BGOAL.findIndex((g,i)=>!G.gdone[i])}
function bFirmVal(){const rec=G.rec.filter(r=>!r.done).reduce((a,r)=>a+r.amt,0),vat=G.vatR&&!G.vatR.paid?Math.max(0,G.vatR.b1-G.vatR.b4):0,cash=G.cash;
 const fleet=G.veh.filter(v=>v.how==="buy").reduce((a,v)=>a+BV[v.t].buy[0]*.8*Math.max(.3,1-(G.day-(v.bday||0))/1300),0);
 const wk=(G.wkh||[]).slice(-6),wp=wk.length?wk.reduce((a,w)=>a+(w.prof||0),0)/wk.length:0,gw=Math.max(0,wp*52*2)*(.6+G.rep/12.5)*(bBand()[0]==="red"?.6:1);
 const con=(G.con||[]).filter(c=>!c.ended&&c.until>=G.day).reduce((a,c)=>a+Math.max(0,c.price-bCostOf(c.j0).tot)*c.days.length*((c.until-G.day)/7),0);
 const L={cash,rec,fleet:Math.round(fleet),vat:-vat,good:Math.round(gw),con:Math.round(con)};L.tot=Math.round(Object.values(L).reduce((a,b)=>a+b,0));return L}
function bGrowCard(){const i=bGoalAt(),V=bFirmVal();
 return `<div class="gform fval"><div class="gfh"><b>${ic("trend")}Your firm is worth about ${gmoney(V.tot)}</b><small>What a buyer might pay today</small></div>
 <div class="vrow">${[["Bank",V.cash],["Owed to you",V.rec],["Lorries you own",V.fleet],["VAT owed",V.vat],["Contracts",V.con],["Goodwill",V.good]].map(x=>`<div><small>${x[0]}</small><b class="${x[1]<0?"neg":""}">${gmoney(x[1])}</b></div>`).join("")}</div>
 <p class="small muted">Goodwill is two years of your recent weekly profit, scaled by your repute and risk score. Profit, contracts and a clean record build value; fines and a red OCRS band destroy it.</p>
 <h3 class="gh">The road to ten lorries</h3><ol class="goals">${BGOAL.map((g,k)=>`<li class="${G.gdone&&G.gdone[k]?"done":k===i?"now":""}">${ic(G.gdone&&G.gdone[k]?"check":k===i?"arrow":"target")}<span>${esc(g[0])}${G.gdone&&G.gdone[k]?`<small>${bfds(G.gdone[k])}</small>`:""}</span></li>`).join("")}</ol></div>`}
function bRivCard(){bRivInit();return `<h3 class="gh">Rivals</h3><div class="rivs">${G.riv.map(r=>`<div class="riv ${r.alive?"":"gone"}"><b>${esc(r.n)}</b><small>${r.alive?`${r.size} lorries · ${r.ag<.985?"cheap":r.ag>1.02?"pricey":"market rate"} · beat you ${r.won||0}×`:"Licence revoked"}</small></div>`).join("")}</div>
 ${G.pwar>G.day?`<p class="small warnc">${ic("alert")}Price war until ${bfds(G.pwar)}: quotes are harder to win.</p>`:""}`}

// ===== weekly exam-style check =====
const BWQT={hours:["hours"],breaks:["breaks"],weekly:["weekly"],wt:["wt"],tacho:["tacho"],road:["road"],lic:["lic","drv"],wts:["wts"],dg:["dg"],ins:["ins"],carr:["carr"],emp:["emp","hr"],fat:["fat"],bridge:["bridge"],cost:["cost","fin"],olic:["olic","mgr"],enf:["enf"],fin:["fin"],intl:["intl"],border:["border"],cust:["cust","comm"],depot:["depot"],hr:["hr"],comm:["comm"]};
function bWTop(keys){G.wtop=G.wtop||{};[].concat(keys||[]).forEach(k=>{if(k)G.wtop[k]=(G.wtop[k]||0)+1})}
function bWQMake(){if(typeof Q==="undefined"||!Q.length)return null;const tops=Object.keys(G.wtop||{});const want=new Set(tops.flatMap(k=>BWQT[k]||[k]));["hours","breaks","road","tacho"].forEach(k=>want.add(k));
 let pool=Q.filter(q=>want.has(q.t)&&!(G.wqs||[]).includes(q.id));if(pool.length<5)pool=Q.filter(q=>want.has(q.t));const qs=shuffle(pool).slice(0,5);
 return{ids:qs.map(q=>q.id),i:0,ans:[],ord:qs.map(q=>shuffle([0,1,2,3].slice(0,q.o.length))),tops}}
function bWQ(){const W=G.wq;if(!W||W.skip)return "";const qs=W.ids.map(id=>Q.find(q=>q.id===id)).filter(Boolean);if(!qs.length)return "";
 if(W.i>=qs.length){const s=W.ans.filter(Boolean).length;return `<div class="gform wq"><div class="gfh"><b>${ic("star")}Weekly check: ${s} of ${qs.length}</b><small>Exam-style questions on what happened this week</small></div><p class="small">${s===5?"Full marks. That's the standard the exam wants.":s>=3?"Solid. Read up on the ones you missed.":"Worth revisiting: these are the rules your firm ran into this week."}</p>${bWhy(qs.filter((q,k)=>!W.ans[k]).map(q=>q.s||q.t))}</div>`}
 const q=qs[W.i],o=W.ord[W.i],a=W.pick;
 return `<div class="gform wq"><div class="gfh"><b>${ic("star")}Weekly check · ${W.i+1} of ${qs.length}</b><small>Exam-style, on this week's topics</small></div><p class="wqq">${esc(q.q)}</p>
 <div class="gopts">${o.map(k=>`<button type="button" class="gopt ${a!=null?(k===0?"right":k===a?"wrong":""):""}" data-a="wqa" data-v="${k}" ${a!=null?"disabled":""}>${esc(q.o[k])}</button>`).join("")}</div>
 ${a!=null?`<div class="gout ${a===0?"ok":"bad"}"><b>${ic(a===0?"check":"x")}${a===0?"Correct":"Not quite"}</b><p>${esc(q.e)}</p></div><button type="button" class="btn wide" data-a="wqn">${W.i+1<qs.length?"Next question":"See your score"}</button>`:`<button type="button" class="gmini" data-a="wqs">Skip this week's check</button>`}</div>`}

// ===== quarter story =====
function bQStory(Q){if(!Q)return "";const H=G.qh||[],mx=Math.max(1,...H.map(h=>Math.abs(h.profit)));
 const cs=Object.entries(G.cjq||{}).sort((a,b)=>b[1]-a[1])[0];
 const lines=[`${Q.stats.jobs} loads delivered${Q.km?`, ${Math.round(Q.km).toLocaleString("en-GB")} km driven`:""}, with ${Q.veh} lorr${Q.veh===1?"y":"ies"} and ${Q.drv} driver${Q.drv===1?"":"s"}.`,
  cs?`Best customer: ${cs[0]}, ${cs[1]} loads.`:"",Q.profit>0?`Profit of ${gmoney(Q.profit)} on sales of ${gmoney(Q.sales)}: a ${Math.round(Q.profit/(Q.sales||1)*100)}% margin.`:`A loss of ${gmoney(-Q.profit)} on sales of ${gmoney(Q.sales)}.`,
  Q.inc?`${Q.inc} incident${Q.inc===1?"":"s"} on the road.`:"No incidents on the road.",Q.stats.prohib?`${Q.stats.prohib} prohibition${Q.stats.prohib===1?"":"s"}: DVSA will be watching.`:"",
  Q.val!=null?`Firm value ${gmoney(Q.val)}${H.length>1?` (${Q.val>=H[H.length-2].val?"up":"down"} from ${gmoney(H[H.length-2].val)})`:""}.`:""].filter(Boolean);
 return `<div class="gform qstory"><div class="gfh"><b>${ic("book")}The story so far</b><small>Quarter ${Q.q}</small></div><ul class="qsl">${lines.map(l=>`<li>${esc(l)}</li>`).join("")}</ul>
 ${H.length?`<div class="qbars">${H.map(h=>`<div><i class="${h.profit<0?"r":""}" style="height:${Math.max(3,Math.abs(h.profit)/mx*100)}%"></i><b>${h.profit<0?"−":""}£${Math.round(Math.abs(h.profit)/1000)}k</b><small>Q${h.q}</small></div>`).join("")}</div><p class="small muted">Profit by quarter</p>`:""}</div>`}

// ===== sound =====
let BAC=null;function bSfx(k){try{if(localStorage.getItem("tt_snd")==="0")return;BAC=BAC||new (window.AudioContext||window.webkitAudioContext)();const t=BAC.currentTime;
 const N={ring:[[880,0,.09],[660,.11,.09],[880,.3,.09],[660,.41,.09]],ok:[[660,0,.08],[990,.09,.14]],bad:[[300,0,.12],[220,.13,.2]],cash:[[1320,0,.05],[1760,.06,.12]],ach:[[523,0,.09],[659,.1,.09],[784,.2,.09],[1047,.3,.22]],tap:[[1200,0,.03]]}[k]||[];
 N.forEach(([f,s,d])=>{const o=BAC.createOscillator(),g=BAC.createGain();o.type=k==="bad"?"triangle":"sine";o.frequency.value=f;g.gain.setValueAtTime(.0001,t+s);g.gain.exponentialRampToValueAtTime(.12,t+s+.01);g.gain.exponentialRampToValueAtTime(.0001,t+s+d);o.connect(g).connect(BAC.destination);o.start(t+s);o.stop(t+s+d+.02)})}catch(e){}}
const bSndOn=()=>{try{return localStorage.getItem("tt_snd")!=="0"}catch(e){return true}};

// ===== hooks into the engine =====
const _bRE=bRollEvents;bRollEvents=function(trip){_bRE(trip);G.evd=G.evd||{};
 trip.ev=trip.ev.filter(e=>{if(e.k==="wait"||e.k==="push"||e.k==="extra"){const lim={wait:.55,push:.45,extra:.75}[e.k];if(G.evd[e.k]===G.day||Math.random()>lim)return false;G.evd[e.k]=G.day}return true});
 const drv=trip.segs.filter(s=>s.ty==="drive"),un=trip.segs.find(s=>s.txt.startsWith("Unloading")),df=bDf().ev,at=s=>s.s+(s.e-s.s)*(.3+Math.random()*.4);if(!drv.length)return;
 const adr=trip.jobs.some(id=>{const j=G.jobs.find(x=>x.id===id);return j&&j.adr});
 const intl=trip.jobs.some(id=>{const j=G.jobs.find(x=>x.id===id);return j&&j.sp==="intl"});
 Object.keys(BX).forEach(k=>{const B=BX[k];if(B.adr&&!adr)return;if(B.intl&&!intl)return;if(G.evd[k]>G.day-6)return;if(Math.random()<B.w*(B.intl?1:df)){const s=B.where==="un"?(un?un.s+.08:null):B.where==="unend"?(un?un.e-.02:null):B.where==="last"?at(drv[drv.length-1]):at(gpick(drv));if(s!=null){trip.ev.push({k,at:s});G.evd[k]=G.day}}});
 trip.ev.sort((a,b)=>a.at-b.at)};
const _bIF=bIncFire;bIncFire=function(tr,e){if(!BX[e.k])return _bIF(tr,e);const B=BX[e.k],d=bDrv(tr.d),s=bSegAt(tr,G.t)||{},near=s.txt?s.txt.replace(/^To /,"heading to "):"on the road";
 const ix=shuffle(B.o.map((o,i)=>i));G.call={tr:tr.id,k:e.k,who:e.k==="phone"?"Office":d.n,txt:B.txt(near,d),opts:ix.map(i=>[B.o[i],i])};return 1};
const _bIA=bIncAns;bIncAns=function(c,i,tr,d,v){if(!BX[c.k])return _bIA(c,i,tr,d,v);const B=BX[c.k],k=c.opts&&c.opts[i]?c.opts[i][1]:i;G.inc=(G.inc||0)+1;
 let out=B.good.includes(k)?B.ok[B.good.indexOf(k)]||B.ok[0]:(B.alt&&B.alt[k])||B.bad;if(B.cost[k])bPay(-B.cost[k],`${B.costTxt||(c.k==="dgleak"?"Dangerous goods spill response":c.k==="refuse"?"Refused delivery: claim and return":"Tachograph repair")}, ${v?v.reg:""}`,c.k==="tacho"?"maint":"fine");
 if(B.fine[k]){bPay(-B.fine[k],B.fineTxt||"Fixed penalty","fine");G.ocrs+=B.intl?0:3}if(B.eff)B.eff(k,tr,d,v);if(B.rep&&B.rep[k])G.rep=Math.max(0,G.rep-B.rep[k]);if(out[0]==="bad")G.rep=Math.max(0,G.rep-.25);
 if(c.k==="phone"&&d){if(k===0){d.infr=(d.infr||0)+1;d.disc=Math.max(d.disc||0,2)}if(k===2)d.quit=bWorkAdd(G.day,1)}
 if(B.delay[k]&&tr)bReplan(tr,G.t,[{k:"work",h:B.delay[k],txt:B.o[k].split(",")[0]}]);if(out[0]!=="ok")G.miss[out[3][0]]=(G.miss[out[3][0]]||0)+1;return out};
const _bAns=bAnswer;bAnswer=function(i){const c=G.call;if(c&&c.opts&&BX[c.k]){/*mapped in bIncAns*/}const r=_bAns(i);try{const o=G.lastOut;if(o){bWTop(o[3]||o.keys);bSfx(o[0]==="ok"?"ok":o[0]==="bad"?"bad":"tap")}}catch(e){}return r};
const _bMO=bMsgOpts;bMsgOpts=function(m){if(m.kind==="qask")return m.data.q==="lic"?["Yes, the firm will pay","No, it's their responsibility"]:["Yes: firm pays, in work time","No: their qualification, their time"];
 if(m.kind&&m.kind.startsWith("mx:"))return BMX[m.kind.slice(3)].o;return _bMO(m)};
const _bMA=bMsgAns;bMsgAns=function(id,i){const m=G.phone.find(x=>x.id===id);if(m&&m.ans==null&&(m.kind==="qask"||(m.kind||"").startsWith("mx:"))){m.ans=i;
  if(m.kind==="qask")bQualAsk(m,i);else{const B=BMX[m.kind.slice(3)],d=m.data&&m.data.d!=null?bDrv(m.data.d):null;m.out=B.out[i]||B.out[B.out.length-1];if(B.eff)B.eff(i,d);
   if(m.kind==="mx:recall"&&i===0){const v=bVeh(m.data.v);if(v)v.hist.unshift({d:G.day,t:"Recall work done"})}if(m.kind==="mx:recall"&&i===1){const v=bVeh(m.data.v);if(v)v.faults.push({txt:"Recall: brake air pipe chafing",sev:2,day:G.day,fixed:0})}}
  if(m.out){bWTop(m.out[3]);bSfx(m.out[0]==="ok"?"ok":m.out[0]==="bad"?"bad":"tap");if(m.out[0]!=="ok"&&m.out[3])G.miss[m.out[3][0]]=(G.miss[m.out[3][0]]||0)+1}bSave();bRender();return}
 _bMA(id,i);try{if(m&&m.out){bWTop(m.out[3]||m.k);bSfx(m.out[0]==="ok"?"ok":m.out[0]==="bad"?"bad":"tap")}}catch(e){}};
const _bWP=bWinP;bWinP=function(j,price,pf){return Math.max(.02,Math.min(.97,_bWP(j,price,pf)*bRivF()*(G.relHit?Math.pow(.97,Math.min(5,G.relHit)):1)))};
const _bQ=bQuote;bQuote=function(j,price,pf){const w=_bQ(j,price,pf);if(!w&&j.state==="lost"){const r=bRivPick();if(r){j.lostTo=r.n;r.won=(r.won||0)+1}}return w};
const _bMor=bMorning;bMorning=function(){_bMor();bQualMorning();bMorningMix();bConMorning();bTenderNew();bTenderDecide();G.wq=null;bSave()};
const _bED=bEndDay;bEndDay=function(){const R=_bED();try{const r=G.res;if(r){bConEnd(r);G.tot.nights=(G.tot.nights||0)+(r.nights||0);G.cjq=G.cjq||{};r.jobs.forEach(x=>{if(x.ok&&x.c)G.cjq[x.c]=(G.cjq[x.c]||0)+1});G.qkm=(G.qkm||0)+(r.km||0);if(r.jobs.length)bSfx("cash")}
}catch(e){}bGoalAt();return R};
const _bWC=bWeekClose;bWeekClose=function(){const ref=G.pl.cur,s0=(ref.sales||0),c0=bPlCost(ref),q0=G.q;_bWC();try{bQualWeek();bRivWeek();
 const P=G.q!==q0?G.pl.last:G.pl.cur,last=(G.wkh||[])[G.wkh.length-1];if(last)last.prof=(P.sales||0)-s0-(bPlCost(P)-c0);if(G.q===q0)G.qres=null;
 if(G.qres&&!G.qres.st){const Q=G.qres;Q.st=1;Q.sales=(G.pl.last||{}).sales||0;Q.km=G.qkm||0;Q.inc=G.inc||0;Q.val=bFirmVal().tot;(G.qh=G.qh||[]).push({q:Q.q,profit:Q.profit,sales:Q.sales,val:Q.val});G.qkm=0;G.inc=0;G.cjq={}}
 G.wq=bWQMake();G.wtop={};bGoalAt()}catch(e){console.error(e)}};
function bPlCost(P){P=P||G.pl.cur||{};return Object.keys(P).filter(k=>k!=="sales").reduce((a,k)=>a+P[k],0)}
const _bFi=bFire;bFire=function(tr,e){_bFi(tr,e);if(G.call)bSfx("ring")};
const _bAct=bActPlus;bActPlus=function(a,v){
 if(a==="qrem"){const[id,k]=v.split("|"),d=bDrv(+id);d.rem[k]=G.day;bToast(`Reminder sent to ${d.n}.`);bSave();bRender();return 1}
 if(a==="qpay"){const[id,k]=v.split("|"),d=bDrv(+id);bQPay(d,k);bSave();bRender();return 1}
 if(a==="tbid"){if(G.tender){G.tender.bid=+v;bToast("Bid submitted.")}bSave();bRender();return 1}
 if(a==="wqa"){G.wq.pick=+v;G.wq.ans[G.wq.i]=+v===0;bSfx(+v===0?"ok":"bad");if(!G.wqs)G.wqs=[];G.wqs.push(G.wq.ids[G.wq.i]);if(G.wqs.length>300)G.wqs.splice(0,100);
  if(G.wq.ans.length===G.wq.ids.length&&G.wq.ans.every(Boolean))G.tot.wq5=(G.tot.wq5||0)+1;bSave();bRender();return 1}
 if(a==="wqn"){G.wq.i++;G.wq.pick=null;bSave();bRender();setTimeout(()=>{const e=document.querySelector(".wq");if(e)e.scrollIntoView({block:"center"})},30);return 1}
 if(a==="wqs"){G.wq.skip=1;bSave();bRender();return 1}
 if(a==="diff"){G.diff=+v;bToast(`Difficulty: ${BDIFF[+v].n}.`);bSave();bRender();return 1}
 if(a==="snd"){try{localStorage.setItem("tt_snd",bSndOn()?"0":"1")}catch(e){}if(bSndOn())bSfx("ach");bRender();return 1}
 return _bAct(a,v)};
BACH.push(["sharp","Sharp TM","Score 5 out of 5 in a weekly check",()=>(G.tot.wq5||0)>=1],["contract","Contracted","Win a contract tender",()=>(G.tot.con||0)>=1]);
try{Object.assign(window.__boss,{bWeek,bQMig,bTenderNew,bFirmVal,bWQMake,bQuarter,bWeekClose,bIncFire,bNeedsAns,bMsg,bRender,bQItems,bTSqual})}catch(e){}
// ===== how to play =====
function bHelpNow(){if(!G||G.over)return["Pick a difficulty and start a firm.","Easy gives you more money and fewer surprises while you learn."];
 if(G.stage==="setup")return["Finish setting up the firm.","Work through each step: operating centre, maintenance plan, insurance, operator licence, lorries and drivers. Tap Next when a step is done."];
 if(G.call)return["Answer the call.","Pick what you'd tell the driver. Each answer is a real rule; wrong ones cost money, repute or your risk score."];
 if(G.phase==="run")return["Watch the day unfold.","Tap a lorry to see its tachograph. Answer calls as they come in. Use 2× or 4× to speed up, or End of day to skip to the finish."];
 if(G.phase==="report")return["Read how the day went.","Check what was delivered and invoiced, then tap Next day. Customers pay in about 30 days, so watch your cash."];
 if(G.phase==="week")return["Close the week.","Wages, leases, rent and insurance have gone out. Try the weekly check, then start Monday."];
 const un=G.phone.filter(m=>m.day===G.day&&bNeedsAns(m)&&m.ans==null).length,enq=G.jobs.filter(j=>j.state==="enq").length,won=G.jobs.filter(j=>j.date===G.day&&(j.state==="open"||j.state==="booked")&&!j.a&&!j.sub).length;
 if(un)return[`Answer ${un} message${un>1?"s":""} on the Phone tab.`,"Drivers report defects, ask for time off and more. You can't start the day until they're answered."];
 if(enq)return[`Price ${enq} enquir${enq>1?"ies":"y"}.`,"Tap Price all on Today to review every price at your rate card, or price jobs one by one. Too high and you lose them; too low and you work for nothing."];
 if(won)return[`Plan ${won} won job${won>1?"s":""}.`,"Tap Plan next to a driver, pick a lorry and add jobs. Red warnings mean the plan breaks a rule."];
 return["Start the day.","Everything's planned. Tap Start the day. Between days, keep up with the Office and Fleet tasks."]}
function bHelp(){document.querySelectorAll(".gsheet").forEach(x=>x.remove());const n=bHelpNow(),el=document.createElement("div");el.className="gsheet";
 el.innerHTML=`<div class="gsb hlp"><div class="gsh"><b>How to play</b><small>Run a haulage firm without losing your operator licence.</small></div>
 <div class="now"><b>What to do now</b>${esc(n[0])}<br><span class="small">${esc(n[1])}</span></div>
 <h3>How you win</h3><ul><li>Keep your <b>licence</b>: repute high, risk score (OCRS) green, no prohibitions.</li><li>Keep enough money in the bank to meet <b>financial standing</b> every quarter.</li><li>Make a <b>profit</b> and grow: goals and firm value are in Grow.</li></ul>
 <h3>Each day</h3><ol><li><b>Phone:</b> answer drivers' messages.</li><li><b>Price:</b> quote for enquiries (Price all lists them together, at your rate card, to adjust and send).</li><li><b>Plan:</b> give each driver a lorry and jobs, within the hours rules.</li><li><b>Start the day:</b> handle calls as they come in.</li><li><b>Results:</b> invoices go out; the money arrives about 30 days later.</li></ol>
 <h3>Keep on top of</h3><ul><li><b>Office:</b> tacho analysis weekly, driver cards every 28 days, vehicle units every 90 days, DVLA licence checks, driver qualifications, VAT returns.</li><li><b>Fleet → Due dates, Walkarounds and Defects:</b> every due date for the next 8 weeks, the daily walkaround register (chase any missed check) and open defects. Trailers and tail lifts have their own inspections.</li><li><b>Licence admin:</b> tell the traffic commissioner about changes within 28 days, and keep up your transport manager time.</li><li><b>Europe:</b> build the GMR before a load reaches Eurotunnel; after a UK delivery you may do 2 EU jobs, only 1 of them inside one country (cabotage).</li><li><b>Money:</b> cash-flow forecast, profit and loss, your rate card.</li><li><b>Rest:</b> 11 hours a night (9 up to 3 times a week) and 45 hours at the weekend. Saturday work makes it a reduced weekly rest you must pay back within 3 weeks.</li></ul>
 <h3>Words you'll see</h3><dl><dt>OCRS</dt><dd>DVSA's risk score. Green is good; red brings more checks and a visit.</dd><dt>Repute</dt><dd>How the traffic commissioner sees you. Hit zero and you're called to an inquiry.</dd><dt>PMI</dt><dd>Safety inspection of a lorry, every few weeks.</dd><dt>VOR</dt><dd>Vehicle off road: can't be used.</dd><dt>Financial standing</dt><dd>Money you must be able to show: £8,000 for the first lorry, £4,500 each after.</dd><dt>Night out</dt><dd>A two-day trunk: daily rest away, in a sleeper cab or a hotel.</dd><dt>Rush hour</dt><dd>07:00 to 09:30 and 16:00 to 18:30: busy roads slow the lorries.</dd><dt>Backload</dt><dd>A paid load on the way home instead of running empty.</dd><dt>Rate card</dt><dd>Your full cost plus the margin you add when quoting.</dd></dl>
 <div class="grow2"><button type="button" class="btn ghost" data-h="guide">Restart the guide</button><a class="btn" href="#learn">Staff training</a></div><button type="button" class="btn line wide" data-x="1">Close</button></div>`;
 el.addEventListener("click",e=>{const b=e.target.closest("button,a");if(e.target===el||(b&&b.dataset.x)){el.remove();return}if(b&&b.dataset.h==="guide"&&G){el.remove();G.coach={on:1,done:{},tabs:{}};bSave();bRender();scrollTo(0,0)}if(b&&b.tagName==="A")el.remove()});
 document.body.appendChild(el);setTimeout(()=>el.classList.add("on"),30)}
// ===== v6: Saturday work, weekly rest and compensation =====
function bSatOffer(){if(bDow(G.day)!==4||Math.random()>.45)return;const ds=G.drv.filter(d=>!d.agency&&!d.quit&&!d.loc).sort((a,b)=>a.wk.dr-b.wk.dr).slice(0,2);if(!ds.length)return;
 const base=G.oc.k,from=gpick(["AVO","BRI","SWI","GLO"].filter(k=>k!==base)),to=gpick(["BHM","RDG","SOU","OXF","COV"]),dr=bRtH(base,from)+bRtH(from,to)+bRtH(to,base);if(dr>5.5)return;
 const c=gpick(["Severn Foods","BuildRight","Wessex Timber","Cotswold Stone"]),km=bKm(base,from)+bKm(from,to)+bKm(to,base),pay=bRound5((km*(BV.artic.fuel*(G.fuel||1)+.12)+(dr+1.5)*18*1.5+205)*1.3),end=Math.round((6+.25+dr+1.25+.75+.25)*4)/4;
 bMsg(c,`Can you do a Saturday run? ${BPL[from][0]} to ${BPL[to][0]}, loading at 06:30, back about ${ghm(end)}. We'll pay ${gmoney(pay)}.`,{sat:{c,from,to,dr,km,pay,end},ids:ds.map(d=>d.id)},"sat")}
function bSatAns(m,i){const S=m.data.sat,id=m.data.ids[i];const d=id!=null&&bDrv(id);if(!d){m.out=["mid","Turned down","Fair enough: a full weekend off keeps everyone on a regular weekly rest."];return}
 d.sat=S;const rest=54-S.end,over=d.wk.dr+S.dr>56;m.out=[over||d.wr==="red"?"bad":"mid",over?"Over the weekly limit":d.wr==="red"?"Two reduced weekly rests":"Booked: a reduced weekly rest",
  over?`${d.n} would pass 56 hours' driving this week. That's an offence, and it'll show in the tachograph analysis.`:d.wr==="red"?`${d.n} had a reduced weekly rest last week too. In any two weeks in a row you need two regular weekly rests, or one regular and one reduced.`:
  `Finishing about ${ghm(S.end)} on Saturday leaves about ${Math.round(rest)} hours before Monday: a reduced weekly rest (24 to 45 hours). The ${Math.ceil(45-rest)} hours short must be paid back, attached to another rest of at least 9 hours, by the end of the third week after this one.`,["weekly"]]}
function bWkRest(){G.drv.forEach(d=>{if(d.agency)return;d.comp=d.comp||[];const S=d.sat;let rest;
  if(S){d.wk.dr+=S.dr;d.wk.wo+=1.75;const fuel=S.km*BV.artic.fuel*(G.fuel||1);bPay(-fuel,`Fuel cards, Saturday run (${S.km} km)`,"fuel");bInvoice({c:S.c,load:"Saturday run"},S.pay,{jobs:[]});G.tot.jobs++;
   const t1=6.25+S.dr*.55;d.hist.push({day:G.day+1,s:[[6,6.25,"work"],[6.25,t1,"drive"],[t1,t1+.75,"work"],[t1+.75,t1+1.5,"brk"],[t1+1.5,S.end-.25,"drive"],[S.end-.25,S.end,"work"]],inf:[],veh:(G.veh[0]||{}).reg||""});
   rest=54-S.end;d.sat=null}
  else{const f=d.hist.filter(h=>h.day===G.day)[0];rest=f?78-f.s[f.s.length-1][1]:80}
  const type=rest>=45?"reg":rest>=24?"red":"short";
  if(type==="short")G.hid.push({s:2,k:"weekly",x:`${d.n}: weekly rest of only ${Math.round(rest)} hours`,d:d.id,day:G.day});
  if(type==="red"){if(d.wr==="red")G.hid.push({s:2,k:"weekly",x:`${d.n}: two reduced weekly rests in a row`,d:d.id,day:G.day});d.comp.push({h:Math.ceil(45-rest),due:bWeek()+3})}
  if(type==="reg"){let spare=rest-45;d.comp.forEach(c=>{const x=Math.min(spare,c.h);c.h-=x;spare-=x});d.comp=d.comp.filter(c=>c.h>.01)}
  d.comp.filter(c=>c.due<bWeek()).forEach(c=>G.hid.push({s:1.5,k:"weekly",x:`${d.n}: ${c.h} hours of weekly rest compensation not taken in time`,d:d.id,day:G.day}));d.comp=d.comp.filter(c=>c.due>=bWeek());
  d.wr=type;d.wrh=Math.round(rest)})}
function bWkRestNote(){const L=G.drv.filter(d=>!d.agency&&(d.wrh||(d.comp||[]).length||d.sat));if(!L.length)return "";
 return `<div class="gform"><div class="gfh"><b>Weekly rest</b><small>45 hours, or a reduced 24 every other week; shortfalls paid back within 3 weeks</small></div><ul class="qsl">${L.map(d=>`<li><b>${esc(d.n)}</b>: ${d.sat?`Saturday run booked, back about ${ghm(d.sat.end)}`:d.wrh?`last weekly rest ${d.wrh} h (${d.wr==="reg"?"regular":d.wr==="red"?"reduced":"too short"})`:""}${(d.comp||[]).length?` · owes ${d.comp.reduce((a,c)=>a+c.h,0)} h compensation by the end of week ${Math.min(...d.comp.map(c=>c.due))}, taken with a weekend off`:""}</li>`).join("")}</ul></div>`}

// ===== v6: incident follow-ups (fewer incidents, bigger consequences) =====
const BFUP={crash:{ok:[3,"Insurer","Claim accepted. The third party's repairs are £3,800 against your policy; you've paid the £500 excess. The lorry's in the bodyshop for two days, and your premium rises at renewal.",0,2,0],
  bad:[3,"Police","The other driver reported a failure to stop and report. Your driver is asked to attend an interview under caution, and the insurer has cut its cover for late notice.",1500,2,.25]},
 bridge:{bad:[4,"Network Rail","Invoice for bridge inspection, train delays and repairs. The traffic commissioner has also written asking how you'll stop it happening again.",9800,5,.25]},
 shift:{bad:[3,"Customer","Claim for damaged goods from the spilled load.",2400,0,0]},
 theft:{ok:[5,"Police","Crime reference updated: no suspects. Use secure lorry parks for breaks where you can.",0,0,0],bad:[5,"Customer","Our insurers are chasing yours for the stolen pallets. They've noted it was reported late.",800,0,0]},
 injury:{ok:[10,"HSE","Thank you for your RIDDOR report. No further action.",0,0,0],bad:[10,"HSE","Improvement notice: your RIDDOR report was late and your safe-access risk assessment for trailers needs updating. Fee for intervention.",1200,0,.25]},
 dgleak:{ok:[4,"Clean-up contractor","Invoice for the spill clean-up, less what your insurer covers.",1200,1,0],bad:[4,"Environment Agency","Clean-up costs and a warning letter about pollution of the verge and drain.",6500,2,.5]},
 refuse:{bad:[4,"Customer","Final claim for the refused pallets, with no paperwork to dispute it.",900,0,0]}};
function bFupAdd(k,out,v){const F=BFUP[k];if(!F)return;const f=out[0]==="ok"?F.ok:F.bad;if(!f)return;(G.fup=G.fup||[]).push({day:G.day+f[0],from:f[1],txt:f[2],cost:f[3],vor:f[4],v:v&&v.id,rep:f[5],k})}
function bFupRun(){G.fup=(G.fup||[]).filter(f=>{if(f.day>G.day)return true;const v=bVeh(f.v);
 if(f.cost)bPay(-f.cost,`${f.from}: ${f.k==="crash"?"accident":f.k==="bridge"?"bridge strike":f.k} follow-up`,"fine");if(f.rep)G.rep=Math.max(0,G.rep-f.rep);if(f.vor&&v){v.rep=G.day+f.vor-1}
 bMsg(f.from,f.txt+(f.cost?` Cost: ${gmoney(f.cost)}.`:"")+(f.vor&&v?` ${v.reg} is off the road for ${f.vor} day${f.vor>1?"s":""}.`:""),{why:BXWHY[f.k]||["ins"]},"info");return false});
 G.veh.forEach(v=>{if(v.rep>=G.day)v.vor=1})}
const BXWHY={crash:["ins","reg"],bridge:["bridge"],shift:["depot","carr"],theft:["ins","carr"],injury:["ins","depot"],dgleak:["dg"],refuse:["carr"]};
Object.keys(BX).forEach(k=>BX[k].w*=.5);

// hooks
const _bIA6=bIncAns;bIncAns=function(c,i,tr,d,v){const out=_bIA6(c,i,tr,d,v);try{if(out)bFupAdd(c.k,out,v)}catch(e){}return out};
const _bMor6=bMorning;bMorning=function(){_bMor6();bFupRun();bSatOffer();G.drv.forEach(d=>{if(d.loc&&d.sick){d.sick=0}});bSave()};
const _bWC6=bWeekClose;bWeekClose=function(){try{bWkRest()}catch(e){console.error(e)}_bWC6()};
const _bMO6=bMsgOpts;bMsgOpts=function(m){if(m.kind==="sat")return m.data.ids.map(id=>{const d=bDrv(id);return d?`Give it to ${d.n} (${gdur(d.wk.dr)} driving so far)`:"—"}).concat(["Turn it down"]);return _bMO6(m)};
const _bMA6=bMsgAns;bMsgAns=function(id,i){const m=G.phone.find(x=>x.id===id);if(m&&m.kind==="sat"&&m.ans==null){m.ans=i;bSatAns(m,i);bWTop(["weekly"]);bSfx(m.out[0]==="bad"?"bad":"tap");bSave();bRender();return}_bMA6(id,i)};
const _bRow6=bDrvRow;bDrvRow=function(d){const h=_bRow6(d),ch=(d.loc?`<em class="chip p">Away: ${esc(BPL[d.loc][0].split(",")[0])}</em> `:"")+((d.comp||[]).length?`<em class="chip a">Owes ${d.comp.reduce((a,c)=>a+c.h,0)} h rest</em> `:"");return ch?h.replace("<small>","<small>"+ch):h};
const _bWk6=bWkPlan;bWkPlan=function(){return _bWk6()+bWkRestNote()};
try{Object.assign(window.__boss,{bRte,bSatOffer,bWkRest,bFupRun,bMakeJob,bDrv,bVeh,bPlanFor,bDayJobs})}catch(e){}
