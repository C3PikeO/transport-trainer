// ---------- Transport Boss v7: checks register, trailers and tail lifts, licence admin, working time, city rules, international ----------
const BZONE={LON:["London LEZ",100],BRI:["Bristol Clean Air Zone",100],BAT:["Bath Clean Air Zone",100],BHM:["Birmingham Clean Air Zone",50],POR:["Portsmouth Clean Air Zone",50],SHE:["Sheffield Clean Air Zone",50]};
const bTrlNo=()=>"C"+gri(100000,999999);
function bRegVeh(v){if(v.euro==null)v.euro=v.age>=13?5:6;if(v.dvs==null)v.dvs=v.how==="lease"?(v.t==="artic"?gri(1,3):gri(2,4)):(v.t==="artic"?gri(0,2):gri(1,3));if(v.pss==null)v.pss=0;if(v.dvsP==null)v.dvsP=0;
 if(v.t!=="artic"&&!v.tl)v.tl={ex:G.day-gri(20,150)};
 if(v.t==="artic"){G.trl=G.trl||[];if(!G.trl.some(t=>t.v===v.id))G.trl.push({id:G.nid++,no:bTrlNo(),v:v.id,how:v.how,insp:v.insp!=null?v.insp:G.day,test:G.day+gri(60,330)})}return v}
function bRegMig(){if(!G||!G.veh)return;try{bUniqNames()}catch(e){}G.veh.forEach(bRegVeh);G.trl=(G.trl||[]).filter(t=>!t.v||G.veh.some(v=>v.id===t.v));G.wc=G.wc||{};G.dfl=G.dfl||[];G.wth=G.wth||{};if(G.dap==null)G.dap=0;if(G.lic&&G.lic.granted&&G.licDay==null)G.licDay=Math.min(G.day,0)}
const bTrlOf=v=>(G.trl||[]).find(t=>t.v===v.id);
const bTLdue=v=>v.tl?v.tl.ex+182:null;
// ===== daily walkaround register =====
function bWalkLog(){G.wc=G.wc||{};const L=G.wc[G.day]={};G.trips.forEach(tr=>{const d=bDrv(tr.d),v=bVeh(tr.v);if(!d||!v)return;
  const p=.025+((d.morale||70)<40?.05:0)+(d.rush?.02:0)+(d.agency?.06:0)+((d.fat||0)>=70?.03:0),miss=Math.random()<p;
  const df=G.phone.find(m=>m.day===G.day&&m.kind==="def"&&m.data&&m.data.v===v.id);L[v.id]={d:d.n,did:d.id,ok:miss?0:1,def:df?GDEF[df.data.def][0]:"",t:tr.start};
  if(miss)G.hid.push({s:1,k:"road",x:`${v.reg}: no walkaround check recorded today`,v:v.id,day:G.day});
  const T=v.t==="artic"&&bTrlOf(v);if(T&&G.day-T.insp>bInt(v)*7)G.hid.push({s:2,k:"road",x:`Trailer ${T.no} is overdue its safety inspection`,v:v.id,day:G.day});
  if(T&&G.day>T.test)G.hid.push({s:3,k:"road",x:`Trailer ${T.no} has no valid annual test`,v:v.id,day:G.day});
 });
 Object.keys(G.wc).forEach(k=>{if(+k<G.day-35)delete G.wc[k]})}
function bWalkFollow(){Object.keys(G.wc||{}).forEach(day=>{if(+day>G.day-3)return;Object.values(G.wc[day]).forEach(r=>{if(!r.ok&&!r.fu&&!r.gone){r.gone=1;G.ddr=G.ddr||{ok:0,bad:0};G.ddr.bad++;bLapse("walk",`No walkaround check by ${r.d} on ${bfds(+day)}, not followed up`)}})})}
// ===== compliance calendar =====
function bCal(){const L=[],add=(d,t,w,a,v)=>L.push({d,t,w,a,v});
 G.veh.forEach(v=>{const iv=bInt(v);add(v.insp+iv*7,"Safety inspection",v.reg,"ts",`pmi${v.id}`);add(v.test,"Annual test",v.reg,"ts",`mot${v.id}`);add(v.cal,"Tachograph calibration",v.reg,"cal",v.id);add(v.vu+90,"Vehicle unit download",v.reg,"ts","vu");
  if(v.tl)add(bTLdue(v),"Tail-lift thorough examination (LOLER)",v.reg,"loler",v.id);const T=bTrlOf(v);if(T){add(T.insp+iv*7,"Trailer safety inspection",T.no,"tpmi",T.id);add(T.test,"Trailer annual test",T.no,"ttest",T.id)}});
 G.drv.filter(d=>!d.agency).forEach(d=>{add(d.card+28,"Driver card download",d.n,"ts","cards");add(d.chk+91,"DVLA licence check",d.n,"ts","chk");bQItems(d).forEach(q=>{if(q.exp-bWeek()<=12)add(q.exp*7,q.t,d.n,"ts","qual")})});
 if(G.vatR&&!G.vatR.sub)add(G.vatR.due,"VAT return",`Quarter ${G.vatR.q}`,"ts","vat");if(G.note&&!G.note.done)add(G.note.due,"Tell the traffic commissioner",G.note.ev,"note","");
 if(G.licDay!=null)add(G.licDay+5*365,"Operator licence continuation (£401)","Every 5 years","","");
 add((Math.floor((bWeek()-1)/17)+1)*17*7-3,"Working time reference period ends","48-hour average checked","","");
 return L.filter(x=>x.d!=null&&!isNaN(x.d)&&x.d<=G.day+56).sort((a,b)=>a.d-b.d)}
function bChecks(){const C=bCal(),days=[...Array(5)].map((_,i)=>G.day-i).filter(x=>x>=0&&G.wc&&G.wc[x]).reverse(),open=G.veh.flatMap(v=>v.faults.filter(f=>!f.hidden&&!f.fixed).map(f=>({v,f})));
 return `<h3 class="gh">Coming up: next 8 weeks</h3><div class="gform cal">${C.length?C.map(x=>{const o=x.d<G.day,s=x.d-G.day<=7;return `<div class="crow ${o?"bad":s?"warn":""}"><div class="cd"><b>${o?"Overdue":bfds(x.d)}</b><small>${o?`was ${bfds(x.d)}`:x.d===G.day?"today":`in ${x.d-G.day} days`}</small></div><div class="ct"><b>${esc(x.t)}</b><small>${esc(x.w)}</small></div>${x.a&&G.phase==="plan"?`<button type="button" class="gmini" data-a="${x.a}" data-v="${x.v}">${o||s?"Do it":"Book"}</button>`:""}</div>`}).join(""):`<p class="small muted">Nothing due in the next 8 weeks.</p>`}</div>
 <h3 class="gh">Daily walkaround checks</h3><div class="gform"><p class="small muted">Drivers check the lorry before every shift and report defects in writing, even "nil defects". DVSA asks to see these records.</p>
 ${days.length?`<table class="wct"><tr><th></th>${days.map(x=>`<th>${["Mon","Tue","Wed","Thu","Fri"][bDow(x)]}</th>`).join("")}</tr>${G.veh.map(v=>`<tr><td><b>${esc(v.reg)}</b></td>${days.map(x=>{const r=G.wc[x][v.id];return `<td>${!r?`<span class="wn">–</span>`:!r.ok?(r.fu?`<span class="wfu" title="Followed up">✓ fu</span>`:`<button type="button" class="wmiss" data-a="wcfu" data-v="${x}|${v.id}" title="No check recorded by ${esc(r.d)}">✗</button>`):r.def?`<span class="wdef" title="${esc(r.def)}">!</span>`:`<span class="wok" title="Nil defects, ${esc(r.d)}">✓</span>`}</td>`}).join("")}</tr>`).join("")}</table>
  <p class="small"><span class="wok">✓</span> nil defects · <span class="wdef">!</span> defect reported · <span class="wmiss">✗</span> no check recorded: tap to speak to the driver</p>`:`<p class="small muted">No shifts run yet.</p>`}</div>
 <h3 class="gh">Open defects</h3>${open.length?`<div class="gform"><ul class="glist">${open.map(x=>`<li class="caught"><span>${ic("alert")}</span><div>${esc(x.v.reg)}: ${esc(x.f.txt)}<small>Reported ${bfds(x.f.day)}${x.f.sev>=3?" · safety-critical: off the road until fixed":""}</small></div>${G.phase==="plan"?`<button type="button" class="gmini" data-a="fix" data-v="${x.v.id}:${x.v.faults.indexOf(x.f)}">Repair</button>`:""}</li>`).join("")}</ul></div>`:`<p class="small muted">No open defects reported.</p>`}
 ${(G.dfl||[]).length?`<details class="glost"><summary>Defect report history (${G.dfl.length})</summary><ul class="qsl">${G.dfl.slice(-12).reverse().map(r=>`<li>${bfds(r.d)} · ${esc(r.reg)}: ${esc(r.t)} · <b>${r.fix?"repaired":"recorded, lorry used"}</b></li>`).join("")}</ul></details>`:""}
 ${bWhy(["road","depot"],"Walkaround checks and maintenance")}`}
