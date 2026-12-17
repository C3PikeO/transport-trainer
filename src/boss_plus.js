// ---------- Transport Boss v4: planning board, weekly planner, people, incidents, accounts, map, achievements, difficulty, guide ----------
// Real rules used (UK, Dec 2026): drivers' hours (9 h daily driving, 10 h twice a week, 56 h week, 90 h fortnight, 9 h reduced
// daily rest), working time 60 h max in a week; holiday 5.6 weeks (28 days full time); an employer can refuse a leave request
// with notice as long as the leave plus 1 day, but can't stop leave altogether (GOV.UK); Acas Code: investigate, write, meeting
// with a companion, decide, appeal (tribunals can raise awards by up to 25% if it's ignored); RIDDOR: specified injuries such as
// fractures (not fingers, thumbs, toes) reported without delay, over-7-day injuries within 15 days; accidents: stop, exchange
// details, otherwise report to police within 24 hours, tell the insurer; railway bridge strike: call the number on the bridge
// plate first, don't move the vehicle; axle weights apply as well as gross; VAT 20%, quarterly returns through MTD software,
// due one calendar month and 7 days after the period (game uses the cash accounting scheme). Money figures are game figures.
const BDIFF=[{n:"Easy",cash:80000,ev:.7,k:9,off:.04,bust:.5,d:"More money, fewer surprises, easier customers."},{n:"Normal",cash:60000,ev:1,k:11,off:0,bust:1,d:"The real thing."},{n:"Hard",cash:45000,ev:1.35,k:13,off:-.03,bust:1.6,d:"Tight money, more trouble, choosy customers."}];
const bDf=()=>BDIFF[G&&G.diff!=null?G.diff:1];
// ---------- planning ----------
const bDayJobs=d=>G.jobs.filter(j=>j.date===G.day&&j.a&&j.a.d===d.id&&!j.sub);
function bPlanFor(d,jobs){if(!jobs.length)return null;const js=jobs.slice().sort((a,b)=>a.ready-b.ready),tasks=bTasks(d,js);
 const segs=bSched({d:d.id,rushRoll:1},bStartT(d,js),0,tasks);
 return{js,segs,dr:segs.filter(s=>s.ty==="drive").reduce((a,s)=>a+s.e-s.s,0),wo:segs.filter(s=>s.ty!=="brk").reduce((a,s)=>a+s.e-s.s,0),st:segs[0].s,en:segs[segs.length-1].e,
  km:segs.reduce((a,s)=>a+(s.km||0),0),empty:tasks.filter(t=>t.k==="drive"&&!t.j).reduce((a,t)=>a+(t.km||0),0),pay:js.reduce((a,j)=>a+(j.pay||0),0)}}
function bHrsBlock(d,jobs){try{const p=bPlanFor(d,jobs),r=bWarn(d,p).filter(w=>w[0]==="r");return r.length?r[0][1]:""}catch(e){return ""}}
function bWarn(d,p){const W=[];if(!p)return W;const ext=d.wk.days.filter(x=>x>9.01).length;
 if(p.dr>10.01)W.push(["r",`${gdur(p.dr)} driving: over the 10 h maximum`]);else if(p.dr>9.01)W.push([ext>=2?"r":"a",ext>=2?"Over 9 h: both 10-hour days already used this week":`Over 9 h: uses a 10-hour day (${2-ext} left this week)`]);
 if(d.wk.dr+p.dr>56.01)W.push(["r",`Week would reach ${gdur(d.wk.dr+p.dr)} driving: over 56 h`]);
 if(d.wk.dr+d.lw.dr+p.dr>90.01)W.push(["r",`Fortnight would reach ${gdur(d.wk.dr+d.lw.dr+p.dr)}: over 90 h`]);
 const y=d.hist.find(h=>h.day===G.day-1);if(y){const rest=24-y.s[y.s.length-1][1]+p.st;if(rest<9)W.push(["r",`Only ${gdur(rest)} rest since yesterday: 9 h is the minimum`]);else if(rest<11)W.push([(d.rdr||0)>=3?"r":"a",(d.rdr||0)>=3?`${gdur(rest)} rest: a 4th reduced daily rest this week (3 allowed between weekly rests)`:`${gdur(rest)} rest since yesterday: a reduced rest (${3-(d.rdr||0)} left before the weekly rest)`])}
 if(p.js.some(j=>j.two&&j.leg!==2)){const v=bVeh((p.js.find(j=>j.a)||{a:{}}).a.v);W.push(["a",`Night out at ${BPL[p.js.find(j=>j.two).to][0].split(",")[0]}: ${v&&BV[v.t].sleep?"daily rest in the sleeper cab is fine":"a day cab has no bunk, so it's a hotel"}`])}
 if(p.segs.some(s=>s.tf))W.push(["a","Part of the run is in rush-hour traffic: try a different start or order"]);
 const wt=d.wk.dr+d.wk.wo+p.wo;if(wt>60.01)W.push(["r",`Working time this week would reach ${gdur(wt)}: over 60 h`]);
 if((d.fat||0)>=70&&p.wo>9)W.push(["a",`${d.n} is tired: a long day raises the crash risk`]);
 return W}
function bVehFits(v,jobs,d){const V=BV[v.t],pl=k=>BPL[k][0].split(",")[0];if(d&&d.loc&&v.loc!==d.loc)return`${d.n} is away at ${pl(d.loc)}`;if(v.loc&&!(d&&d.loc===v.loc))return`Away overnight at ${pl(v.loc)}`;
 if(jobs.some(j=>j.two&&j.leg!==2)&&jobs.length>1)return"A night-out trunk ends the day away: plan it on its own";if(jobs.some(j=>j.two&&j.leg!==2)&&bDow(G.day)===4)return"No night-out trunks on a Friday: a regular weekly rest can't be taken in the cab";if(jobs.some(j=>j.kg>V.pay))return"Too heavy for this lorry";if(V.cat==="CE"&&d&&d.seen!=="Not checked"&&!bCan(d,"CE"))return`${d.n} can't drive an artic`;return""}
const bBusyVeh=(vid,did)=>G.jobs.some(j=>j.date===G.day&&j.a&&j.a.v===vid&&j.a.d!==did&&!j.sub);
function bDrvStatus(d){return d.sick?["Sick","r"]:d.onhol?["On holiday","p"]:d.off?["On a course","p"]:d.quit?[`Leaving ${bfds(d.quit)}`,"r"]:null}
function bMiniBar(p){return p?`<div class="pbar">${bBar(p.segs.map(s=>[s.s,s.e,s.ty]))}<div class="pax"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div></div>`:""}
function bDrvRow(d){const p=bPlanFor(d,bDayJobs(d)),st=bDrvStatus(d),W=bWarn(d,p),v=p&&bVeh(p.js[0].a.v),bad=W.some(w=>w[0]==="r");
 return `<div class="bdrv2 ${bad?"bad":W.length?"warn":""}"><div class="bdh">${bAvH(d.n)}<div><b>${esc(d.n)}${d.agency?' <em class="chip p">Agency</em>':""}${(d.fat||0)>=70?' <em class="chip a">Tired</em>':""}</b>
  <small>${st?`<span class="${st[1]==="r"?"neg":""}">${st[0]}</span>`:p?`${esc(v?v.reg:"")} · ${p.js.length} job${p.js.length>1?"s":""} · ${gmoney(p.pay)}`:"No work yet"}</small></div>
  ${st&&!d.quit?"":`<button type="button" class="btn line sm" data-a="pdrv" data-v="${d.id}">${p?"Edit":"Plan"}</button>`}</div>
  ${p?`${bMiniBar(p)}<div class="pst"><span>Drive <b>${gdur(p.dr)}</b></span><span>Duty <b>${gdur(p.wo)}</b></span><span>${ghm(p.st)}–<b>${ghm(p.en)}</b></span><span>Empty <b>${Math.round(p.empty)} km</b></span></div>`:""}
  ${W.length?`<ul class="pwn">${W.map(w=>`<li class="${w[0]}">${ic("alert")}${esc(w[1])}</li>`).join("")}</ul>`:""}</div>`}
