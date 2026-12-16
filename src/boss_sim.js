// ---------- Transport Boss v2: simulation engine ----------
let G=null;
const BKEY="tt_boss2";
function bSave(){try{localStorage.setItem(BKEY,JSON.stringify(G))}catch(e){}}
function bLoad(){try{const s=localStorage.getItem(BKEY);return s?JSON.parse(s):null}catch(e){return null}}
const bWeek=()=>bWk(G.day);
const bFS=n=>n?8000+(n-1)*4500:0;
function bPay(amt,txt,cat){cat=cat||"";const net=amt;if(G.vat&&BVAT.has(cat)&&amt){const v=amt*.2;G.vat.inp-=v;if(amt<0)G.vat.purch+=-amt;amt+=v}bAcc(cat,net);G.cash+=amt;G.led.unshift({d:G.day,t:txt,a:Math.round(amt),c:cat||""});if(G.led.length>120)G.led.length=120}
// fields added in v3 (compliance and trading); also upgrades older saves
function bMig(g){const D={diff:1,pl:{cur:{},last:null},vat:{out:0,inp:0,sales:0,purch:0},vatR:null,vatPts:0,wkc:{},wkh:[],tot:{jobs:0,clean:0,bl:0,full:0,anal:0,greenq:0,gradeA:0,mivrS:0,piOk:0,intl:0,vat:0,profq:0,lpa:0},ach:{},insLoad:0,myc:null,pv:"day",rv:"list",yd:null,v:3,fuel:1,rc:25,cust:{},pi:null,piLog:[],piCool:0,piFrom:-999,mv:null,mvLog:[],und:[],lapse:[],proh:[],ddr:{ok:0,bad:0},anw:{},anl:{},fs3:[],fsWarn:{n:0},fsGrace:0,bad:0,rbt:0,ddrSys:0};
 for(const k in D)if(g[k]==null)g[k]=JSON.parse(JSON.stringify(D[k]));if(!g.coach)g.coach={on:g.stage==="setup"||g.day<5?1:0,done:{},tabs:{}};(g.drv||[]).forEach(d=>{if(d.fat==null)d.fat=20;if(!d.hol)d.hol=[];if(d.leave==null)d.leave=0;if(d.disc==null)d.disc=0;if(d.infr==null)d.infr=0});(g.veh||[]).forEach(v=>{if(!v.pmis)v.pmis=[{d:v.insp,first:1}]});
 (g.jobs||[]).forEach(j=>{if(!j.state||j.state==="open"&&j.pay==null)j.state="open";if(j.mkt==null)j.mkt=j.pay||0});(g.rec||[]).forEach(r=>{if(r.pay==null){r.pay=r.due;r.id=r.id||Math.random()}});return g}
function bNew(df){df=df==null?1:df;const C=BDIFF[df].cash;
 G={v:2,diff:df,stage:"setup",step:0,co:"Kestrel Haulage Ltd",day:0,cash:C,od:10000,led:[],rec:[],nid:1,
  oc:null,mplan:null,ins:{el:0,motor:0,git:0,pl:0},lic:null,auth:0,veh:[],drv:[],cand:[],ad:0,
  rep:5,ocrs:0,phone:[],jobs:[],trips:[],phase:"plan",t:5.75,spd:1,run:0,call:null,res:null,wres:null,qres:null,
  hid:[],miss:{},did:{},ts:null,fsd:[],q:1,qStart:0,stats:{inc:0,prohib:0,late:0,jobs:0,pmiLate:0},over:0,tab:"today",nextMsg:0,seen:[]};
 bMig(G);
 G.coach={on:1,done:{},tabs:{}};bPay(C,"Opening balance: share capital and start-up loan","bank");G.cash=C;
 bSave();
}
// ---------- people & vehicles ----------
const bDrv=id=>G.drv.find(d=>d.id===id),bVeh=id=>G.veh.find(v=>v.id===id);
function bCan(d,c){const x=(d.lic.cats.find(e=>e[0]===c)||[])[1];return x!=null&&x>=bWeek()}
const bInt=v=>G.mplan?(v.age>=12?Math.min(6,G.mplan):G.mplan):6;
function bHire(c,rate){const d={id:G.nid++,n:c.n,full:c.full,age:c.age,adrExp:c.adrExp,lic:c.lic,adr:c.adr,cpch:c.cpch,cpcExp:c.cpcExp,tc:c.tc,rate,guar:45,morale:70,rush:c.rush,
  card:G.day,chk:c.chk.dvla?G.day:-999,seen:c.chk.dvla?(bCan({lic:c.lic},"CE")?"C+E":bCan({lic:c.lic},"C")?"C":"none"):"Not checked",hist:[],wk:{dr:0,wo:0,days:[]},lw:{dr:0,wo:0},sick:0,off:0,start:G.day,rtw:c.rtw,fat:15,hol:[],leave:0,disc:0,infr:0};
 G.drv.push(d);return d}
function bAddVeh(t,how){const v=bNewVeh(t,how);v.id=G.nid++;const d=G.day;
 v.insp=how==="lease"?d:d-7*gri(2,5);v.pmis=[{d:v.insp,first:1}];v.test=how==="lease"?d+gri(150,300):d+gri(20,120);v.cal=d+(how==="lease"?gri(300,600):gri(30,200));v.vu=d;v.svcKm=v.km+gri(5000,50000);
 if(how==="buy"){bPay(-BV[t].buy[0],`Bought ${BV[t].n} ${v.reg}`,"capex")}
 G.veh.push(v);return v}