// ===== trailers, tail lifts and city rules (Fleet) =====
function bTrlSection(){const T=G.trl||[],R=G.veh.filter(v=>v.tl),plan=G.phase==="plan";if(!T.length&&!R.length)return "";
 return `<h3 class="gh">Trailers and tail lifts</h3>${T.map(t=>{const v=bVeh(t.v),iv=v?bInt(v):6,pd=G.day-t.insp,st=[pd>iv*7?["bad","Inspection overdue"]:pd>=iv*7-7?["warn","Inspection "+bfds(t.insp+iv*7)]:null,G.day>t.test?["bad","Test expired"]:t.test-G.day<35?["warn","Test "+bfds(t.test)]:null].filter(Boolean),k="t"+t.id,isOpen=G.vx&&G.vx[k]!=null?G.vx[k]:st.some(x=>x[0]==="bad");return `<details class="gform bveh" data-vx="${k}"${isOpen?" open":""}><summary class="bvh"><div><b>Trailer ${esc(t.no)}</b><small>Tri-axle curtainsider · with ${esc(v?v.reg:"no unit")} · ${t.how==="lease"?"leased":"owned"}</small><span class="bvst">${st.length?st.map(x=>`<em class="${x[0]}">${esc(x[1])}</em>`).join(""):`<em class="ok">${ic("check")}All in date</em>`}</span></div><i class="bvch">${ic("arrow")}</i></summary>
  <div class="bvs"><div class="${pd>iv*7?"bad":pd>=iv*7-7?"warn":""}"><small>Safety inspection</small><b>${pd>iv*7?"Overdue":"Due "+bfds(t.insp+iv*7)}</b><small>same interval as the unit</small></div><div class="${G.day>t.test?"bad":t.test-G.day<35?"warn":""}"><small>Annual test</small><b>${G.day>t.test?"Expired":"to "+bfds(t.test)}</b><small>trailers are tested too</small></div></div>
  ${plan?`<div class="bbtns"><button type="button" class="btn line sm" data-a="tpmi" data-v="${t.id}">Trailer inspection · £90</button><button type="button" class="btn line sm" data-a="ttest" data-v="${t.id}">Trailer test · £160</button></div>`:""}</details>`}).join("")}
 ${R.map(v=>{const due=bTLdue(v);return `<div class="gform"><div class="gfh"><b>Tail lift on ${esc(v.reg)}</b><small>Thorough examination under LOLER every 6 months when people ride on it</small></div><div class="bvs"><div class="${G.day>due?"bad":due-G.day<21?"warn":""}"><small>Thorough examination</small><b>${G.day>due?"Overdue":"Due "+bfds(due)}</b><small>last ${bfds(v.tl.ex)}</small></div></div>${plan?`<button type="button" class="btn line sm" data-a="loler" data-v="${v.id}">Book the examination · £95</button>`:""}</div>`}).join("")}
 ${bWhy(["road","depot"])}`}
function bCitySection(){return `<h3 class="gh">London and clean air zones</h3><div class="gform"><p class="small muted">Lorries over 12 t need a free <b>HGV Safety Permit</b> to drive in Greater London: 3 stars or more on the Direct Vision Standard, or the Progressive Safe System fitted. No permit means a £550 penalty (£275 if paid in 14 days). Clean air zones and the London LEZ charge lorries below Euro VI.</p>
 ${G.veh.map(v=>`<div class="crow cz"><div class="ct"><b>${esc(v.reg)}</b><small>Euro ${v.euro===6?"VI":"V"} · Direct Vision ${v.dvs} star${v.dvs===1?"":"s"}${v.pss?" · Progressive Safe System fitted":""} · London permit: ${v.dvsP?"yes":"no"}</small></div>
  ${G.phase==="plan"?(v.dvsP?"":v.dvs>=3||v.pss?`<button type="button" class="gmini" data-a="dvsp" data-v="${v.id}">Apply for permit · free</button>`:`<button type="button" class="gmini" data-a="pss" data-v="${v.id}">Fit safety kit · £1,800</button>`):""}</div>`).join("")}
 ${G.veh.some(v=>v.euro<6)?`<p class="small warnc">${ic("alert")}Euro V lorries pay £50–£100 a day in clean air zones (Bristol, Bath, Birmingham, Portsmouth, Sheffield) and £100 in London.</p>`:""}</div>${bWhy(["env"])}`}
// ===== licence admin, TM time, drug and alcohol, security (Office) =====
const BNOTE=[["Change of directors","Your co-director, Alex Green, has resigned from the company. That's a change the traffic commissioner must be told about."],
 ["Notifiable conviction","The company has been convicted in the magistrates' court of an overloading offence. Convictions of the company must be reported."],
 ["Financial standing","The bank has written: your overdraft facility will be reduced by half next month. That could affect your financial standing."],
 ["New director","An investor is joining as a director to fund growth. New directors must be notified, and their repute is checked."]];
function bNoteRoll(){if(G.note&&!G.note.done)return;if(!G.lic||!G.lic.granted||G.day<10)return;if((G.noteNext||0)>G.day)return;if(Math.random()>.06)return;
 const n=gpick(BNOTE);G.note={ev:n[0],txt:n[1],day:G.day,due:G.day+28,done:0};G.noteNext=G.day+gri(40,70);bMsg("Company secretary",n[1]+" You have 28 days.",{why:["olic"]},"info")}
