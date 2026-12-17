// ---------- v27: defects workflow, paperwork that matters, driver weak spots (Mitchell: "build those") ----------
// 1. Defects: every open defect sits on its lorry's list with how serious it is and who can fix it. Small items
//    (bulbs, lamps, wiper blades, washer fluid, AdBlue, straps, reflectors, filler caps) can be done by a driver who has
//    had an induction, from the spares; the rest go to the garage, one at a time (Repair now) or all together in one
//    booked visit (garage kind "rep"). Every repair is signed off in the rectification record G.rect (kept 15 months).
// 2. Paperwork: no induction = -2 on driving, lorry care and rules, and more incidents; no handbook = -1 on rules and
//    lorry care; a toolbox talk gives the drivers who attended +1 on its subject for 90 days and halves the matching
//    incident (low bridges, load shift, theft); injuries with missing risk assessments (5+ staff) bring an HSE fee for
//    intervention (£188 an hour from 1 April 2026); DVSA's maintenance investigation and the inquiry bundle look at all of it.
// 3. Weak spots: each driver's record over 4 weeks (late starts, late deliveries, shortened breaks, scrapes, missed
//    faults, sick days, fuel) points at the attribute to coach, with a one-tap "Set focus" and progress since then.
const BDFDRV=/lamp|bulb|indicator|wiper|washer|filler cap|AdBlue|strap|reflector/i;
const bDfCost=f=>{const D=GDEF.find(x=>x[0]===f.txt);return D&&D[2]?D[2]:f.sev>=3?450:f.sev===2?250:60};
const bDfDrvOk=f=>BDFDRV.test(f.txt||"")&&(f.sev||2)<3;
const bDfPart=f=>Math.max(3,Math.round(bDfCost(f)*.35/5)*5||3);
const bInducted=d=>!!d&&!(G.trn&&G.trn.ind&&G.trn.ind[d.id]===false);
const bDfOpen=v=>(v.faults||[]).filter(f=>!f.fixed&&!f.hidden);
function bRect(reg,t,by,how){G.rect=(G.rect||[]).filter(r=>G.day-r.d<=455);G.rect.unshift({d:G.day,reg,t,by,how});G.rect=G.rect.slice(0,200)}
function bDfFixers(){return G.drv.filter(d=>!d.agency&&!d.sick&&!d.onhol&&!d.loc&&!d.off&&bInducted(d)&&!d.quit).sort((a,b)=>((b.at||{}).care||10)-((a.at||{}).care||10))}
function bDfSev(f){return f.sev>=3?["Off the road until fixed","bad"]:f.sev===2?["Fix before the lorry is used","warn"]:["Advisory: fix at the next visit",""]}
// the Defects page
function bDfHTML(){const L=G.veh.map(v=>({v,f:bDfOpen(v)})).filter(x=>x.f.length),fx=bDfFixers(),plan=G.phase==="plan",R=(G.rect||[]).filter(r=>G.day-r.d<=455);
 let h=`<h3 class="gh">Open defects</h3>`;
 if(!L.length)h+=`<div class="gform dfnone"><p class="small muted">No open defects. When a driver reports one on their walkaround check, it appears here with who can fix it.</p></div>`;
 L.forEach(({v,f})=>{const bk=bGbk().find(b=>!b.x&&!b.done&&b.v===v.id&&b.k==="rep"),gar=f.filter(x=>!bDfDrvOk(x)),est=Math.round(f.reduce((a,x)=>a+bDfCost(x),0)*.85);
  h+=`<div class="gform dfv"><div class="dfvh"><span class="dfvt">${typeof bLorry==="function"?bLorry(v.t,{u:.55,v}):""}</span><div><b>${esc(v.reg)}</b><small>${f.length} open defect${f.length>1?"s":""}${f.some(x=>x.sev>=2)?" · must be fixed before use":""}</small></div></div>
  ${f.map(x=>{const i=v.faults.indexOf(x),[sl,sc]=bDfSev(x),dok=bDfDrvOk(x),age=G.day-(x.day||G.day);return `<div class="dfr"><div class="dft"><b>${esc(x.txt)}</b><small><span class="gl ${sc}">${sl}</span> · reported ${age?age+" day"+(age>1?"s":"")+" ago":"today"}</small><small class="dfwho">${dok?`${ic("users")}A trained driver can fix this from the spares`:`${ic("wrench")}Garage job`}</small></div>
   ${plan?`<div class="dfb">${dok?`<button type="button" class="gmini" data-a="dfdrv" data-v="${v.id}:${i}" ${fx.length?"":"disabled"}>${fx.length?`Driver fix · £${bDfPart(x)}`:"No trained driver free"}</button>`:""}<button type="button" class="gmini" data-a="fix" data-v="${v.id}:${i}">Repair now · £${x.sev>=3?450:x.sev===2?250:60}</button></div>`:""}</div>`}).join("")}
  ${gar.length||f.length>1?`<div class="dfbk">${bk?`<span class="gdone">${ic("check")}Booked in for ${bfds(bk.day)}</span>`:`<button type="button" class="btn line sm" data-a="dfgar" data-v="${v.id}">${ic("cal")}Book all into the garage · about £${est}</button>`}</div>`:""}</div>`});
 if(L.length&&!fx.length)h+=`<p class="small muted">Only drivers who have had an induction can fix small defects. Inductions are in People › Licences and training.</p>`;
 h+=`<details class="glost dfrec"><summary>Repair records: ${R.length} signed off · kept 15 months</summary>${R.length?`<ul class="qsl">${R.slice(0,30).map(r=>`<li>${bfds(r.d)} · <b>${esc(r.reg)}</b>: ${esc(r.t)} · <span class="muted">${esc(r.how==="driver"?`fixed by ${r.by}, signed off`:`repaired by ${r.by}, signed off`)}</span></li>`).join("")}</ul>`:`<p class="small muted">Every repair is recorded here with who did it and the sign-off that the lorry is roadworthy. DVSA asks to see these.</p>`}</details>`;
 return h}
