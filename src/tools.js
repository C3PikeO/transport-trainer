// ---------- tools hub ----------
SRC.ctm=["HMRC: Corporation Tax rates, limits and marginal relief fraction","https://www.gov.uk/hmrc-internal-manuals/company-taxation-manual/ctm03910"];
SRC.wkr=["Drivers' hours: weekly rest (assimilated rules)","https://www.gov.uk/guidance/drivers-hours-goods-vehicles/1-assimilated-and-aetr-rules-on-drivers-hours"];
const TOOLS=[
 {id:"shift",g:"Drivers' hours",n:"Shift checker",d:"Check one shift against the break, daily driving and working time rules.",i:"clock",c:"var(--blue)",s:["hours","wt"],k:["hours","breaks","wt","dplan"]},
 {id:"fort",g:"Drivers' hours",n:"Fortnight planner",d:"Plan two weeks of driving against the 10-hour, 56-hour and 90-hour limits.",i:"chart",c:"var(--blue)",s:["hours"],k:["hours","weekly"]},
 {id:"rest",g:"Drivers' hours",n:"Rest deadlines",d:"When the next daily and weekly rest must start, from the end of the last one.",i:"flame",c:"var(--blue)",s:["hours"],k:["breaks","weekly"]},
 {id:"comp",g:"Drivers' hours",n:"Weekly rest payback",d:"What a reduced weekly rest owes, and the date it must be paid back by.",i:"trend",c:"var(--blue)",s:["wkr"],k:["weekly"]},
 {id:"dl",g:"Compliance",n:"Download due dates",d:"Next driver card and vehicle unit downloads, and the records a driver must carry.",i:"doc",c:"var(--green)",s:["tacho"],k:["tacho"]},
 {id:"wts",g:"Compliance",n:"Weights and payload",d:"Maximum weight by vehicle and axles, payload, and overload check.",i:"truck",c:"var(--green)",s:["wts"],k:["wts"]},
 {id:"adr",g:"Compliance",n:"ADR small load check",d:"Add up a mixed dangerous goods load against the 1,000-point threshold.",i:"alert",c:"var(--green)",s:["hse","hsecrew"],k:["dg"]},
 {id:"fs",g:"Business",n:"Financial standing",d:"Money needed for your fleet, and a check of your average bank balance.",i:"star",c:"var(--purple)",s:["fs","fsd"],k:["fin","olic"]},
 {id:"cost",g:"Business",n:"Job costing",d:"Turn standing and running costs into a job cost and a price.",i:"trend",c:"var(--purple)",s:[],k:["cost","cust"]},
 {id:"cmr",g:"Business",n:"CMR claim limit",d:"The carrier's liability cap for lost or damaged goods on international work.",i:"truck",c:"var(--purple)",s:["cmr"],k:["intl"]},
 {id:"tax",g:"Business",n:"VAT, tax and ratios",d:"VAT, the registration threshold, Corporation Tax with marginal relief, and key ratios.",i:"doc",c:"var(--purple)",s:["vat","ct","ctm"],k:["fin"]},
 {id:"nums",g:"Reference",n:"Key numbers",d:"Search every limit, time period and figure in the trainer in one place.",i:"book",c:"var(--amber)",s:[],k:[]}
];
const TK="trt2t";let tv={};try{tv=(st.tv&&typeof st.tv==="object")?st.tv:(JSON.parse(localStorage.getItem(TK)||"{}")||{})}catch(e){tv={}}
const tsave=()=>{try{localStorage.setItem(TK,JSON.stringify(tv))}catch(e){}st.tv=tv;st.tvu=Date.now();save()};
const gbp=(n,p)=>(n<0?"−":"")+"£"+Math.abs(n).toLocaleString("en-GB",{minimumFractionDigits:p?2:0,maximumFractionDigits:p?2:0});
const kg=n=>Math.round(n).toLocaleString("en-GB")+" kg";
const nv=id=>{const e=$("#"+id);if(!e||e.value==="")return NaN;return parseFloat(e.value)};
const pad2=n=>String(n).padStart(2,"0");
const isoD=d=>`${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`;
const isoDT=d=>isoD(d)+`T${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
const pD=s=>{const m=/^(\d{4})-(\d\d)-(\d\d)/.exec(s||"");return m?new Date(+m[1],+m[2]-1,+m[3]):null};
const pDT=s=>{const m=/^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)/.exec(s||"");return m?new Date(+m[1],+m[2]-1,+m[3],+m[4],+m[5]):null};
const addH=(d,h)=>new Date(d.getTime()+h*3600000);
const addD=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const fD=d=>d.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
const fDT=d=>d.toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});
const rel=d=>{const m=Math.round((d-Date.now())/60000);if(Math.abs(m)>14*1440)return"";return m>=0?` (in ${m>=1440?Math.floor(m/1440)+"d ":""}${fmt(m%1440)})`:` (passed ${m<=-1440?Math.floor(-m/1440)+"d ":""}${fmt(-m%1440)} ago)`};
const dayDiff=(a,b)=>Math.round((b-a)/86400000);
const hmx=h=>fmt(Math.round(h*60));
const RES=l=>`<ul class="res">${l.map(([c,x])=>`<li class="${c==="f"?"f":c==="w"?"w":""}">${x}</li>`).join("")}</ul>`;
const TILES=l=>`<div class="tiles">${l.map(([b,s,col])=>`<div class="tile"><b${col?` style="color:${col}"`:""}>${b}</b><span>${s}</span></div>`).join("")}</div>`;
const F=(id,label,attrs,val)=>`<label for="${id}">${label}<input id="${id}" data-p ${attrs} value="${esc(tv[id]??val??"")}"></label>`;
const S=(id,label,opts,val)=>{const cur=tv[id]??val;return `<label for="${id}">${label}<select id="${id}" data-p>${opts.map(([v,t])=>`<option value="${v}"${String(v)===String(cur)?" selected":""}>${t}</option>`).join("")}</select></label>`};
const now0=new Date(),today0=new Date(now0.getFullYear(),now0.getMonth(),now0.getDate());

const TP={};
// rest deadlines
TP.rest={html:()=>`<div class="form">${F("r_a","Last daily or weekly rest ended",'type="datetime-local"',isoDT(new Date(today0.getTime()+6*3600000)))}${F("r_b","Last weekly rest ended",'type="datetime-local"',isoDT(new Date(addD(today0,-2).getTime()+6*3600000)))}${S("r_n","Reduced daily rests since that weekly rest",[[0,"0"],[1,"1"],[2,"2"],[3,"3"]],0)}${S("r_m","Crew",[["1","Single driver"],["2","Multi-manning"]],"1")}</div>`,
 run(){const a=pDT($("#r_a").value),b=pDT($("#r_b").value),n=+$("#r_n").value,multi=$("#r_m").value==="2";if(!a||!b)return RES([["w","Enter both dates and times."]]);
  const out=[],wk=addH(b,144),tiles=[];
  if(a<b)out.push(["w","The last rest can't end before the last weekly rest ended. Check the dates."]);
  if(multi){const s=addH(a,21);tiles.push([fDT(s),"latest start of 9-hour daily rest","var(--blue)"]);out.push(["p",`Multi-manning: each driver needs at least 9 hours of daily rest within 30 hours of ${fDT(a)}. Start it by <b>${fDT(s)}</b>${rel(s)}.`])}
  else{const r11=addH(a,13),r9=addH(a,15);tiles.push([fDT(n<3?r9:r11),n<3?"latest start (reduced 9 hours)":"latest start (11 hours)","var(--blue)"]);
   out.push(["p",`Daily rest must be completed within 24 hours of ${fDT(a)}, so by <b>${fDT(addH(a,24))}</b>.`]);
   out.push(["p",`Regular daily rest (11 hours): start by <b>${fDT(r11)}</b>${rel(r11)}.`]);
   out.push(n<3?["p",`Reduced daily rest (9 hours): start by <b>${fDT(r9)}</b>${rel(r9)}. This would be reduced rest ${n+1} of the 3 allowed between weekly rests.`]:["f","All 3 reduced daily rests are used. The next daily rest must be a regular 11 hours, or a split of 3 hours then 9 hours."]);
   out.push(["p",`Split daily rest: at least 3 hours earlier in the day, then the 9-hour part must start by <b>${fDT(r9)}</b>.`])}
  tiles.push([fDT(wk),"latest start of weekly rest","var(--purple)"]);
  out.push(["p",`Weekly rest must start no later than the end of six 24-hour periods after the last weekly rest: by <b>${fDT(wk)}</b>${rel(wk)}.`]);
  return TILES(tiles)+'<div class="mt">'+RES(out)+"</div>"}};
// weekly rest payback
TP.comp={html:()=>`<div class="form">${F("c_d","Any date in the week of the reduced rest",'type="date"',isoD(today0))}${F("c_h","Weekly rest taken (hours)",'type="number" min="0" max="200" step="0.25" inputmode="decimal"',"30")}</div>`,
 run(){const d=pD($("#c_d").value),h=nv("c_h");if(!d||isNaN(h))return RES([["w","Enter a date and the hours of weekly rest taken."]]);
  const mon=addD(d,-((d.getDay()+6)%7)),sun=addD(mon,6),due=addD(mon,27);
  const wk=`fixed week ${fD(mon)} to ${fD(sun)}`;
  if(h<24)return RES([["f",`${hmx(h)} is under 24 hours, so it is not a valid weekly rest in the ${wk}.`]]);
  if(h>=45)return RES([["p",`${hmx(h)} is a regular weekly rest. Nothing to pay back.`]]);
  const owe=45-h;
  return TILES([[hmx(owe),"to pay back","var(--red)"],[fD(due),"pay back by 24:00 on","var(--blue)"]])+'<div class="mt">'+RES([
   ["p",`${hmx(h)} is a reduced weekly rest in the ${wk}. The shortfall is 45h − ${hmx(h)} = <b>${hmx(owe)}</b>.`],
   ["p",`Pay it back in one block, attached to another rest of at least 9 hours, before the end of the third week after: by <b>24:00 on ${fD(due)}</b>.`],
   ["w","In any two consecutive fixed weeks a driver needs two regular weekly rests, or one regular and one reduced. So the next weekly rest should normally be regular. Drivers on international goods work can take two reduced in a row only under strict conditions."]])+"</div>"}};
// downloads
TP.dl={html:()=>`<div class="form">${F("d_c","Last driver card download",'type="date"',isoD(addD(today0,-20)))}${F("d_v","Last vehicle unit download",'type="date"',isoD(addD(today0,-60)))}${F("d_t","Check against date",'type="date"',isoD(today0))}</div>`,
 run(){const c=pD($("#d_c").value),v=pD($("#d_v").value),t=pD($("#d_t").value)||today0;const out=[],tiles=[];
  const one=(x,n,name)=>{if(!x)return;const due=addD(x,n),left=dayDiff(t,due);tiles.push([fD(due),`${name} due by`,left<0?"var(--red)":left<=7?"var(--amber)":"var(--green)"]);out.push(left<0?["f",`${name}: overdue by ${-left} day${left===-1?"":"s"}. It must be downloaded at least every ${n} days.`]:[left<=7?"w":"p",`${name}: ${left} day${left===1?"":"s"} left. Download at least every ${n} days.`])};
  one(c,28,"Driver card");one(v,90,"Vehicle unit");
  out.push(["p",`Records the driver must carry: today plus the previous 28 days, so from <b>${fD(addD(t,-28))}</b>. On international work to and from the EU, 56 days: from <b>${fD(addD(t,-56))}</b>.`]);
  out.push(["p","Operators keep the downloaded data available for at least 12 months."]);
  return (tiles.length?TILES(tiles):"")+'<div class="mt">'+RES(out)+"</div>"}};
// weights
const AW={r:{n:"Rigid lorry",ax:{2:{w:18000},3:{w:25000,c:26000,cn:"Road-friendly suspension on the drive axle(s)"},4:{w:30000,c:32000,cn:"Road-friendly suspension on the drive axle(s)",l:"4 or more"}}},
 a:{n:"Articulated lorry",ax:{3:{w:26000},4:{w:36000,c:38000,cn:"2-axle tractor of no more than 18,000 kg, 2-axle semi-trailer of no more than 20,000 kg, twin tyres and road-friendly suspension on the drive axle, and trailer axles at least 1.8 m apart"},5:{w:40000,x:"44,000 kg on 5 axles is only for combined transport (road and rail)."},6:{w:40000,c:44000,cn:"Above 40,000 kg: both tractor and trailer have 3 axles, the trailer has road-friendly suspension, and the drive axles are no more than 10,500 kg with road-friendly suspension (or 8,500 kg each). Above 41,000 kg the engine must be at least Euro 2 (or gas)",l:"6 or more"}}},
 d:{n:"Drawbar combination",ax:{4:{w:36000,x:"Further drawbar conditions apply; check the source."},5:{w:40000,x:"Further drawbar conditions apply; check the source."},6:{w:40000,c:44000,cn:"Above 40,000 kg: both parts have 3 axles, the trailer has road-friendly suspension, and the drive axles are no more than 10,500 kg with road-friendly suspension (or 8,500 kg each). Above 41,000 kg the engine must be at least Euro 2 (or gas). Further drawbar conditions apply"}}}};
TP.wts={html:()=>`<div class="form">${S("w_t","Vehicle",Object.entries(AW).map(([k,v])=>[k,v.n]),"a")}<label for="w_a">Axles<select id="w_a" data-p></select></label><label class="chk" id="w_cl"><input type="checkbox" id="w_c" data-p${tv.w_c?" checked":""}> <span id="w_ct">Meets the conditions</span></label></div>
 <div class="form mt">${F("w_p","Plated gross weight (kg)",'type="number" min="0" step="10" inputmode="numeric" placeholder="Uses the maximum if blank"',"")}${F("w_u","Unladen weight, ready to go (kg)",'type="number" min="0" step="10" inputmode="numeric"',"15000")}${F("w_g","Weighbridge gross weight (kg)",'type="number" min="0" step="10" inputmode="numeric" placeholder="Optional"',"")}</div>
 <details class="more mt"><summary>${ic("info")}Check each axle</summary><p class="small mt8">Enter the plated weight and the weighed weight for each axle, from front to rear.</p><div class="axg mt8" id="w_ax"></div></details>`,
 init(){const fill=()=>{const t=AW[$("#w_t").value],cur=tv.w_a;$("#w_a").innerHTML=Object.entries(t.ax).map(([k,v])=>`<option value="${k}">${v.l||k}</option>`).join("");if(cur&&t.ax[cur])$("#w_a").value=cur;else $("#w_a").value=Object.keys(t.ax).slice(-1)[0]};fill();$("#w_t").addEventListener("change",()=>{delete tv.w_a;fill();drawAx()});const drawAx=()=>{const n=+$("#w_a").value||2;tv.wax=Array.isArray(tv.wax)?tv.wax:[];while(tv.wax.length<n)tv.wax.push(["",""]);$("#w_ax").innerHTML=`<span class="hd">Axle</span><span class="hd">Plated (kg)</span><span class="hd">Weighed (kg)</span>`+tv.wax.slice(0,n).map((r,i)=>`<span class="wl">${i+1}</span><input type="number" min="0" step="10" inputmode="numeric" data-xa="${i}" data-xj="0" value="${r[0]}" aria-label="Axle ${i+1} plated"><input type="number" min="0" step="10" inputmode="numeric" data-xa="${i}" data-xj="1" value="${r[1]}" aria-label="Axle ${i+1} weighed">`).join("")};$("#w_a").addEventListener("change",drawAx);$("#w_ax").addEventListener("input",e=>{const x=e.target;if(x.dataset.xa==null)return;tv.wax[+x.dataset.xa][+x.dataset.xj]=x.value;tsave();runT("wts")});drawAx()},
 run(){const t=AW[$("#w_t").value],a=t.ax[$("#w_a").value];if(!a)return"";const hasC=!!a.c;$("#w_cl").hidden=!hasC;const met=hasC&&$("#w_c").checked;
  const max=met?a.c:a.w,out=[];
  out.push(["p",`${t.n}, ${a.l||$("#w_a").value} axles: maximum authorised weight <b>${kg(a.w)}</b>${hasC?`, or <b>${kg(a.c)}</b> if: ${esc(a.cn)}.`:"."}`]);
  if(a.x)out.push(["w",esc(a.x)]);
  let p=nv("w_p");if(isNaN(p))p=max;else if(p>max)out.push(["f",`The plated weight you entered (${kg(p)}) is above the ${kg(max)} maximum for this layout. Check the plate and the conditions.`]);
  const u=nv("w_u"),g=nv("w_g"),tiles=[[kg(max),"maximum authorised",""]];
  if(!isNaN(u)){const pl=p-u;tiles.push([kg(Math.max(0,pl)),"payload",pl>0?"var(--green)":"var(--red)"]);out.push(pl>0?["p",`Payload = plated gross ${kg(p)} − unladen ready to go ${kg(u)} = <b>${kg(pl)}</b>.`]:["f","The unladen weight is at or above the plated weight, so there is no payload."])}
  if(!isNaN(g)){const o=g-p;tiles.push([o>0?"+"+kg(o):kg(-o),o>0?`over (${(o/p*100).toFixed(1)}%)`:"spare before the plated gross",o>0?"var(--red)":"var(--green)"]);out.push(o>0?["f",`Overloaded by <b>${kg(o)}</b> (${(o/p*100).toFixed(1)}% over ${kg(p)}). Each axle, gross and train overload is a separate offence, and the company and the driver can both be prosecuted.`]:["p",`Within the plated gross weight by ${kg(-o)}.`])}
  const n=+$("#w_a").value||2;(tv.wax||[]).slice(0,n).forEach((r,i)=>{const pl=parseFloat(r[0]),wg=parseFloat(r[1]);if(isNaN(pl)||isNaN(wg))return;const o=wg-pl;out.push(o>0?["f",`Axle ${i+1}: ${kg(wg)} is <b>${kg(o)} over</b> its plated ${kg(pl)} (${(o/pl*100).toFixed(1)}%). Each axle overload is a separate offence.`]:["p",`Axle ${i+1}: ${kg(wg)}, within its plated ${kg(pl)}.`])});
  out.push(["w","The vehicle's plate is the legal limit for that vehicle and may be lower than the maximum. Each axle must also be within its plated axle weight, so a load can be legal on gross weight but overload an axle."]);
  return TILES(tiles)+'<div class="mt">'+RES(out)+"</div>"}};
// ADR small loads
const TCM={0:Infinity,1:50,2:3,3:1,4:0},TCL={0:"0 (none)",1:"1 (20)",2:"2 (333)",3:"3 (1,000)",4:"4 (no limit)"};
let adrRows=Array.isArray(tv.adr)?tv.adr:[[2,200],[3,300]];
TP.adr={html:()=>`<p class="small">Find each substance's transport category in ADR Table A, column 15, using its UN number. The consignor should give you the UN number and other details.</p><div id="adrrows" class="mt" class="stack" style="gap:8px"></div><div class="row mt"><button class="btn ghost" type="button" id="adradd">+ Add a substance</button><button class="btn ghost" type="button" id="adrclr">Clear</button></div><div class="form mt">${F("a_lq","Limited quantity packages on board (kg gross, optional)",'type="number" min="0" step="10" inputmode="decimal"',"")}${S("a_v","Vehicle size (for extinguishers)",[["s","Up to 3.5 tonnes"],["m","3.5 to 7.5 tonnes"],["l","Over 7.5 tonnes"]],"s")}</div>`,
 init(){const draw=()=>{$("#adrrows").innerHTML=adrRows.map(([c,q],i)=>`<div class="adrrow"><label>Category (limit)<select data-ac="${i}">${[0,1,2,3,4].map(k=>`<option value="${k}"${+c===k?" selected":""}>${TCL[k]}</option>`).join("")}</select></label><label>Quantity (kg or litres)<input type="number" min="0" step="1" inputmode="decimal" data-aq="${i}" value="${q}"></label><span class="pts-o" id="adrp${i}"></span><button type="button" class="btn ghost sm" data-ad="${i}" aria-label="Remove substance ${i+1}">${ic("x")}</button></div>`).join("")||'<p class="small">No substances. Add one.</p>';runT("adr")};
  const store=()=>{tv.adr=adrRows;tsave()};
  $("#adrrows").addEventListener("input",e=>{const c=e.target.dataset.ac,q=e.target.dataset.aq;if(c!=null)adrRows[+c][0]=+e.target.value;if(q!=null)adrRows[+q][1]=e.target.value===""?0:+e.target.value;store();runT("adr")});
  $("#adrrows").addEventListener("click",e=>{const b=e.target.closest("[data-ad]");if(b){adrRows.splice(+b.dataset.ad,1);store();draw()}});
  $("#adradd").addEventListener("click",()=>{adrRows.push([3,0]);store();draw()});
  $("#adrclr").addEventListener("click",()=>{adrRows=[];store();draw()});draw()},
 run(){if(!adrRows.length)return RES([["w","Add the dangerous goods on the vehicle."]]);let tot=0,zero=false;
  adrRows.forEach(([c,q],i)=>{const m=TCM[c];let p;if(+c===0){p=q>0?"no exemption":"0";if(q>0)zero=true}else{p=Math.round(q*m*100)/100;tot+=p;p=p.toLocaleString("en-GB")+" pts"}const el=$("#adrp"+i);if(el)el.textContent=p});
  const v=$("#a_v").value,ext={s:"a 2 kg for the cab plus another 2 kg",m:"a 2 kg for the cab and 8 kg in total, including at least one 6 kg",l:"a 2 kg for the cab and 12 kg in total, including at least one 6 kg"}[v];
  const ok=!zero&&tot<=1000,out=[];
  if(zero)out.push(["f","Transport category 0 goods have a threshold of 0, so the small load exemption can't be used. Full ADR applies."]);
  out.push([tot<=1000?"p":"f",`Points: ${adrRows.filter(r=>+r[0]>0&&+r[0]<4).map(([c,q])=>`${q} × ${TCM[c]}`).join(" + ")||"0"} = <b>${tot.toLocaleString("en-GB")}</b> of 1,000.${adrRows.some(r=>+r[0]===4)?" Category 4 adds 0.":""}`]);
  if(ok)out.push(["p","<b>Small load exemption applies.</b> Orange plates and most crew, equipment and vehicle requirements are lifted, and no ADR driver certificate is needed."],["w","Still needed: general awareness training for the driver, with a record kept; one 2 kg fire extinguisher; proper stowage; and the consignor must still give the carrier information about the goods."]);
  else out.push(["f","<b>Full ADR applies.</b> Plain orange plates front and rear (plus placards for classes 1 and 7), an ADR certificate for the driver, instructions in writing, and the safety equipment."],["w",`Fire extinguishers for this vehicle size: ${ext}.`]);
  const lq=nv("a_lq");out.push(!isNaN(lq)&&lq>=8000?["w",`${kg(lq)} of limited quantity packages: at 8 tonnes or more the vehicle may need limited quantity marks (ADR 3.4.13). Check the HSE guidance.`]:["w","Limited quantity packages (white diamond with black top and bottom) follow their own rules in ADR 3.4, separate from this calculation."]);
  return TILES([[tot.toLocaleString("en-GB"),"points of 1,000",ok?"var(--green)":"var(--red)"],[ok?"Exempt":"Full ADR","small load result",ok?"var(--green)":"var(--red)"]])+'<div class="mt">'+RES(out)+"</div>"}};