function bSuggest(){const S=[];
 G.jobs.filter(j=>j.bl&&j.date===G.day&&!j.a&&!j.sub&&j.state!=="lost").forEach(b=>{const o=G.jobs.find(x=>x.id===b.bl);if(!o||!o.a||o.date!==G.day)return;const d=bDrv(o.a.d);if(!d)return;
  const before=bPlanFor(d,bDayJobs(d)),after=bPlanFor(d,bDayJobs(d).concat([b])),save=before&&after?Math.round(before.empty+bKm(b.from,b.to)-after.empty):0;
  if(b.state==="enq")S.push([`The backload from ${BPL[b.from][0]} fits ${d.n}'s run. Win it first.`,"Price it","qopen",b.id]);
  else S.push([`Give ${d.n} the backload from ${BPL[b.from][0]}: about ${Math.max(0,save)} km fewer empty.`,`Add to ${d.n}`,"sugbl",b.id])});
 const won=G.jobs.filter(j=>j.date===G.day&&(j.state==="open"||j.state==="booked")&&!j.a&&!j.sub).length;
 G.drv.filter(d=>!bDrvStatus(d)&&!bDayJobs(d).length).forEach(d=>{if(won)S.push([`${d.n} has no work yet, and ${won} won job${won>1?"s are":" is"} waiting.`,`Plan ${d.n}`,"pdrv",d.id])});
 G.drv.filter(d=>(d.fat||0)>=70).forEach(d=>{const p=bPlanFor(d,bDayJobs(d));if(p&&p.wo>9)S.push([`${d.n} is tired and has ${gdur(p.wo)} planned. The duty to manage fatigue is yours.`,`Edit ${d.n}`,"pdrv",d.id])});
 return S.slice(0,3)}
function bDrvSheet(did){const d=bDrv(did);let sv=(bDayJobs(d)[0]||{a:{}}).a.v||(d.loc?(G.veh.find(v=>v.loc===d.loc)||{}).id:null)||null;
 if(!sv){const f=G.veh.find(v=>!v.vor&&!bBusyVeh(v.id,d.id)&&!bVehFits(v,[],d));sv=f?f.id:null}
 const el=document.createElement("div");el.className="gsheet";
 const draw=()=>{const cur=bDayJobs(d),p=bPlanFor(d,cur),W=bWarn(d,p),v=sv&&bVeh(sv);
  const free=G.jobs.filter(j=>j.date===G.day&&(j.state==="open"||j.state==="booked")&&!j.a&&!j.sub).map(j=>{const p2=bPlanFor(d,cur.concat([j])),w2=bWarn(d,p2),vf=v?bVehFits(v,cur.concat([j]),d):"Pick a lorry";const nx=!vf&&w2.some(w=>w[0]==="r")&&typeof bNoxOk==="function"&&bNoxOk(d,cur.concat([j]),v?v.id:null).ok;return{j,p2,w2,vf,nx,add:p2.dr-(p?p.dr:0)}}).sort((a,b)=>(a.vf?1:0)-(b.vf?1:0)||(a.w2.filter(w=>w[0]==="r").length-b.w2.filter(w=>w[0]==="r").length)||(a.p2.empty-b.p2.empty));
  el.innerHTML=`<div class="gsb psh"><div class="gsh"><b>Plan ${esc(d.n)}'s day</b><small>This week ${gdur(d.wk.dr)} driving · last week ${gdur(d.lw.dr)} · ${d.seen==="Not checked"?"licence not checked":d.seen}${d.adr?" · ADR":""}</small></div>
  <h3 class="gh">Lorry</h3><div class="gch">${G.veh.map(x=>{const busy=bBusyVeh(x.id,d.id),why=x.vor?(x.pn?"prohibited":"off the road"):busy?"with another driver":bVehFits(x,cur,d);return `<button type="button" data-v="${x.id}" class="${sv===x.id?"on":""}" ${x.vor||busy?"disabled":""}><b>${esc(x.reg)}</b><small>${esc(BV[x.t].n)}</small>${why?`<small class="neg">${esc(why)}</small>`:""}</button>`}).join("")}</div>
  <h3 class="gh">${esc(d.n)}'s day</h3>${p?`${bMiniBar(p)}<div class="pst"><span>Drive <b>${gdur(p.dr)}</b></span><span>Duty <b>${gdur(p.wo)}</b></span><span>${ghm(p.st)}–<b>${ghm(p.en)}</b></span><span>Empty <b>${Math.round(p.empty)} km</b></span></div>
   ${W.length?`<ul class="pwn">${W.map(w=>`<li class="${w[0]}">${ic("alert")}${esc(w[1])}</li>`).join("")}</ul>`:`<p class="small pos">${ic("check")} Legal, with room to spare.</p>`}
   <div class="pjl">${cur.map(j=>`<div class="pj"><div><b>${esc(j.load.split(",")[0])}</b><small>${esc(BPL[j.from][0])} → ${esc(BPL[j.to][0])} · ${gmoney(j.pay)}</small></div><button type="button" class="gmini x" data-r="${j.id}" aria-label="Remove">${ic("x")}</button></div>`).join("")}</div>`:`<p class="small muted">Nothing planned yet. Add work below.</p>`}
  <h3 class="gh">Add work</h3>${free.length?`<div class="pjl">${free.map(f=>{const red=f.w2.filter(w=>w[0]==="r");return `<button type="button" class="pj add ${f.vf?"no":f.nx?"nxo":red.length?"bad":""}" data-j="${f.j.id}" ${f.vf||red.length&&!f.nx?"disabled":""}><div><b>${esc(f.j.load.split(",")[0])}${f.j.bl?' <em class="chip g">Backload</em>':""}</b><small>${esc(BPL[f.j.from][0])} → ${esc(BPL[f.j.to][0])} · ${gkg(f.j.kg)} · ${gmoney(f.j.pay)}</small>
   <small>${f.vf?esc(f.vf):`+${gdur(f.add)} driving · finish ${ghm(f.p2.en)} · empty ${Math.round(f.p2.empty)} km`}</small>${!f.vf&&red.length?f.nx?`<small class="nxo">${ic("moon")}Too long as a day trip: tap to plan a night out at ${esc(BPL[f.j.to][0].split(",")[0])}</small>`:`<small class="neg">${esc(red[0][1])}</small>`:""}</div>${f.vf?"":ic("plus")}</button>`}).join("")}</div>`:`<p class="small muted">No won work left for today. Price more enquiries, or let ${esc(d.n)} have a lighter day.</p>`}
  ${bWhy(["dplan","hours"],"Planning rules")}<div class="grow2"><button type="button" class="btn" data-x="1">Done</button></div></div>`};
 draw();el.addEventListener("click",e=>{const b=e.target.closest("button");if(e.target===el||(b&&b.dataset.x)){el.remove();bSave();bRender();return}if(!b)return;
  if(b.dataset.v){if(d.loc){bToast(`${d.n} is away with their lorry.`);return}sv=+b.dataset.v;bDayJobs(d).forEach(j=>j.a.v=sv);draw()}
  if(b.dataset.j&&sv){const j=G.jobs.find(x=>x.id===+b.dataset.j);{const why=bHrsBlock(d,bDayJobs(d).concat([j]));if(why&&typeof bNoxTry==="function"&&bNoxTry(d,bDayJobs(d).concat([j]),sv,()=>{j.a={d:d.id,v:sv};j.state="booked";G.coach&&(G.coach.asg=1);draw()}))return;if(why){bToast(`Can't plan that: ${why}. Work must be planned so drivers can keep to the rules.`);return}}j.a={d:d.id,v:sv};j.state="booked";G.coach&&(G.coach.asg=1);draw()}
  if(b.dataset.r){const j=G.jobs.find(x=>x.id===+b.dataset.r);if(j.leg===2){bToast("Already loaded and parked up: it has to be delivered.");return}j.a=null;j.nox=null;j.state="open";draw()}});
 document.body.appendChild(el);setTimeout(()=>el.classList.add("on"),320)}
