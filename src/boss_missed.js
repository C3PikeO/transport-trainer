// ---------- v34 missed items: one phone message each morning for anything important left undone ----------
// bMissed() -> [{k key, t what, w why it matters, go [act,val,label], u urgent}]; items only count once they are
// overdue, or past a short grace period since they first appeared (G.msd.f). Reminded again every 3 days.
const BMSFROM="Things you've missed";
try{BORGAV.unshift([/^Things you've missed/,"alert","#c62828"])}catch(e){}
function bMsState(){G.msd=G.msd||{f:{},n:{}};G.msd.f=G.msd.f||{};G.msd.n=G.msd.n||{};return G.msd}
function bMsCalGo(x){const t=x.t;
 if(/VAT/.test(t))return["dgo","biz|VAT","Open VAT"];
 if(/Driver card|Vehicle unit/.test(t))return["dgo","office|Tachographs","Open Tachographs"];
 if(/DVLA|CPC|licence|ADR|card|medical|D4/i.test(t)&&!/Operator/.test(t))return["dgo","people|Qualifications","Open Qualifications"];
 if(/traffic commissioner/.test(t))return["dgo","office|Changes","Open Licence changes"];
 return["dgo","fleet|Due dates","Open Due dates"]}
function bMsCalWhy(t){
 if(/Safety inspection|Trailer safety/.test(t))return"Using it past its inspection is a maintenance lapse. DVSA and the traffic commissioner treat this seriously.";
 if(/annual test/i.test(t))return"Without a valid test it can't legally go on the road. A stop means a prohibition and OCRS points.";
 if(/calibration/.test(t))return"An out-of-date calibration is an offence and the tachograph records can't be trusted.";
 if(/LOLER/.test(t))return"The tail lift can't be used for work until it has been examined.";
 if(/Driver card/.test(t))return"Cards must be downloaded at least every 28 days. Missed downloads lose records you must keep.";
 if(/Vehicle unit/.test(t))return"The vehicle unit must be downloaded at least every 90 days.";
 if(/DVLA/.test(t))return"You must check drivers still hold the right licence. An unchecked ban means an unlicensed driver.";
 if(/VAT/.test(t))return"Late returns earn penalty points with HMRC, then fines.";
 if(/traffic commissioner/.test(t))return"Changes must be notified within 28 days or it counts against your repute.";
 return"This is a legal requirement for an operator."}
function bMissed(){if(!G||!G.veh)return[];const L=[],S=bMsState(),now=G.day,
 add=(k,g,t,w,go,u)=>{if(S.f[k]==null)S.f[k]=now;if(now-S.f[k]>=g)L.push({k,t,w,go,u:u?1:0})};
 // overdue dates (inspections, tests, downloads, checks, VAT, notifications)
 try{bCal().forEach(x=>{if(x.d>=now||!x.a&&!/traffic commissioner/.test(x.t))return;
  add("cal|"+x.t+"|"+x.w,0,`${x.t} · ${x.w}: overdue since ${bfds(x.d)}`,bMsCalWhy(x.t),bMsCalGo(x),/inspection|test|calibration|LOLER|DVLA/i.test(x.t))})}catch(e){}
 // open defects
 G.veh.forEach(v=>(v.faults||[]).forEach(f=>{if(f.hidden||f.fixed)return;const s=f.sev||1;
  add("def|"+v.id+"|"+f.txt,s>=3?0:s===2?1:5,`${v.reg}: ${f.txt} (reported ${bfds(f.day!=null?f.day:now)})`,
   s>=3?"This lorry must not be used until it's repaired.":s===2?"It needs fixing before the lorry goes out. Driving with it risks a prohibition.":"An advisory left too long turns into a real defect.",["dgo","fleet|Defects","Open Defects"],s>=2)}));
 // walkaround checks nobody did, not followed up
 try{for(let x=now-5;x<now;x++){const W=G.wc&&G.wc[x];if(!W)continue;G.veh.forEach(v=>{const r=W[v.id];if(r&&!r.ok&&!r.fu)
  add("wc|"+x+"|"+v.id,0,`No walkaround check for ${v.reg} on ${bfds(x)}${r.d?` (${r.d})`:""}`,"Follow it up with the driver. Three days without a follow-up counts as a lapse.",["dgo","fleet|Walkarounds","Open Walkarounds"],0)})}}catch(e){}
 // fines and notices
 (G.fines||[]).forEach(f=>{if(f.st!=="open")return;const left=f.due-now;
  add("fine|"+f.id,left<=7?0:3,`${f.k==="nip"?"Speeding notice":f.k==="cc"?"Congestion charge PCN":"Penalty charge"} for ${f.reg}: ${left<0?"past its deadline":left===0?"deadline today":`deadline ${bfds(f.due)}`}`,
   f.k==="nip"?"You must name the driver within 28 days, or face a £1,000 fine for failing to.":f.due14&&now<f.due14?`Pay or challenge by ${bfds(f.due14)} to keep the discount.`:"Unpaid charges go up.",["dgo","office|Fines","Open Fines"],left<=7)});
 // incidents not reported
 (G.incl||[]).forEach(L2=>{if(L2.ins===-1)add("ins|"+L2.id,1,`Incident on ${bfds(L2.day)} (${L2.reg||"lorry"}): not reported to your insurer`,"Insurers need to hear promptly. Late notice can void the cover for that claim.",["dgo","office|Incidents","Open Incidents"],1);
  if(L2.rid===-1)add("rid|"+L2.id,1,`Injury on ${bfds(L2.day)}: not reported under RIDDOR`,"Reportable injuries must go to HSE. Not reporting is an offence.",["dgo","office|Incidents","Open Incidents"],1)});
 // inductions and handbook
 if(G.trn){G.drv.filter(d=>!d.agency&&G.trn.ind&&G.trn.ind[d.id]===false).forEach(d=>add("ind|"+d.id,5,`${d.n} hasn't had an induction`,"New drivers without an induction make more mistakes and have more incidents. DVSA asks to see the records.",["dgo","people|Training records","Open Training records"],0));
  if(G.trn.hand==null&&now>=14)add("hand",0,"No driver handbook issued","Without your rules in writing, drivers slip on walkarounds and hours, and you can't show DVSA your system.",["dgo","people|Training records","Open Training records"],0)}
 // risk assessments, insurance, ICO, specified lorries
 try{if(bStaffN()>=5&&BRA.some(x=>G.ra[x[0]]==null||now-G.ra[x[0]]>365))add("ra",3,"Risk assessments aren't written up or are over a year old","With 5 or more staff they must be written down. An injury without them brings an HSE fee for intervention.",["dgo","office|Risk","Open Risk"],0)}catch(e){}
 if(G.insR!=null&&!G.insC&&G.insR-now<=7&&G.insR>=now)add("insr|"+G.insR,0,`Fleet insurance renews ${bfds(G.insR)} and you haven't shopped around`,"It will renew automatically at the insurer's new, higher price.",["dgo","office|Insurance","Open Insurance"],0);
 if(G.icoD!=null&&G.icoD-now<=7)add("ico|"+G.icoD,0,`ICO data protection fee ${G.icoD<now?"is overdue":`due ${bfds(G.icoD)}`}`,"You hold drivers' personal data, so the fee is a legal requirement.",["dgo","office|Data protection","Open Data protection"],0);
 G.veh.filter(v=>!v.spec).forEach(v=>add("spec|"+v.id,2,`${v.reg} isn't specified on your operator licence`,"Every lorry you use must be on the licence. Using one that isn't counts against you.",["dgo","office|Licence","Open Licence"],1));
 // CPC courses waiting for study time
 (G.cpcP||[]).forEach(p=>{const d=G.drv.find(x=>x.id===p.d);add("cpc|"+p.id,2,`Driver CPC course${d?` for ${d.n}`:""}: study not done yet`,"The hours only count once you've done 10 minutes of study in the training side.",["cpctr",p.id,"Start training"],0)});
 // public inquiry and DVSA visit
 if(G.pi&&G.pi.st!=="done"&&!G.pi.sent&&G.pi.due-now<=10)add("pi|"+G.pi.date,0,`Public inquiry evidence due ${bfds(G.pi.due)}`,"Evidence not sent in time weakens your case with the traffic commissioner.",["dgo","office|To do","Open Office"],1);
 if(G.mv&&G.mv.st==="booked"&&G.mv.date-now<=3)add("mv|"+G.mv.date,0,`DVSA maintenance investigation on ${bfds(G.mv.date)}`,"Get your inspection records, defect reports and repairs in order before they arrive.",["dgo","office|To do","Open Office"],1);
 // money owed, unchased
 (G.rec||[]).forEach(r=>{if(r.done||r.ch||r.lc)return;const od=now-r.due;if(od>=14)add("rec|"+r.id,0,`${r.c||r.txt} owes ${gmoney(r.amt)}: ${od} days overdue`,"Chase it, or claim late payment compensation. Cash in the bank keeps you above financial standing.",["dgo","biz|Owed","Open Money owed"],0)});
 // last week's tachograph records not analysed by Wednesday
 try{if(bDow(now)>=2&&!G.did.anal&&bLastWeekRecs().length)add("anal|"+bWeek(),0,"Last week's tachograph records haven't been checked","Analyse them and debrief drivers about any infringements. Unchecked records hide offences.",["dgo","office|Tachographs","Open Tachographs"],0)}catch(e){}
 // tidy memory of items that have gone
 const live=new Set(L.map(x=>x.k));Object.keys(S.f).forEach(k=>{if(!live.has(k)&&now-S.f[k]>60)delete S.f[k]});
 return L.sort((a,b)=>b.u-a.u)}
function bMissedSend(force){if(!G||G.msOff||!G.drv||!G.drv.length)return 0;const S=bMsState(),all=bMissed(),now=G.day;
 const due=all.filter(x=>force||!S.n[x.k]||now-S.n[x.k][0]>=3);if(!due.length)return 0;
 const items=due.slice(0,8).map(x=>{const n=S.n[x.k]?S.n[x.k][1]+1:1;S.n[x.k]=[now,n];return Object.assign({},x,{n})});
 Object.keys(S.n).forEach(k=>{if(!all.some(x=>x.k===k))delete S.n[k]});
 const more=due.length-items.length;
 bMsg(BMSFROM,`${items.length===1?"One thing needs":`${items.length} things need`} you:\n• `+items.map(x=>x.t).join("\n• ")+(more>0?`\n• and ${more} more`:""),{mis:items,more},"miss");return items.length}
const _bMorMs=bMorning;bMorning=function(){_bMorMs();try{bMissedSend()}catch(e){console.error(e)}};
// render: each item with why it matters and a button that goes to it; done items turn green
function bMsHTML(m){const live=new Set(bMissed().map(x=>x.k)),L=m.data.mis||[],open=L.filter(x=>live.has(x.k)).length;
 return `<div class="bmis"><p class="bmis-h">${open?`${open} of ${L.length} still need${open===1?"s":""} doing.`:"All sorted. Nice work."}</p>${L.map(x=>{const done=!live.has(x.k);
  return `<div class="bmi${done?" done":x.u?" urg":""}"><span class="bmi-i">${ic(done?"check":"alert")}</span><div class="bmi-t"><b>${esc(x.t)}</b>${done?`<small>Done</small>`:`<small>${esc(x.w)}${x.n>1?` <em>Reminder ${x.n}.</em>`:""}</small><button type="button" class="gmini bmi-go" data-a="${x.go[0]}" data-v="${esc(String(x.go[1]))}">${esc(x.go[2])}</button>`}</div></div>`}).join("")}
  ${m.data.more?`<p class="bmis-f">and ${m.data.more} more. They'll come in the next reminder.</p>`:""}<p class="bmis-f">Switch these off in Settings › Missed items.</p></div>`}
const _bRenMs=bRender;bRender=function(){_bRenMs.apply(this,arguments);try{if(!G||G.tab!=="phone")return;const els=document.querySelectorAll(".bphone > .bmsg");
 G.phone.forEach((m,i)=>{if(m.kind!=="miss"||!m.data||!els[i])return;const b=els[i].querySelector(".bbub");if(b&&!b.dataset.ms){b.dataset.ms=1;b.outerHTML=bMsHTML(m)}})}catch(e){console.error(e)}};
// settings switch + "check now"
const _bGrowMs=bGrow;bGrow=function(){const h=_bGrowMs();const tag='data-a="remset" data-v="0">Off</button></div></div>';const i=h.indexOf(tag);if(i<0)return h;const n=bMissed().length;
 return h.slice(0,i+tag.length)+`<div class="gform"><div class="gfh"><b>Missed items</b><small>A message each morning if something important has been left undone: overdue checks, defects, fines, reports, inductions and more. Each one has a button that takes you to it. Reminded again every 3 days until it's sorted.</small></div><div class="seg2"><button type="button" class="${G.msOff?"":"on"}" data-a="msset" data-v="1">On</button><button type="button" class="${G.msOff?"on":""}" data-a="msset" data-v="0">Off</button></div>${G.msOff?"":`<button type="button" class="btn line sm mt8" data-a="msnow">Check now${n?` (${n})`:""}</button>`}</div>`+h.slice(i+tag.length)};
const _bActMs=bActPlus;bActPlus=function(a,v){
 if(a==="msset"){G.msOff=v==="0"?1:0;bToast(G.msOff?"Missed-item messages off.":"Missed-item messages on.");bSave();bRender();return 1}
 if(a==="msnow"){const n=bMissedSend(1);document.querySelectorAll(".gsheet").forEach(x=>x.remove());if(n){G.tab="phone";bToast(`${n} missed item${n>1?"s":""} sent to your phone.`)}else bToast("Nothing missed. You're on top of it.");bSave();bRender();scrollTo(0,0);return 1}
 return _bActMs(a,v)};
try{Object.assign(window.__boss||{},{bMissed,bMissedSend})}catch(e){}