// ---------- jobs ----------
function bMakeJob(date){const T=gpick(BJT),from=gpick(T[4]),to=gpick(T[5]),kg=gri(T[2][0],T[2][1]),base=G.oc?G.oc.k:"CHP";
 const km=bKm(base,from)+bKm(from,to)+bKm(to,base),big=kg>BV.r26.pay,rate=big?1.95:kg>BV.r18.pay?1.7:1.55;
 let pay=km*rate+110;if(T[3]==="adr")pay*=1.25;if(T[3]==="intl")pay=pay*1.4+180;if(T[3]==="rush")pay*=1.35;if(T[3]==="wide")pay*=1.3;
 const drive=bHrs(km),ready=6.5+gri(0,8)*.25,due=Math.min(20,ready+.25+bRtH(base,from)+.75+bRtH(from,to)+1.2+gri(1,3)*.5);
 const j={id:G.nid++,date,hrs:bRtH(base,from)+bRtH(from,to)+bRtH(to,base),c:T[0],load:T[1],kg,sp:T[3],from,to,km,pay:Math.round(pay/5)*5,ready,due,loadT:.5+gri(0,2)*.25,unT:.5+gri(0,2)*.25,a:null,notified:0,state:"open"};
 if(T[3]==="small"){const big2=Math.random()<.5;j.adr=big2?1:0;j.note=big2?"300 litres of category 2 and 200 litres of category 3.":"200 litres of category 2 and 300 litres of category 3."}
 if(T[3]==="adr")j.adr=1;if(T[3]==="wide"){j.note="Over 3 m wide: the police need 2 clear working days' notice.";j.date=bWorkAdd(G.day,3)}
 if(T[3]==="intl")j.note="Hire or reward abroad. The Eurotunnel crossing counts as a break for the driver.";
 if(T[3]==="rush")j.note="Customer wants it delivered and the lorry back today.";
 {const h1=bRtH(base,from)+bRtH(from,to),hr=bRtH(to,base);if(!["rush","wide","intl","small"].includes(T[3])&&h1+hr>8.6&&h1<=8.6){j.two=1;if(bDow(j.date)===4)j.date=bWorkAdd(j.date,1);j.ready=Math.max(6.5,Math.min(13,17.5-h1-1+gri(-4,4)*.25));j.slot2=7+gri(0,5)*.5;j.due=j.slot2+.75;j.pay=Math.round((j.pay+70)/5)*5;
  j.note=`Two-day trunk: load, drive up and night out; deliver ${["Mon","Tue","Wed","Thu","Fri"][bDow(j.date+1)]} at ${ghm(j.slot2)}, then return.`}}
j.mkt=bMarket(j);j.state="enq";j.pay=null;if(Math.random()<.4)j.offer=bRound5(j.mkt*(.84+Math.random()*.16));bCust(j.c);
 return j}
function bWorkAdd(day,n){let d=day;while(n>0){d++;if(bDow(d)<5)n--}return d}
function bBoard(){
 G.jobs=G.jobs.filter(j=>j.date>=G.day&&j.state!=="lost"&&(j.a||j.date===G.day||j.state==="booked"||j.date>G.day));
 G.jobs=G.jobs.filter(j=>!(j.date<G.day));
 const n=Math.max(4,Math.min(11,G.veh.length*2+3));for(let i=0;i<n;i++){const j=bMakeJob(G.day);G.jobs.push(j);if(Math.random()<.4){const b=bBackload(j);if(b)G.jobs.push(b)}}
 if(Math.random()<.6){const j=bMakeJob(bWorkAdd(G.day,gri(1,3)));G.jobs.push(j)}
}
// ---------- day plan (tasks -> timed segments) ----------
function bTasks(d,jobs){const base=G.oc.k,T=[{k:"work",h:.25,txt:"Walkaround check"}];let loc=(d&&d.loc)||base,away=0;
 jobs.forEach(j=>{if(away)return;if(j.leg===2){if(loc!==j.to)T.push({k:"drive",h:bRtH(loc,j.to),km:bKm(loc,j.to),cf:bRte(loc,j.to).cf,from:loc,to:j.to,txt:"To "+BPL[j.to][0]});T.push({k:"unload",h:j.unT,txt:"Unloading at "+BPL[j.to][0],j:j.id,end:1});loc=j.to;return}if(loc!==j.from)T.push({k:"drive",h:bRtH(loc,j.from),km:bKm(loc,j.from),from:loc,to:j.from,txt:"To "+BPL[j.from][0]});
  T.push({k:"load",h:j.loadT,txt:"Loading at "+BPL[j.from][0],j:j.id});
  if(j.sp==="intl"){T.push({k:"drive",h:bRtH(j.from,"FOL"),km:bKm(j.from,"FOL"),from:j.from,to:"FOL",txt:"To Eurotunnel, Folkestone",j:j.id});T.push({k:"brk",h:.6,txt:"Eurotunnel crossing (break)"});T.push({k:"drive",h:.4,km:25,from:"FOL",to:"FOL",txt:"Coquelles to Calais",j:j.id});T.push({k:"unload",h:j.unT,txt:"Unloading in Calais",j:j.id,end:1});T.push({k:"brk",h:.6,txt:"Eurotunnel crossing (break)"});loc="FOL"}
  else if(j.two){T.push({k:"drive",h:bRtH(j.from,j.to),km:bKm(j.from,j.to),cf:bRte(j.from,j.to).cf,from:j.from,to:j.to,txt:"To "+BPL[j.to][0]+" for a night out",j:j.id,leg1:1});T.push({k:"work",h:.25,txt:"Park up: night out "+(BV[(bVeh((j.a||{}).v)||{t:"artic"}).t].sleep?"in the sleeper cab":"in a hotel"),j:j.id});loc=j.to;away=1}
  else{T.push({k:"drive",h:bRtH(j.from,j.to),km:bKm(j.from,j.to),cf:bRte(j.from,j.to).cf,from:j.from,to:j.to,txt:"To "+BPL[j.to][0],j:j.id});T.push({k:"unload",h:j.unT,txt:"Unloading at "+BPL[j.to][0],j:j.id,end:1});loc=j.to}});
 if(away)return T;
 if(loc!==base)T.push({k:"drive",h:bRtH(loc,base),km:bKm(loc,base),from:loc,to:base,txt:"Back to the yard"});
 T.push({k:"work",h:.25,txt:"Paperwork, end of shift"});return T}
