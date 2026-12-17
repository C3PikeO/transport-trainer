// ---------- v28: see the paperwork (Mitchell: "very basic, but realistic, so I get a feel for what the documents are") ----------
// Simple, realistic versions of the records the game asks you to keep, opened with action "doc":
//   ra:<key>  risk assessment on HSE's template layout (company, assessed by, date, next review; hazards, who might be
//             harmed and how, what you're already doing, further action, who, when, done)
//   hb        driver handbook (contents and the key rules, with the drivers' signatures)
//   ind:<id>  induction record for a driver (checklist, both signatures)
//   tbt:<i>   toolbox talk attendance sheet (topic, key points, names and signatures)
//   rect:<i>  driver's defect report with the rectification and roadworthy sign-off
const bTMn=()=>(G.car&&G.car.nm)||"Transport manager",bCoN=()=>G.co||"Your firm";
const bSig=n=>`<span class="dsig">${esc(n)}</span>`;
const BRADOC={
 yard:[["Lorries reversing and moving in the yard","Drivers, yard staff and visitors: struck or crushed by a reversing vehicle","One-way route marked. 10 mph signs. Pedestrian walkway painted and kept clear. Hi-vis worn in the yard.","Reversing alarms and cameras checked at each walkaround. Banksman for any blind reverse.","Drivers / transport manager","Ongoing"],
  ["Coupling and uncoupling trailers","Drivers: crushed between tractor and trailer if it rolls","Trailer parking brake applied before any coupling work. Landing legs down before uncoupling.","Coupling procedure and tug test covered in every induction.","Transport manager","At induction"],
  ["Poor lighting early and late","Anyone in the yard: trips, falls, not being seen","Floodlights on the gate and loading area.","Add a light at the fuel point. Report any failed lights the same day.","Yard / office","1 month"]],
 load:[["Drive-aways during loading","Drivers and forklift operators: struck if the lorry moves while being loaded","Keys out of the cab while loading at our yard. Drivers stand in the safe area.","Follow each customer's site rules (vehicle restraints, traffic lights). Record any drive-away near miss.","Drivers","Ongoing"],
  ["Falls from the trailer bed or load","Drivers: falls of over a metre","Drivers told not to climb on loads. Steps and handholds on every trailer.","Sheeting and strapping done from the ground wherever possible.","Drivers / transport manager","Ongoing"],
  ["Unsecured or shifting loads","Drivers and other road users: load moving or falling in transit","Rated straps and edge protectors in every cab. Loads checked before leaving.","Straps inspected weekly and damaged ones replaced. Check the load again after the first few miles.","Drivers","Weekly"]],
 fat:[["Long shifts and early starts","Drivers and other road users: tired driving","Plans kept within the drivers' hours rules and working time limits. Planner warns of long days.","Share early starts and nights away fairly. Watch tiredness and morale on the team page.","Transport manager","Each week"],
  ["Night work and nights away","Drivers: poor sleep, fatigue on the next shift","Daily rest planned. Sleeper cabs or a hotel for nights out.","No night-out trunk followed straight by an early start.","Transport manager","Ongoing"],
  ["Driving while tired","Drivers and the public","Drivers can stop and rest without blame. Fatigue reporting explained at induction.","Toolbox talk on spotting fatigue twice a year.","Transport manager","6 months"]],
 mh:[["Roll cages","Drivers: strains, trapped fingers and feet, cages toppling","Push, don't pull. Two people for heavy cages. Safety shoes worn.","Damaged cages refused and reported to the customer.","Drivers","Ongoing"],
  ["Hand-balling loose goods","Drivers: back injury","Pallet trucks carried where loads allow. Lifting technique covered at induction.","Agree weight limits with customers who ask for hand-balling.","Transport manager","3 months"],
  ["Tail lifts","Drivers and helpers: falls, crushing","Tail lift examined every 6 months (LOLER). Only trained drivers operate it. Checked before use.","Record each tail lift check on the defect sheet.","Drivers","Each shift"]]};
