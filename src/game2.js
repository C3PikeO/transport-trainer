// ---------- Transport Boss: hands-on TM desk tasks ----------
// Real standards used: EU/assimilated drivers' hours (4h30 then 45 min break, 15+30 split, 9/10 h daily driving, 11 h (9 reduced) daily rest),
// downloads (card 28 days, VU 90 days), DVLA licence record (entitlements, endorsement codes, lorry entitlement renewed with a D4 from 45),
// tachograph card renewal (apply at least 15 working days before expiry), HGV brake test minimums (service 50%, secondary 25%, parking 16%),
// HGV tread 1 mm across 3/4 of the breadth, no tyre over 10 years on a front steered axle, Driver CPC 35 h in 7 h courses.
const GD0=new Date(2027,0,4);
const gDate=(wk,day=0)=>{const d=new Date(GD0);d.setDate(d.getDate()+(wk-1)*7+day);return d};
const gfd=d=>d.toLocaleDateString("en-GB",{day:"2-digit",month:"2-digit",year:"numeric"});
const gfds=d=>d.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});
const ghm=h=>{const m=Math.round(h*60);return String(Math.floor(m/60)%24).padStart(2,"0")+":"+String(m%60).padStart(2,"0")};
const gdur=h=>{const m=Math.round(h*60);return Math.floor(m/60)+" h "+String(m%60).padStart(2,"0")};
const GTY={drive:["Driving","var(--blue)"],work:["Other work","#d98a00"],avail:["Availability","var(--purple)"],brk:["Break","var(--green)"]};
const GINF={brk:"Over 4 h 30 driving without a 45-minute break",daily:"Over the daily driving limit",rest:"Daily rest too short"};
function gCan(d,c){const x=(d.lic.cats.find(e=>e[0]===c)||[])[1];return x!=null&&x>=G.wk}
// ---------- tachograph data for last week ----------
function gDay(D,o){
 let t=o.early?5.75:6+gri(0,4)*.25;const s=[[t,t+.25,"work"]];t+=.25;let rem=D,first=true;
 while(rem>.01){
  if(o.split&&first&&rem>4.3){s.push([t,t+2,"drive"]);t+=2;s.push([t,t+.25,"brk"]);t+=.25;s.push([t,t+2.25,"drive"]);t+=2.25;rem-=4.25;s.push([t,t+.5,"brk"]);t+=.5;s.push([t,t+.75,"work"]);t+=.75;first=false;continue}
  const c=first&&o.brk?Math.min(rem,4.84):Math.min(rem,4.5);s.push([t,t+c,"drive"]);t+=c;rem-=c;first=false;
  if(rem>.01){s.push([t,t+.75,"brk"]);t+=.75;s.push([t,t+.75,"work"]);t+=.75}
 }
 s.push([t,t+.5,"work"]);t+=.5;if(o.late&&t<21.75){s.push([t,21.75,"avail"]);t=21.75}
 return s;
}
function gTachoGen(d,hours,longest){
 if(hours<=0)return null;const nd=Math.min(5,Math.max(1,Math.ceil(hours/8.6))),days=[],inf=[];
 let per=Array(nd).fill(0);let left=hours;
 if(longest>9){per[0]=longest;left-=longest}
 for(let i=0;i<nd;i++){if(per[i])continue;const n=per.filter(x=>!x).length;per[i]=Math.min(9,Math.round(left/n*4)/4);left-=per[i]}
 if(left>0.01)per[per.length-1]+=left;
 per=shuffle(per);
 const opts=per.map(()=>({}));const r=Math.random();
 const inj=[];if(r<.55)inj.push(gpick(["brk","rest","brk","daily"]));if(r<.15)inj.push(gpick(["brk","rest"]));
 inj.forEach(k=>{const i=gri(0,nd-1);if(k==="brk"&&per[i]>4.9)opts[i].brk=1;else if(k==="rest"&&i<nd-1){opts[i].late=1;opts[i+1].early=1}else if(k==="daily"&&per[i]<=9){per[i]=gpick([10.5,10.75,11])}});
 const trap=gri(0,nd-1);if(!opts[trap].brk&&per[trap]>4.4)opts[trap].split=1;
 per.forEach((D,i)=>{days.push({dt:+gDate(G.wk,i),d:D,s:gDay(D,opts[i])})});
 const tens=[];days.forEach((x,i)=>{
  const end=x.s[x.s.length-1][1],nxt=days[i+1];if(nxt){const rest=24-end+nxt.s[0][0];x.rest=rest;if(rest<9)inf.push({day:i,k:"rest"})}
  let run=0,bad=0,part=0;for(const g of x.s){const l=g[1]-g[0];if(g[2]==="drive"){run+=l;if(run>4.51)bad=1}else if(g[2]==="brk"){if(l>=.74||(part&&l>=.49)){run=0;part=0}else if(l>=.24)part=1}}
  if(bad)inf.push({day:i,k:"brk"});
  if(x.d>10.01)inf.push({day:i,k:"daily"});else if(x.d>9.01)tens.push(i);
 });
 if(tens.length>2)tens.slice(2).forEach(i=>inf.push({day:i,k:"daily"}));
 return{id:d.id,n:d.n,wk:G.wk,days,inf};
}
// ---------- defect reports ----------
const GDEF=[
 ["Nearside rear marker lamp not working","fix",15,"Every obligatory lamp must work. A quick bulb change, but it's done before the lorry is used."],
 ["Crack across the windscreen in the driver's line of sight","fix",600,"Damage in the driver's view makes the vehicle unroadworthy. Replace it before use."],
 ["Tyre cut about 30 mm long, cords showing, axle 2 offside","fix",450,"Exposed cords make a tyre unroadworthy. Off the road until it's replaced."],
 ["Audible air leak from the brake system when parked","fix",250,"An air leak affects the brakes. Off the road until it's repaired."],
 ["Scuff on the rear nearside body panel","ok",0,"Cosmetic. It doesn't affect roadworthiness: record it and carry on."],
 ["Driver's seat cover torn","ok",0,"Not a roadworthiness defect. Record it and fix it when convenient."],
 ["Wheel nut indicators on axle 1 nearside have moved","fix",60,"Moved indicators can mean loose nuts. Check and re-torque before use."],
 ["Spray suppression flap missing, rear offside","fix",80,"Spray suppression is required on lorries over 12 tonnes. Fit a new flap before use."],
 ["Tread about 5 mm, wearing evenly on all tyres","ok",0,"Well above the 1 mm legal minimum. Nothing to do yet."],
 ["Horn not working","fix",40,"The horn must work. Fix it before use."],
 ["Nearside wide-angle mirror glass cracked","fix",90,"Required mirrors must give a clear view. Replace the glass before use."],
 ["Cab interior light not working","ok",0,"Not a roadworthiness item. Record it and fix it at the next service."],
 ["Offside indicator flashing fast (bulb out)","fix",15,"A failed indicator is a defect. Replace the bulb before use."],
 ["Rear number plate cracked and hard to read","fix",40,"Plates must be readable. Replace it before use."]
];
function gDefGen(){const used=[...new Set(G.jobs.filter(j=>j.a).map(j=>j.a.v))];if(!used.length)return[];
 const n=gri(1,3),pool=shuffle(GDEF.map((x,i)=>i)).slice(0,n);return pool.map(i=>{const v=gpick(used),dr=G.jobs.find(j=>j.a&&j.a.v===v);return{i,v,d:dr?dr.a.d:null,day:gri(0,4),c:null}})}
