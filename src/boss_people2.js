// ---------- v23 people, deeper: contracts and negotiation, hidden personality, apprentices, health ----------
// Facts (checked Dec 2026, GOV.UK / Acas / apprenticeship service): apprentice rate £8.00 an hour from April 2026 (under 19, or 19+ in the
// first year; then the age rate: £10.85 at 18-20, £12.71 at 21+). LGV driver C+E apprenticeship, level 2: typically 13 months, funding band
// £8,000; for non-levy employers training is fully funded for apprentices under 25, and from 1 October 2026 there's a £2,000 hiring payment
// for apprentices aged 16-24 (paid in two halves, at day 90 and day 365). No employer National Insurance for apprentices under 25.
// Statutory Sick Pay from 6 April 2026: payable from the first day, £123.25 a week (or 80% of average weekly earnings if lower), up to 28 weeks.
// Not renewing a fixed-term contract counts as a dismissal; unfair dismissal qualifying period is 6 months from 1 January 2027.
// RIDDOR: work injuries that keep someone off normal duties for more than 7 days must be reported within 15 days.
// Drivers must tell DVLA about conditions such as obstructive sleep apnoea that affect driving; they can drive again once it's controlled.
const BSSP=123.25;
function bP2Mig(){if(!G||!G.drv)return;G.ctr=G.ctr||{ded:0};G.ctr.std=G.ctr.std||{type:"perm",guar:45,ot:1,na:0,sb:0};G.appc=G.appc||[];
 G.drv.forEach(d=>{if(d.agency)return;if(!d.ct)d.ct={type:"perm",guar:d.guar||45,ot:1,na:0,start:d.start||0,rev:(d.start||0)+365};if(!d.hp)bHpGen(d,d.full+"#"+d.id);d.hpr=d.hpr||{}})}
// ---------- hidden personality ----------
const BHP=[["cons","Consistency","Low: good days and bad days. High: the same driver every day."],["prof","Professionalism","High: keeps to the rules and checks even on a bad day."],["pres","Under pressure","Low: cracks when tired or when the day goes wrong."]];
function bHpGen(p,seed){const r=seed!=null?(n=>bAH(seed,"hp"+n)):(()=>Math.random()),b=i=>bClamp(5+r(i)*14+(p.tr==="steady"&&i===0?3:0)+(p.tr==="perfect"&&i===1?3:0)+(p.tr==="hothead"&&i===2?-4:0)+(p.tr==="oldschool"&&i===1?2:0));
 p.hp={cons:b(0),prof:b(1),pres:b(2)};p.hpr=p.hpr||{}}
const _bCandP2=bCand;bCand=function(day){const c=_bCandP2.apply(this,arguments);try{bHpGen(c);c.hpr={}}catch(e){}return c};
const _bHireP2=bHire;bHire=function(c,rate){const d=_bHireP2(c,rate);try{if(c.hp){d.hp=Object.assign({},c.hp);d.hpr=Object.assign({},c.hpr||{})}else bHpGen(d);const s=(G.ctr&&G.ctr.std)||{type:"perm",guar:45,ot:1,na:0};
 d.ct={type:c.ct?c.ct.type:s.type,guar:c.ct?c.ct.guar:s.guar,ot:c.ct?c.ct.ot:s.ot,na:c.ct?c.ct.na:s.na,start:G.day,rev:G.day+365};if(d.ct.type==="fixed")d.ct.end=G.day+365;d.guar=d.ct.guar;if(c.app)d.app={start:G.day,pot:c.pot,st:0,next:G.day+40}}catch(e){console.error(e)}return d};
function bHpReveal(d,k){if(!d.hp)return null;const L=BHP.map(x=>x[0]).filter(x=>!d.hpr[x]);if(!L.length)return null;const key=k&&L.includes(k)?k:gpick(L);d.hpr[key]=1;return key}
const bHpTxt=(k,v)=>k==="cons"?(v>=15?"very consistent":v>=10?"fairly consistent":"up and down"):k==="prof"?(v>=15?"very professional":v>=10?"professional":"cuts corners when nobody's looking"):(v>=15?"calm under pressure":v>=10?"copes with pressure":"struggles under pressure");
// ---------- contracts and negotiation ----------
const BCTO={guar:[40,45,48],ot:[[1,"Flat"],[1.25,"Time and a quarter"],[1.5,"Time and a half"]],na:[0,25,35,45],sb:[0,250,500,1000]};
const bPkgV=o=>o.rate*o.guar+o.rate*(o.ot-1)*5+o.na*1.2+o.sb/52+(o.type==="perm"?18:0);
const bPkgCost=o=>o.rate*o.guar+o.rate*o.ot*Math.max(0,50-o.guar)*.4+o.na*1.2;
function bNegWant(x){const p=x.p,isD=x.kind!=="hire";let w=(isD?Math.max(Math.min(p.want||p.rate,p.rate*1.06),p.rate*(p.rate>=bMktRate(p)+1.5?1.01:1.03)):p.want)*45+18;
 const av=p.at?Object.values(p.at).reduce((a,b)=>a+b,0)/8:11;if(!isD)w*=1+(av-11)*.008;
 const rep=G.pr?G.pr.rep:50;w*=rep>=70?.97:rep<40?1.04:1;if(isD){const t=p.trust==null?60:p.trust;w*=t>=70?.97:t<35?1.06:1;if(p.tr==="loyal")w*=.96}if(p.tr==="ambitious")w*=1.04;
 if(x.kind==="poach")w=Math.max(w,bPkgV({rate:x.rr,guar:45,ot:1.25,na:25,sb:0,type:"perm"})*(p.tr==="loyal"?.97:1));
 if(x.kind==="review"&&x.o){const cur=bPkgV(x.o),cap=(p.rate>=bMktRate(p)+1.5?.03:.06)*p.rate*(x.o.guar||45);w=Math.min(w,cur+cap)} // v32: annual reviews ask 3-6%, not 12-16%
 return w}
