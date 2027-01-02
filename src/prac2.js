// ---------- Practicals, part 2 (Dec 2026): walkaround check, safety inspection, financial standing, public inquiry, hazard hunt ----------
// Each registers itself in PRX (prac.js). Facts checked against GOV.UK/DVSA (Dec 2026): tyres 1 mm over 3/4 of the breadth all round;
// tyres over 10 years old banned on front steered axles of HGVs since 1 Feb 2021 (dangerous); RBT: service 50%, secondary 25%,
// parking 16% (motor vehicles first used from 1968), imbalance over 30% fails (investigate over 25%), efficiencies rounded down,
// imbalance rounded up; financial standing £8,000 + £4,500 per extra HGV (standard), existing licences: 10 balances at 10-day steps
// over 3 months, averaged, plus formal written overdraft facilities (an offer doesn't count); vehicles on the licence don't count.
const PR2S=(a)=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const PR2L=(t,o)=>{try{return bLorry(t,Object.assign({u:1,plain:1},o||{})).replace(/^<svg[^>]*>|<\/svg>$/g,"")}catch(e){return ""}};

// ===================== A. Walkaround check =====================
// Points on the r26 drawing (viewBox 170x64). Variants: [what you see, verdict ok|adv|fix, why]
const PRWK=[
 ["ft","Front wheel and tyre",146,52,[["Tread about 5 mm all round, sidewalls clean. Date code 3219. All wheel nuts present, indicators lined up.","ok","Made in week 32 of 2019: 7 years old. Nothing wrong."],
   ["Tread 4 mm, no damage. Date code 1415.","fix","Made in week 14 of 2015: over 10 years old on a front steered axle. Illegal since 1 February 2021 and treated as dangerous at the roadside."],
   ["A bulge the size of a thumb on the outer sidewall.","fix","A bulge means the tyre's structure is damaged and it could fail at speed. Off the road until it's replaced."],
   ["One wheel nut indicator has turned and there's a rust-coloured streak running from that nut.","fix","A turned indicator and a rust streak point to a loose nut. A loose wheel can come off: get it checked and re-torqued first."]]],
 ["rt","Rear wheels and tyres",43,52,[["Tread about 7 mm on all four tyres, all inflated, nuts and indicators in line.","ok","All fine."],
   ["Outer tyre on the second axle: tread 0.8 mm across most of the width.","fix","The legal minimum for a lorry is 1 mm across three-quarters of the tread width, all the way round."],
   ["Inner tyre on the rear axle is flat; the outer one looks fine.","fix","A flat twin overloads its partner, which can overheat and fail. Fix before use."],
   ["Rear twin tyre date code 2215; tread 6 mm, no damage.","adv","Over 10 years old, but the ban only covers front steered axles. Report it so it's replaced at the earliest opportunity."],
   ["Tread 1.3 mm across the full width all round.","adv","Legal, as it's over 1 mm, but close to the limit. Report it so a replacement is planned."]]],
 ["hl","Headlamps and front indicators",159,40,[["All front lamps and indicators work and the lenses are clean.","ok","All fine."],
   ["Nearside dipped headlamp doesn't light.","fix","Obligatory lamps must work, even in daylight. Report it and don't use the lorry until it's fixed."],
   ["Lenses covered in road dirt; the lamps work once wiped.","ok","Cleaning lamps is part of the check. Once they're clean and working, they're fine."]]],
 ["mi","Mirrors",162,19,[["All mirrors secure, clean and correctly set.","ok","All fine."],
   ["Close-proximity mirror cracked across and loose on its arm.","fix","You must be able to see around the lorry. A cracked, loose mirror needs fixing before use."],
   ["Small chip at the very edge of the wide-angle mirror; the view isn't affected.","adv","The view is fine, so the lorry can go, but report it for the next inspection."]]],
 ["ws","Windscreen, wipers and washers",147,17,[["Glass clean and undamaged; wipers and washers work.","ok","All fine."],
   ["Crack about 25 cm long right across the driver's view.","fix","Damage across the driver's view, in the area the wipers sweep, isn't allowed. Off the road until it's replaced."],
   ["Stone chip about 8 mm, low on the passenger side, outside the wiper area.","adv","Small damage outside the driver's view is allowed. Report it so it's watched."],
   ["The bottle's full, but nothing comes out when you press the washers.","fix","Washers must work. Get it mended before the lorry's used."]]],
 ["cb","In the cab",132,23,[["No warning lights after start-up, tachograph accepts your card, horn and seat belt work.","ok","All fine."],
   ["EBS warning light stays on after start-up.","fix","A brake system warning means a fault in the braking system. Don't drive until it's checked."],
   ["Seat belt is frayed along one edge.","fix","Seat belts must be in good condition. Report it and don't use the lorry until it's replaced."],
   ["Air pressure builds normally and the low-pressure warning goes out.","ok","That's what should happen."]]],
 ["fu","Fuel tank, AdBlue and battery box",111,45,[["Fuel and AdBlue caps secure, no leaks, battery box lid on.","ok","All fine."],
   ["Fuel cap missing and diesel dripping onto the yard.","fix","A fuel leak is a skid risk for others and a fire risk. Fix the leak and fit a cap before use."],
   ["Battery box lid missing; cables rubbing on the chassis.","fix","Chafed battery cables can short and start a fire. Fix before use."]]],
 ["ai","Air system and brakes",75,51,[["No air leaks heard with the engine off; brake hoses not chafing.","ok","All fine."],
   ["Clear hiss of air near the rear axle with the engine off.","fix","An air leak can drain the brake system. Don't use the lorry until it's repaired."]]],
 ["sm","Side marker lamps and reflectors",88,43,[["All amber side markers work; reflectors clean and complete.","ok","All fine."],
   ["One amber side marker lamp doesn't work.","fix","Side marker lamps are required on long vehicles. Report it and get it fixed before use."]]],
 ["bd","Body and load security",60,20,[["Curtain straps all fastened and tight; body panels sound.","ok","All fine."],
   ["The load has moved against the curtain and two straps are undone.","fix","A shifting load can push through the curtain or tip the lorry. Re-secure it before you leave."],
   ["Small dent in a body panel, nothing loose or sharp.","adv","Cosmetic damage, safe to use. Report it so it's recorded."]]],
 ["sp","Mudflaps and spray suppression",26,49,[["Mudflaps and spray guards secure.","ok","All fine."],
   ["Nearside rear mudflap hanging by one bolt.","fix","Spray suppression must be fitted and secure. A loose flap can also fall off into the road. Fix before use."]]],
 ["rr","Rear lights and number plate",3,39,[["Rear lamps, brake lamps and indicators work; plate clean.","ok","All fine."],
   ["Number plate cracked, with the last letter missing.","fix","The plate must be complete and readable. Fit a new one before the lorry's used."],
   ["Brake lamp on the offside doesn't light.","fix","Brake lamps must work. Don't use the lorry until it's fixed."]]]];
const PRWS={};
function prWalkNew(){const want={fix:5,adv:2};const pts=PR2S(PRWK.map((p,i)=>i));const pick={};
 pts.forEach(i=>{const V=PRWK[i][4];let need=want.fix>0?"fix":want.adv>0?"adv":"ok";let c=V.map((v,j)=>j).filter(j=>V[j][1]===need);if(!c.length)c=V.map((v,j)=>j).filter(j=>V[j][1]==="ok");if(!c.length)c=[0];const j=V.indexOf(pxDraw1("walk."+i+need,c.map(j=>V[j])));pick[i]=j;if(V[j][1]==="fix")want.fix--;else if(V[j][1]==="adv")want.adv--});
 const reg=`${prPk(["KX","LD","MV","YK","BN","SJ","CE","WU"])}${prPk([22,72,23,73,24,74,25])} ${prPk(["TRB","HGV","PLN","CRW","FDK","LMT","NVY","RSE"])}`;Object.assign(PRWS,{pick,ans:{},open:null,go:null,done:0,reg})}
const PRWV={ok:"Looks fine",adv:"Report it, safe to use",fix:"Defect: don't use until fixed"};
function prWalk(){
 if(!PRWS.pick)prWalkNew();const el=$("#v-practise"),S=PRWS,n=Object.keys(S.ans).length;
 window.__pra.walk1=()=>({v:PRWK.map((p,i)=>p[4][S.pick[i]][1]),go:PRWK.some((p,i)=>p[4][S.pick[i]][1]==="fix")?1:0});
 const pin=(p,i)=>{const a=S.ans[i];return `<g class="wkp${a?" on "+a:""}${S.open===i?" sel":""}" data-wp="${i}" role="button" tabindex="0" aria-label="${esc(p[1])}"><circle cx="${p[2]}" cy="${p[3]}" r="7"/><text x="${p[2]}" y="${p[3]+2.1}" text-anchor="middle">${i+1}</text></g>`};
 const op=S.open!=null?PRWK[S.open]:null,ov=op?op[4][S.pick[S.open]]:null;
 el.innerHTML=`${BACK("practise/pr","Practicals")}<div class="stack mt8">${PHEAD("Walkaround check","Practical · daily vehicle check")}
 <div class="card"><p class="small" style="font-size:15px;line-height:1.6">You're about to take <b>${S.reg}</b>, a 26-tonne curtainsider, out on a delivery. Do your walkaround: tap each numbered point, look at what you find, and decide. Every defect you report goes on the defect report at the end.</p></div>
 <div class="card wkc"><div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap"><h2 class="h3">${esc(S.reg)}</h2><span class="tag${n===PRWK.length?" good":""}">${n} of ${PRWK.length} checked</span></div>
  <svg class="wksv mt8" viewBox="-4 -2 178 70" role="group" aria-label="The lorry: tap a numbered point">${PR2L("r26")}${PRWK.map(pin).join("")}</svg>
  ${op?`<div class="wkop"><p class="eyebrow">${S.open+1} · ${esc(op[1])}</p><p class="wkob">${esc(ov[0])}</p><div class="prch mt8">${["ok","adv","fix"].map(v=>`<button type="button" class="prc" data-wv="${v}" aria-pressed="${S.ans[S.open]===v}">${PRWV[v]}</button>`).join("")}</div></div>`:`<p class="small mt8">Tap a number on the lorry, or pick from the list.</p>`}</div>
 <div class="card"><h2 class="h3">Check list</h2><div class="wkl mt8">${PRWK.map((p,i)=>`<button type="button" class="wkr${S.open===i?" sel":""}" data-wp="${i}"><span class="wkn ${S.ans[i]||""}">${i+1}</span><span>${esc(p[1])}</span><span class="small">${S.ans[i]?PRWV[S.ans[i]]:"Not checked"}</span></button>`).join("")}</div></div>
 <div class="card"><h2 class="h3">Can ${esc(S.reg)} go out?</h2><div class="prch mt8">${["Yes, it's fit to drive","No, it stays in the yard"].map((x,i)=>`<button type="button" class="prc" data-wgo="${i}" aria-pressed="${S.go===i}">${x}</button>`).join("")}</div>
  <button class="btn wide mt" type="button" id="prgo"${n<PRWK.length?" disabled":""}>${ic("check")}${n<PRWK.length?`Check all ${PRWK.length} points first`:"Sign the check"}</button><div id="prout"></div></div></div>`;
 el.querySelectorAll("[data-wp]").forEach(b=>{const f=()=>{S.open=+b.dataset.wp;prWalk();const o=$(".wkop");if(o)o.scrollIntoView({block:"nearest"})};b.onclick=f;b.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}}});
 el.querySelectorAll("[data-wv]").forEach(b=>b.onclick=()=>{const y=scrollY;S.ans[S.open]=b.dataset.wv;const nx=PRWK.findIndex((p,i)=>S.ans[i]==null);S.open=nx>=0?nx:null;prWalk();scrollTo(0,y)});
 el.querySelectorAll("[data-wgo]").forEach(b=>b.onclick=()=>{const y=scrollY;S.go=+b.dataset.wgo;prWalk();scrollTo(0,y)});
 $("#prgo").onclick=()=>{if(Object.keys(S.ans).length<PRWK.length)return;
  let ok=0;const rows=PRWK.map((p,i)=>{const v=p[4][S.pick[i]],a=S.ans[i],r=a===v[1];if(r)ok++;return {p,v,a,r,i}});
  const anyFix=rows.some(x=>x.v[1]==="fix"),goR=(S.go===1)===anyFix;if(goR)ok++;const tot=PRWK.length+1,sc=Math.round(ok/tot*100);prSave("walk1",sc);
  const rep=rows.filter(x=>x.a&&x.a!=="ok"),miss=rows.filter(x=>x.v[1]!=="ok"&&(!x.a||x.a==="ok"));
  $("#prout").innerHTML=`<p class="mt"><span class="big">${ok}/${tot}</span> <span class="small">${ok===tot?"A thorough check: every defect found and judged right.":"See what you missed below."}</span></p>
  <ul class="nbck mt8">${prRes(goR,S.go==null?"You didn't decide whether it could go":anyFix?"It must stay in the yard":"It's fit to go",anyFix?`There ${rows.filter(x=>x.v[1]==="fix").length===1?"is a defect":"are defects"} that must be fixed before the lorry is used.`:"Only advisories, so it can go once they're reported.")}
  ${rows.map(x=>prRes(x.r,`${x.i+1}. ${x.p[1]}: ${PRWV[x.v[1]].toLowerCase()}`,`${esc(x.v[0])} ${esc(x.v[2])}${x.r?"":` You said: ${PRWV[x.a].toLowerCase()}.`}`)).join("")}</ul>
  <div class="wkdr mt"><p class="eyebrow">Driver defect report</p><p class="small mt8"><b>${esc(S.reg)}</b> · ${new Date().toLocaleDateString("en-GB")} · checked by you</p>${rep.length?`<ol class="small mt8">${rep.map(x=>`<li>${esc(x.p[1])}: ${esc(x.v[0])} <b>(${x.a==="fix"?"vehicle not to be used":"advisory"})</b></li>`).join("")}</ol>`:`<p class="small mt8">Nil defects reported.</p>`}${miss.length?`<p class="small mt8" style="color:var(--red)"><b>Missed:</b> ${miss.map(x=>esc(x.p[1])).join("; ")}.</p>`:""}<p class="small mt8">A transport manager then makes sure every reported defect is repaired, and the repair is signed off on the same report before the lorry goes back into use.</p></div>
  <button class="btn ghost wide mt" type="button" id="prnew">${ic("truck")}Check another lorry</button><p class="small mt8"><a href="#learn/road">Roadworthiness lesson</a></p>`;
  $("#prnew").onclick=()=>{prWalkNew();prWalk();scrollTo(0,0)};$("#prout").scrollIntoView({block:"nearest"})};
}
PRX.push({k:"walk1",t:"Walkaround check",u:2,i:"truck",d:"Walk round a lorry, tap each check point and decide: fine, advisory or off the road. A different lorry every time.",run:prWalk});