function bSched(trip,from,cont,tasks){const d=bDrv(trip.d),S=[];let t=from;
 tasks.forEach((k,i)=>{
  if(k.k==="drive"){let rem=k.h;while(rem>1e-4){let lim=4.5-cont;const sf=bTraf(k.cf||0,t);
    if(lim<=.01){S.push({s:t,e:t+.75,ty:"brk",txt:"Break at services"});t+=.75;cont=0;lim=4.5}
    if(rem>lim&&rem-lim<.6&&(k.over||(d.rush&&trip.rushRoll<.45)))lim=rem;
    const c=Math.min(rem*sf,lim),cf=c/sf;S.push({s:t,e:t+c,ty:"drive",txt:k.txt+(sf>1.25?" · rush-hour traffic":""),ti:i,km:k.km*cf/k.h,j:k.j,tf:sf>1.25?1:0});t+=c;rem-=cf;cont+=c;
    if(rem>1e-4){S.push({s:t,e:t+.75,ty:"brk",txt:"Break at services"});t+=.75;cont=0}}}
  else if(k.k==="brk"){S.push({s:t,e:t+k.h,ty:"brk",txt:k.txt,ti:i});t+=k.h;if(k.h>=.74)cont=0}
  else{const ty=k.k==="avail"?"avail":"work";S.push({s:t,e:t+k.h,ty,txt:k.txt,ti:i,j:k.j,end:k.end});t+=k.h}
 });return S}
function bStartT(d,js){const L=(d&&d.loc)||G.oc.k,j=js[0];if(j.leg===2)return Math.max(5,j.slot2-.35-bRtH(L,j.to));return Math.max(6,Math.min(...js.map(x=>x.ready))-(bRtH(L,j.from)+.25))}
function bBuildTrip(d,jobs){const v=bVeh(jobs[0].a.v),start=bStartT(d,jobs);
 const trip={id:G.nid++,d:d.id,v:v.id,sl:d.loc||G.oc.k,jobs:jobs.map(j=>j.id),tasks:bTasks(d,jobs),start,rushRoll:Math.random(),ev:[],fails:[],log:[],stopped:0};
 trip.segs=bSched(trip,start,0,trip.tasks);bRollEvents(trip);return trip}
function bRollEvents(trip){const v=bVeh(trip.v),drv=trip.segs.filter(s=>s.ty==="drive");if(!drv.length)return;
 const at=s=>s.s+(s.e-s.s)*(.3+Math.random()*.4);
 // breakdown risk grows with age, overdue inspection, worn tyres and open faults
 let pb=bDf().ev*(.009+(v.age>=10?.02:0)+(G.day-v.insp>bInt(v)*7?.05:0)+(Math.min(...v.ty)<2?.03:0)+v.faults.filter(f=>!f.fixed).length*.03);
 if(Math.random()<pb){const s=gpick(drv);trip.ev.push({k:"bd",at:at(s)})}
 const band=bBand()[0],pd={green:.018,amber:.05,red:.11}[band]*bDf().ev;if(Math.random()<pd){const s=gpick(drv);trip.ev.push({k:"dvsa",at:at(s)})}
 const ld=trip.segs.find(s=>s.txt.startsWith("Loading"));if(ld&&Math.random()<.15)trip.ev.push({k:"wait",at:ld.s+.05});
 // a break that falls just before a drop: driver may ask to push on
 trip.segs.forEach((s,i)=>{if(s.ty==="brk"&&s.txt.startsWith("Break")){let h=0;for(let k=i+1;k<trip.segs.length&&trip.segs[k].ty==="drive";k++)h+=trip.segs[k].e-trip.segs[k].s;const nx=trip.segs.slice(i+1).find(x=>x.ty!=="drive");if(h<.6&&nx&&nx.txt.startsWith("Unloading")&&Math.random()<.6)trip.ev.push({k:"push",at:s.s-.02})}});
 if(Math.random()<.08){const s=gpick(drv);trip.ev.push({k:"extra",at:at(s)})}
 bIncRoll(trip);
 trip.ev.sort((a,b)=>a.at-b.at);
}
function bReplan(trip,T,ins,opt){ // cut at time T, insert tasks, reschedule rest
 const keep=[],rem={};let cont=0;
 trip.segs.forEach(s=>{if(s.e<=T)keep.push(s);else if(s.s<T){keep.push({...s,e:T,km:s.km?s.km*(T-s.s)/(s.e-s.s):0});if(s.ti!=null)rem[s.ti]=(rem[s.ti]||0)+(s.e-T)}else if(s.ti!=null)rem[s.ti]=(rem[s.ti]||0)+(s.e-s.s)});
 keep.forEach(s=>{if(s.ty==="drive")cont+=s.e-s.s;else if(s.ty==="brk"&&s.e-s.s>=.74)cont=0});
 const next=[];Object.keys(rem).map(Number).sort((a,b)=>a-b).forEach(i=>{const k={...trip.tasks[i],h:rem[i]};if(k.k==="drive"){k.km=trip.tasks[i].km*rem[i]/trip.tasks[i].h}if(opt&&opt.over&&k.k==="drive"&&!opt.used){k.over=1;opt.used=1}next.push(k)});
 let rest=opt&&opt.cut?[]:next;
 if(opt&&opt.extra){const j=opt.extra;rest=rest.filter(k=>k.txt!=="Back to the yard"&&!k.txt.startsWith("Paperwork"));const loc=opt.loc,base=G.oc.k;
  rest=rest.concat([{k:"drive",h:bRtH(loc,j.from),km:bKm(loc,j.from),from:loc,to:j.from,txt:"To "+BPL[j.from][0]},{k:"load",h:j.loadT,txt:"Loading at "+BPL[j.from][0],j:j.id},{k:"drive",h:bRtH(j.from,j.to),km:bKm(j.from,j.to),from:j.from,to:j.to,txt:"To "+BPL[j.to][0],j:j.id},{k:"unload",h:j.unT,txt:"Unloading at "+BPL[j.to][0],j:j.id,end:1},{k:"drive",h:bRtH(j.to,base),km:bKm(j.to,base),from:j.to,to:base,txt:"Back to the yard"},{k:"work",h:.25,txt:"Paperwork, end of shift"}].filter(k=>k.k!=="drive"||k.h>0))}
 const tasks=ins.concat(rest);
 const base=trip.tasks.length;trip.tasks=trip.tasks.concat(tasks);
 const ns=bSched(trip,T,cont,tasks).map(s=>({...s,ti:s.ti!=null?s.ti+base:s.ti}));trip.segs=keep.concat(ns);
}
// ---------- live tick ----------
function bSegAt(trip,t){return trip.segs.find(s=>t>=s.s&&t<s.e)||null}
function bTripEnd(trip){return trip.segs.length?trip.segs[trip.segs.length-1].e:trip.start}
function bTick(dt){if(G.phase!=="run"||G.call)return;const T=G.t+dt;
 for(const tr of G.trips){for(const e of tr.ev){if(!e.fired&&e.at<=T&&e.at>=G.t-1e-6&&e.at<bTripEnd(tr)){e.fired=1;G.t=e.at;bFire(tr,e);return}}}
 G.t=T;if(G.trips.every(tr=>bTripEnd(tr)<=G.t)||G.t>=23.9){bEndDay()}}
