// ---------- tools v3: transport manager checklist and DVSA visit readiness ----------
SRC.sd3=["Traffic commissioners: Statutory Document 3, transport managers","https://www.gov.uk/government/publications/traffic-commissioners-transport-managers-november-2018/statutory-document-3-transport-managers"];
SRC.mivr=["DVSA: maintenance investigation questions","https://www.gov.uk/government/publications/maintenance-investigation-visit-report-mivr-guidance/maintenance-investigations-questions"];
P.list="M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2";
TOOLS.unshift(
 {id:"tmc",g:"Transport manager",n:"Transport manager checklist",d:"Daily, weekly, monthly, quarterly and yearly duties. Ticks reset each period, so you can see what's still to do.",i:"list",c:"var(--flame)",s:["sd3","road","ops"],k:["tmsys","olic","mgr","road","tacho","enf"]},
 {id:"dvsa",g:"Transport manager",n:"DVSA visit readiness",d:"Score yourself against what DVSA examiners check on a maintenance investigation, and get a list of gaps to fix.",i:"shield",c:"var(--flame)",s:["mivr","ocrs","sd3"],k:["visit","mgr","road","enf","olic"]}
);
// ----- checklist -----
const isoWeek=d=>{const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const n=(t.getUTCDay()+6)%7;t.setUTCDate(t.getUTCDate()-n+3);const f=new Date(Date.UTC(t.getUTCFullYear(),0,4));return t.getUTCFullYear()+"-W"+(1+Math.round(((t-f)/864e5-3+((f.getUTCDay()+6)%7))/7))};
const PER={d:{n:"Daily",k:()=>isoD(TODAY()),r:"Resets every day"},w:{n:"Weekly",k:()=>isoWeek(TODAY()),r:"Resets every Monday"},m:{n:"Monthly",k:()=>{const t=TODAY();return t.getFullYear()+"-"+pad2(t.getMonth()+1)},r:"Resets on the 1st"},q:{n:"Quarterly",k:()=>{const t=TODAY();return t.getFullYear()+"-Q"+(Math.floor(t.getMonth()/3)+1)},r:"Resets each quarter"},y:{n:"Yearly",k:()=>String(TODAY().getFullYear()),r:"Resets each year"}};
// [id, text, why/legal basis, source, isLegalInterval]
const TMC={
 d:[["d1","Walkaround checks done for every vehicle in use, before use","Required at least once in every 24-hour period a vehicle is in service.","road",1],
  ["d2","Defect reports reviewed, and any defects fixed (or the vehicle taken off the road) before use","Dangerous defects must be fixed before driving; unroadworthy vehicles must be taken out of service.","sd3",1],
  ["d3","Every driver holds the right licence category and a valid Driver CPC for today's vehicle","Check new and agency drivers before they drive.","sd3",0],
  ["d4","Work planned so drivers can meet drivers' hours and working time rules","Operators must schedule work so the rules can be met, and must not pay in a way that encourages breaches.","ops",1],
  ["d5","Routes planned for vehicle height and low bridges; cab height notices correct","Vehicles over 3 metres must show their travelling height in the cab.","bridge",0],
  ["d6","Vehicles in use are specified on the licence, with discs displayed","Operating an unspecified vehicle is a breach of the licence.","sd3",0]],
 w:[["w1","Tachograph data analysed; infringements discussed with drivers and recorded","Keep a record of infringements and the action taken.","ops",0],
  ["w2","Next safety inspections booked and vehicles made available on the due dates","Inspections must happen within the notified intervals.","sd3",1],
  ["w3","Wheel security and tyre checks happening (re-torque after wheel work)","Re-check wheel nut torque after 30 minutes standing or 40 to 80 km.","road",0],
  ["w4","Working time running totals checked against the 60-hour week","No more than 60 hours in a week and an average of 48.","wt",1],
  ["w5","Defect trends reviewed with the maintenance provider","Repeat defects point to a maintenance or driver-check problem.","road",0]],
 m:[["m1","Every driver card downloaded (at least every 28 days)","Legal maximum interval: 28 days.","tacho",1],
  ["m2","Safety inspection sheets back, complete and signed, with brake test results and defects signed off","Records must be complete and legible, and kept for 15 months.","mivr",1],
  ["m3","Maintenance planner covers at least 6 months ahead, including annual tests and calibrations","Traffic commissioners expect inspection dates set at least 6 months ahead.","sd3",0],
  ["m4","OCRS score, roadside encounters and any prohibitions reviewed","Prohibitions are reviewed by DVSA on a maintenance investigation.","ocrs",0],
  ["m5","Financial standing still met (average balance)","It must be available at all times.","fs",1],
  ["m6","Driver CPC, ADR and medical expiry dates reviewed","Use the driver compliance tracker.","lic2",0]],
 q:[["q1","Every vehicle unit downloaded (at least every 90 days)","Legal maximum interval: 90 days.","tacho",1],
  ["q2","Driver licences checked with DVLA","Traffic commissioners' guidance: check regularly, about every 3 months.","sd3",0],
  ["q3","Laden roller brake tests on track for each vehicle","Without brake monitoring, at least four laden tests a year are expected.","road",0],
  ["q4","Maintenance provider and compliance systems audited","The transport manager must manage, audit and review compliance systems, including contracted maintenance.","sd3",0],
  ["q5","Any changes to directors, address, operating centre or transport manager notified","Relevant changes must be notified within 28 days.","olg",1]],
 y:[["y1","Annual tests (MOT) booked for every vehicle and trailer","Each vehicle and trailer needs an annual test.","mot",1],
  ["y2","Tachograph calibration dates checked (digital: every 2 years)","Analogue: inspected every 2 years, recalibrated every 6.","ops",1],
  ["y3","Motor insurance and employers' liability certificates current","Employers' liability: at least £5 million, certificate displayed.","el",1],
  ["y4","Own professional development kept up to date (CPD)","Transport managers must keep up with changes in standards and law; DVSA may ask for CPD evidence.","sd3",0],
  ["y5","Licence continuation date checked (every 5 years)","Operator licences must be continued every 5 years.","olic",1],
  ["y6","DGSA annual report received, if you carry dangerous goods","Businesses that need a DGSA must have an annual report.","dgsa",1]]
};
let tmp="d";
TP.tmc={html:()=>`<div class="segtabs" role="tablist" id="tmtabs">${Object.entries(PER).map(([k,v])=>`<button type="button" role="tab" data-tp="${k}" aria-pressed="${k===tmp}">${v.n}</button>`).join("")}</div><div id="tml" class="mt"></div>
 <details class="more mt"><summary>${ic("info")}How many hours should a transport manager give?</summary><div class="form mt8">${F("h_v","Vehicles on the licence",'type="number" min="1" step="1" inputmode="numeric"',"8")}</div><p class="small mt8" id="h_o"></p></details>`,
 init(){const draw=()=>{const P2=PER[tmp],key=P2.k(),done=(tv.tmc||{})[tmp+":"+key]||{};
   document.querySelectorAll("#tmtabs button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.tp===tmp));
   $("#tml").innerHTML=`<p class="small">${P2.r}. Ticks are kept for this ${P2.n.toLowerCase()} period only.</p><ul class="chk mt8">${TMC[tmp].map(([id,t,w,s,leg])=>`<li><label><input type="checkbox" data-tc="${id}"${done[id]?" checked":""}><span><b>${esc(t)}</b><span class="small">${esc(w)} ${leg?'<span class="stat info">Legal requirement</span>':""} <span class="srcl">${srcLink(s)}</span></span></span></label></li>`).join("")}</ul>`;runT("tmc")};
  $("#tmtabs").addEventListener("click",e=>{const b=e.target.closest("[data-tp]");if(b){tmp=b.dataset.tp;draw()}});
  $("#tml").addEventListener("change",e=>{const x=e.target;if(!x.dataset.tc)return;const key=tmp+":"+PER[tmp].k();tv.tmc=tv.tmc||{};
   // keep only current-period entries to stop the store growing
   for(const k in tv.tmc){const[p,kk]=k.split(":");if(PER[p]&&kk!==PER[p].k())delete tv.tmc[k]}
   tv.tmc[key]=tv.tmc[key]||{};if(x.checked)tv.tmc[key][x.dataset.tc]=1;else delete tv.tmc[key][x.dataset.tc];tsave();runT("tmc")});
  const hrs=()=>{const v=Math.floor(nv("h_v"));const T=[[2,"2 to 4 hours"],[5,"4 to 8 hours"],[10,"8 to 12 hours"],[14,"12 to 20 hours"],[29,"20 to 30 hours"],[50,"30 hours to full time"]];const r=isNaN(v)||v<1?null:(T.find(([m])=>v<=m)||[0,"full time, plus extra help"])[1];$("#h_o").innerHTML=r?`Traffic commissioners' starting point for ${v} vehicle${v>1?"s":""}: <b>${r} a week</b>. It's a guide, not a fixed minimum: trailers and other jobs can mean more. An external transport manager can act for no more than 4 operators and 50 vehicles in total. Source: ${srcLink("sd3")}`:""};
  $("#h_v").addEventListener("input",hrs);hrs();draw()},
 run(){const tiles=Object.entries(PER).map(([k,v])=>{const d=Object.keys((tv.tmc||{})[k+":"+v.k()]||{}).length,n=TMC[k].length;return [`${d}/${n}`,v.n.toLowerCase()+" done",d===n?"var(--green)":d?"var(--amber)":""]});
  const P2=PER[tmp],done=(tv.tmc||{})[tmp+":"+P2.k()]||{},left=TMC[tmp].filter(x=>!done[x[0]]);
  return TILES(tiles)+'<div class="mt">'+RES(left.length?[["w",`<b>Still to do (${P2.n.toLowerCase()}):</b> ${left.map(x=>esc(x[1])).join("; ")}.`]]:[["p",`All ${P2.n.toLowerCase()} checks done for this period.`]])+RES([["w","This is a suggested routine built from official duties. Items marked as a legal requirement have a fixed rule; the rest are good practice from traffic commissioner and DVSA guidance."]])+"</div>"}};

// ----- DVSA visit readiness -----
const DVQ=[
 ["Operator details",[["o1","Directors or partners on the licence match Companies House, and any changes were notified within 28 days"]]],
 ["Vehicles on the day",[["v1","Every vehicle would pass an unannounced check today: no unreported or unrepaired defects"],["v2","Discs displayed and every vehicle in use specified on the licence"]]],
 ["Operating centre",[["c1","Operating centres used match those authorised, with enough room and safe access"],["c2","Any third-party parking is authorised and suitable"]]],
 ["Inspection and maintenance records",[["r1","Safety inspection records are complete, legible and signed, kept for 15 months"],["r2","Every inspection includes a brake performance assessment by laden roller test, decelerometer or brake monitoring system (a road test alone isn't enough)"],["r3","Inspection intervals suit each vehicle; first-use inspections done; planning covers at least 6 months ahead"],["r4","Off-the-road status is recorded and respected, and manufacturer recalls are actioned"],["r5","Any electronic system is tamper-proof with an audit trail"]]],
 ["Driver defect reporting",[["d1","Walkaround checks are done at least once in every 24-hour period of use"],["d2","Defect reports have the required details and show the repair, kept for 15 months"]]],
 ["Maintenance arrangements",[["m1","There is a written contract with each maintenance provider, matching the licence records"],["m2","Facilities and inspector competence are suitable, and MOT history has been reviewed for warning signs"]]],
 ["Emissions",[["e1","Emissions equipment is maintained, AdBlue use is monitored, and nothing is modified or removed"]]],
 ["Wheels and tyres",[["t1","Wheel security is monitored daily and correct torque procedures are followed"],["t2","Tyre age, pressure and tread depth (calibrated gauge) are monitored; tyre size changes are notified and the tachograph recalibrated if needed"]]],
 ["Load security",[["l1","Load security arrangements, risk assessments, equipment and training are in place"]]],
 ["Prohibitions and past findings",[["p1","Every prohibition has been reviewed and its cause fixed"],["p2","Shortcomings from earlier visits are fixed and licence undertakings are met"]]],
 ["Site and vehicle security",[["s1","Site security (fencing, lighting, access) and key and vehicle security are in place"]]],
 ["Transport manager",[["tm1","The transport manager is on the licence, has a genuine link, gives enough hours and has CPD evidence"]]],
 ["Drivers' hours records",[["h1","Driver cards downloaded at least every 28 days and vehicle units every 90 days"],["h2","Data is analysed, infringements are followed up with drivers, and records are kept (drivers' hours 12 months, working time 24 months)"],["h3","Driver licences and Driver CPC are checked and recorded"]]]
];
const DVA=[["y","Yes"],["p","Partly"],["n","No"],["x","N/A"]];
TP.dvsa={html:()=>`<p class="small">Answer honestly for each area DVSA examiners check on a maintenance investigation. Gaps appear on the right with what to fix first.</p><div id="dvl" class="mt"></div><div class="row mt"><button class="btn ghost" type="button" id="dvclr">Clear answers</button></div>`,
 init(){const draw=()=>{const a=tv.dv||{};$("#dvl").innerHTML=DVQ.map(([sec,qs],si)=>`<div class="dvsec"><h3 class="h3">${si+1}. ${esc(sec)}</h3>${qs.map(([id,q])=>`<div class="dvq"><p>${esc(q)}</p><div class="seg" role="group" aria-label="${esc(q)}">${DVA.map(([v,t])=>`<button type="button" data-dq="${id}" data-dv="${v}" aria-pressed="${a[id]===v}">${t}</button>`).join("")}</div></div>`).join("")}</div>`).join("");runT("dvsa")};
  $("#dvl").addEventListener("click",e=>{const b=e.target.closest("[data-dq]");if(!b)return;tv.dv=tv.dv||{};tv.dv[b.dataset.dq]=tv.dv[b.dataset.dq]===b.dataset.dv?undefined:b.dataset.dv;if(!tv.dv[b.dataset.dq])delete tv.dv[b.dataset.dq];tsave();b.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",tv.dv[b.dataset.dq]===x.dataset.dv));runT("dvsa")});
  $("#dvclr").addEventListener("click",()=>{tv.dv={};tsave();draw()});draw()},
 run(){const a=tv.dv||{},all=DVQ.flatMap(([s,qs])=>qs.map(q=>[s,...q])),ans=all.filter(x=>a[x[1]]&&a[x[1]]!=="x"),sc=ans.reduce((t,x)=>t+(a[x[1]]==="y"?1:a[x[1]]==="p"?.5:0),0),pc=ans.length?Math.round(sc/ans.length*100):0,un=all.filter(x=>!a[x[1]]).length;
  const no=all.filter(x=>a[x[1]]==="n"),part=all.filter(x=>a[x[1]]==="p");
  const out=[];if(!ans.length)out.push(["w","Answer the questions to see your readiness."]);
  no.forEach(x=>out.push(["f",`<b>${esc(x[0])}:</b> ${esc(x[2])}.`]));part.forEach(x=>out.push(["w",`<b>${esc(x[0])}:</b> ${esc(x[2])}.`]));
  if(ans.length&&!no.length&&!part.length)out.push(["p","No gaps in the areas answered. Keep the evidence filed where you can find it quickly."]);
  if(un)out.push(["w",`${un} question${un>1?"s":""} not answered yet.`]);
  out.push(["w","DVSA samples records: for example 3 vehicle files for a fleet of 4 to 20 with no recent prohibitions, more if there have been prohibitions. It can also check drivers' hours records on site or remotely, which can raise your OCRS."]);
  return TILES([[ans.length?pc+"%":"–","readiness",!ans.length?"":pc>=90?"var(--green)":pc>=70?"var(--amber)":"var(--red)"],[String(no.length),"gaps",no.length?"var(--red)":""],[String(part.length),"partly in place",part.length?"var(--amber)":""]])+'<div class="mt">'+RES(out)+"</div>"}};
