// ---------- v30: plan a night out on purpose (Mitchell: "if I get one like this can I make it an overnight trip") ----------
// When a day is too long only because of the drive back, the planner offers a night out after the last drop: deliver today,
// daily rest away (sleeper cab if it has a bunk, else a hotel), drive back tomorrow (or take work from there).
// j.nox={d} on the day's LAST job; bTasks wrapper swaps "Back to the yard" for a park-up; trip.nox = town; bEndDay parks
// driver + lorry there (d.loc, v.loc, d.nox); next morning they aren't auto-returned (boss_reg skips d.nox) and, if not
// planned, bStartDay sends them home on an empty run that counts on the tachograph.
if(!P.moon)P.moon="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z";
let BNOXR={t:0,r:""};
function bNoxLast(js){return js.slice().sort((a,b)=>a.ready-b.ready).pop()}
function bNoxOk(d,jobs,vid){if(!d||!jobs||!jobs.length)return{ok:0,r:""};const last=bNoxLast(jobs);
 if(d.agency)return{ok:0,r:"Agency drivers are booked for the day and go home at the end of it."};
 if(bDow(G.day)===4)return{ok:0,r:"It's Friday: the driver would be stuck away for the weekend, and a regular weekly rest can't be taken in the cab."};
 if(jobs.some(j=>j.two||j.leg===2))return{ok:0,r:"There's already a two-day trunk in this plan."};
 if(last.sp==="intl")return{ok:0,r:"The international run ends back at Folkestone, not at a drop."};
 const old=last.nox,oa=last.a;last.nox={d:d.id};if(!last.a&&vid!=null)last.a={d:d.id,v:vid,tmp:1};let why="",p=null;
 try{why=bHrsBlock(d,jobs);p=bPlanFor(d,jobs)}catch(e){why="x"}last.nox=old;if(last.a&&last.a.tmp)last.a=oa;
 if(why)return{ok:0,r:`Even without the drive back the day breaks a rule (${why.replace(/:.*$/,"")}). Ask the customer for a next-day delivery, or give some of the work to another driver.`};
 return{ok:1,last,p,home:bRtH(last.to,G.oc.k)}}
function bNoxTry(d,jobs,vid,done){const r=bNoxOk(d,jobs,vid);if(!r.ok){BNOXR={t:Date.now(),r:r.r};return false}
 const v=bVeh(vid!=null?vid:((jobs.find(j=>j.a)||{a:{}}).a.v)),cab=v&&BV[v.t].sleep,town=BPL[r.last.to][0].split(",")[0],P=r.p;
 const el=document.createElement("div");el.className="gsheet bnox";
 el.innerHTML=`<div class="gsb"><div class="bwwh"><span class="bwwi bnxi">${ic("moon")}</span><div><small>Too long as a day trip</small><b>Make it a night out?</b></div><button type="button" class="ghelp" data-x="1" aria-label="Close">${ic("x")}</button></div>
 <p class="bwwp">${esc(d.n)} can't get back to the yard inside the driving limit. Instead: deliver today, park up at <b>${esc(town)}</b> for the daily rest, and drive back tomorrow.</p>
 <div class="bnxg"><div><small>Today</small><b>${gdur(P.dr)} driving</b><span>Parks up ${ghm(P.en)}</span></div><div><small>Tonight</small><b>${cab?"Sleeper cab":"Hotel"}</b><span>${cab?"£55 allowance + parking":"£115: a day cab has no bunk"}</span></div><div><small>Tomorrow</small><b>${gdur(r.home)} home</b><span>Or take work from there</span></div></div>
 <h3 class="gh">The rules</h3><ul class="bwwl bnxl"><li>Daily rest away from base is allowed in the cab only if the lorry is parked and has a proper bunk.</li><li>At least 11 hours' rest (9 hours up to 3 times between weekly rests) before ${esc(d.n)} drives again.</li><li>Tomorrow's drive home counts towards tomorrow's driving and this week's 56 hours.</li></ul>
 <div class="grow2"><button type="button" class="btn ghost" data-x="1">Cancel</button><button type="button" class="btn" data-nx="1">Plan the night out</button></div></div>`;
 el.addEventListener("click",e=>{const b=e.target.closest("button");if(e.target===el||(b&&b.dataset.x)){el.remove();return}
  if(b&&b.dataset.nx){r.last.nox={d:d.id};el.remove();done();bToast(`Night out planned: ${d.n} parks up at ${town} tonight.`)}});
 document.body.appendChild(el);setTimeout(()=>el.classList.add("on"),30);return true}