function bTripState(tr,t){const s=bSegAt(tr,t),done=tr.segs.filter(x=>x.e<=t),drv=tr.segs.filter(x=>x.ty==="drive");
 let today=0,cont=0;tr.segs.forEach(x=>{const e=Math.min(x.e,t);if(e<=x.s)return;if(x.ty==="drive"){today+=e-x.s;cont+=e-x.s}else if(x.ty==="brk"&&x.e-x.s>=.74&&x.e<=t)cont=0});
 const totD=drv.reduce((a,x)=>a+x.e-x.s,0);return{seg:s,today,cont,totD,prog:totD?today/totD:0,fin:t>=bTripEnd(tr),notStarted:t<tr.start}}
// ---------- events ----------
function bFire(tr,e){G.callsT=(G.callsT||0)+1;if(bIncFire(tr,e)){G.run=0;bSave();return}const d=bDrv(tr.d),v=bVeh(tr.v),s=bSegAt(tr,G.t)||{};
 const near=s.txt?s.txt.replace(/^To /,"heading to "):"on the road";
 if(e.k==="bd"){const f=gpick([["Air pressure warning, losing air on the brakes",3],["Coolant warning light and steam from the engine bay",2],["Offside steer tyre has blown",3],["Gearbox won't select gears",2]]);
  G.call={tr:tr.id,k:"bd",who:d.n,f:f[0],sev:f[1],txt:`${v.reg} has broken down ${near}. ${f[0]}. I'm on the hard shoulder with the hazards on.`,opts:[["Call breakdown recovery for a roadside repair",0],["Tell him to limp it to the next services",1],["Tell him to carry on to the drop, it'll be fine",2]]}}
 else if(e.k==="dvsa"){G.call={tr:tr.id,k:"dvsa",who:d.n,txt:`DVSA have pulled me into a check site ${near}. They want my card and the vehicle docs.`,opts:[["OK, cooperate fully",0]]}}
 else if(e.k==="wait"){G.call={tr:tr.id,k:"wait",who:d.n,txt:`The load isn't ready at the collection. They reckon about an hour and a half. How do I record the wait on the tacho?`,opts:[["Other work: I'm waiting to load, not free to leave",0],["Break: put it on the bed symbol",1],["Availability: we knew about it in advance",2]]}}
 else if(e.k==="push"){G.call={tr:tr.id,k:"push",who:d.n,txt:`I'm about 25 minutes from the drop and I'm due my 45-minute break. Can I push on and take it after I've tipped?`,opts:[["No: take the full 45 now",0],["Yes, push on",1]]}}
 else if(e.k==="extra"){const j=bMakeJob(G.day);j.extra=1;j.pay=bRound5(j.mkt*(1.05+Math.random()*.15));G.call={tr:tr.id,k:"extra",who:"Customer",txt:`Hi, it's ${j.c}. Can your driver collect "${j.load}" (${gkg(j.kg)}) from ${BPL[j.from][0]} to ${BPL[j.to][0]} on the way back? We'll pay ${gmoney(j.pay)}.`,j,opts:[["Yes, add it to his day",0],["No thanks, not today",1]]}}
 G.run=0;bSave();
}
function bAnswer(i){const c=G.call,tr=G.trips.find(x=>x.id===c.tr),d=tr&&bDrv(tr.d),v=tr&&bVeh(tr.v);let out=null;
 if(BINC[c.k])out=bIncAns(c,i,tr,d,v);
 else if(c.k==="bd"){if(i===0){bPay(-450,`Breakdown recovery and roadside repair, ${v.reg}`,"maint");bReplan(tr,G.t,[{k:"work",h:2,txt:"Waiting for recovery and repair"}]);out=["ok","Correct","Safety first. Never drive on with a safety-critical defect. While he waits for the repair he records other work. Repair cost £450.",["road"]]}
  else{v.faults.push({txt:c.f,sev:c.sev,day:G.day,fixed:0});G.miss.road=(G.miss.road||0)+1;
   if(Math.random()<.35){bPay(-6000,`Crash: ${v.reg} driven with a known fault`,"fine");G.rep=Math.max(0,G.rep-1.5);G.ocrs+=10;tr.stopped=1;bReplan(tr,G.t,[{k:"work",h:1.5,txt:"Accident: police and recovery"}],{cut:tr.jobs});out=["bad","Crash","The fault caused a collision. Never drive with a safety-critical defect. £6,000 and the traffic commissioner wants to know why.",["road","ins"]];(G.proh=G.proh||[]).push({d:G.day,v:v.id,x:`${v.reg}: crash with a known defect`})}
   else{G.rep=Math.max(0,G.rep-.5);out=["bad","Got away with it, this time","Driving with a safety-critical defect is dangerous and an offence. The fault is still on the vehicle until it's repaired.",["road"]]}}}
 else if(c.k==="dvsa")out=bDvsa(tr);
 else if(c.k==="wait"){bReplan(tr,G.t,[{k:i===2?"avail":"work",h:1.5,txt:i===1?"Waiting (recorded as break)":"Waiting to load"}]);
  if(i===0)out=["ok","Correct","He's waiting to load and not free to leave, so it's other work. Availability is only for waits known about in advance.",["tacho"]];
  else{G.miss.tacho=(G.miss.tacho||0)+1;G.rep=Math.max(0,G.rep-.25);out=["bad","Not right",i===1?"A break is time the driver can freely use to rest. Waiting at the bay, ready to load, isn't a break.":"Availability needs the wait and its likely length known in advance. This wasn't.",["tacho","wt"]]}}
 else if(c.k==="push"){if(i===1){const k=tr.segs.findIndex(s=>s.ty==="brk"&&Math.abs(s.s-G.t)<.05);bReplan(tr,G.t,[],{over:1});G.miss.breaks=(G.miss.breaks||0)+1;out=["bad","Infringement","He'll go past 4 h 30 of driving without a 45-minute break. It's on the tachograph.",["breaks"]]}else out=["ok","Correct","A late drop beats an infringement. Tell the customer.",["breaks"]]}
 else if(c.k==="extra"){if(i===0){const j=c.j;j.date=G.day;j.a={d:tr.d,v:tr.v};j.state="booked";G.jobs.push(j);tr.jobs.push(j.id);
   const lastJob=tr.jobs.slice(0,-1).map(id=>G.jobs.find(x=>x.id===id)).filter(Boolean).pop();bReplan(tr,G.t,[],{extra:j,loc:lastJob?(lastJob.sp==="intl"?"FOL":lastJob.to):G.oc.k});out=["mid","Added","Check his driving and duty time still fit the limits. Extra work late in the day is how infringements happen.",["hours","dplan"]]}else out=["ok","Fine","Not every job is worth it.",["dplan"]]}
 G.call=null;G.lastOut=out;bSave();return out}