let NEG=null;
function bNegOpen(kind,p,extra){bP2Mig();const base=kind==="hire"?Object.assign({rate:+(p.want-.25).toFixed(2)},(G.ctr&&G.ctr.std)||{type:"perm",guar:45,ot:1,na:0,sb:0}):Object.assign({rate:p.rate,sb:0},p.ct||{type:"perm",guar:45,ot:1,na:0});
 NEG=Object.assign({kind,p,o:{rate:base.rate,guar:base.guar,ot:base.ot,na:base.na,type:base.type,sb:0},round:0,mood:1,msg:"",st:"open",max:p.tr==="hothead"?2:3},extra||{});NEG.w=bNegWant(NEG);
 if(typeof document==="undefined"||!document.body){for(let i=0;i<4&&NEG.st==="open";i++){bNegOffer();if(NEG.st==="open")NEG.o.rate=+(NEG.o.rate+(NEG.w-bPkgV(NEG.o))/NEG.o.guar+.05).toFixed(2)}const r=NEG;NEG=null;return r}const el=document.createElement("div");el.className="gsheet negsh";NEG.el=el;bNegDraw();
 el.addEventListener("click",e=>{const b=e.target.closest("button");if(e.target===el||(b&&b.dataset.x)){el.remove();NEG=null;bRender();return}if(!b||!NEG)return;const o=NEG.o;
  if(b.dataset.nr){o.rate=Math.max(8,+(o.rate+ +b.dataset.nr).toFixed(2))}else if(b.dataset.ng)o.guar=+b.dataset.ng;else if(b.dataset.no)o.ot=+b.dataset.no;else if(b.dataset.nn)o.na=+b.dataset.nn;else if(b.dataset.ns)o.sb=+b.dataset.ns;else if(b.dataset.nt)o.type=b.dataset.nt;
  else if(b.dataset.nof){bNegOffer();}else if(b.dataset.nw){bNegWalk("you")}else return;bNegDraw()});
 document.body.appendChild(el);setTimeout(()=>el.classList.add("on"),30)}
