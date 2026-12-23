// ===================== DGSA exam practice (Dec 2026) =====================
// 1) "Find it in ADR": situations -> typed references, marked against accepted references (deeper sub-sections also count).
// 2) "Road load check": a new mixed load every go, auto-marked (1.1.3.6, plates, card, extinguishers, kit, tunnels, document entry).
// 3) Six written Road case studies in the exam's style (35 marks each), self or Claude marked, with a reference check per part.
// Table A data used here was checked against ADR 2025 Table A transcriptions (transport category, tunnel code, labels, PG).
// References follow the DGSA lessons (checked against the RID 2025 text for Parts 1 to 7) and ADR Parts 8 and 9.

// ---------- reference matching ----------
const dgRefT=s=>{s=String(s||"").toUpperCase().replace(/[\u2010-\u2015]/g,"-");const n=(s.match(/\d+(?:\.\d+)+/g)||[]);const p=(s.match(/\b(?:P|IBC|LP|R)\s?\d{3}\b/g)||[]).map(x=>x.replace(/\s/g,""));return n.concat(p)};
function dgRefMark(typed,acc){ // 1 full, .5 one level short, 0 wrong
 const T=dgRefT(typed);let best=0;
 acc.forEach(a=>{a=a.toUpperCase();T.forEach(t=>{if(t===a||t.startsWith(a+"."))best=1;else if(best<1&&a.startsWith(t+".")&&a.split(".").length-t.split(".").length===1&&t.split(".").length>=3)best=.5})});
 return best}
// [part, situation, accepted refs, why]
const DGREF=[
[1,"Who must appoint a DGSA",["1.8.3.1"],"Every undertaking whose activities include carriage, packing, loading, filling or unloading."],
[1,"When an undertaking may be exempt from appointing a DGSA",["1.8.3.2"],"Small quantities, occasional and ancillary work."],
[1,"The DGSA's list of duties, including the annual report",["1.8.3.3"],"Monitoring, advising, the annual report."],
[1,"The DGSA's report after an accident",["1.8.3.6"],"Accident report to the undertaking's management."],
[1,"How long a DGSA certificate is valid",["1.8.3.16.1"],"Five years."],
[1,"Who must send an occurrence report after a serious incident",["1.8.5.1"],"Loader, filler, carrier or consignee."],
[1,"What makes an occurrence reportable (injury, product loss, damage, closure)",["1.8.5.3"],"The reporting criteria."],
[1,"The model form for an occurrence report",["1.8.5.4"],"The model report."],
[1,"The consignor's safety obligations",["1.4.2.1"],"Consignor duties."],
[1,"The carrier must check the vehicle isn't overloaded",["1.4.2.2.1"],"Carrier's checks, item (e)."],
[1,"A carrier who finds an infringement must not forward the consignment",["1.4.2.2.3"],"Don't forward until rectified."],
[1,"The loader's obligations",["1.4.3.1"],"Loader duties."],
[1,"The packer's obligations",["1.4.3.2"],"Packer duties."],
[1,"The filler's obligations",["1.4.3.3"],"Filler duties."],
[1,"The unloader's obligations, including cleaning and removing placards",["1.4.3.7"],"Unloader duties."],
[1,"All participants must take measures to avoid foreseeable harm",["1.4.1.1"],"General safety obligation."],
[1,"The types of training: general awareness, function-specific, safety",["1.3.2"],"1.3.2.1 to 1.3.2.3."],
[1,"Training records kept by the employer",["1.3.3"],"Records."],
[1,"Security awareness training",["1.10.2"],"Security training."],
[1,"The list of high consequence dangerous goods",["1.10.3.1.2"],"Table 1.10.3.1.2."],
[1,"What a security plan must contain",["1.10.3.2.2"],"Items (a) to (h)."],
[1,"Each crew member carries photographic identification",["1.10.1.4"],"Photo ID."],
[1,"The small load thresholds per transport category",["1.1.3.6.3"],"The table."],
[1,"How to add up a mixed small load",["1.1.3.6.4"],"Quantity × multiplier."],
[1,"What does and doesn't apply under the small load exemption",["1.1.3.6.2"],"The list."],
[1,"Fuel in the vehicle's own tanks and in portable fuel containers",["1.1.3.3"],"Fuel exemption."],
[1,"Carriage by private individuals for their own use",["1.1.3.1"],"Item (a)."],
[1,"Road leg of a sea or air journey with IMDG or ICAO marking",["1.1.4.2.1"],"Transport chain."],
[1,"When a road vehicle is carried by ship, the sea rules govern that leg",["1.1.4.5"],"Carriage other than by road."],
[1,"Tunnel categories A to E",["1.9.5.2.2"],"The five categories."],
[1,"Approval of inspection bodies for tanks and pressure receptacles",["1.8.6"],"Administrative controls."],
[2,"The precedence of hazards table",["2.1.3.10"],"Two hazards, find the result."],
[2,"Hazards that always take precedence",["2.1.3.5.3"],"The list."],
[2,"Class 3 packing group criteria",["2.2.3.1.3"],"Flash point and boiling point."],
[2,"The definition of a gas",["2.2.2.1.1"],"300 kPa at 50°C or fully gaseous at 20°C."],
[2,"Class 6.1 packing group criteria",["2.2.61.1.7"],"LD50 and LC50."],
[2,"Class 8 packing group criteria",["2.2.8.1.5"],"Exposure and observation times."],
[2,"Criteria for environmentally hazardous substances",["2.2.9.1.10"],"Aquatic toxicity."],
[2,"What packing groups I, II and III mean",["2.1.1.3"],"High, medium, low danger."],
[2,"A mixture containing one listed dangerous substance",["2.1.3.3"],"Mixtures and solutions."],
[2,"Classifying samples",["2.1.4.1"],"Tentative classification."],
[3,"The dangerous goods list in UN number order",["3.2.1"],"Table A."],
[3,"The alphabetical index of names",["3.2.2"],"Table B."],
[3,"The special provisions listed in column 6",["3.3.1"],"Chapter 3.3."],
[3,"Technical name in brackets after an N.O.S. name",["3.1.2.8.1"],"Technical names."],
[3,"Limited quantity package limit of 30 kg gross",["3.4.2"],"Combination packagings."],
[3,"Limited quantity trays limited to 20 kg gross",["3.4.3"],"Shrink- or stretch-wrapped trays."],
[3,"The limited quantity mark",["3.4.7"],"The LQ mark."],
[3,"LQ marking on vehicles over 12 t carrying more than 8 t of LQ",["3.4.13"],"Vehicle LQ mark."],
[3,"The excepted quantity mark",["3.5.4"],"EQ mark."],
[3,"The maximum number of EQ packages in a vehicle",["3.5.5"],"1,000 packages."],
[4,"Ullage: liquids mustn't fill a packaging completely",["4.1.1.4"],"Filling limits."],
[4,"Plastic drums and jerricans: 5-year use period",["4.1.1.15"],"Use period."],
[4,"Incompatible goods in the same outer packaging",["4.1.1.6"],"Dangerous reactions."],
[4,"An IBC mustn't be filled and offered after its inspection date",["4.1.2.2"],"IBC inspections before use."],
[4,"The packing instructions for packagings (P codes)",["4.1.4.1"],"P001, P002 and so on."],
[4,"Mixed packing provisions (MP codes)",["4.1.10"],"Mixed packing."],
[4,"The parts of an ADR tank code",["4.3.4.1.1"],"Tank codes."],
[4,"The tank hierarchy: which codes may carry which",["4.3.4.1.2"],"Hierarchy."],
[4,"Degree of filling for tanks",["4.3.2.2"],"Filling ratios."],
[5,"The UN number mark on packages, including size",["5.2.1.1"],"UN mark."],
[5,"Marks on two opposite sides of IBCs over 450 litres",["5.2.1.4"],"Opposite sides."],
[5,"The environmentally hazardous mark on packages and its 5-litre exemption",["5.2.1.8"],"5.2.1.8.1 has the exemption."],
[5,"Orientation arrows on combination packagings with liquids",["5.2.1.10"],"Arrows."],
[5,"Labels on two opposite sides of IBCs over 450 litres",["5.2.2.1.7"],"IBC labels."],
[5,"Marking an overpack",["5.1.2.1"],"OVERPACK."],
[5,"Placards on vehicles carrying packages of classes 1 and 7",["5.3.1.5"],"Packages: classes 1 and 7 only."],
[5,"Placards on containers: all four sides",["5.3.1.2"],"Containers."],
[5,"The size of a placard",["5.3.1.7.1"],"250 × 250 mm."],
[5,"Plain orange plates front and rear",["5.3.2.1.1"],"Every transport unit."],
[5,"Orange plate size and border",["5.3.2.2.1"],"400 × 300 mm, 15 mm border."],
[5,"The meaning of the hazard identification number digits",["5.3.2.3"],"HINs."],
[5,"The elevated temperature mark",["5.3.3"],"Red triangle."],
[5,"The environmentally hazardous mark on vehicles and containers",["5.3.6"],"Vehicle mark."],
[5,"What the transport document must contain",["5.4.1.1.1"],"Items (a) to (k)."],
[5,"WASTE wording on the transport document",["5.4.1.1.3"],"Waste."],
[5,"Wording for empty uncleaned packagings and tanks",["5.4.1.1.6"],"Empty uncleaned."],
[5,"Document statement for a sea or air transport chain",["5.4.1.1.7"],"1.1.4.2.1 statement."],
[5,"The language of the transport document",["5.4.1.4.1"],"Language."],
[5,"Instructions in writing given by the carrier before the journey",["5.4.3.2"],"IIW."],
[5,"Container/vehicle packing certificate before a sea voyage",["5.4.2"],"Packing certificate."],
[5,"Class 7 label categories (I-WHITE, II-YELLOW, III-YELLOW)",["5.2.2.1.11"],"Class 7 labels."],
[6,"Packaging type codes such as 1A1 and 3H1",["6.1.2"],"Codes."],
[6,"The UN packaging mark",["6.1.3.1"],"The mark."],
[6,"The drop test",["6.1.5.3"],"Drop heights in 6.1.5.3.5."],
[6,"The leakproofness test",["6.1.5.4"],"Leakproofness."],
[6,"The stacking test",["6.1.5.6"],"Stacking."],
[6,"IBC periodic inspections and tests",["6.5.4.4"],"2.5 and 5 years."],
[6,"Tank periodic and intermediate inspections",["6.8.2.4"],"6 and 3 years."],
[6,"The tank plate particulars",["6.8.2.5.1"],"Plate."],
[7,"When carriage in bulk is allowed",["7.3.1"],"BK or VC codes."],
[7,"Mixed loading table based on danger labels",["7.5.2.1"],"Labels table."],
[7,"Mixed loading of explosives by compatibility group",["7.5.2.2"],"Groups table."],
[7,"Keeping 6.1 and 6.2 packages away from food",["7.5.4"],"Food."],
[7,"Securing packages so they can't move",["7.5.7.1"],"Securing."],
[7,"No smoking during handling",["7.5.9"],"Smoking."],
[7,"Cleaning after unloading",["7.5.8.1"],"Cleaning."],
[7,"The CV special provisions such as CV36 ventilation",["7.5.11"],"CV codes."],
[8,"Documents carried on the transport unit",["8.1.2"],"8.1.2.1 and 8.1.2.2."],
[8,"Fire extinguishers by vehicle mass",["8.1.4.1"],"Total 4, 8 or 12 kg, including one of 2 kg for the cab."],
[8,"One 2 kg extinguisher for a small load",["8.1.4.2"],"Small loads."],
[8,"Equipment for every transport unit and each crew member",["8.1.5.2"],"Chock, signs, eye rinse, vest, lamp, gloves, eye protection."],
[8,"Escape masks for labels 2.3 and 6.1",["8.1.5.3"],"Extra kit by label."],
[8,"Drivers need an ADR training certificate",["8.2.1"],"Certificate."],
[8,"Validity and renewal of the driver's certificate",["8.2.2.8.2"],"5 years; refresher."],
[8,"No passengers other than the crew",["8.3.1"],"Passengers."],
[8,"The crew may not open packages",["8.3.3"],"Opening packages."],
[8,"No smoking for the crew, including e-cigarettes",["8.3.5"],"Smoking."],
[8,"Engine off during loading and unloading",["8.3.6"],"Engine."],
[8,"Parking and supervision of vehicles",["8.4.1"],"Supervision."],
[8,"The most restrictive tunnel code applies to the whole load",["8.6.3.2"],"Whole load."],
[8,"Tunnel restrictions by tunnel code",["8.6.4"],"The table."],
[9,"Vehicle types EX/II, EX/III, FL, AT and MEMU",["9.1.1.2"],"Definitions."],
[9,"How long a certificate of approval is valid",["9.1.3.4"],"One year."],
[9,"Speed limitation device",["9.2.5"],"90 km/h."],
[9,"Anti-lock and endurance braking",["9.2.3"],"Braking."]
];
const DGCDG=[
["Which CDG 2009 regulation applies ADR and RID in Great Britain?",[["Regulation 5",1],["Regulation 9",0],["Regulation 32",0],["Schedule 1",0]],"CDG2009 reg 5."],
["Where are the Emergency Action Code plate rules for UK tankers on national journeys?",[["Regulation 6 and Schedule 1",1],["Regulation 7 and Schedule 2",0],["Regulation 32",0],["Regulation 9",0]],"CDG2009 reg 6, Sch 1."],
["Which CDG 2009 regulation covers carriage by private individuals?",[["Regulation 9",1],["Regulation 5",0],["Regulation 6",0],["Regulation 11A",0]],"CDG2009 reg 9."],
["Which CDG 2009 regulation adds security rules for class 1 by road?",[["Regulation 7",1],["Regulation 6",0],["Regulation 9",0],["Regulation 32",0]],"CDG2009 reg 7."],
["Which CDG 2009 regulation names the enforcing authorities?",[["Regulation 32",1],["Regulation 5",0],["Regulation 7",0],["Schedule 1",0]],"CDG2009 reg 32."]
];