// ===================== B. Safety inspection (PMI) with a roller brake test (generated) =====================
const PRPMT={pass:[()=>[`${prRi(50,85)/10} mm`,`${String(prRi(1,52)).padStart(2,"0")}${prRi(21,24)}`,"","Plenty of tread and well under 10 years old: fine."]],
 fail:[(steer)=>steer?[`${prRi(50,75)/10} mm`,`${String(prRi(1,52)).padStart(2,"0")}${prPk([13,14,15])}`,"","Over 10 years old on a front steered axle: banned and dangerous."]:null,
  ()=>[`${prPk([0.6,0.8,0.9])} mm`,`${String(prRi(1,52)).padStart(2,"0")}${prRi(21,23)}`,"Worn evenly across most of the width","Under 1 mm across most of the tread: below the legal minimum."],
  ()=>[`${prRi(40,70)/10} mm`,`${String(prRi(1,52)).padStart(2,"0")}${prRi(21,24)}`,"Deep cut in the sidewall, with the cords showing","A cut deep enough to reach the cords fails: the tyre could fail suddenly."]],
 adv:[(steer)=>steer?null:[`${prRi(50,70)/10} mm`,`${String(prRi(1,52)).padStart(2,"0")}${prPk([13,14,15])}`,"","Over 10 years old, but the ban only covers front steered axles. Replace at the earliest opportunity."],
  ()=>[`${prPk([1.2,1.4,1.6])} mm`,`${String(prRi(1,52)).padStart(2,"0")}${prRi(21,24)}`,"","Legal (over 1 mm) but close to the limit: plan a replacement."],
  ()=>[`${prRi(40,60)/10} mm`,`${String(prRi(1,52)).padStart(2,"0")}${prRi(21,24)}`,"Short cut in the sidewall, not deep enough to reach the cords","A small cut that doesn't reach the cords isn't a failure, but record it and watch it."]]};
const PRPMO=[["Steering: slight play at a track rod end, within the maker's limit","pass","Within the manufacturer's limit, so it's serviceable. Note it to check again next time."],
 ["Brake linings at 4 mm; maker's minimum 3 mm","pass","Above the minimum. It'll need doing soon, so plan it, but it passes today."],
 ["Light oil misting at the axle 2 hub seal, no drips","pass","Misting isn't a leak: note it and check it at the next inspection."],
 ["Fire extinguisher in date and secure in its bracket","pass","Fine."],
 ["Exhaust blowing at a joint under the cab","fail","An exhaust leak fails: fumes can get into the cab. Repair it."],
 ["Speed limiter plate missing from the cab","fail","The plate showing the set speed must be fitted. Fit a new plate."],
 ["Audible air leak from a rear brake chamber","fail","An air leak can make the brakes fail. Repair it before use."],
 ["Nearside mirror glass cracked across the middle","fail","A cracked mirror that affects the driver's view must be replaced."],
 ["Headlamp aim set too high on the offside","fail","Wrong headlamp aim dazzles other drivers: adjust it."]];
let PRPM=null;
function prPmGen(){const reg=`${prPk(["MX","YK","LN","DE","BX","SN"])}${prRi(19,24)} ${prPk(["KTD","HBX","RVP","FLM","JZW","CPN"])}`,ax=prPk([2,3,3]),kg=ax===2?18000:26000,W=kg*9.81/1000;
 const tgt=(lo,hi)=>prRi(lo*10,hi*10)/10;
 const svE=prPk([tgt(52,68),tgt(52,68),tgt(55,70),tgt(42,48)]),imbs=Array.from({length:ax},()=>prPk([tgt(2,18),tgt(2,18),tgt(2,18),tgt(26,29.5),tgt(32,45)]));
 const tot=W*svE/100,share=Array.from({length:ax},()=>1+Math.random()*.25),ss=share.reduce((a,b)=>a+b,0);
 const sv=imbs.map((m,i)=>{const pair=tot*share[i]/ss,h=pair/(2-m/100),l=h*(1-m/100);const a=+h.toFixed(1),b=+l.toFixed(1);return Math.random()<.5?[a,b]:[b,a]});
 const sec=+(W*prPk([tgt(27,40),tgt(27,40),tgt(20,24)])/100).toFixed(1),pk=+(W*prPk([tgt(17,24),tgt(17,24),tgt(11,15)])/100).toFixed(1);
 const pos=ax===2?["Axle 1 nearside","Axle 1 offside","Axle 2 nearside outer","Axle 2 nearside inner","Axle 2 offside outer","Axle 2 offside inner"]:["Axle 1 nearside","Axle 1 offside","Axle 2 nearside outer","Axle 2 offside inner","Axle 3 nearside outer","Axle 3 offside outer"];
 const kinds=prShuf(["fail","adv","adv","pass","pass",prPk(["fail","pass","adv"])]);
 const ty=pos.map((p,i)=>{const steer=i<2;let r=null;for(let n=0;n<20&&!r;n++){r=prPk(PRPMT[kinds[i]])(steer)}return [p,r[0],r[1],r[2],kinds[i],r[3]]});
 const it=prShuf(PRPMO).slice(0,4);
 return {reg,ax,kg,sv,sec,pk,ty,it,ki:prRi(0,ax-1)}}
const prPmiCalc=()=>{const P=PRPM,W=P.kg*9.81/1000,svT=P.sv.reduce((a,x)=>a+x[0]+x[1],0),imb=P.sv.map(([a,b])=>Math.ceil((Math.max(a,b)-Math.min(a,b))/Math.max(a,b)*100-1e-9));
 return {W,svT,svE:Math.floor(svT/W*100+1e-9),secE:Math.floor(P.sec/W*100+1e-9),pkE:Math.floor(P.pk/W*100+1e-9),imb}};
