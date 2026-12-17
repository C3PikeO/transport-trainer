// ---------- v21 "manager mode" (Mitchell: "like Football Manager, but transport") ----------
// Driver attributes (1-20) with real effects, traits, season stats and an FM-style profile; scouting new drivers
// through different channels with attribute ranges that narrow at interview and trial; talking to, praising,
// rewarding and disciplining drivers (and why you can't simply "fine" them); a full spec sheet for every lorry.
// Law used: deductions from wages are unlawful unless required by law, allowed by a written contract term the
// worker had beforehand, or agreed in writing first (Employment Rights Act 1996, s13). Unfair dismissal needs
// 6 months' service from 1 January 2027 (2 years before), and a fair process (Acas Code) is needed either way.
const BATT=[["drv","Driving","Safe, smooth driving: fewer scrapes and crashes"],["eco","Fuel economy","Driving style: changes the fuel bill on every job"],["time","Timekeeping","Turns up on time: late starts make deliveries late"],["comp","Rule-keeping","Breaks, rest and tachograph modes done right"],["care","Vehicle care","Walkaround checks: finds defects before DVSA does"],["cust","Customer care","Customers like them: helps you keep the work"],["stam","Stamina","Copes with long days: tires more slowly"],["rel","Reliability","Rarely off sick at short notice"]];
const BATS={drv:"Driving",eco:"Fuel use",time:"Timing",comp:"Rules",care:"Lorry care",cust:"Service",stam:"Stamina",rel:"Turns up"};
const BTRAIT=[["steady","Steady","Rarely brilliant, rarely a problem."],["ambitious","Ambitious","Wants progress: morale drops if pay stands still for months."],["loyal","Loyal","Sticks with you: morale falls slowly."],["hothead","Hot-headed","Moods swing. Can fall out with customers."],["team","Team player","Lifts the yard. Can refer good drivers."],["perfect","Perfectionist","Finds every defect, but loading takes longer."],["oldschool","Old school","Knows the job, but slow to take to new rules and kit."]];
const bAH=(s,n)=>{let h=2166136261;for(const ch of String(s)+"#"+n){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return (h>>>0)%1000/1000};
const bClamp=x=>Math.max(1,Math.min(20,Math.round(x)));
function bAttGen(o,seed,rnd){const r=rnd||(n=>bAH(seed,n)),exp=Math.min(1,(o.yrs!=null?o.yrs:Math.max(1,(o.age||35)-23))/18),pts=((o.lic&&o.lic.pts)||[]).reduce((a,p)=>a+p[2],0);
 const b=i=>6+exp*5+r(i)*8,at={drv:bClamp(b(1)-pts*.6),eco:bClamp(b(2)),time:bClamp(b(3)-(o.ref===0?4:0)),comp:bClamp(b(4)-(o.rush?5:0)-pts*.3),care:bClamp(b(5)),cust:bClamp(b(6)),stam:bClamp(b(7)+(o.age>50?-2:0)),rel:bClamp(b(8)-(o.ref===0?5:0))};
 const tr=BTRAIT[Math.floor(r(9)*BTRAIT.length)][0];if(tr==="perfect")at.care=bClamp(at.care+3);if(tr==="steady")at.comp=bClamp(at.comp+1);return{at,tr}}
function bAttFix(d){if(!d||d.at)return d;const g=bAttGen(d,d.full+"|"+d.id);d.at=g.at;d.tr=d.tr||g.tr;d.st=d.st||{jobs:0,ot:0,late:0,km:0,lit:0,sick:0};return d}
const bTrait=k=>BTRAIT.find(x=>x[0]===k)||BTRAIT[0];
function bForm(d){if(!d||d.agency||!d.at)return 0;const m=d.morale==null?70:d.morale;let f=m>=80?2:m>=65?1:m>=45?0:m>=30?-1:-2;if((d.fat||0)>=70)f--;if(d.hp&&d.hp.pres<9&&(d.fat||0)>=55)f--;f+=d.dfo||0;if((G.feud||[]).some(x=>x.st!=="done"&&(x.a===d.id||x.b===d.id)))f--;return Math.max(-3,Math.min(2,f))}
const bEff=(d,k)=>bClamp(d.at[k]+bForm(d)+((k==="comp"||k==="care")&&d.hp?Math.round((d.hp.prof-10)/4):0)+(typeof bPolEff==="function"?bPolEff(d,k):0)+(typeof bEffX==="function"?bEffX(d,k):0));
const BFORM=f=>f>=2?["Excellent","atg"]:f===1?["Good","atg"]:f===0?["Steady","atm"]:f===-1?["Poor","atw"]:["Very poor","atb"];
const bAttCol=v=>v>=15?"atg":v>=10?"atm":v>=6?"atw":"atb";
function bMgrMig(){(G.drv||[]).forEach(bAttFix);G.ctr=G.ctr||{ded:0};G.scout=G.scout||[]}
// ---- candidates come with hidden attributes; what you know depends on how you found them ----
const _bCandM=bCand;bCand=function(day,src){const c=_bCandM(day);const g=bAttGen(c,0,()=>Math.random());c.at=g.at;c.tr=g.tr;c.unc=4;c.src="board";return c};
function bCandFrom(src){const c=bCand(G.day);c.id=G.nid++;c.src=src;
 if(src==="agency"){Object.keys(c.at).forEach(k=>c.at[k]=bClamp(c.at[k]+gri(1,4)));c.unc=2;c.ref=1;c.rush=0;c.want=+(c.want+.6).toFixed(2)}
 if(src==="ref"){c.unc=2;c.tr=Math.random()<.5?"team":c.tr;c.at.rel=bClamp(c.at.rel+2)}
 if(src==="poach"){Object.keys(c.at).forEach(k=>c.at[k]=bClamp(c.at[k]+gri(2,5)));c.unc=3;c.want=+(c.want+1.5).toFixed(2);c.claim="C+E";c.rival=(gpick((G.riv||[]).filter(r=>r.alive))||{n:"a rival"}).n}
 return c}
const bRange=(c,k)=>{const u=c.unc||0,v=c.at[k];if(!u)return String(v);const a=Math.round(bAH("c"+c.id,k)*2*u),lo=bClamp(v-a),hi=bClamp(v-a+2*u);return lo===hi?String(lo):`${lo}–${hi}`};
// ---- effects on the job ----
const bEvLog=(d,k)=>{try{d.ev=(d.ev||[]).filter(e=>G.day-e[0]<=90);d.ev.push([G.day,k])}catch(e){}};
let BBUILD=0;const _bBTM=bBuildTrip;bBuildTrip=function(d,j){BBUILD=1;try{return _bBTM(d,j)}finally{BBUILD=0}};
const _bStartTM=bStartT;bStartT=function(d,js){let t=_bStartTM(d,js);try{if(BBUILD&&d&&d.at&&!d.agency){const p=Math.max(0,11-bEff(d,"time"))/28;if(Math.random()<p&&!(js[0]&&js[0].leg===2)){const late=[.25,.33,.5][gri(0,2)];t+=late;bEvLog(d,"time");bMsg(d.n,`Sorry, running late this morning. Be in about ${Math.round(late*60)} minutes late.`,null,"rem")}}}catch(e){}return t};
const _bEndM=bEndDay;bEndDay=function(){let pre=[];try{bMgrMig();pre=(G.trips||[]).map(tr=>({d:tr.d,v:tr.v,km:tr.segs.reduce((a,s)=>a+(s.km||0),0)}))}catch(e){}
 const r=_bEndM.apply(this,arguments);
 try{const R=G.res;pre.forEach(p=>{const d=bDrv(p.d),v=bVeh(p.v);if(!d||!v||d.agency||!d.at)return;bAttFix(d);
  const lit=p.km*BV[v.t].lpk,f=1+(10.5-bEff(d,"eco"))*.01,adj=lit*1.55*(G.fuel||1)*(f-1);d.st.km+=p.km;d.st.lit+=lit*f;
  if(Math.abs(adj)>=1)bPay(-adj,`Fuel: ${d.n}'s driving style (${adj>0?"heavy":"light"} on the pedal)`,"fuel");
  d.fat=Math.max(0,Math.min(100,(d.fat||0)+(10-bEff(d,"stam"))*.5));
  const h=d.hist[d.hist.length-1];if(h&&h.day===G.day&&bEff(d,"comp")<12&&Math.random()<(12-bEff(d,"comp"))/55){const i=h.s.findIndex((g,k)=>g[2]==="brk"&&g[1]-g[0]>=.74&&h.s[k+1]&&h.s[k+1][2]==="drive");
   if(i>=0){const cut=gri(5,10)/60;h.s[i]=[h.s[i][0],h.s[i][1]-cut,"brk"];h.s[i+1]=[h.s[i+1][0]-cut,h.s[i+1][1],"drive"];h.inf=bInfDay(h.s);h.slip=1;bEvLog(d,"comp")}}
  if(bEff(d,"drv")<8&&Math.random()<.003*(8-bEff(d,"drv"))){bPay(-380,`Repair: ${v.reg} scraped a bollard at a delivery (${d.n})`,"maint");(G.incl=G.incl||[]).unshift({day:G.day,k:"crash",reg:v.reg,dn:d.n,id:G.nid++,ins:-1,rid:null});d.st.inc=(d.st.inc||0)+1;bEvLog(d,"drv");bMsg(d.n,`I clipped a bollard reversing onto the bay at the drop. Light damage to the ${v.reg}. Sorry.`,null,"rem")}});
  if(R&&R.jobs)R.jobs.forEach(j=>{const d=G.drv.find(x=>x.n===j.d);if(!d||!d.at||j.transit)return;d.st.jobs++;if(j.ok&&!j.late)d.st.ot++;if(j.late){d.st.late++;bEvLog(d,"lated")}const cu=bCust(j.c);if(cu)cu.rel=Math.max(.5,Math.min(1.15,(cu.rel||1)+(bEff(d,"cust")-10)*.002+(d.tr==="hothead"&&Math.random()<.08?-.04:0)))});
  if(bDow(G.day)===4)G.drv.forEach(d=>{if(!d.at||d.agency)return;if(d.age<55&&Math.random()<.08){const k=gpick(Object.keys(d.at));d.at[k]=bClamp(d.at[k]+1)}
   if(d.tr==="ambitious"&&G.day-(d.raise||d.start)>56)d.morale=Math.max(0,d.morale-2);if(d.tr==="loyal")d.morale=Math.min(100,d.morale+1)})}catch(e){console.error(e)}return r};
const _bMorM=bMorning;bMorning=function(){_bMorM();try{bMgrMig();if(G.day<1)return;
 G.drv.forEach(d=>{if(!d.at||d.agency||d.sick||d.off||d.loc)return;if(Math.random()<Math.max(0,12-bEff(d,"rel"))*.0025){d.sick=1;d.st.sick++;bEvLog(d,"rel");G.jobs.forEach(j=>{if(j.date===G.day&&j.a&&j.a.d===d.id&&j.leg!==2)j.a=null});bMsg(d.n,"I'm not well. I won't make it in today, sorry.",null,"rem")}});
 const used=Object.values((G.vlog||{})[G.day-1]||[]);used.forEach(e=>{const d=bDrv(e.d),v=bVeh(e.v);if(!d||!v||!d.at)return;if(bEff(d,"care")<10&&Math.random()<(10-bEff(d,"care"))/30){v.faults.push({txt:gpick(["Brake light out, offside","Tyre cut, sidewall, axle 2","Mudguard bracket cracked","Number plate lamp out","Wiper blade split"]),sev:2,day:G.day,fixed:0,hidden:1,by:d.id});bEvLog(d,"care")}})}catch(e){console.error(e)}};
// ---- driver profile ----
function bDrvProf(id){const d=bAttFix(bDrv(id));if(!d)return;const st=d.st||{},tr=bTrait(d.tr),svc=G.day-d.start,fl=st.km?st.lit/st.km*100:null;
 const all=G.drv.filter(x=>x.st&&x.st.km>0),avgL=all.length?all.reduce((a,x)=>a+x.st.lit,0)/all.reduce((a,x)=>a+x.st.km,0)*100:null;
 const pts=((d.lic&&d.lic.pts)||[]).reduce((a,p)=>a+p[2],0),inc=(G.incl||[]).filter(x=>x.dn===d.n).length;
 const el=document.createElement("div");el.className="gsheet dprof";
 const draw=()=>{el.innerHTML=`<div class="gsb"><div class="dph">${bAvH(d.n,1)}<div><b>${esc(d.full)}</b><small>${d.age} · ${esc(d.seen==="Not checked"?"licence not checked":d.seen)}${d.adr?" · ADR":""} · with you ${svc<14?svc+" days":Math.round(svc/7)+" weeks"}</small><span class="dtr">${esc(tr[1])}</span></div></div>
 <p class="small muted">${esc(tr[2])}</p>${d.agency?"":`<div class="dform"><span>Form</span><b class="${BFORM(bForm(d))[1]}">${BFORM(bForm(d))[0]}${bForm(d)?` (${bForm(d)>0?"+":""}${bForm(d)} on every rating)`:""}</b><small>From morale${(d.fat||0)>=70?", tiredness":""}${(G.feud||[]).some(x=>x.st!=="done"&&(x.a===d.id||x.b===d.id))?" and a falling-out":""}</small></div>`}
 <div class="datt">${BATT.map(([k,n,w])=>`<div class="darow" title="${esc(w)}"><span>${n}</span><i class="dab"><i class="${bAttCol(bEff(d,k))}" style="width:${bEff(d,k)*5}%"></i></i><b class="${bAttCol(bEff(d,k))}">${bEff(d,k)}</b></div>`).join("")}</div>
 <div class="dgrid"><div><small>Jobs</small><b>${st.jobs||0}</b></div><div><small>On time</small><b>${st.jobs?Math.round((st.ot||0)/st.jobs*100)+"%":"–"}</b></div><div><small>Fuel</small><b>${fl?fl.toFixed(1)+" l/100 km":"–"}</b><small>${fl&&avgL?(fl<=avgL?"better":"worse")+" than fleet "+avgL.toFixed(1):""}</small></div>
 <div><small>Infringements</small><b class="${d.infr?"neg":""}">${d.infr||0}</b></div><div><small>Incidents</small><b class="${inc?"neg":""}">${inc}</b></div><div><small>Sick days</small><b>${st.sick||0}</b></div></div>
 <div class="dmet"><span>Morale</span><div class="bmor"><i style="width:${d.morale}%"></i></div><span>Tiredness</span><div class="bmor ft"><i style="width:${d.fat||0}%"></i></div></div>
 <div class="dfoot"><span>Pay <b>£${d.rate.toFixed(2)}/h</b></span><span>Points <b>${pts}</b></span><span>Driver CPC <b>to ${bfd(d.cpcExp*7)}</b></span><span>Contract <b>45 h${d.ded?" · deduction clause":""}</b></span>${d.disc?`<span>On file <b>${esc(BDISC[d.disc])}</b></span>`:""}</div>
 ${typeof bProfX==="function"&&!d.agency?bProfX(d):""}${d.agency?"":`<h3 class="gh">Manage</h3><div class="dact">
  <button type="button" class="gmini" data-dm="praise" ${d.praise===bWeek()?"disabled":""}><b>Praise</b><small>${d.praise===bWeek()?"Done this week":"Morale up a little"}</small></button>
  <button type="button" class="gmini" data-dm="word"><b>Have a word</b><small>Informal chat about a problem</small></button>
  <button type="button" class="gmini" data-dm="raise"><b>Pay rise</b><small>+£0.50 an hour</small></button>
  <button type="button" class="gmini" data-dm="fine"><b>Fine ${esc(d.n)}</b><small>Take money from wages</small></button>
  <button type="button" class="gmini" data-dm="warn"><b>Formal warning</b><small>Acas Code process</small></button>
  <button type="button" class="gmini" data-dm="dismiss"><b>Dismiss</b><small>End the contract</small></button></div>`}
 <div class="grow2"><button type="button" class="btn" data-x="1">Close</button></div></div>`};
 const say=(t,kind)=>{const p=el.querySelector(".dsay");if(p)p.remove();el.querySelector(".dact").insertAdjacentHTML("afterend",`<div class="gout ${kind||"ok"} dsay"><p>${t}</p></div>`)};
 draw();
 el.addEventListener("click",e=>{const b=e.target.closest("button");if(e.target===el||(b&&b.dataset.x)){el.remove();bRender();return}if(b&&!b.disabled&&b.dataset.fx&&typeof bProfXAct==="function"){bProfXAct(d,b.dataset.fx,b.dataset.fv,{draw,say:(t,k)=>{draw();const sb=el.querySelector(".dpx")||el.querySelector(".dact");if(sb)sb.insertAdjacentHTML("afterend",`<div class="gout ${k||"ok"} dsay"><p>${t}</p></div>`)},el});bSave();return}if(!b||b.disabled||!b.dataset.dm)return;const a=b.dataset.dm;
  if(a==="praise"){d.prL=(d.prL||[]).filter(x=>G.day-x<28);const bad=(d.ev||[]).filter(e=>G.day-e[0]<=14).length>=3,n=d.prL.length,up=bad?1:n>=2?1:n?2:4;d.praise=bWeek();d.prL.push(G.day);d.morale=Math.min(100,d.morale+up);if(bad)G.drv.forEach(x=>{if(x!==d&&!x.agency)x.morale=Math.max(0,x.morale-1)});draw();say(bad?`Praise while ${esc(d.n)}'s record shows problems felt hollow, and the others noticed. Praise specific good work.`:n?`${esc(d.n)} appreciated it, but praise every week starts to mean less.`:`${esc(d.n)} appreciated it. Morale up.`,bad?"mid":undefined)}
  else if(a==="word"){const issue=d.infr>(d.wordN||0)||(d.st.late||0)>(d.wordL||0);d.wordN=d.infr||0;d.wordL=d.st.late||0;if(issue){d.at.comp=bClamp(d.at.comp+(Math.random()<.5?1:0));d.morale=Math.max(0,d.morale-2);draw();say(`You talked through the problem and wrote a short note of it. An informal chat comes before any formal step.`)}else{d.morale=Math.max(0,d.morale-4);draw();say(`There wasn't anything to talk about. ${esc(d.n)} felt picked on: morale down.`,"bad")}}
  else if(a==="raise"){d.rate=+(d.rate+.5).toFixed(2);d.raise=G.day;d.trust=Math.min(100,(d.trust==null?60:d.trust)+4);d.morale=Math.min(100,d.morale+10);draw();say(`Pay now £${d.rate.toFixed(2)} an hour. Morale up. It adds about £${Math.round(.5*45*52).toLocaleString("en-GB")} a year to your wage bill.`)}
  else if(a==="fine"){const dmg=(G.incl||[]).find(x=>x.dn===d.n&&x.k==="crash"&&!x.rec);if(!d.ded){say(`You can't just fine an employee. Taking money from wages is an unlawful deduction unless the law requires it, the written contract allowed it beforehand, or ${esc(d.n)} agrees in writing first. Use your disciplinary process instead.`,"bad")}
   else if(!dmg){say(`${esc(d.n)}'s contract has a deduction clause, but there's no damage to recover. Deductions aren't a punishment for behaviour.`,"bad")}
   else{dmg.rec=1;const amt=Math.min(250,G.insX||500);bPay(amt,`Recovered from ${d.n}'s wages under the contract (damage on ${bfds(dmg.day)})`,"maint");d.morale=Math.max(0,d.morale-15);draw();say(`Recovered £${amt} under the written deduction clause. It's lawful, but it costs goodwill: morale down sharply.`,"mid")}}
  else if(a==="warn"){const grounds=(d.infr||0)>(d.warnN||0)||(G.incl||[]).some(x=>x.dn===d.n&&!x.w);if(!grounds){say("No grounds: there's nothing new on record. A warning without a reason is unfair and could lead to a claim.","bad");return}
   d.warnN=d.infr||0;(G.incl||[]).forEach(x=>{if(x.dn===d.n)x.w=1});d.disc=Math.min(3,(d.disc||0)+1);d.morale=Math.max(0,d.morale-8);G.tmx=(G.tmx||0)+1.5;draw();say(`Investigated, invited to a meeting with the right to be accompanied, decided, and confirmed in writing with the right to appeal: ${esc(BDISC[d.disc].toLowerCase())}.`,"mid")}
  else if(a==="dismiss"){const mo=svc/30.4,fair=(d.disc||0)>=3;if(!confirm(`Dismiss ${d.n}? They work their notice and then leave.`))return;
   d.quit=bWorkAdd(G.day,5);d.morale=0;G.drv.forEach(x=>{if(x!==d)x.morale=Math.max(0,x.morale-(fair?2:6))});
   if(!fair&&mo>=6){bPay(-8000,`Unfair dismissal settlement, ${d.full}`,"staff");say(`No fair process and over 6 months' service: ${esc(d.n)} claimed unfair dismissal and you settled for £8,000. Follow the Acas Code: warnings first.`,"bad")}
   else if(!fair)say(`${esc(d.n)} hadn't reached 6 months' service, so there's no unfair dismissal claim. But dismissing without a process still damages trust: the rest of the team noticed.`,"mid");
   else say(`Dismissed after a final written warning, with a fair process. ${esc(d.n)} works their notice and leaves ${bfds(d.quit)}.`,"mid");draw()}
  bSave()});
 document.body.appendChild(el);setTimeout(()=>el.classList.add("on"),30)}
// ---- lorry spec sheet ----
const BMAKE={artic:[["DAF","XF 480 FT"],["Volvo","FH 500 4x2"],["Scania","R 450 A4x2"],["Mercedes-Benz","Actros 1848"],["MAN","TGX 18.470"]],r26:[["DAF","CF 340 FAN"],["Volvo","FM 330 6x2"],["Scania","P 320 B6x2"],["Iveco","S-Way 6x2"]],r18:[["DAF","LF 290 FA"],["Volvo","FL 280"],["MAN","TGM 18.290"],["Mercedes-Benz","Atego 1830"]]};
function bVehProf(id){const v=bVeh(id);if(!v)return;const V=BV[v.t],mk=BMAKE[v.t][Math.floor(bAH(v.reg,"mk")*BMAKE[v.t].length)],sl=!!V.sleep;
 const minT=Math.min(...v.ty),age=v.age||0,flt=v.faults.filter(f=>!f.fixed),vis=flt.filter(f=>!f.hidden);
 const cond=Math.max(5,Math.min(100,Math.round(100-age*3-Math.max(0,8-minT)*6-flt.length*6-Math.max(0,60-v.brk.svc)*1.2)));
 const yrs=G.drv.filter(d=>d.st&&d.st.km),cost=(V.lpk*1.55*(G.fuel||1)+.12),runs=(G.vlog?Object.values(G.vlog).flat().filter(e=>e.v===v.id).length:0);
 const iv=bInt(v),dates=[["Safety inspection",v.insp+iv*7],["Annual test",v.test],["Tacho calibration",v.cal],["VU download",v.vu+90]].concat(v.tl?[["Tail-lift exam",v.tl.ex+182]]:[]);
 const el=document.createElement("div");el.className="gsheet vprof";
 el.innerHTML=`<div class="gsb"><div class="vph">${bLorry(v.t,{v})}</div><div class="gsh"><b>${esc(v.reg)} · ${esc(mk[0])} ${esc(mk[1])}</b><small>${esc(V.n)} · ${age} year${age===1?"":"s"} old · ${v.km.toLocaleString("en-GB")} km · ${v.how==="lease"?"leased":"owned"}</small></div>
 <div class="vcond"><span>Condition</span><i class="dab"><i class="${cond>=70?"atg":cond>=45?"atm":"atb"}" style="width:${cond}%"></i></i><b>${cond}%</b></div>
 <div class="vspec">
  <div><small>Cab</small><b>${sl?"Sleeper cab with bunk":"Day cab: no bunk"}</b><small>${sl?"Daily and reduced weekly rest can be taken in it when parked":"Nights out need a hotel"}</small></div>
  <div><small>Body</small><b>${esc({curtain:"Curtainsider",box:"Box van",fridge:"Fridge (temperature controlled)"}[bBody(v)]||"Curtainsider")}${v.tl?" · tail lift":""}</b><small>${v.t==="artic"?"Tri-axle trailer":"Rigid body"}</small></div>
  <div><small>Weights</small><b>${({r18:"18,000",r26:"26,000",artic:"44,000"})[v.t]} kg gross</b><small>Payload about ${V.pay.toLocaleString("en-GB")} kg · ${({r18:2,r26:3,artic:6})[v.t]} axles${v.t==="artic"?" (tractor and trailer)":""}</small></div>
  <div><small>Emissions</small><b>${v.euro==="V"||v.euro===5?"Euro V":"Euro VI"}</b><small>${v.euro==="V"||v.euro===5?"Pays London LEZ and clean air zone charges":"Meets the London LEZ"}</small></div>
  <div><small>Direct vision</small><b>${v.dvs!=null?v.dvs+" star"+(v.dvs===1?"":"s"):"Not rated"}</b><small>${v.pss?"Safe system fitted":v.dvs>=3?"OK for a London permit":"Needs the safe system for London"}</small></div>
  <div><small>Fuel</small><b>${(V.lpk*100).toFixed(0)} l/100 km</b><small>About ${(cost*100).toFixed(0)}p a km with tyres and maintenance</small></div>
 </div>
 <h3 class="gh">Tyres and brakes</h3><div class="vty">${V.pos.map((p,i)=>`<span class="${v.ty[i]<2?"neg":v.ty[i]<4?"warnc":""}"><small>${p}</small><b>${v.ty[i].toFixed(1)} mm</b><small>DOT ${v.dot[i]}</small></span>`).join("")}</div>
 <p class="small">Last brake test: service ${Math.round(v.brk.svc)}% · secondary ${Math.round(v.brk.sec)}% · parking ${Math.round(v.brk.park)}% (minimums 50 / 25 / 16).</p>
 <h3 class="gh">Due dates</h3><div class="vdue">${dates.map(x=>`<span class="${x[1]<G.day?"neg":x[1]-G.day<=14?"warnc":""}"><small>${x[0]}</small><b>${bfds(x[1])}</b></span>`).join("")}</div>
 <h3 class="gh">Defects</h3>${vis.length?vis.map(f=>`<p class="small neg">• ${esc(f.txt)}</p>`).join(""):`<p class="small muted">None reported.${flt.length>vis.length?" (Walkaround checks don't catch everything: a safety inspection might.)":""}</p>`}
 ${v.hist.length?`<details class="small"><summary>History (${v.hist.length})</summary>${v.hist.slice(0,12).map(h=>`<p class="small">${bfds(h.d)}: ${esc(h.t)}</p>`).join("")}</details>`:""}
 <p class="small muted">${runs} working day${runs===1?"":"s"} in the last 40.</p>
 <div class="grow2"><button type="button" class="btn ghost" data-vb="1">Book it in</button><button type="button" class="btn" data-x="1">Close</button></div></div>`;
 el.addEventListener("click",e=>{const b=e.target.closest("button");if(e.target===el||(b&&b.dataset.x)){el.remove();return}if(b&&b.dataset.vb){el.remove();bGSheet(v.id,"pmi")}});
 document.body.appendChild(el);setTimeout(()=>el.classList.add("on"),30)}
// ---- squad view and finding drivers (Fleet > Drivers, Grow > Recruit) ----
function bSquad(){const L=G.drv.filter(d=>!d.agency).map(bAttFix);if(!L.length)return"";const avg=d=>Math.round(BATT.reduce((a,[k])=>a+d.at[k],0)/BATT.length);
 return `<div class="gform squad"><h3 class="gfh">Your team <small>tap a driver for the full profile</small></h3><div class="sqt">${L.map(d=>`<button type="button" class="sqr" data-a="dprof" data-v="${d.id}">${bAvH(d.n)}<span class="sqn"><b>${esc(d.n)}</b><small>${esc(bTrait(d.tr)[1])} · ${esc(d.seen==="Not checked"?"?":d.seen)}${d.adr?" · ADR":""}${typeof bSqTags==="function"?bSqTags(d):""}</small></span><span class="sqa"><i class="${bAttCol(avg(d))}">${avg(d)}</i><small>avg</small></span><span class="sqf ${BFORM(bForm(d))[1]}" title="Form: ${BFORM(bForm(d))[0]}">${bForm(d)>0?"▲":bForm(d)<0?"▼":"●"}<small>form</small></span><span class="sqm"><i class="dab"><i style="width:${d.morale}%"></i></i><small>morale</small></span></button>`).join("")}</div></div>`}
function bScoutCard(c){if(!c.at)return"";const known=!c.unc;return `<div class="scout"><div class="scth"><b>${known?"Scout report":"What you know so far"}</b><small>${{board:"Job board advert",agency:"Recruitment agency",ref:"Referred by your driver",poach:`Works for ${c.rival||"a rival"}`}[c.src||"board"]}</small></div>
 <div class="scg">${BATT.map(([k,n])=>`<span title="${esc(n)}"><small>${BATS[k]}</small><b>${bRange(c,k)}</b></span>`).join("")}</div><p class="small">Trait: <b>${c.unc>2?"unknown":esc(bTrait(c.tr)[1])}</b></p>
 ${c.unc?`<div class="scb">${c.unc>1?`<button type="button" class="gmini" data-a="cint" data-v="${c.id}">Interview · 1 h</button>`:""}<button type="button" class="gmini" data-a="ctrial" data-v="${c.id}">Trial day · £180</button></div>`:""}</div>`}
function bMarketBar(){return `<div class="gform mkt"><h3 class="gfh">Find drivers <small>how you look decides who you find</small></h3><div class="mktb">
 <button type="button" class="gmini" data-a="advert"><b>Job board advert</b><small>£150 · 4 drivers · you know little</small></button>
 <button type="button" class="gmini" data-a="hunt" data-v="agency"><b>Recruitment agency</b><small>£600 · 2 better drivers · checked references</small></button>
 <button type="button" class="gmini" data-a="hunt" data-v="ref"><b>Ask your drivers</b><small>Free · needs good morale</small></button>
 <button type="button" class="gmini" data-a="hunt" data-v="poach"><b>Approach a rival's driver</b><small>Free · good, but wants more pay</small></button></div>
 <label class="gchk"><input type="checkbox" data-a="ctrded" ${G.ctr&&G.ctr.ded?"checked":""}><span><b>Damage-deduction clause in your contract</b><small>Lets you recover damage costs from wages, lawfully. Drivers don't like it: lower morale when they join.</small></span></label></div>`}
const _bRecM=bRecruit;bRecruit=function(){let h=_bRecM();try{bMgrMig();if(G.stage!=="setup"&&G.day>0)h=bMarketBar()+h.replace(/<button type="button" class="btn line wide" data-a="advert">[\s\S]*?<\/button>/,"");
 if(typeof document==="undefined")return h;const t=document.createElement("template");t.innerHTML=h;t.content.querySelectorAll(".bcand").forEach(el=>{const b=el.querySelector("[data-a=cchk]");const id=b&&+b.dataset.v.split("|")[0],c=(G.cand||[]).find(x=>x.id===id);if(c){bAttFixC(c);const gh=el.querySelector(".gfh");if(gh)gh.insertAdjacentHTML("afterend",bScoutCard(c))}});return t.innerHTML}catch(e){console.error(e);return h}};
function bAttFixC(c){if(c.at)return;const g=bAttGen(c,"c"+c.id);c.at=g.at;c.tr=g.tr;c.unc=4;c.src=c.src||"board"}
const _bHireM=bHire;bHire=function(c,rate){const d=_bHireM(c,rate);try{if(c.at){d.at=Object.assign({},c.at);d.tr=c.tr}bAttFix(d);if(G.ctr&&G.ctr.ded&&G.stage!=="setup"){d.ded=1;d.morale=Math.max(0,(d.morale||70)-5)}d.st={jobs:0,ot:0,late:0,km:0,lit:0,sick:0}}catch(e){}return d};
// ---- inject buttons and the team card ----
const _bRenM=bRender;bRender=function(){_bRenM();if(typeof document==="undefined"||!G||G.stage!=="run")return;try{bMgrMig();const el=bEl&&bEl();if(!el)return;
 if(G.tab==="fleet"||G.tab==="people"){el.querySelectorAll("details.bdrv3[data-vx^=d]").forEach(x=>{const id=+x.dataset.vx.slice(1);if(x.querySelector(".dpbtn"))return;const f=x.querySelector(".dfoot")||x.querySelector(".dmet");if(f)f.insertAdjacentHTML("afterend",`<button type="button" class="btn line sm dpbtn" data-a="dprof" data-v="${id}">Full profile</button>`)});
  const first=el.querySelector("details.bdrv3");if(first&&!el.querySelector(".squad")&&first.offsetParent!==null)first.insertAdjacentHTML("beforebegin",bSquad());
  el.querySelectorAll("details.bveh:not(.bdrv3)").forEach(x=>{if(x.querySelector(".vpbtn"))return;const b=x.querySelector("[data-a=ts][data-v^=pmi],[data-a=vrem]");const id=b?+(b.dataset.v.replace(/\D/g,"")):null;if(id==null||!bVeh(id))return;const at=x.querySelector(".bvact")||x.querySelector(".vrm");if(at)at.insertAdjacentHTML("beforebegin",`<button type="button" class="btn line sm vpbtn" data-a="vprof" data-v="${id}">Full spec</button>`)})}}catch(e){console.error(e)}};
const _bActM=bAct;bAct=function(a,v,el){try{
 if(a==="dprof"){bDrvProf(+v);return}if(a==="vprof"){bVehProf(+v);return}
 if(a==="ctrded"){G.ctr=G.ctr||{};G.ctr.ded=G.ctr.ded?0:1;bSave();bRender();return}
 if(a==="hunt"){G.cand=G.cand||[];if(G.cand.length>=6){bToast("You've got 6 candidates already: decide on some first.");return}
  if(v==="agency"){bPay(-600,"Recruitment agency fee","staff");G.cand.push(bCandFrom("agency"),bCandFrom("agency"))}
  else if(v==="ref"){const avgM=G.drv.length?G.drv.reduce((a,d)=>a+d.morale,0)/G.drv.length:0,tp=G.drv.some(d=>d.tr==="team");if(avgM<65&&!tp){bToast("Nobody's recommending a friend while morale is this low.");return}if(G.refD===bWeek()){bToast("Your drivers have already put names forward this week.");return}G.refD=bWeek();G.cand.push(bCandFrom("ref"))}
  else if(v==="poach"){if(G.poD===bWeek()){bToast("You've already approached someone this week.");return}G.poD=bWeek();G.cand.push(bCandFrom("poach"))}
  bSave();bRender();return}
 if(a==="cint"){const c=(G.cand||[]).find(x=>x.id===+v);if(c){c.unc=1;G.tmx=(G.tmx||0)+1;bToast(`Interviewed ${c.n}: you've a much clearer picture.`);bSave();bRender()}return}
 if(a==="ctrial"){const c=(G.cand||[]).find(x=>x.id===+v);if(c){c.unc=0;bPay(-180,`Paid trial day, ${c.full}`,"staff");bToast(`${c.n} did a trial day: you've seen exactly how they work.`);bSave();bRender()}return}
}catch(e){console.error(e)}return _bActM(a,v,el)};