const BTBTP={walk:["Check every lorry before every shift, in daylight or with a torch.","Report defects in writing, and write \"nil defects\" when there are none.","Don't take a lorry out with a defect that affects safety: ring the office."],
 load:["Use enough rated straps for the weight, with edge protectors on sharp corners.","Heavy items low and against the headboard; spread the weight across the axles.","Re-check straps after the first few miles and after every drop."],
 bridge:["Know your vehicle's height: it's shown in the cab, in feet and inches and in metres.","Plan routes for high vehicles; car sat-navs don't know about low bridges.","If you hit a bridge, stop and report it at once so the railway can be checked."],
 phone:["It's illegal to use a hand-held phone while driving, even when stopped in traffic.","Penalty: 6 points and a £200 fine. Set the sat-nav before you move.","Let calls go to voicemail; ring back when parked with the engine off."],
 hours:["After 4 h 30 of driving, take a 45-minute break (or 15 minutes then 30).","Daily driving is 9 hours, extended to 10 twice a week.","A daily rest is 11 hours, reduced to 9 no more than 3 times between weekly rests."],
 fat:["Warning signs: yawning, heavy eyes, drifting, missing junctions.","Stop somewhere safe and rest. Caffeine only buys a short time.","Tell the office if you're too tired to drive. You won't be blamed."],
 vru:["Check your mirrors before every turn, especially left turns.","Cyclists and pedestrians can be hidden right next to the cab.","Take extra care at junctions in London, where the Direct Vision Standard applies."],
 clan:["Check the lorry inside and out before boarding for the UK and after every stop.","Use the security checklist and fit seals and locks.","Penalties for carrying someone hidden in your lorry can reach £10,000 per person."]};
function bDocOpen(title,body){const el=document.createElement("div");el.className="gsheet bdocs";
 el.innerHTML=`<div class="gsb"><div class="bdocb"><button type="button" class="nback" data-x="1">${ic("chevl")}<span>Back</span></button><small>${esc(title)}</small></div><div class="bdoc">${body}</div><p class="small muted bdocn">A simplified example of the real document.</p></div>`;
 el.addEventListener("click",e=>{const b=e.target.closest("button");if(e.target===el||(b&&b.dataset.x))el.remove()});document.body.appendChild(el);setTimeout(()=>el.classList.add("on"),30)}