function bEnqList(){const E=G.jobs.filter(j=>j.state==="enq"&&j.date===G.day).map(j=>({j,m:(j.offer||j.mkt)-bCostOf(j).tot})).sort((a,b)=>b.m-a.m).map(x=>x.j);
 const top=E.slice(0,6),rest=E.slice(6);
 return E.length?`<h3 class="gh">Enquiries <small>best first</small></h3>${top.map(bJobCard).join("")}${rest.length?`<details class="glost"><summary>${rest.length} more enquir${rest.length>1?"ies":"y"}</summary>${rest.map(bJobCard).join("")}</details>`:""}`:""}
// weekly planner
function bWkPlan(){const ws=G.day-bDow(G.day),days=[0,1,2,3,4].map(i=>ws+i);
 const rows=G.drv.filter(d=>!d.agency).map(d=>{const p=bPlanFor(d,bDayJobs(d)),pd=p?p.dr:0,wk=d.wk.dr+pd,fn=wk+d.lw.dr,ext=d.wk.days.filter(x=>x>9.01).length+(pd>9.01?1:0),wt=d.wk.dr+d.wk.wo+(p?p.wo:0);
  const cell=day=>{if((d.hol||[]).includes(day))return `<td class="hol">Hol</td>`;const h=d.hist.find(x=>x.day===day);
   if(day<G.day){if(!h)return `<td class="off">–</td>`;const dr=h.s.filter(s=>s[2]==="drive").reduce((a,s)=>a+s[1]-s[0],0);return `<td class="${dr>10.01?"r":dr>9.01?"a":""}">${dr.toFixed(1)}</td>`}
   if(day===G.day)return `<td class="now ${pd>10.01?"r":pd>9.01?"a":""}">${p?pd.toFixed(1):"0"}</td>`;return `<td class="fut">·</td>`};
  return `<tr><th>${esc(d.n)}</th>${days.map(cell).join("")}<td class="${wk>56.01?"r":wk>50?"a":""}">${wk.toFixed(1)}<small>/56</small></td><td class="${fn>90.01?"r":fn>84?"a":""}">${fn.toFixed(1)}<small>/90</small></td><td class="${ext>2?"r":ext===2?"a":""}">${ext}<small>/2</small></td><td class="${wt>60.01?"r":wt>55?"a":""}">${wt.toFixed(0)}<small>/60</small></td></tr>`}).join("");
 return `<div class="gform wkp"><div class="gfh"><b>Week ${bWeek()}: hours against the limits</b><small>Driving hours a day. Today's figure is the plan. Weekly rest falls at the weekend.</small></div>
 <div class="wkt"><table><tr><th></th>${["M","T","W","T","F"].map((x,i)=>`<th class="${days[i]===G.day?"now":""}">${x}</th>`).join("")}<th>Wk</th><th>2 wk</th><th>10 h</th><th>WT</th></tr>${rows||`<tr><td colspan="10">No drivers.</td></tr>`}</table></div>
 <ul class="pkey small"><li><b>Week</b> driving: 56 h max</li><li><b>2 wks</b> driving: 90 h in any 2 weeks in a row</li><li><b>10 h</b> days: no more than 2 a week</li><li><b>WT</b> working time: 60 h max in one week, 48 h average</li></ul></div>${bWhy(["hours","wt"],"The limits")}`}
// ---------- people ----------
function bPeopleMorning(){
 G.drv=G.drv.filter(d=>{if(d.agency&&d.aday<G.day){G.jobs.forEach(j=>{if(j.a&&j.a.d===d.id)j.a=null});return false}
  if(d.quit&&G.day>=d.quit){G.jobs.forEach(j=>{if(j.a&&j.a.d===d.id)j.a=null});bMsg("Office",`${d.n} has left the company. Recruit in People, or use an agency driver.`,{why:["emp"]},"info");return false}return true});
 G.drv.forEach(d=>{d.onhol=0;if((d.hol||[]).includes(G.day)){d.off=1;d.onhol=1}if(d.inj&&G.day<d.inj)d.sick=1});
 G.drv.filter(d=>!d.agency&&!d.quit).forEach(d=>{if(Math.random()<.03&&(d.leave||0)<28){const date=bWorkAdd(G.day,gri(3,12));if(!(d.hol||[]).includes(date))bMsg(d.n,`Can I have ${bfdl(date)} off? It's for my ${gpick(["daughter's sports day","brother's wedding","house move","hospital appointment","anniversary"])}.`,{d:d.id,date},"hol")}})}
function bFatigue(d,segs){if(!segs){d.fat=Math.max(0,(d.fat||0)-15);return}const duty=segs.filter(s=>s[2]!=="brk").reduce((a,s)=>a+s[1]-s[0],0),st=segs[0][0],en=segs[segs.length-1][1];
 d.fat=Math.max(0,Math.min(100,(d.fat||0)+Math.max(0,duty-8)*7+(en>19?6:0)+(st<5.5?6:0)-6));if(duty>11)d.morale=Math.max(0,d.morale-2);if(d.fat>=70)d.morale=Math.max(0,d.morale-2)}
function bPeopleWeek(){G.drv.forEach(d=>{d.fat=Math.max(0,(d.fat||0)-35)});
 G.drv.filter(d=>!d.agency&&!d.quit&&d.morale<28&&!d.qasked).forEach(d=>{if(Math.random()<.5){d.qasked=1;bMsg(d.n,`I've had enough, boss. Long days, and I don't feel looked after. I'm handing in my notice: one week.`,{d:d.id},"quit")}})}
function bAgency(){const c=bCand(G.day);c.lic.cats=[["C",bWeek()+200,"01/03/2009"],["CE",bWeek()+200,"01/06/2011"]];c.cpch=35;c.cpcExp=bWeek()+120;c.tc=bWeek()+150;c.rtw=1;c.chk={};
 const d=bHire(c,24);d.agency=1;d.aday=G.day;d.guar=0;d.morale=70;d.want=24;d.fat=10;d.hol=[];d.leave=0;d.disc=0;bPay(0,`Agency driver booked for ${bfds(G.day)}: ${d.full}`,"staff");return d}