function bDvsa(tr){const d=bDrv(tr.d),v=bVeh(tr.v),jobs=tr.jobs.map(id=>G.jobs.find(j=>j.id===id)).filter(Boolean),f=[];const st=bTripState(tr,G.t);
 const add=(s,k,x)=>f.push({s,k,x});
 v.faults.filter(x=>!x.fixed&&x.sev>=2).forEach(x=>add(x.sev,"road",`${v.reg}: ${x.txt.toLowerCase()}`));
 if(G.day>v.test)add(3,"wts",`${v.reg} has no valid annual test certificate`);
 if(G.day-v.insp>bInt(v)*7)add(2,"road",`${v.reg} is overdue its safety inspection`);
 if(G.day>v.cal)add(2,"tacho",`${v.reg}'s tachograph calibration has expired`);
 v.ty.forEach((mm,i)=>{const age=27-+v.dot[i].slice(2);if(mm<1)add(3,"road",`${v.reg}: tyre ${BV[v.t].pos[i]} below 1 mm`);if(i<2&&age>10)add(3,"road",`${v.reg}: steer tyre ${BV[v.t].pos[i]} over 10 years old`)});
 if(BV[v.t].cat==="CE"&&!bCan(d,"CE"))add(3,"lic",`${d.n} has no valid C+E entitlement for an artic`);
 if(!bCan(d,"C"))add(3,"lic",`${d.n} has no valid lorry entitlement`);
 if(d.cpcExp<bWeek())add(2,"lic",`${d.n} has no valid Driver CPC`);
 if(d.tc<bWeek())add(3,"tacho",`${d.n}'s tachograph card has expired`);
 if(st.cont>4.5)add(2,"breaks",`${d.n}: over 4 h 30 driving today without a 45-minute break`);
 (d.hist||[]).filter(h=>G.day-h.day<=28).forEach(h=>(h.inf||[]).forEach(x=>{if(x.c||x.h)return;x.c=1;add(1.5,x.k==="daily"?"hours":"breaks",`${d.n}, ${bfds(h.day)}: ${BINF[x.k].toLowerCase()}`)}));
 G.hid.filter(h=>!h.c&&(h.d===d.id||h.v===v.id)&&G.day-h.day<=28).forEach(h=>{h.c=1;add(h.s,h.k,h.x)});
 jobs.forEach(j=>{if(j.kg>BV[v.t].pay)add(3,"wts",`${gkg(j.kg)} on a ${BV[v.t].n} with a ${gkg(BV[v.t].pay)} payload`);if(j.adr&&!bAdrOk(d))add(3,"dg",d.adr?`dangerous goods with an expired ADR certificate`:`dangerous goods with no ADR-trained driver`);if(j.sp==="intl"&&G.lic.type!=="si")add(4,"olic","hire or reward abroad without a standard international licence");if(j.sp==="wide"&&!j.notified)add(2,"spec","wide load moved without police notice")});
 const SEV={1:[0,2,.25],1.5:[200,3,.25],2:[300,6,.5],3:[300,10,1],4:[1500,12,2]};let fine=0,pro=0,o=0,r=0;
 f.forEach(x=>{const S=SEV[x.s];fine+=S[0];o+=S[1];r+=S[2];if(x.s>=3)pro=1;G.miss[x.k]=(G.miss[x.k]||0)+1});
 const sys=G.did.anal;if(sys)r*=.5;
 if(fine)bPay(-fine,`DVSA fixed penalties (${f.length})`,"fine");G.ocrs+=o;G.rep=Math.max(0,G.rep-r);
 if(pro){G.stats.prohib++;bReplan(tr,G.t,[{k:"work",h:.75,txt:"DVSA roadside check"},{k:"work",h:1.5,txt:"Prohibition: waiting for the fix or recovery"}],{cut:tr.jobs.filter(id=>{const j=G.jobs.find(x=>x.id===id);return j&&j.state!=="done"})});tr.stopped=1}
 else bReplan(tr,G.t,[{k:"work",h:.75,txt:"DVSA roadside check"}]);
 f.forEach(x=>{if(["hours","breaks","tacho","wt"].includes(x.k))bLapse("hrs",x.x)});
 if(pro){(G.proh=G.proh||[]).push({d:G.day,v:v.id,x:f.filter(x=>x.s>=3).map(x=>x.x).join("; ")});if(f.some(x=>x.s>=3&&(x.k==="road"||x.k==="wts")&&x.x.indexOf(v.reg)===0)){v.pn=1;bMVBook("after a prohibition on "+v.reg)}}
 if(!f.length){G.ocrs=Math.max(0,G.ocrs-3);G.tot.clean++}tr.dvsa=f;return f.length?["bad",pro?"Prohibition":"Fixed penalties",f.map(x=>"• "+x.x).join("\n")+(sys?"\nYour tacho analysis records halved the repute damage.":""),[...new Set(f.map(x=>x.k))]]:["ok","Clean check","DVSA found nothing. Good systems pay off."]}
