// ---------- Transport Boss: run a haulage firm for 12 weeks (practise/boss) ----------
// Rules in the game are real UK rules (Dec 2026). Money figures (pay, wages, leases) are game figures.
Object.assign(P,{shield:"M12 3l8 3v6c0 4.6-3.4 8.3-8 9-4.6-.7-8-4.4-8-9V6z",inbox:"M4 5h16v14H4zM4 13h5l1.5 2.5h3L15 13h5",plus:"M12 5v14M5 12h14",gauge:"M5 18a8 8 0 1 1 14 0M12 14l4-5"});
const GV={r18:{n:"18 t rigid",cat:"C",pay:10000,cost:380},r26:{n:"26 t rigid",cat:"C",pay:16500,cost:450},artic:{n:"44 t artic",cat:"CE",pay:29000,cost:560}};
const GGR=[55000,40000,25000],GWAGE=700,GWEEKS=12,GFS=n=>n?8000+(n-1)*4500:0;
const GNAMES=["Jas","Priya","Tom","Ellie","Rich","Gaz","Nadia","Luke","Chris","Amy","Dan","Shaz","Becky","Owen"];
const gpick=a=>a[Math.floor(Math.random()*a.length)];
const gri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const gmoney=n=>(n<0?"−":"")+"£"+Math.abs(Math.round(n)).toLocaleString("en-GB");
// Job templates: kg load, h = driving hours this week, d = longest single day of driving, r = pay per hour
const GJOBS=[
 ()=>{const h=gri(8,16);return{t:"Pallets to Bristol",c:"Severn Foods",kg:gri(6,9)*1000,h,d:9,pay:h*120}},
 ()=>{const h=gri(10,18);return{t:"Steel coils to Sheffield",c:"Forge Metals",kg:gri(24,28)*1000,h,d:9,pay:h*135}},
 ()=>{const h=gri(6,12);return{t:"Aggregate to a building site",c:"Cotswold Stone",kg:gri(150,160)*100,h,d:8,pay:h*125}},
 ()=>{const h=gri(34,40);return{t:"Night trunking, 5 nights",c:"Brightmart",kg:12000,h,d:8,pay:h*112}},
 ()=>{const h=gri(8,12);return{t:"Paint and solvent drums",c:"Colourcoat",kg:3000,h,d:9,pay:h*150,adr:1,note:"2,400 litres of class 3 flammable liquid: well over the small load threshold."}},
 ()=>{const h=gri(8,12);return{t:"Aerosols to a warehouse",c:"Spraytech",kg:4000,h,d:9,pay:h*125,lq:1,note:"Packed as limited quantities (diamond marks on the boxes)."}},
 ()=>{const h=gri(6,10),big=Math.random()<.5;return{t:"Mixed fuels and oils",c:"Hartley Garages",kg:900,h,d:8,pay:h*140,adr:big?1:0,note:big?"300 litres of category 2 and 200 litres of category 3.":"200 litres of category 2 and 300 litres of category 3."}},
 ()=>{const h=gri(18,22);return{t:"Machinery to Rotterdam",c:"Dutch Agri BV",kg:gri(14,18)*1000,h,d:9,pay:h*165,intl:1}},
 ()=>({t:"Rush job to Glasgow, one day",c:"Northline",kg:8000,h:11,d:11,pay:2100,note:"Customer wants it there today: 11 hours of driving."}),
 ()=>({t:"Wide load: portable cabin",c:"SiteSpace",kg:9000,h:8,d:8,pay:1350,wide:1,note:"3.4 m wide. Moves first thing Monday."}),
 ()=>{const h=gri(9,14);return{t:"Bagged cement",c:"BuildRight",kg:gri(14,16)*1000,h,d:9,pay:h*118}},
 ()=>{const h=gri(16,20);return{t:"Chilled food to Lyon",c:"Rhône Fresh",kg:gri(10,14)*1000,h,d:9,pay:h*170,intl:1}}
];
// Inbox dilemmas: [label, verdict g/o/b, effects {c cash, r repute, o OCRS points}, why]
const GD=[
{k:"breaks",w:"Dave, driver",t:"I've done 4 h 20 of driving and the depot's 25 minutes away. Can I take a 15-minute break now and the 30 at the depot?",o:[
 ["Yes, split it 15 then 30","b",{r:-.5,o:4},"The split only completes when the 30 is taken. By then he'd have driven 4 h 45 without a full break, over the 4 h 30 limit."],
 ["No: take the full 45 now, then finish","g",{c:-100},"Right. A 45-minute break before 4 h 30 resets the count. A late drop beats an infringement."],
 ["Push on, it's only 15 minutes over","b",{r:-.5,o:5},"Any driving past 4 h 30 without a 45-minute break is an infringement, and the tachograph records it."]]},
{k:"weekly",w:"Sam, driver",t:"My regular 45-hour weekly rest is due and I'm away from base. I'll sleep in the cab and save you the hotel.",o:[
 ["Great, thanks Sam","b",{r:-.5,o:5},"A regular weekly rest can't be taken in the vehicle. The operator must pay for suitable accommodation."],
 ["Book him a hotel","g",{c:-140},"Correct. Regular weekly rest is never taken in the cab, and the operator pays for the room."]]},
{k:"hours",w:"Agency planner",t:"Lee drove 40 hours last week. I've booked him 56 hours this week, the weekly maximum. OK?",o:[
 ["Fine, 56 is the limit","b",{r:-.5,o:5},"Over any two weeks in a row the limit is 90 hours. 40 + 56 = 96, so this week he can do 50 at most."],
 ["Cap him at 50 hours","g",{},"Right: 90 − 40 = 50 hours this week."],
 ["Give him 45 to be safe","o",{c:-300},"Legal, but you've turned away 5 hours of work. The real cap is 90 − 40 = 50."]]},
{k:"tacho",w:"Mo, driver",t:"I've left my driver card at home, 40 minutes away. Can I use printouts today?",o:[
 ["Yes, printouts are fine","b",{r:-1,o:6},"No. Printouts are only for a lost, stolen or faulty card. Without his card he mustn't drive in scope."],
 ["Go home and get it","g",{c:-150},"Correct. A forgotten card isn't lost: no card, no driving."]]},
{k:"tacho",w:"Mo, driver",t:"My driver card was stolen from the cab overnight. What do I do?",o:[
 ["Report it, apply within 7 days, drive on signed printouts","g",{},"Right. He can drive for up to 15 days with printouts at the start and end of each day."],
 ["Use the spare card in the office drawer","b",{r:-2,o:15},"Using any card but your own is falsifying records: a criminal offence, up to 2 years in prison."],
 ["Stand him down until the new card comes","o",{c:-900},"Legal, but costly. He could drive for up to 15 days on signed printouts."]]},
{k:"drv",w:"Customer",t:"One of your drivers was seen reading his phone while queuing on the M5.",o:[
 ["He was stationary, so it's fine","b",{r:-.5},"Queuing still counts as driving: 6 points and £200, and up to £2,500 in court for a lorry driver."],
 ["Brief every driver: phones only when safely parked","g",{},"Good. A briefing record is also evidence your systems work."]]},
{k:"road",w:"Night shift",t:"05:30. The driver's walkaround found a cracked brake hose. The load must be there by 09:00.",o:[
 ["Send it, fix it tonight","b",{r:-1,o:8},"A dangerous defect must be fixed before the vehicle is driven, however urgent the load."],
 ["Fix it first and warn the customer","g",{c:-300},"Correct. Defect reported in writing, fixed and signed off before use."]]},
{k:"road",w:"Tyre supplier",t:"Cheap part-worn tyre for the artic's front steered axle. It's 11 years old but the tread's great.",o:[
 ["Fit it","b",{r:-.5,o:6},"Tyres over 10 years old are banned on the front steered axles of HGVs, whatever the tread."],
 ["Buy new for the front","g",{c:-350},"Right. Age matters, not just tread: rubber breaks down over time."]]},
{k:"road",w:"Dave, driver",t:"A roadside fitter has just changed my wheel. Anything else before I crack on?",o:[
 ["Re-torque the wheel nuts after 40 to 80 km","g",{},"Correct. Nuts can settle after a refit, so they're re-checked after 40 to 80 km, or 30 minutes standing, and it's recorded."],
 ["No, crack on","b",{r:-.5,o:3},"Wheel nuts can settle and loosen. Re-torque after 40 to 80 km and record it."]]},
{k:"wts",w:"Warehouse",t:"The customer wants 2 more pallets on the 18 t rigid. That takes it to 18.6 tonnes gross.",o:[
 ["Load them, it's close enough","b",{c:150,r:-.5,o:6},"There's no legal tolerance: 18.6 t on an 18 t plated lorry is an overload, and both driver and company can be prosecuted."],
 ["Leave them for tomorrow","g",{},"Right. Know the plated weight and stay under it."]]},
{k:"wts",w:"Sam, driver",t:"The part-load is all up against the headboard at the front. Gross weight is fine.",o:[
 ["Gross is fine, go","b",{r:-.5,o:5},"Each axle has its own limit. A front-heavy part-load can overload the front axle: a separate offence."],
 ["Re-load it to spread the weight","g",{c:-80},"Correct. Within gross weight doesn't mean every axle is legal."]]},
{k:"reg",w:"Dave, driver",t:"Can we get the artic's limiter set to 60? The motorway limit's 60.",o:[
 ["Sure, ring the garage","b",{r:-1,o:8},"Limiters on lorries over 3.5 t must be set at no more than 56 mph (90 km/h). Tampering is a serious offence."],
 ["No: 56 mph is the maximum","g",{},"Correct. The lorry can't reach the 60 limit, by design."]]},
{k:"reg",w:"Sam, driver",t:"I clipped a parked car in a dark street. Nobody's around to swap details with.",o:[
 ["Leave a note and go","b",{r:-1},"If details can't be exchanged at the scene, report it to the police as soon as possible, and within 24 hours."],
 ["Report it to the police within 24 hours, and tell the insurer","g",{},"Correct. And tell the insurer about every accident, even with no claim."]]},
{k:"dg",w:"Mo, driver",t:"Paint drums delivered. I'm driving back empty with the orange plates showing.",o:[
 ["Cover or remove the plates","g",{},"Right. Plates show only when dangerous goods are on board."],
 ["Leave them, it saves time","b",{o:3},"Plates must be covered or removed when empty, or emergency services may treat a crash as a hazardous incident."]]},
{k:"dg",w:"Planner",t:"Aerosols packed as limited quantities. Kev hasn't got an ADR certificate. Can he take it?",o:[
 ["Yes, limited quantities don't need an ADR certificate","g",{c:200},"Correct. Limited quantities don't need an ADR certificate or orange plates."],
 ["No, turn the job down","o",{c:-200},"It was allowed: limited quantities don't need an ADR certificate."]]},
{k:"enf",w:"Director",t:"Let's pay drivers £5 a drop. They'll get round faster.",o:[
 ["Great idea","b",{r:-1},"Pay linked to distance, speed or amount carried is banned if it encourages breaking the rules, like skipping breaks."],
 ["Only if it can't encourage hours breaches","g",{},"Right. Pay schemes mustn't push drivers to break the rules."]]},
{k:"enf",w:"Kev, driver",t:"A mate of mine uses a magnet on the tacho for long days. Want me to?",o:[
 ["Never: that's falsification","g",{},"Correct. Interfering with a tachograph is a criminal offence."],
 ["Just this once","b",{r:-2,o:15},"Up to 2 years in prison, and the transport manager's repute is finished."]]},
{k:"olic",w:"Director",t:"My brother's joining the company as a director next week.",o:[
 ["Tell the traffic commissioner within 28 days","g",{},"Correct. Relevant changes are reported within 28 days."],
 ["Wait for the 5-year continuation","b",{r:-1},"Relevant changes, like a new director, must be reported within 28 days."]]},
{k:"olic",w:"Sales manager",t:"If we're at our authorised number of vehicles, can we hire one in from Monday and tell the traffic commissioner afterwards?",o:[
 ["Yes, tell them after","b",{r:-1,o:5},"Going over the authorised number needs a variation granted before the extra vehicle is used."],
 ["No, a variation first","g",{},"Correct. Within your margin you can add vehicles; over it, you need a variation first."]]},
{k:"mgr",w:"DVLA check",t:"Dave's licence check shows 9 points, from speeding in his own car.",o:[
 ["Car points don't affect his lorry work","b",{r:-.5},"There's only one licence. 3 more points within the 3 years would usually mean a ban from driving anything."],
 ["Talk to him, and check his licence more often","g",{},"Right. Drivers with points get checked more often than every 3 months."]]},
{k:"wt",w:"Payroll",t:"Sam did 45 hours of driving and 18 hours of loading last week.",o:[
 ["Fine, driving's under 56","b",{r:-.5,o:4},"That's 63 hours of working time, over the 60-hour weekly maximum."],
 ["Flag it: 63 hours of work is over 60","g",{},"Correct. Working time counts all work, not just driving."]]},
{k:"wt",w:"Planner",t:"New night trunk: 23:00 to 10:00, 11 hours of work.",o:[
 ["Book it","b",{o:4},"Work that includes time between midnight and 04:00 is limited to 10 hours in that 24 hours, unless an agreement allows more."],
 ["Cut it to 10 hours, or check for a workforce agreement","g",{},"Correct: the night work limit is 10 hours."]]},
{k:"hours",w:"Dave, driver",t:"I've done two 10-hour days this week. Can I do 10 today to finish the job?",o:[
 ["Yes, finish it","b",{o:5,r:-.5},"Only two 10-hour days are allowed in a fixed week. Today he's limited to 9."],
 ["No, 9 hours today","g",{c:-200},"Right. 10 hours twice a fixed week, otherwise 9."]]},
{k:"spec",w:"Planner, Thursday 3pm",t:"A 4.2 m wide cabin moves Monday. Can we notify the police now?",o:[
 ["Yes, Monday's fine","b",{o:4},"Police need 2 clear working days. Thursday isn't clear and the weekend doesn't count, so Monday is too soon."],
 ["Notify now and move it on Tuesday","g",{c:-200},"Correct: Friday and Monday are the 2 clear working days."]]},
{k:"ins",w:"Insurance broker",t:"Want to drop employers' liability cover to save £1,200 a year?",o:[
 ["Yes, cut it","b",{c:100,r:-1},"Employers' liability is compulsory: at least £5 million cover, with fines up to £2,500 for each day without it."],
 ["No, it's compulsory","g",{},"Correct, along with third-party motor insurance."]]},
{k:"ins",w:"Yard supervisor",t:"A loader is off work for 9 days after falling from a trailer.",o:[
 ["Record it in the accident book","b",{r:-.5},"Over 7 days off must be reported to HSE, within 15 days of the accident."],
 ["Report it to HSE within 15 days","g",{},"Correct. Over 3 days is recorded; over 7 days is reported."]]},
{k:"intl",w:"French customer",t:"After your laden run to Lyon, can you do 3 more jobs for us in France this week?",o:[
 ["Yes, all 3","b",{r:-1,o:5},"After a laden trip from the UK, a UK haulier can do up to 2 more jobs in the EU within 7 days, and only one of them can be cabotage."],
 ["Up to 2 jobs, and only one inside France","g",{c:600},"Correct: 2 jobs in 7 days, only one cabotage."]]},
{k:"border",w:"Sam, at Calais",t:"I stopped at services 20 miles out. Do I need to check anything?",o:[
 ["Check seals, roof and underneath, and write it down","g",{},"Correct. Checks after every stop, recorded, are your defence."],
 ["No, it was only a quick stop","b",{c:-2000,r:-.5},"Fines go up to £10,000 per clandestine entrant, and failing to secure the vehicle is an offence even if nobody gets in."]]},
{k:"intl",w:"Claims department",t:"1,500 kg of goods went missing on an international run. The customer claims £40,000.",o:[
 ["Pay the full £40,000","b",{c:-4000},"CMR caps carrier liability at 8.33 SDR per kg: 1,500 × 8.33 = 12,495 SDR."],
 ["Offer up to the CMR limit: 12,495 SDR","g",{c:-1500},"Correct: 8.33 SDR per kilogram."]]},
{k:"cost",w:"New customer",t:"Regular work at £1.20 a mile. Your full cost is £1.45 a mile.",o:[
 ["Take it, it keeps the lorries busy","b",{c:-800},"Every mile loses 25p. Price on full cost plus a margin."],
 ["Decline, or negotiate above full cost","g",{},"Right. Busy and losing money is still losing money."]]},
{k:"lic",w:"Kev, driver",t:"My Driver CPC card expires soon. Is there a grace period?",o:[
 ["Yes, a few weeks","b",{r:-.5},"There's no grace period. 35 hours every 5 years, and driving without a valid card risks a fine of up to £1,000."],
 ["No: finish the 35 hours before it expires","g",{},"Correct. Courses are at least 7 hours each."]]},
{k:"gb",w:"Skip hire client",t:"Your driver's on GB domestic rules today. Can he do 10 h 30 of driving?",o:[
 ["Yes, GB rules are looser","b",{o:4},"Under GB domestic rules, driving is limited to 10 hours a day, and duty to 11."],
 ["No, 10 hours max","g",{},"Correct: 10 hours of driving, 11 on duty."]]},
{k:"weekly",w:"Planner",t:"Sam's weekly rest ended at 08:00 on Tuesday. When must the next one start?",o:[
 ["By midnight on Sunday","b",{o:3},"It's 144 hours (six 24-hour periods) from the end of the last one: 08:00 next Monday."],
 ["By 08:00 next Monday","g",{},"Correct: six 24-hour periods after the last weekly rest ended."]]},
{k:"tacho",w:"Sam, driver",t:"My tacho was on 'other work' during my break. Does it matter?",o:[
 ["Correct it with a signed manual entry","g",{},"Right. Wrong modes are corrected with a signed manual entry."],
 ["Leave it, nobody will notice","b",{o:3},"The record then shows no break. Correct it with a signed manual entry."]]}
];
let G=null;
function gSave(){try{localStorage.setItem("tt_boss",JSON.stringify(G))}catch(e){}}
function gLoad(){try{const s=localStorage.getItem("tt_boss");return s?JSON.parse(s):null}catch(e){return null}}
function gBest(){try{return +localStorage.getItem("tt_boss_best")||0}catch(e){return 0}}
function gNew(){
 G={wk:1,cash:24000,rep:5,ocrs:0,lic:"sn",intl:0,auth:4,var:0,tab:"jobs",nid:10,
  veh:[{id:1,t:"artic",reg:"KX21 BSL",age:4,insp:0,test:9,vu:-4},{id:2,t:"r26",reg:"YD13 TRP",age:13,insp:-4,test:5,vu:-6},{id:3,t:"r18",reg:"WN19 HGX",age:7,insp:-2,test:11,vu:-9}],
  drv:[{id:1,n:"Dave",full:"David Morgan",seen:"C+E",adr:0,cpc:99,cpch:35,pts:9,last:48,card:-2,chk:-10,tc:40,lic:{photo:300,cats:[["C",8,"03/2008"],["CE",8,"09/2009"]],pts:[["SP30","14/06/2025",3],["CU80","02/02/2026",6]]}},{id:2,n:"Sam",full:"Samuel Okafor",seen:"C+E",adr:1,cpc:99,cpch:35,pts:0,last:30,card:-2,chk:-1,tc:6,lic:{photo:200,cats:[["C",400,"05/2012"],["CE",400,"11/2013"]],pts:[]}},{id:3,n:"Kev",full:"Kevin Doyle",seen:"C",adr:0,cpc:3,cpch:21,pts:3,last:20,card:-2,chk:-1,tc:120,lic:{photo:250,cats:[["C",500,"08/2018"]],pts:[["SP30","20/09/2025",3]]}}],
  jobs:[],inbox:[],seen:[],did:{},train:{},miss:{},weeks:[],fsLow:0,pi:0,over:0,res:null,cand:[],hid:[],gaps:[],ts:null};
 gWeek();G.inbox.unshift("intro");
 G.wk=0;G.tacho=G.drv.map(d=>gTachoGen(d,d.last,9));G.wk=1;
 G.defs=shuffle(GDEF.map((x,i)=>i)).slice(0,2).map((i,k)=>({i,v:G.veh[k].id,d:G.drv[k].id,day:gri(0,4),c:null}));gSave();
}
function gWeek(){
 const pool=shuffle(GJOBS.map((f,i)=>i)).slice(0,6);G.jobs=pool.map(i=>{const j=GJOBS[i]();j.id=G.nid++;j.a=null;j.notified=0;return j});
 const un=shuffle(GD.map((d,i)=>i).filter(i=>!G.seen.includes(i)));G.inbox=un.slice(0,2);G.did={};G.train={};
 G.cand=[0,1].map(()=>{const n=gpick(GNAMES),ce=Math.random()<.65,exp=ce&&Math.random()<.3,pts=gpick([0,0,3,6,9]),codes=[];let p=pts;while(p>0){const c=gpick([["SP30",3],["TS10",3],["CU80",6]]);if(c[1]>p)continue;codes.push([c[0],"0"+gri(1,9)+"/0"+gri(1,9)+"/202"+gri(4,6),c[1]]);p-=c[1]}
  return{id:G.nid++,n,full:n+" "+gpick(["Patel","Jones","Walsh","Hughes","Khan","Reid","Bennett","Clarke"]),seen:"Not checked",adr:Math.random()<.3?1:0,pts,cpc:99,cpch:35,last:0,card:G.wk,chk:-20,tc:G.wk+gri(60,200),lic:{photo:G.wk+gri(80,400),cats:[["C",G.wk+gri(100,400),"06/2015"]].concat(ce?[["CE",exp?G.wk-gri(1,4):G.wk+gri(100,400),"02/2017"]]:[]),pts:codes},cl:ce&&!exp?"C+E":"C",ex:exp}});
 gWeek2();
}
const gBand=()=>G.ocrs<10?["green","Green"]:G.ocrs<25?["amber","Amber"]:["red","Red"];
const gSpec=()=>G.veh.length;
const gDrv=id=>G.drv.find(d=>d.id===id),gVeh=id=>G.veh.find(v=>v.id===id);
const gInt=v=>v.age>=12?6:8;
function gHours(d){return G.jobs.filter(j=>j.a&&j.a.d===d.id).reduce((a,j)=>a+j.h,0)+(G.train[d.id]||0)}
// All rule problems with this week's plan
function gIssues(){
 const out=[],usedV=new Set(),usedD=new Set();
 G.jobs.filter(j=>j.a).forEach(j=>{const d=gDrv(j.a.d),v=gVeh(j.a.v);if(!d||!v)return;usedV.add(v.id);usedD.add(d.id);
  const add=(s,k,x)=>out.push({s,k,x,j:j.id,v:v.id,d:d.id});
  if(GV[v.t].cat==="CE"&&gCan(d,"C")&&!gCan(d,"CE"))add(3,"lic",`${d.n} has no valid C+E entitlement. An artic needs C+E.`);
  if(d.cpc<G.wk)add(2,"lic",`${d.n} has no valid Driver CPC (35 hours every 5 years).`);
  if(j.kg>GV[v.t].pay)add(3,"wts",`${j.t}: ${j.kg.toLocaleString("en-GB")} kg on a ${GV[v.t].n} with a ${GV[v.t].pay.toLocaleString("en-GB")} kg payload. Overloaded.`);
  if(j.adr&&!d.adr)add(3,"dg",`${j.t}: dangerous goods above the small load threshold need an ADR-trained driver.`);
  if(j.intl&&G.lic!=="si")add(4,"olic",`${j.t}: hire or reward abroad needs a standard international licence.`);
  if(j.d>10)add(3,"hours",`${j.t}: ${j.d} hours of driving in one day. The most is 10, and only twice a week.`);
  if(j.wide&&!j.notified)add(2,"spec",`${j.t}: over 3 m wide needs 2 clear working days' notice to the police.`);
 });
 G.drv.filter(d=>usedD.has(d.id)).forEach(d=>{const h=gHours(d),add=(s,k,x)=>out.push({s,k,x,d:d.id,v:(G.jobs.find(j=>j.a&&j.a.d===d.id)||{a:{}}).a.v});
  if(h>56)add(3,"hours",`${d.n}: ${h} hours of driving this week. The weekly maximum is 56.`);
  else if(d.last+h>90)add(3,"hours",`${d.n}: ${d.last} hours last week + ${h} this week = ${d.last+h}. The two-week limit is 90.`);
  if(G.jobs.filter(j=>j.a&&j.a.d===d.id&&j.d>9).length>2)add(2,"hours",`${d.n}: more than two 10-hour days in a week.`);
  if(G.wk-d.card>4)add(1,"tacho",`${d.n}'s driver card hasn't been downloaded for over 28 days.`);
  if(G.wk-d.chk>13)add(1,"mgr",`${d.n}'s licence hasn't been checked for over 3 months.`);
 });
 G.veh.filter(v=>usedV.has(v.id)).forEach(v=>{const add=(s,k,x)=>out.push({s,k,x,v:v.id});
  if(G.wk-v.insp>gInt(v))add(2,"road",`${v.reg} (${v.age} years old) is overdue its ${gInt(v)}-week safety inspection.`);
  if(G.wk>v.test)add(3,"wts",`${v.reg} has no valid annual test.`);
  if(G.wk-v.vu>12)add(1,"tacho",`${v.reg}'s vehicle unit hasn't been downloaded for over 90 days.`);
 });
 gIssues2(out,usedV,usedD);
 return out;
}
const GSEV={1:{f:0,o:2,r:.25,l:"Offence rectification notice"},2:{f:300,o:6,r:.5,l:"Fixed penalty £300"},3:{f:300,o:10,r:1,l:"Prohibition + £300"},4:{f:1500,o:12,r:2,l:"Illegal operation: £1,500 and a report to the traffic commissioner"}};
function gEndWeek(){
 const iss=gIssues(),band=gBand()[0],pS={green:.22,amber:.4,red:.6}[band],sys=!!G.did.anal,rep=[],usedV=[...new Set(G.jobs.filter(j=>j.a).map(j=>j.a.v))];
 const stopped=new Set(usedV.filter(()=>Math.random()<pS));
 let inc=0,cost=0,fines=0,dr=0,doc=0;const lostJobs=new Set(),caught=[],missed=[],crash=[];
 iss.forEach(i=>{if(i.v!=null&&stopped.has(i.v)){caught.push(i);const s=GSEV[i.s];fines+=s.f;doc+=s.o;dr-=s.r*(sys?.5:1);if(i.s>=3&&i.j)lostJobs.add(i.j)}
  else{missed.push(i);if(i.s>=3&&(i.k==="hours"||i.k==="wts")&&Math.random()<.12)crash.push(i)}
  G.miss[i.k]=(G.miss[i.k]||0)+1});
 crash.forEach(()=>{fines+=6000;dr-=1.5;doc+=10});
 G.hid=(G.hid||[]).filter(h=>!caught.some(c=>c.x===h.x));
 G.tacho=G.drv.map(d=>gTachoGen(d,gHours(d)-(G.train[d.id]||0),Math.max(0,...G.jobs.filter(j=>j.a&&j.a.d===d.id).map(j=>j.d))));G.defs=gDefGen();
 {const js=G.jobs.filter(j=>j.a);if(js.length&&Math.random()<.3){const j=gpick(js);G.gaps.push({v:j.a.v,d:j.a.d,dt:+gDate(G.wk,gri(0,4)),f:gri(9,14)+.25*gri(0,3),h:gri(1,2)+.25*gri(0,3)})}}
 const jobs=G.jobs.filter(j=>j.a).map(j=>{const ok=!lostJobs.has(j.id);if(ok)inc+=j.pay;cost+=j.h*45;return{t:j.t,pay:ok?j.pay:0,ok}});
 const wages=G.drv.length*GWAGE,stand=G.veh.reduce((a,v)=>a+GV[v.t].cost,0);cost+=wages+stand;
 const before=G.cash;G.cash+=inc-cost-fines;
 if(!iss.length&&jobs.length)dr+=.25;
 G.rep=Math.max(0,Math.min(5,G.rep+dr));G.ocrs=Math.max(0,Math.round(G.ocrs*.85+doc));
 const fs=GFS(gSpec());if(G.cash<fs){G.fsLow++;if(G.fsLow>=2)G.rep=Math.max(0,G.rep-.5)}else G.fsLow=0;
 // next week carry-over
 G.drv.forEach(d=>{d.last=gHours(d)-(G.train[d.id]||0);const c=G.train["cpc"+d.id]||0;if(c){d.cpch+=c;if(d.cpch>=35)d.cpc=G.wk+260}});
 Object.keys(G.train).forEach(id=>{const d=gDrv(+id);if(d&&G.train["adr"+id])d.adr=1});
 if(G.intl&&G.wk+1>=G.intl){G.lic="si";G.intl=0}
 if(G.var&&G.wk+1>=G.var){G.auth++;G.var=0}
 const rec={wk:G.wk,inc,cost,fines,net:G.cash-before,jobs,caught,missed,crash:crash.length,stopped:stopped.size,used:usedV.length,dr,band:gBand(),fs,fsLow:G.fsLow,sys};
 G.weeks.push({wk:G.wk,net:rec.net,iss:iss.length,caught:caught.length});
 let end=null;
 if(G.cash<0)end="bust";else if(G.rep<=0)end="revoked";
 else if(G.rep<=2&&!G.pi){G.pi=1;rec.pi=1}
 G.res=rec;G.over=end?end:(G.wk>=GWEEKS?"done":0);gSave();gRender();
}
function gNext(){if(G.over){G.res=null;gSave();gRender();scrollTo(0,0);return}G.wk++;G.res=null;G.tab="jobs";gWeek();gSave();gRender();scrollTo(0,0)}
function gScore(){return Math.max(0,Math.round(G.cash-24000+G.rep*2000+({green:4000,amber:1500,red:0})[gBand()[0]]))}
// ---------- UI ----------
const gEl=()=>$("#v-practise");
function gHud(){const b=gBand();return `<div class="ghud"><div class="gwk"><b>Week ${G.wk}</b><span>of ${GWEEKS}</span><i style="width:${(G.wk-1)/GWEEKS*100}%"></i></div>
 <div class="gst"><div><small>Cash</small><b class="${G.cash<GFS(gSpec())?"neg":""}">${gmoney(G.cash)}</b></div>
 <div><small>Repute</small><span class="grep">${[0,1,2,3,4].map(i=>`<i class="${G.rep>=i+1?"on":G.rep>i?"half":""}">${ic("shield")}</i>`).join("")}</span></div>
 <div><small>OCRS</small><span class="gband ${b[0]}"><i></i>${b[1]}</span></div></div></div>`}