// financial standing
TP.fs={html:()=>`<div class="form">${S("f_l","Licence type",[["s","Standard"],["r","Restricted"]],"s")}${F("f_h","HGVs (over 3.5 t)",'type="number" min="0" step="1" inputmode="numeric"',"5")}${F("f_v","Vans over 2.5 t (standard international only)",'type="number" min="0" step="1" inputmode="numeric"',"0")}</div>
 <details class="more mt"><summary>${ic("info")}Check your average bank balance</summary><div class="form mt8">${S("f_m","Balances to use",[["e","Existing licence (10)"],["a","New application (4)"]],"e")}</div><p class="small mt8" id="f_mh"></p><div class="form mt8" id="fbal"></div></details>`,
 init(){const draw=()=>{const n=$("#f_m").value==="a"?4:10,lab=$("#f_m").value==="a"?["Latest closing balance","Best balance in between","Second best in between","Balance 27 days earlier"]:[...Array(10)].map((_,i)=>i?`${i*10} days earlier`:"Latest closing balance");$("#f_mh").textContent=$("#f_m").value==="a"?"Applicants: the latest closing balance, the balance 27 days earlier and the two best balances in between, from the last 28 days.":"Existing licences: 10 closing balances, 10 days apart, going back over 3 months.";$("#fbal").innerHTML=lab.slice(0,n).map((l,i)=>F("f_b"+i,l,'type="number" step="1" inputmode="decimal" placeholder="£"',"")).join("");runT("fs")};$("#f_m").addEventListener("change",draw);draw()},
 run(){const r=$("#f_l").value==="r",h=Math.max(0,Math.floor(nv("f_h")||0)),v=Math.max(0,Math.floor(nv("f_v")||0));$("#f_v").disabled=r;const out=[];let need=0;
  if(r){need=h?3100+(h-1)*1700:0;out.push(["p",h?`Restricted: £3,100 for the first vehicle + ${h-1} × £1,700 = <b>${gbp(need)}</b>.`:"Enter the number of vehicles."])}
  else if(h){need=8000+(h-1)*4500+v*800;out.push(["p",`Standard: £8,000 for the first HGV + ${h-1} × £4,500${v?` + ${v} van${v>1?"s":""} × £800`:""} = <b>${gbp(need)}</b>.`])}
  else if(v){need=1600+(v-1)*800;out.push(["p",`Vans only (standard international): £1,600 for the first + ${v-1} × £800 = <b>${gbp(need)}</b>.`])}
  else out.push(["w","Enter the number of vehicles."]);
  out.push(["w","The money must be available at all times. A traffic commissioner must revoke a standard licence that no longer meets financial standing."]);
  const n=$("#f_m").value==="a"?4:10,b=[...Array(n)].map((_,i)=>nv("f_b"+i)),got=b.filter(x=>!isNaN(x)),tiles=[[gbp(need),"needed",""]];
  if(got.length===n){const avg=got.reduce((s,x)=>s+x,0)/n;tiles.push([gbp(avg),"average balance",avg>=need?"var(--green)":"var(--red)"]);out.push(avg>=need?["p",`Average of the ${n} balances: ${gbp(avg)}. That meets the ${gbp(need)} needed, with ${gbp(avg-need)} to spare.`]:["f",`Average of the ${n} balances: ${gbp(avg)}. That is ${gbp(need-avg)} short of the ${gbp(need)} needed.`])}
  else if(got.length)out.push(["w",`Enter all ${n} balances to check the average (${got.length} entered).`]);
  return TILES(tiles)+'<div class="mt">'+RES(out)+"</div>"}};