// ---------- start / end of day ----------
function bStartDay(){const by={};G.jobs.filter(j=>j.date===G.day&&j.a&&!j.sub&&!(G.lic.sus>=G.day)).forEach(j=>{(by[j.a.d]=by[j.a.d]||[]).push(j)});
 G.trips=Object.keys(by).map(id=>{const js=by[id].sort((a,b)=>a.ready-b.ready);return bBuildTrip(bDrv(+id),js)});
 G.t=Math.min(6,...G.trips.map(t=>t.start))-.1;G.phase="run";G.run=1;G.callsT=0;bSave()}
function bEndDay(){const R={day:G.day,jobs:[],fuel:0,inc:0,km:0,dvsa:[]};
 G.trips.forEach(tr=>{const d=bDrv(tr.d),v=bVeh(tr.v),end=bTripEnd(tr);
  tr.jobs.forEach(id=>{const j=G.jobs.find(x=>x.id===id);if(!j)return;
   if(j.two&&j.leg!==2){const arr=tr.segs.some(s=>s.j===id&&s.ty==="drive")&&!tr.stopped&&tr.tasks.some((k,i)=>k.leg1&&k.j===id&&tr.segs.filter(s=>s.ti===i).every(s=>s.e<=bTripEnd(tr)));
    if(arr){tr.away=1;j.leg=2;j.date=G.day+1;j.ready=j.slot2-.35;R.jobs.push({t:j.load,c:j.c,ok:1,transit:1,amt:0,d:d.n,to:BPL[j.to][0]});d.loc=j.to;v.loc=j.to;const hotel=!BV[v.t].sleep;bPay(-(hotel?115:55),`Night out, ${d.n} at ${BPL[j.to][0]}: ${hotel?"hotel (day cab)":"allowance and secure parking"}`,"staff");R.nights=(R.nights||0)+1;return}}
   const un=tr.segs.find(s=>s.j===id&&s.end);const ok=!!un;
   const late=un&&un.e>j.due+.25;let amt=ok?j.pay*(late?.85:1):0;j.state=ok?"done":"failed";
   if(ok){bInvoice(j,amt,R);G.stats.inc+=amt;G.stats.jobs++;G.tot.jobs++;if(j.sp==="intl")G.tot.intl++;if(j.bl&&tr.jobs.includes(j.bl))G.tot.bl++;const c=bCust(j.c);c.rel=Math.max(.5,Math.min(1.1,c.rel+(late?-.08:.02)))}if(late)G.stats.late++;
   R.jobs.push({t:j.load,c:j.c,ok,late,amt:Math.round(amt),d:d.n})});
  if(!tr.away){d.loc=null;v.loc=null}
  const km=tr.segs.reduce((a,s)=>a+(s.km||0),0);R.km+=km;const fuel=km*BV[v.t].fuel*(G.fuel||1);R.fuel+=fuel;
  v.km+=Math.round(km);v.ty=v.ty.map(mm=>Math.max(0,+(mm-km/22000).toFixed(2)));v.brk.svc=Math.max(30,v.brk.svc-km/9000);v.brk.park=Math.max(8,v.brk.park-km/30000);
  if(Math.random()<(v.age>=10?.05:.02))v.faults.push({txt:gpick(["Nearside marker lamp out","Wiper blade split","Air leak, slight, near the trailer coupling","Suspension bush worn"]),sev:1,day:G.day,fixed:0,hidden:1});
  // tacho record for the driver
  const segs=tr.segs.filter(s=>s.s<end).map(s=>[s.s,Math.min(s.e,end),s.ty]);const inf=bInfDay(segs);
  d.hist.push({day:G.day,s:segs,inf,veh:v.reg});bFatigue(d,segs);d.wkd=G.day;if(d.agency){const h=segs.filter(x=>x[2]!=="brk").reduce((a,x)=>a+x[1]-x[0],0);bPay(-Math.max(9,h)*24,`Agency driver ${d.full}: ${gdur(Math.max(9,h))}`,"staff")}d.hist=d.hist.filter(h=>G.day-h.day<=35);
  const dr=segs.filter(s=>s[2]==="drive").reduce((a,s)=>a+s[1]-s[0],0),wo=segs.filter(s=>s[2]==="work").reduce((a,s)=>a+s[1]-s[0],0);d.wk.dr+=dr;d.wk.wo+=wo;d.wk.days.push(dr);
 });
 // daily rest between yesterday and today
 G.drv.forEach(d=>{const h=d.hist.filter(x=>x.day>=G.day-1);if(h.length===2&&h[0].day===G.day-1){const rest=24-h[0].s[h[0].s.length-1][1]+h[1].s[0][0];if(rest<9){h[0].inf.push({k:"rest"})}else if(rest<11){d.rdr=(d.rdr||0)+1;if(d.rdr>3)h[0].inf.push({k:"rest"})}}});
 if(R.fuel)bPay(-R.fuel,`Fuel cards (${Math.round(R.km).toLocaleString("en-GB")} km)`,"fuel");
 (G.sd=G.sd||[]).push(R.jobs.reduce((x,j)=>x+(j.amt||0),0));if(G.sd.length>15)G.sd.shift();
 G.drv.forEach(d=>{if(d.wkd!==G.day)bFatigue(d,null)});const reg=G.drv.filter(d=>!d.agency);if(reg.length>1&&reg.every(d=>d.wkd===G.day))G.tot.full++;if(G.wkc)G.wkc.km=(G.wkc.km||0)+R.km;
 G.jobs.filter(j=>j.date===G.day&&j.sub&&j.state==="booked").forEach(j=>bSubDone(j,R));
 bCollect();
 G.fsd.push(bAvail());G.fs3.push(bAvail());if(G.fs3.length>65)G.fs3.shift();G.res=R;G.phase="report";G.run=0;
 bVatDaily();bAchCheck();
 if(G.cash<-G.od)G.over="bust";if(G.rep<=0){G.rep=.25;bPICall("rep")}bSave()}