function bNoteCheck(){const N=G.note;if(N&&!N.done&&G.day>N.due&&!N.late){N.late=1;bLapse("notify",`Did not tell the traffic commissioner about: ${N.ev}`);G.rep=Math.max(0,G.rep-.25);bMsg("Office of the Traffic Commissioner",`We've learnt of a change (${N.ev.toLowerCase()}) that you didn't notify within 28 days. That's a breach of your licence conditions and will be taken into account.`,{why:["olic"]},"info")}}
const BTMG=[[2,2,4],[5,4,8],[10,8,12],[14,12,20],[29,20,30],[50,30,45]];
function bTMguide(n){return BTMG.find(x=>n<=x[0])||BTMG[BTMG.length-1]}
function bTMweek(){const did=G.did||{},w={anal:1.5,cards:.5,vu:.5,chk:.5,qual:.25,cpc:.25};let h=2.5+Object.keys(did).reduce((a,k)=>a+(w[k]||(k.startsWith("pmi")||k.startsWith("mot")?.5:.25)),0)+(G.tmx||0);
 G.tmx=0;const g=bTMguide(G.veh.length);G.tmh=+h.toFixed(1);if(h<g[1]){G.tmlow=(G.tmlow||0)+1;if(G.tmlow===3){bLapse("tm",`Transport manager time well below guidance for ${G.veh.length} vehicles`);bMsg("Office of the Traffic Commissioner",`Your records suggest about ${G.tmh} hours a week of transport manager time. The starting point for ${G.veh.length} vehicles is ${g[1]} to ${g[2]} hours. A TM must exercise continuous and effective management.`,{why:["mgr"]},"info")}}else G.tmlow=0}