// plan: swap the drive back for a park-up
const _bTasksNx=bTasks;bTasks=function(d,jobs){const T=_bTasksNx(d,jobs);try{if(!d||!jobs||!jobs.length)return T;const last=jobs[jobs.length-1];
 if(!last.nox||last.nox.d!==d.id||last.two||last.leg===2||last.sp==="intl")return T;const i=T.map((k,n)=>k.end&&k.j===last.id?n:-1).filter(n=>n>=0).pop();if(i==null||i<0)return T;
 const v=last.a&&bVeh(last.a.v),cab=v&&BV[v.t].sleep;T.splice(i+1);T.push({k:"work",h:.25,txt:`Park up at ${BPL[last.to][0].split(",")[0]}: night out ${v?cab?"in the sleeper cab":"in a hotel":""}`.trim(),nox:1})}catch(e){console.error(e)}return T};
const _bBuildNx=bBuildTrip;bBuildTrip=function(d,jobs){const tr=_bBuildNx(d,jobs);try{const last=jobs[jobs.length-1];if(tr.tasks.some(k=>k.nox))tr.nox=last.to}catch(e){}return tr};
const _bWarnNx=bWarn;bWarn=function(d,p){const W=_bWarnNx(d,p);try{if(p&&p.js&&p.js.length){const last=p.js[p.js.length-1];if(last.nox&&last.nox.d===d.id&&!last.two)W.push(["a",`Night out at ${BPL[last.to][0].split(",")[0]} after the last drop: about ${gdur(bRtH(last.to,G.oc.k))} back to the yard tomorrow`])}}catch(e){}return W};
// end of day: park them where the last drop was
const _bEndNx=bEndDay;bEndDay=function(){try{(G.trips||[]).forEach(tr=>{if(!tr.nox||tr.oohLoc)return;const d=bDrv(tr.d),v=bVeh(tr.v);if(!d||!v)return;
  const pk=tr.segs.find(s=>/^Park up at /.test(s.txt||""));if(!pk||pk.e>bTripEnd(tr)+1e-6||tr.stopped)return;
  tr.away=1;d.loc=tr.nox;v.loc=tr.nox;d.nox=1;const hotel=!BV[v.t].sleep;bPay(-(hotel?115:55),`Night out, ${d.n} at ${BPL[tr.nox][0]}: ${hotel?"hotel (day cab)":"allowance and secure parking"}`,"staff")})}catch(e){console.error(e)}
 const r=_bEndNx.apply(this,arguments);try{G.drv.forEach(d=>{if(!d.loc)d.nox=0})}catch(e){}return r};
// next day: not planned? drive home empty (counts as driving)
const _bStartNx=bStartDay;bStartDay=function(){const r=_bStartNx.apply(this,arguments);try{G.drv.forEach(d=>{if(!d.loc||!d.nox||G.trips.some(t=>t.d===d.id))return;const v=G.veh.find(x=>x.loc===d.loc);if(!v)return;
  const st=Math.max(6,Math.min(12,((d.aw&&d.aw.end)||19)+11-24));const tr={id:G.nid++,d:d.id,v:v.id,sl:d.loc,jobs:[],tasks:bTasks(d,[]),start:st,rushRoll:Math.random(),ev:[],fails:[],log:[],stopped:0,home:1};
  tr.tasks.forEach(k=>{if(k.txt==="Back to the yard")k.txt="Back to the yard, empty"});tr.segs=bSched(tr,st,0,tr.tasks);G.trips.push(tr)});bSave()}catch(e){console.error(e)}return r};
const _bActNx=bAct;bAct=function(a,v,el){if(a==="noxoff"){const j=G.jobs.find(x=>x.id===+v);if(!j||!j.nox)return;const d=bDrv(j.nox.d),js=d?G.jobs.filter(x=>x.date===j.date&&x.a&&x.a.d===d.id&&!x.sub):[];
  const keep=j.nox;j.nox=null;const why=d&&js.length?bHrsBlock(d,js):"";if(why){j.nox=keep;bToast(`Can't cancel the night out: without it ${why}. Take a job off first.`);return}bToast("Night out cancelled: back to the yard tonight.");bSave();bRender();return}
 return _bActNx.apply(this,arguments)};
// explanations: the planned night out, and why a night out couldn't fix an over-limit day
BWW.unshift([/after the last drop/,"Night out after the last drop","You chose to have this driver take the daily rest away from base, so the day ends at the last drop instead of driving back over the limit.",["It's legal and planned: nothing to fix.","Tomorrow, give them work from near there, or they drive back empty first thing."],t=>{const m=String(t).match(/^Night out at (.+?) after/),j=m&&G.jobs.find(x=>x.nox&&x.date===G.day&&BPL[x.to][0].split(",")[0]===m[1]);return j?["noxoff",j.id,"Cancel the night out"]:null},["breaks","weekly"],"info"]);
try{Object.assign(window.__boss,{bNoxOk,bNoxTry,BPL,bRtH,bMakeJob,bTick,bNextDay,bStartDay,bHrsBlock,bPlanFor,bDow,bAnswer})}catch(e){}