function bDoc(v){if(!G)return;const [k,x]=String(v).split(":");const co=esc(bCoN()),tm=bTMn(),oc=G.oc?esc(G.oc.n):"";
 if(k==="ra"){const r=BRA.find(z=>z[0]===x),d=G.ra[x],rows=BRADOC[x]||[];if(!r)return;
  bDocOpen("Risk assessment",`<div class="dh"><b>Risk assessment</b><span>${esc(r[1])}</span></div>
  <table class="dmeta"><tr><td>Company name</td><td>${co}</td></tr><tr><td>Assessment carried out by</td><td>${esc(tm)}</td></tr><tr><td>Date carried out</td><td>${d!=null?bfd(d):"–"}</td></tr><tr><td>Date of next review</td><td>${d!=null?bfd(d+365):"–"}</td></tr></table>
  <p class="dhint">Scroll sideways to see every column →</p><div class="dscroll"><table class="dtab"><tr><th>What are the hazards?</th><th>Who might be harmed and how?</th><th>What are you already doing to control the risks?</th><th>What further action do you need to take?</th><th>Who needs to carry out the action?</th><th>When is it needed by?</th><th>Done</th></tr>
  ${rows.map((w,i)=>`<tr>${w.map(c=>`<td>${esc(c)}</td>`).join("")}<td>${d!=null&&G.day-d>30||i===0&&d!=null?"✓":""}</td></tr>`).join("")}</table></div>
  <p class="dfoot">Shared with all staff. Review after any accident or change in the work.</p>`);return}
 if(k==="hb"){const sg=G.drv.filter(d=>!d.agency&&!(G.trn.ind&&G.trn.ind[d.id]===false));
  bDocOpen("Driver handbook",`<div class="dh"><b>Driver handbook</b><span>${co} · ${oc}</span></div><p class="dsm">Issued ${bfd(G.trn.hand)} by ${esc(tm)}, transport manager</p>
  <ol class="dlist"><li><b>Walkaround check</b> before every shift. Use the check sheet in the cab.</li><li><b>Defects</b> reported in writing every day, including "nil defects". Never drive a lorry with a safety defect.</li><li><b>Drivers' hours and tachograph</b>: card in for all work, manual entries for other work, breaks and rests as the rules say.</li><li><b>Mobile phones</b>: no hand-held use while driving, even in traffic.</li><li><b>Drink and drugs</b>: never at work or before it. You may be tested.</li><li><b>Accidents</b>: stop, make safe, phone the office, take photos, fill in the accident report.</li><li><b>Loads</b>: secure every load and check it after the first few miles.</li><li><b>Height and weight</b>: know your vehicle's height and never overload.</li><li><b>Working time</b>: no more than 48 hours a week on average.</li><li><b>Discipline and grievances</b>: our procedure follows the Acas Code of Practice.</li></ol>
  <div class="dsigs"><b>I have received, read and understood this handbook.</b>${sg.length?sg.map(d=>`<div class="dsr"><span>${esc(d.full)}</span>${bSig(d.full)}<span>${bfd(Math.max(G.trn.hand,d.start||0))}</span></div>`).join(""):"<p class='dsm'>No drivers have signed yet.</p>"}</div>`);return}
 if(k==="ind"){const d=bDrv(+x);if(!d)return;const day=G.trn.ind[d.id];const its=[`Right to work checked`,`Driving licence checked with DVLA (${esc(d.seen||"")})`,"Driver CPC card and tachograph card seen","Handbook issued and signed","Walkaround check demonstrated","Defect reporting explained","Tachograph use: modes, manual entries, printouts","Drivers' hours and working time","Load security","Yard rules and site safety","Accident and emergency procedure","Drug and alcohol policy","Fuel card and expenses"];
  bDocOpen("Induction record",`<div class="dh"><b>Driver induction record</b><span>${co}</span></div>
  <table class="dmeta"><tr><td>Driver</td><td>${esc(d.full)}</td></tr><tr><td>Start date</td><td>${bfd(d.start||day)}</td></tr><tr><td>Induction date</td><td>${typeof day==="number"?bfd(day):"Not done"}</td></tr><tr><td>Inducted by</td><td>${esc(tm)}</td></tr></table>
  <table class="dtab dchk">${its.map(t=>`<tr><td>${t}</td><td>${typeof day==="number"?"✓":""}</td></tr>`).join("")}</table>
  ${typeof day==="number"?`<div class="dsigs"><div class="dsr"><span>Driver</span>${bSig(d.full)}<span>${bfd(day)}</span></div><div class="dsr"><span>Transport manager</span>${bSig(tm)}<span>${bfd(day)}</span></div></div>`:""}`);return}
 if(k==="tbt"){const r=(G.trn.tbt||[])[+x||0];if(!r)return;const t=BTBT.find(z=>z[0]===r.k)||["",r.k];
  bDocOpen("Toolbox talk",`<div class="dh"><b>Toolbox talk record</b><span>${co}</span></div>
  <table class="dmeta"><tr><td>Subject</td><td>${esc(t[1])}</td></tr><tr><td>Date</td><td>${bfd(r.day)}, 06:00</td></tr><tr><td>Given by</td><td>${esc(tm)}</td></tr><tr><td>Length</td><td>30 minutes</td></tr></table>
  <b class="dsub">Key points</b><ul class="dlist">${(BTBTP[r.k]||[]).map(p=>`<li>${esc(p)}</li>`).join("")}</ul>
  <b class="dsub">Attendance</b><table class="dtab">${(r.att||[]).map(id=>{const d=bDrv(id);return d?`<tr><td>${esc(d.full)}</td><td>${bSig(d.full)}</td></tr>`:""}).join("")}</table>`);return}
 if(k==="rect"){const r=(G.rect||[])[+x||0];if(!r)return;const v=G.veh.find(z=>z.reg===r.reg);
  bDocOpen("Defect report",`<div class="dh"><b>Driver's vehicle defect report</b><span>${co}</span></div>
  <table class="dmeta"><tr><td>Vehicle</td><td>${esc(r.reg)}</td></tr><tr><td>Date</td><td>${bfd(r.d)}</td></tr><tr><td>Odometer</td><td>${v?Math.round(v.km).toLocaleString("en-GB")+" km":"–"}</td></tr></table>
  <b class="dsub">Defect reported</b><p class="dbox">${esc(r.t)}</p><p class="dsm">Reported to: ${esc(tm)}</p>
  <b class="dsub">Rectification</b><table class="dmeta"><tr><td>Action taken</td><td>${r.how==="driver"?"Replaced from the spares in the cab":"Repaired at the garage"}</td></tr><tr><td>Done by</td><td>${esc(r.by)}</td></tr><tr><td>Date</td><td>${bfd(r.d)}</td></tr></table>
  <div class="dsigs"><b>I confirm the defect has been repaired and the vehicle is safe and roadworthy.</b><div class="dsr"><span>${esc(r.how==="driver"?r.by:"Garage")}</span>${bSig(r.how==="driver"?r.by:r.by.split(" (")[0])}<span>${bfd(r.d)}</span></div></div>
  <p class="dfoot">Kept for 15 months.</p>`);return}}