// ---------- safety inspection report ----------
function gPmiGen(v){
 const fail=Math.random()<.45,old=v.age>=12;let svc=gri(52,64),sec=gri(28,42),park=gri(18,26);
 const pos=v.t==="artic"?["1 NS","1 OS","2 NS","2 OS","3 NS","3 OS"]:v.t==="r26"?["1 NS","1 OS","2 NS","2 OS","3 NS","3 OS"]:["1 NS","1 OS","2 NS","2 OS"];
 const yr=2027-gri(1,4);const ty=pos.map(p=>({p,mm:+(gri(30,120)/10).toFixed(1),dot:String(gri(10,48)).padStart(2,"0")+String(yr).slice(2)}));
 const notes=[["Lamps and reflectors","Satisfactory",0],["Steering and suspension","Satisfactory",0],["Wheel nuts torqued and indicators fitted","Yes",0],["Exhaust and smoke","Satisfactory",0],["Seat belts","Satisfactory",0]];
 const faults=[];
 if(fail){const k=gpick(["svc","park","sec","tread","age","note"]);
  if(k==="svc")svc=gri(44,49);if(k==="park")park=gri(12,15);if(k==="sec")sec=gri(19,24);
  if(k==="tread"){const t=gpick(ty.slice(2));t.mm=+(gri(5,9)/10).toFixed(1)}
  if(k==="age"||(old&&Math.random()<.5)){ty[gri(0,1)].dot=String(gri(10,48)).padStart(2,"0")+String(2027-gri(11,13)).slice(2)}
  if(k==="note")notes[1]=["Steering and suspension","Leaf spring cracked, axle 1 nearside. Parts on order: NOT rectified",1];
 }
 return{v:v.id,svc,sec,park,ty,notes,fl:{},done:0};
}
function gPmiTruth(r){const t={};if(r.svc<50)t.svc=1;if(r.sec<25)t.sec=1;if(r.park<16)t.park=1;
 r.ty.forEach((x,i)=>{const y=2000+ +x.dot.slice(2),age=2027-y;if(x.mm<1)t["t"+i]=1;if(i<2&&age>10)t["t"+i]=1});r.notes.forEach((n,i)=>{if(n[2])t["n"+i]=1});return t}