const prPmJ=C=>{const j={b_sv:C.svE>=50?"pass":"fail",b_sec:C.secE>=25?"pass":"fail",b_pk:C.pkE>=16?"pass":"fail"};C.imb.forEach((m,i)=>j["b_i"+i]=m>30?"fail":m>25?"adv":"pass");return j};
const prPmFails=()=>{const C=prPmiCalc(),J=prPmJ(C);return Object.values(J).some(v=>v==="fail")||PRPM.ty.some(t=>t[4]==="fail")||PRPM.it.some(t=>t[1]==="fail")};
let PRPS2={};
function prPmi(){
 if(!PRPM)PRPM=prPmGen();const P=PRPM,C=prPmiCalc(),el=$("#v-practise"),S=PRPS2,J=prPmJ(C),ki=P.ki;
 window.__pra.pmi1=()=>Object.assign({svE:C.svE,ik:C.imb[ki],secE:C.secE,pkE:C.pkE,so:prPmFails()?"b":"a"},J,Object.fromEntries(P.ty.map((t,i)=>["t"+i,t[4]])),Object.fromEntries(P.it.map((t,i)=>["o"+i,t[1]])));
 const chip=(k,opts)=>`<div class="prch mt8">${opts.map(([v,t])=>`<button type="button" class="prc" data-pm="${k}" data-v="${v}" aria-pressed="${S[k]===v}">${t}</button>`).join("")}</div><div class="prfb" id="pf_${k}"></div>`;
 const num=(k,l)=>`<label>${l}<input type="number" inputmode="decimal" data-pn="${k}" value="${S[k]??""}"></label>`;
 el.innerHTML=`${BACK("practise/pr","Practicals")}<div class="stack mt8">${PHEAD("Safety inspection","Practical · six-weekly safety inspection and brake test")}
 <div class="card"><p class="small" style="font-size:15px;line-height:1.6"><b>${P.reg}</b> is a ${P.ax}-axle, ${P.kg/1000}-tonne rigid in for its six-weekly safety inspection on 14 December 2026. You're checking the inspection sheet before it's signed off. Work out the brake results, judge every item, then decide whether it can go back on the road.</p></div>
 <div class="card"><h2 class="h3">1 · Roller brake test</h2><p class="small mt8">Design gross weight ${P.kg.toLocaleString()} kg, which is ${C.W.toFixed(2)} kN (kg × 9.81 ÷ 1,000). Efficiency = total brake force ÷ ${C.W.toFixed(2)} kN × 100, rounded <b>down</b>. Imbalance on an axle = (higher − lower) ÷ higher × 100, rounded <b>up</b>.</p>
  <table class="prrec pmt mt8"><thead><tr><th>Service brake</th><th>Nearside</th><th>Offside</th></tr></thead><tbody>${P.sv.map((x,i)=>`<tr><td>Axle ${i+1}</td><td>${x[0].toFixed(1)} kN</td><td>${x[1].toFixed(1)} kN</td></tr>`).join("")}<tr><td>Secondary brake (total)</td><td colspan="2">${P.sec.toFixed(1)} kN</td></tr><tr><td>Parking brake (total)</td><td colspan="2">${P.pk.toFixed(1)} kN</td></tr></tbody></table>
  <div class="prf pmf mt">${num("svE","Service brake efficiency (%)")}${num("ik",`Axle ${ki+1} imbalance (%)`)}${num("secE","Secondary brake efficiency (%)")}${num("pkE","Parking brake efficiency (%)")}</div>
  ${[["b_sv","Service brake efficiency"],...P.sv.map((_,i)=>["b_i"+i,`Axle ${i+1} imbalance`]),["b_sec","Secondary brake efficiency"],["b_pk","Parking brake efficiency"]].map(([k,t])=>`<p class="mt"><b>${t}</b></p>${chip(k,[["pass","Pass"],["adv","Pass, but investigate"],["fail","Fail"]])}`).join("")}</div>
 <div class="card"><h2 class="h3">2 · Tyres</h2><p class="small mt8">Inspection date: 14 December 2026. Date codes are week then year: 0916 means week 9 of 2016.</p>
  ${P.ty.map((t,i)=>`<div class="pmty mt"><p><b>${t[0]}</b> · tread ${t[1]} · date code ${t[2]}${t[3]?` · ${esc(t[3])}`:""}</p>${chip("t"+i,[["pass","Pass"],["adv","Advisory"],["fail","Fail"]])}</div>`).join("")}</div>
 <div class="card"><h2 class="h3">3 · Other findings</h2>${P.it.map((t,i)=>`<div class="pmty mt"><p><b>${esc(t[0])}</b></p>${chip("o"+i,[["pass","Serviceable"],["fail","Defect: repair"]])}</div>`).join("")}</div>
 <div class="card"><h2 class="h3">4 · Sign-off</h2><p class="small mt8">What happens to ${P.reg} now?</p>${chip("so",[["a","Sign it off as roadworthy and note any advisories for next time"],["b","Not roadworthy yet: repair the defects, re-test the brakes, record the work, then sign it off"],["c","Let it do today's run, then book the repairs for tomorrow"]])}
  <button class="btn wide mt" type="button" id="prgo">${ic("check")}Check my inspection</button><div id="prout"></div>${prNewBtn("prnew")}</div></div>`;
 $("#prnew").onclick=()=>{PRPM=null;PRPS2={};prPmi();scrollTo(0,0)};
 el.querySelectorAll("[data-pm]").forEach(b=>b.onclick=()=>{S[b.dataset.pm]=b.dataset.v;b.closest(".prch").querySelectorAll(".prc").forEach(x=>x.setAttribute("aria-pressed",x.dataset.v===S[b.dataset.pm]))});
 el.querySelectorAll("[data-pn]").forEach(f=>f.oninput=()=>{S[f.dataset.pn]=f.value});
 $("#prgo").onclick=()=>{let ok=0,tot=0;const fb=(k,r,t)=>{tot++;if(r)ok++;const e=$("#pf_"+k);if(e)e.innerHTML=`<div class="prv ${r?"ok":"no"}">${ic(r?"check":"x")}<span>${t}</span></div>`};
  const ex={svE:C.svE,ik:C.imb[ki],secE:C.secE,pkE:C.pkE},nOk={};Object.keys(ex).forEach(k=>{nOk[k]=S[k]!=null&&S[k]!==""&&Math.abs(+S[k]-ex[k])<=1;tot++;if(nOk[k])ok++});
  const bt={b_sv:`${C.svT.toFixed(1)} kN ÷ ${C.W.toFixed(2)} kN = ${(C.svT/C.W*100).toFixed(2)}%, so <b>${C.svE}%</b>. The minimum is 50%.${nOk.svE?"":" (Your figure was off.)"}`,
   b_sec:`${P.sec} ÷ ${C.W.toFixed(2)} = ${(P.sec/C.W*100).toFixed(2)}%, so <b>${C.secE}%</b>. The minimum is 25%.${nOk.secE?"":" (Your figure was off.)"}`,
   b_pk:`${P.pk} ÷ ${C.W.toFixed(2)} = ${(P.pk/C.W*100).toFixed(2)}%, so <b>${C.pkE}%</b>. The minimum is 16%.${nOk.pkE?"":" (Your figure was off.)"}`};
  P.sv.forEach((x,i)=>{const h=Math.max(...x),l=Math.min(...x),m=C.imb[i];bt["b_i"+i]=`(${h} − ${l}) ÷ ${h} = <b>${m}%</b> (rounded up). ${m>30?"Over 30% fails: the lorry would pull to one side under hard braking.":m>25?"Over 25% passes, but should be investigated.":"Under 25%: fine."}${i===ki&&!nOk.ik?" (Your figure was off.)":""}`});
  Object.keys(J).forEach(k=>fb(k,S[k]===J[k],`<b>${J[k]==="pass"?"Pass":J[k]==="adv"?"Pass, investigate":"Fail"}</b>: ${bt[k]}`));
  P.ty.forEach((t,i)=>fb("t"+i,S["t"+i]===t[4],`<b>${t[4]==="pass"?"Pass":t[4]==="adv"?"Advisory":"Fail"}</b>: ${esc(t[5])}`));
  P.it.forEach((t,i)=>fb("o"+i,S["o"+i]===t[1],`<b>${t[1]==="pass"?"Serviceable":"Defect"}</b>: ${esc(t[2])}`));
  const fails=prPmFails();
  fb("so",S.so===(fails?"b":"a"),fails?"<b>Not roadworthy yet.</b> There are defects that fail. Repair them, re-test the brakes to prove the fix, record what was done and by whom, and only then sign the roadworthiness declaration. Sending it out first would put a known dangerous vehicle on the road.":"<b>Roadworthy.</b> Nothing fails, so it can be signed off. Record the advisories and plan the work, so they don't become failures.");
  const sc=Math.round(ok/tot*100);prSave("pmi1",sc);
  $("#prout").innerHTML=`<p class="mt"><span class="big">${ok}/${tot}</span> <span class="small">${ok===tot?"Inspection sheet spot on.":"Notes are under each item."}</span></p><p class="small mt8">DVSA advises a roller brake test at least 4 times a year, including the annual test. An imbalance over 25% that still passes should be investigated.</p><p class="small mt8"><a href="#learn/road">Roadworthiness lesson</a></p>`;$("#prout").scrollIntoView({block:"nearest"})};
}
PRX.push({k:"pmi1",t:"Safety inspection",u:2,i:"wrench",d:"Work out a roller brake test, judge every tyre and finding, then decide on the sign-off. A different lorry every time.",run:prPmi});

// ===================== C. Financial standing: can we grow? =====================
const PRFSCO=["Ridgeway Freight Ltd","Pennine Logistics Ltd","Marsh Lane Haulage Ltd","Kestrel Distribution Ltd","Valley Transport Ltd","Northgate Carriers Ltd"];
function prFsGen(){const g=v=>"£"+Math.round(v).toLocaleString();
 for(let n=0;n<500;n++){const now=prRi(4,9),want=now+prRi(3,5),ds=["14 Dec","4 Dec","24 Nov","14 Nov","4 Nov","25 Oct","15 Oct","5 Oct","25 Sep","15 Sep"];
  const bal=ds.map(d=>[d,Math.round(prRi(-4000,26000)/100)*100]);const lo=Math.min(-500,Math.min(...bal.map(x=>x[1]))-prRi(1500,3900,50));
  const od=prRi(8,25)*1000,off=prRi(10,30)*1000,cc=prRi(3,8)*1000,sav=prRi(10,40)*1000,inv=prRi(3,9)*1000,lor=now*prRi(40,60)*1000;
  const items=[["od",`Overdraft of ${g(od)}, confirmed in a signed facility letter from the bank`,od,1,"A formal written overdraft facility counts: the unused part is money you can use."],
   ["off",`Letter from the bank offering to raise the overdraft by ${g(off)} 'if needed'`,off,0,"An offer of a facility doesn't count. Only a formal written commitment does."],
   ["cc",`Company credit card: ${g(cc)} unused limit, statements in the company's name for the same 3 months`,cc,1,"An unused credit card limit in the licence holder's name, with matching statements, can count."],
   ["sav",`Director's personal savings account: ${g(sav)}`,sav,0,"It must be in the licence holder's name. The company holds the licence, not the director, so it doesn't count unless it's paid into the company."],
   ["lor",`The ${now} lorries on the licence, valued at ${g(lor)}`,lor,0,"Vehicles used on the licence can't count: that would be a double benefit, and you'd need them to trade."],
   ["inv",`Invoice finance: signed agreement and schedule, average undrawn ${g(inv)} over 3 months`,inv,1,"Invoice finance counts with the signed agreement and a completed schedule, averaged over the period."]].filter(x=>!["cc","inv","off"].includes(x[0])||Math.random()<.8);
  const avg=bal.reduce((a,x)=>a+x[1],0)/10,cnt=items.filter(x=>x[3]).reduce((a,x)=>a+x[2],0),av=avg+cnt,maxN=Math.floor((av-8000)/4500)+1;
  if(avg<2000||maxN<now||maxN>=want)continue;
  return {co:prPk(PRFSCO),bal,low:[prPk(["18 Oct","9 Nov","29 Nov","1 Oct"]),lo],now,want,items:prShuf(items)}}}