function gTabs(){const n=G.inbox.length,as=G.jobs.filter(j=>j.a).length;
 return `<div class="gtabs">${[["jobs","Jobs",as?as+"":""],["inbox","Inbox",n?n+"":""],["desk","TM desk",""],["fleet","Fleet",""],["grow","Grow",""]].map(t=>`<button type="button" data-a="tab" data-v="${t[0]}" class="${G.tab===t[0]?"on":""}">${t[1]}${t[2]?`<em class="${t[0]==="inbox"?"r":""}">${t[2]}</em>`:""}</button>`).join("")}</div>`}
function gTags(j){const t=[[j.kg.toLocaleString("en-GB")+" kg",""],[j.h+" h driving",""],["Longest day "+j.d+" h",j.d>9?"w":""]];
 if(j.adr!=null&&j.note&&j.t.startsWith("Mixed"))t.push(["Small load?","w"]);else if(j.adr)t.push(["Dangerous goods","r"]);
 if(j.lq)t.push(["Limited quantities","w"]);if(j.intl)t.push(["International","p"]);if(j.wide)t.push(["Wide load","w"]);return t.map(x=>`<span class="gtag ${x[1]}">${esc(x[0])}</span>`).join("")}
function gJobs(){
 return `<div class="gnote">${ic("info")}<span>Assign a driver and a lorry to the jobs you want. Nothing stops you breaking the rules, but DVSA might.</span></div>
 ${G.jobs.map(j=>{const d=j.a&&gDrv(j.a.d),v=j.a&&gVeh(j.a.v);return `<div class="gjob ${j.a?"on":""}"><div class="gjt"><div><b>${esc(j.t)}</b><small>${esc(j.c)}</small></div><span class="gpay">${gmoney(j.pay)}</span></div>
 <div class="gtags">${gTags(j)}</div>${j.note?`<p class="gjn">${esc(j.note)}</p>`:""}
 ${j.wide?`<button type="button" class="gmini ${j.notified?"done":""}" data-a="notify" data-v="${j.id}">${ic(j.notified?"check":"doc")}${j.notified?"Police notified":"Send police notice"}</button>`:""}
 <div class="gja">${j.a?`<span class="gwho">${ic("user")}${esc(d.n)} · ${esc(GV[v.t].n)}</span><button type="button" class="gmini" data-a="assign" data-v="${j.id}">Change</button><button type="button" class="gmini x" data-a="unassign" data-v="${j.id}">${ic("x")}</button>`:`<button type="button" class="btn line sm" data-a="assign" data-v="${j.id}">${ic("plus")}Assign</button>`}</div></div>`}).join("")}`}
