// ---------- Transport Boss v2: office and workshop task screens ----------
const BTY={drive:["Driving","var(--blue)"],work:["Other work","#d98a00"],avail:["Availability","var(--purple)"],brk:["Break","var(--green)"]};
function bBarTips(segs){let run=0,p15=0;return segs.map((g,i)=>{const len=g[1]-g[0];let ex="";if(i>0){const gp=g[0]-segs[i-1][1];if(gp>=.749||(p15&&gp>=.499)){run=0;p15=0}else if(gp>=.249)p15=1}
  if(g[2]==="drive"){run+=len;ex=` · ${gdur(run)} since the last full break`}
  else if(g[2]==="brk"||g[2]==="rest"){if(len>=.749||(p15&&len>=.499)){run=0;p15=0;ex=" · resets the 4 h 30 count"}else if(len>=.249){p15=1;ex=" · first part of a split break"}else ex=" · under 15 min: doesn't count"}
  return `${BTY[g[2]]?BTY[g[2]][0]:g[2]} ${ghm(g[0])}–${ghm(g[1])} · ${gdur(len)}${ex}`})}
function bBar(segs,now){const tp=bBarTips(segs),gaps=[];for(let i=1;i<segs.length;i++)if(segs[i][0]-segs[i-1][1]>=.25)gaps.push([segs[i-1][1],segs[i][0]]);
 return `<div class="tbar" role="group" aria-label="Activity bar: tap a block for its times">${gaps.map(g=>`<i class="trs" data-tip="Rest ${ghm(g[0])}–${ghm(g[1])} · ${gdur(g[1]-g[0])}" style="left:${g[0]/24*100}%;width:${(g[1]-g[0])/24*100}%"></i>`).join("")}${segs.map((g,i)=>`<i data-tip="${esc(tp[i])}" title="${esc(tp[i])}" style="left:${g[0]/24*100}%;width:${Math.max(.2,(g[1]-g[0])/24*100)}%;background:${BTY[g[2]][1]}${g[2]==="drive"?"":";height:55%;top:22.5%"}"></i>`).join("")}${now!=null?`<b class="tnow" style="left:${now/24*100}%"></b>`:""}</div>`}