const BDISC=["Debrief, signed by the driver","Verbal warning","Written warning","Final written warning","Dismissal"];
function bDiscOut(d,lvl){const prev=d.disc||0,rep=(d.infr||0)>1;let o;
 if(lvl===4&&prev<3){o=["bad","Unfair dismissal risk",`${d.n} had ${prev?BDISC[prev].toLowerCase():"no warnings"} on file. Dismissing without warnings and a fair process invites an employment tribunal claim, and awards can be raised by up to 25% if the Acas Code wasn't followed.`]}
 else if(lvl>prev+1){o=["mid","A big jump",`Escalate one step at a time for repeated offences, after investigating, writing to ${d.n}, holding a meeting where they can bring a colleague, and offering an appeal.`]}
 else if(rep&&lvl<=prev&&prev<4){o=["mid","No escalation",`This is a repeat. Without escalation, repeated offences look condoned, and DVSA and the traffic commissioner will ask what you did about them.`]}
 else o=["ok","Fair and proportionate",lvl?`Done the Acas way: investigate, write to ${d.n}, meeting with a colleague present, decide, and offer an appeal.`:`A first infringement: debrief, retrain and get it signed. Keep the record.`];
 return o}
// ---------- incidents ----------
const BINC={bridge:1,shift:1,theft:1,crash:1,injury:1,weigh:1};
function bIncRoll(trip){const v=bVeh(trip.v),d=bDrv(trip.d),drv=trip.segs.filter(s=>s.ty==="drive");if(!drv.length)return;const df=bDf().ev,fat=(d.fat||0)/100;
 const at=s=>s.s+(s.e-s.s)*(.3+Math.random()*.4),add=(k,s,ex)=>trip.ev.push(Object.assign({k,at:s},ex||{}));
 if(v.t!=="r18"&&Math.random()<.005*df)add("bridge",at(gpick(drv)));
 if(Math.random()<.006*df)add("shift",at(gpick(drv)));
 const brk=trip.segs.find(s=>s.ty==="brk"&&s.txt.startsWith("Break"));if(brk&&Math.random()<.005*df)add("theft",brk.e-.05);
 if(Math.random()<(.004+fat*.025)*df)add("crash",at(gpick(drv)));
 const un=trip.segs.find(s=>s.txt.startsWith("Unloading"));if(un&&Math.random()<.004*df)add("injury",un.s+.1);
 const ld=trip.segs.filter(s=>s.txt.startsWith("Unloading"));if(ld.length>1&&Math.random()<.02*df){const i=trip.segs.indexOf(ld[0]),nx=trip.segs.slice(i+1).find(s=>s.ty==="drive");if(nx)add("weigh",at(nx))}
 trip.ev.sort((a,b)=>a.at-b.at)}
function bIncFire(tr,e){if(!BINC[e.k])return 0;const d=bDrv(tr.d),v=bVeh(tr.v),s=bSegAt(tr,G.t)||{},near=s.txt?s.txt.replace(/^To /,"heading to "):"on the road",C={tr:tr.id,k:e.k,who:d.n};
 if(e.k==="bridge"){C.txt=`Road's closed ${near}. The diversion signs point me under a railway bridge marked 4.0 m. My lorry's 4.2 m on the cab notice. What do I do?`;C.opts=[["Don't go under it. Find a lorry route round, even if it's longer",0],["Go slowly, it might just fit",1],["Follow the car sat nav, it knows the way",2]]}
 if(e.k==="shift"){C.txt=`The load's moved going round a roundabout ${near}. I can feel the trailer leaning.`;C.opts=[["Stop somewhere safe, check it and re-secure it, even if we're late",0],["Take it slowly, it's not far",1],["Carry on, it'll settle",2]]}
 if(e.k==="theft"){C.txt=`Someone's slashed the curtain while I was on my break at the services. Two pallets have gone.`;C.opts=[["Call the police for a crime number, then tell the customer and the insurer",0],["Finish the drop and sort it out later",1]]}
 if(e.k==="crash"){C.txt=`I've clipped a car pulling out of a junction ${near}. Some damage, nobody hurt. The other driver drove off before we swapped details.`;C.opts=[["Note everything and take photos, report it to the police within 24 hours, and tell the insurer",0],["Nobody's hurt, so carry on",1],["Just tell the insurer",2]]}
 if(e.k==="injury"){C.txt=`I've slipped coming down off the back of the trailer at the drop. My wrist's bent wrong. I think it's broken.`;C.opts=[["Get him to hospital, report it to HSE under RIDDOR without delay, and record it in the accident book",0],["Record it in the accident book. That's enough",1],["Wait and see if he's off for more than 7 days",2]]}
 if(e.k==="weigh"){C.txt=`DVSA have sent me onto a weighbridge ${near}. After the first drop, the gross weight's fine but my front axle's reading over its limit.`;C.opts=[["Accept it, and move or remove load to get the axle legal before going on",0],["Argue that the gross weight is under, so it's legal",1]]}
 G.call=C;return 1}