const _bChecksDf=bChecks;bChecks=function(){const h=_bChecksDf();try{const i=h.indexOf('<h3 class="gh">Open defects</h3>');if(i<0)return h;let j=h.indexOf('class="bwhy',i);j=j<0?h.length:h.lastIndexOf("<",j);return h.slice(0,i)+bDfHTML()+h.slice(j)}catch(e){console.error(e);return h}};
// the garage visit for defects
function bDfRepHTML(v){const f=bDfOpen(v),est=Math.round(f.reduce((a,x)=>a+bDfCost(x),0)*.85);
 return `<div class="gbkd">${f.length?`<b>${f.length} defect${f.length>1?"s":""} in one visit</b> · about £${est} (no call-out charge)`:"Nothing open right now: the garage will check it over."}</div>${f.length?`<ul class="dfgl">${f.map(x=>`<li><span class="gl ${bDfSev(x)[1]}">${x.sev>=3?"Off road":x.sev===2?"Before use":"Advisory"}</span>${esc(x.txt)}</li>`).join("")}</ul>`:""}${f.some(x=>x.sev>=2)?`<p class="small neg">Anything marked "before use" means the lorry shouldn't go out until it's fixed: book the first free day or repair it now.</p>`:""}`}
function bDfGarFix(v,b){const all=(v.faults||[]).filter(f=>!f.fixed);if(!all.length){v.hist.unshift({d:G.day,t:"Checked over at Westway: no defects"});return}
 let cost=0;all.forEach(f=>{cost+=bDfCost(f)*.85;v.hist.unshift({d:G.day,t:"Repaired: "+f.txt});bRect(v.reg,f.txt,BGAR.rep.n,"garage")});
 v.faults=v.faults.filter(f=>f.fixed);bPay(-Math.round(cost),`Defect repairs, ${v.reg} (${all.length} item${all.length>1?"s":""}, one visit)`,"maint");if(typeof bClearPn==="function")bClearPn(v);
 const found=all.filter(f=>f.hidden).length;bMsg(BGAR.rep.n,`${v.reg} is done: ${all.length} repair${all.length>1?"s":""}${found?`, including ${found} we found that hadn't been reported`:""}. Signed off as roadworthy.`,null,"info")}
// sign-off for the existing "Repair now" route and the walkaround message's garage answer
const _bActDf=bAct;bAct=function(a,v,el){try{
 if(a==="fix"&&v){const[vid,i]=String(v).split(":"),ve=bVeh(+vid),f=ve&&ve.faults[+i];if(f)bRect(ve.reg,f.txt,"Westway Commercials (call-out)","garage")}
 if(a==="dfdrv"){const[vid,i]=String(v).split(":"),ve=bVeh(+vid),f=ve&&ve.faults[+i],d=bDfFixers()[0];if(!ve||!f||!d)return;
  bPay(-bDfPart(f),`Parts: ${f.txt.toLowerCase()}, ${ve.reg}`,"maint");ve.faults.splice(+i,1);ve.hist.unshift({d:G.day,t:`Fixed by ${d.n}: ${f.txt}`});bRect(ve.reg,f.txt,d.n,"driver");
  if(typeof bClearPn==="function")bClearPn(ve);bToast(`${d.n} fixed it from the spares and signed the defect sheet.`);bSave();bRender();return}
 if(a==="dfgar"){bGSheet(+v,"rep");return}
}catch(e){console.error(e)}return _bActDf(a,v,el)};
// walkaround messages get a third answer: the driver fixes it
const _bMsgOptsDf=bMsgOpts;bMsgOpts=function(m){if(m&&m.kind==="def")return["Roadworthy: record it and carry on","Not roadworthy: get it repaired before it goes out","The driver fixes it from the spares and signs it off"];return _bMsgOptsDf(m)};
const _bMsgAnsDf=bMsgAns;bMsgAns=function(id,i){const m=G.phone.find(x=>x.id===id);
 if(m&&m.kind==="def"&&m.ans==null&&i===1){const r=_bMsgAnsDf(id,i);try{const D=GDEF[m.data.def],v=bVeh(m.data.v);if(D[1]==="fix"&&v)bRect(v.reg,D[0],"Westway Commercials","garage")}catch(e){}return r}
 if(!m||m.kind!=="def"||m.ans!=null||i!==2)return _bMsgAnsDf(id,i);
 m.ans=i;const D=GDEF[m.data.def],v=bVeh(m.data.v),d=G.drv.find(x=>x.n===m.from),fix=BDFDRV.test(D[0]),tr=bInducted(d);G.ddr=G.ddr||{ok:0,bad:0};(G.dfl=G.dfl||[]).push({d:G.day,reg:v?v.reg:"",t:D[0],fix:1});G.dfl=G.dfl.slice(-60);m.k="road";
 if(D[1]==="ok"){G.ddr.ok++;m.out=["mid","No need",`That doesn't affect roadworthiness, so there's nothing to fix before it goes out. Record it on the sheet and carry on. ${D[3]}`]}
 else if(fix&&tr){G.ddr.ok++;const part=Math.max(3,Math.round(D[2]*.35/5)*5||3);bPay(-part,`Parts: ${D[0].toLowerCase()}, ${v.reg}`,"maint");v.hist.unshift({d:G.day,t:`Fixed by ${m.from}: ${D[0]}`});bRect(v.reg,D[0],m.from,"driver");
  m.out=["ok","Correct",`A trained driver can do small items like bulbs, wiper blades, washer fluid and AdBlue from the spares, then sign the defect sheet to say it's fixed. Cheaper than a garage and no lost time. ${D[3]}`]}
 else if(fix){G.ddr.ok++;const ok=Math.random()<.6;if(ok){v.hist.unshift({d:G.day,t:`Fixed by ${m.from}: ${D[0]}`});bRect(v.reg,D[0],m.from,"driver")}else{v.faults.push({txt:D[0],sev:2,day:G.day,fixed:0,hidden:1})}
  m.out=["mid","Right idea, wrong person",`It's a driver-fixable item, but ${m.from} hasn't had an induction, so you can't be sure it's done properly${ok?"":" (and it wasn't)"}. Induct drivers before they repair anything.`]}
 else{G.ddr.bad++;G.miss.road=(G.miss.road||0)+1;v.faults.push({txt:D[0],sev:D[2]>=250?3:2,day:G.day,fixed:0});
  m.out=["bad","Not a driver job",`${D[0]} is a garage repair, not something a driver can safely fix from the spares. The lorry shouldn't go out until it's repaired. ${D[3]}`]}
 bSave();return m.out};
// ---------- 2. paperwork that matters ----------
const BTBTA={walk:"care",load:"care",bridge:"drv",phone:"drv",hours:"comp",fat:"stam",vru:"drv",clan:"care"};
function bEffX(d,k){if(!G||!G.trn||!d||d.agency)return 0;let x=0;
 if(G.trn.ind&&G.trn.ind[d.id]===false&&(k==="drv"||k==="care"||k==="comp"))x-=2;
 if(G.trn.hand==null&&G.day>14&&(k==="comp"||k==="care"))x-=1;
 let t=0;(G.trn.tbt||[]).forEach(r=>{if(G.day-r.day<=90&&BTBTA[r.k]===k&&(r.att||[]).includes(d.id))t++});return x+Math.min(2,t)}
const bTalked=(topic,d)=>((G.trn&&G.trn.tbt)||[]).some(r=>r.k===topic&&G.day-r.day<=90&&d&&(r.att||[]).includes(d.id));
const _bIncRollDf=bIncRoll;bIncRoll=function(trip){const d=bDrv(trip.d),n0=trip.ev.length;_bIncRollDf(trip);
 try{if(d&&!bInducted(d)&&Math.random()<.5)_bIncRollDf(trip);
  const cut={bridge:"bridge",shift:"load",theft:"clan",crash:"vru"};trip.ev=trip.ev.filter((e,i)=>i<n0||!(cut[e.k]&&bTalked(cut[e.k],d)&&Math.random()<.5))}catch(e){console.error(e)}};
const _bIncAnsDf=bIncAns;bIncAns=function(c,i,tr,d,v){const out=_bIncAnsDf.apply(this,arguments);
 try{if(c.k==="injury"&&typeof bStaffN==="function"&&bStaffN()>=5&&typeof BRA!=="undefined"&&BRA.some(r=>G.ra[r[0]]==null||G.day-G.ra[r[0]]>365)){const hrs=6,fee=hrs*188;
  bPay(-fee,`HSE fee for intervention: ${hrs} h at £188 (risk assessments missing)`,"fine");G.rep=Math.max(0,G.rep-.2);(G.lapse=G.lapse||[]).push({d:G.day,k:"ra",t:"Risk assessments missing at an HSE investigation"});
  bMsg("HSE inspector",`I've looked into the injury at the drop. With ${bStaffN()} staff you must have written risk assessments, and yours are missing or out of date. That's a material breach, so HSE recovers its costs: ${hrs} hours at £188, £${fee}. Please put them right.`,null,"info")}}catch(e){console.error(e)}return out};
// DVSA maintenance investigation and the inquiry bundle look at training and defect records too
const _bMVRunDf=bMVRun;bMVRun=function(){_bMVRunDf();try{const M=G.mv;if(!M||!M.sec)return;const W="SMUR",worst=(a,b)=>W.indexOf(a)>W.indexOf(b)?a:b,sec=M.sec,note=M.note;
 const noInd=G.drv.filter(d=>!d.agency&&!bInducted(d)).length,old=G.veh.reduce((a,v)=>a+bDfOpen(v).filter(f=>f.sev>=2&&G.day-(f.day||G.day)>7).length,0),rec=(G.rect||[]).filter(r=>G.day-r.d<=455).length;
 if(noInd){sec[4]=worst(sec[4],noInd>=2?"U":"M");note[4]=(note[4]?note[4]+" ":"")+`${noInd} driver${noInd>1?"s have":" has"} no induction record, so no evidence of walkaround training.`}
 if(old){sec[3]=worst(sec[3],old>=2?"U":"M");note[3]=(note[3]?note[3]+" ":"")+`${old} reported defect${old>1?"s":""} left unrepaired for over a week.`}
 if(rec)note[4]=(note[4]?note[4]+" ":"")+`${rec} repair${rec>1?"s":""} signed off on the defect records.`;
 const ov=sec.slice(0,13).reduce(worst,"S");M.ov=ov;if(ov==="U"||ov==="R"){sec[13]="pending";note[13]="Explanation required."}}catch(e){console.error(e)}};
const _bEvalDf=bEval;bEval=function(k){const r=_bEvalDf(k);try{if(k==="ddr"&&r&&r.L){const noInd=G.drv.filter(d=>!d.agency&&!bInducted(d)).length,rec=(G.rect||[]).filter(x=>G.day-x.d<=455).length,old=G.veh.reduce((a,v)=>a+bDfOpen(v).filter(f=>f.sev>=2&&G.day-(f.day||G.day)>7).length,0);
 r.L.push([!noInd,noInd?`${noInd} driver${noInd>1?"s have":" has"} no induction record.`:"Every driver has an induction record covering walkaround checks."]);
 if(rec)r.L.push([1,`${rec} repair${rec>1?"s":""} signed off as roadworthy in the defect records.`]);else if((G.dfl||[]).some(x=>x.fix))r.L.push([0,"Defects were repaired but no signed repair records are on file."]);
 if(old)r.L.push([0,`${old} defect${old>1?"s":""} left unrepaired for over a week.`]);
 if(G.trn&&G.trn.hand==null)r.L.push([0,"No driver handbook setting out the defect reporting rules."]);
 r.q=Math.max(0,Math.min(1,r.q-Math.min(.3,noInd*.1)-Math.min(.3,old*.1)-(G.trn&&G.trn.hand==null?.05:0)))}}catch(e){console.error(e)}return r};
// ---------- 3. driver weak spots ----------
const BWKW={time:(n,l)=>[n?`${n} late start${n>1?"s":""}`:"",l?`${l} late deliver${l>1?"ies":"y"}`:""],comp:n=>[`${n} shortened break${n>1?"s":""} on the tachograph`],drv:n=>[`${n} scrape${n>1?"s":""}`],care:n=>[`${n} fault${n>1?"s":""} missed on walkaround checks`],rel:n=>[`${n} sick day${n>1?"s":""}`]};
function bWeak(d){if(!d||!d.at||d.agency)return null;const ev=(d.ev||[]).filter(e=>G.day-e[0]<=28),c={},lt={};ev.forEach(e=>{if(e[1]==="lated")lt.time=(lt.time||0)+1;else c[e[1]]=(c[e[1]]||0)+1});
 const st=d.st||{},all=G.drv.filter(x=>x.st&&x.st.km>0),avgL=all.length?all.reduce((a,x)=>a+x.st.lit,0)/all.reduce((a,x)=>a+x.st.km,0)*100:null,fl=st.km>300?st.lit/st.km*100:null;
 let best=null;Object.keys(d.at).forEach(k=>{const v=bEff(d,k);let s=Math.max(0,12-v)*.8+(c[k]||0)*3+(lt[k]||0)*1.5;let why=[];
  if(BWKW[k])why=BWKW[k](c[k]||0,lt[k]||0).filter(Boolean).filter(t=>!/^0 /.test(t));if(!(c[k]||lt[k]))why=[];
  if(k==="eco"&&fl&&avgL&&fl>avgL*1.04){s+=3;why=[`fuel ${fl.toFixed(1)} l/100 km against the fleet's ${avgL.toFixed(1)}`]}
  if(!best||s>best.s)best={k,s,v,why}});
 if(!best||best.s<3)return null;const M=G.drv.filter(x=>x!==d&&!x.agency&&x.at&&!(G.feud||[]).some(f=>f.st!=="done"&&[f.a,f.b].includes(x.id)&&[f.a,f.b].includes(d.id))).sort((a,b)=>b.at[best.k]-a.at[best.k])[0];
 return Object.assign(best,{lab:BATS[best.k],ev:best.why.length?best.why.join(" and ")+" in the last 4 weeks":`${BATS[best.k]} is only ${best.v} out of 20`,men:M&&M.at[best.k]>=best.v+3?M:null})}
const _bProfXDf=bProfX;bProfX=function(d){let h=_bProfXDf(d);try{const w=bWeak(d),tp=d.tp||{},B=tp.base;
 const card=w?`<div class="pxwk"><span class="pxwi">${ic("target")}</span><div><small>Where ${esc(d.n)} is weak</small><b>${w.lab} · ${bEff(d,w.k)} out of 20</b><p>${esc(w.ev.charAt(0).toUpperCase()+w.ev.slice(1))}.</p><p class="small">Suggested: coach ${w.lab.toLowerCase()}${w.men?`, with ${esc(w.men.n)} (${w.men.at[w.k]}) as mentor`:""}${w.k==="eco"?", or book SAFED":w.k==="drv"?", or book defensive driving":""}.</p></div>${tp.foc===w.k?`<span class="gdone">${ic("check")}Focus set</span>`:`<button type="button" class="btn sm" data-fx="wkset" data-fv="${w.k}">Set focus</button>`}</div>`:`<div class="pxwk ok"><span class="pxwi">${ic("check")}</span><div><small>Where ${esc(d.n)} is weak</small><b>Nothing stands out</b><p>No pattern of lateness, slips or missed faults in the last 4 weeks.</p></div></div>`;
 const prog=tp.foc&&B&&B.k===tp.foc?`<p class="pxpg">Coaching ${BATS[tp.foc].toLowerCase()} since ${bfds(B.d0)}: ${d.at[tp.foc]>B.v?`<span class="pos">+${d.at[tp.foc]-B.v} so far</span>`:"no change yet (about 1 point every 2 months, faster with a strong mentor)"}</p>`:"";
 h=h.replace('<h3 class="gh">Training plan</h3>',card+'<h3 class="gh">Training plan</h3>');h=h.replace('<div class="pxf">',prog+'<div class="pxf">')}catch(e){console.error(e)}return h};
const _bProfXActDf=bProfXAct;bProfXAct=function(d,a,v,U){try{d.tp=d.tp||{foc:null,men:null};
 if(a==="wkset"){const w=bWeak(d);d.tp.foc=v;d.tp.men=w&&w.k===v&&w.men?w.men.id:d.tp.men;d.tp.base={k:v,v:d.at[v],d0:G.day};bSave();U.draw();return}
 if(a==="foc"){const r=_bProfXActDf(d,a,v,U);if(d.tp.foc&&(!d.tp.base||d.tp.base.k!==d.tp.foc)){d.tp.base={k:d.tp.foc,v:d.at[d.tp.foc],d0:G.day};bSave();U.draw()}return r}}catch(e){console.error(e)}return _bProfXActDf(d,a,v,U)};
// a short "weak spot" line on each row of the team table
const _bRenWk=bRender;bRender=function(){_bRenWk();if(typeof document==="undefined"||!G||G.stage==="setup")return;try{const el=bEl&&bEl();if(!el)return;
 el.querySelectorAll(".squad .sqr[data-v]").forEach(r=>{if(r.querySelector(".sqw"))return;const d=bDrv(+r.dataset.v),w=bWeak(d),n=r.querySelector(".sqn");if(!w||!n)return;const s=document.createElement("span");s.className="sqw";
  s.innerHTML=`${ic("target")}Work on ${esc(w.lab.toLowerCase())}${d.tp&&d.tp.foc===w.k?" · coaching":""}`;n.appendChild(s)})}catch(e){console.error(e)}};
try{Object.assign(window.__boss,{bMVRun,bEval,bWeak,bDfHTML,bEffX,bDfGarFix,bRect})}catch(e){}