// ---------- runner (like adpRun, plus typed references) ----------
const DGP={};
function dgpKey(G){const one={},many={},n={};G.qs.forEach(q=>{if(q.ty==="one")one[q.id]=q.o.find(x=>x[2])[0];else if(q.ty==="many")many[q.id]=q.o.filter(x=>x[2]).map(x=>x[0]);else if(q.ty==="ref")n[q.id]=q.acc[0];else n[q.id]=q.ans});return {one,many,n}}
const dgIn=(S,id,l)=>`<label>${l}<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-p3n="${id}" value="${esc(S.n[id]??"")}" placeholder="e.g. 5.4.1.1.1"></label>`;
function dgpRun(k){
 const D=DGP[k],S=p3S(k),G=S.sc,el=$("#v-practise"),re=()=>dgpRun(k);window.__pra[k]=()=>dgpKey(G);
 let body="";
 if(S.st===0)body=`<div class="card p3ev"><p class="eyebrow">The job</p><div class="small mt8" style="font-size:15px;line-height:1.6">${G.intro}</div></div>`+G.qs.map((q,i)=>p3Q(esc(q.q),q.ty==="one"?p3One(S,q.id,q.o):q.ty==="many"?`<p class="small mt8">Pick every one that applies.</p>${p3Many(S,q.id,q.o)}`:q.ty==="ref"?`<div class="prf mt8">${dgIn(S,q.id,"ADR reference")}</div>`:`<div class="prf mt8">${p3In(S,q.id,esc(q.lab))}</div>`,(q.eb||"Task")+" "+(i+1))).join("")+`<div class="card"><button class="btn wide" type="button" data-p3st="1">Mark it${ic("check")}</button></div>`;
 else{const rs=G.qs.map(q=>{if(q.ty==="one"){const r=p3MarkOne(S,q.id,q.q,q.o);return [r[0]/(r[1]||1),r[2]]}if(q.ty==="many"){const r=p3MarkMany(S,q.id,q.o);return [r[0]/r[1],`<li class="nbhd"><b>${esc(q.q)}</b></li>`+r[2]]}
   if(q.ty==="ref"){const v=S.n[q.id],m=dgRefMark(v,q.acc);return [m,prRes(m===1,`${q.q}: ${q.acc.join(" or ")}`,(m===1?"":m?`Nearly: you put ${esc(v)}; give the full sub-section. `:`You put ${v?esc(v):"nothing"}. `)+esc(q.why))]}
   const ok=p3Near(S.n[q.id],q.ans,q.tol);return [ok?1:0,prRes(ok,`${q.q} ${adF(q.ans)}${q.unit?" "+q.unit:""}`,(ok?"":`You put ${S.n[q.id]??"nothing"}. `)+q.why)]});
  const sc=p3Score(k,rs.map(r=>[r[0],1]));
  body=`<div class="card pilet"><p class="eyebrow">Results</p>${p3Big(sc,sc>=80?"Well done: that's exam standard.":"Check the notes below, then try a new set.")}</div>
  <div class="card"><ul class="nbck mt8">${rs.map(r=>r[1]).join("")}</ul></div>
  <div class="card"><p class="small"><a href="#learn/${D.tk}">${esc(T[D.tk])} lesson</a> · <a href="#practise/dgcs">Written Road case studies</a></p><button class="btn wide mt" type="button" data-p3re="${k}">${ic("again")}Try a new ${D.nw||"scenario"}</button></div>`}
 el.innerHTML=p3Top(D.t,`DGSA practice · ${ULAB(D.u-1)} · new ${D.nw||"scenario"} every go`,["Do it","Results"],S.st)+body+"</div>";p3Wire(el,S,re);
}
function dgpAdd(d){DGP[d.k]=d;PRTK[d.tk]=d.k;P3G[d.k]=d.gen;PRX.push({k:d.k,tk:d.tk,t:d.t,u:d.u,i:d.i,d:d.d,run:()=>dgpRun(d.k)})}
const DGU6=(typeof DGU!=="undefined"&&DGU.length>5)?DGU[5]+1:23;

// ---------- 1) Find it in ADR ----------
dgpAdd({k:"dgp_ref",tk:"dgexam",t:"Find it in ADR",u:DGU6,i:"doc",nw:"set",d:"Ten situations: type the ADR reference to the sub-section, as the exam expects. Plus a CDG 2009 question.",gen:()=>{
 const parts=prShuf([1,2,3,4,5,6,7,8,9]),picks=[];
 parts.forEach(p=>{const c=DGREF.filter(r=>r[0]===p&&!picks.includes(r));if(c.length)picks.push(prPk(c))});
 while(picks.length<10){const r=prPk(DGREF);if(!picks.includes(r))picks.push(r)}
 const qs=prShuf(picks).map((r,i)=>({id:"r"+i,ty:"ref",eb:"Reference",q:r[1],acc:r[2],why:r[3]}));
 const c=prPk(DGCDG);qs.push(Object.assign(adO("cdg",c[0],c[1].map(x=>[x[0],x[1]]),c[2]),{eb:"CDG 2009"}));
 return {intro:"Open your ADR (or your tabbed copy) and find where each rule lives. Give part, chapter, section and sub-section, e.g. <b>5.4.1.1.1</b>. A deeper sub-section of the right one also counts; one level short earns half.",qs}}});