function bIncAns(c,i,tr,d,v){let out;const yes=i===0;G.inc=(G.inc||0)+1;
 if(c.k==="bridge"){if(yes){bReplan(tr,G.t,[{k:"drive",h:.6,km:35,from:"CHP",to:"CHP",txt:"Diversion round the low bridge"}]);out=["ok","Right call","Car sat navs don't know lorry heights. Bridge strikes happen every day, and they're almost always avoidable.",["bridge"]]}
  else{bPay(-14000,`Bridge strike: repairs and rail delay costs, ${v.reg}`,"fine");G.rep=Math.max(0,G.rep-1.5);G.ocrs+=8;(G.proh=G.proh||[]).push({d:G.day,v:v.id,x:`${v.reg}: bridge strike`});v.faults.push({txt:"Bridge strike damage to the body",sev:3,day:G.day,fixed:0});tr.stopped=1;
   bReplan(tr,G.t,[{k:"work",h:3,txt:"Bridge strike: rail authority, police and recovery"}],{cut:tr.jobs});out=["bad","Bridge strike","He hit the bridge. At a railway bridge, the first call is to the number on the bridge plate, so trains can be stopped. Don't move the vehicle. Report it to the traffic commissioner and review how it happened.",["bridge"]]}}
 if(c.k==="shift"){if(yes){bReplan(tr,G.t,[{k:"work",h:1,txt:"Load shifted: re-securing"}]);out=["ok","Correct","An insecure load is dangerous and can bring a prohibition. Stop, re-secure, and tell the customer you'll be late. Then find out why it moved.",["depot","wts"]]}
  else if(Math.random()<.45){bPay(-3200,`Load spilled on the road: clean-up and claim`,"fine");G.rep=Math.max(0,G.rep-.75);G.ocrs+=6;bReplan(tr,G.t,[{k:"work",h:2.5,txt:"Load spilled: police and clean-up"}],{cut:tr.jobs});out=["bad","Load spilled","The load fell on a bend. Never drive on with a load you know has moved.",["depot","wts"]]}
  else{G.rep=Math.max(0,G.rep-.25);out=["bad","Got away with it","Driving on with a load you know has shifted is dangerous and an offence. Next time it falls.",["depot"]]}}
 if(c.k==="theft"){const git=G.ins.git,loss=git?500:2600;bPay(-loss,git?"Goods in transit claim: excess":"Stolen goods: customer's claim (no goods in transit cover)","fine");
  if(yes)out=["ok",git?"Claim made":"Correct, but costly",git?"Crime number, customer told, insurer told. Your goods in transit cover paid out, less the £500 excess.":"Right steps, but without goods in transit insurance the customer's claim came straight to you.",["ins","carr"]];
  else{G.rep=Math.max(0,G.rep-.25);bPay(-1200,"Insurer reduced the claim: late notification","fine");out=["bad","Late and costly","Report a theft to the police and the insurer straight away. Late notice can reduce or void the claim.",["ins","carr"]]}
  bReplan(tr,G.t,[{k:"work",h:1,txt:"Theft: police and crime number"}])}
 if(c.k==="crash"){G.insLoad=(G.insLoad||0)+.1;bPay(-500,`Insurance claim excess, ${v.reg}`,"ins");
  if(yes){bReplan(tr,G.t,[{k:"work",h:1,txt:"Accident: photos, notes, police report"}]);out=["ok","Correct","Details weren't exchanged, so it must be reported to the police within 24 hours. Tell the insurer about every accident. Premiums go up 10% after a claim.",["reg","ins"]]}
  else{G.rep=Math.max(0,G.rep-(i===1?1:.5));bReplan(tr,G.t,[{k:"work",h:.5,txt:"Accident: photos and notes"}]);out=["bad",i===1?"An offence":"Not enough",i===1?"After damage, the driver must stop and exchange details. If that didn't happen, report it to the police within 24 hours. Failing to report is an offence.":"The insurer isn't enough: details weren't exchanged, so the police must be told within 24 hours.",["reg","ins"]]}}
 if(c.k==="injury"){d.inj=G.day+12;bReplan(tr,G.t,[{k:"work",h:1.5,txt:"Injury: first aid and hospital"}],{cut:tr.jobs.filter(id=>{const j=G.jobs.find(x=>x.id===id);return j&&!tr.segs.some(s=>s.j===id&&s.end&&s.e<=G.t)})});tr.stopped=1;
  if(yes)out=["ok","Correct","A fracture, other than to fingers, thumbs or toes, is a specified injury: report it to HSE without delay. He'll be off for about two weeks. Your employers' liability insurance covers any claim.",["ins","depot"]];
  else{bPay(-1500,"HSE: late RIDDOR report","fine");G.rep=Math.max(0,G.rep-.5);out=["bad","Must be reported",i===1?"The accident book alone isn't enough. A broken wrist is a specified injury under RIDDOR: report it without delay.":"The over-7-day rule is for other injuries. A fracture is a specified injury: report it without delay.",["ins"]]}}
 if(c.k==="weigh"){if(yes){bPay(-200,`Axle overload: fixed penalty, ${v.reg}`,"fine");bReplan(tr,G.t,[{k:"work",h:1,txt:"Weighbridge: moving the load"}]);out=["mid","Sorted, but avoidable","Each axle has its own limit as well as the gross weight. Removing a drop can push weight forward onto one axle: plan the load order.",["wts","dplan"]]}
  else{bPay(-300,`Axle overload: fixed penalty, ${v.reg}`,"fine");G.ocrs+=6;G.rep=Math.max(0,G.rep-.5);G.stats.prohib++;(G.proh=G.proh||[]).push({d:G.day,v:v.id,x:`${v.reg}: axle overload`});bReplan(tr,G.t,[{k:"work",h:2,txt:"Prohibition until the overload is removed"}]);out=["bad","Prohibition","Gross legal doesn't mean every axle is legal. DVSA prohibited the lorry until the overload was removed.",["wts"]]}}
 if(out[0]!=="ok")G.miss[out[3][0]]=(G.miss[out[3][0]]||0)+1;return out}
// ---------- accounts ----------
const BVAT=new Set(["fuel","maint","veh","sub","staff","other","capex"]);
const BPLN=[["fuel","Fuel"],["wage","Wages"],["onc","Employer's NI and pension"],["vtax","Vehicle tax and HGV levy"],["veh","Vehicle leases"],["maint","Repairs and maintenance"],["ins","Insurance"],["rent","Rent"],["dep","Depreciation"],["sub","Subcontractors"],["lic","Licences and fees"],["fine","Fines, claims and penalties"],["staff","Staff, training and agency"],["med","Medicals"],["other","Other"],["bad","Bad debts"]];
function bAcc(cat,net){if(!G.pl)return;if(cat==="inc"||cat==="capex"||cat==="vat"||cat==="bank")return;G.pl.cur[cat]=(G.pl.cur[cat]||0)-net;if(G.wkc)G.wkc[cat]=(G.wkc[cat]||0)-net}
function bVatDue(endDay){const t=bDate(endDay),d=new Date(t.getFullYear(),t.getMonth()+1,t.getDate()+7);return Math.round((d-BD0)/864e5)}
function bVatClose(){const V=G.vat;G.vatR={q:G.q,end:G.day,b1:Math.round(V.out),b4:Math.round(V.inp),b6:Math.round(V.sales),b7:Math.round(V.purch),due:bVatDue(G.day),sub:0,paid:0,ans:null};
 G.vat={out:0,inp:0,sales:0,purch:0};bMsg("HMRC",`Your VAT return for the quarter to ${bfds(G.day)} is due by ${bfdl(G.vatR.due)}, with any payment. Submit it through your Making Tax Digital software from the Office tab.`,{why:["fin"]},"info")}
function bVatDaily(){const R=G.vatR;if(!R)return;
 if(!R.sub&&G.day>R.due&&!R.late){R.late=1;G.vatPts=(G.vatPts||0)+1;bMsg("HMRC",`Your VAT return is late. You've received a penalty point (${G.vatPts} so far).${G.vatPts>=4?" At 4 points for quarterly returns there's a £200 penalty.":""}`,{why:["fin"]},"info");if(G.vatPts>=4)bPay(-200,"HMRC late submission penalty","fine")}
 if(R.sub&&!R.paid&&G.day>=R.due){const n=R.b1-R.b4;R.paid=1;bPay(-n,n>=0?`VAT paid to HMRC for quarter ${R.q}`:`VAT repayment from HMRC for quarter ${R.q}`,"vat");if(R.late)bPay(-Math.round(Math.max(0,n)*.03),"HMRC late payment penalty (game figure)","fine");G.vatR=null}}