function bNegDraw(){const N=NEG;if(!N||!N.el)return;const p=N.p,o=N.o,isD=N.kind!=="hire",ttl={hire:"Contract offer",renew:"Contract renewal",review:"Annual pay review",poach:"Keep them: counter-offer"}[N.kind];
 const seg=(k,vals,cur,lab)=>`<div class="ngs">${vals.map(v=>{const val=Array.isArray(v)?v[0]:v,l=Array.isArray(v)?v[1]:lab(v);return `<button type="button" class="gmini${val===cur?" on":""}" data-${k}="${val}" aria-pressed="${val===cur}">${l}</button>`}).join("")}</div>`;
 const mood=N.mood>.7?["Interested","atg"]:N.mood>.35?["Wavering","atw"]:["Losing patience","atb"];
 N.el.innerHTML=`<div class="gsb"><div class="dph">${bAvH(p.n,1)}<div><b>${esc(p.full||p.n)}</b><small>${ttl}${isD?` · now £${p.rate.toFixed(2)}/h, ${p.ct?p.ct.guar:45} h guaranteed`:` · asked for £${p.want.toFixed(2)}/h`}${N.kind==="poach"?` · ${esc(N.rv)} offered £${N.rr.toFixed(2)}/h`:""}</small></div></div>
 ${N.st==="open"?`<div class="ngrow"><span>Pay per hour</span><div class="ngr"><button type="button" class="gmini" data-nr="-0.25" aria-label="Less pay">−</button><b>£${o.rate.toFixed(2)}</b><button type="button" class="gmini" data-nr="0.25" aria-label="More pay">+</button></div></div>
 <div class="ngrow"><span>Guaranteed hours a week</span>${seg("ng",BCTO.guar,o.guar,v=>v+" h")}</div>
 <div class="ngrow"><span>Overtime rate</span>${seg("no",BCTO.ot,o.ot)}</div>
 <div class="ngrow"><span>Night-out allowance</span>${seg("nn",BCTO.na,o.na,v=>v?"£"+v:"None")}</div>
 <div class="ngrow"><span>Contract</span>${seg("nt",[["perm","Permanent"],["fixed","12-month fixed term"]],o.type)}</div>
 <div class="ngrow"><span>${isD?"One-off bonus":"Signing bonus"}</span>${seg("ns",BCTO.sb,o.sb,v=>v?"£"+v.toLocaleString("en-GB"):"None")}</div>
 <div class="ngsum"><span>Costs you about <b>£${Math.round(bPkgCost(o)).toLocaleString("en-GB")}</b> a week${o.sb?` + £${o.sb} now`:""}</span><span class="${mood[1]}">Mood: ${mood[0]}${N.round?` · round ${N.round} of ${N.max}`:""}</span></div>`:""}
 ${N.msg?`<div class="gout ${N.st==="done"?"ok":N.st==="gone"?"bad":"mid"}"><p>${N.msg}</p></div>`:""}
 <p class="small muted">${o.rate<8||(p.age<21&&!p.app&&o.rate<10.85)||(p.age>=21&&!p.app&&o.rate<12.71)?"Below the legal minimum wage for their age: an offer like this is unlawful. ":""}Pay can't be tied to distance, speed or amount carried if it encourages breaking the hours rules. ${o.type==="fixed"?"Ending a fixed-term contract counts as a dismissal: you'll need a fair reason not to renew.":""}</p>
 <div class="grow2">${N.st==="open"?`<button type="button" class="btn ghost" data-nw="1">Walk away</button><button type="button" class="btn" data-nof="1">Make the offer</button>`:`<button type="button" class="btn" data-x="1">Close</button>`}</div></div>`}
function bNegOffer(){const N=NEG,o=N.o,p=N.p;if(o.rate<8){N.msg="That's below even the apprentice minimum wage. You can't offer it.";return}
 if(!p.app&&((p.age>=21&&o.rate<12.71)||(p.age<21&&o.rate<10.85))){N.msg="That's below the National Minimum Wage for their age. It would be unlawful.";return}
 N.round++;const V=bPkgV(o),r=V/N.w;
 if(r>=1||(r>=.97&&N.kind!=="hire"&&(p.trust||60)>=70)){bNegAgree();return}
 N.mood-=r<.88?.45:.25;if(N.round>=N.max||N.mood<=0){bNegWalk("them");return}
 const need=+(o.rate+(N.w-V)/o.guar+.04).toFixed(2),wantsPerm=o.type==="fixed"&&(p.tr!=="ambitious");
 N.msg=`${esc(p.n)}: "${gpick(["Not quite there.","I'd need a bit more than that.","Close, but no."])} ${wantsPerm?"I'd want a permanent contract, and ":""}£${(Math.ceil(need*20)/20).toFixed(2)} an hour on those terms would do it."`}
function bNegAgree(){const N=NEG,o=N.o,p=N.p;N.st="done";
 if(N.kind==="hire"){if(!G.ins.el){N.st="open";N.msg="You need employers' liability insurance before you employ anyone.";return}if(!p.chk||!p.chk.rtw){N.st="open";N.msg="Check their right to work first: it's a legal requirement.";return}if(!p.rtw){N.st="gone";N.msg="No right to work in the UK: you can't employ them.";return}
  p.ct={type:o.type,guar:o.guar,ot:o.ot,na:o.na};const d=bHire(p,o.rate);d.want=p.want;d.morale=74;if(o.sb)bPay(-o.sb,`Signing bonus, ${d.full}`,"wage");(G.cand||[]).splice(0,G.cand.length,...(G.cand||[]).filter(x=>x!==p));G.appc=(G.appc||[]).filter(x=>x!==p);
  N.msg=`${esc(p.n)} signed: £${o.rate.toFixed(2)}/h, ${o.guar} h guaranteed, ${o.type==="perm"?"permanent":"12-month fixed term"}.${d.seen==="Not checked"?" Do a DVLA check before they drive.":""} Give them a written statement of terms on day one.`}
 else{const d=p;d.rate=o.rate;d.guar=o.guar;d.ct=Object.assign(d.ct||{},{type:o.type,guar:o.guar,ot:o.ot,na:o.na,rev:G.day+365});if(o.type==="fixed")d.ct.end=G.day+365;else delete d.ct.end;d.raise=G.day;d.want=Math.max(d.want||0,o.rate);
  if(o.sb)bPay(-o.sb,`Bonus agreed with ${d.full}`,"wage");bMor(d,8);bTru(d,5);d.quit=N.kind==="poach"?null:d.quit;d.qasked=0;d.poachD=null;
  N.msg=`Agreed. ${esc(d.n)} is on £${o.rate.toFixed(2)}/h, ${o.guar} h guaranteed${o.type==="fixed"?", to "+bfds(d.ct.end):""}. Confirm changes to their terms in writing within a month.`}
 bSave()}