// costing
TP.cost={html:()=>`<h3 class="h3">Your vehicle</h3><div class="form mt8">${F("k_s","Standing costs per year (£)",'type="number" min="0" step="100" inputmode="decimal"',"48000")}${F("k_d","Working days per year",'type="number" min="1" step="1" inputmode="numeric"',"240")}${F("k_r","Running costs per year (£)",'type="number" min="0" step="100" inputmode="decimal"',"60000")}${F("k_m","Miles per year",'type="number" min="1" step="100" inputmode="numeric"',"100000")}${F("k_h","Working hours per day",'type="number" min="1" max="24" step="0.5" inputmode="decimal"',"10")}</div>
 <h3 class="h3 mt">The job</h3><div class="form mt8">${F("k_jd","Days the vehicle is used",'type="number" min="0" step="0.25" inputmode="decimal"',"1")}${F("k_jm","Miles",'type="number" min="0" step="1" inputmode="numeric"',"300")}${F("k_x","Extra costs: tolls, ferries (£)",'type="number" min="0" step="1" inputmode="decimal"',"0")}${F("k_u","Markup on cost (%)",'type="number" min="0" step="0.5" inputmode="decimal"',"15")}${F("k_tm","Or a target margin on price (%)",'type="number" min="0" max="90" step="0.5" inputmode="decimal" placeholder="Optional"',"")}</div>
 <details class="more mt"><summary>${ic("info")}Straight-line depreciation</summary><div class="form mt8">${F("k_p","Purchase price (£)",'type="number" min="0" step="100" inputmode="decimal"',"")}${F("k_v","Expected resale value (£)",'type="number" min="0" step="100" inputmode="decimal"',"")}${F("k_y","Years kept",'type="number" min="1" step="1" inputmode="numeric"',"")}</div><p class="small mt8" id="kdep">Time-based depreciation is a standing cost: add it to the standing costs above.</p></details>`,
 run(){const s=nv("k_s"),d=nv("k_d"),r=nv("k_r"),m=nv("k_m"),jd=nv("k_jd")||0,jm=nv("k_jm")||0,x=nv("k_x")||0,u=nv("k_u")||0;
  const pp=nv("k_p"),rv=nv("k_v"),yy=nv("k_y");$("#kdep").innerHTML=!isNaN(pp)&&!isNaN(yy)&&yy>0?`(${gbp(pp)} − ${gbp(isNaN(rv)?0:rv)}) ÷ ${yy} = <b>${gbp((pp-(isNaN(rv)?0:rv))/yy)} a year</b>. Time-based depreciation is a standing cost: add it to the standing costs above.`:"Time-based depreciation is a standing cost: add it to the standing costs above.";
  if([s,d,r,m].some(isNaN)||d<=0||m<=0)return RES([["w","Enter the yearly costs, working days and miles."]]);
  const tm=nv("k_tm"),hrs=nv("k_h"),useM=!isNaN(tm)&&tm>0&&tm<100;
  const spd=s/d,rpm=r/m,sc=spd*jd,rc=rpm*jm,cost=sc+rc+x,price=useM?cost/(1-tm/100):cost*(1+u/100),profit=price-cost;
  return TILES([[gbp(cost,1),"job cost",""],[gbp(price,1),"price to quote","var(--blue)"],[gbp(profit,1),"profit","var(--green)"]])+'<div class="mt">'+RES([
   ["p",`Standing cost per day = ${gbp(s)} ÷ ${d} = <b>${gbp(spd,1)}</b>. Running cost per mile = ${gbp(r)} ÷ ${m.toLocaleString("en-GB")} = <b>${gbp(rpm,1)}</b>.`],
   ["p",`Job cost = ${jd} day${jd===1?"":"s"} × ${gbp(spd,1)} + ${jm} miles × ${gbp(rpm,1)}${x?` + ${gbp(x,1)} extras`:""} = <b>${gbp(cost,1)}</b>.`],
   ["p",useM?`Price for a ${tm}% margin = ${gbp(cost,1)} ÷ (1 − ${tm/100}) = <b>${gbp(price,1)}</b>. That is a ${(profit/cost*100).toFixed(1)}% markup on cost.`:`Price = ${gbp(cost,1)} + ${u}% markup = <b>${gbp(price,1)}</b>. That is a ${price?(profit/price*100).toFixed(1):0}% margin on the price.`],
   ...(hrs>0?[["p",`Standing cost per hour = ${gbp(spd,1)} ÷ ${hrs} hours = <b>${gbp(spd/hrs,1)}</b>. Use this to cost part-day work.`]]:[]),
   ["w",`Full cost per mile at ${m.toLocaleString("en-GB")} miles a year: ${gbp((s+r)/m,1)}. More miles spread the standing costs and lower this.`]])+"</div>"}};