function bTSvat(t){const R=G.vatR;if(!R)return `<h2>VAT return</h2><p class="muted">Nothing due.</p>`;const b5=R.b1-R.b4,opts=[b5,R.b1+R.b4,R.b1],ord=bRot(opts.map((x,i)=>[x,i]),R.q).map(x=>x[0]);
 return `<h2>VAT return</h2><p class="muted">Quarter ${R.q}, to ${bfds(R.end)}. Due by ${bfdl(R.due)}. The game uses the cash accounting scheme: VAT counts when money is actually received or paid.</p>
 <div class="gform vatf"><div class="gfh"><b>Your MTD software</b><small>Figures from your records</small></div>
 <table class="ptab"><tr><td>Box 1 · VAT due on sales</td><td>${gmoney(R.b1)}</td></tr><tr><td>Box 4 · VAT reclaimed on purchases</td><td>${gmoney(R.b4)}</td></tr>
 <tr><td>Box 5 · Net VAT to pay or reclaim</td><td>${R.ans==null?"?":gmoney(b5)}</td></tr><tr><td>Box 6 · Sales, excluding VAT</td><td>${gmoney(R.b6)}</td></tr><tr><td>Box 7 · Purchases, excluding VAT</td><td>${gmoney(R.b7)}</td></tr></table></div>
 ${R.ans==null?`<p class="small"><b>What goes in box 5?</b></p><div class="tpick">${ord.map(x=>`<button type="button" data-a="vatq" data-v="${x}">${gmoney(x)}</button>`).join("")}</div>`:
 `<div class="gout ${R.ans===b5?"ok":"bad"}"><b>${ic(R.ans===b5?"check":"x")}${R.ans===b5?"Correct":"Not quite"}</b><p>Box 5 is box 1 minus box 4: ${gmoney(R.b1)} − ${gmoney(R.b4)} = ${gmoney(b5)}. ${b5>=0?"You pay HMRC":"HMRC repays you"} by direct debit on the due date. The VAT you collect was never your money.</p></div>
 ${R.sub?`<div class="gok">${ic("check")}<span>Submitted ${bfds(R.sub)}${R.late?" (late)":""}. Payment on ${bfds(Math.max(G.day,R.due))}.</span></div>`:`<button type="button" class="btn wide" data-a="vatsub">Submit to HMRC</button>`}`}
 ${bWhy(["fin"],"VAT")}`}
function bMyCost(){const W=(G.wkh||[]).slice(-4);if(!W.length)return null;const s=k=>W.reduce((a,w)=>a+(w[k]||0),0),km=s("km"),vd=s("vd");if(km<200||!vd)return null;
 return{km:(s("fuel")+s("maint"))/km,day:(s("wage")+s("veh")+s("ins")+s("rent")+s("dep")+s("lic")+s("staff"))/vd,weeks:W.length}}
function bPL(P){const rows=BPLN.filter(x=>P[x[0]]).map(x=>[x[1],P[x[0]]]),cost=rows.reduce((a,r)=>a+r[1],0),prof=(P.sales||0)-cost;
 return `<table class="ptab pl"><tr><td><b>Sales</b><small>invoiced, excluding VAT</small></td><td><b>${gmoney(P.sales||0)}</b></td></tr>${rows.map(r=>`<tr><td>${esc(r[0])}</td><td>−${gmoney(r[1])}</td></tr>`).join("")}
 <tr class="tot"><td><b>${prof>=0?"Profit":"Loss"}</b>${P.sales?`<small>margin ${Math.round(prof/P.sales*100)}%</small>`:""}</td><td class="${prof<0?"neg":"pos"}"><b>${gmoney(prof)}</b></td></tr></table>`}
function bCashFc(){const wk=G.drv.filter(d=>!d.agency).reduce((a,d)=>a+d.guar*d.rate,0)+G.veh.reduce((a,v)=>a+(v.how==="lease"?BV[v.t].lease[0]*1.2:0)+(G.ins.motor?BV[v.t].ins*(1+(G.insLoad||0)):0),0)+(G.oc?G.oc.rent:0)+(G.ins.el?32:0)+(G.ins.git?24:0)+(G.ins.pl?14:0);
 const fuel=((G.wkh||[]).slice(-1)[0]||{fuel:0}).fuel*1.2||G.veh.length*900;let bal=G.cash;const ws=G.day-bDow(G.day);const out=[];
 const sd=(G.sd||[]).slice(-10),avg=sd.length?sd.reduce((x,y)=>x+y,0)/sd.length:0;
 for(let i=0;i<8;i++){const a=ws+i*7,b=a+7;let inn=G.rec.filter(r=>!r.done&&r.due>=a&&r.due<b&&(i>0||r.due>=G.day)).reduce((s,r)=>s+r.amt+(r.vat||0),0);if(a+7>G.day+30)inn+=avg*5*1.2*Math.min(1,(a+7-(G.day+30))/7);let o=wk+fuel;
  if(G.vatR&&G.vatR.due>=a&&G.vatR.due<b)o+=G.vatR.b1-G.vatR.b4;bal+=inn-o;out.push({w:bWk(a),inn,o,bal})}
 const mn=Math.min(-G.od,...out.map(x=>x.bal)),mx=Math.max(0,...out.map(x=>x.bal))*1.2+1,H=v=>(v-mn)/(mx-mn||1)*100;
 return `<div class="cff"><div class="cfb">${out.map(x=>`<div class="cfc" title="Week ${x.w}"><i class="${x.bal<-G.od?"r":x.bal<0?"a":""}" style="bottom:${H(Math.min(0,x.bal))}%;height:${Math.max(1.5,Math.abs(H(x.bal)-H(0)))}%"></i><span>${x.bal<0?"−":""}£${Math.round(Math.abs(x.bal)/1000)}k</span><small>Wk ${x.w}</small></div>`).join("")}
 <div class="cfl"><b class="z" style="bottom:${H(0)}%"></b><b class="od" style="bottom:${H(-G.od)}%"><em>Overdraft limit</em></b></div></div>
 <p class="small muted">Projected bank balance at the end of each week: money owed to you on its due date, plus new work at your recent rate (${gmoney(avg*5)} a week) once it's paid 30 days later, less wages, leases, rent, insurance, fuel${G.vatR?" and the VAT payment":""}. Late payers make it worse.</p></div>`}
// ---------- live map ----------
const BGB=[[134,25],[170,12],[200,40],[248,50],[300,80],[340,85],[368,75],[400,88],[450,80],[470,98],[531,103],[580,108],[632,141],[640,170],[600,180],[560,182],[598,190],[620,215],[632,236],[655,293],[640,330],[620,342],[580,342],[558,360],[555,400],[540,410],[525,470],[490,511],[455,525],[437,570],[400,650],[355,680],[300,690],[250,690],[225,670],[233,622],[205,560],[250,558],[300,560],[330,567],[300,528],[320,470],[345,460],[330,436],[335,390],[320,380],[278,382],[240,388],[225,382],[240,360],[215,330],[258,282],[217,248],[175,225],[190,205],[213,200],[265,190],[318,176],[331,188],[355,190],[351,179],[330,160],[297,146],[252,148],[225,125],[220,105],[192,75],[181,61],[152,40]];
function bPosAt(tr,t){let s=tr.segs.find(x=>t>=x.s&&t<x.e);const last=()=>{const done=tr.segs.filter(x=>x.e<=t&&x.ti!=null&&tr.tasks[x.ti]&&tr.tasks[x.ti].to);const tk=done.length?tr.tasks[done[done.length-1].ti]:null;return BPL[tk?tk.to:(tr.sl||G.oc.k)]};
 if(!s){return t<tr.start?BPL[tr.sl||G.oc.k]:last()}
 const tk=s.ti!=null?tr.tasks[s.ti]:null;if(s.ty!=="drive"||!tk||!tk.from){return last()}
 const S=tr.segs.filter(x=>x.ti===s.ti&&x.ty==="drive"),tot=S.reduce((a,x)=>a+x.e-x.s,0),dn=S.reduce((a,x)=>a+Math.max(0,Math.min(t,x.e)-x.s),0),f=tot?dn/tot:0,A=BPL[tk.from],B=BPL[tk.to],R=bRte(tk.from,tk.to);if(R.legs.length>1){let want=f*R.km,x=bNode(R.p[0]);for(let i=0;i<R.legs.length;i++){const L=R.legs[i],n=bNode(R.legs[i].n);if(want<=L.km){const q=L.km?want/L.km:0;return[0,x[0]+(n[0]-x[0])*q,x[1]+(n[1]-x[1])*q]}want-=L.km;x=n}return B}
 return[0,A[1]+(B[1]-A[1])*f,A[2]+(B[2]-A[2])*f]}