function bNegWalk(who){const N=NEG,p=N.p;N.st="gone";
 if(N.kind==="hire"){(G.cand||[]).splice(0,G.cand.length,...(G.cand||[]).filter(x=>x!==p));G.appc=(G.appc||[]).filter(x=>x!==p);N.msg=who==="them"?`${esc(p.n)} has taken another job.`:`You walked away. ${esc(p.n)} is off your list.`}
 else if(N.kind==="poach"){p.quit=bWorkAdd(G.day,5);N.msg=`${esc(p.n)} is joining ${esc(N.rv)}. They work a week's notice.`;if(G.pr)bPrNews(`${N.rv} poach a driver from ${G.co||"you"}`,-1)}
 else if(N.kind==="renew"){p.quit=p.ct.end;N.msg=`No new contract: ${esc(p.n)} leaves on ${bfds(p.ct.end)}.`}
 else{bMor(p,-10);bTru(p,-6);p.ct.rev=G.day+182;N.msg=`No deal. ${esc(p.n)}'s pay stays as it is, and they're not happy about it. They'll ask again in six months.`}
 bSave()}
function bCtDaily(){G.drv.forEach(d=>{if(d.agency||!d.ct||d.quit)return;const c=d.ct;
  if(c.type==="fixed"&&c.end&&c.end-G.day===21&&!c.warned){c.warned=1;bFMsg(d.n,`My contract ends on ${bfds(c.end)}. Are you keeping me on?`,"ctend",{d:d.id},["Open talks on a new contract","Let it run out"])}
  if(c.rev&&G.day>=c.rev&&!c.revAsk&&!d.app){c.revAsk=1;bFMsg(d.n,`It's been a year since my pay was looked at. Can we have my review?`,"rev",{d:d.id},["Sit down and negotiate","Give the standard 3%","Freeze my pay this year"])}})}
Object.assign(FMA,{
 ctend:(m,i)=>{const d=bDrv(m.data.d);m.k="emp";if(!d){m.out=["mid","They've left",""];return}if(i===0){m.out=["mid","Talks opened","Agree the terms in the contract sheet."];bNegOpen("renew",d)}
  else{d.quit=d.ct.end;const risk=G.day-d.start>=182;m.out=[risk?"bad":"mid","Contract ends",`Not renewing a fixed-term contract is a dismissal in law.${risk?" With over 6 months' service they can claim unfair dismissal if there's no fair reason.":""}`];if(risk&&Math.random()<.3){d.claimD=d.ct.end+30}}},
 rev:(m,i)=>{const d=bDrv(m.data.d);m.k="emp";if(!d){m.out=["mid","They've left",""];return}d.ct.revAsk=0;
  if(i===0){m.out=["mid","Talks opened","Agree terms in the pay review sheet."];bNegOpen("review",d)}
  else if(i===1){d.rate=+(d.rate*1.03).toFixed(2);d.raise=G.day;d.ct.rev=G.day+365;bMor(d,d.rate>=d.want?4:-2);m.out=["ok","3% given",`${d.n} is now on £${d.rate.toFixed(2)}/h.${d.rate<d.want?" Still below what they think they're worth.":""}`]}
  else{d.ct.rev=G.day+365;bMor(d,-12);bTru(d,-8);m.out=["bad","Pay frozen","Freezes are lawful, but with wages rising round you it's an invitation to rivals."]}},
 poach:(m,i)=>{const d=bDrv(m.data.d);m.k="emp";if(!d){m.out=["mid","They've left",""];return}
  if(i===0){m.out=["mid","Talks opened","Make your counter-offer in the sheet."];bNegOpen("poach",d,{rv:m.data.rv,rr:m.data.rr})}
  else{d.quit=bWorkAdd(G.day,5);m.out=["mid","Wished them well",`${d.n} works a week's notice and goes to ${m.data.rv}.`]}},
 app:(m,i)=>{m.out=["ok","Noted",""]},
 inj:(m,i)=>{const d=bDrv(m.data.d);m.k="staff";if(!d){m.out=["mid","They've left",""];return}const long=m.data.days>7;
  if(i===0){if(long){(G.incl=G.incl||[]).unshift({day:G.day,k:"injury",dn:d.n,id:G.nid++,ins:1,rid:1});m.out=["ok","Reported and supported","Over 7 days off after a work injury is RIDDOR-reportable within 15 days. Keeping in touch and a phased return get them back sooner."]}else{m.out=["mid","Reported","Under 7 days off doesn't need a RIDDOR report, but recording it in your accident book is still right."]};d.lta.until=Math.max(G.day+2,d.lta.until-2);bMor(d,5)}
  else if(i===1){d.lta.until=Math.max(G.day+2,d.lta.until-2);bMor(d,4);m.out=[long?"mid":"ok",long?"Supported, but not reported":"Good",long?"Over 7 days off after a work injury must be reported under RIDDOR within 15 days.":"Keeping in touch helps them back."]}
  else{d.lta.until+=3;bMor(d,-6);m.out=["bad","Left alone",`Silence feels like you don't care. ${long?"And it's RIDDOR-reportable: over 7 days off after a work injury.":""}`]}},
 osa:(m,i)=>{const d=bDrv(m.data.d);m.k="fat";if(!d){m.out=["mid","They've left",""];return}
  if(i===0){d.lta={k:"osa",until:G.day+gri(15,25)};d.osa=0;m.out=["ok","Right call","Excessive sleepiness can be obstructive sleep apnoea. The driver must tell DVLA, and can drive again once it's treated and controlled. A crash would have cost far more."]}
  else if(i===1){d.osa=1;m.out=["bad","Not enough","More breaks don't fix sleep apnoea. If they fall asleep at the wheel, you allowed someone unfit to drive."]}
  else{d.osa=1;m.out=["bad","Ignored","You had a warning about a driver's fitness. That would be very hard to defend after a crash."]}},
 ltsick:(m,i)=>{const d=bDrv(m.data.d);m.k="well";if(!d){m.out=["mid","They've left",""];return}
  if(i===0){bPay(-350,`Occupational health referral, ${d.full}`,"staff");d.lta.until=Math.max(G.day+3,Math.round(G.day+(d.lta.until-G.day)*.7));bMor(d,8);bTru(d,6);m.out=["ok","Referred","Occupational health advice on adjustments usually means a faster, safer return. Fit note needed after 7 days off."]}
  else if(i===1){bMor(d,4);m.out=["mid","Keeping in touch","Regular, reasonable contact helps. Agree how often with them."]}
  else{d.lta.until+=5;bMor(d,-8);bTru(d,-8);m.out=["bad","Left alone","People off with stress who hear nothing often don't come back."]}}});