function gInbox(){
 if(!G.inbox.length)return `<div class="gempty">${ic("check")}<b>Inbox clear</b><span>Plan your jobs, check the TM desk, then end the week.</span></div>`;
 const id=G.inbox[0];
 if(id==="intro")return `<div class="gcard"><div class="gfrom"><span>${ic("star")}</span><div><b>Managing director</b><small>Kestrel Haulage Ltd</small></div></div>
  <p class="gq">Welcome aboard, transport manager. You've got 12 weeks, 3 lorries and 3 drivers. Win work, keep us legal and keep your repute. If your repute hits zero, the traffic commissioner takes the licence.</p>
  <div class="gnote">${ic("info")}<span><b>Jobs:</b> assign drivers and lorries. <b>Inbox:</b> decisions. <b>TM desk:</b> downloads, inspections, checks. <b>End week</b> when ready.</span></div>
  <button type="button" class="btn wide" data-a="intro">Let's go</button></div>`;
 const d=GD[id],a=G.pick;
 return `<div class="gcard"><div class="gfrom"><span>${ic("inbox")}</span><div><b>${esc(d.w)}</b><small>${esc(T[d.k]||"")}</small></div></div><p class="gq">${esc(d.t)}</p>
 ${a==null?`<div class="gopts">${d.o.map((o,i)=>`<button type="button" class="gopt" data-a="pick" data-v="${i}">${esc(o[0])}</button>`).join("")}</div>`:
 (()=>{const o=d.o[a],vd={g:["ok","Good call"],o:["mid","Legal, but…"],b:["bad","Costly mistake"]}[o[1]],fx=o[2],chips=[];if(fx.c)chips.push([gmoney(fx.c),fx.c>0?"up":"dn"]);if(fx.r)chips.push([(fx.r>0?"+":"−")+Math.abs(fx.r)+" repute",fx.r>0?"up":"dn"]);if(fx.o)chips.push(["+"+fx.o+" OCRS points","dn"]);
  return `<div class="gout ${vd[0]}"><b>${ic(vd[0]==="ok"?"check":vd[0]==="bad"?"x":"info")}${vd[1]}</b><p class="gyou">You chose: ${esc(o[0])}</p><p>${esc(o[3])}</p>${chips.length?`<div class="gfx">${chips.map(c=>`<span class="${c[1]}">${esc(c[0])}</span>`).join("")}</div>`:""}
  <div class="grow2"><a class="gmini" href="#lesson/${d.k}">${ic("book")}Read the rule</a><button type="button" class="btn" data-a="nextcard">${G.inbox.length>1?"Next":"Done"}</button></div></div>`})()}</div>`}