const BAX=`<div class="tax"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>`;
function bLastWeekRecs(){const wk=bWeek()-1;return G.drv.map(d=>({id:d.id,n:d.n,days:d.hist.filter(h=>bWk(h.day)===wk)})).filter(r=>r.days.length)}
function bTSanal(t){const R=bLastWeekRecs();
 if(!R.length)return `<h2>Tachograph analysis</h2><div class="gempty">${ic("info")}<b>No data from last week</b><span>Analysis covers last week's driving. Come back next week.</span></div>`;
 const di=Math.min(t.d||0,R.length-1),rec=R[di],marks=t.m||{},res=t.res;
 const rows=rec.days.map((h,i)=>{const key=rec.id+":"+h.day,m=marks[key],open=t.o===key,truth=(h.inf||[]).map(x=>x.k);
  const dr=h.s.filter(s=>s[2]==="drive").reduce((a,s)=>a+s[1]-s[0],0),nx=rec.days[i+1],rest=nx&&nx.day===h.day+1?24-h.s[h.s.length-1][1]+nx.s[0][0]:null;
  const fb=res?(truth.length?(truth.includes(m)?["ok","Found: "+BINF[m]]:["bad","Missed: "+truth.map(k=>BINF[k]).join("; ")]):(m&&m!=="none"?["mid","No infringement here"]:["ok","Clean"])):null;
  return `<div class="tday ${open?"open":""}"><button type="button" class="tdh" data-a="ando" data-v="${key}"><span><b>${bfds(h.day)}</b><small>${esc(h.veh||"")} · driving ${gdur(dr)}</small></span>${m&&m!=="none"?`<em class="tflag">${ic("alert")}Flagged</em>`:""}${ic("arrow")}</button>
  ${BAX}${bBar(h.s)}
  ${open?`<div class="tdet"><table>${h.s.map(g=>`<tr><td>${ghm(g[0])}–${ghm(g[1])}</td><td><i style="background:${BTY[g[2]][1]}"></i>${BTY[g[2]][0]}</td><td>${gdur(g[1]-g[0])}</td></tr>`).join("")}</table>
   ${rest!=null?`<p class="small">Rest until the next shift: <b>${gdur(rest)}</b></p>`:`<p class="small muted">Next shift not on the following day.</p>`}
   ${res?"":`<div class="tpick">${[["none","No infringement"],["brk","Break"],["daily","Daily driving"],["rest","Daily rest"]].map(o=>`<button type="button" data-a="anm" data-v="${key}|${o[0]}" class="${(m||"none")===o[0]?"on":""}">${o[1]}</button>`).join("")}</div>`}</div>`:""}
  ${fb?`<p class="tfb ${fb[0]}">${esc(fb[1])}</p>`:""}</div>`}).join("");
 return `<h2>Tachograph analysis</h2><p class="muted">Last week's downloaded records. Tap a day to read every activity, then flag any day with an infringement. Weekly limits are flagged on the driver's last day.</p>
 <div class="tleg">${Object.values(BTY).map(x=>`<span><i style="background:${x[1]}"></i>${x[0]}</span>`).join("")}<span><i style="background:var(--soft)"></i>Rest</span></div>
 <div class="gtabs">${R.map((r,i)=>`<button type="button" data-a="anald" data-v="${i}" class="${i===di?"on":""}">${esc(r.n)}</button>`).join("")}</div>${rows}
 ${res?`<div class="gout ${res.miss?"bad":"ok"}"><b>${ic(res.miss?"alert":"check")}${res.found} found · ${res.miss} missed · ${res.wrong} wrongly flagged</b><p>${res.miss?"Missed infringements stay on the record. DVSA can check the last 28 days at the roadside.":"Every infringement found. Each driver signs a debrief: evidence your systems work."}</p></div>${res.miss||res.wrong?bWhy(["breaks","hours","tacho"]):""}
 ${bDiscBlock(t)}<button type="button" class="btn wide" data-a="tsdone" data-v="anal" ${Object.keys(res.who||{}).every(id=>(t.disc||{})[id]||!bDrv(+id))?"":"disabled"}>File the records</button>`:`<button type="button" class="btn wide" data-a="ansub">Submit analysis</button>`}`}
function bDiscBlock(t){const ids=Object.keys(t.res.who||{}).filter(id=>bDrv(+id));if(!ids.length)return "";
 return `<h3 class="gh">Debriefs and discipline</h3><p class="small muted">Each infringement is discussed with the driver. Repeat offences call for the next step, done the Acas way.</p>${ids.map(id=>{const d=bDrv(+id),D=(t.disc||{})[id];
  return `<div class="gform"><div class="gfh"><b>${esc(d.n)}</b><small>${t.res.who[id]} infringement${t.res.who[id]>1?"s":""} this week · ${d.infr} in total · on file: ${d.disc?BDISC[d.disc].toLowerCase():"nothing"}</small></div>
  ${D?`<div class="gout ${D.o[0]}"><b>${ic(D.o[0]==="ok"?"check":D.o[0]==="bad"?"x":"info")}${esc(BDISC[D.lvl])}: ${esc(D.o[1])}</b><p>${esc(D.o[2])}</p></div>${D.o[0]!=="ok"?bWhy(["emp"]):""}`:`<div class="tpick">${BDISC.map((x,l)=>`<button type="button" data-a="disc" data-v="${id}|${l}">${esc(x)}</button>`).join("")}</div>`}</div>`}).join("")}`}
function bTScards(t){return `<h2>Driver cards</h2><p class="muted">Download every card at least every 28 days, and keep the files for 12 months.</p>
 ${G.drv.map(d=>{const s=G.day-d.card,exp=d.tc-bWeek();return `<div class="gform"><div class="gfh"><b>${esc(d.n)}</b><small>Last download ${bfd(d.card)} · <span class="${s>28?"neg":s>21?"warnc":""}">${s} days ago</span></small></div>
  <p class="small">Tachograph card expires ${bfd((d.tc)*7-7)}${exp<=4&&!d.tcr?` · <b class="neg">apply now: at least 15 working days before expiry</b>`:d.tcr?" · renewal applied for":""}</p>
  ${exp<=4&&!d.tcr?`<button type="button" class="gmini" data-a="tcr" data-v="${d.id}">${ic("doc")}Tell ${esc(d.n)} to apply for a new card</button>`:""}</div>`}).join("")}
 ${t.run?`<div class="gform"><div class="gfh"><b>Download complete</b></div><ul class="gfile">${G.drv.map(d=>`<li>${ic("doc")}C_${bDate(G.day).toISOString().slice(0,10).replace(/-/g,"")}_${esc(d.full.toUpperCase().replace(/ /g,"_"))}.DDD</li>`).join("")}</ul></div><button type="button" class="btn wide" data-a="tsx">Done</button>`:`<button type="button" class="btn wide" data-a="dlc">${ic("doc")}Download all ${G.drv.length} cards</button>`}`}