let PRFS=null,PRFSS={c:{}};
function prFs(){
 if(!PRFS)PRFS=prFsGen();const F=PRFS,S=PRFSS,el=$("#v-practise"),g=v=>"£"+Math.round(v).toLocaleString();
 const avg=F.bal.reduce((a,x)=>a+x[1],0)/10,cnt=F.items.filter(x=>x[3]).reduce((a,x)=>a+x[2],0),av=avg+cnt,need=n=>8000+4500*(n-1),maxN=Math.floor((av-8000)/4500)+1;
 el.innerHTML=`${BACK("practise/pr","Practicals")}<div class="stack mt8">${PHEAD("Can we grow?","Practical · financial standing")}
 <div class="card"><p class="small" style="font-size:15px;line-height:1.6"><b>${F.co}</b> holds a standard national licence for <b>${F.now} lorries</b>, all in use. The directors want to vary the licence to <b>${F.want}</b>. As transport manager, you're asked to work out whether the firm can show the financial standing, and what to apply for.</p>
  <p class="small mt8">Rates: £8,000 for the first lorry and £4,500 for each extra one. For an existing licence the traffic commissioner averages <b>10 balances</b> taken at 10-day steps over the last 3 months, then adds other money the firm can show it has at its disposal.</p></div>
 <div class="card"><h2 class="h3">Business current account: balances at 10-day steps</h2><table class="prrec mt8"><tbody>${F.bal.map(([d,b])=>`<tr><td>${d}</td><td style="text-align:right;${b<0?"color:var(--red)":""}">${b<0?"−":""}£${Math.abs(b).toLocaleString()}</td></tr>`).join("")}</tbody></table><p class="small mt8">Lowest balance in the period: −£${Math.abs(F.low[1]).toLocaleString()} on ${F.low[0]}.</p></div>
 <div class="card"><h2 class="h3">What else can count?</h2><p class="small mt8">Tick each one the traffic commissioner will accept.</p><div class="fsl mt8">${F.items.map(([k,t,v])=>`<button type="button" class="prc fsi" data-fs="${k}" aria-pressed="${!!S.c[k]}">${esc(t)}</button>`).join("")}</div><div class="prfb" id="fsfb"></div></div>
 <div class="card"><h2 class="h3">Your figures</h2><div class="prf mt8">${[["avg","Average balance (£)"],["av","Total available (£)"],["n6",`Needed for ${F.now} lorries (£)`],["n10",`Needed for ${F.want} lorries (£)`],["mx","Most lorries it supports"]].map(([k,l])=>`<label>${l}<input type="number" inputmode="decimal" data-fn="${k}" value="${S[k]??""}"></label>`).join("")}</div><div class="prfb" id="fsnum"></div></div>
 <div class="card"><h2 class="h3">What do you advise?</h2><div class="prch mt8">${[["a",`Apply for ${F.want} now, using the bank's offer letter and the director's savings`],["b","Apply for the number the finance supports now, and put more money into the company before asking for the rest"],["c",`Apply for ${F.want} and run the extra lorries while the application is decided`]].map(([v,t])=>`<button type="button" class="prc" data-fd="${v}" aria-pressed="${S.d===v}">${t}</button>`).join("")}</div><div class="prfb" id="fsdec"></div>
  <button class="btn wide mt" type="button" id="prgo">${ic("check")}Check my advice</button><div id="prout"></div>${prNewBtn("prnew")}</div></div>`;
 $("#prnew").onclick=()=>{PRFS=null;PRFSS={c:{}};prFs();scrollTo(0,0)};
 window.__pra.fs1=()=>({c:F.items.filter(x=>x[3]).map(x=>x[0]),avg,av,n6:need(F.now),n10:need(F.want),mx:maxN,d:"b"});
 el.querySelectorAll("[data-fs]").forEach(b=>b.onclick=()=>{S.c[b.dataset.fs]=!S.c[b.dataset.fs];b.setAttribute("aria-pressed",!!S.c[b.dataset.fs])});
 el.querySelectorAll("[data-fn]").forEach(f=>f.oninput=()=>{S[f.dataset.fn]=f.value});
 el.querySelectorAll("[data-fd]").forEach(b=>b.onclick=()=>{S.d=b.dataset.fd;b.closest(".prch").querySelectorAll(".prc").forEach(x=>x.setAttribute("aria-pressed",x.dataset.fd===S.d))});
 $("#prgo").onclick=()=>{let ok=0,tot=0;
  const iok=F.items.map(x=>{const r=!!S.c[x[0]]===!!x[3];tot++;if(r)ok++;return prRes(r,`${x[3]?"Counts":"Doesn't count"}: ${x[1]}`,esc(x[4]))});
  $("#fsfb").innerHTML=`<ul class="nbck mt">${iok.join("")}</ul>`;
  const ex={avg,av,n6:need(F.now),n10:need(F.want),mx:maxN},tol={avg:2,av:2,n6:1,n10:1,mx:0};
  const nm={avg:[`Average balance ${g(avg)}`,`${F.bal.map(x=>x[1]<0?`(−${Math.abs(x[1]).toLocaleString()})`:x[1].toLocaleString()).join(" + ")} = ${g(avg*10)}; ÷ 10 = ${g(avg)}. The single lowest balance doesn't matter: it's the average.`],
   av:[`Total available ${g(av)}`,`${g(avg)} average + ${F.items.filter(x=>x[3]).map(x=>g(x[2])).join(" + ")} = ${g(av)}.`],
   n6:[`${F.now} lorries need ${g(need(F.now))}`,`£8,000 + ${F.now-1} × £4,500.`],n10:[`${F.want} lorries need ${g(need(F.want))}`,`£8,000 + ${F.want-1} × £4,500.`],
   mx:[`It supports ${maxN} lorries`,`(${g(av)} − £8,000) ÷ £4,500 = ${((av-8000)/4500).toFixed(2)}, so ${maxN-1} extra lorries on top of the first: ${maxN} in total. ${maxN<F.want?`It's ${g(need(F.want)-av)} short of ${F.want}.`:""}`]};
  $("#fsnum").innerHTML=`<ul class="nbck mt">${Object.keys(ex).map(k=>{const r=S[k]!=null&&S[k]!==""&&Math.abs(+S[k]-ex[k])<=tol[k];tot++;if(r)ok++;return prRes(r,nm[k][0],nm[k][1])}).join("")}</ul>`;
  const dr=S.d==="b";tot++;if(dr)ok++;
  $("#fsdec").innerHTML=`<div class="prv ${dr?"ok":"no"}">${ic(dr?"check":"x")}<span><b>Apply for ${maxN} now, and build the finance for the rest.</b> The offer letter and personal savings don't count, so an application for ${F.want} would fail. The directors could pay money into the company (or get the overdraft increase confirmed in writing) and then apply again once the average shows it. Running more lorries than you're authorised for is an offence, and the traffic commissioner can act against the licence.</span></div>`;
  const sc=Math.round(ok/tot*100);prSave("fs1",sc);$("#prout").innerHTML=`<p class="mt"><span class="big">${ok}/${tot}</span> <span class="small">${ok===tot?"Spot on: that's the advice a good TM gives.":"Notes are under each section."}</span></p><p class="small mt8">Financial standing is a continuing requirement: the traffic commissioner can ask for it at any time, not just when you apply. <a href="#learn/olic">Operator licensing lesson</a></p>`;$("#prout").scrollIntoView({block:"nearest"})};
}
PRX.push({k:"fs1",t:"Can we grow?",u:2,i:"chart",d:"Work out a firm's financial standing from its bank records and facilities, then advise how many lorries to apply for. New firm every time.",run:prFs});

// ===================== D. Public inquiry (three cases picked at random) =====================
const PRPIREP=t=>["Why should I find that you still have good repute as transport manager?",[[`Because the evidence shows real change: ${t}. I've done a refresher course, I'm offering undertakings to keep this going, and I can show the hours I spend on the job.`,3],["I've been doing this for 20 years without any trouble.",0],["If you think I should go, I'll resign.",0]]];
const PRPIV=[
 {co:"Northgate Haulage Ltd",lic:"8 lorries and 9 trailers",n:8,area:"North West of England",
  concerns:["An immediate prohibition, marked as a significant failure, for a brake imbalance on axle 3.","Your licence says inspections every 6 weeks; three lorries went 8 to 10 weeks.","No roller brake tests at inspections; driver defect reports only handed in when a fault was found.","No tachograph analysis for the last four months; two drivers' hours fixed penalties."],
  src:"a DVSA maintenance investigation",
  docs:[["pmi","PMI sheets for every lorry and trailer, last 15 months, including the late ones",1,"The commissioner asked for them. Leaving out the late ones would look like hiding the problem, which is far worse than the problem itself."],
  ["rbt","Roller brake test printouts from the last 3 months of inspections",1,"Direct evidence about the brake prohibition and what has changed."],
  ["ddr","Driver defect reports, including nil reports since they started",1,"Shows how defects are reported and fixed."],
  ["plan","Maintenance planner with every inspection booked for the next 12 months",1,"Evidence the late inspections won't happen again."],
  ["tacho","Tachograph analysis reports and signed driver debriefs for the last 3 months",1,"Shows the analysis has restarted and infringements are acted on."],
  ["bank","Company bank statements for the last 3 months",1,"Financial standing is always checked at a public inquiry."],
  ["audit","Independent compliance audit report and action plan, with progress so far",1,"Independent evidence carries far more weight than your own word."],
  ["tm","Your TM CPC certificate and a log of the hours and duties you do each week",1,"The commissioner will test whether you exercise continuous and effective management."],
  ["ref","Customer letter praising your on-time deliveries",0,"Nice to have, but the commissioner is looking at road safety and compliance, not service."],
  ["sav","Director's personal savings statement",0,"Not in the licence holder's name, so it can't support financial standing."],
  ["xmas","Photos from the company Christmas party",0,"Irrelevant. It fills the bundle and wastes the commissioner's time."],
  ["blame","Draft letter blaming the maintenance contractor for the late inspections",0,"The operator and transport manager are responsible for maintenance, even when it's contracted out. Blaming others counts against you."]],
  acts:[["rbt","Roller brake test at every safety inspection, for the next year",700,1],["dates","Book every inspection a year ahead and check the planner weekly",0,1],["nil","Introduce nil defect reporting and brief every driver",150,1],["tmc","Transport manager refresher course (2 days)",650,1],["bureau","Weekly tachograph analysis by a bureau, with written debriefs",450,1]],
  qs:[["Why were three lorries inspected at 8 to 10 weeks when your licence says 6?",[["That was my responsibility. There was no forward planner, so dates slipped when the garage was busy. Every inspection is now booked a year ahead, I check the planner weekly, and the audit confirms all lorries are on time.",3],["The garage kept cancelling, so it wasn't really our fault.",0],["Eight weeks is close enough, and our lorries are quite new.",0]]],
   ["Talk me through the brake prohibition.",[["We weren't brake testing at inspections, so the imbalance on axle 3 wasn't picked up. We now roller brake test at every inspection, and I read each report before the lorry is signed off.",3],["The driver should have noticed the lorry pulling to one side.",1],["I think DVSA's equipment may have been wrong that day.",0]]],
   ["How do you know your drivers report defects?",[["Drivers now hand in a report every day, even with nothing wrong. I check them daily, do spot checks on the lorries, and debrief drivers when a defect found at inspection should have been reported.",3],["They're experienced and they know to tell us.",0],["We've put a poster up in the drivers' room.",1]]],
   ["Your tachograph analysis stopped for four months. Why, and what now?",[["The person who did it left and I didn't cover it. That was my failing. A bureau now analyses every week, I debrief each infringement in writing, and the records are in the bundle.",3],["We were very busy and it slipped.",1],["The drivers know the rules, so it didn't really matter.",0]]],
   PRPIREP("the audit, the planner, brake tests, daily reports and weekly analysis")],
  und:"roller brake tests at every inspection, an independent audit in 6 months, and weekly tachograph analysis",cut:6,link:"enf"},
 {co:"Calder Freight Ltd",lic:"8 lorries and 8 trailers",n:8,area:"North East of England",
  concerns:["On three days, 9 lorries were in use against an authorisation of 8.","46 drivers' hours infringements in 3 months, including 6 daily rests of under 9 hours.","Driver cards not downloaded for up to 70 days, and one vehicle unit not downloaded for 5 months.","Two drivers given fixed penalties for driving without a driver card in the tachograph."],
  src:"a DVSA drivers' hours investigation",
  docs:[["ana","Weekly tachograph analysis reports and signed driver debriefs since the DVSA visit",1,"Shows infringements are now found and acted on."],
  ["dl","Download records: every card within 28 days and every vehicle unit within 90 days",1,"Those are the legal maximum intervals: shows the gap is closed."],
  ["veh","The vehicle list, with your variation application or proof the extra lorry has gone",1,"Using more lorries than authorised is an offence: show it can't happen again."],
  ["pol","Your drivers' hours policy and records of every driver's training on it",1,"Shows drivers know the rules and the firm's expectations."],
  ["sched","Your new planning rules, with realistic run times and breaks built in",1,"The operator must organise work so drivers can comply."],
  ["bank","Company bank statements for the last 3 months",1,"Financial standing is always checked at a public inquiry."],
  ["audit","Independent compliance audit report and action plan, with progress so far",1,"Independent evidence carries far more weight than your own word."],
  ["tm","Your TM CPC certificate and a log of the hours and duties you do each week",1,"The commissioner will test whether you exercise continuous and effective management."],
  ["ref","Customer letter praising your on-time deliveries",0,"On-time deliveries achieved by breaking the hours rules are part of the problem."],
  ["fuel","Telematics report showing your fuel savings this year",0,"Nothing to do with the concerns in the letter."],
  ["xmas","Photos from the company Christmas party",0,"Irrelevant. It fills the bundle and wastes the commissioner's time."],
  ["blame","Letter blaming the drivers for not taking their breaks",0,"The operator must organise drivers' work so they can comply. Blaming them counts against you."]],
  acts:[["bureau","Weekly tachograph analysis by a bureau, with written debriefs",450,1],["dlp","A download schedule with reminders: cards every 28 days, vehicle units every 90",0,1],["var","Apply to vary the licence to 9 lorries, or take the extra lorry off the road",257,1],["train","A drivers' hours refresher for every driver",900,1],["tmc","Transport manager refresher course (2 days)",650,1]],
  qs:[["On three days you ran 9 lorries on a licence for 8. Why?",[["I didn't check the authorisation when we hired an extra lorry for a busy week. That was my failing. We now check the list before any hire, and I've applied to vary the licence.",3],["It was only for a few days, so I didn't think it would matter.",0],["The hire company told us it would be fine to use it.",0]]],
   ["Why weren't driver cards downloaded for up to 70 days?",[["Nobody owned the job after our clerk left. Every card is now downloaded at least every 28 days and every vehicle unit every 90 days, with reminders, and the records are in the bundle.",3],["The drivers kept forgetting to bring their cards into the office.",1],["We download them when we get round to it, as we're very busy.",0]]],
   ["There were 46 infringements in three months. What has changed?",[["Weekly analysis by a bureau, a written debrief for every infringement, retraining, and planning that builds breaks into every run. Infringements are down by three-quarters.",3],["The drivers need to manage their own hours: they're professionals.",0],["We've told all the drivers to be more careful in future.",1]]],
   ["Two drivers drove without a card. How did that happen?",[["We weren't checking that cards were in use. The analysis now flags any missing driving records, and both drivers went through our disciplinary procedure.",3],["They'd left their cards at home and had urgent deliveries to make.",0],["I didn't know about it until DVSA told me.",0]]],
   PRPIREP("weekly analysis, downloads on time, the licence variation, retraining and the audit")],
  und:"weekly tachograph analysis by an independent bureau, downloads within the legal intervals, an audit in 6 months, and never more lorries than authorised",cut:6,link:"tacho"},
 {co:"Moorside Haulage Ltd",lic:"10 lorries and 10 trailers",n:10,area:"West Midlands",
  concerns:["When asked, the company couldn't show financial standing: its average balance over 3 months was well below the £48,500 needed for 10 lorries.","A new director joined 5 months ago and the traffic commissioner wasn't told.","The transport manager is external and says he spends about 4 hours a month on the licence.","Two lorries were 3 weeks late for safety inspections."],
  src:"a request for financial evidence and a DVSA visit",
  docs:[["bank","Company bank statements for the last 3 months, showing the new capital",1,"The core evidence for financial standing."],
  ["od","The bank's signed overdraft facility letter",1,"A formal written facility counts towards financial standing."],
  ["cap","Evidence the directors have paid new capital into the company account",1,"Money in the licence holder's name counts."],
  ["dir","Your notification of the new director, with his details",1,"Shows the change has now been reported."],
  ["tmc","The transport manager's written contract, with hours and duties",1,"Shows how continuous and effective management will work."],
  ["log","The transport manager's time log for the last 6 weeks",1,"Evidence of the hours actually spent on the job."],
  ["pmi","PMI planner and inspection records for every lorry",1,"Shows inspections are back on time."],
  ["audit","Independent compliance audit report and action plan",1,"Independent evidence carries far more weight than your own word."],
  ["sav","A director's personal savings statement",0,"Not in the licence holder's name, so it can't count unless it's paid into the company."],
  ["offer","A letter from the bank offering to lend more “if needed”",0,"An offer isn't a facility: only a formal written commitment counts."],
  ["val","A valuation of the 10 lorries at £520,000",0,"Lorries used on the licence can't count towards financial standing."],
  ["xmas","Photos from the company Christmas party",0,"Irrelevant. It fills the bundle and wastes the commissioner's time."]],
  acts:[["odx","Get the overdraft facility confirmed in writing by the bank",0,1],["notify","Notify the new director through the online licensing system",0,1],["tmh","A written contract for the transport manager: 2 days a week, duties listed",1200,1],["aud","An independent compliance audit, with an action plan",650,1],["plan","Book every inspection a year ahead and check the planner weekly",0,1]],
  qs:[["Why couldn't the company show financial standing?",[["We'd paid out too much while we grew. The directors have now paid £40,000 into the company account, and the bank has confirmed an overdraft facility in writing. The statements are in the bundle.",3],["We've got lorries worth over half a million pounds, so money isn't a problem.",0],["The directors have personal savings we can use if we ever need them.",0]]],
   ["Why didn't you tell us about the new director?",[["We didn't realise it had to be reported, but it should have been, within 28 days. It's done now, and I keep a list of changes we must report.",3],["He's only a minor shareholder, so it didn't seem important enough.",0],["Our accountant was meant to deal with it, so I left it to him.",1]]],
   ["You spend about 4 hours a month on this licence. How is that continuous and effective management?",[["It isn't enough, and I accept that. I now have a written contract for 2 days a week with the duties listed, and my time log is in the bundle.",3],["I can manage everything by email and phone from home.",0],["The drivers are experienced, so they don't need much from me.",0]]],
   ["Two lorries were three weeks late for inspection. Why?",[["I wasn't there enough to see the planner. Every inspection is now booked a year ahead, I check it weekly, and the audit confirms they're on time.",3],["The garage was very busy, so they couldn't fit us in.",0],["Three weeks late isn't much for lorries in good condition.",0]]],
   PRPIREP("the new capital and written facility, the director reported, a proper contract with a time log, and inspections on time")],
  und:"financial standing shown every quarter for a year, the transport manager working at least 2 days a week, and an audit in 6 months",cut:8,link:"olic"}];
const PRPIBAD=[["skip","Don't attend; send a written statement instead",0,0],["paint","Repaint the fleet in a smart new livery",3200,0],["telem","Fuel-saving telematics for every lorry",1800,0]];
let PRPIS={st:0,doc:{},act:{},ans:{},ord:null,v:-1,last:-1};
function prPiNew(){const v=pxDraw1("pi.v",PRPIV.map((x,i)=>[x.co,i]))[1];PRPIS={st:0,doc:{},act:{},ans:{},ord:null,v,last:v,do:null,ao:null}}
function prPi(){
 if(PRPIS.v<0)prPiNew();const S=PRPIS,V=PRPIV[S.v],P={docs:V.docs,acts:[...V.acts,...PRPIBAD],budget:3000,qs:V.qs},el=$("#v-practise");
 if(!S.ord)S.ord=P.qs.map(q=>PR2S(q[1].map((_,i)=>i)));if(!S.do)S.do=PR2S(P.docs.map((_,i)=>i));if(!S.ao)S.ao=PR2S(P.acts.map((_,i)=>i));
 window.__pra.pi1=()=>({docs:P.docs.filter(d=>d[2]).map(d=>d[0]),acts:V.acts.map(a=>a[0]),ans:P.qs.map(q=>q[1].findIndex(x=>x[1]===3))});
 const spent=P.acts.filter(a=>S.act[a[0]]).reduce((t,a)=>t+a[2],0);
 const steps=["The letter","The bundle","Before the hearing","The hearing","The decision"];
 let body="";
 if(S.st===0)body=`<div class="card pilet"><p class="small">Office of the Traffic Commissioner · ${V.area}</p><h2 class="h3 mt8">Call-up to a public inquiry</h2>
  <p class="small mt8" style="font-size:15px;line-height:1.6">${V.co} holds a standard national licence for <b>${V.lic}</b>. The traffic commissioner will hold a public inquiry in <b>6 weeks</b> to consider whether to take action against the licence under sections 26 and 27 of the Goods Vehicles (Licensing of Operators) Act 1995, and whether you, the transport manager, still have good repute and professional competence under Schedule 3.</p>
  <p class="small mt8" style="font-size:15px;line-height:1.6"><b>Matters of concern</b> from ${V.src}:</p>
  <ul class="small mt8" style="padding-left:18px;line-height:1.6">${V.concerns.map(c=>`<li>${c}</li>`).join("")}</ul>
  <p class="small mt8" style="font-size:15px;line-height:1.6">You must send your evidence by the date in the letter, before the hearing. The commissioner can take no action, give a warning, accept undertakings, or curtail, suspend or revoke the licence, and can find that a transport manager has lost good repute.</p>
  <button class="btn wide mt" type="button" data-pst="1">Build the evidence bundle${ic("arrow")}</button></div>`;
 else if(S.st===1)body=`<div class="card"><h2 class="h3">What goes in the bundle?</h2><p class="small mt8">Pick every document that should go to the commissioner. Leave out anything that doesn't help or would count against you.</p>
  <div class="fsl mt8">${S.do.map(i=>{const [k,t]=P.docs[i];return `<button type="button" class="prc fsi" data-pd="${k}" aria-pressed="${!!S.doc[k]}">${ic("doc")} ${esc(t)}</button>`}).join("")}</div>
  <button class="btn wide mt" type="button" data-pst="2">Send the bundle${ic("arrow")}</button></div>`;
 else if(S.st===2)body=`<div class="card"><h2 class="h3">Six weeks to the hearing</h2><p class="small mt8">You have a budget of <b>£${P.budget.toLocaleString()}</b>. Choose what to do before the hearing. The commissioner will want to see change that fixes the problems in the letter.</p>
  <div class="fsl mt8">${S.ao.map(i=>{const [k,t,c]=P.acts[i];return `<button type="button" class="prc fsi" data-pa="${k}" aria-pressed="${!!S.act[k]}">${esc(t)} <span class="small">· ${c?"£"+c.toLocaleString():"free"}</span></button>`}).join("")}</div>
  <p class="mt"><b>Spent: £${spent.toLocaleString()}</b> of £${P.budget.toLocaleString()}${spent>P.budget?` <span style="color:var(--red)">· over budget</span>`:""}</p>
  <button class="btn wide mt" type="button" data-pst="3"${spent>P.budget?" disabled":""}>Go to the hearing${ic("arrow")}</button></div>`;
 else if(S.st===3)body=`${S.act.skip?`<div class="card"><p class="small" style="font-size:15px;line-height:1.6">You sent a written statement instead of attending. The commissioner notes your absence: there's nobody to answer questions or explain the changes. The hearing goes ahead without you.</p><button class="btn wide mt" type="button" data-pst="4">See the decision${ic("arrow")}</button></div>`:
  `<div class="card"><h2 class="h3">The hearing</h2><p class="small mt8">The traffic commissioner asks you five questions. Choose your answer to each.</p></div>
  ${P.qs.map((q,i)=>`<div class="card"><p class="eyebrow">Traffic commissioner</p><p class="mt8" style="font-size:16px;font-weight:700">“${esc(q[0])}”</p><div class="fsl mt8">${S.ord[i].map(j=>`<button type="button" class="prc fsi" data-pq="${i}" data-v="${j}" aria-pressed="${S.ans[i]===j}">${esc(q[1][j][0])}</button>`).join("")}</div></div>`).join("")}
  <div class="card"><button class="btn wide" type="button" data-pst="4"${Object.keys(S.ans).length<P.qs.length?" disabled":""}>${Object.keys(S.ans).length<P.qs.length?"Answer every question":"Hear the decision"}${ic("arrow")}</button></div>`}`;
 else{const dk=P.docs.map(d=>(!!S.doc[d[0]])===!!d[2]),dS=dk.filter(Boolean).length/P.docs.length,good=P.acts.filter(a=>a[3]),aS=good.filter(a=>S.act[a[0]]).length/good.length,bad=P.acts.filter(a=>!a[3]&&S.act[a[0]]&&a[0]!=="skip").length;
  const qS=S.act.skip?0:P.qs.reduce((t,q,i)=>t+(S.ans[i]!=null?q[1][S.ans[i]][1]:0),0)/(P.qs.length*3);
  const sc=Math.max(0,Math.round((dS*30+aS*30+qS*40)-bad*3));prSave("pi1",sc);
  const tier=S.act.skip||sc<50?3:sc<70?2:sc<88?1:0;
  const out=[["Formal warning, undertakings accepted",`The commissioner accepts that the problems were serious, but the evidence shows they've been dealt with. The licence continues for ${V.n} lorries with undertakings: ${V.und}. Your repute as transport manager is tarnished, but not lost.`],
   ["Licence curtailed",`The commissioner finds the changes only partly made or explained. The licence is curtailed from ${V.n} to ${V.cut} lorries for 3 months, with undertakings. You keep your repute as transport manager, but with a formal warning that any repeat is likely to cost it.`],
   ["Licence suspended","The commissioner isn't satisfied that the problems are under control. The licence is suspended for 4 weeks and undertakings are imposed before it restarts. Your repute is badly damaged: a further failure would almost certainly mean losing it."],
   ["Licence revoked, repute lost","The commissioner finds the operator can't be trusted to comply. The licence is revoked, and you're found to have lost your good repute as transport manager, with a disqualification from acting as a TM until you prove your competence again."]][tier];
  body=`<div class="card pilet"><p class="eyebrow">Decision · illustrative</p><h2 class="h2 mt8">${out[0]}</h2><p class="small mt8" style="font-size:15px;line-height:1.6">${out[1]}</p><p class="mt"><span class="big">${sc}%</span> <span class="small">bundle ${Math.round(dS*100)}% · preparation ${Math.round(aS*100)}% · hearing ${Math.round(qS*100)}%</span></p></div>
  <div class="card"><h2 class="h3">The bundle</h2><ul class="nbck mt8">${P.docs.map((d,i)=>prRes(dk[i],`${d[2]?"Include":"Leave out"}: ${d[1]}`,esc(d[3]))).join("")}</ul></div>
  <div class="card"><h2 class="h3">Your preparation</h2><ul class="nbck mt8">${P.acts.map(a=>{const ch=!!S.act[a[0]],r=ch===!!a[3];return prRes(r,`${a[1]}${ch?" (you did this)":""}`,a[3]?"Tackles a problem in the letter: exactly what the commissioner wants to see.":a[0]==="skip"?"You must attend: the commissioner wants to hear from you and test your evidence. Not turning up nearly always goes badly.":"Doesn't address road safety or compliance, so it does nothing for the inquiry.")}).join("")}</ul></div>
  ${S.act.skip?"":`<div class="card"><h2 class="h3">Your answers</h2><ul class="nbck mt8">${P.qs.map((q,i)=>{const a=S.ans[i],best=q[1].findIndex(x=>x[1]===3),r=a===best;return prRes(r,q[0],r?"Honest, takes responsibility, and backed by evidence.":`Better: “${esc(q[1][best][0])}”`)}).join("")}</ul></div>`}
  <div class="card"><p class="small">Real decisions depend on all the facts and on the commissioner. This is a simulation to practise the principles: be honest, take responsibility, show evidence of change, and attend. <a href="#learn/enf">Enforcement lesson</a>${V.link!=="enf"?` · <a href="#learn/${V.link}">Topic lesson</a>`:""}</p><button class="btn ghost wide mt" type="button" id="pire">${ic("arrow")}Face another inquiry</button></div>`}
 el.innerHTML=`${BACK("practise/pr","Practicals")}<div class="stack mt8">${PHEAD("Public inquiry",`Practical · operator licensing and repute · ${V.co}`)}
 <div class="pisteps">${steps.map((t,i)=>`<span class="${i<S.st?"dn":i===S.st?"on":""}">${i+1}. ${t}</span>`).join("")}</div>${body}</div>`;
 el.querySelectorAll("[data-pst]").forEach(b=>b.onclick=()=>{S.st=+b.dataset.pst;prPi();scrollTo(0,0)});
 el.querySelectorAll("[data-pd]").forEach(b=>b.onclick=()=>{S.doc[b.dataset.pd]=!S.doc[b.dataset.pd];b.setAttribute("aria-pressed",!!S.doc[b.dataset.pd])});
 el.querySelectorAll("[data-pa]").forEach(b=>b.onclick=()=>{const y=scrollY;S.act[b.dataset.pa]=!S.act[b.dataset.pa];prPi();scrollTo(0,y)});
 el.querySelectorAll("[data-pq]").forEach(b=>b.onclick=()=>{const y=scrollY;S.ans[+b.dataset.pq]=+b.dataset.v;prPi();scrollTo(0,y)});
 const re=$("#pire");if(re)re.onclick=()=>{prPiNew();prPi();scrollTo(0,0)};
}
PRX.push({k:"pi1",t:"Public inquiry",u:2,i:"alert",d:"You've been called to a public inquiry. Build the evidence bundle, prepare in six weeks, face the traffic commissioner's questions and hear the decision. Five firms, five kinds of trouble.",run:prPi});