function bInfDay(segs){const inf=[];let run=0,part=0,bad=0,dr=0;for(const g of segs){const l=g[1]-g[0];if(g[2]==="drive"){run+=l;dr+=l;if(run>4.51)bad=1}else if(g[2]==="brk"){if(l>=.74||(part&&l>=.49)){run=0;part=0}else if(l>=.24)part=1}}
 if(bad)inf.push({k:"brk"});if(dr>10.01)inf.push({k:"daily"});return inf}
function bNextDay(){const dow=bDow(G.day);if(G.res){const R=G.res;G.yd={day:R.day,n:R.jobs.filter(j=>j.ok&&!j.transit).length,late:R.jobs.filter(j=>j.late).length,fail:R.jobs.filter(j=>!j.ok).length,inv:R.jobs.reduce((a,j)=>a+(j.amt||0),0),fuel:R.fuel,km:R.km,calls:G.callsT||0,cash:G.cash}}G.res=null;
 if(dow===4){bWeekClose();return}
 G.day+=1;bMorning()}
function bWeekClose(){const W={wk:bWeek(),wages:0,lease:0,rent:G.oc.rent,ins:0,list:[]};
 G.drv.forEach(d=>{const hrs=d.wk.dr+d.wk.wo,pay=d.agency?0:Math.max(d.guar,hrs)*d.rate;if(!d.agency){W.wages+=pay;W.list.push([d.n,hrs,pay])}
  const tens=d.wk.days.filter(x=>x>9.01).length;if(tens>2){const h=d.hist[d.hist.length-1];if(h)h.inf.push({k:"daily"})}
  if(d.wk.dr>56.01||d.wk.dr+d.lw.dr>90.01){const h=d.hist[d.hist.length-1];if(h)h.inf.push({k:"daily"})}
  if(hrs>60.01)G.hid.push({s:2,k:"wt",x:`${d.n} worked ${hrs.toFixed(1)} hours in week ${bWeek()}: over the 60-hour maximum`,d:d.id,day:G.day});
  d.lw={dr:d.wk.dr,wo:d.wk.wo};d.wk={dr:0,wo:0,days:[]};d.morale=Math.max(0,Math.min(100,d.morale+(d.rate>=d.want?1:-2)))});
 G.veh.forEach(v=>{if(v.how==="lease")W.lease+=BV[v.t].lease[0];W.ins+=G.ins.motor?BV[v.t].ins*(1+(G.insLoad||0)):0});W.ins+=(G.ins.el?32:0)+(G.ins.git?24:0)+(G.ins.pl?14:0);
 bPay(-W.wages,`Payroll, week ${W.wk} (${G.drv.length} drivers)`,"wage");
 {const ty=G.day>=92?Math.floor((G.day-92)/365)+1:0;if(G.eaY!==ty){G.eaY=ty;G.ea=10500}let ni=W.list.reduce((a,x)=>a+Math.max(0,x[2]-96.15)*.15,0);const off=Math.min(ni,G.ea||0);G.ea=(G.ea||0)-off;W.ni=Math.round(ni-off);W.niOff=Math.round(off);W.pen=Math.round(W.list.reduce((a,x)=>a+Math.max(0,Math.min(x[2],967)-120)*.03,0));
  if(W.ni)bPay(-W.ni,"Employer's National Insurance (15% over £96 a week)","onc");if(W.pen)bPay(-W.pen,"Workplace pension, employer's 3%","onc");
  W.vtax=G.veh.filter(v=>v.how==="buy").reduce((a,v)=>a+(BV[v.t].ved||0),0);if(W.vtax)bPay(-W.vtax,"Vehicle tax and HGV levy, owned lorries (leases include it)","vtax");G.drv.forEach(d=>d.rdr=0)}if(W.lease)bPay(-W.lease,"Vehicle leases","veh");bPay(-W.rent,"Operating centre rent","rent");if(W.ins)bPay(-W.ins,"Insurance premiums","ins");
 // compliance bookkeeping before the week's "done" list is cleared
 if(bLastWeekRecs().length){G.anw[bWeek()-1]=1;if(G.did.anal){G.anl[bWeek()-1]=1;G.tot.anal++}else G.tot.anal=0}bUndCheck();
 const dep=G.veh.filter(v=>v.how==="buy").reduce((a,v)=>a+BV[v.t].buy[0]*.8/260,0);if(dep)bAcc("dep",-dep);G.insLoad=Math.max(0,(G.insLoad||0)-.004);
 (G.wkh=G.wkh||[]).push(Object.assign({w:bWeek(),vd:G.veh.length*5},G.wkc));if(G.wkh.length>8)G.wkh.shift();G.wkc={};bPeopleWeek();
 W.fuel0=G.fuel;G.fuel=Math.max(.85,Math.min(1.3,G.fuel*(1+(Math.random()-.48)*.07)));W.fuel=G.fuel;
 G.ocrs=Math.round(G.ocrs*.9);W.cash=G.cash;G.wres=W;
 if(bBand()[0]==="red")bMVBook("your risk score is red");else if(G.veh.length&&Math.random()<.03)bMVBook("");
 if(bWeek()%13===0){G.qres=bQuarter();bVatClose()}
 if(bPITrig())bPICall();
 G.day+=3;G.did={};G.phase="week";
 if(G.cash<-G.od)G.over="bust";bSave()}