function bTSvu(t){return `<h2>Vehicle units</h2><p class="muted">Download each tachograph with the company card at least every 90 days.</p>
 ${G.veh.map(v=>`<div class="gform"><div class="gfh"><b>${esc(v.reg)}</b><small>${esc(BV[v.t].n)} · last download ${bfd(v.vu)} · <span class="${G.day-v.vu>90?"neg":G.day-v.vu>75?"warnc":""}">${G.day-v.vu} days ago</span></small></div></div>`).join("")}
 ${t.run?`<div class="gok">${ic("check")}<span>All units downloaded. Files saved.</span></div><button type="button" class="btn wide" data-a="tsx">Done</button>`:`<button type="button" class="btn wide" data-a="dlv">${ic("doc")}Download all</button>`}`}
function bLicCard(d){const now=bWeek(),pts=d.lic.pts,tot=pts.reduce((a,p)=>a+p[2],0);
 return `<div class="dvla"><div class="dvh"><span>DVLA</span><b>View driving licence</b></div><div class="dvb"><p><b>${esc(d.full)}</b><br><small>Licence status: Valid · Photocard expires ${bfd(d.lic.photo*7)}</small></p>
 <table><tr><th>Category</th><th>Valid from</th><th>Valid to</th></tr><tr><td><b>B</b></td><td>—</td><td>—</td></tr>${d.lic.cats.map(c=>`<tr><td><b>${c[0]==="CE"?"C+E":c[0]}</b></td><td>${c[2]}</td><td class="${c[1]<now?"neg":c[1]<=now+8?"warnc":""}">${bfd(c[1]*7-1)}</td></tr>`).join("")}</table>
 <p class="small"><b>Penalty points: ${tot}</b></p>${pts.length?`<table><tr><th>Code</th><th>Offence date</th><th>Points</th></tr>${pts.map(p=>`<tr><td><b>${p[0]}</b></td><td>${p[1]}</td><td>${p[2]}</td></tr>`).join("")}</table>`:`<p class="small muted">No endorsements.</p>`}</div></div>`}
function bTSchk(t){if(!G.drv.length)return `<h2>DVLA licence checks</h2><p class="muted">No drivers yet.</p>`;const di=Math.min(t.d||0,G.drv.length-1),d=G.drv[di],ans=(t.a||{})[d.id];
 const truthC=bCan(d,"CE")?"ce":bCan(d,"C")?"c":"none",soon=d.lic.cats.some(c=>c[1]>=bWeek()&&c[1]-bWeek()<=8),pts=d.lic.pts.reduce((a,p)=>a+p[2],0);
 return `<h2>DVLA licence checks</h2><p class="muted">Each driver gives you a check code (valid 21 days). Read the record and decide.</p>
 <div class="gtabs">${G.drv.map((x,i)=>`<button type="button" data-a="chkd" data-v="${i}" class="${i===di?"on":""}">${esc(x.n)}${(t.a||{})[x.id]?" ✓":""}</button>`).join("")}</div>${bLicCard(d)}
 ${!ans?`<p class="small"><b>What can ${esc(d.n)} drive for you?</b></p><div class="tpick">${[["ce","Rigids and artics"],["c","Rigids only"],["none","No lorries"]].map(o=>`<button type="button" data-a="chka" data-v="${d.id}|${o[0]}">${o[1]}</button>`).join("")}</div>`:
 `${ans===truthC?"":bWhy(["lic"])}<div class="gout ${ans===truthC?"ok":"bad"}"><b>${ic(ans===truthC?"check":"x")}${ans===truthC?"Correct":"Check again"}</b><p>${truthC==="ce"?"Valid C and C+E: rigids and artics.":truthC==="c"?"Only category C is valid: rigids, but not artics or drawbars.":"No valid lorry entitlement. Lorry entitlement runs to 45, then needs renewing every 5 years with a D4 medical."}${soon?" Lorry entitlement runs out soon: get the D4 medical and renewal done first.":""}${pts>=6?` ${pts} points: check more often and talk to the driver. 12 points within 3 years usually means a ban.`:""}</p>
  ${(soon||truthC!=="ce"&&d.lic.cats.some(c=>c[1]<bWeek()))&&!d.d4?`<button type="button" class="gmini" data-a="d4" data-v="${d.id}">${ic("doc")}Book D4 medical and renewal · £120</button>`:d.d4?`<p class="small pos">D4 done: entitlement renewed for 5 years.</p>`:""}</div>`}
 ${G.drv.every(x=>(t.a||{})[x.id])?`<button type="button" class="btn wide" data-a="tsx">File the checks</button>`:""}`}