// ---------- 2) Road load check ----------
// [UN, proper shipping name, label text, labels, PG, transport category, tunnel code, unit kind, package text, size]
const DGTA=[
["1203","PETROL","3",["3"],"II",2,"(D/E)","l","25-litre steel jerricans",25],
["1202","DIESEL FUEL","3",["3"],"III",3,"(D/E)","l","205-litre steel drums",205],
["1223","KEROSENE","3",["3"],"III",3,"(D/E)","l","205-litre steel drums",205],
["1263","PAINT","3",["3"],"II",2,"(D/E)","l","20-litre steel pails",20],
["1263","PAINT","3",["3"],"III",3,"(D/E)","l","20-litre steel pails",20],
["1090","ACETONE","3",["3"],"II",2,"(D/E)","l","25-litre steel jerricans",25],
["1789","HYDROCHLORIC ACID","8",["8"],"II",2,"(E)","l","25-litre plastic jerricans",25],
["1824","SODIUM HYDROXIDE SOLUTION","8",["8"],"II",2,"(E)","l","25-litre plastic jerricans",25],
["1830","SULPHURIC ACID","8",["8"],"II",2,"(E)","l","25-litre plastic jerricans",25],
["1791","HYPOCHLORITE SOLUTION","8",["8"],"III",3,"(E)","l","25-litre plastic jerricans",25],
["2794","BATTERIES, WET, FILLED WITH ACID","8",["8"],"",3,"(E)","g","vehicle batteries of about 20 kg each",20],
["2014","HYDROGEN PEROXIDE, AQUEOUS SOLUTION","5.1 (8)",["5.1","8"],"II",2,"(E)","l","25-litre plastic jerricans",25],
["2067","AMMONIUM NITRATE BASED FERTILIZER","5.1",["5.1"],"III",3,"(E)","k","25-kg bags",25],
["2902","PESTICIDE, LIQUID, TOXIC, N.O.S. (contains cypermethrin)","6.1",["6.1"],"III",2,"(E)","l","boxes each holding 4 × 5-litre bottles",20],
["3082","ENVIRONMENTALLY HAZARDOUS SUBSTANCE, LIQUID, N.O.S. (contains copper naphthenate)","9",["9"],"III",3,"(-)","l","25-litre plastic jerricans",25],
["1978","PROPANE","2.1",["2.1"],"",2,"(B/D)","q","47-kg propane cylinders",47],
["1001","ACETYLENE, DISSOLVED","2.1",["2.1"],"",2,"(B/D)","q","cylinders each holding 8 kg of acetylene",8],
["1072","OXYGEN, COMPRESSED","2.2 (5.1)",["2.2","5.1"],"",3,"(E)","c","50-litre (water capacity) cylinders",50],
["1066","NITROGEN, COMPRESSED","2.2",["2.2"],"",3,"(E)","c","50-litre (water capacity) cylinders",50]];
const DGUNIT={l:"litres",k:"kg",g:"kg gross",q:"kg net",c:"litres water capacity"};
const DGTUN={"(D/E)":"E","(E)":"E","(B/D)":"D","(D)":"D","(-)":""};
const dgTunBan=L=>L===""?"No tunnel restrictions apply":L==="E"?"Category E tunnels only":L==="D"?"Category D and E tunnels":"Category C, D and E tunnels";
const dgDesc=(it,o)=>{o=o||{};const pg=o.pg!=null?o.pg:it[4];return o.swap?`${it[1]}, UN ${it[0]}, ${it[2]}${pg?", "+pg:""}, ${it[6]}`:`UN ${it[0]} ${it[1]}, ${it[2]}${pg?", "+pg:""}, ${o.tun||it[6]}`};
dgpAdd({k:"dgp_case",tk:"dgcase",t:"Road load check",u:DGU6,i:"truck",d:"A new mixed load every go: work out the points, then the plates, driver card, extinguishers, kit, tunnels and a document entry.",gen:()=>{
 const want=Math.random()<.55,M={1:50,2:3,3:1,4:0};let it,pts,tries=0;
 do{const n=prRi(2,4);it=adPick(DGTA.filter((x,i,a)=>a.findIndex(y=>y[0]===x[0])===i),n).map(x=>{const c=x[7]==="l"&&x[9]>=200?prRi(1,8):x[7]==="c"?prRi(2,10):x[9]>=40?prRi(2,12):prRi(2,24);return {x,c,q:c*x[9]}});pts=it.reduce((a,o)=>a+o.q*M[o.x[5]],0);tries++}while(((pts<=1000)!==!want||pts===1000)&&tries<60);
 const full=pts>1000,mass=prPk([3.5,6,7.5,12,18,26]),veh=mass<=3.5?"3.5-tonne panel van":mass<=7.5?`${mass}-tonne box van`:`${mass}-tonne rigid curtainsider`;
 const labs=new Set(it.flatMap(o=>o.x[3])),has=l=>labs.has(l);
 const food=full&&has("6.1")&&Math.random()<.7;
 const tbl=`<table class="prrec mt8"><tbody><tr><th>Goods</th><th>Packages</th><th>Quantity</th><th>TC</th></tr>${it.map(o=>`<tr><td>UN ${o.x[0]} ${esc(o.x[1].split(" (")[0])}${o.x[4]?", PG "+o.x[4]:""}</td><td>${o.c} × ${esc(o.x[8])}</td><td>${adF(o.q)} ${DGUNIT[o.x[7]]}</td><td>${o.x[5]}</td></tr>`).join("")}${food?`<tr><td>Animal feed (not dangerous)</td><td>6 sacks</td><td>150 kg</td><td>–</td></tr>`:""}</tbody></table>`;
 const qs=[adN("pts","Total 1.1.3.6 points for this transport unit:","Points",pts,0,`${it.map(o=>`${adF(o.q)} × ${M[o.x[5]]}`).join(" + ")} = ${adF(pts)} (1.1.3.6.4). Compressed gases count litres of water capacity; liquefied and dissolved gases count net kg.`),
  adO("ex","Which regime applies?",[["Full ADR: over 1,000 points",full],["Small load: 1,000 points or fewer (1.1.3.6)",!full],["Full ADR only if the vehicle is over 3.5 t",0]],full?"Over 1,000: full ADR whatever the vehicle size.":"Within 1.1.3.6: most of ADR is lifted, but not all (1.1.3.6.2).")];
 qs[0].unit="points";
 qs.push(adM("mk","Which marks must the vehicle show?",[["Plain orange plates, front and rear",full,"5.3.2.1.1: every transport unit with full ADR."],["Orange plates showing the HIN and UN number",0,"Numbered plates are for tanks and bulk."],["Class placards on both sides and the rear",0,"Packages need placards only for classes 1 and 7 (5.3.1.5)."],["The environmentally hazardous mark on the vehicle",0,"It follows the placard rules, so not for packages (5.3.6)."],["No marks at all",!full,full?"Full ADR needs plates.":"Small loads need no plates (1.1.3.6.2)."]]));
 qs.push(adO("card","Does the driver need an ADR driver training certificate?",[["Yes: the load is above the 1.1.3.6 threshold",full],["No: Chapter 1.3 training (8.2.3) is enough for this load",!full],[mass<=3.5?"No: vans up to 3.5 t never need one":"Only if the vehicle is over 7.5 t",0]],full?"8.2.1: full ADR load.":"8.2.3: small loads need training, not the certificate."));
 const ext=!full?"One 2 kg extinguisher only":mass<=3.5?"At least 4 kg in total: one of 2 kg for the cab, and another 2 kg":mass<=7.5?"At least 8 kg in total: one of 2 kg for the cab, and one of 6 kg":"At least 12 kg in total: one of 2 kg for the cab, one of 6 kg, and more to make 12";
 qs.push(adO("ext",`What fire extinguishers does this ${veh} need?`,["One 2 kg extinguisher only","At least 4 kg in total: one of 2 kg for the cab, and another 2 kg","At least 8 kg in total: one of 2 kg for the cab, and one of 6 kg","At least 12 kg in total: one of 2 kg for the cab, one of 6 kg, and more to make 12"].map(x=>[x,x===ext]),full?"8.1.4.1, by maximum mass.":"8.1.4.2: one 2 kg for small loads."));
 const eye=[...labs].some(l=>!["2.1","2.2","2.3"].includes(l)),mask=has("6.1")||has("2.3"),shov=["3","4.1","4.3","8","9"].some(has);
 qs.push(adM("kit","Which 8.1.5 equipment must be carried?",[["Wheel chock and two self-standing warning signs",full,"8.1.5.2(a)."],["Eye rinsing liquid",full&&eye,eye?"Required unless every label is 1, 1.4, 1.5, 1.6, 2.1, 2.2 or 2.3.":"Not needed: only labels 2.1, 2.2 or 2.3."],["Vest, portable lamp, gloves and eye protection for each crew member",full,"8.1.5.2(b)."],["An emergency escape mask for each crew member",full&&mask,"Only for labels 2.3 or 6.1 (8.1.5.3)."],["Shovel, drain seal and collecting container",full&&shov,"For labels 3, 4.1, 4.3, 8 or 9 (8.1.5.3)."],["None of these: the load is within 1.1.3.6",!full,"8.1.5 doesn't apply to small loads."]]));
 const order=["","E","D"],worst=it.reduce((w,o)=>{const L=DGTUN[o.x[6]];return order.indexOf(L)>order.indexOf(w)?L:w},""),tun=full?worst:"";
 qs.push(adO("tun","Which road tunnels is this load banned from?",["No tunnel restrictions apply","Category E tunnels only","Category D and E tunnels","Category C, D and E tunnels"].map(x=>[x,x===dgTunBan(tun)]),!full?"Small loads aren't subject to tunnel restrictions.":`For packages, use the code after the slash; the most restrictive code for the whole load applies (8.6.3.2, 8.6.4). Codes: ${it.map(o=>o.x[0]+" "+o.x[6]).join(", ")}.`));
 const d=prPk(it).x,good=dgDesc(d),bad=[dgDesc(d,{swap:1}),d[4]?dgDesc(d,{pg:d[4]==="II"?"III":"II"}):dgDesc(d,{pg:"II"}),dgDesc(d,{tun:{"(D/E)":"(E)","(E)":"(-)","(B/D)":"(D)","(-)":"(E)"}[d[6]]})];
 qs.push(adO("doc",`Which is the correct transport document description for the UN ${d[0]}?`,[[good,1],...bad.map(b=>[b,0])],`5.4.1.1.1: UN number, proper shipping name, labels (subsidiary in brackets), packing group if any, then the full column 15 tunnel code, in that order.`));
 if(food)qs.push(adO("food","The pesticide boxes and the animal feed share the vehicle. What does ADR require?",[["Keep them apart: a full-height partition or at least 0.8 m, unless the 6.1 packages are overpacked or covered",1],["Nothing: the food rules only apply to tanks and bulk",0],["Load the feed under the pesticide so any leak is contained",0],["Mark the feed sacks 'Not for human consumption'",0]],"7.5.4: 6.1 and 6.2 packages are kept away from food and animal feed."));
 return {intro:`<p>You're the DGSA for a distributor. Tomorrow's ${veh} (maximum mass ${mass} t) will carry these packages on a GB journey:</p>${tbl}<p class="mt8">Check the load the way a Road case study would.</p>`,qs}}});