// ===================== E. NEBOSH hazard hunt =====================
const HZP=(x,y,o={})=>{const f=o.f?-1:1,sk=o.sk||"#f1c7a5",tr=o.tr||"#374151",top=o.vest===false?(o.shirt||"#60a5fa"):"#ffd400",T=(a,b)=>`${(x+a*f).toFixed(1)} ${(y+b).toFixed(1)}`;
 let legs,arms,torso,head;const p=o.p||"stand";
 if(p==="bend"){const hx=x,hy=y-14,sx=x+10.6*f,sy=y-21.5;legs=`<path d="M${T(-1.5,-14)}L${T(-3,0)}M${T(1.5,-14)}L${T(3,0)}" stroke="${tr}" stroke-width="3.4" stroke-linecap="round"/>`;
  torso=`<g transform="rotate(${58*f} ${hx} ${hy})"><rect x="${hx-4.5}" y="${hy-13}" width="9" height="14" rx="2.6" fill="${top}"/><path d="M${hx-4.5} ${hy-5}h9" stroke="#d6dae0" stroke-width="1.4"/><circle cx="${hx}" cy="${hy-17.6}" r="4.2" fill="${sk}"/><path d="M${hx-4.2} ${hy-18}q0-4.6 4.2-4.6t4.2 4.6q-2-1.8-4.2-1.8t-4.2 1.8z" fill="${o.hair||"#3b2f2f"}"/></g>`;
  head="";arms=`<path d="M${sx} ${sy}L${(x+13*f).toFixed(1)} ${y-7}M${(sx-1.5*f).toFixed(1)} ${sy+1}L${(x+10*f).toFixed(1)} ${y-6}" stroke="${sk}" stroke-width="2.2" stroke-linecap="round"/>`}
 else{const wl=p==="walk";legs=`<path d="M${T(-1.5,-14)}L${T(wl?-5:-2,0)}M${T(1.5,-14)}L${T(wl?5:2,0)}" stroke="${tr}" stroke-width="3.4" stroke-linecap="round"/>`;
  torso=`<rect x="${x-4.5}" y="${y-27}" width="9" height="14" rx="2.6" fill="${top}"/>${o.vest===false?"":`<path d="M${x-4.5} ${y-19}h9" stroke="#d6dae0" stroke-width="1.4"/>`}`;
  head=`<circle cx="${x}" cy="${y-31.2}" r="4.2" fill="${sk}"/><path d="M${x-4.2} ${y-31.6}q0-4.6 4.2-4.6t4.2 4.6q-2-1.8-4.2-1.8t-4.2 1.8z" fill="${o.hair||"#3b2f2f"}"/>`;
  arms=p==="arms"?`<path d="M${T(-4,-25)}L${T(-8,-38)}M${T(4,-25)}L${T(8,-38)}" stroke="${sk}" stroke-width="2.2" stroke-linecap="round"/>`
   :p==="smoke"?`<path d="M${T(-4,-24)}L${T(-5,-14)}M${T(4,-24)}L${T(7,-27)}L${T(3,-30)}" stroke="${sk}" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M${T(3,-30)}l${4*f} -1" stroke="#fff" stroke-width="1.1"/><circle cx="${x+7.2*f}" cy="${y-31.2}" r=".8" fill="#ef4444"/><path d="M${T(8,-33)}q${2*f} -3 0 -6t0 -6" stroke="#9ca3af" stroke-width=".8" fill="none"/>`
   :p==="reach"?`<path d="M${T(-4,-24)}L${T(-5,-14)}M${T(4,-25)}L${T(9,-35)}" stroke="${sk}" stroke-width="2.2" stroke-linecap="round"/>`
   :p==="work"?`<path d="M${T(-4,-24)}L${T(6,-18)}M${T(4,-24)}L${T(10,-20)}" stroke="${sk}" stroke-width="2.2" stroke-linecap="round"/>`
   :`<path d="M${T(-4,-24)}L${T(-5,-14)}M${T(4,-24)}L${T(5,-14)}" stroke="${sk}" stroke-width="2.2" stroke-linecap="round"/>`}
 return `<g>${legs}${arms}${torso}${head}${o.hat?`<path d="M${x-4.6} ${y-32.4}q0-5.4 4.6-5.4t4.6 5.4z" fill="${o.hat}"/>`:""}</g>`};