const _bActDoc=bAct;bAct=function(a,v,el){if(a==="doc"){bDoc(v);return}return _bActDoc(a,v,el)};
// "View" buttons on the records
const _bRenDoc=bRender;bRender=function(){_bRenDoc();if(typeof document==="undefined"||!G||G.stage==="setup"||!G.trn)return;try{const el=bEl&&bEl();if(!el)return;
 const vb=(v,t)=>`<button type="button" class="dview" data-a="doc" data-v="${v}">${ic("doc")}${t}</button>`;
 el.querySelectorAll(".gtask").forEach(g=>{if(g.querySelector(".dview"))return;const b=g.querySelector(":scope>div>b");if(!b)return;const t=b.textContent.trim(),box=b.parentElement;
  if(t==="Driver handbook"&&G.trn.hand!=null)box.insertAdjacentHTML("beforeend",vb("hb","View the handbook"));
  else if(t==="Toolbox talks"&&(G.trn.tbt||[]).length)box.insertAdjacentHTML("beforeend",vb("tbt:0","View the last attendance sheet"));
  else{const r=BRA.find(z=>z[1]===t);if(r&&G.ra[r[0]]!=null)box.insertAdjacentHTML("beforeend",vb("ra:"+r[0],"View the risk assessment"))}});
 const hb=[...el.querySelectorAll(".gtask")].find(g=>{const b=g.querySelector(":scope>div>b");return b&&b.textContent.trim()==="Driver handbook"});
 const done=G.drv.filter(d=>!d.agency&&typeof (G.trn.ind||{})[d.id]==="number");
 if(hb&&done.length&&!el.querySelector(".dindr"))hb.insertAdjacentHTML("afterend",`<div class="gtask done dindr"><div><b>Induction records</b><small>${done.length} driver${done.length>1?"s":""} inducted and signed off.</small><div class="dvw">${done.map(d=>vb("ind:"+d.id,esc(d.n))).join("")}</div></div></div>`);
 el.querySelectorAll(".dfrec li").forEach((li,i)=>{if(!li.querySelector(".dview"))li.insertAdjacentHTML("beforeend"," "+vb("rect:"+i,"View"))})}catch(e){console.error(e)}};
try{Object.assign(window.__boss,{bDoc})}catch(e){}