function bMap(){const pl=new Set([G.oc.k]);G.trips.forEach(tr=>tr.tasks.forEach(k=>{if(k.from)pl.add(k.from);if(k.to)pl.add(k.to)}));const P=[...pl].filter(k=>BPL[k]);
 const north=715,W=560,top=-north,lab={},box=[],nm=k=>BPL[k][0].split(",")[0];
 P.forEach(k=>box.push([BPL[k][1]-6,-BPL[k][2]-6,BPL[k][1]+6,-BPL[k][2]+6]));
 const hit=b=>box.some(o=>b[0]<o[2]&&b[2]>o[0]&&b[1]<o[3]&&b[3]>o[1]);
 P.sort((a,b)=>(b===G.oc.k)-(a===G.oc.k)).forEach(k=>{const x=BPL[k][1],y=-BPL[k][2],w=nm(k).length*9.6+4;
  for(const [dx,dy,an] of [[9,5,"start"],[-9,5,"end"],[0,-11,"middle"],[0,22,"middle"]]){const x0=an==="start"?x+dx:an==="end"?x+dx-w:x-w/2,b=[x0,y+dy-14,x0+w,y+dy+3];
   if(b[0]>122&&b[2]<678&&!hit(b)){box.push(b);lab[k]=[x+dx,y+dy,an];break}}});
 return `<div class="bmap"><svg viewBox="120 ${top} ${W} ${north+5}" aria-label="Map of your lorries"><path class="gb" d="M${BGB.map(p=>p[0]+" "+(-p[1])).join("L")}Z"/>
 ${P.map(k=>`<g class="pl ${k===G.oc.k?"base":""}"><circle cx="${BPL[k][1]}" cy="${-BPL[k][2]}" r="${k===G.oc.k?7:4.5}"/>${lab[k]?`<text x="${lab[k][0]}" y="${lab[k][1]}" text-anchor="${lab[k][2]}">${esc(nm(k))}</text>`:""}</g>`).join("")}
 ${G.trips.map(tr=>{const pts=tr.tasks.filter(k=>k.from&&k.to&&k.from!==k.to).flatMap(k=>bRte(k.from,k.to).p.map(bNode));return pts.length>1?`<path class="rt" d="M${pts.map(n=>n[0]+" "+(-n[1])).join("L")}"/>`:""}).join("")}${G.trips.map(tr=>{const p=bLmPos(tr),d=bDrv(tr.d);return `<g class="lm" id="lm${tr.id}" transform="translate(${p[1].toFixed(1)} ${(-p[2]).toFixed(1)})"><circle class="pu" r="13"/><circle r="13"/><text y="5">${esc(d.n[0])}</text></g>`}).join("")}</svg><p class="small muted" style="margin:4px 6px 2px">Base: <b>${esc(nm(G.oc.k))}</b>. Letters are your drivers. Tap Lorries for each tachograph.</p></div>`}
function bLmPos(tr){const p=bPosAt(tr,G.t),same=G.trips.filter(o=>{const q=bPosAt(o,G.t);return Math.hypot(q[1]-p[1],q[2]-p[2])<14}),i=same.indexOf(tr),n=same.length;
 if(n<2)return p;const a=i/n*2*Math.PI-Math.PI/2;return[0,p[1]+Math.cos(a)*15,p[2]-Math.sin(a)*15]}
function bMapLive(){G.trips.forEach(tr=>{const g=document.getElementById("lm"+tr.id);if(!g)return;const p=bLmPos(tr);g.setAttribute("transform",`translate(${p[1].toFixed(1)} ${(-p[2]).toFixed(1)})`)})}
// ---------- achievements ----------
const BACH=[["first","First delivery","Deliver your first job",g=>g.tot.jobs>=1],["ten","Ten down","Deliver 10 jobs",g=>g.tot.jobs>=10],["fifty","Fifty loads","Deliver 50 jobs",g=>g.tot.jobs>=50],["hund","Century","Deliver 100 jobs",g=>g.tot.jobs>=100],
 ["clean","Clean sheet","Get a clean DVSA roadside check",g=>g.tot.clean>=1],["bl","Never empty","Deliver a backload paired with an outbound job",g=>g.tot.bl>=1],["bl5","Backload pro","Deliver 5 paired backloads",g=>g.tot.bl>=5],
 ["full","Full house","Every driver working on the same day",g=>g.tot.full>=1],["anal4","Analyst","Analyse the tacho data 4 weeks running",g=>(g.tot.anal||0)>=4],["green","Green light","Finish a quarter in the green OCRS band",g=>g.tot.greenq>=1],
 ["gradeA","Top marks","Get an A or S quarterly grade",g=>g.tot.gradeA>=1],["mivr","Spotless","Get a satisfactory DVSA maintenance investigation",g=>g.tot.mivrS>=1],["pi","Second chance","Come through a public inquiry with your licence",g=>g.tot.piOk>=1],
 ["grow5","Fleet of five","Run 5 lorries",g=>g.veh.length>=5],["intl","Continental","Deliver a job abroad",g=>g.tot.intl>=1],["vat","Taxman's friend","Submit a VAT return on time",g=>g.tot.vat>=1],["profit","In the black","Make a quarterly profit",g=>g.tot.profq>=1],["claim","Paid in full","Claim late payment compensation",g=>g.tot.lpa>=1]];