function bTScpc(t){return `<h2>Driver CPC</h2><p class="muted">35 hours of periodic training every 5 years, on courses at a DVSA-approved training centre. These are International courses: 7 hours each, so the card is valid in the UK and the EU. The same course can't count twice in the 5 years. A course takes the driver off the road for the day.</p>
 ${G.drv.map(d=>`<div class="gform"><div class="gfh"><b>${esc(d.n)}</b><small>${`Card valid to ${bfd(d.cpcExp*7)} · ${d.cpch} of 35 hours done for the next one`}</small></div><div class="cbar"><i style="width:${Math.min(100,d.cpch/35*100)}%"></i></div>
  ${d.cpcExp-bWeek()<=104?(d.off?`<p class="small pos">On a course today.</p>`:G.phase!=="plan"?`<p class="small muted">Book courses at the start of a day.</p>`:`${(()=>{const left=BCOURSES.map((c,i)=>[c,i]).filter(x=>!(d.crsT||[]).includes(x[1]));return `${(d.crsT||[]).length?`<p class="small muted">Done this period: ${d.crsT.map(i=>esc(BCOURSES[i])).join(", ")}</p>`:""}<div class="tpick">${left.slice(0,3).map(x=>`<button type="button" data-a="cpcb" data-v="${d.id}|${x[1]}">${esc(x[0])} · 7 h · £90</button>`).join("")}</div>`})()}`):""}</div>`).join("")}
 <button type="button" class="btn wide" data-a="tsx">Done</button>`}
// ---------- workshop ----------
function bPmiMake(v){const pos=BV[v.t].pos,notes=[["Lamps and reflectors","Satisfactory",0],["Steering","Satisfactory",0],["Wheel nuts torqued, indicators fitted","Yes",0]];
 v.faults.filter(f=>!f.fixed).forEach(f=>notes.push(["Defect found",f.txt+": NOT rectified",1,f]));
 return{v:v.id,svc:Math.floor(v.brk.svc),sec:Math.floor(v.brk.sec),park:Math.floor(v.brk.park),ty:pos.map((p,i)=>({p,mm:v.ty[i],dot:v.dot[i]})),notes,fl:{},done:0,bm:"laden"}}