// ---------- health (weekly) and absence ----------
function bHealthWeek(){G.drv.forEach(d=>{if(d.agency||d.lta||d.quit)return;const age=d.age||35;
  if(Math.random()<.004+(age>50?.003:0)+((d.fat||0)>=60?.003:0)){const n=gri(3,14);d.lta={k:"back",until:bWorkAdd(G.day,n)};bFMsg(d.n,`I've done my back in on the tail of a drop. The doctor's signed me off: about ${n} working days.`,"inj",{d:d.id,days:n},["Report it under RIDDOR if needed, keep in touch, plan a phased return","Keep in touch and plan a phased return","Wait for them to come back"]);return}
  if(age>=40&&!d.osaChk&&((d.fat||0)>=55||Math.random()<.002)&&Math.random()<.05){d.osaChk=1;const w=gpick(G.drv.filter(x=>x!==d&&!x.agency))||{n:"A colleague"};bFMsg(w.n,`Boss, ${d.n} keeps nodding off in the canteen and said they nearly dozed off on the motorway yesterday.`,"osa",{d:d.id},["Stop them driving, get them to their GP, remind them to tell DVLA","Let them carry on but take more breaks","Ignore it: they're an adult"]);return}
  if(d.morale<35&&(d.trust||60)<45&&Math.random()<.04){d.lta={k:"stress",until:bWorkAdd(G.day,gri(10,25))};bFMsg(d.n,`I'm signed off with stress. I don't know when I'll be back.`,"ltsick",{d:d.id},["Refer them to occupational health (£350) and keep in touch","Keep in touch yourself","Leave them alone until they're back"])}})}