// ---------- desk ----------
function gDue(last,days){const since=(G.wk-last)*7;return{since,cls:since>days?"bad":since>=days-7?"warn":"",txt:since>days?`${since} days: overdue`:`${since} days ago`}}
function gDeskRow(k,ttl,sub,stat,cls,btn){const done=G.did[k];return `<div class="gtask ${done?"done":""}"><div><b>${esc(ttl)}</b><small>${sub}</small>${stat?`<small class="gl ${cls||""}">${stat}</small>`:""}</div>${done?`<span class="gdone">${ic("check")}Done</span>`:`<button type="button" class="btn line sm" data-a="ts" data-v="${k}">${btn||"Open"}</button>`}</div>`}
function gDesk2(){
 const cardL=Math.min(...G.drv.map(d=>d.card)),vuL=Math.min(...G.veh.map(v=>v.vu)),chkL=Math.min(...G.drv.map(d=>d.chk));
 const c=gDue(cardL,28),u=gDue(vuL,90),l=gDue(chkL,91),nDef=(G.defs||[]).filter(x=>x.c==null).length,an=G.tacho&&G.tacho.filter(Boolean).length;
 return `<div class="gnote">${ic("info")}<span>Today is <b>${gfds(gDate(G.wk))}</b>. These are the real jobs a transport manager does. Nothing happens unless you do it.</span></div>
 <h3 class="gh">This week</h3>
 ${gDeskRow("defs","Driver defect reports",nDef?`${nDef} new report${nDef>1?"s":""} from last week's walkaround checks.`:"No new reports.",nDef?"Needs a decision":"",nDef?"warn":"",nDef?"Review":"View")}
 ${gDeskRow("anal","Tachograph analysis",an?`Last week's data for ${an} driver${an>1?"s":""}. Find the infringements, then debrief.`:"No driving data from last week.",G.did.anal?"":(an?"Not started":""),"warn")}
 <h3 class="gh">Downloads</h3>
 ${gDeskRow("cards","Download driver cards","Legal maximum: every 28 days.",`Oldest download ${c.txt}`,c.cls,"Download")}
 ${gDeskRow("vu","Download vehicle units","Legal maximum: every 90 days.",`Oldest download ${u.txt}`,u.cls,"Download")}
 <h3 class="gh">Drivers</h3>
 ${gDeskRow("chk","DVLA licence checks","Every 3 months; more often for drivers with points or new starters.",`Oldest check ${l.txt}`,l.cls,"Check")}
 ${gDeskRow("cpc","Driver CPC records","35 hours of periodic training every 5 years.",G.drv.filter(d=>d.cpch<35).map(d=>`${esc(d.n)}: ${d.cpch}/35 h, card expires ${gfd(gDate(d.cpc+1))}`).join("<br>"),G.drv.some(d=>d.cpch<35&&d.cpc-G.wk<3)?"bad":"","Open")}
 <h3 class="gh">Vehicles</h3>${G.veh.map(v=>{const iv=gInt(v),since=(G.wk-v.insp),cls=since>iv?"bad":since>=iv-1?"warn":"";
  return gDeskRow("pmi"+v.id,`Safety inspection: ${v.reg}`,`${GV[v.t].n}, ${v.age} years old. Maintenance plan: every ${iv} weeks.`,`Last inspected ${since} week${since===1?"":"s"} ago (${gfd(gDate(v.insp))})${since>iv?": overdue":""}`,cls,"Book · £180")
  +gDeskRow("mot"+v.id,`Annual test: ${v.reg}`,"Book it at an authorised testing facility before the certificate runs out.",`Certificate expires ${gfd(gDate(v.test+1,-1))}`,v.test-G.wk<2?"bad":v.test-G.wk<5?"warn":"","Book")}).join("")}`}
// ---------- task screens ----------
function gTS(){const t=G.ts,back=`<button type="button" class="gback" data-a="tsx">${ic("left")}TM desk</button>`;
 const f={defs:gTSdefs,anal:gTSanal,cards:gTScards,vu:gTSvu,chk:gTSchk,cpc:gTScpc,pmi:gTSpmi,mot:gTSmot}[t.k];
 return `${gHud()}<div class="gts">${back}${f(t)}</div>`}
function gTSdefs(t){const L=G.defs||[];
 if(!L.length)return `<h2>Driver defect reports</h2><div class="gempty">${ic("check")}<b>No reports this week</b><span>Nil reports came back from every walkaround check.</span></div>`;
 return `<h2>Driver defect reports</h2><p class="muted">Each driver checked the vehicle before use and wrote down what they found. Decide: is it roadworthy?</p>
 ${L.map((x,i)=>{const D=GDEF[x.i],v=gVeh(x.v),d=x.d&&gDrv(x.d);return `<div class="gform"><div class="gfh"><b>Vehicle defect report</b><small>${esc(v?v.reg:"")} · ${gfds(gDate(G.wk-1,x.day))} · ${esc(d?d.n:"Driver")}</small></div>
  <p class="gdef">${ic("alert")}${esc(D[0])}</p>
  ${x.c==null?`<div class="grow2"><button type="button" class="btn line sm" data-a="def" data-v="${i}:ok">Roadworthy: record it</button><button type="button" class="btn bad sm" data-a="def" data-v="${i}:fix">Not roadworthy: fix first</button></div>`:
  `<div class="gout ${x.c===D[1]?"ok":"bad"}"><b>${ic(x.c===D[1]?"check":"x")}${x.c===D[1]?"Correct":"Not quite"}</b><p>${esc(D[3])}</p>${x.c==="fix"?`<p class="small">Repair cost ${gmoney(D[2]||50)}. Rectification signed off on the report.</p>`:""}</div>`}</div>`}).join("")}
 ${L.every(x=>x.c!=null)?`<button type="button" class="btn wide" data-a="tsdone" data-v="defs">Done</button>`:""}`}
function gBar(day,i,sel){const segs=day.s.map(g=>`<i style="left:${g[0]/24*100}%;width:${(g[1]-g[0])/24*100}%;background:${GTY[g[2]][1]}${g[2]==="drive"?"":";height:55%;top:22.5%"}"></i>`).join("");
 return `<div class="tbar">${segs}</div>`}
function gTSanal(t){const T2=(G.tacho||[]).filter(Boolean);
 if(!T2.length)return `<h2>Tachograph analysis</h2><div class="gempty">${ic("info")}<b>No data</b><span>Nobody drove last week.</span></div>`;
 const di=t.d||0,rec=T2[di],marks=t.m||{},res=t.res;
 const tabs=`<div class="gtabs">${T2.map((r,i)=>`<button type="button" data-a="anald" data-v="${i}" class="${i===di?"on":""}">${esc(r.n)}</button>`).join("")}</div>`;
 const rows=rec.days.map((day,i)=>{const key=rec.id+":"+i,m=marks[key],open=t.o===key;const truth=rec.inf.filter(x=>x.day===i).map(x=>x.k);
  const fb=res?(truth.length?(truth.includes(m)?["ok","Found: "+GINF[m]]:["bad","Missed: "+truth.map(k=>GINF[k]).join("; ")]):(m&&m!=="none"?["mid","No infringement here"]:["ok","Clean"])):null;
  return `<div class="tday ${open?"open":""}"><button type="button" class="tdh" data-a="ando" data-v="${key}"><span><b>${gfds(new Date(day.dt))}</b><small>Driving ${gdur(day.d)}</small></span>${m&&m!=="none"?`<em class="tflag">${ic("alert")}Flagged</em>`:""}${ic("arrow")}</button>
  <div class="tax"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>${gBar(day)}
  ${open?`<div class="tdet"><table>${day.s.map(g=>`<tr><td>${ghm(g[0])}–${ghm(g[1])}</td><td><i style="background:${GTY[g[2]][1]}"></i>${GTY[g[2]][0]}</td><td>${gdur(g[1]-g[0])}</td></tr>`).join("")}</table>
   ${day.rest!=null?`<p class="small">Rest until the next shift: <b>${gdur(day.rest)}</b></p>`:""}
   ${res?"":`<div class="tpick">${[["none","No infringement"],["brk","Break"],["daily","Daily driving"],["rest","Daily rest"]].map(o=>`<button type="button" data-a="anm" data-v="${key}|${o[0]}" class="${(m||"none")===o[0]?"on":""}">${o[1]}</button>`).join("")}</div>`}</div>`:""}
  ${fb?`<p class="tfb ${fb[0]}">${esc(fb[1])}</p>`:""}</div>`}).join("");
 return `<h2>Tachograph analysis</h2><p class="muted">Week of ${gfds(new Date(rec.days[0].dt))}. Tap a day to see each activity. Flag any day with an infringement.</p>
 <div class="tleg">${Object.values(GTY).map(x=>`<span><i style="background:${x[1]}"></i>${x[0]}</span>`).join("")}<span><i style="background:var(--soft)"></i>Rest</span></div>${tabs}${rows}
 ${res?`<div class="gout ${res.miss?"bad":"ok"}"><b>${ic(res.miss?"alert":"check")}${res.found} found · ${res.miss} missed · ${res.wrong} wrongly flagged</b><p>${res.miss?"Missed infringements stay on the record. DVSA can check the last 28 days at the roadside.":"Every infringement found. Each driver signs a debrief and you keep the record: evidence your systems work."}</p></div>
 <button type="button" class="btn wide" data-a="tsdone" data-v="anal">Debrief drivers and file the records</button>`:`<button type="button" class="btn wide" data-a="ansub">Submit analysis</button>`}`}
function gTScards(t){const r=t.run;
 return `<h2>Download driver cards</h2><p class="muted">Insert each card into the download unit. Files are kept for 12 months.</p>
 ${G.drv.map(d=>{const s=(G.wk-d.card)*7,exp=d.tc-G.wk;return `<div class="gform"><div class="gfh"><b>${esc(d.n)}</b><small>Last download ${gfd(gDate(d.card))} · <span class="${s>28?"neg":""}">${s} days ago</span></small></div>
  <p class="small">Tachograph card expires ${gfd(gDate(d.tc))}${exp<=4&&!d.tcr?` · <b class="neg">renew now: apply at least 15 working days before expiry</b>`:d.tcr?" · renewal applied for":""}</p>
  ${exp<=4&&!d.tcr?`<button type="button" class="gmini" data-a="tcr" data-v="${d.id}">${ic("doc")}Tell ${esc(d.n)} to apply for a new card</button>`:""}</div>`}).join("")}
 ${r?`<div class="gform"><div class="gfh"><b>Download complete</b></div><ul class="gfile">${G.drv.map(d=>`<li>${ic("doc")}C_${gDate(G.wk).toISOString().slice(0,10).replace(/-/g,"")}_${esc(d.n.toUpperCase())}.DDD</li>`).join("")}</ul></div><button type="button" class="btn wide" data-a="tsdone" data-v="cards">Done</button>`:
 `<button type="button" class="btn wide" data-a="dlc">${ic("doc")}Download all ${G.drv.length} cards</button>`}`}
function gTSvu(t){const g=(G.gaps||[])[0];
 return `<h2>Download vehicle units</h2><p class="muted">Insert the company card into each tachograph to download it.</p>
 ${G.veh.map(v=>`<div class="gform"><div class="gfh"><b>${esc(v.reg)}</b><small>${esc(GV[v.t].n)} · last download ${gfd(gDate(v.vu))} · <span class="${(G.wk-v.vu)*7>90?"neg":""}">${(G.wk-v.vu)*7} days ago</span></small></div></div>`).join("")}
 ${!t.run?`<button type="button" class="btn wide" data-a="dlv">${ic("doc")}Download all</button>`:
 g?`<div class="gform warnf"><div class="gfh"><b>Report: driving without a card</b><small>${esc(gVeh(g.v).reg)} · ${gfds(new Date(g.dt))} · ${ghm(g.f)}–${ghm(g.f+g.h)} (${gdur(g.h)})</small></div>
  ${t.who==null?`<p class="small">Who was driving? Check last week's job sheet.</p><div class="tpick">${G.drv.map(d=>`<button type="button" data-a="gapw" data-v="${d.id}">${esc(d.n)}</button>`).join("")}</div>`:
  t.act==null?`<p class="small ${t.who===g.d?"pos":"neg"}">${t.who===g.d?"Right: they were rostered on that lorry that day.":"No: the job sheet shows "+esc(gDrv(g.d).n)+" on that lorry."}</p><p class="small">What now?</p><div class="gopts">${[["Interview them, get a written explanation and a manual record, and record the infringement",1],["Ignore it, the job got done",0],["Sack them on the spot",0]].map((o,i)=>`<button type="button" class="gopt" data-a="gapa" data-v="${i}">${o[0]}</button>`).join("")}</div>`:
  `<div class="gout ${t.act===0?"ok":"bad"}"><b>${ic(t.act===0?"check":"x")}${t.act===0?"Correct":"Not the right response"}</b><p>Driving without a card is a serious infringement. Investigate, get a written explanation, keep the evidence, and use a fair disciplinary process.</p></div><button type="button" class="btn wide" data-a="tsdone" data-v="vu">Done</button>`}</div>`:
 `<div class="gok">${ic("check")}<span>All units downloaded. No unaccounted driving found.</span></div><button type="button" class="btn wide" data-a="tsdone" data-v="vu">Done</button>`}`}