// ---------- 3) Written Road case studies ----------
// Each: id, name, tag, sc [[heading,text]], load [[goods, packages, quantity]], q [{q, m, pts [[point,marks]], refs [accepted], a model}]
const DGC=[
{id:"wf",name:"Westmoor Fuels Ltd",tag:"Fuel and gas distributor · 7.5 t box van",
 sc:[["The firm","Westmoor Fuels supplies heating fuel, fuel for machinery and bottled gas to farms and small businesses in Kent and Essex from a depot near Maidstone. It runs six vans and two tankers."],["The vehicle","A box van with a maximum permissible mass of 7.5 tonnes. Two drivers share it on alternate days."],["What happened","On Tuesday the van left with the load below. A DVSA officer stopped it in Essex. The van showed no marks at all, there was one 6 kg dry powder extinguisher in the cab, and the only kit on board was a high-visibility vest and a torch. The driver said: 'It's only a small load, so none of that applies.' His ADR certificate had expired three weeks earlier. His instructions in writing were in Polish only, which is his first language. During the check, the officer saw him using an e-cigarette while unloading at the previous customer on dashcam footage. The planner had routed the van out through the Blackwall Tunnel and back through the Dartford tunnel. The transport document listed the petrol as 'Petrol, 120 litres'."]],
 load:[["UN 1223 KEROSENE, 3, PG III (TC 3, (D/E))","8 × 205-litre steel drums","1,640 litres"],["UN 1978 PROPANE, 2.1 (TC 2, (B/D))","10 × 47-kg cylinders","470 kg"],["UN 1203 PETROL, 3, PG II (TC 2, (D/E))","6 × 20-litre steel jerricans","120 litres"]],
 q:[{q:"The driver says this is a 'small load' under 1.1.3.6. Show whether he's right.",m:4,refs:["1.1.3.6.3","1.1.3.6.4"],pts:[["Kerosene, category 3: 1,640 × 1 = 1,640",1],["Propane, category 2: 470 kg × 3 = 1,410",1],["Petrol, category 2: 120 × 3 = 360",1],["Total 3,410, over 1,000: full ADR applies, so he's wrong",1]],a:"No. Kerosene is category 3: 1,640 × 1 = 1,640. Propane is category 2: 470 kg × 3 = 1,410. Petrol is category 2: 120 × 3 = 360. Total 3,410 points, over the 1,000 limit, so the 1.1.3.6 exemption can't be used (1.1.3.6.3, 1.1.3.6.4)."},
  {q:"The van showed no marks. What should it have displayed, and where?",m:5,refs:["5.3.2.1.1","5.3.2.2.1","5.3.1.5"],pts:[["Orange plates",1],["Front and rear of the transport unit",1],["400 × 300 mm, retro-reflective, black border up to 15 mm",1],["Plain plates: no HIN or UN numbers for packages",1],["No placards: vehicles with packages need them only for classes 1 and 7",1]],a:"Plain orange-coloured plates at the front and rear (5.3.2.1.1), 400 mm × 300 mm, retro-reflective with a black border of no more than 15 mm (5.3.2.2.1). No numbers, because the goods are in packages. No placards: vehicles carrying packages need placards only for classes 1 and 7 (5.3.1.5)."},
  {q:"Only one 6 kg extinguisher was carried. Was this enough? If not, state what's needed.",m:4,refs:["8.1.4.1"],pts:[["No",1],["At least two extinguishers are needed",1],["Over 3.5 t up to 7.5 t: at least 8 kg in total per transport unit",1],["One of at least 2 kg for the engine or cab and one of at least 6 kg, so add a 2 kg",1]],a:"No. Over 3.5 t up to 7.5 t, the transport unit needs at least two extinguishers totalling at least 8 kg: one of at least 2 kg suitable for an engine or cab fire, and one of at least 6 kg (8.1.4.1). The 6 kg on board counts as the larger one, so add at least a 2 kg for the cab."},
  {q:"Apart from the vest and torch, what equipment must be on board?",m:5,refs:["8.1.5.2","8.1.5.3"],pts:[["A wheel chock",1],["Two self-standing warning signs",1],["Eye rinsing liquid (the load has label 3)",1],["Protective gloves and eye protection for each crew member",1],["Shovel, drain seal and a collecting container (label 3)",1]],a:"For the transport unit: a wheel chock and two self-standing warning signs, plus eye rinsing liquid because the load isn't only labels 1 or 2 (8.1.5.2). For each crew member: a warning vest, portable lighting, protective gloves and eye protection (8.1.5.2). Because of label 3: a shovel, a drain seal and a plastic collecting container (8.1.5.3). No escape masks: there's no 2.3 or 6.1 label."},
  {q:"The planner routed the van out through the Blackwall Tunnel (category E) and back through the Dartford tunnel (category C). Was that allowed?",m:4,refs:["8.6.3.2","8.6.4"],pts:[["Kerosene and petrol (D/E): in packages, only E is restricted",1],["Propane (B/D): in packages, D and E are restricted",1],["The most restrictive code, D, applies to the whole load: Blackwall (E) is forbidden",1],["Dartford (C) is allowed",1]],a:"For packaged goods the code after the slash applies. Kerosene and petrol (D/E) restrict E; propane (B/D) restricts D and E. The most restrictive code for the whole load is D (8.6.3.2), so passage through category D and E tunnels is forbidden (8.6.4). Blackwall (E) was not allowed; Dartford (C) was."},
  {q:"Write the correct transport document entries for the petrol and the propane.",m:4,refs:["5.4.1.1.1"],pts:[["UN 1203 PETROL, 3, II, (D/E), in that order",1],["UN 1978 PROPANE, 2.1, (B/D), with no packing group",1],["Number and description of packages: 6 jerricans; 10 cylinders",1],["Total quantity of each: 120 litres; 470 kg",1]],a:"'UN 1203 PETROL, 3, II, (D/E), 6 jerricans, 120 litres' and 'UN 1978 PROPANE, 2.1, (B/D), 10 cylinders, 470 kg', in the order UN number, name, labels, packing group, tunnel code, with consignor and consignee details (5.4.1.1.1)."},
  {q:"The driver used an e-cigarette while unloading. Comment.",m:3,refs:["7.5.9","8.3.5"],pts:[["Not allowed",1],["Smoking, including e-cigarettes and similar devices, is banned during handling near packages and the vehicle",1],["It applies to the crew (8.3.5) and to anyone during handling (7.5.9)",1]],a:"Not allowed. Smoking, including electronic cigarettes and similar devices, is prohibited during handling, in the vicinity of packages and of the vehicle, and inside it (7.5.9, 8.3.5)."},
  {q:"The driver's ADR certificate expired three weeks ago. What's the position?",m:3,refs:["8.2.1","8.2.2.8.2"],pts:[["The load is full ADR, so he must hold a valid certificate",1],["An expired certificate isn't valid: he can't drive this load",1],["He must take the initial course and exam again: a refresher only renews a card before expiry",1]],a:"With a full ADR load he must hold a valid ADR driver training certificate (8.2.1). It has expired, so he can't drive the load. Refresher training renews a certificate only before it expires (8.2.2.8.2); now he must take the initial course and exam again."},
  {q:"The driver's instructions in writing were in Polish only. Is that acceptable?",m:3,refs:["5.4.3.2"],pts:[["Yes, if every crew member can read and understand Polish",1],["The carrier provides the instructions in writing",1],["Before the journey, in a language each crew member can read and understand",1]],a:"Yes, as long as every member of the crew can read and understand Polish. The carrier must give the instructions in writing to the crew before the journey starts, in a language each of them can read and understand (5.4.3.2)."}]},
{id:"bw",name:"Brightwater Pool & Garden Supplies",tag:"Chemicals for pools and gardens · 3.5 t van",
 sc:[["The firm","Brightwater supplies pool chemicals to leisure centres and garden chemicals to farm shops across Devon from a unit in Exeter."],["The vehicle","A 3.5-tonne panel van. The driver also delivers non-dangerous goods on the same round."],["What happened","On Monday the van left with the load below. The driver believed that because no single product reached 333 litres the van was a 'small load'. At the farm shop he found the fish food sacks had been loaded on top of the pesticide box. The pesticide box showed only 'UN 2902' and a 6.1 label. The hypochlorite and the acid jerricans were stacked together in one corner. At a leisure centre, a hypochlorite jerrican was found leaking near a surface water drain."]],
 load:[["UN 1791 HYPOCHLORITE SOLUTION, 8, PG II (TC 2, (E))","12 × 25-litre plastic jerricans","300 litres"],["UN 1789 HYDROCHLORIC ACID, 8, PG II (TC 2, (E))","6 × 25-litre plastic jerricans","150 litres"],["UN 2902 PESTICIDE, LIQUID, TOXIC, N.O.S. (contains cypermethrin), 6.1, PG III (TC 2, (E))","1 fibreboard box with 4 × 5-litre bottles","20 litres"],["Fish food (not dangerous goods)","10 × 15-kg sacks","150 kg"]],
 q:[{q:"Was the driver right that this is a small load?",m:4,refs:["1.1.3.6.3","1.1.3.6.4"],pts:[["Hypochlorite, category 2: 300 × 3 = 900",1],["Acid, category 2: 150 × 3 = 450",1],["Pesticide, category 2: 20 × 3 = 60",1],["Total 1,410 over 1,000: full ADR; the limits apply to the whole load, not each product",1]],a:"No. All three are transport category 2: 300 × 3 = 900, 150 × 3 = 450 and 20 × 3 = 60, total 1,410 points. The 333 limit is for a load of category 2 goods alone; a mixed load is added up with the multipliers (1.1.3.6.3, 1.1.3.6.4), and 1,410 is over 1,000, so full ADR applies."},
  {q:"The manager asks whether the hypochlorite and the acid may travel together. Advise.",m:5,refs:["7.5.2.1","1.4.1.1"],pts:[["Both carry label 8, so the 7.5.2.1 mixed loading table doesn't forbid it",1],["But they react: acid with hypochlorite gives off chlorine gas",1],["Every participant must take measures to avoid foreseeable harm (1.4.1.1)",1],["Load them apart and secure them so a leak from one can't reach the other (7.5.7)",1],["Train the loaders and give written loading instructions",1]],a:"ADR's mixed loading table works on danger labels, and both carry label 8, so 7.5.2.1 doesn't stop them. But hypochlorite and hydrochloric acid react to release chlorine gas. Participants must take appropriate measures to avoid foreseeable damage or injury (1.4.1.1), so load them apart, secured so a leak from one can't reach the other (7.5.7), for example in separate bunded trays, and train the loaders with written instructions."},
  {q:"The fish food was loaded on top of the pesticide box. Comment.",m:4,refs:["7.5.4"],pts:[["Not allowed",1],["Packages with a 6.1 label mustn't be stacked on or near food or animal feed",1],["Separate them with a full-height partition or at least 0.8 m",1],["Unless the 6.1 package has extra packaging or is fully covered",1]],a:"Not allowed. Packages bearing a 6.1 label must not be stacked on, or loaded close to, foodstuffs or animal feed. They must be separated by a full-height partition or by at least 0.8 m, unless the 6.1 packages have additional packaging or are completely covered (7.5.4)."},
  {q:"List the equipment the van must carry for this load.",m:5,refs:["8.1.5.2","8.1.5.3"],pts:[["Wheel chock and two self-standing warning signs",1],["Eye rinsing liquid",1],["Vest, portable lighting, gloves and eye protection for each crew member",1],["An emergency escape mask for each crew member (label 6.1)",1],["Shovel, drain seal and collecting container (label 8)",1]],a:"Per transport unit: a wheel chock, two self-standing warning signs and eye rinsing liquid (8.1.5.2). Per crew member: warning vest, portable lighting, protective gloves and eye protection (8.1.5.2). Because of label 6.1: an emergency escape mask for each crew member; because of label 8: a shovel, a drain seal and a collecting container (8.1.5.3)."},
  {q:"What fire extinguishers does the van need?",m:3,refs:["8.1.4.1"],pts:[["A 2 kg dry powder (or equivalent) for the engine or cab",1],["Up to 3.5 t: at least two extinguishers, 4 kg in total",1],["Suitable for fire classes A, B and C",1]],a:"For a vehicle of up to 3.5 t, at least two extinguishers totalling at least 4 kg: one of at least 2 kg for the engine or cab and another of at least 2 kg, suitable for fire classes A, B and C (8.1.4.1)."},
  {q:"The pesticide box showed only 'UN 2902' and a 6.1 label. Is it correctly marked?",m:4,refs:["5.2.1.10","5.2.1.8.1"],pts:[["UN number and 6.1 label are needed and correct",1],["Orientation arrows on two opposite sides: a combination packaging with liquid inners",1],["No environmentally hazardous mark needed: inner packagings of 5 litres or less",1],["The box must be UN-approved, with a mark allowing PG III (X, Y or Z)",1]],a:"The UN 2902 mark and 6.1 label are right. It also needs orientation arrows on two opposite vertical sides, because it's a combination packaging with liquid inner packagings (5.2.1.10). Cypermethrin is environmentally hazardous, but no mark is needed because the inner bottles are 5 litres or less (5.2.1.8.1). The box must be a UN-approved packaging whose mark allows packing group III."},
  {q:"The driver has no ADR certificate because 'it's only a van'. Comment.",m:3,refs:["8.2.1"],pts:[["The load is above the 1.1.3.6 threshold",1],["He needs an ADR driver training certificate whatever the vehicle mass",1],["A basic course covering packages is needed (no tank module)",1]],a:"Wrong. The load is above the 1.1.3.6 threshold, so the driver needs an ADR driver training certificate whatever the size of the vehicle (8.2.1). The basic course for packages is enough; the tank module isn't needed."},
  {q:"What marks should the van display?",m:4,refs:["5.3.2.1.1","5.3.1.5"],pts:[["Orange plates front and rear",1],["Plain: no numbers for packages",1],["400 × 300 mm (smaller plates allowed only where a vehicle can't take them)",1],["No placards: packages need them only for classes 1 and 7",1]],a:"Plain orange plates at the front and rear (5.3.2.1.1), normally 400 × 300 mm (5.3.2.2.1). No placards, because vehicles carrying packages need them only for classes 1 and 7 (5.3.1.5)."},
  {q:"A hypochlorite jerrican is leaking near a surface water drain. What should the driver do?",m:3,refs:["5.4.3"],pts:[["Follow the instructions in writing: stop, engine off, no ignition sources, call the emergency services",1],["Cover the drain with the drain seal and contain the leak in the collecting container, if safe",1],["Stay upwind; tell the operator, who reports pollution to the Environment Agency",1]],a:"Follow the instructions in writing (5.4.3): stop, engine off, avoid ignition sources, call the emergency services if needed and give them the details. If it's safe, cover the drain with the drain seal and contain the leak with the collecting container. Keep upwind and avoid contact. The operator reports the pollution to the Environment Agency."}]},
{id:"hc",name:"Hartcliffe Coatings Ltd",tag:"Paint manufacturer · 18 t curtainsider",
 sc:[["The firm","Hartcliffe Coatings makes paints and wood treatments near Bristol and delivers to trade counters across the South West."],["The vehicle","An 18-tonne rigid curtainsider."],["What happened","The load below left on Thursday. The yard had fitted class 3 and class 9 placards to both sides and the rear, and an environmentally hazardous mark, as well as plain orange plates. One IBC's marks show its last leakproofness test and inspection was in May 2024; it was filled last week. The 3082 jerricans show only 'UN 3082' and a class 9 label. Before departure the driver noticed a valve on the other IBC weeping. The route goes through a category D tunnel."]],
 load:[["UN 1263 PAINT, 3, PG III (TC 3, (D/E))","2 × 1,000-litre composite IBCs (31HA1)","2,000 litres"],["UN 1263 PAINT, 3, PG II (TC 2, (D/E))","40 × 20-litre steel pails","800 litres"],["UN 3082 ENVIRONMENTALLY HAZARDOUS SUBSTANCE, LIQUID, N.O.S. (contains zinc pyrithione), 9, PG III (TC 3, (-))","10 × 25-litre plastic jerricans","250 litres"],["UN 1950 AEROSOLS, flammable, packed as limited quantities","2 pallets","400 kg gross"]],
 q:[{q:"Is the load within the small load limits?",m:4,refs:["1.1.3.6.3","1.1.3.6.4"],pts:[["IBC paint, category 3: 2,000 × 1 = 2,000",1],["Pails, category 2: 800 × 3 = 2,400",1],["3082, category 3: 250 × 1 = 250",1],["LQ aerosols don't count; total 4,650: full ADR",1]],a:"No. 2,000 × 1 + 800 × 3 + 250 × 1 = 4,650 points, well over 1,000 (1.1.3.6.3, 1.1.3.6.4). The limited quantity aerosols aren't counted."},
  {q:"Comment on the marks fitted to the vehicle.",m:5,refs:["5.3.2.1.1","5.3.1.5","5.3.6"],pts:[["Plain orange plates front and rear: correct",1],["400 × 300 mm, retro-reflective",1],["Class placards aren't required for packages (only classes 1 and 7)",1],["The environmentally hazardous mark on vehicles follows the placard rules, so isn't required here",1],["No LQ vehicle mark needed: under 8 t of LQ goods",1]],a:"Plain orange plates front and rear are right (5.3.2.1.1), 400 × 300 mm (5.3.2.2.1). Placards aren't required, because vehicles carrying packages need them only for classes 1 and 7 (5.3.1.5), and the environmentally hazardous mark on vehicles follows the placarding rules (5.3.6), so it isn't required either. No LQ mark is needed: there's well under 8 tonnes of LQ goods (3.4.13)."},
  {q:"One IBC was last tested and inspected in May 2024 and filled last week. Was that acceptable?",m:5,refs:["6.5.4.4","4.1.2.2"],pts:[["Composite IBCs need a leakproofness test and inspection at least every 2.5 years",1],["May 2024 + 2.5 years = November 2026: overdue when filled",1],["An IBC mustn't be filled and offered for carriage after its test or inspection date has passed",1],["The packer (and filler) shouldn't have used it",1],["Decant into a valid IBC, or have it tested and inspected before use",1]],a:"No. Metal, rigid plastic and composite IBCs need a leakproofness test and inspection at least every 2.5 years (6.5.4.4). The due date was November 2026, so it was overdue when filled. An IBC must not be filled and offered for carriage after that date (4.1.2.2). The packer shouldn't have used it; decant the paint into an IBC in date, or have this one tested and inspected first."},
  {q:"How should the IBCs and the 3082 jerricans be marked and labelled?",m:4,refs:["5.2.1.4","5.2.2.1.7","5.2.1.8"],pts:[["IBCs: UN 1263 and the class 3 label",1],["IBCs over 450 litres: marks and labels on two opposite sides",1],["3082 jerricans: UN 3082 and class 9 label (correct so far)",1],["3082 jerricans also need the environmentally hazardous mark: 25 litres is over 5 litres",1]],a:"Each IBC: UN 1263 and a class 3 label on two opposite sides, as they're over 450 litres (5.2.1.4, 5.2.2.1.7). The 3082 jerricans: UN 3082 and the class 9 label, plus the environmentally hazardous mark, because a 25-litre single packaging isn't covered by the 5-litre exemption (5.2.1.8)."},
  {q:"What fire extinguishers are needed?",m:3,refs:["8.1.4.1"],pts:[["A 2 kg for the engine or cab",1],["Over 7.5 t: at least 12 kg in total per transport unit",1],["At least one of them 6 kg",1]],a:"Over 7.5 t, at least 12 kg in total: one of at least 2 kg for the engine or cab and one of at least 6 kg, with enough more to reach 12 kg, for example two of 6 kg and a 2 kg (8.1.4.1)."},
  {q:"The driver holds a basic ADR certificate covering packages only. Is that enough?",m:3,refs:["8.2.1"],pts:[["Full ADR load: an ADR certificate is needed",1],["IBCs are packages, not tanks",1],["So the basic (packages) course is enough; no tank module",1]],a:"Yes. A full ADR load needs an ADR certificate (8.2.1), and IBCs are packages, not tanks, so the basic course is enough."},
  {q:"Write the transport document entries for the paint in IBCs and in pails.",m:4,refs:["5.4.1.1.1"],pts:[["UN 1263 PAINT, 3, III, (D/E)",1],["2 IBCs, 2,000 litres",1],["UN 1263 PAINT, 3, II, (D/E)",1],["40 pails, 800 litres",1]],a:"'UN 1263 PAINT, 3, III, (D/E), 2 IBCs, 2,000 litres' and 'UN 1263 PAINT, 3, II, (D/E), 40 pails, 800 litres', with consignor and consignee (5.4.1.1.1)."},
  {q:"May the vehicle use the category D tunnel?",m:3,refs:["8.6.4"],pts:[["Paint (D/E) in packages: only category E is restricted",1],["UN 3082 has no tunnel restriction (-)",1],["So the D tunnel may be used; E tunnels may not",1]],a:"Yes. For packages, (D/E) restricts only category E tunnels, and UN 3082 has no restriction (8.6.4). The load may use category A to D tunnels but not E."},
  {q:"The driver saw an IBC valve weeping before departure. What should happen?",m:4,refs:["1.4.3.1","1.4.2.2.3"],pts:[["Leaking packages must not be loaded or carried",1],["The loader mustn't hand over damaged or leaking packages",1],["A carrier who finds an infringement doesn't forward the consignment until it's put right",1],["Make safe: close or fix the valve, contain and clean the spill, or replace the IBC",1]],a:"The IBC mustn't go. The loader must not hand over damaged or leaking packages (1.4.3.1), and a carrier who sees an infringement must not forward the consignment until it's rectified (1.4.2.2.3). Close or repair the valve, contain and clean up any spill, or decant into a sound IBC."}]},
{id:"mc",name:"Medway Clinical Waste Services",tag:"Clinical waste collector · 7.5 t box van",
 sc:[["The firm","Medway collects clinical waste from GP surgeries, dentists and a hospital in Kent and takes it to an incinerator in east London. It also carries specimen boxes for a pathology lab on the same rounds."],["The vehicle","A 7.5-tonne box van with a tail lift."],["What happened","The owner says the firm doesn't need a DGSA because it 'only carries waste'. Each day the van carries well over 1,000 points of UN 3291 clinical waste in UN-approved bins, plus specimen boxes marked UN 3373. On the return trip it collects sealed sandwich trays for the hospital canteen. The planned route uses the Blackwall Tunnel (category E)."]],
 load:[["UN 3291 CLINICAL WASTE, UNSPECIFIED, N.O.S., 6.2 (TC 2, tunnel code (-))","Wheeled bins and sharps boxes","Over the 1.1.3.6 threshold"],["UN 3373 BIOLOGICAL SUBSTANCE, CATEGORY B","Specimen boxes packed to P650","Small"],["Sandwich trays (not dangerous goods)","On the return trip","—"]],
 q:[{q:"The owner says the firm doesn't need a DGSA. Advise.",m:4,refs:["1.8.3.1","1.8.3.2"],pts:[["Any undertaking that carries, packs, loads, fills or unloads dangerous goods must appoint a DGSA",1],["Waste that meets the class criteria is still dangerous goods (UN 3291 is class 6.2)",1],["The 1.8.3.2 exemptions don't fit: daily loads well over the small load limits",1],["The DGSA must hold a valid certificate and produce an annual report",1]],a:"He's wrong. Every undertaking whose activities include the carriage, packing, loading, filling or unloading of dangerous goods must appoint a DGSA (1.8.3.1). UN 3291 clinical waste is class 6.2 dangerous goods. The exemptions in 1.8.3.2 (quantities within 1.1.3.6, occasional work) don't fit daily loads over the threshold. The DGSA must hold a valid certificate and write the annual report (1.8.3.3)."},
  {q:"What rules apply to the UN 3373 specimen boxes?",m:3,refs:["4.1.4.1","P650"],pts:[["Packed to packing instruction P650 (triple packaging)",1],["Marked with UN 3373 in a diamond and 'BIOLOGICAL SUBSTANCE, CATEGORY B'",1],["Packed and marked to P650, no other ADR requirements apply (special provision 319)",1]],a:"They must be packed to packing instruction P650 (4.1.4.1): primary receptacle, secondary packaging and rigid outer, with the UN 3373 diamond mark and the words 'BIOLOGICAL SUBSTANCE, CATEGORY B'. Packed and marked this way, no other ADR requirements apply (special provision 319)."},
  {q:"The sandwich trays travel back in the same van. What does ADR require?",m:4,refs:["7.5.4"],pts:[["Packages with a 6.2 label mustn't be stacked on or near food",1],["Separate with a full-height partition or at least 0.8 m",1],["Unless the 6.2 packages are overpacked or fully covered",1],["After unloading the waste, clean the van if anything leaked before loading food",1]],a:"Packages bearing a 6.2 label must not be stacked on, or loaded close to, foodstuffs: separate them by a full-height partition or at least 0.8 m, unless the packages have additional packaging or are completely covered (7.5.4). If anything has leaked, the van must be cleaned before it's reloaded (7.5.8.1)."},
  {q:"May the van use the Blackwall Tunnel (category E)?",m:4,refs:["1.9.5.2.2","8.6.4"],pts:[["UN 3291 has tunnel code (-): no restriction",1],["UN 3373 packed to P650 isn't subject to other ADR rules",1],["Category E tunnels restrict all dangerous goods except a short list including UN 3291 and 3373",1],["So the Blackwall Tunnel may be used",1]],a:"Yes. UN 3291 has no tunnel restriction code ((-)), and UN 3373 packed to P650 isn't subject to the rest of ADR. Category E restricts all dangerous goods other than UN 2919, 3291, 3331, 3359 and 3373 (1.9.5.2.2). The route is allowed."},
  {q:"Does the firm need a security plan?",m:4,refs:["1.10.3.1.2","1.10.2"],pts:[["UN 3291 isn't high consequence: in class 6.2 only Category A is",1],["So no security plan is required",1],["Staff still need security awareness training",1],["Each crew member carries photo ID",1]],a:"No. In class 6.2 only Category A infectious substances are high consequence dangerous goods (1.10.3.1.2), so no security plan is needed (1.10.3.2). The general security provisions still apply: security awareness training (1.10.2) and photo ID for each crew member (1.10.1.4)."},
  {q:"What 8.1.5 equipment must the van carry?",m:4,refs:["8.1.5.2","8.1.5.3"],pts:[["Wheel chock and two self-standing warning signs",1],["Eye rinsing liquid (label 6.2 isn't exempt)",1],["Vest, portable lighting, gloves and eye protection for each crew member",1],["No escape masks or shovel/drain seal: not required for label 6.2",1]],a:"A wheel chock, two self-standing warning signs and eye rinsing liquid; for each crew member a warning vest, portable lighting, protective gloves and eye protection (8.1.5.2). Escape masks (labels 2.3, 6.1) and the shovel, drain seal and collecting container (labels 3, 4.1, 4.3, 8, 9) aren't required for label 6.2 (8.1.5.3)."},
  {q:"What fire extinguishers are needed?",m:4,refs:["8.1.4.1"],pts:[["A 2 kg for the engine or cab",1],["Over 3.5 t up to 7.5 t: at least 8 kg in total per transport unit",1],["At least one of 6 kg",1],["Suitable for fire classes A, B and C",1]],a:"Over 3.5 t up to 7.5 t, at least two extinguishers totalling at least 8 kg: one of at least 2 kg for the engine or cab and one of at least 6 kg, suitable for fire classes A, B and C (8.1.4.1)."},
  {q:"How should the van be marked?",m:4,refs:["5.3.2.1.1","5.3.1.5"],pts:[["Plain orange plates front and rear",1],["400 × 300 mm",1],["No placards: packages need them only for classes 1 and 7",1],["Plates covered or removed when no dangerous goods are carried",1]],a:"Plain orange plates at the front and rear (5.3.2.1.1), 400 × 300 mm. No placards, since it carries packages of class 6.2 only (5.3.1.5). Cover or remove the plates when the van carries no dangerous goods."},
  {q:"What training do the drivers and loaders need?",m:4,refs:["8.2.1","1.3.2"],pts:[["Drivers: an ADR driver training certificate (full ADR load)",1],["Everyone involved: general awareness, function-specific and safety training",1],["Refreshed periodically",1],["Records kept by the employer",1]],a:"Drivers need an ADR driver training certificate because the load is above the threshold (8.2.1). Everyone involved, including loaders, needs general awareness, function-specific and safety training (1.3.2), refreshed periodically, with records kept by the employer (1.3.3)."}]},
{id:"ng",name:"Northbridge Gas Services",tag:"Welding and catering gases · 3.5 t van",
 sc:[["The firm","Northbridge supplies welding gases and catering propane to workshops and pubs around Leeds."],["The vehicle","A 3.5-tonne closed panel van with no ventilation."],["What happened","On Monday the van carried the load below. The cylinders were standing loose in the back. The doors carried no warning. On Tuesday the manager wants to add ten more 19-kg propane cylinders to the same round."]],
 load:[["UN 1072 OXYGEN, COMPRESSED, 2.2 (5.1) (TC 3, (E))","4 × 50-litre (water capacity) cylinders","200 litres"],["UN 1001 ACETYLENE, DISSOLVED, 2.1 (TC 2, (B/D))","4 cylinders, 8 kg of acetylene each","32 kg"],["UN 1066 NITROGEN, COMPRESSED, 2.2 (TC 3, (E))","2 × 50-litre (water capacity) cylinders","100 litres"],["UN 1978 PROPANE, 2.1 (TC 2, (B/D))","6 × 19-kg cylinders","114 kg"]],
 q:[{q:"Is Monday's load within 1.1.3.6? Show your working.",m:4,refs:["1.1.3.6.3","1.1.3.6.4"],pts:[["Compressed gases count water capacity: oxygen 200 + nitrogen 100 = 300 (category 3, × 1)",1],["Dissolved and liquefied gases count net mass: acetylene 32 + propane 114 = 146 kg (category 2)",1],["146 × 3 = 438",1],["Total 738: within 1,000, so the small load exemption applies",1]],a:"Compressed gases are counted by the receptacles' water capacity: 200 + 100 = 300 litres of category 3 (× 1) = 300. Dissolved and liquefied gases by net mass: 32 + 114 = 146 kg of category 2 (× 3) = 438. Total 738, within 1,000, so 1.1.3.6 applies (1.1.3.6.3, 1.1.3.6.4)."},
  {q:"Which requirements still apply to Monday's load?",m:5,refs:["1.1.3.6.2"],pts:[["One 2 kg dry powder extinguisher",1],["Training for the driver under Chapter 1.3 (8.2.3)",1],["Stowage and securing of the load",1],["Listed CV provisions such as CV36 for gases",1],["No plates, ADR certificate, 8.1.5 kit or instructions in writing needed",1]],a:"Under 1.1.3.6.2 most of Part 8 and Chapter 5.3 fall away: no plates, no ADR certificate, no 8.1.5 kit and no instructions in writing. But one 2 kg extinguisher is needed (8.1.4.2), the driver needs Chapter 1.3 training (8.2.3), the load must be stowed and secured (7.5.7), and listed provisions such as CV36 still apply."},
  {q:"The closed van has no ventilation and no warning on its doors. What does CV36 require?",m:4,refs:["7.5.11"],pts:[["Gases should preferably go in open or ventilated vehicles",1],["If a closed vehicle is used, the cargo doors carry a warning",1],["'WARNING NO VENTILATION OPEN WITH CAUTION'",1],["Letters at least 25 mm high",1]],a:"CV36 (7.5.11): packages of gases should preferably be loaded in open or ventilated vehicles. Where that isn't possible, the cargo doors must be marked 'WARNING NO VENTILATION OPEN WITH CAUTION' in letters at least 25 mm high."},
  {q:"On Tuesday ten more 19-kg propane cylinders are added. What changes?",m:6,refs:["1.1.3.6.4","8.1.4.1","8.1.5.2"],pts:[["190 kg × 3 = 570 more: total 1,308, over 1,000, so full ADR",1],["Plain orange plates front and rear",1],["The driver needs an ADR driver training certificate",1],["Extinguishers totalling at least 4 kg (up to 3.5 t): 2 kg for the cab and another 2 kg",1],["8.1.5 kit, including eye rinse because oxygen carries a 5.1 label; no shovel or drain seal for gases",1],["Instructions in writing on board; packaged (B/D) code bans D and E tunnels",1]],a:"Propane adds 190 × 3 = 570: total 1,308, over 1,000, so full ADR applies (1.1.3.6.4). The van needs plain orange plates (5.3.2.1.1), a driver with an ADR certificate (8.2.1), at least 4 kg of extinguishers in total: a 2 kg for the cab and another 2 kg (8.1.4.1), the 8.1.5 kit including eye rinse, because the oxygen's 5.1 label isn't in the exempt list (8.1.5.2), the instructions in writing (5.4.3), and it may not use category D or E tunnels because of the (B/D) code (8.6.4)."},
  {q:"The cylinders were standing loose. Comment.",m:4,refs:["7.5.7.1","7.5.11"],pts:[["Not acceptable: packages must be secured so they can't move",1],["CV10: lay cylinders lengthways or crossways",1],["Upright only if stable or held in a device that stops them falling",1],["CV9: don't throw or knock them; stow so they can't overturn",1]],a:"Not acceptable. The load must be secured so it can't move (7.5.7.1). Under CV10, cylinders are laid parallel or at right angles to the vehicle's length, or carried upright only if stable or held in a device that stops them falling; under CV9 they mustn't be thrown or knocked and must be stowed so they can't overturn (7.5.11)."},
  {q:"May the propane travel with the oxygen?",m:4,refs:["7.5.2.1"],pts:[["Yes: the 7.5.2.1 table allows labels 2.1, 2.2 and 5.1 together",1],["Mixed loading bans mainly involve class 1",1],["A package with a subsidiary label must satisfy the table for each label",1],["Good practice: secure them apart and keep valves protected",1]],a:"Yes. The mixed loading table in 7.5.2.1 allows labels 2.1, 2.2 and 5.1 together; the bans there mainly involve class 1. A package with a subsidiary label (oxygen 2.2 + 5.1) must satisfy the table for each label. Good practice is to secure them apart with valves protected."},
  {q:"What training must the driver have, even on Monday?",m:4,refs:["8.2.3","1.3.2"],pts:[["Chapter 1.3 training applies even under 1.1.3.6 (8.2.3)",1],["General awareness, function-specific and safety training",1],["Refresher training periodically",1],["Records kept by the employer and checked when someone starts",1]],a:"Even under 1.1.3.6 the driver must be trained under Chapter 1.3 (8.2.3): general awareness, function-specific and safety training (1.3.2), refreshed periodically, with records kept by the employer (1.3.3)."},
  {q:"Does Chapter 1.10 (security) apply on Monday, and would it after Tuesday's change?",m:4,refs:["1.10.4","1.10.3.1.2"],pts:[["Monday: Chapter 1.10 doesn't apply to quantities within 1.1.3.6",1],["Tuesday: the general security rules apply (1.10.1, 1.10.2)",1],["Including photo ID for each crew member",1],["No security plan: these gases aren't high consequence in packages",1]],a:"On Monday Chapter 1.10 doesn't apply, because the quantities are within 1.1.3.6 (1.10.4). After Tuesday's change the general security provisions apply, including security awareness (1.10.2) and photo ID (1.10.1.4). No security plan is needed: in packages only toxic gases are high consequence (1.10.3.1.2)."}]},
{id:"eb",name:"Eastgate Battery Recycling",tag:"Waste battery collections · 26 t bulk vehicle",
 sc:[["The firm","Eastgate collects scrap lead-acid batteries from garages in the West Midlands and takes them to a smelter in Leicestershire."],["The vehicle","A 26-tonne rigid with a closed, lidded tipping body. The batteries are loaded loose."],["What happened","On Wednesday the vehicle collected about 6,000 kg of scrap batteries. The manager said 'bulk isn't packages, so ADR doesn't apply'. At the smelter the body was tipped and about 1,200 kg spilled onto the public road; acid ran towards a drain and the road was closed for four hours. Back at the yard, acid residues were found in the body."]],
 load:[["UN 2794 BATTERIES, WET, FILLED WITH ACID, 8 (TC 3, (E)), waste","Loose, in bulk","About 6,000 kg"]],
 q:[{q:"The manager says ADR doesn't apply because the batteries aren't in packages. Comment.",m:3,refs:["1.1.3.6","7.3.1"],pts:[["ADR applies to bulk as well as packages",1],["The small load exemption is for packages only, so never for bulk",1],["Full ADR applies: driver certificate, plates, placards, kit and documents",1]],a:"Wrong. ADR covers bulk carriage too. The 1.1.3.6 exemption is for packages only, so bulk is always fully regulated: driver certificate, marks, equipment and documents all apply."},
  {q:"May the batteries be carried loose?",m:4,refs:["7.3.1.1","7.3.3"],pts:[["Bulk only where Table A allows it (BK in column 10 or VC in column 17)",1],["UN 2794 has VC1 and VC2",1],["With the extra conditions in AP8",1],["So a sheeted or closed body meeting AP8 may be used",1]],a:"Bulk is allowed only where Table A gives a BK (column 10) or VC (column 17) code (7.3.1.1). UN 2794 has VC1 (sheeted) and VC2 (closed) with the additional provision AP8 (7.3.3), so the closed body may be used if it meets AP8."},
  {q:"What marks should the vehicle display?",m:5,refs:["5.3.1","5.3.2.1"],pts:[["Class 8 placards",1],["On both sides and the rear (bulk)",1],["Orange plates with the HIN (80) and UN number (2794)",1],["Numbered plates on the sides; with one substance, front and rear numbered plates may replace them",1],["GB national carriage in a UK vehicle: the Emergency Action Code replaces the HIN (CDG reg 6, Sch 1)",1]],a:"Class 8 placards on both sides and the rear, as it carries bulk (5.3.1). Orange plates showing HIN 80 over UN 2794 on the sides; as there's only one substance, front and rear plates with the numbers can replace the side plates (5.3.2.1). On a GB national journey in a UK vehicle, the Emergency Action Code replaces the HIN (CDG2009 reg 6, Sch 1, Pt 1, para 1)."},
  {q:"Write the transport document entry.",m:4,refs:["5.4.1.1.3","5.4.1.1.1"],pts:[["WASTE before the proper shipping name",1],["UN 2794 WASTE BATTERIES, WET, FILLED WITH ACID, 8",1],["No packing group; tunnel code (E)",1],["Total quantity, about 6,000 kg, with consignor and consignee",1]],a:"'UN 2794 WASTE BATTERIES, WET, FILLED WITH ACID, 8, (E)', about 6,000 kg, with consignor and consignee (5.4.1.1.1). WASTE goes before the proper shipping name (5.4.1.1.3). There's no packing group for this entry."},
  {q:"What fire extinguishers and equipment are needed?",m:4,refs:["8.1.4.1","8.1.5.2","8.1.5.3"],pts:[["At least 12 kg in total: one of 2 kg for the cab, one of 6 kg, and more to make 12",1],["Wheel chock, two warning signs and eye rinsing liquid",1],["Vest, portable lighting, gloves and eye protection for each crew member",1],["Shovel, drain seal and collecting container (label 8)",1]],a:"Over 7.5 t: at least 12 kg of extinguishers in total, including one of at least 2 kg for the cab and one of at least 6 kg (8.1.4.1). A wheel chock, two warning signs and eye rinse; for each crew member a vest, portable lighting, gloves and eye protection (8.1.5.2); and for label 8 a shovel, drain seal and collecting container (8.1.5.3)."},
  {q:"May the vehicle use the Mersey tunnels (category D) and the Blackwall Tunnel (category E)?",m:3,refs:["8.6.4"],pts:[["Code (E): only category E tunnels are restricted",1],["A single code applies whether in bulk or packages",1],["Mersey (D) allowed; Blackwall (E) forbidden",1]],a:"UN 2794 has tunnel code (E), which applies to all carriage, so only category E tunnels are restricted (8.6.4). The Mersey tunnels (D) may be used; the Blackwall Tunnel (E) may not."},
  {q:"Is the spill at the smelter reportable?",m:4,refs:["1.8.5.1","1.8.5.3"],pts:[["Category 3 product loss of 1,000 kg or more: 1,200 kg is reportable",1],["The road was closed for at least 3 hours: also reportable",1],["Report within one month to the competent authority (DfT in GB)",1],["Using the 1.8.5.4 model; by the unloader or carrier as relevant",1]],a:"Yes. A loss of 1,000 kg or more of a category 3 product meets the criteria, and so does a road closure of at least 3 hours (1.8.5.3). The participant involved (here the unloader and carrier) makes sure a report on the 1.8.5.4 model reaches DfT within one month (1.8.5.1)."},
  {q:"Does Eastgate need a DGSA? What else should it have in place?",m:4,refs:["1.8.3.1","1.3.3"],pts:[["It carries, loads and unloads dangerous goods: it must appoint a DGSA",1],["No 1.8.3.2 exemption: regular bulk loads",1],["The DGSA writes an annual report (kept 5 years)",1],["Drivers hold ADR certificates; all staff trained with records kept",1]],a:"Yes. It carries, loads and unloads dangerous goods (1.8.3.1), and regular bulk loads can't use the 1.8.3.2 exemptions. The DGSA writes the annual report (1.8.3.3). Drivers need ADR certificates (8.2.1) and all staff need Chapter 1.3 training with records kept (1.3.3)."},
  {q:"Acid residues were found in the body after unloading. What must happen?",m:4,refs:["7.5.8.1","1.4.3.7"],pts:[["Clean the body as soon as possible, and before reloading",1],["The unloader makes sure it's cleaned and decontaminated",1],["Until cleaned it's treated as empty uncleaned: plates and placards stay",1],["Remove the placards and cover the plates once it's clean",1]],a:"The body must be cleaned as soon as possible and before it's reloaded (7.5.8.1); the unloader makes sure this is done (1.4.3.7). Until then it's an empty uncleaned vehicle and keeps its placards and plates; they're removed or covered once it's clean."}]}
];
const dgcMax=c=>c.q.reduce((s,p)=>s+p.m,0);
const DGK={road:["practise/dgcs","Road case studies",75],core:["practise/dgcore","Core practice papers",75],all:["practise/dgall","All classes practice papers",105]};
const dgcK=c=>DGK[c.kind||"road"];const dgcLab=(c,i)=>c.kind?`Q${i+1}`:`(${String.fromCharCode(97+i)})`;
const dgcKey=(ci,qi,r)=>`dgc:${DGC[ci].id}:${qi}${r?":r":""}`;
let DGCT=null;
function dgcTimer(c){const el=$("#dgtm");if(!el)return;let t=null;try{t=JSON.parse(localStorage.getItem("tt_dgt")||"null")}catch(e){}
 const mins=dgcK(c)[2];
 if(!t||t.id!==c.id){el.innerHTML=`<button class="btn ghost" type="button" id="dggo">${ic("clock")}Start ${Math.floor(mins/60)} h ${mins%60} min timer</button>`;$("#dggo").onclick=()=>{try{localStorage.setItem("tt_dgt",JSON.stringify({id:c.id,end:Date.now()+mins*60000}))}catch(e){}dgcTimer(c)};clearInterval(DGCT);return}
 const draw=()=>{const left=Math.max(0,t.end-Date.now()),m=Math.floor(left/60000),s=Math.floor(left%60000/1000);const box=$("#dgtl");if(!box){clearInterval(DGCT);return}box.textContent=left?`${Math.floor(m/60)}:${String(m%60).padStart(2,"0")}:${String(s).padStart(2,"0")} left`:"Time's up";box.style.color=left<10*60000?"var(--red)":""};
 el.innerHTML=`<span class="big" id="dgtl" style="font-size:22px;font-variant-numeric:tabular-nums"></span> <button class="btn ghost" type="button" id="dgstop">Stop</button>`;$("#dgstop").onclick=()=>{try{localStorage.removeItem("tt_dgt")}catch(e){}dgcTimer(c)};
 clearInterval(DGCT);draw();DGCT=setInterval(draw,1000)}