function bHealthMorning(){G.drv.forEach(d=>{if(d.lta){if(G.day>=d.lta.until){const k=d.lta.k;d.lta=null;bMsg(d.n,k==="osa"?"I've been diagnosed and treated, DVLA's been told, and I'm cleared to drive again. I feel like a new person.":"I'm back today. Thanks for bearing with me.",null,"info")}else{d.sick=1;d.sdays=(d.sdays||0)+1;G.jobs.forEach(j=>{if(j.a&&j.a.d===d.id&&j.date===G.day&&j.leg!==2)j.a=null})}}
  if(d.osa&&!d.lta&&Math.random()<.04&&(G.trips||[]).length>=0){d.osa=0;d.lta={k:"osa",until:G.day+20};bPay(-2600,`Excess and recovery: ${d.n} fell asleep at the wheel and left the road`,"maint");G.rep=Math.max(0,G.rep-.5);G.ocrs+=6;(G.incl=G.incl||[]).unshift({day:G.day,k:"crash",dn:d.n,id:G.nid++,ins:1,rid:0});if(G.pr)bPrNews(`Lorry leaves the road after driver falls asleep`,-6);bMsg("Police",`${d.n} fell asleep at the wheel and left the road. Thankfully nobody was badly hurt. Questions will be asked about what you knew.`,null,"info")}
  if(d.claimD&&G.day>=d.claimD){d.claimD=null;bPay(-4000,`Unfair dismissal settlement (fixed-term not renewed), ${d.full}`,"staff");bMsg("Acas early conciliation",`${d.full} claimed unfair dismissal after their fixed-term contract wasn't renewed. Settled for £4,000.`,null,"info")}})}
// ---------- apprentices ----------
function bAppCand(){const c=bCand(G.day),wk=bWeek(),age=gri(18,24);c.id=G.nid++;c.age=age;c.yrs=0;c.claim="Apprentice";c.app=1;c.adr=0;c.rush=0;c.ref=1;c.rtw=1;c.chk={rtw:1};
 c.lic={photo:wk+gri(200,500),cats:[["B",wk+2000,"0"+gri(1,9)+"/20"+(2025-age+18+gri(0,3))]],pts:[]};c.cpch=0;c.cpcExp=wk+260;c.tc=wk+260;c.want=8;
 c.at={};BATT.forEach(([k])=>c.at[k]=gri(3,8));c.pot=gri(11,19);c.tr=gpick(["loyal","ambitious","team","steady","loyal"]);bHpGen(c);c.punc=4;return c}
function bAppWeek(){G.drv.forEach(d=>{if(!d.app||d.app.done||!d.at)return;const M=d.tp&&d.tp.men!=null?bDrv(d.tp.men):null;
  Object.keys(d.at).forEach(k=>{if(d.at[k]<d.app.pot&&Math.random()<.18+(M?.08:0)+(d.tp&&d.tp.foc===k?.15:0))d.at[k]=bClamp(d.at[k]+1)})})}
function bAppDaily(){G.drv.forEach(d=>{const A=d.app;if(!A||A.done)return;const t=G.day-A.start;
  if(bDow(G.day)===2&&t>0&&Math.floor(t/7)%2===0){d.off=1;G.jobs.forEach(j=>{if(j.a&&j.a.d===d.id&&j.date===G.day)j.a=null})}
  if(t===90&&!A.p1){A.p1=1;bPay(1000,`Apprenticeship hiring payment (1 of 2), ${d.full}`,"other")}
  if(G.day>=A.next){const stage=A.st;const pass=Math.random()<.55+d.at.drv*.02+(d.tp&&d.tp.men!=null?.08:0);
   if(stage===0){A.st=1;A.next=A.start+110;bMsg(d.n,"Passed my LGV theory tests and hazard perception! Practical training next.",null,"info")}
   else if(stage===1){if(pass){A.st=2;A.next=A.start+250;d.lic.cats.push(["C",bWeek()+260,bDate(G.day).toLocaleDateString("en-GB")]);if(d.seen!=="Not checked")d.seen="C";bMsg(d.n,"Passed my Category C test! I can drive the rigids now.",null,"info");bXP(30)}else{A.next=G.day+21;bMsg(d.n,"Failed my Category C test on a minor or two too many. Retest in three weeks.",null,"info")}}
   else if(stage===2){if(pass){A.st=3;A.next=A.start+380;d.lic.cats.push(["CE",bWeek()+260,bDate(G.day).toLocaleDateString("en-GB")]);if(d.seen!=="Not checked")d.seen="C+E";bMsg(d.n,"Passed my C+E test! Artics next.",null,"info");bXP(30)}else{A.next=G.day+21;bMsg(d.n,"Didn't pass the C+E test this time: reversing let me down. Retest booked.",null,"info")}}
   else if(stage===3){A.done=1;A.st=4;bPay(1000,`Apprenticeship hiring payment (2 of 2), ${d.full}`,"other");d.app.done=1;const min=d.age>=21?12.71:10.85;if(d.rate<min){d.rate=min}bMor(d,10);if((d.trust||60)>=60&&Math.random()<.6)d.tr="loyal";bXP(80);bMsg(d.n,`End-point assessment passed: I'm a qualified LGV driver! Thanks for taking a chance on me.${d.rate===min?" My pay has gone up to the minimum wage for my age.":""}`,null,"info");if(G.pr)bPrNews(`${G.co||"Local haulier"} apprentice qualifies as an LGV driver`,4)}}})}