function gLicCard(d){const now=G.wk,cats=d.lic.cats,pts=d.lic.pts,tot=pts.reduce((a,p)=>a+p[2],0);
 return `<div class="dvla"><div class="dvh"><span>DVLA</span><b>View driving licence</b></div><div class="dvb"><p><b>${esc(d.full)}</b><br><small>Licence status: Valid · Photocard expires ${gfd(gDate(d.lic.photo))}</small></p>
 <table><tr><th>Category</th><th>Valid from</th><th>Valid to</th></tr>${[["B","02/2006","n"]].concat(cats.map(c=>[c[0]==="CE"?"C+E":c[0],c[2],c[1]])).map(c=>`<tr><td><b>${c[0]}</b></td><td>${c[1]}</td><td class="${typeof c[2]==="number"&&c[2]<=now+8?(c[2]<now?"neg":"warnc"):""}">${typeof c[2]==="number"?gfd(gDate(c[2]+1,-1)):"2060"}</td></tr>`).join("")}</table>
 <p class="small"><b>Penalty points: ${tot}</b></p>${pts.length?`<table><tr><th>Code</th><th>Offence date</th><th>Points</th></tr>${pts.map(p=>`<tr><td><b>${p[0]}</b></td><td>${p[1]}</td><td>${p[2]}</td></tr>`).join("")}</table>`:`<p class="small muted">No endorsements.</p>`}</div></div>`}