const dgcSc=c=>{st.dgc=st.dgc||{};return c.q.map((_,qi)=>st.dgc[c.id+qi])};
const dgwProg=(f,w)=>{st.dgc=st.dgc||{};const L=DGC.filter(f),n=L.reduce((a,c)=>a+dgcSc(c).filter(x=>x!=null).length,0),all=L.reduce((a,c)=>a+c.q.length,0);return n?`${n} of ${all} ${w} marked`:"Not started"};
function dgcHome(){
 const el=$("#v-practise");st.dgc=st.dgc||{};
 el.innerHTML=`${BACK("learn/dgsa","DGSA safety adviser")}<div class="stack mt8">${PHEAD("DGSA Road case studies","Six case studies in the style of Section A of the Road paper (35 marks each). Read the scenario, answer each part with a reference, then mark it.")}
 <div class="hub">${DGC.map((c,i)=>c.kind?"":(()=>{const sc=dgcSc(c),tot=sc.reduce((s,x)=>s+(x||0),0),done=sc.filter(x=>x!=null).length;return `<a class="hcard" href="#practise/dgcs/${i}" style="--tc:${UC[17+(i%6)]}"><span class="hi">${ic("truck")}</span><span class="ht"><b>${esc(c.name)}</b><span class="hd">${esc(c.tag)}</span><span class="hm">${done?`${tot} / ${dgcMax(c)} · ${done} of ${c.q.length} parts marked`:`${c.q.length} parts · ${dgcMax(c)} marks`}</span></span></a>`})()).join("")}</div>
 ${HUB([{h:"practise/pr/dgp_case",c:UC[22],i:"truck",t:"Road load check",d:"A new mixed load every go, marked for you",m:(st.pr||{}).dgp_case!=null?`Best ${(st.pr||{}).dgp_case}%`:"Not tried"},{h:"practise/pr/dgp_ref",c:UC[22],i:"doc",t:"Find it in ADR",d:"Ten situations: type the reference",m:(st.pr||{}).dgp_ref!=null?`Best ${(st.pr||{}).dgp_ref}%`:"Not tried"}])}
 <div class="card"><h2 class="h3">How the real Road paper works</h2><ul class="small mt8" style="padding-left:18px;line-height:1.6"><li>1 hour 45 minutes, 50 marks: one case study from a choice (Section A, 35 marks), then short questions (Section B, 15 marks). Pass mark 32.</li><li>Answer every part in the light of the whole scenario, not as stand-alone questions.</li><li>Give ADR references to the sub-section (e.g. 5.4.1.1.1) and CDG 2009 references by regulation, schedule, part and paragraph when asked. Marks can be lost if reference detail is missing.</li><li>You may take in printed ADR, CDG 2009, the EAC list and the derogations.</li></ul><p class="small mt8">These case studies are written for this app; they aren't Qualifications Scotland papers. Allow about 75 minutes for one.</p><a class="btn ghost mt" href="${SRC.dg_road[1]}" target="_blank" rel="noopener">GOV.UK Road sample paper</a></div></div>`;
}
function dgcPaper(ci,tab){
 const c=DGC[ci];if(!c)return dgcHome();tab=tab==null?0:tab;const el=$("#v-practise");st.dgc=st.dgc||{};
 const tabs=[c.kind?"Instructions":"Scenario"].concat(c.q.map((q,i)=>`${dgcLab(c,i)}${st.dgc[c.id+i]!=null?` ${st.dgc[c.id+i]}/${q.m}`:""}`));
 let body="";
 if(tab===0)body=`<div class="card"><p class="eyebrow">${c.kind?"Practice paper":"Case study"} · ${dgcMax(c)} marks</p><h2 class="h2 mt8">${esc(c.name)}</h2>${c.sc.map(([h,t])=>`<h3 class="h3 mt">${esc(h)}</h3><p class="small mt8" style="font-size:15px;line-height:1.6">${esc(t)}</p>`).join("")}
  ${c.load?`<h3 class="h3 mt">The load</h3><div style="overflow-x:auto"><table class="prrec mt8"><tbody><tr><th>Goods</th><th>Packaging</th><th>Quantity</th></tr>${c.load.map(r=>`<tr>${r.map(x=>`<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:""}
  <p class="small mt">${c.kind?"Answer every question. Give a reference to the sub-section wherever you can.":"Read it all twice, list every dangerous good with its Table A data, then work through the parts in order."}</p><button class="btn mt" type="button" data-tab="1">Start ${c.kind?"question 1":"part (a)"}${ic("arrow")}</button></div>`;
 else{const qi=tab-1,q=c.q[qi];
  body=`<div class="card"><div class="row" style="justify-content:space-between;gap:12px;align-items:flex-start"><p style="font-size:17px;font-weight:600;white-space:pre-line">${dgcLab(c,qi)} ${esc(q.q)}</p><span class="tag">${q.m} marks</span></div>${c.kind?"":`<p class="small mt8">Scenario: ${esc(c.name)}.</p>`}
  <textarea class="mt8 p2a" data-k="${dgcKey(ci,qi)}" placeholder="Your answer: the point, why, and what should happen.">${esc(drafts[dgcKey(ci,qi)]||"")}</textarea>
  <label class="small mt8" style="display:block">References<input type="text" class="p2r" data-k="${dgcKey(ci,qi,1)}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(drafts[dgcKey(ci,qi,1)]||"")}" placeholder="e.g. 8.1.4.1"></label>
  <div class="p2m" id="p2m0"></div></div>
  <div class="card"><div class="row" style="gap:10px;flex-wrap:wrap"><button class="btn" type="button" id="p2ai" hidden>Mark with Claude</button><button class="btn ghost" type="button" id="p2self">Mark it myself</button>${qi<c.q.length-1?`<button class="btn ghost" type="button" data-tab="${tab+1}">Next ${c.kind?"question":"part"}${ic("arrow")}</button>`:`<a class="btn ghost" href="#${dgcK(c)[0]}">All ${c.kind?"papers":"case studies"}</a>`}</div><p class="small mt8" id="p2st"></p><div id="p2sum"></div></div>`}
 el.innerHTML=`${BACK(dgcK(c)[0],dgcK(c)[1])}<div class="stack mt8"><div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:10px"><h1 class="h2">${esc(c.name)}</h1><div id="dgtm" class="row" style="gap:10px"></div></div><div class="segtabs">${tabs.map((t,i)=>`<button type="button" data-tab="${i}" aria-pressed="${i===tab}">${esc(t)}</button>`).join("")}</div>${body}</div>`;
 dgcTimer(c);
 el.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>{dgcPaper(ci,+b.dataset.tab);scrollTo(0,0)}));
 if(tab===0)return;
 const qi=tab-1;
 el.querySelectorAll(".p2a,.p2r").forEach(t=>t.addEventListener("input",()=>{drafts[t.dataset.k]=t.value;try{localStorage.setItem("trt2d",JSON.stringify(drafts))}catch(e){}}));
 $("#p2self").addEventListener("click",()=>dgcMarking(ci,qi,null));
 if(window.claude&&claude.use)claude.use("sample").then(s=>{if(!s)return;const b=$("#p2ai");if(!b)return;b.hidden=false;b.onclick=()=>dgcClaude(ci,qi,s)}).catch(()=>{});
}
function dgcMarking(ci,qi,ai){
 const c=DGC[ci],q=c.q[qi],rv=drafts[dgcKey(ci,qi,1)]||"",rm=q.refs.length?q.refs.reduce((m,a)=>Math.max(m,dgRefMark(rv,[a])),0):1,cap=rm===1?q.m:q.m-1,hit=new Set(((ai&&ai.hit)||[]).map(Number));
 $("#p2m0").innerHTML=`<h3 class="h3 mt">Marking points</h3><p class="small mt8">Tick each point your answer clearly makes and applies to the scenario.</p>${ai&&ai.feedback?`<p class="small mt8 p2fb"></p>`:""}<ul class="pts">${q.pts.map(([t,mk],k)=>`<li><label><input type="checkbox" data-mk="${mk}"${hit.has(k)?" checked":""}><span>${esc(t)} <b>(${mk})</b></span></label></li>`).join("")}</ul>
 <ul class="nbck mt8">${!q.refs.length?prRes(1,"No reference needed for this question",""):prRes(rm===1,`References: ${q.refs.join(", ")}`,rm===1?"Your reference matches.":rm?`Nearly: you put ${esc(rv)}; give the full sub-section. Capped at ${cap} marks.`:`${rv?`You put ${esc(rv)}. `:"No reference given. "}Marks can be lost without the reference: capped at ${cap}.`)}</ul>
 <details class="mt8"><summary class="small" style="cursor:pointer;font-weight:600">Model answer</summary><p class="small mt8" style="line-height:1.6">${esc(q.a)}</p></details>`;
 if(ai&&ai.feedback)$("#p2m0").querySelector(".p2fb").textContent="Claude: "+ai.feedback;
 const score=()=>Math.min(cap,[...document.querySelectorAll("#p2m0 input:checked")].reduce((a,x)=>a+(+x.dataset.mk),0));
 const pass=Math.ceil(q.m*.64);
 $("#p2sum").innerHTML=`<div class="row mt" style="justify-content:space-between;flex-wrap:wrap;gap:10px"><p><span class="big" id="p2tot">0</span> <span class="small">/ ${q.m} (${pass} is the 64% pass level)</span></p><button class="btn" type="button" id="p2save">Save score</button></div>`;
 const upd=()=>{$("#p2tot").textContent=score()};upd();
 $("#p2m0").addEventListener("change",upd);
 $("#p2save").addEventListener("click",()=>{const s=score(),k=c.id+qi,prev=st.dgc[k];if(s>(prev||0))addXP(s-(prev||0));st.dgc[k]=Math.max(prev||0,s);save();refresh();$("#p2save").textContent=s>=pass?"Saved · at or above pass level":"Saved";$("#p2save").disabled=true});
 $("#p2m0").scrollIntoView({block:"nearest"});
}
async function dgcClaude(ci,qi,sample){
 const c=DGC[ci],q=c.q[qi],ans=(drafts[dgcKey(ci,qi)]||"").trim(),rv=(drafts[dgcKey(ci,qi,1)]||"").trim();
 if(!ans){$("#p2st").textContent="Write an answer first.";return}
 const b=$("#p2ai");b.disabled=true;$("#p2st").textContent="Claude is marking your answer…";
 const prompt=`You are a strict, fair DGSA (Dangerous Goods Safety Adviser) ${c.kind==="core"?"Core":c.kind==="all"?"All classes":"Road"} examiner in Great Britain, marking against ADR and CDG 2009. Award a marking point only if the answer clearly makes it and applies it to the question; don't award vague or wrong statements.

${c.kind?"PRACTICE PAPER":"CASE STUDY"}: ${c.name}
${c.sc.map(([h,t])=>h+": "+t).join("\n")}
${c.load?"LOAD: "+c.load.map(r=>r.join("; ")).join(" | "):""}

${c.kind?"QUESTION":"PART"} [max ${q.m} marks]: ${q.q}
Marking points (index: text [marks]):
${q.pts.map(([t,m],k)=>`${k}: ${t} [${m}]`).join("\n")}
Expected references: ${q.refs.join(", ")}
Candidate's answer:
"""${ans}"""
Candidate's references: "${rv||"(none)"}"

Reply with JSON only, no other text:
{"hit":[indices of marking points earned],"feedback":"2 to 3 short sentences in plain British English: what earned marks, what was missing, and whether the references were precise enough"}`;
 try{
  const r=await sample.json(prompt,{modelTier:"default"});
  if(!r||!Array.isArray(r.hit))throw{message:"no result"};
  $("#p2st").textContent="Marked by Claude. Check the ticks, change any you disagree with, then save.";dgcMarking(ci,qi,r);
 }catch(e){const cd=e&&e.code;$("#p2st").textContent=cd==="not_granted"?"Claude marking isn't allowed here. Mark it yourself instead.":cd==="rate_limited"?"Too many requests just now. Try again in a minute, or mark it yourself.":"Claude couldn't mark this just now. Mark it yourself instead.";if(cd==="not_granted")b.hidden=true}
 b.disabled=false;
}
// ----- routes and entry points -----
{const _rP=renderPractise;renderPractise=function(sub){
 if(sub==="dgcs"){const h=location.hash.slice(1).split("/");return h[2]!=null&&DGC[+h[2]]?dgcPaper(+h[2]):dgcHome()}
 if(sub==="dgcore"||sub==="dgall")return dgwHome(sub==="dgcore"?"core":"all");
 _rP(sub);
 const hm=$("#v-practise .hubmodes");if(hm&&!hm.querySelector("[data-dgm]"))hm.insertAdjacentHTML("beforeend",
 `<a class="mode m23" data-dgm href="#practise/dgcs" style="text-decoration:none;color:inherit"><span class="mi">${ic("truck")}</span><span><b>DGSA Road exam practice</b><span class="small">Written Road case studies, Core and All classes papers, a load checker, a classification drill and a find-it-in-ADR drill.</span><span class="meta" style="display:block">${DGC.filter(c=>!c.kind).length} case studies · ${DGC.filter(c=>c.kind).length} written papers</span></span></a>`)}}
{const _rL=renderLearn;renderLearn=function(k){_rL(k);
 if(k==="dgsa"&&!$("#v-learn [data-dgx]")){const hubs=[...document.querySelectorAll("#v-learn .hub")],h=hubs[hubs.length-1];if(h)h.insertAdjacentHTML("afterend",`<div data-dgx><h2 class="h3 mt">Exam practice</h2>${HUB([
  {h:"practise/dgcs",c:UC[22],i:"truck",t:"Road case studies",d:`${DGC.filter(c=>!c.kind).length} written case studies in the Section A style, with references`,m:dgwProg(c=>!c.kind,"parts")},
  {h:"practise/dgcore",c:UC[17],i:"doc",t:"Core practice papers",d:`${DGC.filter(c=>c.kind==="core").length} papers of 10 written questions, 50 marks each`,m:dgwProg(c=>c.kind==="core","questions")},
  {h:"practise/dgall",c:UC[18],i:"flame",t:"All classes practice papers",d:`${DGC.filter(c=>c.kind==="all").length} papers of 8 written questions, 50 marks each`,m:dgwProg(c=>c.kind==="all","questions")},
  {h:"practise/pr/dgp_cls",c:UC[18],i:"flame",t:"Classify from test data",d:"New test data every go: class, packing group, precedence, entry",m:(st.pr||{}).dgp_cls!=null?`Best ${(st.pr||{}).dgp_cls}%`:"Not tried"},
  {h:"practise/pr/dgp_case",c:UC[22],i:"chart",t:"Road load check",d:"A new mixed load every go, marked for you",m:(st.pr||{}).dgp_case!=null?`Best ${(st.pr||{}).dgp_case}%`:"Not tried"},
  {h:"practise/pr/dgp_ref",c:UC[22],i:"doc",t:"Find it in ADR",d:"Type the reference for ten situations",m:(st.pr||{}).dgp_ref!=null?`Best ${(st.pr||{}).dgp_ref}%`:"Not tried"}])}</div>`)}}}