function bAchCheck(){if(!G.tot)return;G.ach=G.ach||{};BACH.forEach(a=>{if(!G.ach[a[0]]&&a[3](G)){G.ach[a[0]]=G.day;setTimeout(()=>bToast(`Achievement: ${a[1]}`),400)}})}
function bAchList(){const n=Object.keys(G.ach||{}).length;return `<h3 class="gh">Achievements <small>${n} of ${BACH.length}</small></h3><div class="achg">${BACH.map(a=>{const got=(G.ach||{})[a[0]];return `<div class="gach ${got!=null?"on":""}"><span>${ic(got!=null?"trophy":"star")}</span><b>${esc(a[1])}</b><small>${esc(a[2])}</small></div>`}).join("")}</div>`}
// ---------- guide (first week) ----------
const BCO=[
 {id:"price",t:"Price the work",x:"Every job starts as an enquiry. Tap Price it to see your real costs and set a price, or quote them all at your rate card (full cost plus a margin). Too high and you lose the work; too low and you're busy for nothing.",when:()=>G.phase==="plan"&&G.tab==="today"&&G.jobs.some(j=>j.state==="enq"),done:()=>G.jobs.some(j=>j.state==="open"||j.state==="booked"),tgt:'[data-a="qall"]'},
 {id:"plan",t:"Plan a driver's day",x:"Tap Plan on a driver. Pick a lorry, then add jobs and watch the driving time, finish time and empty kilometres add up. Red means the plan would break the rules.",when:()=>G.phase==="plan"&&G.tab==="today"&&G.jobs.some(j=>(j.state==="open"||j.state==="booked")&&j.date===G.day),done:()=>G.jobs.some(j=>j.a),tgt:'[data-a="pdrv"]'},
 {id:"phone",t:"Answer the phone",x:"Drivers report walkaround defects, ask for time off and more. Each answer is a real rule. Answer today's messages before you start the day.",when:()=>G.phase==="plan"&&G.phone.some(m=>m.day===G.day&&bNeedsAns(m)&&m.ans==null),done:()=>!G.phone.some(m=>m.day===G.day&&bNeedsAns(m)&&m.ans==null),tgt:'[data-v="phone"]'},
 {id:"start",t:"Start the day",x:"When every driver has a legal plan, start the day. The clock runs and the lorries set off.",when:()=>G.phase==="plan"&&G.jobs.some(j=>j.a),done:()=>G.phase!=="plan"||G.day>0,tgt:'[data-a="startday"]'},
 {id:"watch",t:"Watch it live",x:"Tap a lorry to see its tachograph build up. Calls will come in: breakdowns, DVSA checks, waiting times. You can switch to the map, or speed the clock up.",when:()=>G.phase==="run",done:()=>G.coach.det||G.phase!=="run",tgt:".btrip"},
 {id:"report",t:"End of the day",x:"You invoice your customers, but they pay in 30 days or more. Fuel goes out today. That gap is why profit isn't cash.",when:()=>G.phase==="report",done:()=>G.phase!=="report",tgt:'[data-a="nextday"]'},
 {id:"office",t:"The transport manager's desk",x:"The Office tab holds your paperwork: tacho analysis every week, card downloads, licence checks, VAT returns. DVSA and the traffic commissioner can ask for any of it.",when:()=>G.phase==="plan"&&G.day>0,done:()=>G.coach.tabs&&G.coach.tabs.office,tgt:'[data-v="office"]'},
 {id:"fleet",t:"Keep the lorries legal",x:"Fleet shows each lorry's safety inspection, annual test and calibration dates, its tyres and faults, and your drivers' tiredness and morale. Book inspections before they fall due.",when:()=>G.coach.tabs&&G.coach.tabs.office,done:()=>G.coach.tabs&&G.coach.tabs.fleet,tgt:'[data-v="fleet"]'},
 {id:"money",t:"Watch the money",x:"Money shows your bank, who owes you, a cash-flow forecast, profit and loss, and your rate card. VAT you collect isn't yours: it goes to HMRC every quarter.",when:()=>G.coach.tabs&&G.coach.tabs.fleet,done:()=>G.coach.tabs&&G.coach.tabs.money,tgt:'[data-v="money"]'},
 {id:"week",t:"Friday close",x:"Wages, leases, rent and insurance go out on Friday. Every 13 weeks the quarter is reviewed against your financial standing. That's the guide done: you're on your own now.",when:()=>G.phase==="week",done:()=>G.phase!=="week",tgt:'[data-a="monday"]'}];
function bCoachStep(){if(!G.coach||!G.coach.on)return null;const C=G.coach;C.done=C.done||{};
 BCO.forEach(s=>{if(!C.done[s.id]&&s.when()&&s.done())C.done[s.id]=1});
 if(BCO.every(s=>C.done[s.id])){C.on=0;setTimeout(()=>bToast("Guide finished. You're on your own now."),300);return null}
 const s=BCO.find(s=>!C.done[s.id]&&s.when());if(!s)return null;const i=BCO.indexOf(s);
 if(i>(C.at||0)){BCO.slice(0,i).forEach(x=>{if(!x.when())C.done[x.id]=1});C.at=i}return s}
function bCoachCard(){const s=bCoachStep();if(!s)return "";const n=BCO.indexOf(s)+1;
 return `<div class="coach"><div class="coh"><span>${ic("info")}Guide · ${n} of ${BCO.length}</span><button type="button" class="gmini" data-a="coskip">Skip the guide</button></div><b>${esc(s.t)}</b><p>${esc(s.x)}</p><button type="button" class="btn sm" data-a="cook" data-v="${s.id}">Got it</button></div>`}
function bCoachHL(el){el.querySelectorAll(".cohl").forEach(x=>x.classList.remove("cohl"));const s=bCoachStep();if(!s||!s.tgt)return;const t=el.querySelector(s.tgt)||document.querySelector(s.tgt);if(t)t.classList.add("cohl")}
// ---------- actions ----------
function bActPlus(a,v){
 if(a==="pdrv"){bDrvSheet(+v);return 1}
 if(a==="sugbl"){const b=G.jobs.find(x=>x.id===+v),o=G.jobs.find(x=>x.id===b.bl);if(o&&o.a){const ve=bVeh(o.a.v);if(b.kg>BV[ve.t].pay){bToast("Too heavy for that lorry.");return 1}b.a={d:o.a.d,v:o.a.v};b.state="booked";bToast("Backload added.")}bSave();bRender();return 1}
 if(a==="pv"){G.pv=v;bSave();bRender();return 1}
 if(a==="rv"){G.rv=v;bSave();bRender();return 1}
 if(a==="ydx"){G.yd=null;bSave();bRender();return 1}
 if(a==="agency"){if(G.phase!=="plan"){bToast("Book agency drivers at the start of a day.");return 1}const d=bAgency();bToast(`${d.full} from Drive Force is booked for today. Check the licence before they drive.`);bSave();bRender();return 1}
 if(a==="disc"){const[id,l]=v.split("|"),d=bDrv(+id),lvl=+l,o=bDiscOut(d,lvl);G.ts.disc=G.ts.disc||{};G.ts.disc[id]={lvl,o};
  if(o[0]==="bad"&&Math.random()<.6){bPay(-8000,`Employment tribunal: unfair dismissal award, ${d.full}`,"fine");o[2]+=" The tribunal found against you: £8,000."}
  if(lvl===4){G.drv=G.drv.filter(x=>x!==d);G.jobs.forEach(j=>{if(j.a&&j.a.d===d.id)j.a=null});G.drv.forEach(x=>x.morale=Math.max(0,x.morale-(o[0]==="bad"?10:3)))}else{d.disc=Math.max(d.disc||0,lvl);d.morale=Math.max(0,d.morale-lvl*3)}
  bSave();bRender();return 1}
 if(a==="vatq"){G.vatR.ans=+v;bSave();bRender();return 1}
 if(a==="vatsub"){G.vatR.sub=G.day;if(G.day<=G.vatR.due){G.tot.vat=(G.tot.vat||0)+1}bToast("Submitted to HMRC.");bAchCheck();bSave();bRender();return 1}
 if(a==="myc"){G.myc=G.myc?null:bMyCost();bToast(G.myc?"Rate card now uses your real costs.":"Rate card back to standard costs.");bSave();bRender();return 1}
 if(a==="cook"){G.coach.done[v]=1;bSave();bRender();return 1}
 if(a==="coskip"){G.coach.on=0;bSave();bRender();return 1}
 if(a==="corestart"){G.coach={on:1,done:{},tabs:{}};bToast("Guide restarted.");bSave();bRender();return 1}
 return 0}