// CMR
TP.cmr={html:()=>`<div class="form">${F("m_w","Gross weight of goods lost or damaged (kg)",'type="number" min="0" step="1" inputmode="decimal"',"1000")}${F("m_r","Value of 1 SDR in £ (look up today's rate)",'type="number" min="0" step="0.0001" inputmode="decimal" placeholder="From the IMF website"',"")}${F("m_v","Value of the goods (£)",'type="number" min="0" step="1" inputmode="decimal"',"")}</div>`,
 run(){const w=nv("m_w"),r=nv("m_r"),v=nv("m_v");if(isNaN(w))return RES([["w","Enter the weight of the goods."]]);
  const sdr=w*8.33,out=[["p",`Cap = ${w.toLocaleString("en-GB")} kg × 8.33 SDR = <b>${sdr.toLocaleString("en-GB",{maximumFractionDigits:2})} SDR</b>.`]],tiles=[[sdr.toLocaleString("en-GB",{maximumFractionDigits:0})+" SDR","liability cap",""]];
  if(!isNaN(r)&&r>0){const cap=sdr*r;tiles.push([gbp(cap),"cap in £","var(--blue)"]);out.push(["p",`At ${r} £ per SDR, that is <b>${gbp(cap,1)}</b>.`]);if(!isNaN(v)){const pay=Math.min(v,cap);tiles.push([gbp(pay),"most the carrier pays","var(--green)"]);out.push(["p",v>cap?`The goods (${gbp(v)}) are worth more than the cap, so the claim is limited to ${gbp(cap,1)}. The sender should insure the difference.`:`The goods (${gbp(v)}) are worth less than the cap, so the cap does not limit the claim.`])}}
  else out.push(["w","Enter the value of 1 SDR in pounds to convert. The rate changes daily."]);
  out.push(["w","Delay: compensation is capped at the carriage charges. Notices: apparent damage at delivery, hidden damage within 7 days, delay within 21 days. Court action within 1 year (3 for wilful misconduct)."]);
  return TILES(tiles)+'<div class="mt">'+RES(out)+"</div>"}};