const HZFORK=(x,y,fy,o={})=>`<g><rect x="${x+14}" y="${y-22}" width="34" height="14" rx="3" fill="#f59e0b"/><rect x="${x+40}" y="${y-30}" width="14" height="22" rx="3" fill="#d97706"/><path d="M${x+16} ${y-22}V${y-44}h26V${y-22}" stroke="#374151" stroke-width="2" fill="none"/>
 <rect x="${x+6}" y="${Math.min(fy-34,y-60)}" width="4" height="${y-Math.min(fy-34,y-60)-4}" fill="#4b5563"/><rect x="${x+11}" y="${Math.min(fy-34,y-60)}" width="2.6" height="${y-Math.min(fy-34,y-60)-4}" fill="#6b7280"/>
 <path d="M${x+8} ${fy}h-22" stroke="#374151" stroke-width="2.4"/><rect x="${x+5}" y="${fy-10}" width="3" height="10" fill="#374151"/>
 <circle cx="${x+22}" cy="${y-4}" r="5.5" fill="#1f2937"/><circle cx="${x+44}" cy="${y-4}" r="5" fill="#1f2937"/><circle cx="${x+22}" cy="${y-4}" r="2" fill="#9ca3af"/><circle cx="${x+44}" cy="${y-4}" r="1.8" fill="#9ca3af"/>${o.blue?`<circle cx="${x+30}" cy="${y-46}" r="2" fill="#60a5fa"/>`:""}</g>`;
const HZPAL=(x,y,w,h,c)=>`<rect x="${x}" y="${y-2.4}" width="${w}" height="2.4" fill="#a16207"/><rect x="${x+1}" y="${y-2.4-h}" width="${w-2}" height="${h}" rx="1" fill="${c||"#c8a26b"}"/><path d="M${x+1} ${y-2.4-h/2}h${w-2}M${x+w/2} ${y-2.4-h}v${h}" stroke="#a47c48" stroke-width=".7"/>`;
const HZEXT=(x,y)=>`<g><rect x="${x-4}" y="${y-22}" width="8" height="5" rx="1" fill="#dc2626"/><rect x="${x-3.5}" y="${y-15}" width="7" height="15" rx="3" fill="#dc2626"/><rect x="${x-3.5}" y="${y-9}" width="7" height="2.2" fill="#111827"/><path d="M${x-2} ${y-15}q-4-2-3 -6" stroke="#111827" stroke-width="1.2" fill="none"/></g>`;
function hzYard(on){return `
 <rect width="520" height="250" fill="#dbeafe"/><rect y="200" width="520" height="50" fill="#cfd4da"/><path d="M0 200H520" stroke="#9ca3af" stroke-width="1"/>
 <path d="M0 228h520" stroke="#e5e7eb" stroke-width="1.4" stroke-dasharray="10 8"/>
 <rect x="0" y="62" width="152" height="138" fill="#e5e7eb"/><rect x="0" y="56" width="156" height="8" fill="#64748b"/>${[...Array(9)].map((_,i)=>`<path d="M${8+i*16} 66V198" stroke="#d1d5db" stroke-width="1"/>`).join("")}
 <rect x="8" y="76" width="40" height="18" rx="2" fill="#0d1b38"/><text x="28" y="88" text-anchor="middle" font-size="8" font-weight="800" fill="#ffcc00">DEPOT</text>
 ${on.dock?`<rect x="110" y="136" width="42" height="52" fill="#1f2937"/>`:`<rect x="110" y="136" width="42" height="52" fill="#9ca3af"/>${[0,1,2,3,4,5,6].map(i=>`<path d="M110 ${142+i*7}h42" stroke="#6b7280"/>`).join("")}`}<rect x="110" y="128" width="42" height="9" fill="#9ca3af"/><path d="M110 132h42" stroke="#6b7280"/><rect x="104" y="188" width="48" height="12" fill="#6b7280"/><rect x="146" y="186" width="10" height="3" fill="#ffd400"/>
 <rect x="22" y="148" width="22" height="40" fill="#15803d"/><rect x="40" y="166" width="2.4" height="5" fill="#e5e7eb"/><rect x="20" y="138" width="26" height="8" rx="1" fill="#16a34a"/><text x="33" y="144.6" text-anchor="middle" font-size="5.4" font-weight="800" fill="#fff">FIRE EXIT</text>
 ${on.exit?`${HZPAL(14,200,20,10)}${HZPAL(14,190,20,9,"#d4b483")}${HZPAL(30,200,22,12,"#cfa66e")}${HZPAL(32,188,18,9)}`:`<path d="M16 199l6-5M24 199l6-5M32 199l6-5M40 199l6-5" stroke="#facc15" stroke-width="2"/><text x="33" y="196" text-anchor="middle" font-size="4.6" font-weight="800" fill="#92400e">KEEP CLEAR</text>`}
 ${HZEXT(80,182)}<rect x="74" y="148" width="12" height="9" rx="1" fill="#dc2626"/><text x="80" y="154.6" text-anchor="middle" font-size="5" font-weight="800" fill="#fff">FIRE</text>
 ${on.dock?HZP(146,188,{f:1,p:"stand"}):""}
 <g transform="translate(196 143.6) scale(.95)">${PR2L("r26",{body:"box"})}</g>${on.rev?`<circle cx="198.6" cy="183" r="2.2" fill="#fff" stroke="#fde68a" stroke-width="1.4"/><path d="M190 172l-6 4 6 4M184 172l-6 4 6 4" stroke="#ef4444" stroke-width="1.6" fill="none"/><text x="187" y="166" text-anchor="middle" font-size="6" font-weight="800" fill="#ef4444">BEEP</text>
 ${HZP(176,200,{p:"walk",vest:false,shirt:"#94a3b8"})}`:`<circle cx="198.6" cy="183" r="2" fill="#9ca3af"/><rect x="180" y="186" width="7" height="10" rx="2" fill="#f97316"/><path d="M180 189h7" stroke="#fff" stroke-width="1.4"/>`}
 <rect x="440" y="150" width="72" height="5" fill="#94a3b8"/><rect x="446" y="155" width="4" height="45" fill="#94a3b8"/><rect x="502" y="155" width="4" height="45" fill="#94a3b8"/>
 <rect x="466" y="168" width="16" height="32" rx="2" fill="#16a34a"/><rect x="469" y="172" width="10" height="7" rx="1" fill="#d1fae5"/><path d="M482 178q8 2 6 14" stroke="#111827" stroke-width="1.6" fill="none"/><rect x="456" y="198" width="36" height="3" fill="#9ca3af"/>
 ${on.spill?`<ellipse cx="478" cy="207" rx="20" ry="3.6" fill="#7c6fd8" opacity=".55"/><ellipse cx="474" cy="206.4" rx="9" ry="1.4" fill="#f0abfc" opacity=".5"/>`:`<rect x="448" y="184" width="12" height="16" rx="2" fill="#facc15" stroke="#a16207"/><text x="454" y="194" text-anchor="middle" font-size="3.6" font-weight="800" fill="#7c2d12">SPILL</text>`}
 ${on.smoke?HZP(500,200,{p:"smoke",f:1,vest:false,shirt:"#f97316"}):HZP(500,200,{p:"stand",f:1})}
 <g><rect x="296" y="226" width="150" height="5" fill="#475569"/><rect x="306" y="231" width="3" height="12" fill="#6b7280"/><circle cx="412" cy="240" r="6" fill="#1f2937"/><circle cx="426" cy="240" r="6" fill="#1f2937"/><circle cx="440" cy="240" r="6" fill="#1f2937"/>
  <rect x="304" y="205" width="38" height="21" rx="1" fill="#a8a29e"/><rect x="344" y="208" width="44" height="18" rx="1" fill="#a3a3a3"/><rect x="390" y="203" width="52" height="23" rx="1" fill="#94a3b8"/>
  <path d="M304 205h52l6 4v17h-58z" fill="#2563eb" opacity=".88"/><path d="M356 205q8-10 12-14" stroke="#2563eb" stroke-width="3" fill="none" stroke-linecap="round"/></g>
 ${on.top?HZP(368,204,{p:"arms"}):`<path d="M330 205v21M370 205v21M410 203v23" stroke="#f59e0b" stroke-width="2"/>`}
 ${on.cyl?`<g>${[64,76].map(x=>`<rect x="${x}" y="218" width="10" height="27" rx="4.6" fill="#f59e0b"/><rect x="${x+3}" y="213" width="4" height="5" fill="#6b7280"/><rect x="${x+1.6}" y="211.6" width="6.8" height="2.2" rx="1" fill="#374151"/>`).join("")}
  <rect x="88" y="235" width="27" height="10" rx="4.6" fill="#f59e0b"/><rect x="115" y="238" width="5" height="4" fill="#6b7280"/><rect x="120" y="236.6" width="2.2" height="6.8" rx="1" fill="#374151"/></g>`:`<g>${[64,76,88].map(x=>`<rect x="${x}" y="218" width="10" height="27" rx="4.6" fill="#f59e0b"/><rect x="${x+3}" y="213" width="4" height="5" fill="#6b7280"/><rect x="${x+1.6}" y="211.6" width="6.8" height="2.2" rx="1" fill="#374151"/>`).join("")}<rect x="60" y="206" width="42" height="40" fill="none" stroke="#475569" stroke-width="1.6"/>${[66,72,78,84,90,96].map(x=>`<path d="M${x} 206v40" stroke="#475569" stroke-width=".7"/>`).join("")}<path d="M60 226h42" stroke="#111827" stroke-width="1.4"/></g>`}
 <path d="M136 238h70" stroke="#facc15" stroke-width="2"/><path d="M136 232h70" stroke="#facc15" stroke-width="2"/>${[136,159,182,206].map(x=>`<path d="M${x} 231v8" stroke="#facc15" stroke-width="2"/>`).join("")}
 ${HZP(168,248,{p:"walk",hat:"#fff"})}`}