function bBand(){return G.ocrs<10?["green","Green"]:G.ocrs<25?["amber","Amber"]:["red","Red"]}
function bQuarter(){const n=G.fsd.length||1,avg=G.fsd.reduce((a,b)=>a+b,0)/n,need=bFS(G.auth),Q={q:G.q,avg,need,band:bBand()[1],rep:G.rep,stats:{...G.stats},cash:G.cash,veh:G.veh.length,drv:G.drv.length};
 const goals=[["Average available funds (bank plus unused overdraft) at or above financial standing",avg>=need],["OCRS band green",bBand()[0]==="green"],["No prohibitions",!G.stats.prohib],["Repute 4 or more",G.rep>=4],["At least "+(10+G.q*15)+" jobs delivered",G.stats.jobs>=10+G.q*15]];
 Q.goals=goals;Q.score=goals.filter(g=>g[1]).length;const P=G.pl.cur,cost=Object.keys(P).filter(k=>k!=="sales").reduce((a,k)=>a+P[k],0);Q.profit=(P.sales||0)-cost;if(Q.profit>0)G.tot.profq++;if(bBand()[0]==="green")G.tot.greenq++;if(Q.score>=4)G.tot.gradeA++;G.pl.last=G.pl.cur;G.pl.cur={};
 if(avg<need&&!(G.fsGrace>G.day)){G.fsWarn.n++;G.rep=Math.max(0,G.rep-.5);Q.tc=G.fsWarn.n}else if(avg>=need)G.fsWarn.n=0;
 G.q++;G.fsd=[];G.stats={inc:0,prohib:0,late:0,jobs:0,pmiLate:0};return Q}
function bMorning(){G.phase="plan";G.t=5.75;G.trips=[];G.call=null;
 G.jobs.forEach(j=>{if(j.a&&j.date<G.day)j.a=null});G.jobs=G.jobs.filter(j=>j.date>=G.day&&j.state!=="done"&&j.state!=="failed");
 bBoard();G.drv.forEach(d=>{d.sick=0;d.off=0});
 if(G.lic.cur&&G.day>G.lic.cur.until){G.lic.cur=null;bMsg("Office of the Traffic Commissioner","Your curtailment has ended. Your full authority is restored.",null,"info")}
 if(G.lic.sus&&G.day>G.lic.sus){G.lic.sus=0;bMsg("Office of the Traffic Commissioner","Your suspension has ended. You may operate again.",null,"info")}
 G.veh.forEach(v=>{v.vor=v.pn||(G.lic.cur&&G.lic.cur.v===v.id)?1:0;if(G.day-v.insp>bInt(v)*7&&!v.odF){v.odF=1;bLapse("pmi",`${v.reg} safety inspection overdue`)}});
 // morning phone: sickness, walkaround defects, staff and dilemmas
 bPeopleMorning();bVatDaily();
 G.drv.forEach(d=>{if(d.off||d.sick||d.agency)return;if(Math.random()<(d.morale<40?.06:.018)+((d.fat||0)>=70?.03:0)){d.sick=1;bMsg(d.n,`Morning boss. I've been up all night ill, I can't come in today. Sorry.`,null,"sick")}});
 G.veh.forEach(v=>{if(Math.random()<.12){const i=gri(0,GDEF.length-1);const dd=gpick(G.drv)||{n:"Driver"};bMsg(dd.n,`Walkaround check on ${v.reg}: ${GDEF[i][0]}.`,{def:i,v:v.id},"def")}});
 if(G.drv.length&&Math.random()<.18){const d=gpick(G.drv);bMsg(d.n,gpick(["Any chance of more hours this week? I need the overtime.","Can I have Friday off for a family thing? I'll make it up.","My pay looked short last week, can you check it?"]),{staff:1},"staff")}
 if(G.day>=G.nextMsg&&G.seen.length>=GD.length)G.seen=G.seen.slice(-12);if(G.day>=G.nextMsg&&G.seen.length<GD.length){const un=GD.map((x,i)=>i).filter(i=>!G.seen.includes(i));const id=gpick(un);G.seen.push(id);const nm=G.drv.length?gpick(G.drv).n:"A driver",rn=x=>x.replace(/\b(Dave|Sam|Mo|Kev|Lee)\b/g,nm);bMsg(rn(GD[id].w),rn(GD[id].t),{gd:id},"gd");G.nextMsg=G.day+gri(1,2)}
 bSave()}
function bMsg(from,txt,data,kind){G.phone.unshift({id:G.nid++,day:G.day,t:G.phase==="run"?G.t:5.75,from,txt,data,kind,ans:null,read:0});if(G.phone.length>60)G.phone.length=60}