function bOfficeExtra(){const N=G.note,g=bTMguide(G.veh.length);
 return `<h3 class="gh">Licence and policies</h3>${N&&!N.done?`<div class="gtask"><div><b>Tell the traffic commissioner: ${esc(N.ev)}</b><small>Within 28 days of the change, through the Vehicle Operator Licensing service</small><small class="gl ${G.day>N.due?"bad":N.due-G.day<8?"warn":""}">${G.day>N.due?"Late":"Due "+bfds(N.due)}</small></div><button type="button" class="btn line sm" data-a="note">Notify</button></div>`:""}
 <div class="gtask"><div><b>Transport manager time</b><small>Last week about ${G.tmh!=null?G.tmh:"–"} hours. Traffic commissioners' starting point for ${G.veh.length} vehicle${G.veh.length===1?"":"s"}: ${g[1]} to ${g[2]} hours a week. Office tasks, defect reviews and planning all count.</small></div><button type="button" class="btn line sm" data-a="tmrev">Fleet review · 1 h</button></div>
 <div class="gtask ${G.dap?"done":""}"><div><b>Drug and alcohol policy</b><small>${G.dap===2?"Written policy with random testing (about £35 a test)":G.dap===1?"Written policy, testing for cause only":"No policy: you can't test anyone, and insurers and clients ask for one"}</small></div>${G.dap===2?`<span class="gdone">${ic("check")}In place</span>`:`<button type="button" class="btn line sm" data-a="dap" data-v="${G.dap+1}">${G.dap?"Add random testing":"Write a policy"}</button>`}</div>
 ${G.lic&&(G.lic.type==="si"||G.lic.up)?`<div class="gtask ${G.secChk?"done":""}"><div><b>Vehicle security checklist</b><small>For trips to Europe: lock, seal and check the lorry after every stop, and record it. It's your defence if someone hides on board.</small></div>${G.secChk?`<span class="gdone">${ic("check")}Drivers trained</span>`:`<button type="button" class="btn line sm" data-a="sec">Train drivers</button>`}</div>`:""}
 ${G.licDay!=null?`<p class="small muted">Operator licence continuation: every 5 years, fee £401. Next due ${bfd(G.licDay+5*365)}.</p>`:""}`}
// ===== working time averages =====
function bWTpush(){G.wth=G.wth||{};G.drv.forEach(d=>{if(d.agency)return;const hol=(d.hol||[]).filter(x=>x>G.day-5&&x<=G.day).length;(G.wth[d.id]=G.wth[d.id]||[]).push({w:bWeek(),h:+(d.wk.dr+d.wk.wo+hol*8).toFixed(1)});G.wth[d.id]=G.wth[d.id].slice(-26)});
 if(bWeek()%17===0)G.drv.forEach(d=>{const a=bWTavg(d);if(a.n&&a.avg>48.05){G.hid.push({s:2,k:"wt",x:`${d.n}: average working time ${a.avg.toFixed(1)} h over the reference period (48 h maximum)`,d:d.id,day:G.day});bMsg("Payroll",`${d.n} averaged ${a.avg.toFixed(1)} hours' working time over the 17-week reference period. The limit is an average of 48.`,{why:["wt"]},"info")}})}
function bWTavg(d){const start=Math.floor((bWeek()-1)/17)*17+1,L=((G.wth||{})[d.id]||[]).filter(x=>x.w>=start);const n=L.length,tot=L.reduce((a,x)=>a+x.h,0);return{n,avg:n?tot/Math.max(n,1):0,start,left:17-((bWeek()-start)%17)}}
// ===== city and international hooks =====
function bZoneDay(){G.trips.forEach(tr=>{const v=bVeh(tr.v);if(!v)return;const pl=new Set(tr.tasks.flatMap(k=>k.from?[k.from,k.to]:[]));
  pl.forEach(k=>{const Z=BZONE[k];if(!Z)return;if(v.euro<6){bPay(-Z[1],`${Z[0]} daily charge, ${v.reg} (Euro V)`,"fine");bMsg("Charges",`${v.reg} entered the ${Z[0]} today. It's Euro V, so the daily charge of ${gmoney(Z[1])} applies.`,{why:["env"]},"info")}
   if(k==="LON"&&!v.dvsP){bPay(-275,`London HGV Safety Permit penalty, ${v.reg} (paid within 14 days)`,"fine");bMsg("Transport for London",`Penalty charge: ${v.reg} drove in Greater London without an HGV Safety Permit. £550, reduced to £275 as you paid within 14 days.`,{why:["env"]},"info")}})})}
function bGMRcheck(){G.jobs.filter(j=>j.date===G.day&&j.a&&j.sp==="intl"&&!j.gmr).forEach(j=>{j.a=null;j.state="failed";bPay(-300,`Missed Eurotunnel slot: no GMR for ${j.c}`,"fine");G.rep=Math.max(0,G.rep-.25);
  bMsg("Eurotunnel check-in","Your driver was turned away at Folkestone: no goods movement reference (GMR). The load missed its crossing and the customer has cancelled it.",{why:["border"]},"info")})}
Object.assign(BX,{
 cab:{w:.55,where:"unend",intl:1,txt:()=>`Unloaded in France. A French firm wants two loads moved today: Lille to Calais, and Calais to Boulogne. Can we take them before the train home?`,o:["Take the Lille to Calais load only, then come home","Take both French loads","Come straight home empty"],good:[0,2],
  ok:[["ok","Legal: one cabotage job","After a laden trip from the UK you can do up to 2 jobs in the EU, and only one of them can be cabotage (inside one country), within 7 days. One French job is fine.",["intl"]],["ok","Legal, but empty","Fine. You could have taken one cabotage job: up to 2 EU jobs after a UK delivery, only one of them cabotage."]],
  bad:["bad","Illegal cabotage","Two jobs inside France is two cabotage operations. UK hauliers may do only one cabotage job (plus one cross-trade) after a laden trip from the UK. French enforcement can fine and immobilise the lorry.",["intl"]],cost:[0,0,0],delay:[2,3.5,0],fine:[0,1500,0],fineTxt:"French cabotage fine",rep:[0,.25,0],
  eff:(k)=>{if(k===0)bInvoice({c:"Transports Lefèvre",load:"Cabotage, Lille to Calais"},420,{jobs:[]});if(k===1)bInvoice({c:"Transports Lefèvre",load:"Two French loads"},700,{jobs:[]})}},
 clan:{w:.18,where:"last",intl:1,txt:()=>`Border Force at Coquelles have found a man hiding in the trailer. I stopped once on the way back, at the services near Calais.`,o:["Cooperate, and show them the security checklist I filled in after every stop","Tell them he must have got in at the terminal"],good:[0],
  ok:[["ok","Checklist is your defence","With a proper security system, trained drivers and a recorded check after every stop, you can avoid the civil penalty. The man is handed to the authorities.",["border"]]],
  bad:["bad","Civil penalty","Without a recorded security check you have no defence. The penalty is up to £10,000 per clandestine entrant, for each responsible person.",["border"]],cost:[0,0],delay:[2,2],fine:[0,6000],fineTxt:"Clandestine entrant civil penalty",rep:[0,.25],
  eff:(k)=>{if(k===0&&!G.secChk){bPay(-6000,"Clandestine entrant civil penalty: no security system in place","fine");G.rep=Math.max(0,G.rep-.25);bMsg("Border Force","The driver's word isn't enough: there was no written security checklist or driver training. A civil penalty of £6,000 has been issued.",{why:["border"]},"info")}}}});
BINC.cab=1;BINC.clan=1;BXWHY.cab=["intl"];BXWHY.clan=["border"];
// ===== hooks =====
const _bAV7=bAddVeh;bAddVeh=function(t,how){const v=_bAV7(t,how);try{if(v){bRegVeh(v);if(v.t==="artic"){const T=bTrlOf(v);if(T)T.insp=G.day}}}catch(e){}return v};
const _bSD7=bStartDay;bStartDay=function(){bRegMig();bGMRcheck();_bSD7();try{bWalkLog()}catch(e){console.error(e)}};
const _bED7=bEndDay;bEndDay=function(){try{bZoneDay()}catch(e){console.error(e)}return _bED7()};
const _bWC7=bWeekClose;bWeekClose=function(){try{bRegMig();bTMweek();bWTpush();if(G.dap===2){const n=G.drv.filter(d=>!d.agency).length;if(n&&Math.random()<.35)bPay(-35,"Random drug and alcohol test","staff")}}catch(e){console.error(e)}_bWC7()};
const _bMor7=bMorning;bMorning=function(){_bMor7();try{bRegMig();
  G.drv.forEach(d=>{if(d.loc&&!d.nox&&!G.jobs.some(j=>j.leg===2&&j.a&&j.a.d===d.id&&j.date===G.day)){const v=G.veh.find(x=>x.loc===d.loc);const km=bKm(d.loc,G.oc.k);bPay(-Math.round(km*.6),`${d.n} brought ${v?v.reg:"the lorry"} back empty from ${BPL[d.loc][0]}`,"fuel");bMsg(d.n,`No load booked out of ${BPL[d.loc][0]}, so I've brought the lorry back empty.`,null,"info");if(v)v.loc=null;d.loc=null;d.off=1}});bNoteRoll();bNoteCheck();bWalkFollow();
  G.veh.forEach(v=>{if(v.tl&&G.day>bTLdue(v)&&!v.tlF){v.tlF=1;bLapse("loler",`${v.reg}: tail-lift thorough examination overdue`)}const T=bTrlOf(v);if(T&&G.day-T.insp>bInt(v)*7&&!T.odF){T.odF=1;bLapse("pmi",`Trailer ${T.no} safety inspection overdue`)}});
  const ds=G.drv.filter(d=>!d.agency&&!d.loc);if(ds.length&&Math.random()<(G.dap===2?.006:.014)&&!(G.alcD>G.day-40)){G.alcD=G.day;const d=gpick(ds);bMsg("Yard foreman",`${d.n} has turned up for the early shift and I can smell alcohol on them. They say they're fine to drive.`,{d:d.id},"alco")}}catch(e){console.error(e)}bSave()};
const _bMO7=bMsgOpts;bMsgOpts=function(m){if(m.kind==="alco")return["Stop them driving, and test under your policy","Let them sleep it off in the cab, then drive","They say they're fine: let them go"];return _bMO7(m)};
const _bMA7=bMsgAns;bMsgAns=function(id,i){const m=G.phone.find(x=>x.id===id);
 if(m&&m.ans==null&&m.kind==="def"){const v=bVeh(m.data.v);(G.dfl=G.dfl||[]).push({d:G.day,reg:v?v.reg:"",t:GDEF[m.data.def][0],fix:i===1});G.dfl=G.dfl.slice(-60)}
 if(m&&m.ans==null&&m.kind==="alco"){m.ans=i;const d=bDrv(m.data.d);if(d){d.off=1;G.jobs.forEach(j=>{if(j.a&&j.a.d===d.id&&j.date===G.day&&j.leg!==2)j.a=null})}
  m.out=i===0?(G.dap?["ok","Correct",`Off the road today. Your policy lets you test, and a positive result goes through your disciplinary process. Drink and drug driving limits apply to lorry drivers exactly as to everyone else.`,["emp","fat"]]:["mid","Right call, no policy","Stopping them was right, but without a policy you can't test them. Suspend on full pay while you investigate, and write a drug and alcohol policy.",["emp"]]):["bad",i===1?"Still over the limit":"Dangerous","Alcohol takes hours to leave the body: a few hours in the cab won't make them fit to drive. Knowingly letting them drive puts lives and your licence at risk.",["emp","fat"]];
  if(i!==0){G.rep=Math.max(0,G.rep-.5);if(d)d.off=0}bWTop(m.out[3]);bSfx(m.out[0]==="ok"?"ok":m.out[0]==="bad"?"bad":"tap");bSave();bRender();return}
 _bMA7(id,i)};
const _bAct7=bActPlus;bActPlus=function(a,v){
 if(a==="fv"){G.sub=G.sub||{};G.sub.fleet=v==="chk"?"Checks":"Lorries";bRender();return 1}
 if(a==="wcfu"){const[day,vid]=v.split("|");const r=G.wc[day]&&G.wc[day][vid];if(r){r.fu=1;G.ddr=G.ddr||{ok:0,bad:0};G.ddr.ok++;G.tmx=(G.tmx||0)+.25;const d=bDrv(r.did);if(d)d.morale=Math.max(0,d.morale-2);bToast(`Spoken to ${r.d}: debrief recorded.`)}bSave();bRender();return 1}
 if(a==="tpmi"){const T=G.trl.find(x=>x.id===+v);T.insp=G.day;T.odF=0;bPay(-90,`Trailer safety inspection, ${T.no}`,"maint");G.tmx=(G.tmx||0)+.25;bToast("Trailer inspected: report filed.");bSave();bRender();return 1}
 if(a==="ttest"){const T=G.trl.find(x=>x.id===+v);T.test=Math.max(T.test,G.day)+365;bPay(-160,`Trailer annual test, ${T.no}`,"maint");bToast("Trailer passed its annual test.");bSave();bRender();return 1}
 if(a==="loler"){const x=bVeh(+v);x.tl.ex=G.day;x.tlF=0;bPay(-95,`Tail-lift thorough examination (LOLER), ${x.reg}`,"maint");bToast("Examination done: report filed for 6 months.");bSave();bRender();return 1}
 if(a==="dvsp"){const x=bVeh(+v);x.dvsP=1;bToast(`HGV Safety Permit granted for ${x.reg}.`);bSave();bRender();return 1}
 if(a==="pss"){const x=bVeh(+v);x.pss=1;x.vor=1;bPay(-1800,`Progressive Safe System kit fitted, ${x.reg}`,"capex");G.jobs.forEach(j=>{if(j.a&&j.a.v===x.id&&j.date===G.day&&j.leg!==2)j.a=null});bToast("Kit fitted today (off the road). Now apply for the permit.");bSave();bRender();return 1}
 if(a==="note"){if(G.note){G.note.done=1;G.tmx=(G.tmx||0)+.25;bToast(G.day>G.note.due?"Notified, but late.":"Notified in time.")}bSave();bRender();return 1}
 if(a==="tmrev"){G.tmx=(G.tmx||0)+1;bToast("Fleet review logged: an hour of TM time.");bSave();bRender();return 1}
 if(a==="dap"){G.dap=+v;bToast(G.dap===2?"Random testing arranged.":"Policy written and shared with drivers.");bSave();bRender();return 1}
 if(a==="sec"){G.secChk=1;bPay(-120,"Vehicle security checklist training for drivers","staff");bToast("Drivers trained on the security checklist.");bSave();bRender();return 1}
 if(a==="gmr"){const j=G.jobs.find(x=>x.id===+v);if(!j)return 1;if(!j.mrnAsk&&Math.random()<.3){j.mrnAsk=1;bToast("The trader hasn't sent the export declaration reference yet. Chased: try again.");bSave();bRender();return 1}j.gmr="GMR"+gri(100000000,999999999);G.tmx=(G.tmx||0)+.25;bToast(`GMR created: ${j.gmr}. The driver shows it at check-in.`);bSave();bRender();return 1}
 return _bAct7(a,v)};
const _bFl7=bFleet;bFleet=function(){bRegMig();return _bFl7()+bTrlSection()+bCitySection()+bChecks()};
const _bOf7=bOffice;bOffice=function(){bRegMig();return _bOf7()+bOfficeExtra()};
const _bJC7=bJobCard;bJobCard=function(j){let h=_bJC7(j);const Z=[j.from,j.to].map(k=>BZONE[k]).filter(Boolean);
 const extra=(Z.length?`<p class="gjn">${Z.map(z=>z[0]).join(", ")}: ${j.to==="LON"||j.from==="LON"?"London HGV Safety Permit needed; ":""}Euro V lorries pay a daily charge.</p>`:"")+(j.sp==="intl"&&j.state!=="enq"&&j.state!=="lost"?(j.gmr?`<p class="gjn pos">${ic("check")}Customs: ${esc(j.gmr)} ready for check-in</p>`:`<div class="bbtns"><button type="button" class="gmini" data-a="gmr" data-v="${j.id}">${ic("doc")}Build the GMR for customs</button></div>`):"");
 return extra?h.replace(/<\/div>\s*$/,extra+"</div>"):h};
const _bW7=bWarn;bWarn=function(d,p){const W=_bW7(d,p);if(!p)return W;try{const v=bVeh((p.js.find(j=>j.a)||{a:{}}).a.v);const pl=new Set(p.js.flatMap(j=>[j.from,j.to]));
 if(v&&pl.has("LON")&&!v.dvsP)W.push(["r",`${v.reg} has no London HGV Safety Permit: £550 penalty`]);
 if(v&&v.euro<6){const z=[...pl].filter(k=>BZONE[k]);if(z.length)W.push(["a",`${v.reg} is Euro V: ${z.map(k=>BZONE[k][0]).join(", ")} charge ${gmoney(z.reduce((a,k)=>a+BZONE[k][1],0))}`])}
 if(p.js.some(j=>j.sp==="intl"&&!j.gmr))W.push(["r","No GMR for the international load: it will be turned away at Eurotunnel"]);
 const A=bWTavg(d);if(A.n>=2&&A.avg>46)W.push([A.avg>48?"r":"a",`Working time averaging ${A.avg.toFixed(1)} h a week this reference period (48 h limit)`]);
 if(v&&v.tl&&G.day>bTLdue(v))W.push(["a",`${v.reg}'s tail lift is overdue its thorough examination`]);const T=v&&bTrlOf(v);if(T&&(G.day>T.test||G.day-T.insp>bInt(v)*7))W.push(["r",`Trailer ${T.no} is ${G.day>T.test?"out of test":"overdue its inspection"}`]);}catch(e){}return W};
try{Object.assign(window.__boss,{bCal,bChecks,bNoteRoll,bTMweek,bWTavg,bRegMig})}catch(e){}
const _bSug7=bSuggest;bSuggest=function(){const S=_bSug7();G.jobs.filter(j=>j.sp==="intl"&&j.a&&!j.gmr&&j.date===G.day).forEach(j=>S.unshift([`${j.c}'s load to France needs a goods movement reference (GMR) before it reaches Eurotunnel.`,"Build the GMR","gmr",j.id]));return S.slice(0,3)};
// ===== unique driver names, auto-pause =====
function bUniqNames(){const seen={};G.drv.forEach(d=>{if(seen[d.n]&&d.full){const s=d.full.split(" ")[1]||"";d.n=d.n+" "+s[0]+"."}seen[d.n]=1})}
const _bHire7=bHire;bHire=function(c,rate){const d=_bHire7(c,rate);try{bUniqNames()}catch(e){}return d};
const _bAct7b=bActPlus;bActPlus=function(a,v){if(a==="tab"&&G&&G.phase==="run"&&G.run&&v!=="today"){G.run=0;G.apause=1}if(a==="resume"){G.run=1;G.apause=0;G.tab="today";bSave();bRender();return 1}return _bAct7b(a,v)};
const _bHelp7=bHelp;bHelp=function(){if(G&&G.phase==="run"&&G.run){G.run=0;G.apause=1;bSave();bRender()}_bHelp7()};
const _bTabs7=bTabs;bTabs=function(){const h=_bTabs7();if(G.phase==="run"&&!G.run&&!G.call&&!G.lastOut)return h+`<div class="pbar2">${ic("pause2")}<span><b>Day paused at ${ghm(G.t)}.</b> Nothing moves while you do your admin.</span><button type="button" class="btn sm" data-a="resume">Resume</button></div>`;return h};
const _bSug8=bSuggest;bSuggest=function(){return _bSug8().filter(x=>!(x[2]==="pdrv"&&/has no work yet/.test(x[0])))};
// tap a driver on the plan screen: the day broken down step by step
const _bDrvRow9=bDrvRow;bDrvRow=function(d){return _bDrvRow9(d).replace('<div class="bdrv2',`<div data-a="pday" data-v="${d.id}" role="button" tabindex="0" aria-label="See ${esc(d.n)}'s day" class="tapc bdrv2`)};
function bDaySheet(did){const d=bDrv(did),p=bPlanFor(d,bDayJobs(d));if(!p){bDrvSheet(did);return}
 const W=bWarn(d,p),v=bVeh(p.js[0].a.v),TY={drive:["truck","Driving"],brk:["pause2","Break"],work:["box","Other work"],avail:["clock","Waiting"]};
 let cont=0,tot=0,hit10=0,hit9=0;const rows=p.segs.map(s=>{const h=s.e-s.s;let note="";
  if(s.ty==="drive"){cont+=h;tot+=h;note=`${s.km?Math.round(s.km)+" km · ":""}${s.j?"loaded":"<span class='neg'>empty</span>"} · ${gdur(cont)} since last break`}
  else if(s.ty==="brk"&&h>=.74)cont=0;
  const ic2=/night out/i.test(s.txt)?"bed":TY[s.ty][0];let flag="";
  if(s.ty==="drive"&&tot>9.01&&!hit9){hit9=1;flag=`<div class="dsf a">${ic("alert")}9 h daily driving passed here</div>`}
  if(s.ty==="drive"&&tot>10.01&&!hit10){hit10=1;flag=`<div class="dsf r">${ic("alert")}10 h maximum passed here: the rest of this day is illegal</div>`}
  return `<div class="dsr ${s.ty}"><span class="dst">${ghm(s.s)}<small>${ghm(s.e)}</small></span><span class="dsi">${ic(ic2)}</span><div><b>${esc(s.txt)}</b><small>${TY[s.ty][1]} · ${gdur(h)}${note?" · "+note:""}</small></div></div>${flag}`}).join("");
 const loaded=p.km-p.empty;
 const el=document.createElement("div");el.className="gsheet";
 el.innerHTML=`<div class="gsb"><div class="gsh"><b>${esc(d.n)}'s day</b><small>${esc(v?v.reg+" · "+BV[v.t].n:"")} · ${p.js.length} job${p.js.length>1?"s":""} · ${gmoney(p.pay)}</small></div>
  ${bMiniBar(p)}<div class="pst"><span>Drive <b>${gdur(p.dr)}</b></span><span>Duty <b>${gdur(p.wo)}</b></span><span>${ghm(p.st)}–<b>${ghm(p.en)}</b></span><span>Loaded <b>${Math.round(loaded)} km</b></span><span>Empty <b>${Math.round(p.empty)} km</b></span></div>
  ${W.length?`<ul class="pwn">${W.map(w=>`<li class="${w[0]}">${ic("alert")}${esc(w[1])}</li>`).join("")}</ul>`:`<div class="gok">${ic("check")}<span>Legal as planned.</span></div>`}
  <h3 class="gh">Jobs</h3><ul class="dsj">${p.js.map(j=>`<li><b>${esc(j.load)}</b> · ${esc(BPL[j.from][0].split(",")[0])} → ${esc(BPL[j.to][0].split(",")[0])} · ready ${ghm(j.ready)}, due ${ghm(j.due)} · ${gmoney(j.pay||0)}</li>`).join("")}</ul>
  <h3 class="gh">Step by step</h3><div class="dsl">${rows}</div>
  ${p.dr>10.01?`<p class="small">Too much for one driver in one day. Split the work between drivers, drop a job, or subcontract it. Long empty runs to a far collection point eat the hours: price that empty running in, or turn the job down.</p>`:p.empty>loaded?`<p class="small">More empty than loaded running. A backload or a closer collection would make this day pay better.</p>`:""}
  ${bWhy(["hours","breaks","dplan"],"The rules")}
  <div class="grow2"><button type="button" class="btn ghost" data-x="1">Close</button><button type="button" class="btn" data-pe="1">${ic("pen")}Edit the plan</button></div></div>`;
 el.addEventListener("click",e=>{const b=e.target.closest("button,a");if(e.target===el||(b&&b.dataset.x)){el.remove();return}if(b&&b.dataset.pe){el.remove();bDrvSheet(did)}});
 document.body.appendChild(el);setTimeout(()=>el.classList.add("on"),320)}
const _bAct9=bActPlus;bActPlus=function(a,v){if(a==="pday"){bDaySheet(+v);return 1}return _bAct9(a,v)};
// won jobs: renegotiate the price, or hand the work back (the customer doesn't have to agree)
const _bJC9=bJobCard;bJobCard=function(j){if(G&&!G.v9){G.v9=1;(G.jobs||[]).forEach(x=>{if((x.state==="open"||x.state==="booked")&&!x.rn&&!x.sub)x.aq=1})}const h=_bJC9(j);if(j.hb&&j.state==="lost")return h.replace("Declined.","Handed back to the customer.");
 const can=(j.state==="open"||j.state==="booked")&&!j.sub&&!j.leg&&(j.date>G.day||(j.date===G.day&&G.phase==="plan"));if(!can)return h;
 return h.replace(/<\/div>\s*$/,`<div class="bbtns"><button type="button" class="gmini" data-a="reneg" data-v="${j.id}">${ic("pen")}${j.aq?"Set your price":"Change price or hand back"}</button></div></div>`)};
function bRenegSheet(id){const j=G.jobs.find(x=>x.id===id);if(!j)return;const C=bCostOf(j),c=bCust(j.c),was=j.pay;let price=was;
 const el=document.createElement("div");el.className="gsheet";
 const draw=()=>{const m=price-C.tot,mp=Math.round(m/price*100);el.innerHTML=`<div class="gsb qsb"><div class="gsh"><b>${esc(j.load)}</b><small>${esc(j.c)} · ${esc(BPL[j.from][0])} → ${esc(BPL[j.to][0])} · agreed at ${gmoney(was)}</small></div>
  ${j.aq?`<p class="small">This price was sent automatically by the old "Quote all" button, before you could review it. Set the price you want: ${esc(j.c)} will accept it, this once, with no hard feelings.</p>`:`<p class="small">${esc(j.c)} accepted your quote, so <b>${gmoney(was)}</b> is now a contract. You can ask to change it, but they don't have to agree.</p>`}
  ${j.rn?`<p class="small">You've already asked once. They won't discuss the price again.</p>`:`<h3 class="gh">New price</h3><div class="qprice"><button type="button" class="gmini" data-p="-50">−50</button><button type="button" class="gmini" data-p="-10">−10</button><b>${gmoney(price)}</b><button type="button" class="gmini" data-p="10">+10</button><button type="button" class="gmini" data-p="50">+50</button></div>
  <p class="qm ${m<0?"neg":m<C.tot*.08?"warnc":"pos"}">Cost ${gmoney(C.tot)} · ${m<0?`loss ${gmoney(-m)}`:`margin ${gmoney(m)} (${mp}%)`}</p>
  <p class="small muted">${j.aq?(price===was?"Change the price, then confirm it.":"They'll accept this price."):price<was?"A lower price: they'll take it.":price>was?"Asking for more after agreeing a price annoys customers. They may say no.":"Change the price to ask."}</p>`}
  <div class="grow2"><button type="button" class="btn ghost" data-hb="1">Hand the job back</button>${j.rn?`<button type="button" class="btn" data-x="1">Close</button>`:`<button type="button" class="btn" data-ok="1" ${price===was?"disabled":""}>${j.aq?"Confirm price":"Ask "+esc(j.c.split(" ")[0])}</button>`}</div>
  <p class="small muted">Handing work back after agreeing to do it costs you goodwill with this customer.</p>
  ${bWhy(["biz","cust"],"Contracts and customers")}</div>`};
 draw();el.addEventListener("click",e=>{const b=e.target.closest("button");if(e.target===el||(b&&b.dataset.x)){el.remove();return}if(!b)return;
  if(b.dataset.p){price=Math.max(5,price+ +b.dataset.p);draw();return}
  if(b.dataset.ok){j.rn=1;el.remove();
   if(j.aq){j.aq=0;j.pay=price;j.q=price;bToast(`${j.c}: ${gmoney(price)} agreed.`)}
   else if(price<was){j.pay=price;c.rel=Math.min(1.15,c.rel+.03);bToast(`${j.c} agreed ${gmoney(price)}.`)}
   else{const p=Math.max(.05,Math.min(.85,(1-(price/was-1)*4)*Math.min(1,c.rel)));c.rel=Math.max(.4,c.rel-.05);
    if(Math.random()<p){j.pay=price;bToast(`${j.c} reluctantly agreed ${gmoney(price)}.`)}else bToast(`${j.c} said no. The agreed ${gmoney(was)} stands.`)}
   bSave();bRender();return}
  if(b.dataset.hb){bConfirm("Hand the job back?",`${j.c} will have to find another haulier at short notice, and will think less of you.`,"Hand it back",()=>{el.remove();j.state="lost";j.a=null;j.lostBy=0;j.hb=1;c.rel=Math.max(.4,c.rel-.15);bToast("Job handed back.");bSave();bRender()})}});
 document.body.appendChild(el);setTimeout(()=>el.classList.add("on"),320)}
const _bAct9b=bActPlus;bActPlus=function(a,v){if(a==="reneg"){bRenegSheet(+v);return 1}return _bAct9b(a,v)};
// Driver CPC: course offers to check before booking (approved? International or National? long enough? already done?)
const BCPV={ok:["Wessex Driver Training","Midshires Transport Academy","Northgate Skills Centre","Pennine Fleet Training","Severn Road Skills"],bad:["QuickCPC Online","DriveSafe Webinars","FastTrack Driver Courses"]};
function bRng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function bCpcOffers(d){const r=bRng(d.id*7919+bWeek()*131+3),pk=a=>a[Math.floor(r()*a.length)],ci=()=>Math.floor(r()*BCOURSES.length),num=p=>p+String(1000+Math.floor(r()*8999)).padStart(5,"0");
 const mk=ty=>{const c=ci();if(ty==="int")return{ty,c,p:pk(BCPV.ok),h:7,cost:70+Math.round(r()*8)*5,ac:num("AC0"),cn:num("C"),claim:"International Driver CPC · 7 hours, one day"};
  if(ty==="nat")return{ty,c,p:pk(BCPV.ok),h:3.5,cost:45+Math.round(r()*4)*5,ac:num("AC0"),cn:num("C"),claim:"Driver CPC · half a day, back on the road by lunch"};
  return{ty:"bad",c,p:pk(BCPV.bad),h:r()<.5?7:2,cost:30+Math.round(r()*4)*5,claim:r()<.5?"Counts towards your CPC*  · certificate included":"CPC-style refresher · fully online"}};
 const o=[mk("int"),mk(r()<.5?"nat":"bad"),mk(r()<.55?"int":r()<.5?"nat":"bad")];
 for(let i=o.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return o}
function bCpcVerdict(d,o){if(o.ty==="bad")return["r","Not on DVSA's course finder. It isn't an approved Driver CPC course, so the hours won't count."];
 if((d.crsT||[]).includes(o.c))return["r",`Approved, but ${d.n} has already done this course in this 5-year period. It won't count twice.`];
 if(o.ty==="nat")return["a",`Approved National course, 3 h 30 (centre ${o.ac}, course ${o.cn}). Counts, but any National hours make the next card valid in the UK only.`];
 return["g",`Approved International course, 7 h (centre ${o.ac}, course ${o.cn}). Counts in the UK and the EU.`]}
bTScpc=function(){const w=bWeek();G.cck=G.cck||{};
 return `<h2>Driver CPC</h2><p class="muted">35 hours of periodic training every 5 years, only on DVSA-approved courses. International courses are at least 7 hours; National ones at least 3 h 30, but they make the card valid in the UK only. The same course can't count twice in the 5 years. Check each course on DVSA's course finder before you book.</p>
 ${G.drv.map(d=>{const off=bCpcOffers(d);return `<div class="gform"><div class="gfh"><b>${esc(d.n)}</b><small>Card valid to ${bfd(d.cpcExp*7)}${d.cpcUK?" · <b>UK only</b>":""} · ${d.cpch} of 35 hours done for the next one${d.natH?` (${d.natH} h National)`:""}</small></div><div class="cbar"><i style="width:${Math.min(100,d.cpch/35*100)}%"></i></div>
  ${(d.crsT||[]).length?`<p class="small muted">Done this period: ${d.crsT.map(i=>esc(BCOURSES[i])).join(", ")}</p>`:""}
  ${d.off?`<p class="small pos">On a course today.</p>`:G.phase!=="plan"?`<p class="small muted">Book courses at the start of a day.</p>`:`<div class="ccl">${off.map((o,i)=>{const key=`${d.id}-${w}-${i}`,ck=G.cck[key],v=ck&&bCpcVerdict(d,o);
   return `<div class="cco"><div class="ccr"><div><b>${esc(BCOURSES[o.c])}</b><small>${esc(o.p)} · ${o.h===3.5?"3 h 30":o.h+" h"} · £${o.cost}</small><small class="ccl2">“${esc(o.claim)}”</small></div></div>
   ${v?`<p class="ccv ${v[0]}">${ic(v[0]==="g"?"check":"alert")}<span>${esc(v[1])}</span></p>`:""}
   <div class="bbtns">${ck?"":`<button type="button" class="gmini" data-a="cpck" data-v="${d.id}|${i}">${ic("search")}Check DVSA's course finder</button>`}<button type="button" class="gmini" data-a="cpcb2" data-v="${d.id}|${i}">${ic("cal")}Book · £${o.cost}</button></div></div>`}).join("")}</div>`}</div>`}).join("")}
 ${bWhy(["drv"],"Driver CPC rules")}<button type="button" class="btn wide" data-a="tsx">Done</button>`};
const _bAct9c=bActPlus;bActPlus=function(a,v){
 if(a==="cpck"){const[di,i]=String(v).split("|");G.cck=G.cck||{};G.cck[`${di}-${bWeek()}-${i}`]=1;bSave();bRender();return 1}
 if(a==="cpcb2"){const[di,i]=String(v).split("|"),d=bDrv(+di),o=bCpcOffers(d)[+i],vd=bCpcVerdict(d,o);
  d.off=1;G.jobs.forEach(j=>{if(j.a&&j.a.d===d.id&&j.date===G.day)j.a=null});bPay(-o.cost,`Driver CPC course, ${d.n}`,"staff");
  if(vd[0]==="r"){G.cpcW=(G.cpcW||0)+1;bToast(o.ty==="bad"?`${d.n}'s day was wasted: not an approved course, so no hours.`:`No hours: ${d.n} had already done that course.`)}
  else{d.crsT=d.crsT||[];d.crsT.push(o.c);if(o.ty==="nat")d.natH=(d.natH||0)+3.5;d.cpch=Math.min(35,d.cpch+o.h);
   if(d.cpch>=35){d.cpcExp=Math.max(d.cpcExp,bWeek())+260;d.cpch=0;d.crsT=[];d.cpcUK=d.natH?1:0;d.natH=0;bToast(`${d.n} has 35 hours: new card${d.cpcUK?", valid in the UK only":""}.`)}
   else bToast(`${d.n} booked: ${o.h===3.5?"3 h 30":"7 h"} towards the 35.`)}
  bSave();bRender();return 1}
 return _bAct9c(a,v)};
// a UK-only Driver CPC card can't be used on international work
const _bWarn9=bWarn;bWarn=function(d,p){const W=_bWarn9(d,p);if(p&&d.cpcUK&&p.js.some(j=>j.sp==="intl"))W.push(["r",`${d.n}'s Driver CPC card is valid in the UK only: no international work`]);return W};
// Office reminders on the phone: a nudge when compliance work is due soon or overdue. On by default; switch off in Grow.
function bRemind(){if(G.remOff||!G.drv||!G.drv.length)return;G.remS=G.remS||{};const out=[];
 bCal().forEach(x=>{const left=x.d-G.day,key=x.t+"|"+x.w;if(left>7)return;const st=left<0?"o":left<=2?"s":"w";if(G.remS[key]&&G.remS[key][0]===x.d&&G.remS[key][1]<=st)return;
  if(G.remS[key]&&G.remS[key][0]===x.d&&st==="w")return;G.remS[key]=[x.d,st];out.push(`${x.t} · ${x.w}: ${left<0?`overdue since ${bfds(x.d)}`:left===0?"due today":`due ${bfds(x.d)} (${left} day${left>1?"s":""})`}`)});
 try{if(bDow(G.day)===1&&bLastWeekRecs().length&&!G.did.anal&&G.remS.anal!==bWeek()){G.remS.anal=bWeek();out.push("Tachograph analysis: last week's records are in. Check them and debrief drivers this week.")}}catch(e){}
 if(out.length)bMsg("Office reminders",(out.length>1?"Coming up:\n• ":"")+out.slice(0,6).join("\n• ")+(out.length>6?`\n• and ${out.length-6} more in Fleet › Checks and dates`:"")+"\n\nSee the Office and Fleet tabs. Turn these reminders off in Settings.",null,"rem")}
const _bMor9=bMorning;bMorning=function(){_bMor9();try{bRemind()}catch(e){console.error(e)}};
const _bGrow9=bGrow;bGrow=function(){return _bGrow9()+`<h3 class="gh">Reminders</h3><div class="gform"><div class="gfh"><b>Office reminders on the phone</b><small>A message each morning when inspections, downloads, licence checks and other dates are due within 7 days or overdue. Handy while you learn; switch off when you'd rather keep track yourself.</small></div><div class="seg2"><button type="button" class="${G.remOff?"":"on"}" data-a="remset" data-v="1">On</button><button type="button" class="${G.remOff?"on":""}" data-a="remset" data-v="0">Off</button></div></div>`};
const _bAct9d=bActPlus;bActPlus=function(a,v){if(a==="remset"){G.remOff=v==="0"?1:0;if(!G.remOff){G.remS={};bRemind()}bToast(G.remOff?"Reminders off.":"Reminders on.");bSave();bRender();return 1}return _bAct9d(a,v)};

// section bar: long tabs get a sticky row of their sub-headings; tap one to jump straight there
document.addEventListener("click",e=>{const sm=e.target.closest&&e.target.closest("details.bveh>summary");if(!sm||!G)return;const d=sm.parentElement,k=isNaN(+d.dataset.vx)?d.dataset.vx:+d.dataset.vx;setTimeout(()=>{G.vx=G.vx||{};G.vx[k]=d.open},0)},true);
// sections that share a chip (fewer, clearer chips); "-" moves a section out (Grow's settings go to the Settings sheet)
const BSUBG={grow:{"Achievements":"Your firm","The road to ten lorries":"Your firm","Rivals":"Work","Contracts":"Work","Your licence":"Licence","Licence changes":"Licence","Insurance":"Licence","Get a lorry":"Fleet and staff","Recruit":"Fleet and staff","Agency drivers":"Fleet and staff","Game":"-","Reminders":"-"},
 money:{"Cash-flow forecast":"Cash","Money owed to you":"Cash","Bank statement":"Cash","Profit and loss":"Profit","Your real costs":"Profit","Rate card":"Prices","VAT":"VAT"},
 fleet:{"Lorries":"Lorries","Trailers and tail lifts":"Lorries","London and clean air zones":"Lorries","Drivers":"Drivers","Coming up: next 8 weeks":"Checks","Daily walkaround checks":"Checks","Open defects":"Checks"}};
const BSUBL={"Trailers and tail lifts":"Trailers","London and clean air zones":"London and CAZ","Coming up: next 8 weeks":"Due dates","Daily walkaround checks":"Walkarounds","Open defects":"Defects","Licence and policies":"Licence","Cash-flow forecast":"Cash flow","Money owed to you":"Owed to you","Bank statement":"Bank","Undertakings on your licence":"Undertakings","The road to ten lorries":"Goals","Your real costs":"Real costs","Profit and loss":"Profit and loss"};
function bJumpBar(){if(typeof BNAVT!=="undefined")return;const el=bEl&&bEl();if(!el||!G||G.ts||G.stage==="setup"||G.over||!["office","fleet","money","grow"].includes(G.tab))return;const pn=el.querySelector(".gpanel");if(!pn)return;
 const kids=[...pn.children],groups=[];{const f=kids[0];if(f&&!f.matches("h3.gh")){const ov=document.createElement("h3");ov.className="gh";ov.dataset.syn=1;ov.textContent=G.tab==="grow"?"Your firm":"Overview";f.before(ov);kids.unshift(ov)}}
 kids.forEach(k=>{if(k.matches("h3.gh")){const n=(k.childNodes[0]&&k.childNodes[0].textContent||k.textContent).trim(),gn=(BSUBG[G.tab]||{})[n];
  if(gn==="-"){k.remove();groups.push({skip:1,els:[]});return}
  const last=groups[groups.length-1],into=gn&&groups.find(g=>g.n===gn);
  if(into){into.els.push(k);into.merged=1;groups.push({alias:into,els:into.els});return}
  groups.push({h:k,n:gn||BSUBL[n]||n,els:[]})}else if(groups.length){const g=groups[groups.length-1];if(g.skip)k.remove();else g.els.push(k)}});
 for(let i=groups.length-1;i>=0;i--)if(groups[i].skip||groups[i].alias)groups.splice(i,1);
 if(groups.length<2)return;G.sub=G.sub||{};const key=G.tab;let cur=groups.findIndex(g=>g.n===G.sub[key]);if(cur<0)cur=0;
 groups.forEach((g,i)=>{const on=i===cur;g.h.style.display="none";g.els.forEach(e=>e.style.display=on?"":"none")});groups.forEach((g,i)=>{if(!g.merged)return;g.els.forEach(e=>{if(e.matches("h3.gh"))e.classList.add("ghsub")});if(!g.h.dataset.syn){g.h.classList.add("ghsub");g.h.style.display=i===cur?"":"none"}});
 const bar=document.createElement("nav");bar.className="gsubt";bar.setAttribute("aria-label","Sections");
 groups.forEach((g,i)=>{const b=document.createElement("button");b.type="button";b.className=i===cur?"on":"";const alert=g.els.some(e=>e.matches(".bad")||e.querySelector("em.bad,.gl.bad,.crow.bad"));
  b.innerHTML=`${esc(g.n)}${alert&&i!==cur?'<i class="gdot"></i>':""}`;b.addEventListener("click",ev=>{ev.stopPropagation();if(i===cur)return;G.sub[key]=g.n;bSave();BSUBX=bar.scrollLeft;bRender();scrollTo(0,0)});bar.appendChild(b)});
 {let at=pn;while(at.previousElementSibling&&at.previousElementSibling.matches(".coach,.gtip,.gnote"))at=at.previousElementSibling;at.before(bar)}const on=bar.querySelector(".on");bar.scrollLeft=BSUBX!=null?BSUBX:0;BSUBX=null;if(on){const r=on.offsetLeft+on.offsetWidth-bar.clientWidth+24,l=on.offsetLeft-16;if(bar.scrollLeft<r)bar.scrollLeft=r;if(bar.scrollLeft>l)bar.scrollLeft=Math.max(0,l)}}
let BSUBX=null;
const _bRender9=bRender;bRender=function(){_bRender9();try{bJumpBar()}catch(e){console.error(e)}};