const _bVFP2=bVehFits;bVehFits=function(v,jobs,d){if(d&&d.app&&!d.app.done&&!bCan(d,BV[v.t].cat==="CE"?"CE":"C"))return`${d.n} is an apprentice: no ${BV[v.t].cat==="CE"?"C+E":"Category C"} licence yet`;if(d&&d.lta)return`${d.n} is off sick`;return _bVFP2(v,jobs,d)};
const _bDSP2=bDrvStatus;bDrvStatus=function(d){if(d&&d.lta)return[d.lta.k==="osa"?"Off: medical":d.lta.k==="back"?"Off: injury":"Off sick","r"];if(d&&d.app&&d.off&&!d.onhol&&!d.gar)return["Apprentice training day","p"];return _bDSP2(d)};
// ---------- engine hooks ----------
const _bMorP2=bMorning;bMorning=function(){_bMorP2();try{bP2Mig();bHealthMorning();bAppDaily();bCtDaily();G.drv.forEach(d=>{if(d.hp){const k=d.hp.cons>=15?0:d.hp.cons>=10?1:2;d.dfo=k?gri(-k,k):0}});
 G.drv.forEach(d=>{if(d.hp&&d.hpr&&!d.hpr.cons&&G.day-d.start>=56)d.hpr.cons=1});if(typeof bFMFlush==="function")bFMFlush()}catch(e){console.error(e)}};
const _bWkP2=bWeekClose;bWeekClose=function(){const pre=G.drv.map(d=>({d,h:d.wk.dr+d.wk.wo,ni:G.ea}));const r=_bWkP2.apply(this,arguments);try{bP2Mig();
 let ot=0,adj=0;pre.forEach(({d,h})=>{if(d.agency||!d.ct)return;if(d.ct.ot>1&&h>d.ct.guar)ot+=(h-d.ct.guar)*d.rate*(d.ct.ot-1);
  const sd=d.sdays||0;d.sdays=0;if(sd&&!(G.pol&&G.pol.sick==="full"&&sd<=20)){adj+=Math.max(0,(d.guar*d.rate-BSSP)/5)*Math.min(5,sd)}});
 if(ot)bPay(-ot,"Overtime premium (contract rates)","wage");if(adj)bPay(adj,"Sick days paid at Statutory Sick Pay (£123.25 a week) instead of full pay","wage");
 if((G.ea||0)<=0){const ap=G.drv.filter(d=>d.app&&(d.age||30)<25);const rel=ap.reduce((a,d)=>a+Math.max(0,d.guar*d.rate-96.15)*.15,0);if(rel)bPay(rel,"No employer's NI for apprentices under 25","onc")}
 bHealthWeek();bAppWeek()}catch(e){console.error(e)}return r};
const _bEndP2=bEndDay;bEndDay=function(){const pre=(G.trips||[]).map(t=>t.d);const r=_bEndP2.apply(this,arguments);try{pre.forEach(id=>{const d=bDrv(id);if(d&&d.loc&&d.ct&&d.ct.na)bPay(-d.ct.na,`Night-out allowance, ${d.n}`,"wage")})}catch(e){}return r};
// ---------- UI: profile extras, recruiting extras ----------
function bP2Prof(d){bP2Mig();const c=d.ct||{};
 return `<h3 class="gh">Contract</h3><div class="pxl"><div class="pxr"><b>${c.type==="fixed"?"Fixed term to "+bfds(c.end):"Permanent"}</b><small>${c.guar||45} h guaranteed</small></div><div class="pxr"><b>Overtime ${c.ot>1?(c.ot===1.5?"time and a half":"time and a quarter"):"at the flat rate"}</b><small>${c.na?"£"+c.na+" a night out":"No night allowance"}</small></div><div class="pxr"><b>Next pay review</b><small>${bfds(c.rev||G.day+365)}</small></div></div>
 ${d.app?`<h3 class="gh">Apprenticeship</h3><div class="appst">${["Theory tests","Category C","C+E","End-point assessment"].map((s,i)=>`<span class="${d.app.st>i?"done":d.app.st===i?"now":""}">${s}</span>`).join("")}</div><p class="small muted">${d.app.done?"Qualified.":`Next step about ${bfds(d.app.next)}. Off-the-job training every other Wednesday.`}</p>`:""}
 <h3 class="gh">Personality</h3><div class="pxl">${BHP.map(([k,n,w])=>`<div class="pxr" title="${esc(w)}"><b>${n}</b><small>${d.hpr&&d.hpr[k]?esc(bHpTxt(k,d.hp[k])):"Unknown: a 1-to-1 or time will tell"}</small></div>`).join("")}</div>
 ${d.lta?`<p class="small atb">Off until about ${bfds(d.lta.until)} (${d.lta.k==="osa"?"medical":d.lta.k==="back"?"injury":"sickness"}).</p>`:""}`}
