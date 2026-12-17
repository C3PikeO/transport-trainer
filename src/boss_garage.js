// ---------- v20: garage booking calendar (Mitchell's idea) ----------
// Workshop jobs are booked into a garage diary with limited slots that other customers fill as the date gets closer,
// so booking early matters. A driver is assigned to take the lorry in: on the day both are blocked from work.
// Bookings: G.gbk [{id,v,k,day,d,done,open}]. Kinds: pmi, mot, svc, cal, loler.
const BGAR={
 pmi:{n:"Westway Commercials",cap:2,lead:18,t:"Safety inspection",c:"£180 plus repairs"},
 svc:{n:"Westway Commercials",cap:2,lead:18,t:"Service",c:"£380"},
 mot:{n:"Westway ATF test lane",cap:1,lead:28,t:"Annual test",c:"£450 DVSA fee"},
 cal:{n:"Severn Tachograph Centre",cap:2,lead:12,t:"Tachograph calibration",c:"£120"},
 loler:{n:"LiftSafe examiners",cap:2,lead:12,t:"Tail lift examination (LOLER)",c:"£95"},
 rep:{n:"Westway Commercials",cap:2,lead:18,t:"Defect repairs",c:"parts and labour, one visit"}};
const bGH=(a,b,c)=>{let h=2166136261;for(const ch of a+"|"+b+"|"+c){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return (h>>>0)};
function bGbk(){G.gbk=G.gbk||[];return G.gbk}
function bGFree(k,day){const g=BGAR[k],away=day-G.day;let n=0;for(let s=0;s<g.cap;s++){const off=bGH(g.n,day,s)%g.lead;if(away>off)n++}
 n-=bGbk().filter(b=>!b.x&&b.day===day&&BGAR[b.k].n===g.n).length;return Math.max(0,n)}
function bGDue(v,k){if(k==="pmi")return v.insp+bInt(v)*7;if(k==="mot")return v.test;if(k==="cal")return v.cal;if(k==="loler")return v.tl?v.tl.ex+182:null;return null}
function bGFor(day){return bGbk().filter(b=>!b.x&&b.day===day)}
function bGDays(pg){const out=[];let d=G.day;if(G.phase!=="plan"||bDow(d)>4)d=bWorkAdd(d,1);const n=20*((pg||0)+1);while(out.length<n){if(bDow(d)<5)out.push(d);d++}return out.slice(n-20)}
function bGDrvOk(d,day){if((d.hol||[]).includes(day)||(d.crsL||[]).some(x=>x.d===day))return "Away";if(bGFor(day).some(b=>b.d===d.id))return "Already on a garage run";if(day===G.day&&(d.sick||d.off||d.loc))return d.sick?"Sick":d.loc?"Away overnight":"Off today";return ""}
function bGSheet(vid,k){const v=bVeh(vid),g=BGAR[k];if(!v||!g)return;const due=bGDue(v,k);let sel=null,sd=null,gpg=0,days=bGDays(0);const gmax=Math.max(3,Math.min(6,due!=null?Math.ceil(Math.max(0,due-G.day)*5/7/20)+1:3));
 const ex=bGbk().find(b=>!b.x&&!b.done&&b.v===vid&&b.k===k);
 const el=document.createElement("div");el.className="gsheet";
 const draw=()=>{const left=due!=null?due-G.day:null;
  el.innerHTML=`<div class="gsb gbk"><div class="gsh"><b>Book ${esc(v.reg)} in</b><small>${esc(g.t)} · ${esc(g.n)} · ${esc(g.c)}</small></div>
  ${ex?`<p class="gbkx">Already booked for <b>${bfds(ex.day)}</b>, taken in by ${esc((bDrv(ex.d)||{}).n||"a driver")}. Pick a new day to move it, or <button type="button" class="gbkxb" data-gx="1">cancel the booking</button>.</p>`:""}
  ${k==="rep"&&typeof bDfRepHTML==="function"?bDfRepHTML(v):due!=null?`<p class="gbkd ${left<0?"neg":left<=7?"warnc":""}">${left<0?`Overdue since ${bfds(due)}: book the first free day and keep the lorry off the road until then`:`Due by <b>${bfds(due)}</b> (${left} day${left===1?"":"s"})`}</p>`:`<p class="gbkd">Due by mileage: book it in before it's needed.</p>`}
  <p class="small muted">The diary fills up as the date gets closer. Book two or three weeks ahead to get the day you want.</p>
  <h3 class="gh">Pick a day</h3><div class="gpgn"><button type="button" class="gmini" data-gp="-1" ${gpg?"":"disabled"} aria-label="Earlier weeks">${ic("chevl")}Earlier</button><b>${bfds(days[0]).split(" ").slice(1).join(" ")} – ${bfds(days[days.length-1]).split(" ").slice(1).join(" ")}</b><button type="button" class="gmini" data-gp="1" ${gpg<gmax-1?"":"disabled"} aria-label="Later weeks">Later${ic("chev")}</button></div><div class="gcal">${days.map(day=>{const f=bGFree(k,day),late=due!=null&&day>due,mine=ex&&ex.day===day;
   return `<button type="button" class="gcd${sel===day?" on":""}${late?" late":""}" data-day="${day}" ${f<1||mine?"disabled":""}><small>${bfds(day).split(" ")[0]}</small><b>${bfds(day).split(" ").slice(1).join(" ")}</b><span>${mine?"Booked":f<1?"Full":f+" free"}</span>${late?'<i>Late</i>':due===day?'<i class="dd">Due</i>':""}</button>`}).join("")}</div>
  ${sel!=null?`<h3 class="gh">Who takes it in?</h3><div class="gch gbkdr">${G.drv.map(d=>{const why=bGDrvOk(d,sel),busy=G.jobs.some(j=>j.date===sel&&j.a&&j.a.d===d.id);return `<button type="button" data-d="${d.id}" class="${sd===d.id?"on":""}" ${why?"disabled":""}><b>${esc(d.n)}</b><small>${why||(busy?"Has work that day: it'll be unplanned":"Free")}</small></button>`}).join("")}</div>
  <p class="small muted">On ${bfds(sel)} ${esc(v.reg)} and the driver can't be given other work.</p>`:""}
  ${sel!=null&&due!=null&&sel>due?`<p class="small neg">That's after the due date. Using the lorry once it's overdue is a maintenance failure.</p>`:""}
  <div class="grow2"><button type="button" class="btn ghost" data-x="1">Cancel</button><button type="button" class="btn" data-ok="1" ${sel!=null&&sd!=null?"":"disabled"}>Book it</button></div></div>`};
 draw();
 el.addEventListener("click",e=>{const b=e.target.closest("button");if(e.target===el||(b&&b.dataset.x)){el.remove();return}if(!b||b.disabled)return;
  const sy=el.querySelector(".gsb").scrollTop;
  if(b.dataset.gx&&ex){el.remove();bAct("gbkx",String(ex.id));return}
  if(b.dataset.gp){gpg=Math.max(0,Math.min(gmax-1,gpg+ +b.dataset.gp));days=bGDays(gpg);draw();const gc=el.querySelector(".gpgn");if(gc)gc.scrollIntoView({block:"start"});return}
  if(b.dataset.day){sel=+b.dataset.day;sd=null;draw()}
  else if(b.dataset.d){sd=+b.dataset.d;draw()}
  else if(b.dataset.ok){if(ex)ex.x=1;const bk={id:(G.nid++),v:vid,k,day:sel,d:sd};bGbk().push(bk);
   G.jobs.forEach(j=>{if(j.date===sel&&j.a&&(j.a.d===sd||j.a.v===vid)&&j.leg!==2)j.a=null});
   if(sel===G.day)bGApplyDay();el.remove();bToast(`Booked: ${v.reg} ${g.t.toLowerCase()} on ${bfds(sel)}, taken in by ${(bDrv(sd)||{}).n}.`);bSave();bRender();return}
  const s2=el.querySelector(".gsb");if(s2)s2.scrollTop=sy});
 document.body.appendChild(el);setTimeout(()=>el.classList.add("on"),30)}
// the day itself: lorry and driver are blocked
function bGApplyDay(){bGFor(G.day).forEach(b=>{if(b.done)return;const v=bVeh(b.v),d=bDrv(b.d);if(v)v.vor=1;if(d){d.off=1;d.gar=b.id}
 G.jobs.forEach(j=>{if(j.date===G.day&&j.a&&(j.a.v===b.v||j.a.d===b.d)&&j.leg!==2)j.a=null})})}
const _bMorGar=bMorning;bMorning=function(){_bMorGar();try{G.drv.forEach(d=>d.gar=0);bGApplyDay();
 bGbk().filter(b=>!b.x&&!b.done&&b.day>G.day&&b.day-G.day===2).forEach(b=>{const v=bVeh(b.v);if(v&&!b.rem){b.rem=1;bMsg(BGAR[b.k].n,`Reminder: ${v.reg} is booked in for its ${BGAR[b.k].t.toLowerCase()} on ${bfds(b.day)}.`,null,"rem")}});
 G.gbk=bGbk().filter(b=>b.day>=G.day-30)}catch(e){console.error(e)}};
// finish a booked job: the player's report if they opened it, otherwise the garage does it properly
function bGFinish(b,auto){const v=bVeh(b.v);if(!v||b.done)return;b.done=1;
 if(b.k==="pmi"){if(v.insp===G.day)return;bActTask("ts","pmi"+b.v);const r=G.ts&&G.ts.r;if(r){r.fl=bPmiTruth(r);r.bm="laden";bActTask("pmis")}G.ts=null}
 else if(b.k==="mot"){if(v.test>G.day+300)return;bActTask("ts","mot"+b.v);if(G.ts){G.ts.o={lad:1};bActTask("motb")}G.ts=null}
 else if(b.k==="svc"||b.k==="cal")bActTask(b.k,String(b.v));
 else if(b.k==="rep"&&typeof bDfGarFix==="function")bDfGarFix(v,b);
 else if(b.k==="loler"&&v.tl){v.tl.ex=G.day;v.tlF=0;bPay(-95,`Tail-lift thorough examination (LOLER), ${v.reg}`,"maint")}
 if(auto)v.hist.unshift({d:G.day,t:`${BGAR[b.k].t} done at ${BGAR[b.k].n}`})}
const _bEndGar=bEndDay;bEndDay=function(){try{bGFor(G.day).forEach(b=>{if(!b.done)bGFinish(b,1)})}catch(e){console.error(e)}return _bEndGar.apply(this,arguments)};
// route workshop buttons through the diary
const _bActGar=bAct;bAct=function(a,v,el){try{
 if(a==="ts"&&/^(pmi|mot)\d+$/.test(v||"")){const k=v.slice(0,3),id=+v.slice(3),b=bGFor(G.day).find(x=>x.v===id&&x.k===k&&!x.done);
  if(b){b.open=1;const r=_bActGar(a,v,el);return r}bGSheet(id,k);return}
 if((a==="cal"||a==="svc")&&v!=null&&bVeh(+v)){const b=bGFor(G.day).find(x=>x.v===+v&&x.k===a&&!x.done);if(b){b.done=1;bActTask(a,String(v));bSave();bRender();return}bGSheet(+v,a);return}
 if(a==="loler"&&v!=null&&bVeh(+v)){const b=bGFor(G.day).find(x=>x.v===+v&&x.k==="loler"&&!x.done);if(b){b.done=1;return _bActGar(a,v,el)}bGSheet(+v,"loler");return}
 if(a==="gbkx"){const b=bGbk().find(x=>x.id===+v);if(b&&!b.done){const short=b.day-G.day<=2;if(!confirm(`Cancel this booking?${short?" Cancelling within 2 days costs £50.":""}`))return;b.x=1;if(short)bPay(-50,`Late cancellation, ${BGAR[b.k].n}`,"maint");if(b.day===G.day){const ve=bVeh(b.v),d=bDrv(b.d);if(d){d.off=0;d.gar=0}if(ve)ve.vor=ve.pn?1:0}bSave();bRender()}return}
 if(a==="gbkm"){const b=bGbk().find(x=>x.id===+v);if(!b)return;if(b.k==="rep"){bNavGo("fleet","Defects");bSave();bRender();scrollTo(0,0);return}bAct(b.k==="pmi"||b.k==="mot"?"ts":b.k,b.k==="pmi"||b.k==="mot"?b.k+b.v:String(b.v));return}
 if(a==="gbko"){const b=bGbk().find(x=>x.id===+v);if(b&&b.k==="rep"){bGFinish(b,1);bSave();bRender();return}if(b)bAct(b.k==="pmi"||b.k==="mot"?"ts":b.k,b.k==="pmi"||b.k==="mot"?b.k+b.v:String(b.v));return}
 }catch(e){console.error(e)}return _bActGar(a,v,el)};
const _bDSGar=bDrvStatus;bDrvStatus=function(d){if(d&&d.gar&&d.off&&!d.onhol)return["Garage run","p"];return _bDSGar(d)};
const _bVFGar=bVehFits;bVehFits=function(v,jobs,d){const b=bGFor(G.day).find(x=>x.v===v.id&&!x.done);if(b)return`In the garage today (${BGAR[b.k].t.toLowerCase()})`;return _bVFGar(v,jobs,d)};
// what's booked: a card on the Yard and at the top of Fleet > Lorries
function bGCard(where){const L=bGbk().filter(b=>!b.x&&b.day>=G.day&&!(b.done&&b.day<G.day)&&(where!=="yard"||b.day===G.day)).sort((a,b)=>a.day-b.day);if(!L.length&&where==="yard")return""; /* Today shows only today's garage visits (Mitchell: future ones are on the calendar) */
 return `<div class="gform gbkc"><h3 class="gfh">${where==="yard"?"In the garage today":"Garage bookings"} <small>${where==="yard"?L.length+" visit"+(L.length>1?"s":""):L.length?L.length+" booked":"none yet"}</small></h3>
 ${L.length?L.slice(0,where==="yard"?4:20).map(b=>{const v=bVeh(b.v),d=bDrv(b.d),today=b.day===G.day;return `<div class="gbkr${today?" now":""}"><span class="gbkday"><small>${bfds(b.day).split(" ")[0]}</small><b>${bfds(b.day).split(" ").slice(1).join(" ")}</b></span><span class="gbkt"><b>${esc(v?v.reg:"Lorry")} · ${esc(BGAR[b.k].t)}</b><small>${esc(BGAR[b.k].n)} · taken in by ${esc(d?d.n:"a driver")}</small></span>${today&&!b.done&&G.phase==="plan"?`<button type="button" class="gmini" data-a="gbko" data-v="${b.id}">${b.k==="pmi"||b.k==="mot"?"Open report":"Done"}</button>`:today&&b.done?`<span class="btag">Done</span>`:`<button type="button" class="gmini gbkc2" data-a="gbkx" data-v="${b.id}" aria-label="Cancel booking">${ic("x")}</button>`}</div>`}).join(""):`<p class="small muted">Use a lorry's Safety inspection, Annual test, Calibrate or Service button to book it in.</p>`}</div>`}
const _bRenGar=bRender;bRender=function(){_bRenGar();if(typeof document==="undefined"||!G||G.stage!=="run")return;
 try{const el=bEl&&bEl();if(!el||el.querySelector(".gbkc"))return;
  if(G.tab==="today"){const h=bGCard("yard");if(!h)return;const a=el.querySelector(".baway")||el.querySelector(".bdepot");if(a)a.insertAdjacentHTML("afterend",h)}
  /* future bookings live on the calendar and on each lorry card (Booked <date>), not as a list on Fleet */}catch(e){console.error(e)}};