function gTSchk(t){const di=t.d||0,d=G.drv[di],ans=(t.a||{})[d.id];
 const truthC=gCan(d,"CE")?"ce":gCan(d,"C")?"c":"none",soon=d.lic.cats.some(c=>c[1]>=G.wk&&c[1]-G.wk<=8),pts=d.lic.pts.reduce((a,p)=>a+p[2],0);
 return `<h2>DVLA licence checks</h2><p class="muted">Each driver gave you a check code (valid 21 days). Read the record and decide.</p>
 <div class="gtabs">${G.drv.map((x,i)=>`<button type="button" data-a="chkd" data-v="${i}" class="${i===di?"on":""}">${esc(x.n)}${(t.a||{})[x.id]?" ✓":""}</button>`).join("")}</div>${gLicCard(d)}
 ${!ans?`<p class="small"><b>What can ${esc(d.n)} drive for you today?</b></p><div class="tpick">${[["ce","Rigids and artics"],["c","Rigids only"],["none","No lorries"]].map(o=>`<button type="button" data-a="chka" data-v="${d.id}|${o[0]}">${o[1]}</button>`).join("")}</div>`:
 `<div class="gout ${ans===truthC?"ok":"bad"}"><b>${ic(ans===truthC?"check":"x")}${ans===truthC?"Correct":"Check again"}</b><p>${truthC==="ce"?"Valid C and C+E: rigids and artics.":truthC==="c"?"Only category C is valid: rigids, but not artics or drawbars.":"No valid lorry entitlement. Lorry entitlement runs to 45, then needs renewing every 5 years with a D4 medical."}${soon?" Lorry entitlement runs out soon: get the D4 medical and renewal done before then.":""}${pts>=6?` ${pts} points: check this licence more often, and talk to the driver. 12 points within 3 years usually means a ban.`:""}</p>
  ${soon&&!d.d4?`<button type="button" class="gmini" data-a="d4" data-v="${d.id}">${ic("doc")}Book D4 medical and renewal · £120</button>`:d.d4?`<p class="small pos">D4 medical booked: entitlement renewed for 5 years.</p>`:""}</div>`}
 ${G.drv.every(x=>(t.a||{})[x.id])?`<button type="button" class="btn wide" data-a="tsdone" data-v="chk">File the checks</button>`:""}`}