// VAT, tax, ratios
TP.tax={html:()=>`<h3 class="h3">VAT at 20%</h3><div class="form mt8">${F("t_a","Amount (£)",'type="number" step="0.01" inputmode="decimal"',"1000")}${S("t_m","The amount is",[["n","Before VAT (net)"],["g","Including VAT (gross)"]],"n")}${F("t_t","Taxable turnover, last 12 months (£)",'type="number" min="0" step="100" inputmode="decimal" placeholder="Optional"',"")}</div><div id="t_vo" class="mt"></div>
 <h3 class="h3 mt">Corporation Tax</h3><div class="form mt8">${F("t_p","Taxable profit (£)",'type="number" min="0" step="100" inputmode="decimal"',"100000")}${F("t_c","Associated companies",'type="number" min="0" step="1" inputmode="numeric"',"0")}${F("t_mo","Months in the accounting period",'type="number" min="1" max="12" step="1" inputmode="numeric"',"12")}${F("t_dv","Exempt dividends from non-group companies (£)",'type="number" min="0" step="100" inputmode="decimal"',"0")}</div><div id="t_co" class="mt"></div>
 <h3 class="h3 mt">Ratios</h3><div class="form mt8">${F("t_ca","Current assets (£)",'type="number" min="0" step="100" inputmode="decimal"',"150000")}${F("t_cl","Current liabilities (£)",'type="number" min="0" step="100" inputmode="decimal"',"100000")}${F("t_rv","Revenue (£)",'type="number" min="0" step="100" inputmode="decimal"',"")}${F("t_np","Net profit (£)",'type="number" step="100" inputmode="decimal"',"")}</div><div id="t_ro" class="mt"></div>`,
 run(){const a=nv("t_a"),g=$("#t_m").value==="g",t=nv("t_t");let vo=[];
  if(!isNaN(a)){const net=g?a/1.2:a,vat=net*0.2;vo.push(["p",g?`${gbp(a,1)} including VAT = <b>${gbp(net,1)}</b> net + <b>${gbp(vat,1)}</b> VAT (divide by 1.2).`:`${gbp(a,1)} net + <b>${gbp(vat,1)}</b> VAT = <b>${gbp(net+vat,1)}</b> gross.`])}
  if(!isNaN(t))vo.push(t>90000?["f",`${gbp(t)} is over the £90,000 threshold, so the business must register for VAT.`]:["p",`${gbp(t)} is not over the £90,000 threshold, so the 12-month test does not require registration yet.`]);
  const p=nv("t_p"),c=Math.max(0,Math.floor(nv("t_c")||0)),mo=Math.min(12,Math.max(1,Math.round(nv("t_mo")||12))),dv=Math.max(0,nv("t_dv")||0),f=mo/12/(c+1),lo=50000*f,up=250000*f,A=(p||0)+dv;let co=[];
  if(!isNaN(p)){let tax,how;const aug=dv?` Augmented profits (profit + exempt dividends) are ${gbp(A)}.`:"";if(A<=lo){tax=p*.19;how=`${aug} ${dv?"Augmented profits are":"Profit is"} ${gbp(lo)} or less: 19% small profits rate.`}else if(A>up){tax=p*.25;how=`${aug} ${dv?"Augmented profits are":"Profit is"} over ${gbp(up)}: 25% main rate.`}else{const mr=3/200*(up-A)*(p/A);tax=p*.25-mr;how=`${aug} Between ${gbp(lo)} and ${gbp(up)}: 25% × ${gbp(p)} = ${gbp(p*.25,1)}, less marginal relief 3/200 × (${gbp(up)} − ${gbp(A)})${dv?` × ${gbp(p)} ÷ ${gbp(A)}`:""} = ${gbp(mr,1)}.`}
   co.push(["p",`${how.trim()} Tax = <b>${gbp(tax,1)}</b>, an effective rate of ${(p?tax/p*100:0).toFixed(2)}%.`]);if(c||mo<12)co.push(["w",`The £50,000 and £250,000 limits are ${mo<12?`reduced to ${mo}/12`:""}${mo<12&&c?" and ":""}${c?`divided by ${c+1} for ${c} associated compan${c>1?"ies":"y"}`:""}: ${gbp(lo)} and ${gbp(up)}.`]);co.push(["w","An accounting period that spans two financial years with different rates is split between them. HMRC's marginal relief calculator gives the exact figure."])}
  const ca=nv("t_ca"),cl=nv("t_cl"),rv=nv("t_rv"),np=nv("t_np"),ro=[];
  if(!isNaN(ca)&&cl>0){const cr=ca/cl;ro.push([cr>=1?"p":"f",`Current ratio = ${gbp(ca)} ÷ ${gbp(cl)} = <b>${cr.toFixed(2)}</b>. ${cr>=1?"Current assets cover short-term debts.":"Below 1: short-term debts exceed current assets."}`])}
  if(!isNaN(np)&&rv>0)ro.push(["p",`Net profit margin = ${gbp(np)} ÷ ${gbp(rv)} = <b>${(np/rv*100).toFixed(1)}%</b>. Remember: profit is not the same as cash.`]);
  $("#t_vo").innerHTML=vo.length?RES(vo):"";$("#t_co").innerHTML=co.length?RES(co):"";
  $("#t_ro").innerHTML=ro.length?RES(ro):'<p class="small">Enter figures to see the ratios.</p>';return ""}};
