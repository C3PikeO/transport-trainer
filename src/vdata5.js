// ---------- Unit 5 explainers (Beyond the exam) ----------
// New templates: bay (loading bay sequence), strike (lorry hits a railway bridge), plate (bridge ID plate + what to do),
// curve (alertness over 24 h), cal (run of calendar days with bands), cycle (daily planning loop),
// levels (rising blocks with their own colours), chain (numbered vertical steps).
Object.assign(VT,{
 bay:(v,hd)=>`<div class="vbay">${hd}<svg viewBox="0 0 350 188" class="bysvg" aria-hidden="true">
  <rect x="0" y="174" width="350" height="4" class="rd"/>
  <rect x="0" y="34" width="100" height="140" rx="3" class="bw"/><rect x="0" y="26" width="106" height="10" rx="2" class="br"/>
  <rect x="76" y="88" width="24" height="86" class="bdr"/><rect x="80" y="116" width="20" height="58" class="bdk"/>
  <text x="38" y="54" class="bt">Warehouse</text>
  <g class="cue bwr" data-s="3"><rect x="6" y="64" width="46" height="30" rx="5" class="bwrr"/><text x="29" y="76" class="bt2">Drivers'</text><text x="29" y="87" class="bt2">room</text></g>
  <g class="cue bpers" data-s="3"><circle cx="29" cy="106" r="5" class="pr"/><path d="M29 112v15M22 118h14M29 127l-5 10M29 127l5 10" class="prl"/></g>
  <g class="cue mvl" data-s="0">${vVeh("artic",1.6).replace('<svg class="veh"','<svg class="veh" x="100" y="97"')}</g>
  <g class="cue" data-s="2" data-u="4"><rect x="100" y="161" width="16" height="10" rx="2" class="rs"/><text x="110" y="187" class="bt3">restraint</text></g>
  <g class="cue bfork" data-s="4"><rect x="42" y="150" width="28" height="18" rx="3" class="fk"/><rect x="58" y="138" width="9" height="12" rx="1" class="fkc"/><path d="M73 132v38M73 168h12" class="fkm"/><circle cx="48" cy="170" r="5" class="fkw"/><circle cx="64" cy="170" r="5" class="fkw"/></g>
  <rect x="334" y="96" width="4" height="78" class="pst"/><rect x="326" y="62" width="20" height="38" rx="5" class="tlb"/>
  <circle cx="336" cy="72" r="6" class="tl0"/><circle cx="336" cy="89" r="6" class="tl0"/>
  <circle cx="336" cy="72" r="6" class="cue tlr" data-s="2" data-u="4"/><circle cx="336" cy="89" r="6" class="cue tlg" data-s="5"/>
  <g class="cue" data-s="1" data-u="4"><rect x="112" y="6" width="100" height="20" rx="10" class="kb"/><text x="162" y="20" class="kt">Keys in the office</text></g>
  <g class="cue" data-s="5"><rect x="222" y="6" width="96" height="20" rx="10" class="kb g"/><text x="270" y="20" class="kt">Keys back: go</text></g>
  </svg><ol class="bysteps">${v.steps.map((s,i)=>vc(i+1,"",`<b>${i+1}</b><em>${esc(s)}</em>`,"li")).join("")}</ol></div>`,
 strike:(v,hd)=>`<div class="vstr">${hd}<svg viewBox="0 0 320 172" class="stsvg" aria-hidden="true">
  <rect x="0" y="160" width="320" height="4" class="rd"/>
  <rect x="190" y="94" width="14" height="66" class="pl"/><rect x="304" y="94" width="14" height="66" class="pl"/>
  <g class="cue trn" data-s="0"><rect x="224" y="47" width="86" height="24" rx="5" class="tr"/><rect x="232" y="53" width="10" height="8" class="tw"/><rect x="248" y="53" width="10" height="8" class="tw"/><rect x="264" y="53" width="10" height="8" class="tw"/><rect x="280" y="53" width="10" height="8" class="tw"/></g>
  <g class="cue shk" data-s="1"><rect x="180" y="76" width="140" height="18" class="dk"/><rect x="180" y="73" width="140" height="3" class="rl"/></g>
  <g class="cue mvs" data-s="1">${vVeh("r18",1.6).replace('<svg class="veh"','<svg class="veh" x="72" y="84"')}</g>
  <g class="cue bang" data-s="1"><path d="M182 86l-10-10 4 13-14 2 13 6-8 11 12-5 2 13 5-12 9 8" class="bg"/></g>
  <g class="cue" data-s="2"><path d="M222 77l8 12-5 5M268 78l-6 11" class="ck"/><path d="M214 73l44-6" class="rlx"/></g>
  <g class="cue" data-s="3"><rect x="160" y="8" width="150" height="22" rx="11" class="stp"/><text x="235" y="23" class="stt">Trains stopped</text></g>
  </svg>${v.items.map(t=>vc(t[1],"strw",`${ic(t[2]||"alert")}<b>${esc(t[0])}</b>`)).join("")}${vNotes(v)}</div>`,
 plate:(v,hd)=>`<div class="vplt">${hd}${vc(1,"plt",`<small>Bridge identification plate</small><b>${esc(v.id)}</b><em>${ic("phone")}If this bridge is struck, phone the number shown here</em>`)}
  <ol class="pls">${v.steps.map(s=>vc(s[1],"",`<b>${esc(s[0])}</b>`,"li")).join("")}</ol>${vNotes(v)}</div>`,
 curve:(v,hd)=>{const X=h=>(h/24*300+10).toFixed(1),Y=a=>(150-a*1.2).toFixed(1);
  const pts=v.pts.map(p=>[X(p[0]),Y(p[1])]);let d=`M${pts[0][0]} ${pts[0][1]}`;for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],mx=((+a[0]+ +b[0])/2).toFixed(1);d+=` C${mx} ${a[1]} ${mx} ${b[1]} ${b[0]} ${b[1]}`}
  return `<div class="vcrv">${hd}<svg viewBox="0 0 320 186" class="crsvg" aria-hidden="true">
  ${v.zones.map(z=>`<g class="cue" data-s="${z[3]}"><rect x="${X(z[0])}" y="18" width="${(X(z[1])-X(z[0])).toFixed(1)}" height="132" rx="6" class="zn ${z[4]||""}"/><text x="${((+X(z[0])+ +X(z[1]))/2).toFixed(1)}" y="34" class="znt ${z[4]||""}">${esc(z[2])}</text></g>`).join("")}
  <path d="M10 150H310" class="ax"/>${[0,6,12,18,24].map(h=>`<text x="${X(h)}" y="168" class="tk">${String(h%24).padStart(2,"0")}:00</text>`).join("")}
  <text x="10" y="12" class="yl">Alertness</text>
  <g class="cue cl" data-s="${v.ln}"><path d="${d}" pathLength="1" class="ln"/></g>
  ${(v.marks||[]).map(m=>`<g class="cue" data-s="${m[2]}"><circle cx="${X(m[0])}" cy="${Y(m[1])}" r="5" class="mk"/></g>`).join("")}
  </svg>${vNotes(v)}</div>`},
 cal:(v,hd)=>{const n=v.days.length,band=i=>v.bands.find(b=>i>=b[0]&&i<b[1]);
  return `<div class="vcal">${hd}<div class="cg" style="--n:${n}">${v.days.map((d,i)=>{const b=band(i);return `<div class="cd"><small>${esc(d)}</small><b>${i+1}</b>${b?vc(b[4],"cf "+b[3],"","i",` style="--k:${i-b[0]}"`):""}</div>`}).join("")}</div>
  <div class="cb" style="--n:${n}">${v.bands.map(b=>vc(b[4],"cbd "+b[3],`<b>${esc(b[2])}</b>`,"div",` style="grid-column:${b[0]+1}/${b[1]+1}"`)).join("")}</div>
  ${v.bar?vc(v.bar[1],"cssp",`${ic("pound")}<b>${esc(v.bar[0])}</b>`):""}${vNotes(v)}</div>`},
 cycle:(v,hd)=>{const n=v.nodes.length,pos=i=>{const a=-Math.PI/2+i*2*Math.PI/n;return[(50+34*Math.cos(a)).toFixed(1),(50+34*Math.sin(a)).toFixed(1)]};
  return `<div class="vcyc">${hd}<div class="cw"><svg viewBox="0 0 100 100" class="cysvg" aria-hidden="true"><defs><marker id="cyar" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" class="ah"/></marker></defs>
  ${v.nodes.map((x,i)=>{const a1=-Math.PI/2+i*2*Math.PI/n+.52,a2=-Math.PI/2+(i+1)*2*Math.PI/n-.52,p=a=>[(50+34*Math.cos(a)).toFixed(1),(50+34*Math.sin(a)).toFixed(1)],s=p(a1),e=p(a2);
   return `<g class="cue ca" data-s="${v.nodes[Math.min(i+1,n-1)][2]}"><path d="M${s[0]} ${s[1]}A34 34 0 0 1 ${e[0]} ${e[1]}" pathLength="1" class="arc" marker-end="url(#cyar)"/></g>`}).join("")}</svg>
  ${vc(0,"cc",`<b>${esc(v.mid)}</b>`)}
  ${v.nodes.map((x,i)=>{const p=pos(i);return vc(x[2],"cn",`<b>${esc(x[0])}</b>${x[1]?`<small>${esc(x[1])}</small>`:""}`,"div",` style="left:${p[0]}%;top:${p[1]}%"`)}).join("")}</div>${vNotes(v)}</div>`},
 levels:(v,hd)=>{const n=v.lv.length;return `<div class="vlvl">${hd}<div class="lr" style="--n:${n}">${v.lv.map((l,j)=>vc(l[2],"lc",`<i class="md" style="--c:${l[3]}">${esc(l[4]||l[0][0])}</i><div class="lb" style="height:${40+j*(70/(n-1||1))}px;--c:${l[3]}"></div><b>${esc(l[0])}</b><small>${esc(l[1])}</small>`)).join("")}</div>${v.axis?vc(v.axis[1],"lax",`<b>${esc(v.axis[0])}</b>`):""}${vNotes(v)}</div>`},
 chain:(v,hd)=>`<div class="vchn">${hd}<ol>${v.items.map((s,i)=>vc(s[2],"",`<i>${i+1}</i><div><b>${esc(s[0])}</b>${s[1]?`<small>${esc(s[1])}</small>`:""}</div>`,"li")).join("")}</ol>${vNotes(v)}</div>`
});
Object.assign(VID,{
depot:{s:[
 {t:"title",h:"Depot and loading safety",sub:"Where people, lorries and lift trucks meet",
  chips:[["truck","The loading bay",1],["alert","Drive-aways and creep",2],["box","Lift trucks",3],["wrench","Tail lifts and LOLER",4]],
  b:["Most serious depot accidents happen at the loading bay.","Where people, lorries and lift trucks share the same space.","Lorries that leave the bay too early.","Lift trucks, and the people who drive them.","And the lifting equipment on your own lorries."]},
 {t:"list",h:"Keep people and vehicles apart",items:[["Keep loading areas clear of anyone not involved",1,"alert"],["Drivers wait somewhere safe, away from the vehicle",2,"users"],["Separate walkways with barriers work best",3,"shield"]],
  notes:[["You write the yard rules, and brief every visiting driver",4,"info"]],
  b:["The loading bay is one of the most dangerous places in transport.","Keep loading areas clear of anyone who isn't involved in the loading.","Lorry drivers should wait somewhere safe, like a drivers' waiting room, not wander round the back of the trailer.","Completely separate routes for people, such as walkways with barriers, are the most effective protection.","As transport manager, you'll write the yard rules, and brief visiting drivers when they arrive."]},
 {t:"bay",h:"A safe loading sequence",steps:["Brakes on, keys handed over","Restraint on, light red","Driver goes to the waiting room","Load, then check the load","Restraint off, light green, keys back"],
  b:["Here's a safe loading sequence.","The driver parks on the bay, applies the brakes, and hands over the keys.","A restraint locks the trailer to the bay, and the light turns red.","The driver goes to a safe waiting area.","Then the load goes on, and it's checked.","Only then: restraint off, light green, and the keys go back. Now the driver can leave."]},
 {t:"vs",h:"Two ways a lorry moves too early",a:["Drive-away","The driver pulls off too early","Maybe with a lift truck still on the trailer",1],c:["Vehicle creep","The trailer edges away from the bay","Pushed by lift trucks driving on and off",2],
  notes:[["Either one can open a gap someone falls through",3]],
  b:["Two things go wrong at the bay.","A drive-away: the driver pulls off too early, sometimes with a lift truck still on the trailer.","Vehicle creep: the trailer slowly edges away from the bay as lift trucks drive on and off.","Either one can open a gap that someone falls through."]},
 {t:"levels",h:"Controls, weakest to strongest",lv:[["Sign","relies on being read",1,"#9aa3ad","1"],["Briefing","relies on memory",1,"#8f99a6","2"],["Keys held","until it's safe",2,"var(--amber)","3"],["Restraint","linked to the dock door",3,"var(--green)","4"]],
  b:["Not every control is equally good.","A sign or a briefing is the weakest, because it relies on people remembering.","Holding the keys or paperwork until it's safe to leave is better.","An engineered control, like a restraint linked to the dock door, is the most reliable."]},
 {t:"quiz",h:"Quick check",q:"Which control is most reliable against drive-aways?",o:[["A sign asking drivers to wait",0],["A briefing for visiting drivers",0],["A restraint linked to the dock door",1]],
  b:["Quick check.","Which control is most reliable against drive-aways?"],
  f:["A restraint linked to the dock door.","Engineered controls beat controls that rely on people remembering."]},
 {t:"chain",h:"Lift truck training",items:[["Basic training","How to operate the truck safely",1],["Specific job training","The tasks and the site they'll work on",2],["Familiarisation","On the job, under close supervision",3]],
  notes:[["Then the employer authorises them in writing",4,"ok"]],
  b:["Lift truck training has three stages.","Basic training: how to operate the truck safely.","Specific job training: the tasks, and the site they'll work on.","Then familiarisation on the job, under close supervision.","After that, the employer gives written authorisation for the types of truck covered."]},
 {t:"vs",h:"There's no forklift licence",a:["Training certificate","Shows training was done","Useful, but not permission",1],c:["Employer's authorisation","In writing, for each truck type","This is what lets them operate",2],
  notes:[["A different type of truck? Conversion training first",3,"info"]],
  b:["There's no such thing as a forklift licence.","A training provider's certificate only shows that training was done.","It's the employer who decides who can operate, and authorises them in writing for each type of truck.","Someone trained on one type needs conversion training before using a different type."]},
 {t:"hbars",h:"LOLER: thorough examinations",max:12,rows:[["Lifts people",[[6,"var(--red)","6 months"]],"e.g. a tail lift the operator rides on",1],["Lifting accessories",[[6,"var(--red)","6 months"]],"chains, slings, shackles",2],["Other lifting equipment",[[12,"var(--blue)","12 months"]],"e.g. a goods-only lift, a forklift",3]],
  notes:[["Intervals without a written examination scheme",4,"info"]],
  b:["Tail lifts are lifting equipment under LOLER, so a competent person must examine them regularly.","Equipment that lifts people: at least every 6 months.","Lifting accessories, like chains and slings: also every 6 months.","Other lifting equipment, such as a forklift: every 12 months.","Those are the intervals without a written examination scheme, which can set others."]},
 {t:"quiz",h:"Quick check",q:"The operator rides the tail lift with the load. How often must it be examined?",o:[["At least every 6 months",1],["At least every 12 months",0],["Only at the annual test",0]],
  b:["Quick check.","The operator rides the tail lift with the load. How often must it be examined?"],
  f:["At least every 6 months.","It lifts people, so it's on the 6-monthly interval."]},
 {t:"end",h:"In brief",items:[["Keep people, and drivers, away from the bay",1],["Engineered controls beat signs and briefings",2],["No forklift licence: the employer authorises",3],["A tail lift that carries people: every 6 months",4]],btn:5,
  b:["Quick recap.","Keep people, and drivers, away from the bay while loading.","Engineered controls like restraints beat signs and briefings.","There's no forklift licence: the employer trains, then authorises in writing.","A tail lift that carries the operator is examined every 6 months.","Now try the lesson."]}
]},
fors:{s:[
 {t:"title",h:"FORS and CLOCS",sub:"The accreditations that win, or lose, contracts",
  chips:[["shield","FORS",1],["cone","CLOCS",2],["doc","Winning work",3]],
  b:["Many customers won't give you work without the right accreditation.","FORS, the Fleet Operator Recognition Scheme.","CLOCS, for construction work.","And why it decides which work you can bid for."]},
 {t:"list",h:"FORS in a nutshell",items:[["Voluntary in law, but many contracts demand it",1,"shield"],["Covers safety, efficiency and the environment",2,"check"],["Audited, then re-audited every year",3,"cal"]],
  b:["FORS is an accreditation scheme for fleet operators.","It's voluntary in law, but many contracts demand it.","It covers safety, efficiency and the environment.","You're audited against the FORS Standard, and re-audited every year to keep your accreditation."]},
 {t:"levels",h:"Three levels",lv:[["Bronze","essential legal, safety and environmental standards",1,"#b0703c","B"],["Silver","performance monitoring, safety kit, driver training",2,"#8f99a6","S"],["Gold","continuous improvement, leading the industry",3,"#c99a0b","G"]],
  notes:[["No skipping: Bronze, then Silver, then Gold",4,"info"]],
  b:["FORS has three levels, and each builds on the last.","Bronze shows you meet the essential legal, safety and environmental standards.","Silver adds performance monitoring, and more safety, like vehicle safety equipment and driver training.","Gold shows you're continuously improving, and leading the industry.","You must hold Bronze to go for Silver, and both to apply for Gold."]},
 {t:"quiz",h:"Quick check",q:"What must you hold before applying for FORS Gold?",o:[["Silver only",0],["Bronze and Silver",1],["Nothing: you can apply straight away",0]],
  b:["Quick check.","What must you hold before applying for FORS Gold?"],
  f:["Bronze and Silver.","Each level builds on the one before."]},
 {t:"list",h:"CLOCS",items:[["A national standard for vehicles and drivers serving construction sites",1,"cone"],["Protects vulnerable road users: cyclists and pedestrians",2,"users"],["Clients write it into tenders and contracts",3,"doc"]],
  b:["CLOCS stands for Construction Logistics and Community Safety.","It's a national standard for vehicles and drivers serving construction sites.","Its focus is protecting vulnerable road users, like cyclists and pedestrians.","Clients write it into tenders and contracts, and principal contractors must use fleet operators that comply."]},
 {t:"vs",h:"What CLOCS asks of a fleet",a:["The benchmark","The standard described as FORS Silver","Safety kit on lorries, trained drivers",1],c:["The proof","FORS Silver, or another accreditation","Showing the same standard",2],
  notes:[["FORS Silver itself isn't compulsory under CLOCS",3,"info"]],
  b:["So what does CLOCS need from a haulier?","Fleet operations that meet the standard described as FORS Silver.","FORS Silver is the usual proof, but other fleet accreditations can show the same standard.","So FORS Silver itself isn't compulsory."]},
 {t:"quiz",h:"Quick check",q:"Which benchmark does the CLOCS Standard use for fleet operations?",o:[["FORS Bronze, the entry level",0],["FORS Gold, the highest level",0],["The standard described as FORS Silver",1]],
  b:["Quick check.","Which benchmark does the CLOCS Standard use for fleet operations?"],
  f:["The standard described as FORS Silver.","Other accreditations can show the same standard."]},
 {t:"flow",h:"Why it matters",q:"A council tender asks for FORS Silver. You only hold Bronze.",br:[["Bid anyway","Likely rejected before price",1,"r"],["Plan ahead","Collect the evidence for Silver",2,"ok"]],
  notes:[["Much of it is good TM work anyway: licence checks, walkarounds, training records",3,"info"]],
  b:["Say a council tender asks for FORS Silver, and you only hold Bronze.","Bid anyway, and you'll probably be rejected before your price is even looked at.","Plan ahead instead. Collecting the evidence for Silver takes time.","And much of it is what a good transport manager does anyway: licence checks, walkaround checks and training records."]},
 {t:"end",h:"In brief",items:[["FORS: Bronze, Silver, Gold, in that order",1],["Renewed by an audit every year",2],["CLOCS: construction, benchmarked on FORS Silver",3],["Voluntary in law, often required in contracts",4]],btn:5,
  b:["Quick recap.","FORS has three levels, taken in order: Bronze, Silver, Gold.","Accreditation is renewed by an audit every year.","CLOCS covers construction work, and uses the FORS Silver standard as its benchmark.","Both are voluntary in law, but often required in contracts.","Now try the lesson."]}
]},
bridge:{s:[
 {t:"title",h:"Bridge strikes",sub:"Avoidable, expensive, and a risk to your licence",
  chips:[["alert","How big the problem is",1],["map","Preventing strikes",2],["phone","If a bridge is hit",3]],
  b:["Bridge strikes happen every day in Great Britain.","How big the problem is.","How an operator prevents them.","And what to do if one happens."]},
 {t:"stats",h:"Railway bridges alone",tiles:[["1,706","strikes in 2025/26",1,"red","alert"],["5 hours","roughly how often one is hit",2,"amber","clock"],["£13.25m","delays, cancellations and repairs",3,"blue","pound"]],
  b:["The numbers are big.","Network Rail recorded 1,706 strikes on its bridges in the year to March 2026.","That's roughly one every five hours.","Costing the rail industry around 13 and a quarter million pounds in delays, cancellations and repairs."]},
 {t:"strike",h:"Why a strike is serious",items:[["The bridge can be damaged",2,"alert"],["The track knocked out of line: a train could derail",2,"alert"],["Trains stop while it's inspected: long delays",3,"clock"]],
  b:["Why is a strike so serious?","A lorry hits the bridge.","The bridge can be damaged, or the track knocked out of line, and a train could derail.","So trains are stopped while it's inspected, causing long delays."]},
 {t:"vs",h:"A real case: St Helens",a:["The driver","Found mainly at fault","Licence revoked, 6 months' disqualification",1],c:["The operator","Could have done more","Licence permanently curtailed",2],
  notes:[["Regulatory action is a real possibility: Senior Traffic Commissioner",3]],
  b:["A real case: a lorry hit a railway bridge in St Helens.","The traffic commissioner found the driver mainly at fault. His lorry licence was revoked, and he was disqualified for 6 months.","But the operator could have done more to prevent it, and its licence was permanently curtailed.","The Senior Traffic Commissioner warns that action against operators is a real possibility."]},
 {t:"bridge",h:"Know the height",lorry:"4.2 m",clear:"13 ft 3 in",sign:"13'3\"",
  b:["Every driver must know the vehicle's travelling height. Over 3 metres, it must be shown in the cab.","Low bridges are normally signed when the headroom is under 16 feet 6 inches.","A red circle is an order: vehicles taller than the height shown must not pass.","A red triangle warns of the headroom ahead."]},
 {t:"list",h:"Prevention: the operator's job",items:[["Height notice right for today's trailer or body",1,"truck"],["Routes planned around low bridges",2,"map"],["A truck sat nav set to the height. Car sat navs don't know it",3,"phone"],["Drivers trained, records kept",4,"doc"]],
  b:["Preventing strikes is the operator's job.","Make sure the height notice in the cab is right for the trailer or body being used.","Plan routes that avoid low bridges, using lorry route information.","Use a truck sat nav set to the vehicle's height. A car sat nav doesn't know it, and will send a lorry under any bridge.","And train drivers on bridge strikes, and keep the training records."]},
 {t:"quiz",h:"Quick check",q:"What's the best single control against bridge strikes?",o:[["Knowing the height, with routes planned round low bridges",1],["Driving slowly under bridges, so there's time to stop",0],["Using a car sat nav to find the most direct route",0]],
  b:["Quick check.","What's the best single control against bridge strikes?"],
  f:["Knowing the height, with routes planned around low bridges.","Height awareness plus route planning prevents most strikes."]},
 {t:"plate",h:"If a railway bridge is hit",id:"BRIDGE ABC/123",steps:[["Phone the number on the plate, straight away",1],["Tell your employer",2],["Keep the public away. Don't move the vehicle unless told to",3]],
  notes:[["No plate, or not a railway bridge? Call the police on 999",4,"info"]],
  b:["If a railway bridge is hit, the first call matters most.","Phone the number on the bridge's identification plate, straight away. It reaches the railway control centre, who can stop the trains.","Then tell your employer.","Keep the public away, and don't move the vehicle unless you're told to.","No plate, or not a railway bridge? Call the police on 999."]},
 {t:"quiz",h:"Quick check",q:"A lorry hits a railway bridge. Who does the driver phone first?",o:[["Their employer, to report it",0],["The number on the bridge plate",1],["The insurance company's helpline",0]],
  b:["Quick check.","A lorry hits a railway bridge. Who does the driver phone first?"],
  f:["The number on the bridge plate.","It reaches the people who can stop the trains."]},
 {t:"list",h:"After the strike",items:[["Report it to the traffic commissioner",1,"doc"],["Was the height notice correct?",2,"truck"],["Was the route planned? Was the driver trained?",3,"map"]],
  b:["Afterwards, the operator has work to do.","Report the strike to the traffic commissioner.","Then find out how it happened. Was the height notice correct?","Was the route planned, and was the driver trained?"]},
 {t:"end",h:"In brief",items:[["Know the height, and plan the route",1],["Car sat navs don't know lorry heights",2],["Railway bridge hit: phone the plate number first",3],["The operator's licence is at risk too",4]],btn:5,
  b:["Quick recap.","Know the vehicle's height, and plan the route around low bridges.","Car sat navs don't know lorry heights.","If a railway bridge is hit, phone the number on the plate first, and don't move the vehicle.","And the operator's licence is at risk too, not just the driver's.","Now try the lesson."]}
]},
fat:{s:[
 {t:"title",h:"Driver fatigue",sub:"Legal isn't always safe",
  chips:[["shield","The employer's duty",1],["moon","The body clock",2],["cal","Planning shifts",3]],
  b:["Driving while tired kills.","The law puts the duty to manage fatigue on the employer.","The body clock makes some hours far riskier than others.","And good planning keeps drivers well inside the limits."]},
 {t:"vs",h:"Legal isn't the same as safe",a:["Legal","Within drivers' hours and working time","A ceiling, not a target",1],c:["Safe","Fit to drive, right now","A bad night or a long commute can tip it",2],
  notes:[["The hours rules alone don't manage fatigue",3]],
  b:["Here's the key idea.","A driver can be within the drivers' hours and working time rules.","And still be dangerously tired, after a bad night's sleep or a long commute to the depot.","So complying with the hours rules alone isn't enough to manage fatigue."]},
 {t:"list",h:"Whose duty is it?",items:[["The duty to manage fatigue sits with the employer",1,"shield"],["Even when a driver volunteers for overtime",2,"user"],["Risk assess changes, like new night shifts",3,"doc"]],
  b:["So who's responsible?","The legal duty to manage fatigue sits with the employer.","That's true even when a driver volunteers for overtime.","And any change to working hours, like new night shifts or longer shifts, should be risk assessed."]},
 {t:"quiz",h:"Quick check",q:"A driver volunteers for extra night shifts. Who must manage the fatigue risk?",o:[["The driver, as they volunteered",0],["The employer",1],["No one, as it's voluntary",0]],
  b:["Quick check.","A driver volunteers for extra night shifts. Who must manage the fatigue risk?"],
  f:["The employer.","A worker's willingness doesn't move the duty."]},
 {t:"curve",h:"The body clock",ln:1,pts:[[0,34],[2,20],[4.5,12],[7,40],[10,74],[12,72],[14.5,56],[17,70],[19.5,74],[22,58],[24,34]],
  zones:[[0,6,"Lowest",2,"r"],[13,16,"Dip",3,"a"]],marks:[[4.5,12,2],[14.5,56,3]],
  notes:[["Avoid long journeys between midnight and 6am",2,"info"]],
  b:["Alertness rises and falls over 24 hours, driven by the body clock.","It's highest in the late morning and early evening.","It's naturally lowest between midnight and 6 in the morning, so avoid long journeys then.","And there's a smaller dip in the early afternoon."]},
 {t:"hbars",h:"Breaks: the law and the advice",max:5.25,rows:[["Drivers' hours",[[4.5,"drive","4 h 30 driving"],[0.75,"brk",""]],"45 min break: the legal maximum",1],["Highway Code",[[2,"drive","2 h"],[0.25,"brk",""],[2,"drive","2 h"],[0.25,"brk",""],[0.75,"drive",""]],"15 min break every 2 h",2]],
  notes:[["Highway Code advice is good practice, not the legal limit",3,"info"]],
  b:["Compare the law with the advice.","Drivers' hours rules allow 4 and a half hours of driving before a 45 minute break.","The Highway Code advises a break of at least 15 minutes every 2 hours.","That's good practice, not the legal limit, but it's safer."]},
 {t:"list",h:"Feeling sleepy at the wheel",items:[["Stop somewhere safe: not the hard shoulder or an emergency area",1,"alert"],["Caffeine and a short nap help, but only for a short time",2,"clock"],["Real recovery needs proper rest",3,"bed"]],
  b:["What should a driver do if they feel sleepy?","Stop in a safe place: not on a motorway hard shoulder, or in an emergency area.","Caffeine and a short nap help, but only for a short time.","Real recovery needs proper rest."]},
 {t:"quiz",h:"Quick check",q:"A driver feels sleepy on the motorway. Where should they stop?",o:[["On the hard shoulder, with hazards on",0],["In an emergency area, for a quick nap",0],["Somewhere safe, like services",1]],
  b:["Quick check.","A driver feels sleepy on the motorway. Where should they stop?"],
  f:["Somewhere safe, like services.","The hard shoulder and emergency areas are for emergencies, not rest."]},
 {t:"list",h:"Planning to reduce fatigue",items:[["Leave slack: don't plan every shift to the limit",1,"cal"],["Watch early starts after late finishes",2,"moon"],["And long runs of nights, or long commutes",2,"truck"],["Let drivers report tiredness without fear",3,"users"]],
  notes:[["Put a written fatigue policy into induction and training",4,"info"]],
  b:["As transport manager, plan to reduce fatigue.","Don't plan every shift up to the legal limits. Leave slack for traffic and delays.","Watch for risky patterns: early starts after late finishes, long runs of night shifts, and long commutes.","Encourage drivers to report tiredness without fear, and support them when they do.","And have a written fatigue policy, built into induction and training."]},
 {t:"end",h:"In brief",items:[["The employer has the duty, even for volunteers",1],["Legal on hours doesn't mean fit to drive",2],["Avoid long drives between midnight and 6am",3],["Plan with slack, not to the limit",4]],btn:5,
  b:["Quick recap.","The employer has the duty to manage fatigue, even when drivers volunteer.","Being legal on hours doesn't mean being fit to drive.","Avoid long journeys between midnight and 6 in the morning.","And plan shifts with slack, not right up to the limit.","Now try the lesson."]}
]},
emp:{s:[
 {t:"title",h:"Employing people",sub:"Contracts, discipline and sickness in a civilian firm",
  chips:[["doc","Contracts",1],["users","Discipline",2],["heart","Sickness",3]],
  b:["In the Army, discipline runs through the chain of command.","In a civilian firm, it starts with the contract.","Discipline follows the Acas Code.","And sickness has its own rules."]},
 {t:"tline",h:"The written statement",marks:[["Day one","pay, hours, holiday, job, place",0,1,"ta","up"],["Within 2 months","wider details, like pensions",70,2,"tb","dn"]],
  notes:[["Day one also: sick pay, discipline and grievance procedures",3,"info"]],
  b:["Every employee and worker gets a written statement of their terms.","The main statement is due on the first day: pay, hours, holiday, job title, and where they work.","Some wider details, like pension arrangements, can follow within 2 months.","Day one information also covers sick pay, and the disciplinary and grievance procedures."]},
 {t:"list",h:"Before a driver starts",items:[["Driving licence, with the right categories",1,"idc"],["Driver CPC",2,"star"],["Right to work in the UK",3,"shield"]],
  notes:[["Right-to-work checks protect you from fines",4,"info"]],
  b:["Before a driver starts, check three things.","Their driving licence, with the right categories.","Their Driver CPC.","And their right to work in the UK.","Right-to-work checks protect you from fines for employing someone who isn't allowed to work here."]},
 {t:"quiz",h:"Quick check",q:"When is the main written statement due?",o:[["On the first day",1],["Within 2 months",0],["After probation",0]],
  b:["Quick check.","When is the main written statement due?"],
  f:["On the first day.","The wider details can follow within 2 months."]},
 {t:"chain",h:"The Acas Code: discipline",items:[["Investigate","Establish the facts first",1],["Inform","Tell them in writing, invite them to a meeting",2],["Meeting","They can bring a colleague or union rep",3],["Decide","What action to take",4],["Appeal","Give them the chance",5]],
  b:["The Acas Code sets out a fair way to handle discipline.","First, investigate and establish the facts, without unreasonable delay.","Then tell the employee about the problem in writing, and invite them to a meeting.","At the meeting, they can be accompanied by a colleague or a trade union rep.","Then decide what action to take.","And give them the chance to appeal."]},
 {t:"stats",h:"Why follow the Code",tiles:[["Tribunals","must take the Code into account",1,"blue","shield"],["Up to 25%","more compensation if you unreasonably ignore it",2,"red","alert"]],
  b:["Why does the Code matter?","Employment tribunals must take it into account.","And they can increase compensation by up to 25 percent if an employer unreasonably fails to follow it."]},
 {t:"quiz",h:"Quick check",q:"A driver is caught on camera using a phone. What comes first?",o:[["A written warning",0],["A disciplinary meeting",0],["Investigating the facts",1]],
  b:["Quick check.","A driver is caught on camera using a phone. What comes first?"],
  f:["Investigating the facts.","Never decide anything before you've investigated."]},
 {t:"cal",h:"Off sick for 10 days",days:["Mon","Tue","Wed","Thu","Fri","Sat","Sun","Mon","Tue","Wed"],bands:[[0,7,"Self-certify","g",1],[7,10,"Fit note","b",2]],bar:["Statutory Sick Pay from day one, if eligible",3],
  notes:[["Calendar days count, weekends included",4,"info"]],
  b:["A driver phones in sick on Monday, and is off until the following Wednesday: 10 calendar days.","For the first 7 days, they can self-certify.","After that, they need a fit note from a doctor.","Since April 2026, Statutory Sick Pay is due from the first day, if they're eligible.","And remember: those are calendar days, weekends included."]},
 {t:"list",h:"Fit to work, or fit to drive?",items:[["Some conditions must be reported to DVLA",1,"idc"],["Drivers must tell you if they can't drive safely",2,"alert"],["Ask if they're safe to drive, not just well enough to work",3,"user"]],
  b:["For drivers, sickness raises one more question.","Some medical conditions must be reported to DVLA.","The driver must tell you if they can't drive safely.","So don't just ask if they're well enough to work. Ask if they're safe to drive."]},
 {t:"end",h:"In brief",items:[["Written statement: day one",1],["Acas: investigate, inform, meet, decide, appeal",2],["Accompanied by a colleague or union rep",3],["Self-certify for 7 days, then a fit note",4]],btn:5,
  b:["Quick recap.","The written statement is due on day one.","Discipline follows the Acas steps: investigate, inform, meet, decide, and appeal.","At the meeting, they can bring a colleague or a trade union rep.","Staff self-certify sickness for 7 calendar days, then need a fit note.","Now try the lesson."]}
]},
cust:{s:[
 {t:"title",h:"Customers and pricing",sub:"Price from cost, agree terms, keep them informed",
  chips:[["pound","Pricing a job",1],["doc","Terms and liability",2],["chart","Service levels",3],["x","Saying no",4]],
  b:["Customers pay the wages.","Pricing a job from your costs.","Agreeing terms, so you know your liability.","Measuring the service you give.","And knowing when to say no."]},
 {t:"list",h:"Before you quote, get the facts",items:[["Weight and dimensions",1,"box"],["Any dangerous goods?",1,"alert"],["Collection and delivery times",2,"clock"],["Site access",2,"map"],["Any chance of a return load",3,"truck"]],
  b:["Before you quote, get the facts.","What's the weight and size, and is any of it dangerous goods?","When are collection and delivery, and what's the site access like?","And is there a chance of a return load?"]},
 {t:"calc",h:"Price from your costs",rows:[[["£200",1,"a sm","1 day standing cost"],["+",2,"op"],["300 × 60p",2,"b sm","miles of running cost"]],[["=",3,"op"],["£380",3,"res","full cost"]]],
  b:["Now price it from your costs.","One day of vehicle time, at £200 a day standing cost.","Plus 300 miles at 60p a mile running cost: £180.","That's a full cost of £380."]},
 {t:"calc",h:"Then add your markup",rows:[[["£380",1,"a sm","full cost"],["× 1.15",1,"op"]],[["=",2,"op"],["£437",2,"res","your price"]]],
  notes:[["Add extras too: tolls, ferries, waiting time",3,"info"]],
  b:["Then add your markup for profit.","With a 15 percent markup, that's £380 times 1.15.","Which gives a price of £437.","And don't forget extras like tolls, ferries and waiting time. Miss one, and a profitable job becomes a loss."]},
 {t:"quiz",h:"Quick check",q:"A job costs £500. What's the price with a 20% markup?",o:[["£520",0],["£600",1],["£580",0]],
  b:["Quick check.","A job costs £500. What's the price with a 20 percent markup?"],
  f:["£600.","£500 times 1.2."]},
 {t:"vs",h:"Who sets your liability?",a:["International","The CMR convention","Sets liability automatically",1],c:["UK domestic","Your contract terms","e.g. RHA Conditions: £1,300 a tonne",2],
  notes:[["Terms that weren't in the contract won't protect you",3]],
  b:["If goods are lost or damaged, how much do you pay?","On international road journeys, the CMR convention sets the carrier's liability automatically.","On UK domestic work, your contract terms decide. The RHA Conditions of Carriage, for example, limit it to £1,300 a tonne unless agreed otherwise.","But terms that weren't part of the contract won't protect you."]},
 {t:"quiz",h:"Quick check",q:"On UK domestic work, what decides your liability for damaged goods?",o:[["Your contract terms",1],["The CMR convention",0],["Whatever the customer says",0]],
  b:["Quick check.","On UK domestic work, what decides your liability for damaged goods?"],
  f:["Your contract terms.","CMR is for international journeys."]},
 {t:"quad",h:"Measure your service",q:[["On-time delivery %","shows reliability",1,"b"],["Proof of delivery, same day","shows admin quality",1,"g"],["Damage and loss claims","show load care",2,"n"],["Complaints","show overall service",2,"r"]],
  notes:[["Report it regularly: customers renew with hauliers they trust",3,"info"]],
  b:["Agree what good service looks like, then measure it.","On-time delivery shows reliability, and proof of delivery returned the same day shows good admin.","Damage claims show load care, and complaints show overall service.","Report the figures regularly. Customers renew with hauliers they trust."]},
 {t:"vs",h:"When a delivery will be late",a:["Tell them early","A realistic new time, now","They can plan around it",1],c:["Tell them late","When it's already late","Trust is lost",2],
  b:["Delays happen. What matters is how you handle them.","Tell the customer early, with a realistic new time, and they can plan around it.","Leave it until the delivery is already late, and you lose their trust."]},
 {t:"flow",h:"Saying no",q:"A customer wants a 6am delivery that means the driver missing their daily rest.",br:[["Make it work","Breaks the law: your licence at risk",1,"r"],["Offer a legal option","A later slot, or another driver",2,"ok"]],
  notes:[["\"The customer insisted\" is no defence at a public inquiry",3]],
  b:["A customer wants a 6 in the morning delivery that would mean the driver missing their daily rest.","Making it work somehow breaks the law, and puts your licence at risk.","Offer a legal alternative instead: a later slot, or a different driver.","At a public inquiry, the customer insisted is no defence."]},
 {t:"end",h:"In brief",items:[["Price from cost, then add your markup",1],["CMR for international; contract terms for UK work",2],["Tell customers about delays early",3],["Never accept work that breaks the rules",4]],btn:5,
  b:["Quick recap.","Price from your costs, then add your markup.","CMR covers international journeys; contract terms decide on UK work.","Tell customers about delays early, with a realistic new time.","And never accept work that can only be done by breaking the rules.","Now try the lesson."]}
]},
dplan:{s:[
 {t:"title",h:"Daily planning",sub:"Loads, lorries and drivers: legal, and on time",
  chips:[["doc","What you've got",1],["map","Legal loads and routes",2],["alert","When the day goes wrong",3]],
  b:["This is the day-to-day job of a transport planner.","Start with what you've actually got.","Build legal loads and routes.","And fix it when the day goes wrong."]},
 {t:"cycle",h:"A daily cycle",mid:"Every day",nodes:[["Orders, vehicles, drivers","what you've got",1],["Plan","loads and routes",2],["Check the rules","weights, hours",3],["Monitor","and re-plan",4]],
  b:["Planning is a daily cycle.","Start with the orders, the vehicles and the drivers you actually have.","Build the plan.","Check it against the rules.","Then monitor the day, and feed what you learn into tomorrow."]},
 {t:"list",h:"Your three inputs",items:[["Orders: what, where, when, how heavy, special needs",1,"doc"],["Vehicles: off the road? due an inspection? what can each carry?",2,"truck"],["Drivers: hours left, rest due, licence, ADR",3,"users"]],
  notes:[["A brilliant plan for a lorry that's in for repair is no plan",4]],
  b:["Know your three inputs.","Orders: what, where, when, how heavy, and any special needs, like a tail lift or a booking time.","Vehicles: which are off the road or due for inspection, and what each one can carry.","Drivers: hours left this week and fortnight, rest due, licence categories, and qualifications like ADR.","A brilliant plan for a lorry that's in for repair is no plan at all."]},
 {t:"list",h:"Legal loads and routes",items:[["Gross weight, and every axle weight",1,"box"],["Plan how the load is secured",1,"shield"],["Route: height, weight and width limits",2,"map"],["Hours: with a buffer for traffic",3,"clock"]],
  b:["Every load and route must be legal.","Check gross weight and every axle weight, and plan how the load will be secured.","Make sure the route suits the vehicle: height, weight and width limits, and low bridges.","And plan within drivers' hours, with a buffer for traffic."]},
 {t:"day",h:"Rest within 24 hours",from:4,to:32,nolegend:1,ticks:[[6,"06:00"],[12,"12:00"],[19,"19:00"],[30,"06:00"]],segs:[[6,19,"work","Duty",1],[19,30,"rest","11 h rest",3]],
  braces:[[6,30,"Rest done within 24 h of the start",2]],marks:[[19,"Rest starts by 19:00",3]],
  b:["Here's a timing rule that catches planners out.","A driver starts at 6 in the morning, after a full rest.","Their next daily rest must be finished within 24 hours: by 6 the next morning.","For a regular 11 hour rest, that means stopping by 7 in the evening. So plan the last drop well before that."]},
 {t:"quiz",h:"Quick check",q:"A driver starts at 05:00. When must an 11-hour daily rest start, at the latest?",o:[["16:00",0],["18:00",1],["20:00",0]],
  b:["Quick check.","A driver starts at 5 in the morning. When must an 11 hour daily rest start, at the latest?"],
  f:["18:00.","5 in the morning, plus 24 hours, minus 11 hours of rest."]},
 {t:"list",h:"When the day goes wrong",items:[["Re-plan early: swap loads or vehicles",1,"split"],["Move a delivery, with the customer's agreement",2,"cal"],["Tell the customer straight away",3,"phone"]],
  b:["When the day goes wrong, act early.","Swap loads between drivers, or use another vehicle.","Move a delivery, with the customer's agreement.","And tell the customer straight away, with a realistic new time."]},
 {t:"hbars",h:"The reach-home extension",max:2.5,rows:[["Up to 1 hour",[[1,"var(--amber)","+1 h"]],"to get home or to base for a weekly rest",1],["Up to 2 hours",[[0.5,"brk","30 min"],[2,"var(--amber)","+2 h"]],"for a regular weekly rest, after a 30-minute break",2]],
  notes:[["Unexpected events only: record why, and pay the time back",3]],
  b:["There's one emergency tool: the reach-home extension.","If something unexpected happens, a driver can go up to 1 hour over their daily and weekly driving limits, to get home or to base for a weekly rest.","Or up to 2 hours, to get home for a regular weekly rest, after a 30 minute break.","It's only for the genuinely unexpected. It must be recorded with a reason, and the extra time paid back."]},
 {t:"quiz",h:"Quick check",q:"Can you plan a route that needs the reach-home extension every week?",o:[["Yes, as long as it's recorded each time",0],["Yes, for up to 1 hour each week",0],["No: it's for the unexpected only",1]],
  b:["Quick check.","Can you plan a route that needs the reach-home extension every week?"],
  f:["No: it's for the unexpected only.","It isn't a planning tool."]},
 {t:"end",h:"In brief",items:[["Start from the vehicles and drivers you really have",1],["Gross legal doesn't mean every axle is legal",2],["Daily rest finished within 24 hours",3],["Reach-home extension: unexpected events only",4]],btn:5,
  b:["Quick recap.","Start from the vehicles and drivers you really have, including hours left.","A load that's legal on gross weight can still overload an axle.","The daily rest must be finished within 24 hours of the end of the last one.","And the reach-home extension is for the unexpected, not for planning.","Now try the lesson."]}
]},
soft:{s:[
 {t:"title",h:"Transport software",sub:"What the systems do, and what you do with them",
  chips:[["search","Types of system",1],["doc","Acting on reports",2],["book","Learning a system",3]],
  b:["Almost every operator runs compliance and planning through software.","What each type of system does.","What you're expected to do with the reports.","And how to learn a new system quickly."]},
 {t:"quad",h:"The main types",q:[["Tachograph analysis","hours left, infringements",1,"b"],["Telematics","location, driving style, fuel",2,"g"],["Compliance apps","walkarounds, defects, inspections",3,"n"],["Route planning","routes and loads within limits",4,"b"]],
  notes:[["Many products combine several of these",5,"info"]],
  b:["There are four main types.","Tachograph analysis reads downloaded data, flags infringements, and shows each driver's hours left.","Telematics shows where vehicles are, driving style like harsh braking, and fuel use. It often includes remote tachograph download.","Compliance apps handle digital walkaround checks, defect reports and inspection planning.","And route planning builds daily routes and loads within the hours and vehicle limits.","Many products combine several of these."]},
 {t:"vs",h:"The software flags. You act.",a:["The software","Crunches the numbers","Flags infringements and defects",1],c:["You","Decide and act","Talk, record, fix the cause",2],
  notes:[["Reports nobody reads are evidence against you",3]],
  b:["Here's the important bit.","The software does the number crunching, and flags infringements and defects.","But you have to act on what it finds: talk to the driver, record what you did, and fix the cause.","At a public inquiry, reports that nobody read are evidence against you."]},
 {t:"chain",h:"Every tachograph report",items:[["Download","On schedule",1],["Analyse","Check the infringement report",2],["Talk","To each driver about theirs",3],["Record","What you did",4],["Fix","The cause, like an unrealistic schedule",5]],
  b:["Here's the routine for tachograph data.","Download it on schedule.","Analyse it, and check the infringement report.","Talk to each driver about their infringements.","Record what you did.","And fix the causes, such as unrealistic schedules."]},
 {t:"quiz",h:"Quick check",q:"The report shows a driver missed a break. What next?",o:[["Delete it, since it's only a one-off",0],["Talk to the driver, record it, fix the cause",1],["Wait for DVSA to ask about it at a visit",0]],
  b:["Quick check.","The report shows a driver missed a break. What next?"],
  f:["Talk to the driver, record it, and fix the cause.","Every infringement needs follow-up, and a record."]},
 {t:"list",h:"Defect reports, every day",items:[["Check defect reports daily",1,"wrench"],["Dangerous defects fixed before the vehicle goes out",2,"alert"],["Keep the repair record with the report",3,"doc"]],
  b:["Compliance apps need the same follow-up.","Check defect reports every day.","Make sure dangerous defects are fixed before the vehicle goes out.","And keep the repair record with the report."]},
 {t:"list",h:"Learning a new system",items:[["Vendors train their own customers",1,"users"],["Ask for a demo or a trial login",2,"phone"],["Use the vendor's help centre",3,"book"]],
  notes:[["What transfers: knowing the rules the software checks",4,"ok"]],
  b:["You won't learn a specific system until an employer gives you access.","Vendors train their own customers, through academies and customer portals.","So ask for a demo, or a trial login, when you start a job.","And use the vendor's help centre.","The skill that transfers between systems is knowing the rules the software checks. That's what this trainer teaches."]},
 {t:"quiz",h:"Quick check",q:"What carries over from one system to another?",o:[["Knowing the rules they check",1],["The same menus and buttons",0],["Your login",0]],
  b:["Quick check.","What carries over from one system to another?"],
  f:["Knowing the rules they check.","Once you know the rules, any system's reports make sense."]},
 {t:"end",h:"In brief",items:[["Four types: tacho, telematics, compliance, routes",1],["Software flags; you act, and record it",2],["Check defect reports daily",3],["Know the rules, and any system makes sense",4]],btn:5,
  b:["Quick recap.","There are four main types: tachograph analysis, telematics, compliance apps and route planning.","Software flags problems. You act on them, and record what you did.","Check defect reports every day.","Know the rules, and any system's reports will make sense.","Now try the lesson."]}
]}
});