function gTask(k,ttl,rule,last,cost,btn){const done=G.did[k];return `<div class="gtask ${done?"done":""}"><div><b>${esc(ttl)}</b><small>${esc(rule)}</small>${last!=null?`<small class="gl">Last done: ${last<=0?(last===0?"start of week 1":(1-last)+" weeks before week 1"):"week "+last}</small>`:""}</div>
 ${done?`<span class="gdone">${ic("check")}Done</span>`:`<button type="button" class="btn line sm" data-a="task" data-v="${k}">${btn||"Do it"}${cost?` · ${gmoney(cost)}`:""}</button>`}</div>`}
function gDesk(){
 const cards=Math.min(...G.drv.map(d=>d.card)),chk=Math.min(...G.drv.map(d=>d.chk)),vu=Math.min(...G.veh.map(v=>v.vu));
 return `<div class="gnote">${ic("info")}<span>Nothing here is automatic. Miss a due date and it's an offence waiting for a roadside check.</span></div>
 <h3 class="gh">Every week</h3>${gTask("anal","Analyse tacho data and brief drivers","Evidence your systems work: halves the repute hit if DVSA catches something.",null,0)}
 <h3 class="gh">Downloads and checks</h3>
 ${gTask("cards","Download driver cards","At least every 28 days.",cards,0)}
 ${gTask("vu","Download vehicle units","At least every 90 days.",vu,0)}
 ${gTask("chk","Check driving licences (DVLA)","About every 3 months; more often with points.",chk,0)}
 <h3 class="gh">Vehicles</h3>${G.veh.map(v=>gTask("insp"+v.id,`Safety inspection: ${v.reg}`,`${GV[v.t].n}, ${v.age} years old. Plan: every ${v.age>=12?"6 weeks (12+ years old)":"8 weeks"}.`,v.insp,180)+gTask("test"+v.id,`Annual test: ${v.reg}`,`Certificate runs out after week ${v.test}.`,null,450,"Book test")).join("")}
 <h3 class="gh">Driver CPC</h3>${G.drv.filter(d=>d.cpch<35).map(d=>gTask("cpc"+d.id,`7-hour course for ${d.n}`,`${d.cpch} of 35 hours done. Card expires after week ${d.cpc}. Takes 7 h of his week.`,null,120,"Book")).join("")||`<p class="muted small">Every driver's Driver CPC is in date.</p>`}`}
function gFleet(){
 return `<h3 class="gh">Drivers</h3>${G.drv.map(d=>`<div class="gunit"><span class="gav">${esc(d.n[0])}</span><div><b>${esc(d.n)}</b><small>Licence on file: ${d.seen==="C+E"?"C+E":d.seen==="C"?"C only":d.seen==="none"?"no lorry entitlement":"not checked yet"} · ${d.adr?"ADR certificate":"no ADR"}</small><small>This week ${gHours(d)} h · last week ${d.last} h driving${d.cpch<35?` · Driver CPC ${d.cpch}/35 h, expires after week ${d.cpc}`:""}</small></div></div>`).join("")}
 <h3 class="gh">Lorries</h3>${G.veh.map(v=>`<div class="gunit"><div class="gvi">${vVeh(v.t,.62)}</div><div><b>${esc(GV[v.t].n)} · ${esc(v.reg)}</b><small>Payload ${GV[v.t].pay.toLocaleString("en-GB")} kg · needs ${GV[v.t].cat==="CE"?"C+E":"C"} · ${v.age} years old</small><small>Test valid to week ${v.test} · lease ${gmoney(GV[v.t].cost)}/week</small></div></div>`).join("")}
 <p class="muted small mt8">Wages ${gmoney(GWAGE)} per driver a week. Running cost about £45 per driving hour. (Game figures.)</p>
 <button type="button" class="gmini mt8" data-a="restart">${ic("again")}Start a new firm</button>`}
function gGrow(){const spec=gSpec(),m=G.auth-spec;
 return `<div class="ggrid"><div><small>Licence</small><b>${G.lic==="si"?"Standard international":"Standard national"}</b>${G.intl?`<small>International from week ${G.intl}</small>`:""}</div><div><small>Authorised</small><b>${G.auth} vehicles</b>${G.var?`<small>+1 from week ${G.var}</small>`:""}</div><div><small>Specified</small><b>${spec}</b><small>Margin ${m}</small></div><div><small>Financial standing</small><b>${gmoney(GFS(spec))}</b><small>£8,000 + £4,500 each extra</small></div></div>
 <h3 class="gh">Licence</h3>${G.lic==="si"||G.intl?`<p class="muted small">${G.lic==="si"?"You can take international jobs.":"Application in progress."}</p>`:`<div class="gtask"><div><b>Upgrade to standard international</b><small>Needed for hire or reward abroad. Takes 3 weeks. Fees £1,000 (game figure).</small></div><button type="button" class="btn line sm" data-a="intlapp">Apply</button></div>`}
 <h3 class="gh">Lease a lorry</h3>${Object.keys(GV).map(t=>`<div class="gtask"><div><b>${esc(GV[t].n)}</b><small>Payload ${GV[t].pay.toLocaleString("en-GB")} kg · ${gmoney(GV[t].cost)}/week · needs ${GV[t].cat==="CE"?"C+E":"C"}</small></div><button type="button" class="btn line sm" data-a="lease" data-v="${t}">Lease</button></div>`).join("")}
 ${m<=0?`<div class="gtask"><div><b>Apply for a variation (+1 vehicle)</b><small>You're at your authorised number. Granted in 3 weeks.</small></div>${G.var?`<span class="gdone">Pending</span>`:`<button type="button" class="btn line sm" data-a="variation">Apply</button>`}</div>`:""}
 <h3 class="gh">Hire a driver</h3>${G.cand.map(c=>`<div class="gtask"><div><b>${esc(c.n)}</b><small>Says on the CV: licence ${c.cl}${c.ex?"":""} · ${c.adr?"ADR":"no ADR"} · Driver CPC in date</small></div><button type="button" class="btn line sm" data-a="hire" data-v="${c.id}">Hire</button></div>`).join("")}
 <h3 class="gh">Training</h3>${G.drv.filter(d=>!d.adr).map(d=>`<div class="gtask"><div><b>ADR course for ${esc(d.n)}</b><small>£600 and 24 h of his week. ADR certificate from next week, valid 5 years.</small></div>${G.train["adr"+d.id]?`<span class="gdone">${ic("check")}Booked</span>`:`<button type="button" class="btn line sm" data-a="adr" data-v="${d.id}">Book</button>`}</div>`).join("")||`<p class="muted small">Every driver holds an ADR certificate.</p>`}`}
function gDebrief(){const r=G.res,lk=k=>`<a href="#lesson/${k}">${esc(T[k]||k)}</a>`;
 const line=(i,c)=>`<li class="${c}"><span>${ic(c==="caught"?"alert":"info")}</span><div>${esc(i.x)}<small>${c==="caught"?esc(GSEV[i.s].l):"Not caught this week"} · ${lk(i.k)}</small></div></li>`;
 return `<div class="gdeb"><h2>Week ${r.wk} report</h2>
 <div class="gsum"><div><small>Earned</small><b class="pos">${gmoney(r.inc)}</b></div><div><small>Costs</small><b>${gmoney(r.cost)}</b></div><div><small>Fines</small><b class="${r.fines?"neg":""}">${gmoney(r.fines)}</b></div><div><small>Week</small><b class="${r.net<0?"neg":"pos"}">${r.net<0?"":"+"}${gmoney(r.net)}</b></div></div>
 <h3 class="gh">Deliveries</h3>${r.jobs.length?`<ul class="glist">${r.jobs.map(j=>`<li class="${j.ok?"ok":"caught"}"><span>${ic(j.ok?"check":"x")}</span><div>${esc(j.t)}<small>${j.ok?gmoney(j.pay):"Prohibited: not delivered, not paid"}</small></div></li>`).join("")}</ul>`:`<p class="muted small">No jobs ran. Wages and leases still had to be paid.</p>`}
 <h3 class="gh">DVSA</h3><p class="small">${r.stopped?`${r.stopped} of your ${r.used} lorries ${r.stopped>1?"were":"was"} stopped at the roadside.`:"No roadside stops this week."} Your OCRS band is <b>${r.band[1]}</b>${r.band[0]!=="green"?": more stops ahead":""}.</p>
 ${r.caught.length?`<ul class="glist">${r.caught.map(i=>line(i,"caught")).join("")}</ul>`:""}
 ${r.missed.length?`<h3 class="gh">Got away with it, this time</h3><ul class="glist">${r.missed.map(i=>line(i,"missed")).join("")}</ul>`:""}
 ${r.crash?`<div class="gwarn">${ic("alert")}<span>A tired or overloaded lorry crashed. £6,000 costs, and the traffic commissioner wants to know why.</span></div>`:""}
 ${!r.caught.length&&!r.missed.length&&r.jobs.length?`<div class="gok">${ic("check")}<span>A clean, legal week. Repute up.</span></div>`:""}
 ${r.sys&&r.caught.length?`<div class="gok">${ic("check")}<span>Your tacho analysis and driver briefings halved the repute damage.</span></div>`:""}
 ${r.fsLow?`<div class="gwarn">${ic("alert")}<span>Cash is below financial standing (${gmoney(r.fs)} for ${gSpec()} lorries).${r.fsLow>=2?" Two weeks running: repute down.":""}</span></div>`:""}
 ${r.pi?`<div class="gwarn">${ic("alert")}<span><b>Public inquiry.</b> The traffic commissioner has called you in. One more slip and the licence goes.</span></div>`:""}
 <button type="button" class="btn wide mt16" data-a="next">${G.over?"See the result":"Start week "+(G.wk+1)}</button></div>`}
function gResult(){const sc=gScore(),best=Math.max(gBest(),sc);try{localStorage.setItem("tt_boss_best",best)}catch(e){}
 const gr=G.over==="revoked"?["F","Licence revoked"]:G.over==="bust"?["F","Out of money"]:sc>=GGR[0]?["S","Transport legend"]:sc>=GGR[1]?["A","Trusted operator"]:sc>=GGR[2]?["B","Getting there"]:["C","Shaky"];
 const weak=Object.entries(G.miss).sort((a,b)=>b[1]-a[1]).slice(0,4);
 return `<div class="gres"><div class="ggrade g${gr[0]}">${gr[0]}</div><h2>${gr[1]}</h2><p class="muted">${G.over==="revoked"?"Your repute hit zero, so the traffic commissioner revoked the licence.":G.over==="bust"?"The firm ran out of cash.":`You ran Kestrel Haulage for ${GWEEKS} weeks.`}</p>
 <div class="gsum"><div><small>Cash</small><b>${gmoney(G.cash)}</b></div><div><small>Repute</small><b>${G.rep.toFixed(1).replace(".0","")} / 5</b></div><div><small>OCRS</small><b>${gBand()[1]}</b></div><div><small>Score</small><b>${sc.toLocaleString("en-GB")}</b></div></div>
 <p class="small mt8">Best score: <b>${best.toLocaleString("en-GB")}</b></p>
 ${weak.length?`<h3 class="gh">Rules to revisit</h3><div class="gweak">${weak.map(([k,n])=>`<a href="#lesson/${k}">${esc(T[k]||k)}<em>${n}</em></a>`).join("")}</div>`:""}
 <button type="button" class="btn wide mt16" data-a="new">Play again</button></div>`}
function gStart(){const b=gBest(),s=gLoad();
 return `<div class="gstart"><div class="ghero">${vVeh("artic",2.2)}</div><h1 class="h2">Transport Boss</h1><p class="muted">Run Kestrel Haulage for 12 weeks. Win the work, keep every lorry and driver legal, and protect your repute. Break the rules and DVSA might catch you. Or worse.</p>
 <div class="gfeat"><span>${ic("truck")}Plan real jobs</span><span>${ic("inbox")}Make the calls</span><span>${ic("shield")}Keep your repute</span></div>
 ${s&&!s.over?`<button type="button" class="btn wide" data-a="cont">Continue: week ${s.wk}</button><button type="button" class="btn ghost wide mt8" data-a="new">Start a new firm</button>`:`<button type="button" class="btn wide" data-a="new">Start a new firm</button>`}
 ${b?`<p class="small muted mt8">Best score: ${b.toLocaleString("en-GB")}</p>`:""}<p class="small muted mt8">Rules are real UK rules. Money figures are for the game.</p></div>`}
function gSheet(j){const job=G.jobs.find(x=>x.id===j),cur=job.a||{};let sd=cur.d,sv=cur.v;
 const el=document.createElement("div");el.className="gsheet";const draw=()=>{el.innerHTML=`<div class="gsb"><div class="gsh"><b>${esc(job.t)}</b><small>${job.kg.toLocaleString("en-GB")} kg · ${job.h} h driving · longest day ${job.d} h</small></div>
  <h3 class="gh">Driver</h3><div class="gch">${G.drv.map(d=>`<button type="button" data-d="${d.id}" class="${sd===d.id?"on":""}"><b>${esc(d.n)}</b><small>${d.seen==="Not checked"?"Licence not checked":d.seen==="none"?"No entitlement":d.seen}${d.adr?" · ADR":""}</small><small>${gHours(d)-(job.a&&job.a.d===d.id?job.h:0)} h this week · ${d.last} h last</small></button>`).join("")}</div>
  <h3 class="gh">Lorry</h3><div class="gch">${G.veh.map(v=>`<button type="button" data-v="${v.id}" class="${sv===v.id?"on":""}"><b>${esc(GV[v.t].n)}</b><small>${GV[v.t].pay.toLocaleString("en-GB")} kg payload</small><small>${esc(v.reg)}</small></button>`).join("")}</div>
  <div class="grow2"><button type="button" class="btn ghost" data-x="1">Cancel</button><button type="button" class="btn" data-ok="1" ${sd&&sv?"":"disabled"}>Assign</button></div></div>`};
 draw();el.addEventListener("click",e=>{const b=e.target.closest("button");if(e.target===el||(b&&b.dataset.x)){el.remove();return}if(!b)return;
  if(b.dataset.d){sd=+b.dataset.d;draw()}if(b.dataset.v){sv=+b.dataset.v;draw()}if(b.dataset.ok){job.a={d:sd,v:sv};el.remove();gSave();gRender()}});
 document.body.appendChild(el)}
function gToast(t){const e=document.createElement("div");e.className="gtoast";e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2600)}
function gAct(a,v){
 if(gAct2(a,v))return;
 if(a==="new"){gNew();gRender();return}
 if(a==="restart"){if(confirm("Start a new firm? This game will be lost."))gNew();gRender();return}if(a==="cont"){G=gLoad();gRender();return}
 if(a==="tab"){G.tab=v;gSave();gRender();return}
 if(a==="intro"){G.inbox.shift();gSave();gRender();return}
 if(a==="pick"){const d=GD[G.inbox[0]],o=d.o[+v];G.pick=+v;const fx=o[2];G.cash+=fx.c||0;G.rep=Math.max(0,Math.min(5,G.rep+(fx.r||0)));G.ocrs=Math.max(0,G.ocrs+(fx.o||0));if(o[1]==="b")G.miss[d.k]=(G.miss[d.k]||0)+1;gSave();gRender();return}
 if(a==="nextcard"){G.seen.push(G.inbox.shift());G.pick=null;if(G.rep<=0){G.over="revoked";G.res=null}gSave();gRender();return}
 if(a==="assign"){gSheet(+v);return}
 if(a==="unassign"){G.jobs.find(j=>j.id===+v).a=null;gSave();gRender();return}
 if(a==="notify"){const j=G.jobs.find(j=>j.id===+v);j.notified=1;gSave();gRender();return}
 if(a==="task"){
  if(v==="anal"){}else if(v==="cards")G.drv.forEach(d=>d.card=G.wk);else if(v==="vu")G.veh.forEach(x=>x.vu=G.wk);
  else if(v==="chk"){G.drv.forEach(d=>d.chk=G.wk);const p=G.drv.find(d=>d.pts>=9);if(p)gToast(`${p.n} has ${p.pts} points. 3 more could mean a ban.`)}
  else if(v.startsWith("insp")){gVeh(+v.slice(4)).insp=G.wk;G.cash-=180}
  else if(v.startsWith("test")){const x=gVeh(+v.slice(4));x.test=G.wk+52;G.cash-=450}
  else if(v.startsWith("cpc")){const id=+v.slice(3);G.train[id]=(G.train[id]||0)+7;G.train["cpc"+id]=(G.train["cpc"+id]||0)+7;G.cash-=120}
  G.did[v]=1;gSave();gRender();return}
 if(a==="intlapp"){if(G.cash<GFS(gSpec())+1000){gToast("Not enough money to show financial standing.");return}G.cash-=1000;G.intl=G.wk+3;gSave();gRender();return}
 if(a==="variation"){G.var=G.wk+3;G.cash-=250;gSave();gRender();return}
 if(a==="lease"){if(G.auth-gSpec()<=0){gToast("Over your authorised number: apply for a variation first.");return}const need=GFS(gSpec()+1);if(G.cash<need){gToast(`Financial standing for ${gSpec()+1} lorries is ${gmoney(need)}. Not enough cash.`);return}
  G.veh.push({id:G.nid++,t:v,reg:gpick(["LK","YX","WR","SN","DE"])+"24 "+gpick(["KTR","HBL","NXP","VUG"]),age:2,insp:G.wk,test:G.wk+40,vu:G.wk});gToast(`${GV[v].n} added. Margin now ${G.auth-gSpec()}.`);gSave();gRender();return}
 if(a==="hire"){const c=G.cand.find(c=>c.id===+v);G.cand=G.cand.filter(x=>x!==c);G.drv.push(c);G.cash-=300;gToast(`${c.n} joins. Do a DVLA licence check before they drive.`);gSave();gRender();return}
 if(a==="adr"){G.train[+v]=(G.train[+v]||0)+24;G.train["adr"+v]=1;G.cash-=600;gSave();gRender();return}
 if(a==="end"){if(G.inbox.length){G.tab="inbox";gRender();gToast("Deal with your inbox first.");return}gEndWeek();scrollTo(0,0);return}
 if(a==="next"){gNext();return}
}
function gRender(){const el=gEl();if(!el)return;
 let body;if(!G)body=gStart();else if(G.res)body=gDebrief();else if(G.over)body=gResult();else if(G.ts)body=gTS();
 else body=`${gHud()}${gTabs()}<div class="gpanel">${{jobs:gJobs,inbox:gInbox,desk:gDesk2,fleet:gFleet,grow:gGrow}[G.tab]()}</div><div class="gend"><button type="button" class="btn wide" data-a="end">End week ${G.wk}${ic("arrow")}</button></div>`;
 el.innerHTML=`${BACK("practise","Practise")}<div class="game mt8">${body}</div>`;
 const ab=document.querySelector(".appbar");el.style.setProperty("--abh",(ab?ab.offsetHeight:0)+"px");
 el.onclick=e=>{const b=e.target.closest("[data-a]");if(!b||!el.contains(b))return;gAct(b.dataset.a,b.dataset.v)};
}
function bossGame(){const s=gLoad();G=s&&!s.over?s:null;gRender()}
