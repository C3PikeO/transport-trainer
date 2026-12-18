// ===================== ADR practicals (Dec 2026): one per ADR topic, new scenario every go =====================
// Each practical: ADP[k] = {k, tk (topic), t, u (unit number), i, d, gen()}; gen returns {intro, qs:[{id,ty:'one'|'many'|'num',q,o|ans,tol,lab,why}]}.
// Uses the p3 helpers from prac3.js. Facts as in the ADR lessons (GOV.UK, HSE CDG manual, ONR, ADR 2025/2027).
const ADP={};
const adO=(id,q,o,why)=>({id,ty:"one",q,o:o.map((x,j)=>["v"+j,x[0],x[1]?1:0,x[2]||why||""])});
const adM=(id,q,o)=>({id,ty:"many",q,o:o.map((x,j)=>["v"+j,x[0],x[1]?1:0,x[2]||""])});
const adN=(id,q,lab,ans,tol,why)=>({id,ty:"num",q,lab,ans,tol:tol||0,why:why||""});
const adPick=(a,n)=>prShuf(a).slice(0,n);
const adF=x=>Number.isInteger(x)?x.toLocaleString():x.toLocaleString(undefined,{maximumFractionDigits:2});
const adMon=["January","February","March","April","May","June","July","August","September","October","November","December"];
const adDate=d=>`${d.getDate()} ${adMon[d.getMonth()]} ${d.getFullYear()}`;
const adAddY=(d,y)=>{const x=new Date(d);x.setFullYear(x.getFullYear()+y);return x};
const adAddD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
function adpKey(G){const one={},many={},n={};G.qs.forEach(q=>{if(q.ty==="one")one[q.id]=q.o.find(x=>x[2])[0];else if(q.ty==="many")many[q.id]=q.o.filter(x=>x[2]).map(x=>x[0]);else n[q.id]=q.ans});return {one,many,n}}
function adpRun(k){
 const D=ADP[k],S=p3S(k),G=S.sc,el=$("#v-practise"),re=()=>adpRun(k);window.__pra[k]=()=>adpKey(G);
 let body="";
 if(S.st===0)body=`<div class="card p3ev"><p class="eyebrow">The job</p><div class="small mt8" style="font-size:15px;line-height:1.6">${G.intro}</div></div>`+G.qs.map((q,i)=>p3Q(esc(q.q),q.ty==="one"?p3One(S,q.id,q.o):q.ty==="many"?`<p class="small mt8">Pick every one that applies.</p>${p3Many(S,q.id,q.o)}`:`<div class="prf mt8">${p3In(S,q.id,esc(q.lab))}</div>`,"Task "+(i+1))).join("")+`<div class="card"><button class="btn wide" type="button" data-p3st="1">Mark it${ic("check")}</button></div>`;
 else{const rs=G.qs.map(q=>{if(q.ty==="one"){const r=p3MarkOne(S,q.id,q.q,q.o);return [r[0]/(r[1]||1),r[2]]}if(q.ty==="many"){const r=p3MarkMany(S,q.id,q.o);return [r[0]/r[1],`<li class="nbhd"><b>${esc(q.q)}</b></li>`+r[2]]}
   const ok=p3Near(S.n[q.id],q.ans,q.tol);return [ok?1:0,prRes(ok,`${q.q} ${adF(q.ans)}${q.unit?" "+q.unit:""}`,(ok?"":`You put ${S.n[q.id]??"nothing"}. `)+q.why)]});
  const sc=p3Score(k,rs.map(r=>[r[0],1]));
  body=`<div class="card pilet"><p class="eyebrow">Results</p>${p3Big(sc,sc>=80?"Well done: that's how it's done on the job.":"Check the notes below, then try a new scenario.")}</div>
  <div class="card"><ul class="nbck mt8">${rs.map(r=>r[1]).join("")}</ul></div>
  <div class="card"><p class="small"><a href="#learn/${D.tk}">${esc(T[D.tk])} lesson</a></p><button class="btn wide mt" type="button" data-p3re="${k}">${ic("again")}Try a new scenario</button></div>`}
 el.innerHTML=p3Top(D.t,`Practical · ${ULAB(D.u-1)} · new scenario every go`,["Do the job","Results"],S.st)+body+"</div>";p3Wire(el,S,re);
}
function adpAdd(d){ADP[d.k]=d;PRTK[d.tk]=d.k;P3G[d.k]=d.gen;PRX.push({k:d.k,tk:d.tk,t:d.t,u:d.u,i:d.i,d:d.d,run:()=>adpRun(d.k)})}

// ---------- shared data ----------
const ADSUB=[["1203","PETROL","3","II"],["1202","DIESEL FUEL","3","III"],["1230","METHANOL","3 (6.1)","II"],["1789","HYDROCHLORIC ACID","8","II"],["1823","SODIUM HYDROXIDE, SOLID","8","II"],["1428","SODIUM","4.3","I"],["1942","AMMONIUM NITRATE","5.1","III"],["1978","PROPANE","2.1",""],["1066","NITROGEN, COMPRESSED","2.2",""],["1017","CHLORINE","2.3 (5.1, 8)",""],["3480","LITHIUM ION BATTERIES","9",""],["1263","PAINT","3","II"]];
const ADCM={"1":"Explosives","2.1":"Flammable gas","2.2":"Non-flammable, non-toxic gas","2.3":"Toxic gas","3":"Flammable liquid","4.1":"Flammable solid","4.2":"Liable to spontaneous combustion","4.3":"Gives off flammable gas with water","5.1":"Oxidiser","5.2":"Organic peroxide","6.1":"Toxic","6.2":"Infectious","7":"Radioactive","8":"Corrosive","9":"Miscellaneous"};
const ADGBT=[["Dartford","C"],["Tyne","C"],["Mersey","D"],["Clyde","D"],["Blackwall","E"],["Rotherhithe","E"],["Silvertown","E"],["Limehouse","E"],["East India Dock Road","E"]];