const GCOURSES=["Drivers' hours and tachographs","Safe loading and load security","Safe and fuel-efficient driving","First aid for drivers","Vulnerable road users","Health, fatigue and wellbeing","Customer service and the law"];
function gTScpc(t){
 return `<h2>Driver CPC records</h2><p class="muted">Every driver needs 35 hours of periodic training every 5 years, in courses of at least 7 hours.</p>
 ${G.drv.map(d=>`<div class="gform"><div class="gfh"><b>${esc(d.n)}</b><small>${d.cpch>=35?"35 hours done · card valid to "+gfd(gDate(d.cpc)):`${d.cpch} of 35 hours · card expires ${gfd(gDate(d.cpc+1))}`}</small></div>
  <div class="cbar"><i style="width:${Math.min(100,d.cpch/35*100)}%"></i></div>
  ${d.cpch<35?(G.train["cpc"+d.id]?`<p class="small pos">Booked this week: ${G.train["cpc"+d.id]} h. Takes ${G.train["cpc"+d.id]} h of his week.</p>`:`<p class="small">Book a 7-hour course (£120). It takes 7 hours of his working week.</p><div class="tpick">${shuffle(GCOURSES).slice(0,3).map(c=>`<button type="button" data-a="cpcb" data-v="${d.id}">${esc(c)}</button>`).join("")}</div>`):""}</div>`).join("")}
 <button type="button" class="btn wide" data-a="tsx">Done</button>`}
function gTSpmi(t){const r=t.r,v=gVeh(r.v),tr=gPmiTruth(r),fl=r.fl,done=r.done;
 const row=(k,a,b,c)=>`<tr class="${fl[k]?"fl":""} ${done?(tr[k]?(fl[k]?"okr":"missr"):(fl[k]?"falr":"")):""}" data-a="${done?"":"pmf"}" data-v="${k}"><td>${a}</td><td>${b}</td><td>${c||""}</td></tr>`;
 return `<h2>Safety inspection report</h2><p class="muted">The garage has inspected ${esc(v.reg)}. Tap every line that's a defect needing repair before you sign it off as roadworthy.</p>
 <div class="gform pmi"><div class="gfh"><b>Safety inspection record</b><small>${esc(v.reg)} · ${esc(GV[v.t].n)} · ${gfd(gDate(G.wk))} · Kestrel Commercials</small></div>
 <h4>Laden roller brake test</h4><table class="ptab"><tr><th>Brake</th><th>Efficiency</th><th></th></tr>${row("svc","Service",r.svc+"%")}${row("sec","Secondary",r.sec+"%")}${row("park","Parking",r.park+"%")}</table>
 <h4>Tyres <small>(tread depth, DOT date code week/year)</small></h4><table class="ptab"><tr><th>Axle / side</th><th>Tread</th><th>DOT</th></tr>${r.ty.map((x,i)=>row("t"+i,x.p+(i<2?" (steer)":""),x.mm.toFixed(1)+" mm",x.dot)).join("")}</table>
 <h4>Inspector's notes</h4><table class="ptab">${r.notes.map((n,i)=>row("n"+i,n[0],n[1],"")).join("")}</table></div>
 ${done?`<div class="gout ${done.miss?"bad":"ok"}"><b>${ic(done.miss?"alert":"check")}${done.found} defect${done.found===1?"":"s"} repaired · ${done.miss} missed · ${done.wrong} not needed</b><p>Minimums: service brake 50%, secondary 25%, parking 16%. Tread at least 1 mm across three-quarters of the breadth. No tyre over 10 years old on a steered front axle (DOT code: week then year). Defects not rectified must be fixed before use.</p></div>
 <button type="button" class="btn wide" data-a="tsdone" data-v="pmi">File the record (keep 15 months)</button>`:`<button type="button" class="btn wide" data-a="pmis">Repair flagged items and sign off</button>`}`}