function bPmiTruth(r){const t={};if(r.svc<50)t.svc=1;if(r.sec<25)t.sec=1;if(r.park<16)t.park=1;r.ty.forEach((x,i)=>{const age=27-+x.dot.slice(2);if(x.mm<1)t["t"+i]=1;if(i<2&&age>10)t["t"+i]=1});r.notes.forEach((n,i)=>{if(n[2])t["n"+i]=1});return t}
function bTSpmi(t){const r=t.r,v=bVeh(r.v),tr=bPmiTruth(r),fl=r.fl,done=r.done;
 const row=(k,a,b,c)=>`<tr class="${fl[k]?"fl":""} ${done?(tr[k]?(fl[k]?"okr":"missr"):(fl[k]?"falr":"")):""}" data-a="${done?"":"pmf"}" data-v="${k}"><td>${a}</td><td>${b}</td><td>${c||""}</td></tr>`;
 return `<h2>Safety inspection report</h2><p class="muted">${esc(v.reg)} is off the road today for its inspection. Tap every line that needs repair before you sign it off as roadworthy.</p>
 <div class="gform pmi"><div class="gfh"><b>Safety inspection record</b><small>${esc(v.reg)} · ${esc(BV[v.t].n)} · ${v.km.toLocaleString("en-GB")} km · ${bfd(G.day)}</small></div>
 <h4>Brake performance</h4>${done?"":`<div class="tpick">${[["laden","Laden roller brake test · +£60"],["road","Road test only"]].map(o=>`<button type="button" data-a="pmbm" data-v="${o[0]}" class="${r.bm===o[0]?"on":""}">${o[1]}</button>`).join("")}</div>`}
 ${r.bm==="laden"?`<table class="ptab"><tr><th>Brake</th><th>Efficiency</th><th></th></tr>${row("svc","Service",r.svc+"%")}${row("sec","Secondary",r.sec+"%")}${row("park","Parking",r.park+"%")}</table>`:`<p class="small warnc">Road test: "brakes pull up straight, feel fine." No efficiency figures, so a weak brake can't be seen. DVSA expects a laden roller brake test at every inspection.</p>`}
 <h4>Tyres <small>(tread, DOT code week then year)</small></h4><table class="ptab"><tr><th>Position</th><th>Tread</th><th>DOT</th></tr>${r.ty.map((x,i)=>row("t"+i,x.p+(i<2?" (steer)":""),x.mm.toFixed(1)+" mm",x.dot)).join("")}</table>
 <h4>Inspector's notes</h4><table class="ptab">${r.notes.map((n,i)=>row("n"+i,n[0],n[1],"")).join("")}</table></div>
 ${done?`<div class="gout ${done.miss?"bad":"ok"}"><b>${ic(done.miss?"alert":"check")}${done.found} repaired · ${done.miss} missed · ${done.wrong} not needed</b><p>Minimums: service brake 50%, secondary 25%, parking 16%. Tread at least 1 mm across three-quarters of the breadth. No tyre over 10 years old on a front steered axle. Defects must be rectified before use.</p></div>${done.miss||done.wrong?bWhy(["road","wts"]):""}
 <button type="button" class="btn wide" data-a="tsx">File the record (keep 15 months)</button>`:`<button type="button" class="btn wide" data-a="pmis">Repair flagged items and sign off</button>`}`}
function bTSmot(t){const v=bVeh(t.v),opt=t.o||{};
 if(t.res)return `<h2>Annual test: ${esc(v.reg)}</h2><div class="gout ${t.res.p?"ok":"bad"}"><b>${ic(t.res.p?"check":"x")}${t.res.p?"Pass":"Fail"}</b><p>${esc(t.res.x)}</p></div>${t.res.p?"":bWhy(["wts","road"])}<button type="button" class="btn wide" data-a="tsx">Done</button>`;
 return `<h2>Annual test: ${esc(v.reg)}</h2><p class="muted">Certificate expires ${bfd(v.test)}. The lorry is off the road today for the test. Bring the plating certificate.</p>
 <div class="gform"><label class="gchk"><input type="checkbox" data-a="moto" data-v="pre" ${opt.pre?"checked":""}><span><b>Pre-test inspection</b><small>£180. The garage checks and fixes it first.</small></span></label>
 <label class="gchk"><input type="checkbox" data-a="moto" data-v="lad" ${opt.lad?"checked":""}><span><b>Present it laden</b><small>DVSA advice: at least 65% of design axle weight, so the brake test is accurate.</small></span></label></div>
 <button type="button" class="btn wide" data-a="motb">Take the test · £450</button>`}
// a prohibited lorry stays off the road until it's put right
function bClearPn(v){if(!v.pn)return;const ok=!v.faults.some(f=>!f.fixed&&f.sev>=2)&&!v.ty.some((mm,i)=>mm<1||(i<2&&27-+v.dot[i].slice(2)>10))&&G.day<=v.test;if(ok){v.pn=0;v.hist.unshift({d:G.day,t:"Prohibition cleared"})}}
function bTS(){const t=G.ts,f={anal:bTSanal,cards:bTScards,vu:bTSvu,chk:bTSchk,cpc:bTScpc,qual:bTSqual,pmi:bTSpmi,mot:bTSmot,pi:bTSpi,mv:bTSmv,vat:bTSvat}[t.k];if(t.k==="pi"||t.k==="mv")return `<div class="gts">${t.k==="pi"&&G.pi&&G.pi.step===0?`<button type="button" class="gback" data-a="tsx">${ic("left")}Back</button>`:""}${f(t)}</div>`;
 return `<div class="gts"><button type="button" class="gback" data-a="tsx">${ic("left")}Back</button>${f(t)}</div>`}
function bActTask(a,v){
 if(a==="ts"){const k=v.replace(/\d+$/,""),id=+(v.match(/\d+$/)||[])[0]||0;
  if(k==="pmi"){const ve=bVeh(id);ve.vor=1;G.ts={k,v:id,r:bPmiMake(ve)}}else if(k==="mot"){bVeh(id).vor=1;G.ts={k,v:id,o:{lad:1}}}else G.ts={k};bSave();bRender();scrollTo(0,0);return 1}
 if(a==="tsx"){G.ts=null;bSave();bRender();return 1}
 if(a==="tsdone"){G.did[v]=1;G.ts=null;bSave();bRender();return 1}
 if(a==="anald"){G.ts.d=+v;G.ts.o=null;bSave();bRender();return 1}
 if(a==="ando"){G.ts.o=G.ts.o===v?null:v;bSave();bRender();return 1}
 if(a==="anm"){const[k,m]=v.split("|");G.ts.m=G.ts.m||{};G.ts.m[k]=m;bSave();bRender();return 1}
 if(a==="ansub"){const m=G.ts.m||{},who={};let found=0,miss=0,wrong=0;bLastWeekRecs().forEach(r=>r.days.forEach(h=>{const f=m[r.id+":"+h.day],tr=h.inf||[];
   if(tr.length){const hit=tr.find(x=>x.k===f);if(hit){found++;tr.forEach(x=>x.h=1);who[r.id]=(who[r.id]||0)+1;const dd=bDrv(r.id);if(dd)dd.infr=(dd.infr||0)+1}else{miss++;const mk=tr[0].k==="daily"?"hours":"breaks";G.miss[mk]=(G.miss[mk]||0)+1}}else if(f&&f!=="none")wrong++}));
  G.ts.res={found,miss,wrong,who};bSave();bRender();return 1}
 if(a==="dlc"){G.drv.forEach(d=>d.card=G.day);G.ts.run=1;bSave();bRender();return 1}
 if(a==="tcr"){const d=bDrv(+v);d.tcr=1;d.tc+=260;bSave();bRender();return 1}
 if(a==="dlv"){G.veh.forEach(x=>x.vu=G.day);G.ts.run=1;bSave();bRender();return 1}
 if(a==="chkd"){G.ts.d=+v;bSave();bRender();return 1}
 if(a==="chka"){const[id,x]=v.split("|"),d=bDrv(+id);G.ts.a=G.ts.a||{};G.ts.a[id]=x;d.chk=G.day;d.seen=bCan(d,"CE")?"C+E":bCan(d,"C")?"C":"none";bSave();bRender();return 1}
 if(a==="d4"){const d=bDrv(+v);d.d4=1;bQRenew(d,"lic");bPay(-120,`D4 medical and licence renewal, ${d.n}`,"med");d.seen=bCan(d,"CE")?"C+E":"C";bSave();bRender();return 1}
 if(a==="cpcb"){const[di,ci]=String(v).split("|"),d=bDrv(+di);d.off=1;d.crsT=d.crsT||[];if(ci!=null)d.crsT.push(+ci);bQRenew(d,"cpc");if(d.cpch===0)d.crsT=[];bPay(-90,`Driver CPC course, ${d.n}`,"staff");G.jobs.forEach(j=>{if(j.a&&j.a.d===d.id&&j.date===G.day)j.a=null});bSave();bRender();return 1}
 if(a==="pmf"){const r=G.ts.r;r.fl[v]=!r.fl[v];bSave();bRender();return 1}
 if(a==="pmbm"){const r=G.ts.r;r.bm=v;if(v==="road"){delete r.fl.svc;delete r.fl.sec;delete r.fl.park}bSave();bRender();return 1}
 if(a==="pmis"){const r=G.ts.r,tr=bPmiTruth(r),ve=bVeh(r.v);let found=0,miss=0,wrong=0,cost=180;
  Object.keys(r.fl).filter(k=>r.fl[k]).forEach(k=>{if(tr[k]){found++;if(k==="svc"||k==="sec"||k==="park"){ve.brk={svc:gri(56,64),sec:gri(30,40),park:gri(20,26)};cost+=320}else if(k[0]==="t"){const i=+k.slice(1);ve.ty[i]=14;ve.dot[i]=String(bWeek()%52+1).padStart(2,"0")+"27";cost+=450}else{const f=r.notes[+k.slice(1)][3];if(f)f.fixed=1;cost+=180}}else{wrong++;cost+=60}});
  Object.keys(tr).forEach(k=>{if(!r.fl[k]){miss++;G.miss.road=(G.miss.road||0)+1}});
  if(r.bm==="laden")cost+=60;ve.faults=ve.faults.filter(f=>!f.fixed);ve.faults.forEach(f=>f.hidden=0);bPay(-cost,`Safety inspection${r.bm==="laden"?" with laden brake test":""} and repairs, ${ve.reg}`,"maint");r.done={found,miss,wrong};
  (ve.pmis=ve.pmis||[]).push({d:G.day,gap:G.day-ve.insp,lim:bInt(ve)*7,bm:r.bm,miss});if(ve.pmis.length>20)ve.pmis.shift();ve.insp=G.day;ve.odF=0;bClearPn(ve);
  ve.hist.unshift({d:G.day,t:`Safety inspection: ${found} repaired, ${miss} missed`});bSave();bRender();return 1}
 if(a==="moto"){G.ts.o=G.ts.o||{};G.ts.o[v]=!G.ts.o[v];bSave();return 1}
 if(a==="motb"){const ve=bVeh(G.ts.v),o=G.ts.o||{};let r=bPmiTruth(bPmiMake(ve)),bad=Object.keys(r).length>0;bPay(-(450+(o.pre?180:0)),`Annual test${o.pre?" and pre-test inspection":""}, ${ve.reg}`,"maint");
  if(o.pre&&bad){ve.brk={svc:gri(56,64),sec:gri(30,40),park:gri(20,26)};ve.ty=ve.ty.map((mm,i)=>mm<2?14:mm);ve.faults=[];bad=false;bPay(-400,`Pre-test repairs, ${ve.reg}`,"maint")}
  const p=!bad&&Math.random()>(o.lad?.04:.2);let x;
  if(p){ve.test=Math.max(ve.test,G.day)+365;x="New certificate issued, valid for 12 months.";bClearPn(ve)}else x=bad?"Failed on defects your maintenance should have caught. Repair them and retest.":"The brakes couldn't be properly assessed unladen. Present it laden and retest.";
  ve.hist.unshift({d:G.day,t:`Annual test: ${p?"pass":"fail"}`});G.ts.res={p,x};bSave();bRender();return 1}
 if(a==="cal"){const ve=bVeh(+v);ve.cal=G.day+730;ve.vor=1;bPay(-120,`Tachograph calibration, ${ve.reg}`,"maint");ve.hist.unshift({d:G.day,t:"Tachograph calibrated"});bToast(`${ve.reg} calibrated. Off the road today.`);bSave();bRender();return 1}
 if(a==="svc"){const ve=bVeh(+v);ve.svcKm=ve.km+60000;ve.vor=1;bPay(-380,`Service, ${ve.reg}`,"maint");ve.hist.unshift({d:G.day,t:"Full service"});bToast(`${ve.reg} serviced. Off the road today.`);bSave();bRender();return 1}
 if(a==="fix"){const[vid,i]=v.split(":"),ve=bVeh(+vid),f=ve.faults[+i];bPay(-(f.sev>=3?450:f.sev===2?250:60),`Repair: ${f.txt}, ${ve.reg}`,"maint");ve.faults.splice(+i,1);ve.hist.unshift({d:G.day,t:"Repaired: "+f.txt});bClearPn(ve);bSave();bRender();return 1}
 return 0}