// ---------- Unit 1 (ADR unit 1) ----------
adpAdd({k:"adp_law",tk:"adlaw",t:"Who does what?",u:12,i:"users",d:"Match real tasks to the person responsible, and decide which drivers need an ADR card.",gen:()=>{
 const R=["Consignor","Packer","Loader","Carrier","Driver","Consignee or unloader"];
 const pool=[["Classifies the goods and finds the UN number","Consignor"],["Gives the carrier the information for the transport document","Consignor"],["Puts the hazard labels on each package","Packer"],["Uses packaging approved for the packing group","Packer"],["Secures the packages on the vehicle","Loader"],["Checks packages for damage before putting them on","Loader"],["Gives the crew the instructions in writing","Carrier"],["Checks the tank's test dates haven't passed","Carrier"],["Checks the vehicle isn't overloaded","Carrier"],["Never opens a package of dangerous goods","Driver"],["Removes placards once the container has been cleaned","Consignee or unloader"],["Doesn't delay accepting the goods without good reason","Consignee or unloader"]];
 const it=adPick(pool,4),qs=it.map((x,i)=>adO("r"+i,`Who is responsible? ${x[0]}.`,R.map(r=>[r,r===x[1]]),`This is the ${x[1].toLowerCase()}'s duty.`));
 const drv=prShuf([["Tanker driver delivering petrol",1,"Tanks always need an ADR card with the tanks module."],["Box van with a mixed load scoring "+prRi(1100,1900,50)+" points",1,"Over 1,000 points: full ADR, so an ADR card."],["Van with a mixed load scoring "+prRi(150,950,50)+" points",0,"Under the small load threshold: general awareness training, no ADR card."],["Lorry carrying only limited quantity packages",0,"LQ loads don't need an ADR card."],["Curtain-sider with packaged class 8 above the threshold",1,"Above the threshold: ADR card needed."]]).slice(0,4);
 qs.push(adM("card","Which of these drivers need an ADR card?",drv.map(x=>[x[0],x[1],x[2]])));
 return {intro:"You're the transport manager at a chemical distributor. A new starter asks who is responsible for what, and which drivers need their ADR card.",qs}}});

adpAdd({k:"adp_card",tk:"adcard",t:"Keep the card valid",u:12,i:"idc",d:"Work out expiry dates, refresher deadlines, resits and course length for a real driver.",gen:()=>{
 const E=new Date(prRi(2027,2029),prRi(0,11),prRi(1,28)),early=Math.random()<.4,P=adAddD(E,-(early?prRi(380,600):prRi(30,300))),newE=early?adAddY(P,5):adAddY(E,5);
 const nm=prPk(PRNM);
 const qs=[adO("exp",`${nm}'s card expires on ${adDate(E)}. They pass the refresher on ${adDate(P)}. When does the new card expire?`,prShuf([[adDate(newE),1],[adDate(early?adAddY(E,5):adAddY(P,5)),0],[adDate(E),0]]),early?"Passed more than a year before expiry: 5 years from the pass date.":"Passed within the last year: 5 years from the old expiry date.")];
 const dB=prRi(5,40),ok=dB>=14;
 qs.push(adO("ex2",`Another driver books the refresher exam ${dB} days before their card expires. Is that allowed?`,[["Yes",ok],["No: it must be at least 2 weeks before expiry",!ok],["No: it must be at least 3 months before",0]],"The refresher exam must be at least 2 weeks before the card expires."));
 const wk=prRi(8,24),rs=wk<=16;
 qs.push(adO("res",`A driver failed the class 3 exam ${wk} weeks ago. Can they resit without retraining?`,[["Yes, a resit is allowed",rs],["No, they must retrain for that module",!rs],["No, they must redo the whole course",0]],"A failed module can be resat within 16 weeks without retraining."));
 const MOD=[["Packages",1.5],["Tanks",7.5],["Class 2",1.5],["Class 3",1.5],["Class 4",.75],["Class 5",.75],["Class 6",.75],["Class 8",.75],["Class 9",.75],["Class 1",6],["Class 7",6]];
 const pick=[["Core",9]].concat(adPick(MOD.slice(0,2),prRi(1,2)),adPick(MOD.slice(2,9),prRi(2,4))),h=pick.reduce((a,x)=>a+x[1],0);
 qs.push(adN("hrs",`A course covers: ${pick.map(x=>x[0]).join(", ")}. What's the minimum training time in hours?`,"Hours (e.g. 13.5)",h,0.01,`Core 9 h, packages 1 h 30, tanks 7 h 30, classes 2 and 3 1 h 30 each, classes 4, 5, 6, 8 and 9 45 minutes each (GOV.UK).`));
 qs[3].unit="hours";
 return {intro:`You look after the ADR cards for your firm's drivers. Today you're checking dates and booking courses.`,qs}}});