function gTSmot(t){const v=gVeh(t.v),opt=t.o||{},left=v.test-G.wk;
 if(t.res)return `<h2>Annual test: ${esc(v.reg)}</h2><div class="gout ${t.res.p?"ok":"bad"}"><b>${ic(t.res.p?"check":"x")}${t.res.p?"Pass":"Fail"}</b><p>${esc(t.res.x)}</p></div><button type="button" class="btn wide" data-a="tsdone" data-v="mot${v.id}">Done</button>`;
 return `<h2>Annual test: ${esc(v.reg)}</h2><p class="muted">Certificate expires ${gfd(gDate(v.test+1,-1))}${left<0?": already expired":left===0?": this week":`: ${left} week${left>1?"s":""} away`}. Bring the plating certificate.</p>
 <div class="gform"><label class="gchk"><input type="checkbox" data-a="moto" data-v="pre" ${opt.pre?"checked":""}><span><b>Pre-test inspection</b><small>£180. Your garage checks it the week before.</small></span></label>
 <label class="gchk"><input type="checkbox" data-a="moto" data-v="lad" ${opt.lad?"checked":""}><span><b>Present it laden</b><small>DVSA advice: at least 65% of design axle weight, so the brake test is accurate.</small></span></label></div>
 <button type="button" class="btn wide" data-a="motb">Book and take the test · £450</button>`}