const _bProfXP2=bProfX;bProfX=function(d){let h=_bProfXP2(d);try{const x=bP2Prof(d);h=h.replace('<h3 class="gh">Training plan</h3>',x+'<h3 class="gh">Training plan</h3>');h=h.replace('<h3 class="gh">Talk</h3>','<h3 class="gh">Talk</h3><button type="button" class="btn line sm" data-fx="neg" data-fv="1">Renegotiate contract</button>')}catch(e){console.error(e)}return h};
const _bProfXActP2=bProfXAct;bProfXAct=function(d,a,v,U){if(a==="neg"){U.el.remove();bNegOpen("review",d);return}return _bProfXActP2(d,a,v,U)};
// 1-to-1s reveal personality
const _bCaP2=bCaMorning;bCaMorning=function(){const today=(G.cact||[]).filter(a=>a.day===G.day&&a.k==="121");_bCaP2();try{today.forEach(a=>{const d=bDrv(a.d);if(!d)return;const k=bHpReveal(d);if(k)bMsg(d.n,`(From the 1-to-1) You've got a better feel for ${d.n}: ${bHpTxt(k,d.hp[k])}.`,null,"info")})}catch(e){}};
function bAppHTML(){const L=G.appc||[];return `<h3 class="gh">Apprentices</h3><div class="gform appc"><div class="gfh"><b>Apprentices</b><small>LGV driver C+E, level 2: about 13 months</small></div>
 <p class="small muted">Training is fully funded for apprentices under 25 at firms that don't pay the levy, there's a £2,000 hiring payment (half at 90 days, half at a year), and no employer's NI under 25. They start on a car licence: they can't drive a lorry until they pass. Minimum £8.00 an hour in year one.</p>
 ${L.length?L.map((c,i)=>`<div class="stfk"><div><b>${esc(c.full)}, ${c.age}</b><small>${esc(bTrait(c.tr)[1])} · potential ${c.punc?`${Math.max(1,c.pot-c.punc)}–${Math.min(20,c.pot+c.punc)}`:c.pot}</small></div><div class="stfb">${c.punc?`<button type="button" class="gmini" data-a="appint" data-v="${i}">Interview</button>`:""}<button type="button" class="gmini" data-a="apphire" data-v="${i}">Take on</button></div></div>`).join("")
  :`<button type="button" class="btn line sm" data-a="appad">Advertise on Find an apprenticeship · free</button>`}</div>`}
const _bGrowP2=bGrow;bGrow=function(){let h=_bGrowP2();if(!G||G.stage!=="run")return h;try{bP2Mig();const j=h.indexOf('<h3 class="gh">Agency drivers');const x=bAppHTML();h=j>=0?h.slice(0,j)+x+h.slice(j):h+x}catch(e){console.error(e)}return h};
const _bRecP2=bRecruit;bRecruit=function(){let h=_bRecP2();try{if(typeof document==="undefined"||G.stage==="setup")return h;const t=document.createElement("template");t.innerHTML=h;
 t.content.querySelectorAll(".bcand").forEach(el=>{const b=el.querySelector("[data-a=cchk]");const id=b&&+b.dataset.v.split("|")[0];if(id==null||!(G.cand||[]).some(c=>c.id===id))return;const row=el.querySelector(".boff");if(row)row.insertAdjacentHTML("afterend",`<button type="button" class="btn line sm negb" data-a="negc" data-v="${id}">Negotiate a contract</button>`)});return t.innerHTML}catch(e){return h}};
const _bActP2=bAct;bAct=function(a,v,el){try{
 if(a==="negc"){const c=(G.cand||[]).find(x=>x.id===+v);if(c)bNegOpen("hire",c);return}
 if(a==="appad"){G.appc=[bAppCand(),bAppCand(),bAppCand()];bSave();bRender();return}
 if(a==="appint"){const c=(G.appc||[])[+v];if(c){c.punc=0;G.tmx=(G.tmx||0)+1;bSave();bRender()}return}
 if(a==="apphire"){const c=(G.appc||[])[+v];if(!c)return;if(!G.ins.el){bToast("You need employers' liability insurance before you employ anyone.");return}const d=bHire(c,8);d.want=8;d.app={start:G.day,pot:c.pot,st:0,next:G.day+40};d.guar=40;d.ct.guar=40;d.morale=80;d.trust=70;G.appc=G.appc.filter(x=>x!==c);
  bToast(`${c.n} starts as your apprentice. Pair them with a mentor in their profile.`);if(G.pr)bPrNews(`${G.co||"Local haulier"} takes on an LGV apprentice`,3);bSave();bRender();return}
}catch(e){console.error(e)}return _bActP2(a,v,el)};
try{Object.assign(window.__boss,{bNegOpen,bAppCand,bHealthWeek})}catch(e){}