// key numbers
TP.nums={html:()=>`<label for="n_q" class="srch">${ic("target")}<input id="n_q" type="search" placeholder="Search, for example 28 days, tachograph, 44,000" autocomplete="off"></label><p class="small mt8" id="n_c"></p><div id="n_l" class="mt"></div>`,
 init(){$("#n_q").addEventListener("input",()=>runT("nums"))},
 run(){const q=($("#n_q").value||"").trim().toLowerCase(),words=q.split(/\s+/).filter(Boolean);let n=0;
  const hl=s=>{let h=esc(s);words.forEach(w=>{const e=esc(w).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");h=h.replace(new RegExp(`(${e})(?![^<]*>)`,"gi"),"<mark>$1</mark>")});return h};
  const html=PATH.map((p,mi)=>{if(p.c==="neb")return "";const blocks=p.k.map(k=>{const items=(NOTES[k]?NOTES[k].b:[]).filter(x=>words.every(w=>(x+" "+T[k]).toLowerCase().includes(w)));n+=items.length;return items.length?`<div class="numt m${mi+1}"><h4><a href="#learn/${k}">${esc(T[k])}</a></h4><ul>${items.map(x=>`<li>${hl(x)}</li>`).join("")}</ul></div>`:""}).join("");return blocks?`<div class="mod">${esc(p.m)}</div>${blocks}`:""}).join("");
  $("#n_c").textContent=q?`${n} fact${n===1?"":"s"} match “${q}”.`:`${n} key facts across ${TOP.length} topics.`;
  $("#n_l").innerHTML=html||'<p class="small">Nothing matches. Try a shorter search.</p>';return ""}};

function runT(id){const t=TP[id];if(!t)return;const o=$("#tout-"+id);const h=t.run();if(o&&h!==undefined)o.innerHTML=h}
const ONE=["nums","tax"];
function buildTools(){
 const box=$("#toolnew");
 box.innerHTML=Object.keys(TP).map(id=>`<div class="tool" data-tool="${id}" hidden><div class="ck${ONE.includes(id)?" one":""}"><div class="card">${TP[id].html()}</div>${ONE.includes(id)?"":`<div class="card"><h2 class="h2">Result</h2><div class="mt" id="tout-${id}"></div></div>`}</div></div>`).join("");
 Object.keys(TP).forEach(id=>{const el=box.querySelector(`[data-tool="${id}"]`);if(TP[id].init)TP[id].init();
  el.addEventListener("input",e=>{const x=e.target;if(x.hasAttribute("data-p")){tv[x.id]=x.type==="checkbox"?x.checked:x.value;tsave()}runT(id)});
  el.addEventListener("change",e=>{const x=e.target;if(x.hasAttribute("data-p")){tv[x.id]=x.type==="checkbox"?x.checked:x.value;tsave()}runT(id)});
  runT(id)});
}
function renderTools(sub){
 const t=TOOLS.find(x=>x.id===sub);
 document.querySelectorAll("#v-tools .tool").forEach(el=>el.hidden=!t||el.dataset.tool!==sub);
 $("#toolhub").hidden=!!t;
 if(!t){const groups=[...new Set(TOOLS.map(x=>x.g))],slug=g=>"g-"+g.toLowerCase().replace(/[^a-z]+/g,"-").replace(/-$/,""),gs=sub&&groups.find(g=>slug(g)===sub);
  const GI={"Your plan":"flag","Transport manager":"list","Drivers' hours":"clock","Compliance":"shield","Business":"calc","Exam and reference":"book","Reference":"book"};
  const list=g=>`<div class="thub">${TOOLS.filter(x=>x.g===g).map(x=>`<a class="tcard" href="#tools/${x.id}" style="--tc:${x.c}"><span class="ti">${ic(x.i)}</span><span><b>${esc(x.n)}</b><span class="d">${esc(x.d)}</span></span></a>`).join("")}</div>`;
  if(gs){$("#toolhub").innerHTML=`${BACK("tools","Tools")}<div class="stack mt8">${PHEAD(gs,"")}${list(gs)}</div>`;$("#toolhead").innerHTML="";return}
  $("#toolhub").innerHTML=`<div class="stack">${PHEAD("Tools","Calculators and checkers built on the same rules as the lessons. Use them on real work, or to practise the Paper 2 sums. Your entries are saved.")}`+HUB(groups.map(g=>{const ts=TOOLS.filter(x=>x.g===g);return {h:"tools/"+slug(g),c:ts[0].c,i:GI[g]||ts[0].i,t:g,d:ts.slice(0,3).map(x=>x.n).join(", ")+(ts.length>3?"…":""),m:ts.length===1?"1 tool":ts.length+" tools"}}))+`</div>`;
  $("#toolhead").innerHTML="";return}

 $("#toolhead").innerHTML=`${BACK("tools/g-"+t.g.toLowerCase().replace(/[^a-z]+/g,"-").replace(/-$/,""),t.g)}<div class="card mt8 thead" style="--tc:${t.c}"><span class="ti">${ic(t.i)}</span><div><p class="eyebrow">${esc(t.g)}</p><h1 class="h2" style="font-size:24px">${esc(t.n)}</h1><p class="small">${esc(t.d)}</p>${t.s.length?`<p class="small mt8">Rules from: ${t.s.map(srcLink).join(" · ")}</p>`:""}</div><button class="btn line sm tprint" type="button" id="tprint">${ic("print")}<span>Print or save as PDF</span></button></div>`;
 $("#tprint").addEventListener("click",()=>print());
 if(TP[sub])runT(sub);
 if(sub==="fort")fpCheck(false);
}