// ---------- actions ----------
function gAct2(a,v){
 if(a==="ts"){const k=v.replace(/\d+$/,""),id=+(v.match(/\d+$/)||[])[0]||0;
  if(k==="pmi"){const ve=gVeh(id);G.ts={k,v:id,r:gPmiGen(ve)}}
  else if(k==="mot")G.ts={k,v:id,o:{lad:1}};
  else G.ts={k};gSave();gRender();scrollTo(0,0);return 1}
 if(a==="tsx"){G.ts=null;gSave();gRender();return 1}
 if(a==="tsdone"){G.did[v]=1;G.ts=null;gSave();gRender();return 1}
 if(a==="def"){const[i,c]=v.split(":"),x=G.defs[+i],D=GDEF[x.i];x.c=c;if(c==="fix")G.cash-=D[2]||50;
  if(c!==D[1]){G.miss.road=(G.miss.road||0)+1;if(D[1]==="fix")G.hid.push({s:D[2]>=250?3:2,k:"road",x:`${gVeh(x.v).reg}: "${D[0]}" was left unrepaired.`,v:x.v,wk:G.wk})}gSave();gRender();return 1}
 if(a==="anald"){G.ts.d=+v;G.ts.o=null;gSave();gRender();return 1}
 if(a==="ando"){G.ts.o=G.ts.o===v?null:v;gSave();gRender();return 1}
 if(a==="anm"){const[k,m]=v.split("|");G.ts.m=G.ts.m||{};G.ts.m[k]=m;gSave();gRender();return 1}
 if(a==="ansub"){const m=G.ts.m||{};let found=0,miss=0,wrong=0;(G.tacho||[]).filter(Boolean).forEach(r=>r.days.forEach((day,i)=>{const key=r.id+":"+i,f=m[key],tr=r.inf.filter(x=>x.day===i);
   if(tr.length){if(tr.some(x=>x.k===f))found++;else{miss++;const mk=tr[0].k==="daily"?"hours":"breaks";G.miss[mk]=(G.miss[mk]||0)+1;
    const d=gDrv(r.id);if(d)G.hid.push({s:2,k:tr[0].k==="daily"?"hours":"breaks",x:`${d.n}, ${gfds(new Date(day.dt))}: ${GINF[tr[0].k].toLowerCase()} (missed in your analysis).`,d:d.id,wk:G.wk})}}
   else if(f&&f!=="none")wrong++}));G.ts.res={found,miss,wrong};G.anOk=!miss;gSave();gRender();return 1}
 if(a==="dlc"){G.drv.forEach(d=>d.card=G.wk);G.ts.run=1;gSave();gRender();return 1}
 if(a==="tcr"){gDrv(+v).tcr=1;gDrv(+v).tc+=260;gSave();gRender();return 1}
 if(a==="dlv"){G.veh.forEach(x=>x.vu=G.wk);G.ts.run=1;gSave();gRender();return 1}
 if(a==="gapw"){G.ts.who=+v;gSave();gRender();return 1}
 if(a==="gapa"){G.ts.act=+v;const g=G.gaps.shift();if(+v!==0){G.miss.enf=(G.miss.enf||0)+1;G.hid.push({s:2,k:"enf",x:`Driving without a card on ${gVeh(g.v).reg} wasn't investigated.`,d:g.d,wk:G.wk})}gSave();gRender();return 1}
 if(a==="chkd"){G.ts.d=+v;gSave();gRender();return 1}
 if(a==="chka"){const[id,x]=v.split("|"),d=gDrv(+id);G.ts.a=G.ts.a||{};G.ts.a[id]=x;d.chk=G.wk;d.seen=gCan(d,"CE")?"C+E":gCan(d,"C")?"C":"none";gSave();gRender();return 1}
 if(a==="d4"){const d=gDrv(+v);d.d4=1;d.lic.cats.forEach(c=>c[1]+=260);G.cash-=120;d.seen=gCan(d,"CE")?"C+E":"C";gSave();gRender();return 1}
 if(a==="cpcb"){const id=+v;G.train[id]=(G.train[id]||0)+7;G.train["cpc"+id]=(G.train["cpc"+id]||0)+7;G.cash-=120;gSave();gRender();return 1}
 if(a==="pmf"){const r=G.ts.r;r.fl[v]=!r.fl[v];gSave();gRender();return 1}
 if(a==="pmis"){const r=G.ts.r,tr=gPmiTruth(r),ve=gVeh(r.v);let found=0,miss=0,wrong=0;
  Object.keys(r.fl).filter(k=>r.fl[k]).forEach(k=>{if(tr[k]){found++;G.cash-=k.startsWith("t")?450:k.startsWith("n")?380:300}else{wrong++;G.cash-=60}});
  G.hid=G.hid.filter(h=>!(h.v===ve.id&&h.k==="road"));Object.keys(tr).forEach(k=>{if(!r.fl[k]){miss++;G.miss.road=(G.miss.road||0)+1;G.hid.push({s:3,k:"road",x:`${ve.reg}: ${k==="svc"?"service brake below 50%":k==="sec"?"secondary brake below 25%":k==="park"?"parking brake below 16%":k.startsWith("t")?"illegal tyre ("+r.ty[+k.slice(1)].p+")":"unrepaired defect: "+r.notes[+k.slice(1)][1].toLowerCase()} signed off as roadworthy.`,v:ve.id,wk:G.wk})}});
  r.done={found,miss,wrong};ve.insp=G.wk;G.cash-=180;gSave();gRender();return 1}
 if(a==="moto"){G.ts.o=G.ts.o||{};G.ts.o[v]=!G.ts.o[v];gSave();return 1}
 if(a==="motb"){const ve=gVeh(G.ts.v),o=G.ts.o||{},bad=G.hid.some(h=>h.v===ve.id);G.cash-=450+(o.pre?180:0);
  let p=Math.random()>.06+(bad?.7:0)+(o.lad?0:.18)-(o.pre?.05:0),x;
  if(p){ve.test=Math.max(ve.test,G.wk)+52;if(o.pre)G.hid=G.hid.filter(h=>h.v!==ve.id);x="New certificate issued, valid for 12 months."}else x=bad?"Failed on a defect your maintenance should have caught. Repair it and book a retest.":!o.lad?"The brakes couldn't be properly assessed unladen and were marked down. Present it laden and retest.":"Failed on a minor defect. Repair it and book a retest.";
  G.ts.res={p,x};gSave();gRender();return 1}
 return 0;
}
// extra issues for gIssues
function gIssues2(out,usedV,usedD){
 (G.hid||[]).forEach(h=>{if(h.v!=null&&usedV.has(h.v))out.push({s:h.s,k:h.k,x:h.x,v:h.v});else if(h.d!=null&&usedD.has(h.d)){const j=G.jobs.find(j=>j.a&&j.a.d===h.d);out.push({s:h.s,k:h.k,x:h.x,d:h.d,v:j?j.a.v:null})}});
 G.drv.filter(d=>usedD.has(d.id)).forEach(d=>{const j=G.jobs.find(j=>j.a&&j.a.d===d.id);
  if(d.tc<G.wk)out.push({s:3,k:"tacho",x:`${d.n}'s tachograph card has expired.`,d:d.id,v:j?j.a.v:null});
  if(!gCan(d,"C"))out.push({s:3,k:"lic",x:`${d.n} has no valid lorry entitlement (D4 renewal not done).`,d:d.id,v:j?j.a.v:null})});
}
function gWeek2(){
 G.defs=gDefGen();
 G.hid=(G.hid||[]).filter(h=>G.wk-h.wk<4);
}