function hzShed(on){return `
 <rect width="400" height="250" fill="#eef2f7"/><rect y="196" width="400" height="54" fill="#d6dbe2"/><path d="M0 196H400" stroke="#b8bfc9"/>
 <rect x="0" y="0" width="400" height="10" fill="#cbd5e1"/>${[60,160,260,360].map(x=>`<rect x="${x-14}" y="10" width="28" height="4" fill="#fde68a"/>`).join("")}
 <path d="M0 236h180M0 248h180" stroke="#facc15" stroke-width="2.4"/>
 ${[12,74,136].map((x,i)=>i===1&&on.rack?`<path d="M${x} 196V176l4-6l-3-6V40" stroke="#2563eb" stroke-width="4" fill="none"/>`:`<rect x="${x-2}" y="40" width="4" height="156" fill="#2563eb"/>`).join("")}${on.rack?"":`<rect x="66" y="182" width="16" height="14" rx="2" fill="#facc15" stroke="#a16207"/><path d="M68 186l12 6M68 192l12-6" stroke="#111827" stroke-width="1.2"/>`}
 ${[78,128,176].map(y=>`<rect x="12" y="${y}" width="124" height="4" fill="#f97316"/>`).join("")}
 ${HZPAL(16,78,54,22,"#c8a26b")}${HZPAL(80,78,52,16,"#d4b483")}${HZPAL(16,128,54,18)}${HZPAL(80,128,52,20,"#cfa66e")}${HZPAL(16,176,54,16,"#d4b483")}
 ${on.forks?`${HZFORK(162,240,112,{blue:1})}${HZPAL(140,112,28,0)}${HZP(152,109.6,{p:"reach"})}`:HZFORK(162,240,234,{blue:1})}
 ${on.lift?`${HZP(254,240,{p:"bend"})}<rect x="266" y="222" width="14" height="18" rx="2" fill="#2563eb"/><path d="M266 226h14M266 236h14" stroke="#1e40af"/>`:`${HZP(248,240,{p:"work"})}<rect x="258" y="214" width="14" height="18" rx="2" fill="#2563eb"/><path d="M258 218h14M258 228h14" stroke="#1e40af"/><path d="M256 236h20M256 212v24" stroke="#374151" stroke-width="2"/><circle cx="260" cy="238" r="2.6" fill="#111827"/><circle cx="273" cy="238" r="2.6" fill="#111827"/>`}
 <rect x="290" y="186" width="76" height="5" fill="#78716c"/><rect x="293" y="191" width="4" height="49" fill="#57534e"/><rect x="359" y="191" width="4" height="49" fill="#57534e"/>
 <rect x="304" y="174" width="24" height="12" rx="2" fill="#4b5563"/><circle cx="302" cy="176" r="8" fill="#9ca3af" stroke="#6b7280" stroke-width="1.2"/>${on.grind?`<path d="M296 182l-6 4M297 184l-4 7M299 185l-1 7" stroke="#fbbf24" stroke-width="1"/>`:`<path d="M292 178a10 10 0 0 1 20 0" stroke="#374151" stroke-width="3.2" fill="none"/><rect x="292" y="180" width="6" height="2" fill="#374151"/>`}
 ${HZP(304,240,{p:"work"})}${on.grind?"":`<rect x="300" y="207" width="9" height="3" rx="1.4" fill="#38bdf8"/>`}
 <rect x="342" y="172" width="9" height="14" rx="2" fill="#e5e7eb" stroke="#9ca3af"/><rect x="344" y="169" width="5" height="3" fill="#9ca3af"/>${on.bottle?`<path d="M347 186q1 3 0 5" stroke="#a3e635" stroke-width="1.4"/>`:`<rect x="343" y="176" width="7" height="6" fill="#fff" stroke="#dc2626" stroke-width=".6"/><path d="M346.5 177l2 2-2 2-2-2z" fill="none" stroke="#dc2626" stroke-width=".5"/>`}
 ${on.lead?`<rect x="236" y="120" width="12" height="9" rx="1.4" fill="#fff" stroke="#9ca3af"/><path d="M240 124.5h4M242 122.5v4" stroke="#6b7280"/><path d="M242 129V200q0 30 30 36h60" stroke="#111827" stroke-width="1.4" fill="none"/>
 <rect x="268" y="232" width="14" height="6" rx="1.4" fill="#f8fafc" stroke="#64748b"/><rect x="318" y="232" width="14" height="6" rx="1.4" fill="#f8fafc" stroke="#64748b"/><path d="M332 236q20 2 42-4" stroke="#111827" stroke-width="1.4" fill="none"/>`:`<rect x="378" y="198" width="12" height="9" rx="1.4" fill="#fff" stroke="#9ca3af"/><path d="M382 202.5h4M384 200.5v4" stroke="#6b7280"/><path d="M384 207v5" stroke="#111827" stroke-width="1.4"/>`}
 <rect x="372" y="212" width="24" height="28" rx="2" fill="#334155"/><rect x="376" y="217" width="16" height="7" rx="1" fill="#86efac"/>
 <rect x="200" y="34" width="20" height="16" rx="2" fill="#16a34a"/><path d="M210 37v10M205 42h10" stroke="#fff" stroke-width="2.6"/>
 ${HZEXT(220,196)}<rect x="214" y="160" width="12" height="9" rx="1" fill="#dc2626"/><text x="220" y="166.6" text-anchor="middle" font-size="5" font-weight="800" fill="#fff">FIRE</text>
 ${HZP(64,250,{p:"walk",hat:"#fff"})}
 <rect x="372" y="120" width="24" height="44" rx="2" fill="#fef3c7" stroke="#d97706"/><path d="M384 128l6 6-6 6-6-6z" fill="#fff" stroke="#dc2626" stroke-width="1.2"/><text x="384" y="156" text-anchor="middle" font-size="5" font-weight="800" fill="#92400e">COSHH</text>`}
// [id, scene, x, y, title, category, [best, weaker, weakest], why]
const HZH=[["rev","y",178,182,"Pedestrian walking behind a reversing lorry","Pedestrians and vehicles",["Keep people out of the reversing area: barriered walkways and a no-pedestrian zone at the docks","Hi-vis vests for everyone in the yard","A sign saying 'Beware reversing vehicles'"],"Separating people from vehicles removes the risk; hi-vis and signs rely on the driver seeing them."],
 ["dock","y",146,170,"Worker at an open dock edge with no lorry docked","Working at height",["Keep dock doors shut until a lorry is docked and restrained, with a barrier or interlock","Paint a yellow line along the edge","Tell staff to take care near the edge"],"A fall of over a metre onto concrete can kill. Physical prevention comes before warnings."],
 ["top","y",368,190,"Driver standing on top of the load to sheet it","Working at height",["Sheet from the ground or a gantry so nobody climbs on the load","Wear non-slip boots when climbing up","Only sheet when it isn't windy"],"Avoid work at height first; then prevent falls. Boots and weather rules don't stop a fall."],
 ["exit","y",33,180,"Fire exit blocked by pallets","Fire",["Clear the route now, mark a no-storage zone and check it every day","Put a sign on the pallets saying 'move in an emergency'","Tell staff to use the main door instead"],"Escape routes must be kept clear at all times. Daily checks keep it that way."],
 ["spill","y",478,206,"Diesel spill at the fuel pump","Slips and trips",["Contain and clean it now with a spill kit, then repair the leaking nozzle","Put a cone next to it","Leave it for the rain to wash away"],"Clean it up and stop the leak at source. Washing it away also pollutes drains."],
 ["cyl","y",92,232,"Gas cylinders loose, one lying on the ground","Fire",["Store cylinders upright in a secure, ventilated cage away from ignition sources","Lean them against the wall","Lay them all flat so they can't fall over"],"Loose cylinders fall and damage valves; gas leaks near ignition sources cause fires and explosions."],
 ["smoke","y",500,180,"Someone smoking next to the fuel pump","Fire",["No smoking near fuel and flammables, enforced, with a smoking area well away","An ashtray next to the pump","Only smoke when nobody is refuelling"],"Remove the ignition source. Diesel vapour and spills can catch fire."],
 ["forks","s",152,96,"Person standing on a pallet on raised forks","Load-handling equipment",["Never lift people on forks: use a MEWP or a purpose-built platform fixed to the truck","Use a pallet with sides","Lift them slowly"],"Forks aren't designed to carry people. A fall from that height can kill."],
 ["lead","s",300,236,"Extension leads plugged into each other, trailing across the floor","Electricity",["Fit a fixed socket by the charger, protected by an RCD, and remove the chained leads","Tape the leads down","Use one longer extension lead"],"Daisy-chained leads overheat and trailing cables are a trip hazard. A fixed supply removes both."],
 ["rack","s",76,180,"Damaged racking upright","Work equipment and machinery",["Unload the bay, take it out of use, get it repaired, and fit upright protectors","Put hazard tape around it","Only store light pallets in that bay"],"A damaged upright can collapse and bring the whole run down. Take it out of use until it's repaired."],
 ["lift","s",260,226,"Worker twisting to lift a heavy drum on his own","Manual handling",["Use a drum trolley or lifter so nobody lifts it by hand","Train him to bend his knees","Give him a back support belt"],"Avoid the manual handling first. Training helps, but doesn't remove the risk; belts aren't an effective control."],
 ["grind","s",298,180,"Bench grinder with no wheel guard, used without eye protection","Work equipment and machinery",["Refit the wheel guard and tool rest before use, and provide eye protection","Give him safety glasses only","Put a warning sign on the grinder"],"Guarding comes first; PPE as well, not instead."],
 ["bottle","s",346,178,"Unlabelled chemical bottle, leaking on the bench","Chemical and biological agents",["Find out what it is, label it, and store it in the COSHH cupboard with its safety data sheet","Put it on the floor out of the way","Smell it to find out what it is"],"You can't control a substance you can't identify. Never sniff unknown chemicals."]];