adpAdd({k:"adp_exm",tk:"adexm",t:"Small load calculator",u:12,i:"calc",d:"Add up a real mixed load against the 1,000-point threshold, then decide what still applies.",gen:()=>{
 const M={1:50,2:3,3:1,4:0};let it,pts;
 do{const n=prRi(2,4);it=adPick([["Sodium (UN 1428, PG I)",1,"kg"],["Flammable adhesive (UN 1133, PG II)",2,"litres"],["Paint thinners (UN 1263, PG II)",2,"litres"],["Corrosive cleaner (UN 1760, PG II)",2,"litres"],["Propane cylinders (UN 1978)",2,"kg"],["Diesel in drums (UN 1202, PG III)",3,"litres"],["Battery acid (UN 2796, PG II)",2,"litres"],["Resin solution (UN 1866, PG III)",3,"litres"],["Empty uncleaned drums that held paint",4,"drums"]],n).map(x=>[x[0],x[1],x[1]===1?prRi(1,12):x[1]===2?prRi(20,200,5):x[1]===3?prRi(50,600,10):prRi(2,10),x[2]]);pts=it.reduce((a,x)=>a+x[2]*M[x[1]],0)}while(pts===1000);
 const ex=pts<=1000;
 const tbl=`<table class="prrec mt8"><tbody><tr><th>Item</th><th>Transport category</th><th>Quantity</th></tr>${it.map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td><td>${x[2]} ${x[3]}</td></tr>`).join("")}</tbody></table>`;
 const qs=[adN("pts","Total points for this load:","Points",pts,0,`${it.map(x=>`${x[2]} × ${M[x[1]]}`).join(" + ")} = ${adF(pts)}. Category 4 counts as 0.`),
  adO("ex","Can the small load exemption be used?",[["Yes: 1,000 points or less",ex],["No: over 1,000 points",!ex],["Only if the van is under 3.5 t",0]],ex?"It's 1,000 or under.":"It's over 1,000, so full ADR applies.")];
 qs[0].unit="points";
 qs.push(adM("still","Under the small load exemption, which of these are still needed?",[["General awareness training for the driver",1],["One 2 kg dry powder fire extinguisher",1],["Proper stowage and securing",1],["An ADR card",0,"Not needed for a small load."],["Orange plates front and rear",0,"Not needed; remove them if fitted."],["A 12 kg set of extinguishers",0,"Only one 2 kg."]]));
 const vm=prPk([7.5,12,18,26,44]),lq=prRi(2,14),mk=vm>12&&lq>8;
 qs.push(adO("lq",`Another job: a ${vm}-tonne vehicle carries ${lq} tonnes of limited quantity packages and nothing else dangerous. What marking does it need?`,[["The LQ mark front and rear",mk],["No vehicle marking",!mk],["Plain orange plates front and rear",0]],"LQ mark front and rear only over 12 t with more than 8 t of LQ."));
 return {intro:`A customer wants a van to collect this mixed load. Before you send it, you check whether it can go under the small load exemption.${tbl}`,qs}}});

adpAdd({k:"adp_sec",tk:"adsec",t:"Security spot checks",u:12,i:"lock",d:"Deal with suspicious events on the road and spot the high consequence goods.",gen:()=>{
 const ev=[["A stranger at a services asks where you're delivering your chlorine.",["Say nothing about it and report it",1],["Tell them: it's on the paperwork anyway",0],["Ignore it and carry on",0]],
 ["You need a 20-minute break at a services.",["Lock the cab, take the keys, park in a lit, busy area",1],["Leave the engine running so it's ready",0],["Leave the keys on the wheel for the cleaners",0]],
 ["A man with no ID says he's collecting your load for the customer.",["Don't hand it over: check with your office",1],["Hand it over: he knows the customer's name",0],["Hand it over if he signs for it",0]],
 ["The trailer seal number doesn't match the paperwork.",["Don't move off: report it and check the load",1],["Carry on: seals are often replaced",0],["Write the new number on the paperwork",0]],
 ["A DVSA officer at a roadside check asks for your ADR card.",["Show it with your photo ID",1],["Refuse until your manager arrives",0],["Show only your driving licence",0]]];
 const qs=adPick(ev,3).map((e,i)=>adO("e"+i,e[0],e.slice(1),"Security means keeping the load, the route and the vehicle out of the wrong hands."));
 qs.push(adM("hc","Which of these are high consequence dangerous goods?",adPick([["Toxic gas in a road tanker",1],["Division 1.1 explosives",1],["Radioactive material above the set amounts",1],["A pallet of paint in limited quantities",0],["A small load of diesel in drums",0],["Aerosols packed in limited quantities",0]],5)));
 return {intro:"You're driving a chemical delivery today. Here's what happens on the way.",qs}}});

adpAdd({k:"adp_wst",tk:"adwst",t:"Collecting dangerous waste",u:12,i:"doc",d:"Describe waste on the transport document and handle the consignment note correctly.",gen:()=>{
 const w=prPk([["1263","PAINT","3","II"],["1230","METHANOL","3 (6.1)","II"],["1789","HYDROCHLORIC ACID","8","II"],["1823","SODIUM HYDROXIDE, SOLID","8","II"]]);
 const qs=[adO("desc",`Which is the right description for waste ${w[1].toLowerCase()}?`,prShuf([[`UN ${w[0]} WASTE ${w[1]}, ${w[2]}, ${w[3]}`,1],[`WASTE UN ${w[0]} ${w[1]}, ${w[2]}, ${w[3]}`,0],[`UN ${w[0]} ${w[1]} WASTE, ${w[2]}, ${w[3]}`,0]]),"The word WASTE goes before the proper shipping name."),
  adN("cop","How many copies of the hazardous waste consignment note travel with the waste (England)?","Copies",2,0,"One copy stays with the producer; two stay with the waste."),
  adO("where","Where can you take it?",[["Only the authorised site on the consignment note",1],["Any waste site with space",0],["Back to your depot to store",0]],"It must go to the authorised destination."),
  adO("rec","How long must the carrier keep its records?",[["1 year",1],["3 months",0],["5 years",0]],"Waste carriers keep a register for one year.")];
 qs[1].unit="copies";
 const ev=prPk([["HSE prosecutes the firm for a breach and it's fined.","Criminal"],["A driver hurt in a spill sues the firm for compensation.","Civil"],["A member of the public claims damages after fumes made them ill.","Civil"],["The courts fine a director personally.","Criminal"]]);
 qs.push(adO("law",ev[0]+" Which kind of law is this?",[["Criminal law",ev[1]==="Criminal"],["Civil law",ev[1]==="Civil"],["Neither",0]],"Criminal law punishes; civil law compensates."));
 return {intro:`You're collecting drums of waste ${w[1].toLowerCase()} from a factory in England for a licensed disposal site.`,qs}}});

// ---------- Unit 2 (classes 1 to 4) ----------
adpAdd({k:"adp_cls",tk:"adcls",t:"Read the paperwork",u:13,i:"list",d:"Decode real UN entries: class, hazard and packing group.",gen:()=>{
 const it=adPick(ADSUB,4),qs=it.map((x,i)=>{const c=x[2].split(" ")[0];const wrong=adPick(Object.keys(ADCM).filter(k=>k!==c),2);return adO("c"+i,`UN ${x[0]} ${x[1]} is class ${x[2]}. What's its main hazard?`,prShuf([[ADCM[c],1],[ADCM[wrong[0]],0],[ADCM[wrong[1]],0]]),`Class ${c} = ${ADCM[c].toLowerCase()}.`)});
 const pg=adPick(ADSUB.filter(x=>x[3]),3),order={I:1,II:2,III:3},best=pg.slice().sort((a,b)=>order[a[3]]-order[b[3]])[0];
 if(pg.filter(x=>x[3]===best[3]).length===1)qs.push(adO("pg","Which of these is in the most dangerous packing group?",prShuf(pg.map(x=>[`UN ${x[0]} ${x[1]} (PG ${x[3]})`,x===best])),"Packing group I is high danger, II medium, III low."));
 qs.push(adO("tab","Where would you find this information for any UN number?",[["ADR Table A, chapter 3.2",1],["The ADR card",0],["The vehicle's certificate of approval",0]],"Table A lists every UN number."));
 return {intro:"A new load sheet arrives with these dangerous goods. Before loading, you check you understand each line.",qs}}});

adpAdd({k:"adp_exp",tk:"adexp",t:"Explosives on the move",u:13,i:"alert",d:"Decide which explosives loads must be supervised, and apply the class 1 road rules.",gen:()=>{
 const D={"1.1D":"Mass explosion","1.2F":"Projection","1.3G":"Fire, minor blast or projection","1.3C":"Fire, minor blast or projection","1.4G":"No significant hazard","1.4C":"No significant hazard","1.5D":"Very insensitive, mass explosion hazard","1.6N":"Extremely insensitive articles"};
 const ld=adPick(Object.keys(D),4).map(c=>[c,prRi(10,300,5)]),sup=([c,m])=>/^1\.(1|2|5)/.test(c)||c==="1.3C"||m>50;
 const qs=[adM("sup","Which of these loads must be supervised (or parked securely)?",ld.map(x=>[`${x[0]}, ${x[1]} kg net explosive mass`,sup(x),/^1\.(1|2|5)/.test(x[0])||x[0]==="1.3C"?"Any amount must be supervised.":x[1]>50?"Over 50 kg: supervise.":"50 kg or less: no supervision rule."]))];
 const c=prPk(Object.keys(D)),wr=adPick([...new Set(Object.values(D))].filter(v=>v!==D[c]),2);
 qs.push(adO("div",`What does division ${c.slice(0,3)} mean?`,prShuf([[D[c],1],[wr[0],0],[wr[1],0]]),"1.1 mass explosion, 1.2 projection, 1.3 fire, 1.4 no significant hazard, 1.5 very insensitive, 1.6 extremely insensitive."));
 qs.push(adN("cv","Travelling in convoy with another explosives vehicle. Minimum gap?","Metres",50,0,"At least 50 m between transport units."));qs[2].unit="m";
 qs.push(adO("fire","Fire spreads from the tyres towards the load. What now?",[["Evacuate, keep people back and take hard cover",1],["Use both extinguishers on the load",0],["Open the doors to cool the load",0]],"Never fight a fire that reaches the load."));
 return {intro:"Your firm has four explosives consignments to move today on EX/II vehicles.",qs}}});

adpAdd({k:"adp_gas",tk:"adgas",t:"Cylinder check",u:13,i:"gas",d:"Identify the gas divisions and states on a real cylinder load, and set up the van correctly.",gen:()=>{
 const G=[["Propane (LPG)","2.1","Liquefied"],["Acetylene","2.1","Dissolved"],["Nitrogen, compressed","2.2","Compressed"],["Carbon dioxide","2.2","Liquefied"],["Liquid nitrogen","2.2","Refrigerated liquefied"],["Chlorine","2.3","Liquefied"],["Ammonia, anhydrous","2.3","Liquefied"]];
 const it=adPick(G,3),qs=[];
 it.forEach((g,i)=>{qs.push(adO("d"+i,`${g[0]}: which division?`,[["2.1 flammable",g[1]==="2.1"],["2.2 non-flammable, non-toxic",g[1]==="2.2"],["2.3 toxic",g[1]==="2.3"]],`${g[0]} is ${g[1]}.`))});
 const s=it[prRi(0,2)];qs.push(adO("st",`How is ${s[0].toLowerCase()} carried?`,prShuf(["Compressed","Liquefied","Dissolved","Refrigerated liquefied"].map(x=>[x,x===s[2]])).slice(0,4),`${s[0]}: ${s[2].toLowerCase()}.`));
 const tox=it.some(g=>g[1]==="2.3");
 qs.push(adO("mask","Do the crew need escape masks for this load?",[["Yes: there's a 2.3 toxic gas",tox],["No: no 2.3 or 6.1 on board",!tox],["Only at night",0]],"Escape masks are needed for labels 2.3 and 6.1."));
 qs.push(adO("door","The van is closed with no ventilation. What goes on the cargo doors?",[["WARNING NO VENTILATION OPEN WITH CAUTION",1],["DANGER GAS KEEP AWAY 10 METRES",0],["NO SMOKING IN THIS VEHICLE",0]],"Letters at least 25 mm high."));
 return {intro:`You're loading a closed van with these cylinders: ${it.map(g=>g[0].toLowerCase()).join(", ")}.`,qs}}});

adpAdd({k:"adp_flm",tk:"adflm",t:"Flash point sorter",u:13,i:"flame",d:"Use flash points and boiling points to put liquids into the right packing group.",gen:()=>{
 const L=["A","B","C","D"].map(n=>{let fp,bp;const t=prPk(["I","II","III","no"]);if(t==="I"){fp=prRi(-40,10);bp=prRi(20,35)}else if(t==="II"){fp=prRi(-30,22);bp=prRi(40,140)}else if(t==="III"){fp=prRi(23,60);bp=prRi(80,250)}else{fp=prRi(61,110);bp=prRi(150,300)}return [n,fp,bp,t]});
 const lab={I:"Packing group I",II:"Packing group II",III:"Packing group III",no:"Not class 3 (flash point over 60°C)"};
 const qs=L.map(x=>adO("l"+x[0],`Liquid ${x[0]}: flash point ${x[1]}°C, boiling point ${x[2]}°C. Which packing group?`,["I","II","III","no"].map(t=>[lab[t],t===x[3]]),x[3]==="I"?"Boiling point 35°C or less: PG I.":x[3]==="II"?"Flash point below 23°C (boiling point over 35°C): PG II.":x[3]==="III"?"Flash point 23 to 60°C: PG III.":"Flash point over 60°C: not class 3 under the flash point rule."));
 qs.push(adO("vap","A drum of liquid A leaks in a yard. Where will the vapour go?",[["Along the ground into drains and low places",1],["Straight up and away",0],["It stays inside the drum",0]],"Most flammable vapours are heavier than air."));
 return {intro:"The lab sends test results for four new products. You need to check how each one is classified before it's shipped.",qs}}});

adpAdd({k:"adp_sol",tk:"adsol",t:"Class 4 in the warehouse",u:13,i:"flame",d:"Sort solids into 4.1, 4.2 and 4.3 and handle them in bad weather.",gen:()=>{
 const P=[["Sulphur","4.1"],["Safety matches","4.1"],["Metal powder, flammable","4.1"],["Activated carbon","4.2"],["White phosphorus","4.2"],["Charcoal","4.2"],["Sodium","4.3"],["Calcium carbide","4.3"]];
 const it=adPick(P,4),qs=it.map((x,i)=>adO("s"+i,`${x[0]}: which division?`,[["4.1 flammable solid",x[1]==="4.1"],["4.2 spontaneous combustion",x[1]==="4.2"],["4.3 dangerous when wet",x[1]==="4.3"]],`${x[0]} is ${x[1]}.`));
 qs.push(adO("rain","It starts raining while you unload calcium carbide. What do you do?",[["Keep the packages covered and dry",1],["Carry on: rain doesn't matter",0],["Hose them down to stop dust",0]],"4.3 gives off flammable gas when wet."));
 return {intro:"A mixed pallet of class 4 goods arrives for redistribution. Sort them before they go out.",qs}}});

// ---------- Unit 3 (classes 5 to 9) ----------
adpAdd({k:"adp_ox",tk:"adox",t:"Temperature-controlled peroxide",u:14,i:"clock",d:"Read the fridge temperatures on a peroxide load and act at the right moments.",gen:()=>{
 const C=prRi(-15,15),E=C+prPk([5,10]),rd=prShuf([C-prRi(1,4),C+prRi(1,E-C-1),E+prRi(0,3)]);
 const act=t=>t<=C?"ok":t<E?"act":"em",L={ok:"Carry on and keep checking",act:"Act now: check the fridge and call for help",em:"Start the emergency procedure"};
 const qs=rd.map((t,i)=>adO("r"+i,`The display reads ${t}°C. What do you do?`,["ok","act","em"].map(a=>[L[a],a===act(t)]),`Control ${C}°C, emergency ${E}°C.`));
 qs.push(adM("seg","Good practice: which of these should be kept well away from the ammonium nitrate?",[["A drum of diesel",1,"Fuel plus oxidiser is a fire risk."],["Straw bales",1,"Combustible."],["Oil-soaked wooden pallets",1,"Combustible."],["Steel pipes",0,"Not combustible."],["Bricks",0,"Not combustible."]]));
 return {intro:`You're carrying an organic peroxide with a control temperature of ${C}°C and an emergency temperature of ${E}°C. Later you'll also move ammonium nitrate.`,qs}}});

adpAdd({k:"adp_tox",tk:"adtox",t:"Toxic goods and food",u:14,i:"alert",d:"Check separation from food on a real load plan and pick the right UN numbers for samples.",gen:()=>{
 const items=["Bread trays","Animal feed","Bottled water","Crisps","Chilled meat"].map(n=>{const part=Math.random()<.3,d=+(prRi(2,15)/10).toFixed(1);return [n,d,part,part||d>=.8]});
 const it=adPick(items,4);
 const qs=[adM("sep","Which food items are correctly separated from the toxic packages?",it.map(x=>[`${x[0]}: ${x[1]} m away${x[2]?", behind a full-height partition":""}`,x[3],x[3]?"Partition or at least 0.8 m.":"Under 0.8 m with no partition."]))];
 const s=prPk([["Patient blood samples that aren't Category A","3373"],["A culture that could cause life-threatening disease in people","2814"],["A culture affecting animals only, Category A","2900"],["Clinical waste from a surgery","3291"]]);
 qs.push(adO("un",`${s[0]}: which UN number?`,prShuf(["3373","2814","2900","3291"].map(u=>["UN "+u,u===s[1]])).slice(0,4),`It's UN ${s[1]}.`));
 qs.push(adO("mask","Which crew kit is needed because of the 6.1 packages?",[["An escape mask for each crew member",1],["A radiation monitor",0],["Ear defenders",0]],"Labels 2.3 and 6.1 need escape masks."));
 return {intro:"A multi-drop lorry carries pesticide (class 6.1) and food. Here's the load plan.",qs}}});

adpAdd({k:"adp_rad",tk:"adrad",t:"Radioactive packages",u:14,i:"atom",d:"Add up transport indexes, check dose rates and pick the right label category.",gen:()=>{
 const n=prRi(4,7),pk=Array.from({length:n},()=>{const c=prPk(["W","Y2","Y3","Y3"]);return c==="W"?["I-WHITE",0]:c==="Y2"?["II-YELLOW",+(prRi(1,10)/10).toFixed(1)]:["III-YELLOW",+(prRi(11,100)/10).toFixed(1)]});
 const tot=+pk.reduce((a,x)=>a+x[1],0).toFixed(1),ok=tot<=50;
 const tbl=`<table class="prrec mt8"><tbody><tr><th>Package</th><th>Label</th><th>TI</th></tr>${pk.map((x,i)=>`<tr><td>${i+1}</td><td>${x[0]}</td><td>${x[1]||"none"}</td></tr>`).join("")}</tbody></table>`;
 const qs=[adN("ti","Total transport index on the vehicle:","Total TI",tot,0.05,pk.map(x=>x[1]).join(" + ")+" = "+tot+"."),adO("lim","It isn't exclusive use. Can it all go on this vehicle?",[["Yes: total TI 50 or less",ok],["No: over 50",!ok],["Only with a police escort",0]],"Non-exclusive use: total TI no more than 50.")];
 qs[0].unit="";
 const sv=+(prPk([0.5,1,1.5,1.8,2.4,3])).toFixed(1),m2=+(prPk([0.02,0.05,0.08,0.12,0.2])).toFixed(2),okD=sv<=2&&m2<=0.1;
 qs.push(adO("dose",`Survey readings: ${sv} mSv/h at the vehicle surface and ${m2} mSv/h at 2 m. Within the limits?`,[["Yes, both within limits",okD],["No, at least one is over",!okD],["Limits don't apply to vehicles",0]],"Limits: 2 mSv/h at the surface, 0.1 mSv/h at 2 m."));
 const lc=prPk([["0.004 mSv/h at the surface, TI 0","I-WHITE"],["0.3 mSv/h at the surface, TI 0.6","II-YELLOW"],["1.5 mSv/h at the surface, TI 4","III-YELLOW"],["0.4 mSv/h at the surface, TI 2.5","III-YELLOW"]]);
 qs.push(adO("lab",`A package measures ${lc[0]}. Which label?`,["I-WHITE","II-YELLOW","III-YELLOW"].map(x=>[x,x===lc[1]]),"I-WHITE: up to 0.005 mSv/h, TI 0. II-YELLOW: up to 0.5 mSv/h and TI up to 1. III-YELLOW: up to 2 mSv/h and TI up to 10."));
 return {intro:`You're loading radioactive packages for a hospital delivery.${tbl}`,qs}}});

adpAdd({k:"adp_cor",tk:"adcor",t:"Corrosives on board",u:14,i:"drop",d:"Stow acids and alkalis correctly and deal with a splash.",gen:()=>{
 const pr=prShuf([["Hydrochloric acid next to caustic soda solution",0,"Acids and alkalis react violently."],["Sulphuric acid next to battery acid",1,"Both acids: keep them upright and secured."],["Caustic soda next to a drum of acid",0,"Keep acids and alkalis apart."],["Hydrochloric acid next to steel pipes, with the drum leaking",0,"Never load leaking packages."],["Two drums of the same acid, upright and strapped",1,"Fine."]]).slice(0,4);
 const qs=[adM("stow","Which of these stowage plans are acceptable?",pr.map(x=>[x[0],x[1],x[2]]))];
 const sp=prPk([["A splash of acid in a colleague's eye.","Rinse the eye with plenty of water, for a long time"],["Caustic soda splashes onto your forearm.","Remove contaminated clothing and rinse with plenty of water"]]);
 qs.push(adO("fa",sp[0]+" What first?",[[sp[1],1],["Neutralise it with the opposite chemical",0],["Cover it with a dry dressing and wait",0]],"Plenty of water, for a long time; never neutralise on skin."));
 qs.push(adO("spill","A drum leaks acid onto the trailer floor. Should you neutralise it with caustic soda?",[["No: the reaction can be violent",1],["Yes: it makes it safe",0],["Only if it's a small spill",0]],"Leave neutralising to specialists."));
 return {intro:"You're loading a mixed corrosives order for a water treatment works.",qs}}});

adpAdd({k:"adp_mis",tk:"admis",t:"Batteries and the environment",u:14,i:"bolt",d:"Give each battery and environmental shipment the right UN number, and spot damaged batteries.",gen:()=>{
 const B=[["Lithium-ion batteries packed on their own","3480"],["Lithium-ion batteries inside laptops","3481"],["Lithium-ion batteries packed with power tools","3481"],["Lithium metal batteries packed on their own","3090"],["Lithium metal batteries inside meters","3091"]];
 const it=adPick(B,3),qs=it.map((x,i)=>adO("b"+i,`${x[0]}: which UN number?`,["3480","3481","3090","3091"].map(u=>["UN "+u,u===x[1]]),`It's UN ${x[1]}.`));
 const e=prPk([["A pallet of environmentally hazardous powder (solid)","3077"],["IBCs of environmentally hazardous liquid","3082"]]);
 qs.push(adO("env",`${e[0]}: which UN number?`,[["UN 3077",e[1]==="3077"],["UN 3082",e[1]==="3082"],["UN 3257",0]],"3077 solid, 3082 liquid."));
 qs.push(adO("dmg","One box of batteries is swollen and warm. What do you do?",[["Refuse it and report it",1],["Load it at the back",0],["Cool it with water and load it",0]],"Damaged batteries can go into thermal runaway."));
 return {intro:"A logistics hub hands you a mixed class 9 load for a retail chain.",qs}}});

// ---------- Unit 4 (packages, bulk, plates, documents) ----------
adpAdd({k:"adp_pkg",tk:"adpkg",t:"Read the UN packaging code",u:15,i:"box",d:"Decode a real UN packaging mark and decide whether the packaging can be used.",gen:()=>{
 const T2=prPk([["1A1","steel drum, non-removable head",0],["1H1","plastic drum, non-removable head",1],["3H1","plastic jerrican, non-removable head",1],["4G","fibreboard box",0],["4C1","wooden box",0]]),L=prPk(["X","Y","Z"]),liq=T2[0]!=="4G"&&T2[0]!=="4C1";
 const yr=prPk([2018,2019,2020,2022,2023,2024,2025,2026]),code=liq?`${T2[0]}/${L}1.${prRi(2,8)}/${prRi(100,250,50)}/${String(yr).slice(2)}/GB`:`${T2[0]}/${L}${prRi(20,40,5)}/S/${String(yr).slice(2)}/GB`;
 const need=prPk(["I","II","III"]),ok={X:["I","II","III"],Y:["II","III"],Z:["III"]}[L].includes(need);
 const qs=[adO("type",`What does ${T2[0]} mean?`,prShuf([[T2[1],1],["plastic jerrican, removable head",0],["steel drum, removable head",0]].filter((x,i,a)=>a.findIndex(y=>y[0]===x[0])===i)),"The first part is the packaging type."),
  adO("pg",`Can it carry a packing group ${need} substance?`,[["Yes",ok],["No",!ok],["Only for solids",0]],`${L}: ${L==="X"?"I, II and III":L==="Y"?"II and III":"III only"}.`)];
 if(T2[2]){const age=2026-yr,o=age<=5;qs.push(adO("age",`It's a plastic packaging made in ${yr}. Today is December 2026. Can it still be used for dangerous goods?`,[["Yes: within 5 years",o],["No: over 5 years old",!o],["Plastic packaging has no limit",0]],"Plastic packaging is normally limited to 5 years."))}
 qs.push(adO("leak","The package is damp and smells of solvent. What do you do?",[["Refuse it and report it",1],["Load it and keep an eye on it",0],["Open it to check the inner",0]],"Never load leaking packages, and never open them."));
 return {intro:`You're checking a package before loading. Its UN mark reads: <b>${code}</b>`,qs}}});

adpAdd({k:"adp_blk",tk:"adblk",t:"Bulk or not?",u:15,i:"truck",d:"Decide which loads can go in bulk and check IBCs and container marking.",gen:()=>{
 const S=[["Contaminated soil (UN 3077)","VC1, VC2",1],["Scrap lead-acid batteries (UN 2794)","VC1, VC2",1],["Sodium (UN 1428)","none",0],["Chlorine cylinders (UN 1017)","none",0],["Lithium-ion batteries (UN 3480)","none",0]];
 const it=adPick(S,3),qs=[adM("bulk","Which of these can go in bulk, going by the codes listed?",it.map(x=>[`${x[0]}: bulk codes in Table A: ${x[1]}`,x[2],x[2]?"A BK or VC code is listed.":"No bulk code: packages or tanks only."]))];
 const yr=prPk([2019,2020,2022,2023,2024,2025]),ok=2026-yr<=5;
 qs.push(adO("ibc",`A plastic IBC was made in ${yr}. Can it carry dangerous goods in December 2026?`,[["Yes",ok],["No: over 5 years",!ok],["Only for class 9",0]],"Plastic IBCs are normally limited to 5 years."));
 qs.push(adO("cont","A freight container of packaged goods needs placards. Where?",[["All four sides",1],["Rear only",0],["Front and rear",0]],"Containers of packages: all four sides."));
 qs.push(adO("sl","The bulk load would only score 400 points. Small load exemption?",[["No: not for bulk",1],["Yes: under 1,000 points",0],["Yes, if sheeted",0]],"No small load exemption for bulk carriage."));
 return {intro:"A waste and recycling customer wants several loads moved this week. Some could go loose, some can't.",qs}}});

adpAdd({k:"adp_plt",tk:"adplt",t:"Mark the vehicle",u:15,i:"alert",d:"Choose the right plates and placards for real loads, and read hazard numbers.",gen:()=>{
 const sc=prPk([["A curtain-sider with packaged class 3 paint above the threshold","plain","none"],["A box van with packaged class 1 fireworks above the threshold","plain","sides"],["A box van with packaged class 7 radioactive material","plain","sides"],["A trailer carrying a freight container of packaged class 8","plain","four"],["A petrol tanker on an international journey","hin","sides"]]);
 const P={plain:"Plain orange plates, front and rear",hin:"Orange plates with the hazard and UN numbers",none2:"No orange plates"},Q={none:"No placards",sides:"Placards on both sides and the rear",four:"Placards on all four sides of the container"};
 const qs=[adO("pl",`${sc[0]}: which orange plates?`,Object.keys(P).map(k=>[P[k],k===sc[1]]),"Packages: plain plates; tanks: numbered plates."),adO("pc",`${sc[0]}: which placards?`,Object.keys(Q).map(k=>[Q[k],k===sc[2]]),"Packaged loads: placards only for classes 1 and 7; containers: four sides; tanks: sides and rear.")];
 const H=[["33","Highly flammable liquid"],["30","Flammable liquid"],["23","Flammable gas"],["268","Toxic gas, corrosive"],["80","Corrosive"],["X423","Solid that reacts dangerously with water, giving off flammable gas"],["50","Oxidising substance"],["66","Highly toxic substance"]];
 const h=prPk(H),wr=adPick(H.filter(x=>x!==h),2);
 qs.push(adO("hin",`A plate shows hazard number ${h[0]}. What does it mean?`,prShuf([[h[1],1],[wr[0][1],0],[wr[1][1],0]]),"Doubled digit = stronger hazard; X = reacts dangerously with water."));
 qs.push(adO("empty","After delivering, the vehicle is empty and clean. The plates?",[["Cover or remove them",1],["Leave them showing",0],["Turn only the front one round",0]],"Plates show only when dangerous goods are carried."));
 return {intro:"You're the yard supervisor checking vehicles before they leave.",qs}}});

adpAdd({k:"adp_doc",tk:"addoc",t:"Check the paperwork",u:15,i:"doc",d:"Spot the correctly written description and the missing item on a transport document.",gen:()=>{
 const s=prPk(ADSUB.filter(x=>x[3])),f=x=>`UN ${s[0]} ${s[1]}, ${s[2]}, ${s[3]}`;
 const qs=[adO("ord","Which description is written in the right order?",prShuf([[f(),1],[`${s[1]}, UN ${s[0]}, ${s[3]}, ${s[2]}`,0],[`${s[2]}, UN ${s[0]}, ${s[1]}, ${s[3]}`,0]]),"UN number, proper shipping name, label (class), packing group, then the tunnel code.")];
 const F=["UN number","Proper shipping name","Class (label)","Packing group","Number and type of packages","Total quantity","Consignor's name and address","Consignee's name and address"],miss=prPk(F);
 const opts=[miss].concat(adPick(F.filter(x=>x!==miss),2));
 qs.push(adO("miss",`The transport document shows everything except one item. The shown items are: ${F.filter(x=>x!==miss).join("; ")}. What's missing?`,prShuf(opts.map(x=>[x,x===miss])),`The ${miss.toLowerCase()} must be on it.`));
 qs.push(adO("iiw","Where do the instructions in writing go?",[["In the cab, within easy reach",1],["In the trailer with the load",0],["At the depot",0]],"The carrier gives them before departure; keep them in the cab."));
 qs.push(adO("lang","Your co-driver doesn't read English. What about the instructions in writing?",[["They need a copy in a language they can read",1],["English only is fine",0],["They don't need to read them",0]],"Each crew member must be able to read and understand them."));
 return {intro:`You're checking the paperwork for a load of ${s[1].toLowerCase()} before departure.`,qs}}});

// ---------- Unit 5 (on the road) ----------
adpAdd({k:"adp_equ",tk:"adequ",t:"Kit check",u:16,i:"flame",d:"Work out the extinguishers, chocks and extra kit a real vehicle and load need.",gen:()=>{
 const V=prPk([["3.5-tonne van","rigid",3.5],["7.5-tonne rigid","rigid",7.5],["18-tonne rigid","rigid",18],["26-tonne rigid with a drawbar trailer","drawbar",26],["44-tonne artic","artic",44]]),labs=adPick(["2.2","2.3","3","4.3","6.1","8","9"],prRi(1,2));
 const kg=V[2]<=3.5?4:V[2]<=7.5?8:12,ch=V[1]==="rigid"?1:2;
 const qs=[adN("kg",`A ${V[0]} with a full ADR load. Minimum total extinguisher capacity?`,"Kilograms",kg,0,"Up to 3.5 t: 4 kg; over 3.5 t to 7.5 t: 8 kg; over 7.5 t: 12 kg."),adN("ch","How many wheel chocks?","Chocks",ch,0,"One per vehicle.")];
 qs[0].unit="kg";qs[1].unit="";
 const eye=labs.some(l=>+l>=3),mask=labs.some(l=>l==="2.3"||l==="6.1"),spill=labs.some(l=>["3","4.1","4.3","8","9"].includes(l));
 qs.push(adM("extra",`The load carries labels ${labs.join(" and ")}. Which extra kit is needed?`,[["Eye rinse liquid",eye,"Labels 3 to 9."],["An escape mask for each crew member",mask,"Labels 2.3 and 6.1."],["Shovel, drain seal and collecting container",spill,"Labels 3, 4.1, 4.3, 8 and 9."],["A radiation dosemeter",0,"Not ADR kit for these labels."]]));
 qs.push(adO("seal","One extinguisher has no seal or inspection date. What then?",[["Replace it before you go",1],["Fine if it looks full",0],["Note it and go",0]],"Extinguishers must be sealed and marked with the next inspection date."));
 return {intro:`Before departure you check the kit on a ${V[0]}.`,qs}}});

adpAdd({k:"adp_load",tk:"adload",t:"Spot the breaches",u:16,i:"search",d:"Find the rule breaks on a loading bay and on the road.",gen:()=>{
 const P=[["The driver's partner rides along in the cab",1,"No passengers apart from the crew."],["The driver vapes by the trailer while it's loaded",1,"No smoking, including e-cigarettes."],["The engine runs while drums are rolled off by hand",1,"Engine off unless it drives a pump."],["Toxic packages sit 0.5 m from bread with no partition",1,"0.8 m or a partition."],["Packages are strapped and the arrows point up",0,"Correct."],["The parking brake is on while loading",0,"Correct."],["Class 1.1 explosives share the load with class 3 drums",1,"Explosives mostly can't be mixed."],["A torch with no exposed metal is used in the trailer",0,"Correct."]];
 const it=adPick(P,6);
 return {intro:"You're auditing a depot's loading bay and a driver's first drop.",qs:[adM("br","Which of these are breaches?",it),adO("leak","A package starts leaking on the journey. What first?",[["Stop safely and follow the instructions in writing",1],["Carry on to the delivery",0],["Open the package to fix it",0]],"Follow the instructions in writing.")]}}});

adpAdd({k:"adp_tun",tk:"adtun",t:"Plan the route",u:16,i:"map",d:"Use the load's tunnel code to choose which GB tunnels you can use.",gen:()=>{
 const code=prPk(["(D/E)","(E)","(C/D)","(B/D)","(D)","(C/E)"]),tank=Math.random()<.5,parts=code.slice(1,-1).split("/"),lim=parts.length===2?(tank?parts[0]:parts[1]):parts[0];
 const order="ABCDE",ban=c=>order.indexOf(c)>=order.indexOf(lim);
 const tl=adPick(ADGBT,4),qs=[adM("tn",`Your load has tunnel code ${code} and travels ${tank?"in a tank":"in packages"}. Which of these tunnels can you use?`,tl.map(t=>[`${t[0]} (category ${t[1]})`,!ban(t[1]),ban(t[1])?`Category ${t[1]} is closed to this load.`:`Category ${t[1]} is allowed.`]))];
 const h=prRi(0,23),hE=h>=4&&h<23,cat=hE?"E":"C";
 qs.push(adO("lhr",`You reach the Heathrow Airport tunnel at ${String(h).padStart(2,"0")}:00. What category is it?`,[["E",cat==="E"],["C",cat==="C"],["A",0]],"Heathrow: E from 04:00 to 23:00, C at other times."));
 qs.push(adO("park","You must stop overnight with a load that needs supervision. Which is best?",[["A secure depot",1],["A residential street",0],["A supermarket car park",0]],"Secure depot first, then a supervised park."));
 return {intro:"You're planning a route across the country with dangerous goods.",qs}}});

// ---------- Unit 6 (emergencies and tanks) ----------
adpAdd({k:"adp_emg",tk:"ademg",t:"Incident on the A road",u:17,i:"alert",d:"Choose the right actions after a crash and a spill, including fire and first aid.",gen:()=>{
 const A=[["Apply the brakes, stop the engine, isolate the battery",1],["Avoid ignition: no smoking, no electrics",1],["Call the emergency services with load details",1],["Put on the vest and place the warning signs",1],["Keep the documents ready for responders",1],["Walk through the spill to check the drums",0,"Never walk into spills."],["Stand downwind to keep fumes off the road",0,"Stay upwind."],["Open the load doors to check the damage",0,"Never open packages or the load to check."]];
 const fire=prPk([["The front tyre is smoking and a small flame starts",1],["Smoke pours from the load compartment",0]]);
 const fa=prPk([["A colleague has acid splashed in the eye","Rinse with plenty of water, for a long time"],["A colleague is dizzy from fumes","Get them into fresh air if it's safe"],["A colleague isn't breathing","Start CPR and call for help"]]);
 return {intro:"Your tanker is clipped by a car on an A road. A drum on the back of your other vehicle has split.",qs:[
  adM("act","Which of these should you do?",adPick(A,6)),
  adO("fire",fire[0]+". What do you do?",fire[1]?[["Use the extinguisher if it's safe, aiming at the base",1],["Leave it: never fight any fire",0],["Open the curtains to let air in",0]]:[["Don't fight it: move away and call the fire service",1],["Use both extinguishers on the load",0],["Open the doors to see where it is",0]],"Only small tyre, brake or engine fires; never the load."),
  adO("fa",fa[0]+". What first?",prShuf([[fa[1],1],["Give them something to drink",0],["Wait for the ambulance before doing anything",0]]),"Danger first, then the right first aid."),
  adO("mask","What is the escape mask for?",[["Getting away from a toxic release",1],["Working inside the gas cloud",0],["Fighting a fire in the load",0]],"It's for escape only.")]}}});

adpAdd({k:"adp_tnk",tk:"adtnk",t:"Load the tanker",u:17,i:"truck",d:"Check compartment fill levels against the 80/20 rule and decide who needs the tanks module.",gen:()=>{
 const cp=Array.from({length:4},(_,i)=>{const cap=prPk([3000,5500,7500,8000,9000,12000]),baf=cap>7500&&Math.random()<.4,f=prPk([15,20,35,50,65,80,85,95]);const ok=cap<=7500||baf||f>=80||f<=20;return [i+1,cap,baf,f,ok]});
 const qs=[adM("fill","Which compartments are filled legally?",cp.map(x=>[`Compartment ${x[0]}: ${x[1].toLocaleString()} litres, ${x[2]?"with surge plates":"no surge plates"}, ${x[3]}% full`,x[4],x[1]<=7500?"7,500 litres or less: the 80/20 rule doesn't apply.":x[2]?"Divided by surge plates: the rule doesn't apply.":x[4]?"80% or more, or 20% or less: allowed.":"Between 20% and 80%: not allowed."]))];
 const t=prPk([["A fixed tank of 0.8 m³",0],["A fixed tank of 5 m³",1],["A tank container of 2.5 m³",0],["A tank container of 24 m³",1]]);
 qs.push(adO("mod",`${t[0]}: does the driver need the tanks module?`,[["Yes",t[1]],["No",!t[1]],["Only abroad",0]],"Fixed or demountable tanks over 1 m³; tank containers over 3 m³."));
 qs.push(adO("emp","The tanker is empty but hasn't been cleaned. The plates and placards?",[["Stay on: it's treated as full",1],["Come off: it's empty",0],["Only the rear plate stays",0]],"Empty uncleaned tanks are treated as full."));
 return {intro:"You're checking a multi-compartment road tanker before it leaves the terminal.",qs}}});

adpAdd({k:"adp_top",tk:"adtop",t:"Tank code and inspections",u:17,i:"wrench",d:"Decode a real tank code and work out when the next inspections are due.",gen:()=>{
 const t1=prPk([["L","liquids"],["S","solids"]]),pr=prPk(["1.5","2.65","4","10"]),op=prPk([["A","bottom openings with 2 closures"],["B","bottom openings with 3 closures"],["C","top openings, only cleaning openings below the liquid"],["D","top openings, nothing below the liquid"]]),vt=prPk([["V","breather device"],["F","breather device with flame arrester"],["N","no breather device, not hermetically closed"],["H","hermetically closed"]]);
 const code=t1[0]+pr+op[0]+vt[0],OPS=["bottom openings with 2 closures","bottom openings with 3 closures","top openings, only cleaning openings below the liquid","top openings, nothing below the liquid"],VTS=["breather device","breather device with flame arrester","no breather device, not hermetically closed","hermetically closed"];
 const qs=[adO("p1",`In tank code ${code}, what does ${t1[0]} mean?`,[["For "+t1[1],1],["For "+(t1[0]==="L"?"solids":"liquids"),0],["Lined tank",0]],"Part 1 is the type of substance."),
  adO("p2",`What does ${pr} mean?`,[[`Calculation pressure of ${pr} bar`,1],[`${pr} compartments`,0],[`${pr} thousand litres`,0]],"Part 2 is the calculation pressure."),
  adO("p3",`What does ${op[0]} mean?`,adPick(OPS.filter(x=>x!==op[1]),2).concat([op[1]]).map(x=>[x,x===op[1]]),"Part 3 is the openings."),
  adO("p4",`What does ${vt[0]} mean?`,adPick(VTS.filter(x=>x!==vt[1]),2).concat([vt[1]]).map(x=>[x,x===vt[1]]),"Part 4 is the venting.")];
 const fx=Math.random()<.5,y=prRi(2021,2026),m=prRi(0,11),P=fx?6:5,I=fx?3:2.5,ny=y+P,iy=y+Math.floor(I),im=(m+(I%1?6:0))%12,iy2=iy+(m+(I%1?6:0)>11?1:0);
 qs.push(adO("pi",`It's a ${fx?"fixed tank":"tank container"}. The last periodic inspection was in ${adMon[m]} ${y}. When's the next periodic inspection due?`,prShuf([[`${adMon[m]} ${ny}`,1],[`${adMon[m]} ${y+(fx?5:6)}`,0],[`${adMon[m]} ${y+3}`,0]]),fx?"Fixed tanks: every 6 years.":"Tank containers: every 5 years."));
 qs.push(adO("ii","And the intermediate inspection?",prShuf([[`${adMon[im]} ${iy2}`,1],[`${adMon[m]} ${y+(fx?2:3)}`,0],[`${adMon[m]} ${y+1}`,0]].filter((x,i,a)=>a.findIndex(z=>z[0]===x[0])===i)),fx?"Fixed tanks: every 3 years.":"Tank containers: every 2.5 years."));
 return {intro:`A tank's plate shows tank code <b>${code}</b>.`,qs}}});