const HZD=[["ext1","y",80,168,"Fire extinguisher on its bracket, with a sign: that's how it should be."],["walk1","y",168,232,"Person walking inside a barriered walkway, wearing hi-vis: good practice."],["aid","s",210,42,"First-aid box, clearly signed: fine."],["ext2","s",220,182,"Extinguisher on its bracket with a sign: fine."],["walk2","s",64,232,"Pedestrian walkway marked on the floor, being used: fine."],["coshh","s",384,140,"Labelled COSHH cupboard: the right place for chemicals."]];
const HZSAFE={rev:["y",190,182,"Lorry parked with the engine off and a cone behind it: fine."],dock:["y",131,160,"Dock door shut while no lorry is docked: good."],top:["y",368,212,"Load strapped and sheeted from the ground, nobody on top: fine."],exit:["y",33,175,"Fire exit clear, with a keep-clear zone marked: good."],spill:["y",454,192,"Spill kit next to the pump, floor clean: good."],cyl:["y",82,228,"Cylinders upright and chained in a cage: good."],smoke:["y",500,180,"Driver waiting by the pump, not smoking: fine."],
 forks:["s",162,222,"Forklift parked with its forks lowered: fine."],lead:["s",384,206,"Charger plugged into a fixed socket: fine."],rack:["s",74,188,"Racking upright straight, with a protector at the base: good."],lift:["s",264,224,"Drum moved on a drum trolley: good."],grind:["s",302,176,"Grinder with its guard on, operator in goggles: fine."],bottle:["s",346,178,"Labelled bottle, lid on: fine."]};
const hzOn=()=>{const y=prShuf(HZH.filter(h=>h[1]==="y").map(h=>h[0])).slice(0,prRi(4,6)),sh=prShuf(HZH.filter(h=>h[1]==="s").map(h=>h[0])).slice(0,prRi(3,5));return Object.fromEntries([...y,...sh].map(k=>[k,1]))};
const HZA=()=>HZH.filter(h=>HZS.on[h[0]]),HZDA=()=>[...HZD,...Object.entries(HZSAFE).filter(([k])=>!HZS.on[k]).map(([k,v])=>["ok_"+k,...v])];
const HZS={sc:"y",found:{},fa:{},t0:null,ph:0,q:null,qa:{},on:null};
function prHz(){
 const S=HZS,el=$("#v-practise");if(!S.on)S.on=hzOn();const HA=HZA(),HD=HZDA();if(S.t0==null)S.t0=Date.now();
 window.__pra.hz1=()=>({hz:HA.map(h=>[h[0],h[1],h[2],h[3]]),dec:HD.map(d=>[d[0],d[1],d[2],d[3]])});const nF=Object.keys(S.found).length,nFA=Object.keys(S.fa).length;
 if(S.ph===0){const mark=HA.filter(h=>h[1]===S.sc&&S.found[h[0]]).map(h=>`<g class="hzm"><circle cx="${h[2]}" cy="${h[3]}" r="13"/><text x="${h[2]}" y="${h[3]+3.4}" text-anchor="middle">${HA.indexOf(h)+1}</text></g>`).join("")+HD.filter(d=>d[1]===S.sc&&S.fa[d[0]]).map(d=>`<g class="hzx"><circle cx="${d[2]}" cy="${d[3]}" r="11"/><path d="M${d[2]-4} ${d[3]-4}l8 8M${d[2]+4} ${d[3]-4}l-8 8"/></g>`).join("");
  el.innerHTML=`${BACK("practise/pr","Practicals")}<div class="stack mt8">${PHEAD("Hazard hunt","Practical · Workplace inspection")}
  <div class="card"><p class="small" style="font-size:15px;line-height:1.6">You're doing a safety inspection of a transport depot. There are <b>${HA.length} hazards</b> across the yard and the warehouse. Tap each one you spot. Careful: tapping something that's actually fine counts against you.</p></div>
  <div class="card"><div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center"><div class="segtabs" style="margin:0">${[["y","The yard"],["s","The warehouse"]].map(([k,t])=>`<button type="button" data-hs="${k}" aria-pressed="${S.sc===k}">${t} · ${HA.filter(h=>h[1]===k&&S.found[h[0]]).length}/${HA.filter(h=>h[1]===k).length}</button>`).join("")}</div><span class="tag" id="hzt"></span></div>
   <div class="hzw mt8"><svg class="hzsv ${S.sc}" viewBox="0 0 ${S.sc==="y"?520:400} 250" id="hzsv" role="img" aria-label="${S.sc==="y"?"The depot yard":"Inside the warehouse"}: tap the hazards">${S.sc==="y"?hzYard(S.on):hzShed(S.on)}${mark}</svg></div><p class="small mt8 hzsw">Swipe sideways to see the whole scene.</p>
   <p class="small mt8" id="hzmsg" aria-live="polite">${nF} found · ${nFA} false alarm${nFA===1?"":"s"}</p>
   ${HA.some(h=>S.found[h[0]])?`<ol class="hzl mt8">${HA.map((h,i)=>S.found[h[0]]?`<li value="${i+1}">${esc(h[4])}</li>`:"").join("")}</ol>`:""}</div>
  <div class="card"><button class="btn wide" type="button" id="hzdone">${ic("check")}I've finished the inspection</button><p class="small mt8">Next, you'll choose the right control for some of the hazards.</p></div></div>`;
  const tick=()=>{const e=$("#hzt");if(!e){clearInterval(S.tm);return}const s=Math.floor((Date.now()-S.t0)/1000);e.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`};clearInterval(S.tm);tick();S.tm=setInterval(tick,1000);
  el.querySelectorAll("[data-hs]").forEach(b=>b.onclick=()=>{const y=scrollY;S.sc=b.dataset.hs;prHz();scrollTo(0,y)});
  $("#hzsv").addEventListener("click",e=>{const sv=$("#hzsv"),pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const p=pt.matrixTransform(sv.getScreenCTM().inverse());
   const near=(a)=>a.filter(h=>h[1]===S.sc).map(h=>[h,Math.hypot(h[2]-p.x,h[3]-p.y)]).sort((a,b)=>a[1]-b[1])[0];
   const h=near(HA),d=near(HD),msg=$("#hzmsg"),keep=()=>{const sl=$(".hzw").scrollLeft,y=scrollY;prHz();$(".hzw").scrollLeft=sl;scrollTo(0,y)};
   if(h&&h[1]<=20&&(!d||h[1]<=d[1])){if(!S.found[h[0][0]]){S.found[h[0][0]]=1;keep();const m=$("#hzmsg");if(m)m.textContent=`Found: ${h[0][4]}.`}return}
   if(d&&d[1]<=16){if(!S.fa[d[0][0]]){S.fa[d[0][0]]=1;keep();const m=$("#hzmsg");if(m)m.textContent=`False alarm: ${d[0][4]}`}return}
   if(msg)msg.textContent="Nothing wrong there. Keep looking."});
  $("#hzdone").onclick=()=>{clearInterval(S.tm);S.time=Math.floor((Date.now()-S.t0)/1000);S.ph=1;const pool=HA.filter(h=>S.found[h[0]]),rest=HA.filter(h=>!S.found[h[0]]);S.q=PR2S(pool.length>=5?pool.slice():pool.concat(PR2S(rest.slice()).slice(0,5-pool.length))).slice(0,5).map(h=>({h,ord:PR2S([0,1,2])}));prHz();scrollTo(0,0)};
  return}
 if(S.ph===1){el.innerHTML=`${BACK("practise/pr","Practicals")}<div class="stack mt8">${PHEAD("Hazard hunt","Practical · choose the controls")}
  <div class="card"><p class="small" style="font-size:15px;line-height:1.6">For each hazard, choose the best control. Think about the hierarchy of control: eliminate, substitute, engineering, administrative, then PPE.</p></div>
  ${S.q.map((x,i)=>`<div class="card"><p class="eyebrow">${esc(x.h[5])}</p><p class="mt8" style="font-size:16px;font-weight:700">${esc(x.h[4])}</p><div class="fsl mt8">${x.ord.map(j=>`<button type="button" class="prc fsi" data-hq="${i}" data-v="${j}" aria-pressed="${S.qa[i]===j}">${esc(x.h[6][j])}</button>`).join("")}</div></div>`).join("")}
  <div class="card"><button class="btn wide" type="button" id="hzfin"${Object.keys(S.qa).length<S.q.length?" disabled":""}>${ic("check")}${Object.keys(S.qa).length<S.q.length?"Choose a control for each":"See my results"}</button></div></div>`;
  el.querySelectorAll("[data-hq]").forEach(b=>b.onclick=()=>{const y=scrollY;S.qa[+b.dataset.hq]=+b.dataset.v;prHz();scrollTo(0,y)});
  const f=$("#hzfin");if(f)f.onclick=()=>{S.ph=2;prHz();scrollTo(0,0)};return}
 const fnd=HA.filter(h=>S.found[h[0]]).length,qok=S.q.filter((x,i)=>S.qa[i]===0).length,tot=HA.length+S.q.length,ok=Math.max(0,fnd-nFA)+qok,sc=Math.round(ok/tot*100);prSave("hz1",sc);
 el.innerHTML=`${BACK("practise/pr","Practicals")}<div class="stack mt8">${PHEAD("Hazard hunt","Practical · results")}
 <div class="card"><p><span class="big">${sc}%</span> <span class="small">${fnd} of ${HA.length} hazards found · ${nFA} false alarm${nFA===1?"":"s"} · ${qok} of ${S.q.length} controls right · ${Math.floor(S.time/60)}:${String(S.time%60).padStart(2,"0")}</span></p></div>
 <div class="card"><h2 class="h3">The hazards</h2><ul class="nbck mt8">${HA.map((h,i)=>prRes(!!S.found[h[0]],`${i+1}. ${h[4]} (${h[1]==="y"?"yard":"warehouse"})`,`${esc(h[5])}. Best control: ${esc(h[6][0])}.`)).join("")}</ul></div>
 ${nFA?`<div class="card"><h2 class="h3">False alarms</h2><ul class="nbck mt8">${HD.filter(d=>S.fa[d[0]]).map(d=>prRes(false,"Not a hazard",esc(d[4]))).join("")}</ul></div>`:""}
 <div class="card"><h2 class="h3">Controls</h2><ul class="nbck mt8">${S.q.map((x,i)=>prRes(S.qa[i]===0,x.h[4],`${S.qa[i]===0?"Right":"Best answer: "+esc(x.h[6][0])}. ${esc(x.h[7])}`)).join("")}</ul></div>
 <div class="card"><p class="small">Good practice for your own risk assessment: record each hazard with who could be harmed and how, what's in place now, and what more is needed. <a href="#practise/ra">Open the risk assessment practice</a></p><button class="btn ghost wide mt" type="button" id="hzre">${ic("arrow")}Inspect a different day</button></div></div>`;
 $("#hzre").onclick=()=>{Object.assign(HZS,{sc:"y",found:{},fa:{},t0:null,ph:0,q:null,qa:{},on:null});prHz();scrollTo(0,0)};
}
PRX.push({k:"hz1",t:"Hazard hunt",u:11,i:"alert",d:"Inspect a transport depot: find the hazards in the yard and the warehouse, then pick the right controls. Different hazards every time.",run:prHz});
