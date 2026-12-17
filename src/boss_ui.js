// ---------- Transport Boss v2: screens ----------
const bEl=()=>$("#v-game");
const bTop=()=>`<div class="gtopb"><span class="gname"><i>${ic("truck")}</i>Transport Boss</span><button type="button" class="ghelp" data-a="help" aria-label="How to play">?</button><a class="gtrain" href="#learn">${ic("book")}<span class="gtw">Staff training</span><span class="gtn">Training</span></a></div>`;
let BTIMER=null,BDET=null;
function bToast(t){document.querySelectorAll(".gtoast").forEach(x=>x.remove());const e=document.createElement("div");e.className="gtoast";e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2800)}
function bHud(){const b=bBand(),clock=G.phase==="run"?ghm(G.t):G.phase==="plan"?"05:45":"";
 return `<div class="ghud"><div class="bclk"><div><b>${bfds(G.day)}</b><span>Week ${bWeek()} · Q${G.q}</span></div>${clock?`<em class="${G.phase==="run"?"live":""}">${G.phase==="run"&&G.run?`<i></i>`:""}${clock}</em>`:""}</div>
 <div class="gst"><div><small>Bank</small><b class="${G.cash<0?"neg":""}">${gmoney(G.cash)}</b></div>
 <div><small>Repute</small><span class="grep">${[0,1,2,3,4].map(i=>`<i class="${G.rep>=i+1?"on":G.rep>i?"half":""}">${ic("shield")}</i>`).join("")}</span></div>
 <div><small>OCRS</small><span class="gband ${b[0]}"><i></i>${b[1]}</span></div></div></div>`}
function bTabs(){const un=G.phone.filter(m=>!m.read||m.ans==null&&bNeedsAns(m)).length,oc=(G.pi&&G.pi.st!=="done"?1:0)+(G.mv&&G.mv.st==="booked"?1:0)+(G.vatR&&!G.vatR.sub?1:0)+(typeof bQDue==="function"&&bQDue()[1]?1:0);
 const pq=typeof bQDue==="function"?bQDue()[1]:0,bz=(G.vatR&&!G.vatR.sub?1:0)+(G.brd&&G.brd.conf<35?1:0),oc2=(G.pi&&G.pi.st!=="done"?1:0)+(G.mv&&G.mv.st==="booked"?1:0)+((G.fines||[]).filter(f=>!f.done&&f.due!=null&&f.due-G.day<=7).length);
 return `<div class="gtabs btabs">${[["today","Today",ic("sun")],["phone","Phone",ic("phone2"),un],["people","People",ic("user"),pq],["fleet","Fleet",ic("truck")],["office","Office",ic("office"),oc2],["biz","Business",ic("bank"),bz]].map(t=>`<button type="button" data-a="tab" data-v="${t[0]}" class="${G.tab===t[0]?"on":""}">${t[2]}<span>${t[1]}</span>${t[3]?`<em class="r">${t[3]}</em>`:""}</button>`).join("")}</div>`}
const bNeedsAns=m=>m.kind==="def"||m.kind==="gd"||m.kind==="staff"||m.kind==="hol"||m.kind==="quit"||String(m.kind||"").startsWith("fm:");
// ---------- start, setup ----------
function bStartScr(){const s=bLoad();
 return `<div class="gstart"><div class="ghero">${bLorry("artic",{u:1.5})}</div><h1 class="h2">Transport Boss</h1><p class="muted">Build a haulage firm from nothing and run it to real UK rules. Cut corners and you'll answer to the traffic commissioner.</p>
 <div class="gfeat"><span>${ic("doc")}Get licensed</span><span>${ic("pound")}Price the work</span><span>${ic("truck")}Run live days</span><span>${ic("phone2")}Take the calls</span><span>${ic("wrench2")}Pass DVSA visits</span><span>${ic("shield")}Face the TC</span></div>
 ${s&&!s.over?`<button type="button" class="btn wide" data-a="cont">Continue: ${s.stage==="setup"?"setting up":bfds(s.day)}</button><h3 class="gh">Or start a new firm</h3>`:`<h3 class="gh">Choose how hard</h3>`}
 <div class="bdiff">${BDIFF.map((x,i)=>`<button type="button" class="bopt" data-a="new" data-v="${i}"><b>${x.n}</b><span>${esc(x.d)} Start with ${gmoney(x.cash)}.</span></button>`).join("")}</div>
 <p class="small muted mt8">Licence fees, financial standing and the inquiry and DVSA processes are real. Pay, wages, prices and fuel are game figures.</p></div>`}
const BSTEPS=["Your company","Operating centre","Maintenance","Insurance","Operator licence","Lorries","Drivers","Open for business"];
function bSetup(){const s=G.step,head=`<div class="bsteps">${BSTEPS.map((x,i)=>`<i class="${i<s?"done":i===s?"on":""}"></i>`).join("")}</div><p class="bstep">Step ${s+1} of ${BSTEPS.length}</p><h2 class="bh">${BSTEPS[s]}</h2>`;
 let b="";
 if(s===0)b=`<p>You're the director and transport manager of <b>${esc(G.co)}</b>, a new haulage firm in Wiltshire. You hold the Transport Manager CPC.</p>
  <div class="gform"><div class="gfh"><b>Business bank account</b><small>Share capital and a start-up loan</small></div><p class="bbig">${gmoney(G.cash)}</p><p class="small muted">Overdraft facility: ${gmoney(G.od)}</p></div>
  <div class="gnote">${ic("info")}<span>Before you can run lorries for hire or reward you need an operating centre, a maintenance contract, insurance, and a <b>standard operator licence</b> from the traffic commissioner. Then lorries and drivers.</span></div>
  <button type="button" class="btn wide" data-a="step">Let's go</button>`;
 if(s===1)b=`<p class="muted">Where your lorries are normally kept. It must be big enough, have safe access, and you must have the right to use it. It goes on your licence.</p>
  ${BOC.map((o,i)=>`<button type="button" class="bopt ${G.oc&&G.oc.k===o.k?"on":""}" data-a="oc" data-v="${i}"><b>${esc(o.n)}</b><span>Space for ${o.cap} lorries · ${gmoney(o.rent)} a week</span></button>`).join("")}
  <button type="button" class="btn wide" data-a="step" ${G.oc?"":"disabled"}>Sign the lease</button>`;
 if(s===2)b=`<p class="muted">You must have a system to keep vehicles roadworthy. Most operators contract safety inspections to a garage, but the responsibility stays with you.</p>
  <div class="gform"><div class="gfh"><b>Kestrel Commercials, Chippenham</b><small>Safety inspections £180 each, roller brake test included</small></div>
  <p class="small"><b>How often should lorries have a safety inspection?</b> Set by age, use and load: usually every 4 to 13 weeks.</p>
  <div class="tpick">${[6,8,10].map(n=>`<button type="button" data-a="mplan" data-v="${n}" class="${G.mplan===n?"on":""}">Every ${n} weeks</button>`).join("")}</div>
  <p class="small muted">Anything 12 years old or more goes on 6 weeks regardless.</p></div>
  <button type="button" class="btn wide" data-a="step" ${G.mplan?"":"disabled"}>Sign the maintenance contract</button>`;
 if(s===3){const I=G.ins;b=`<p class="muted">Two covers are compulsory: motor insurance for every lorry on the road, and employers' liability (at least £5 million) from the day you employ anyone.</p>
  ${[["el","Employers' liability, £10 million","£32 a week",1],["motor","Motor fleet insurance","about £55–£78 a week per lorry",1],["git","Goods in transit","£24 a week. Covers customers' goods",0],["pl","Public liability","£14 a week",0]].map(x=>`<label class="gchk gform"><input type="checkbox" data-a="ins" data-v="${x[0]}" ${I[x[0]]?"checked":""}><span><b>${x[1]}${x[3]?` <em class="btag">Compulsory</em>`:""}</b><small>${x[2]}</small></span></label>`).join("")}
  <button type="button" class="btn wide" data-a="step">Continue</button>`}
 if(s===4){const L=G.lic||{type:"sn",auth:2},need=bFS(L.auth),ok=G.cash>=need+257;G.lic=L;
  b=L.granted?`<div class="gok">${ic("check")}<span>Licence granted by the traffic commissioner.</span></div><div class="gform"><div class="gfh"><b>Goods vehicle operator's licence</b><small>${L.type==="si"?"Standard international":"Standard national"} · OK${gri(1000000,1999999)}</small></div><p class="small">Authorised: ${L.auth} vehicles at ${esc(G.oc.n)}. Transport manager: you. Continuation due in 5 years.</p></div><button type="button" class="btn wide" data-a="step">Next: lorries</button>`:
  L.sub?`<div class="gform"><div class="gfh"><b>Application submitted</b><small>${bfd(-63)}</small></div><p class="small">The traffic commissioner checks your finances, operating centre, maintenance arrangements, your repute and your transport manager. Your advert gives people 21 days to object. In real life this takes about 9 weeks.</p></div><button type="button" class="btn wide" data-a="licdec">Skip to the decision</button>`:
  `<p class="muted">You'll carry other people's goods for payment, so you need a <b>standard</b> licence.</p>
  <div class="tpick">${[["sn","Standard national"],["si","Standard international"]].map(o=>`<button type="button" data-a="lict" data-v="${o[0]}" class="${L.type===o[0]?"on":""}">${o[1]}</button>`).join("")}</div>
  <div class="gform"><div class="gfh"><b>Vehicles to authorise</b><small>Your operating centre holds ${G.oc.cap}</small></div>
  <div class="bstep2"><button type="button" class="gmini" data-a="lica" data-v="-1">−</button><b>${L.auth}</b><button type="button" class="gmini" data-a="lica" data-v="1">+</button></div>
  <p class="small">Financial standing: <b>${gmoney(need)}</b> (£8,000 for the first lorry, £4,500 for each extra one). You must show this is available, and keep it.</p>
  <p class="small">Your balance: <b class="${ok?"pos":"neg"}">${gmoney(G.cash)}</b></p></div>
  <label class="gchk gform"><input type="checkbox" data-a="licad" ${L.ad?"checked":""}><span><b>Advertise in the Wiltshire Times · £180</b><small>Required: it must appear between 21 days before and 21 days after you apply, so people can object.</small></span></label>
  <div class="gform"><p class="small">Application fee <b>£257</b> now. Issue fee <b>£401</b> when granted.</p></div>
  <button type="button" class="btn wide" data-a="licsub" ${ok&&L.ad?"":"disabled"}>Submit application</button>`}
 if(s===5)b=`<p class="muted">Authorised for ${G.lic.auth}. Every lorry you use goes on the licence (specified). ${G.veh.length}/${G.lic.auth} used.</p>
  ${G.veh.map(v=>`<div class="gunit"><div class="gvi">${bLorry(v.t,{u:.36,v})}</div><div><b>${esc(BV[v.t].n)} · ${esc(v.reg)}</b><small>${v.how==="lease"?"Leased":"Bought"} · ${v.age} years old · ${v.km.toLocaleString("en-GB")} km</small></div><button type="button" class="gmini x" data-a="vrem" data-v="${v.id}" aria-label="Remove ${esc(v.reg)}">${ic("x")}</button></div>`).join("")}
  ${bShop()}<button type="button" class="btn wide" data-a="step" ${G.veh.length?"":"disabled"}>Next: drivers</button>`;
 if(s===6)b=`${bRecruit()}<button type="button" class="btn wide mt8" data-a="step" ${G.drv.length?"":"disabled"}>Next</button>`;
 if(s===7){const chk=[["Operating centre",!!G.oc],["Maintenance contract",!!G.mplan],["Employers' liability insurance",G.ins.el],["Motor insurance",G.ins.motor],["Operator licence",G.lic&&G.lic.granted],["Lorries specified",G.veh.length>0],["Drivers checked and hired",G.drv.length>0]];
  b=`<ul class="glist">${chk.map(c=>`<li class="${c[1]?"ok":"caught"}"><span>${ic(c[1]?"check":"x")}</span><div>${c[0]}</div></li>`).join("")}</ul>
  <p class="muted">Your first day is ${bfdl(0)}. Work comes in every morning. Plan it, start the day, and watch it run.</p>
  <button type="button" class="btn wide" data-a="open" ${chk.every(c=>c[1])?"":"disabled"}>Open for business</button>`}
 return `<div class="bsetup">${head}${b}${s>0&&!(s===4&&G.lic&&G.lic.sub)?`<button type="button" class="gback mt8" data-a="stepb">${ic("left")}Back</button>`:""}</div>`}
function bShop(){const spec=G.veh.length,auth=G.lic?G.lic.auth:0;
 return `<h3 class="gh">Get a lorry</h3>${Object.keys(BV).map(t=>{const V=BV[t];return `<div class="gtask glor"><div>${bLorry(t,{u:.62})}<b>${esc(V.n)}</b><small>Payload ${gkg(V.pay)} · needs ${V.cat==="CE"?"C+E":"C"}</small><small>Lease (${V.lease[1]} yrs old): ${gmoney(V.lease[0])}/week · Buy used (~${V.buy[1]} yrs): ${gmoney(V.buy[0])}</small></div><div class="bbtns"><button type="button" class="btn line sm" data-a="lease" data-v="${t}">Lease</button><button type="button" class="btn line sm" data-a="buy" data-v="${t}">Buy</button></div></div>`}).join("")}
 ${spec>=auth?`<p class="small neg">You're at your authorised number (${auth}). More lorries need a variation first.</p>`:""}`}
function bRecruit(){const C=G.cand;
 return `<p class="muted">Advertise, then check every candidate before you offer. You must have employers' liability insurance first.</p>
 ${G.drv.length?`<p class="small"><b>Hired:</b> ${G.drv.map(d=>esc(d.n)+" (£"+d.rate.toFixed(2)+"/h)").join(", ")}</p>`:""}
 ${!C.length?`<button type="button" class="btn line wide" data-a="advert">${ic("doc")}Advertise for drivers · £150</button>`:C.map(c=>{const ck=c.chk;return `<div class="gform bcand"><div class="gfh"><b>${esc(c.full)}, ${c.age}</b><small>CV: licence ${c.claim}${c.adr?" · ADR":""} · ${c.yrs} years driving · wants £${c.want.toFixed(2)}/h</small></div>
  <div class="bchks">${[["rtw","Right to work"],["dvla","DVLA licence"],["dqc","Driver CPC card"],["tc","Tacho card"],["ref","References"]].map(x=>`<button type="button" class="${ck[x[0]]?"on":""}" data-a="cchk" data-v="${c.id}|${x[0]}">${ck[x[0]]?ic("check"):""}${x[1]}</button>`).join("")}</div>
  ${ck.rtw?`<p class="small ${c.rtw?"pos":"neg"}">Right to work: ${c.rtw?"share code checked, valid":"no valid documents. You can't legally employ them"}.</p>`:""}
  ${ck.dvla?bLicCard(c):""}
  ${ck.dqc?`<p class="small">Driver CPC: ${c.cpch>=35?"35 hours, card valid":`${c.cpch}/35 hours, card expires ${bfd(c.cpcExp*7)}`}.</p>`:""}
  ${ck.tc?`<p class="small">Tachograph card valid to ${bfd(c.tc*7)}.</p>`:""}
  ${ck.ref?`<p class="small">Reference: "${c.rush?"Quick driver, gets it done. Sometimes cuts it fine on his breaks.":c.ref?"Reliable, careful, good with customers.":"Left on short notice. Would not re-employ."}"</p>`:""}
  <p class="boffh">Offer an hourly rate</p><div class="boff">${[c.want-1,c.want,c.want+1].map(w=>`<button type="button" class="btn line sm" data-a="offer" data-v="${c.id}|${w.toFixed(2)}">£${w.toFixed(2)}${w===c.want?"<small>asked</small>":""}</button>`).join("")}<button type="button" class="gmini x" data-a="reject" data-v="${c.id}" aria-label="Turn down ${esc(c.full)}">${ic("x")}</button></div></div>`}).join("")}`}
// ---------- today ----------
function bDayPlan(d){const js=G.jobs.filter(j=>j.date===G.day&&j.a&&j.a.d===d.id).sort((a,b)=>a.ready-b.ready);if(!js.length)return null;
 const tr={d:d.id,rushRoll:1};const segs=bSched(tr,Math.max(6,js[0].ready-(bRtH(G.oc.k,js[0].from)+.25)),0,bTasks(d,js));
 return{js,segs,dr:segs.filter(s=>s.ty==="drive").reduce((a,s)=>a+s.e-s.s,0),wo:segs.filter(s=>s.ty!=="brk").reduce((a,s)=>a+s.e-s.s,0),st:segs[0].s,en:segs[segs.length-1].e,km:segs.reduce((a,s)=>a+(s.km||0),0)}}
function bJobCard(j){const d=j.a&&bDrv(j.a.d),v=j.a&&bVeh(j.a.v),fut=j.date>G.day,tags=[[gkg(j.kg),""],[`${Math.round(j.km)} km`,""],[`Ready ${ghm(j.ready)} · due ${ghm(j.due)}`,""]],cu=bCust(j.c);
 if(j.bl)tags.unshift(["Backload","g"]);if(cu.chk&&cu.r!=="good")tags.push([cu.r==="risky"?"High credit risk":"Slow payer","r"]);
 if(j.state==="lost")return `<div class="gjob lost"><div class="gjt"><div><b>${esc(j.load)}</b><small>${esc(j.c)} · ${esc(BPL[j.from][0])} → ${esc(BPL[j.to][0])}</small></div><span class="gpay">${j.q?gmoney(j.q):"—"}</span></div><p class="small muted">${j.lostBy?`Lost: they went with someone about ${gmoney(j.lostBy)} cheaper.`:"Declined."}</p></div>`;
 if(j.sp==="small")tags.push(["Small load?","w"]);else if(j.adr)tags.push(["Dangerous goods","r"]);if(j.sp==="lq")tags.push(["Limited quantities","w"]);if(j.sp==="intl")tags.push(["International","p"]);if(j.sp==="wide")tags.push(["Wide load","w"]);if(j.sp==="rush")tags.push(["Urgent","r"]);if(j.two)tags.push([j.leg===2?"Parked up: deliver this morning":"Night out","p"]);{const R=bRte(j.from,j.to);if(R.cf>.45)tags.push(["Busy roads","w"])}
 return `<div class="gjob ${j.a?"on":""}"><div class="gjt"><div><b>${esc(j.load)}</b><small>${esc(j.c)} · ${esc(BPL[j.from][0])} → ${esc(BPL[j.to][0])}${fut?` · <b>${bfds(j.date)}</b>`:""}</small></div><span class="gpay">${j.state==="enq"?(j.offer?`<small>Offer</small>${gmoney(j.offer)}`:`<small>Price wanted</small>`):gmoney(j.pay)}</span></div>
 <div class="gtags">${tags.map(x=>`<span class="gtag ${x[1]}">${esc(x[0])}</span>`).join("")}</div>${j.note?`<p class="gjn">${esc(j.note)}</p>`:""}
 ${j.sp==="wide"?`<button type="button" class="gmini ${j.notified?"done":""}" data-a="notify" data-v="${j.id}">${ic(j.notified?"check":"doc")}${j.notified?"Police notified "+bfds(j.notified):"Send police notice"}</button>`:""}
 <div class="gja">${j.state==="enq"?(j.offer?`<button type="button" class="btn line sm" data-a="qacc" data-v="${j.id}">Accept ${gmoney(j.offer)}</button><button type="button" class="gmini" data-a="qopen" data-v="${j.id}">Counter</button><button type="button" class="gmini x" data-a="qdec" data-v="${j.id}">${ic("x")}</button>`:`<button type="button" class="btn line sm" data-a="qopen" data-v="${j.id}">${ic("pound")}Price it</button><button type="button" class="gmini x" data-a="qdec" data-v="${j.id}">${ic("x")}</button>`):
 j.sub?`<span class="gwho">${ic("truck")}Subcontracted: ${esc(j.sub.n)} · ${gmoney(j.sub.cost)}</span><button type="button" class="gmini x" data-a="unsub" data-v="${j.id}">${ic("x")}</button>`:
 fut?(j.state==="booked"?`<span class="gwho">${ic("cal")}Booked for ${bfds(j.date)}</span>`:`<button type="button" class="btn line sm" data-a="book" data-v="${j.id}">${ic("cal")}Accept for ${bfds(j.date)}</button>`):
 j.a?`<span class="gwho">${ic("user")}${esc(d?d.n:"?")} · ${esc(v?v.reg:"?")}</span><button type="button" class="gmini" data-a="assign" data-v="${j.id}">Change</button><button type="button" class="gmini x" data-a="unassign" data-v="${j.id}">${ic("x")}</button>`:`<button type="button" class="btn line sm" data-a="assign" data-v="${j.id}" ${G.lic.sus>=G.day?"disabled":""}>${ic("plus")}Assign</button><button type="button" class="gmini" data-a="sub" data-v="${j.id}">Subcontract</button>`}</div></div>`}
function bPlanScr(){const today=G.jobs.filter(j=>j.date===G.day&&j.state!=="lost"),lost=G.jobs.filter(j=>j.state==="lost"),fut=G.jobs.filter(j=>j.date>G.day&&j.state!=="lost"),un=G.phone.filter(m=>m.day===G.day&&bNeedsAns(m)&&m.ans==null).length,enq=G.jobs.filter(j=>j.state==="enq").length;
 const drv=G.drv.map(d=>{const p=bDayPlan(d),st=d.sick?"Sick":d.off?(d.gar?"Garage run":d.onhol?"On holiday":"On a course"):p?"Working":"Free";return `<div class="bdrv">${bAvH(d.n)}<div><b>${esc(d.n)}</b><small class="${d.sick||d.off?"neg":""}">${st}${p?` · ${ghm(p.st)}–${ghm(p.en)} · driving ${gdur(p.dr)} · duty ${gdur(p.wo)}`:""}</small><small>This week ${gdur(d.wk.dr)} driving · last week ${gdur(d.lw.dr)}</small></div></div>`}).join("");
 const W0=today.filter(j=>(j.state==="open"||j.state==="booked")&&!j.a&&!j.sub).length,fd=G.drv.find(d=>!bDrvStatus(d)&&!bDayJobs(d).length),done=k=>`<span class="bci ok">${ic("check")}</span>`,todo=n=>`<span class="bci">${n}</span>`;
 return `${bCompToday()}<div class="gform bchk"><div class="gfh"><b>Before you start the day</b><small>Work down the list, then tap Start the day</small></div>
  <div class="bcr ${un?"":"dn"}">${un?todo(1):done()}<div><b>${un?`Answer ${un} message${un>1?"s":""}`:"Messages answered"}</b><small>${un?"Defects, time off and more: each answer is a rule":"Nothing waiting on the phone"}</small></div>${un?`<button type="button" class="gmini" data-a="tab" data-v="phone">Phone</button>`:""}</div>
  <div class="bcr ${enq?"":"dn"}">${enq?todo(2):done()}<div><b>${enq?`Price ${enq} enquir${enq>1?"ies":"y"}`:"All work priced"}</b><small>${enq?`Rate card: full cost plus ${G.rc}% (change it in Money). Or price each one below.`:"Won jobs are below"}</small></div>${enq?`<button type="button" class="gmini pri" data-a="qall">${ic("pound")}Price all</button>`:""}</div>
  ${(()=>{const any=G.jobs.some(j=>j.date===G.day&&j.a);return `<div class="bcr ${W0||!any?"":"dn"}">${W0||!any?todo(3):done()}<div><b>${W0?`Plan ${W0} won job${W0>1?"s":""}`:any?"Work planned":"Plan the work"}</b><small>${W0?"Give each driver a lorry and jobs within the hours rules":any?"Check the drivers' plans below for warnings":"Win some work first, then give each driver a lorry and jobs"}</small></div>`})()}${W0&&fd?`<button type="button" class="gmini" data-a="pdrv" data-v="${fd.id}">Plan ${esc(fd.n)}</button>`:""}</div></div>
 ${G.yd?`<div class="ydc"><div class="ydh"><b>Yesterday, ${bfds(G.yd.day)}</b><button type="button" class="gmini x" data-a="ydx" aria-label="Dismiss">${ic("x")}</button></div><div class="ydg"><span><b>${G.yd.n}</b>delivered</span><span><b>${gmoney(G.yd.inv)}</b>invoiced</span><span><b>${gmoney(G.yd.fuel)}</b>fuel</span><span><b>${G.yd.calls}</b>call${G.yd.calls===1?"":"s"}</span></div>${G.yd.late||G.yd.fail?`<p class="small neg">${G.yd.late?`${G.yd.late} late`:""}${G.yd.late&&G.yd.fail?" · ":""}${G.yd.fail?`${G.yd.fail} not delivered`:""}</p>`:""}</div>`:""}${G.lic.sus>=G.day?`<div class="gwarn">${ic("alert")}<span><b>Licence suspended until ${bfds(G.lic.sus)}.</b> Your lorries can't work. Subcontract jobs to a licensed haulier.</span></div>`:""}
 ${G.tender&&!G.tender.bid?`<button type="button" class="gnote tndn" data-a="tab" data-v="grow">${ic("doc")}<span><b>Contract tender open: ${esc(G.tender.c)}</b> · bids close ${bfds(G.tender.due)}. See it in Grow.</span></button>`:""}
 ${G.lic.cur?`<div class="gnote">${ic("info")}<span>Curtailed until ${bfds(G.lic.cur.until)}: ${esc((bVeh(G.lic.cur.v)||{}).reg||"")} can't be used.</span></div>`:""}
  <div class="seg2"><button type="button" class="${G.pv!=="week"?"on":""}" data-a="pv" data-v="day">Today</button><button type="button" class="${G.pv==="week"?"on":""}" data-a="pv" data-v="week">This week</button></div>
 ${G.pv==="week"?bWkPlan():`${(()=>{const S=bSuggest();return S.length?`<div class="sugs">${S.map(x=>`<div class="sug">${ic("bolt")}<span>${esc(x[0])}</span><button type="button" class="gmini" data-a="${x[2]}" data-v="${x[3]}">${esc(x[1])}</button></div>`).join("")}</div>`:""})()}
 <h3 class="gh">Your drivers</h3>${G.drv.length?G.drv.map(bDrvRow).join(""):`<p class="muted small">No drivers. Recruit in People, or book an agency driver.</p>`}
 ${(()=>{const W=today.filter(j=>(j.state==="open"||j.state==="booked")&&!j.a&&!j.sub);return W.length?`<h3 class="gh">Won, not planned yet</h3>${W.map(bJobCard).join("")}`:""})()}
 ${bEnqList()}
 ${(()=>{const A=today.filter(j=>j.a||j.sub);return A.length?`<details class="glost"><summary>${A.length} planned job${A.length>1?"s":""}</summary>${A.map(bJobCard).join("")}</details>`:""})()}
 ${fut.length?`<details class="glost"><summary>${fut.length} coming up on later days</summary>${fut.map(bJobCard).join("")}</details>`:""}`}
 ${lost.length?`<details class="glost"><summary>${lost.length} lost or declined</summary>${lost.map(bJobCard).join("")}</details>`:""}
 <div class="gend"><button type="button" class="btn" data-a="startday">${ic("play")}Start the day${(()=>{const n=G.jobs.filter(j=>j.date===G.day&&(j.a||j.sub)).length;return n?` · ${n} job${n>1?"s":""}`:""})()}</button></div>`}
function bCompToday(){let h="";
 if(G.pi&&G.pi.st!=="done"&&G.pi.date===G.day)h+=`<div class="gform bcomp"><div class="gfh"><b>${ic("alert")}Public inquiry today, 10:00</b><small>${esc(G.pi.venue)}. You must attend before the day starts.</small></div><button type="button" class="btn wide" data-a="pihear">Go into the hearing</button></div>`;
 else if(G.pi&&G.pi.st!=="done")h+=`<button type="button" class="gnote bwarn" data-a="tab" data-v="office">${ic("alert")}<span><b>Public inquiry on ${bfds(G.pi.date)}.</b> ${G.pi.sent?"Evidence sent.":`Evidence due ${bfds(G.pi.due)}.`} Prepare in the Office tab.</span></button>`;
 if(G.mv&&G.mv.st!=="done"&&G.mv.date===G.day)h+=`<div class="gform bcomp"><div class="gfh"><b>${ic("wrench2")}DVSA maintenance investigation, 08:00</b><small>The examiner is at the gate. Meet them before the day starts.</small></div><button type="button" class="btn wide" data-a="mvvisit">Meet the examiner</button></div>`;
 else if(G.mv&&G.mv.st==="booked")h+=`<div class="gnote">${ic("info")}<span>DVSA maintenance investigation on <b>${bfds(G.mv.date)}</b>. Get overdue inspections and repairs done first.</span></div>`;
 return h}
function bModeOf(tr,st){if(st.notStarted)return["Not started","rest"];if(st.fin)return["Finished","rest"];const s=st.seg;if(!s)return["Rest","rest"];
 const L={drive:"Driving",work:s.txt.startsWith("Loading")?"Loading":s.txt.startsWith("Unloading")?"Unloading":"Other work",brk:"Break",avail:"Availability"};return[L[s.ty],s.ty]}
function bRunScr(){
 const rows=G.trips.map(tr=>{const d=bDrv(tr.d),v=bVeh(tr.v),st=bTripState(tr,G.t),m=bModeOf(tr,st),stops=[];let acc=0;
  tr.segs.forEach(s=>{if(s.ty==="drive")acc+=s.e-s.s;else if(s.txt.startsWith("Loading")||s.txt.startsWith("Unloading"))stops.push([acc/(st.totD||1),s.txt.startsWith("Loading")?"L":"U"])});
  return `<button type="button" id="btr${tr.id}" class="btrip ${BDET===tr.id?"sel":""}" data-a="det" data-v="${tr.id}"><div class="bt1"><b>${esc(d.n)}</b><small>${esc(v.reg)}</small><span class="bmode ${m[1]}">${m[0]}</span></div>
  <div class="broute"><i class="ln"></i><i class="dn" style="width:${st.prog*100}%"></i>${stops.map(x=>`<i class="st ${x[1]}" style="left:${x[0]*100}%"></i>`).join("")}<span class="lor" style="left:${st.prog*100}%">${ic("truck")}</span></div>
  <div class="bt2"><span>${st.seg?esc(st.seg.txt):st.fin?"Back at the yard":"Starts "+ghm(tr.start)}</span><span>Driven ${gdur(st.today)} · since break ${gdur(st.cont)}</span></div></button>`}).join("");
 return `<div class="bctl"><button type="button" class="gmini" data-a="spd" data-v="0" aria-label="${G.run?"Pause":"Resume"}">${ic(G.run?"pause2":"play")}<span class="bcl">${G.run?"Pause":"Resume"}</span></button>${[1,2,4].map(x=>`<button type="button" class="gmini ${G.spd===x&&G.run?"done":""}" data-a="spd" data-v="${x}">${x}×</button>`).join("")}<button type="button" class="gmini" data-a="skip" aria-label="End of day">${ic("ff")}<span class="bcl">End of day</span><span class="bcs">End</span></button></div>
 <div class="seg2"><button type="button" class="${G.rv!=="map"?"on":""}" data-a="rv" data-v="list">Lorries</button><button type="button" class="${G.rv==="map"?"on":""}" data-a="rv" data-v="map">Map</button></div>
 ${G.rv==="map"?bMap():rows}<div id="bdet">${bDet()}</div>`}
function bDet(){let det="";const tr=G.trips.find(t=>t.id===BDET);
 if(tr){const d=bDrv(tr.d),st=bTripState(tr,G.t),done=tr.segs.filter(s=>s.s<G.t).map(s=>[s.s,Math.min(s.e,G.t),s.ty]);
  det=`<div class="gform bdet"><div class="gfh"><b>${esc(d.n)}'s tachograph today</b><small>Mode: ${bModeOf(tr,st)[0]} · driving ${gdur(st.today)} · duty so far ${gdur(done.filter(s=>s[2]!=="brk").reduce((a,s)=>a+s[1]-s[0],0))}</small></div>
  ${BAX}${bBar(done,G.t)}<table class="bsch">${tr.segs.map(s=>`<tr class="${s.e<=G.t?"past":s.s<=G.t?"now":""}"><td>${ghm(s.s)}</td><td><i style="background:${BTY[s.ty][1]}"></i>${esc(s.txt)}</td><td>${gdur(s.e-s.s)}</td></tr>`).join("")}</table></div>`}
 return det}
function bLive(){const c=document.querySelector(".bclk em");if(c)c.lastChild.textContent=ghm(G.t);if(G.rv==="map")bMapLive();
 G.trips.forEach(tr=>{const el=document.getElementById("btr"+tr.id);if(!el)return;const st=bTripState(tr,G.t),m=bModeOf(tr,st);
  const md=el.querySelector(".bmode");md.textContent=m[0];md.className="bmode "+m[1];el.querySelector(".dn").style.width=st.prog*100+"%";el.querySelector(".lor").style.left=st.prog*100+"%";
  const sp=el.querySelectorAll(".bt2 span");sp[0].textContent=st.seg?st.seg.txt:st.fin?"Back at the yard":"Starts "+ghm(tr.start);sp[1].textContent=`Driven ${gdur(st.today)} · since break ${gdur(st.cont)}`});
 const dt=document.getElementById("bdet");if(dt&&BDET)dt.innerHTML=bDet()}
function bReport(){const R=G.res;
 return `<div class="gdeb"><h2>${bfds(R.day)}: end of day</h2>
 <div class="gsum"><div><small>Invoiced</small><b class="pos">${gmoney(R.jobs.reduce((a,j)=>a+j.amt,0))}</b></div><div><small>Fuel</small><b>${gmoney(R.fuel)}</b></div><div><small>Distance</small><b>${Math.round(R.km).toLocaleString("en-GB")} km</b></div><div><small>Bank</small><b class="${G.cash<0?"neg":""}">${gmoney(G.cash)}</b></div></div>
 ${R.jobs.length?`<ul class="glist">${R.jobs.map(j=>j.transit?`<li class="ok"><span>${ic("truck")}</span><div>${esc(j.t)}<small>${esc(j.c)} · ${esc(j.d)} · night out at ${esc(j.to)}: delivers tomorrow morning, invoiced then</small></div></li>`:`<li class="${j.ok?(j.late?"missed":"ok"):"caught"}"><span>${ic(j.ok?"check":"x")}</span><div>${esc(j.t)}<small>${esc(j.c)} · ${esc(j.d)} · ${j.ok?(j.late?"Late: 15% knocked off · ":"")+gmoney(j.amt)+(j.sub?` invoiced, margin ${gmoney(j.margin)}`:" invoiced"):j.claim?`Goods damaged: ${gmoney(j.claim)} claim`:"Not delivered, not paid"}</small></div></li>`).join("")}</ul>${R.jobs.some(j=>j.claim)?bWhy(["carr"]):""}`:`<p class="muted small">No work ran today.</p>`}
 <p class="small muted">Customers pay on 30-day terms, so cash comes in a month or more after the work. Fuel and wages go out now.</p>
 <button type="button" class="btn wide mt16" data-a="nextday">${bDow(G.day)===4?"Close the week":"Next day"}</button></div>`}
function bWeekScr(){const W=G.wres,Q=G.qres;
 return `<div class="gdeb"><h2>Week ${W.wk} closed</h2>
 <ul class="glist">${W.list.map(x=>`<li class="ok"><span>${ic("user")}</span><div>${esc(x[0])}: ${gdur(x[1])} worked<small>Paid ${gmoney(x[2])} (contract minimum 45 h)</small></div></li>`).join("")}</ul>
 <div class="gsum"><div><small>Wages</small><b>${gmoney(W.wages)}</b></div><div><small>Leases</small><b>${gmoney(W.lease)}</b></div><div><small>Rent</small><b>${gmoney(W.rent)}</b></div><div><small>Insurance</small><b>${gmoney(W.ins)}</b></div>${W.ni!=null?`<div><small>Employer NI</small><b>${gmoney(W.ni)}</b></div><div><small>Pension</small><b>${gmoney(W.pen)}</b></div>`:""}${W.vtax?`<div><small>Vehicle tax</small><b>${gmoney(W.vtax)}</b></div>`:""}</div>${W.niOff?`<p class="small muted">Employment Allowance covered ${gmoney(W.niOff)} of employer's NI this week: £10,500 a tax year, then you pay it all.</p>`:""}
 ${W.fuel?`<p class="small">Diesel now £${(1.55*W.fuel).toFixed(2)} a litre before VAT (${W.fuel>=W.fuel0?"up":"down"} from £${(1.55*W.fuel0).toFixed(2)}). ${W.fuel>W.fuel0*1.02?"Check your rate card still covers it.":""}</p>`:""}
 ${Q?`<div class="gform bq"><div class="gfh"><b>Quarter ${Q.q} review</b><small>Average balance ${gmoney(Q.avg)} · financial standing ${gmoney(Q.need)}</small></div>
  <ul class="glist">${Q.goals.map(g=>`<li class="${g[1]?"ok":"caught"}"><span>${ic(g[1]?"check":"x")}</span><div>${esc(g[0])}</div></li>`).join("")}</ul>
  <div class="ggrade g${["F","C","C","B","A","S"][Q.score]}">${["F","C","C","B","A","S"][Q.score]}</div>${Q.tc?`<div class="gwarn">${ic("alert")}<span>${Q.tc>=2?"Second quarter below financial standing in a row. Expect a call-up letter.":"The traffic commissioner has written: your available funds averaged below financial standing. Show you meet it by next quarter, or you'll be called to a public inquiry."}</span></div>${bWhy(["olic","fin"])}`:""}</div>`:""}
 ${bQStory(Q)}${bWQ()}<button type="button" class="btn wide mt16" data-a="monday">Start ${bfds(G.day)}</button></div>`}
// ---------- phone ----------
function bPhoneScr(){if(!G.phone.length)return `<div class="gempty">${ic("phone2")}<b>No messages</b><span>Drivers, customers and the garage will message you here.</span></div>`;
 return `<div class="bphone">${G.phone.map(m=>{m.read=1;const opts=bMsgOpts(m);return `<div class="bmsg ${m.ans==null&&opts?"need":""}"><div class="bmh">${bAvH(m.from)}<div><b>${esc(m.from)}</b><small>${bfds(m.day)} ${ghm(m.t)}</small></div></div>
  <p class="bbub">${esc(m.txt)}</p>${m.ans!=null?`<div class="gout ${m.out[0]}"><b>${ic(m.out[0]==="ok"?"check":m.out[0]==="bad"?"x":"info")}${esc(m.out[1])}</b><p>${esc(m.out[2])}</p>${m.out[0]!=="ok"?bWhy(m.out[3]||[m.k]):""}</div>`:m.data&&m.data.why&&m.kind==="info"?bWhy(m.data.why,"Read up"):opts?`<div class="gopts">${opts.map((o,i)=>`<button type="button" class="gopt" data-a="ans" data-v="${m.id}|${i}">${esc(o)}</button>`).join("")}</div>`:""}</div>`}).join("")}</div>`}
function bMsgOpts(m){if(m.kind==="hol")return["Approve it","Decline it"];if(m.kind==="quit")return["Offer £1 an hour more to stay","Accept the notice"];if(m.kind==="def")return["Roadworthy: record it and carry on","Not roadworthy: fix it before it goes out"];if(m.kind==="gd")return GD[m.data.gd].o.map(o=>o[0]);if(m.kind==="staff")return["Yes, sort it","Not this time"];return null}
function bMsgAns(id,i){const m=G.phone.find(x=>x.id===id);if(!m||m.ans!=null)return;m.ans=i;
 if(m.kind==="def"){const D=GDEF[m.data.def],v=bVeh(m.data.v),c=i===1?"fix":"ok";
  if(c==="fix"){bPay(-(D[2]||50),`Repair: ${D[0]}, ${v.reg}`,"maint");if(D[2]>=250)v.vor=1;v.hist.unshift({d:G.day,t:"Repaired: "+D[0]})}
  else if(D[1]==="fix"){v.faults.push({txt:D[0],sev:D[2]>=250?3:2,day:G.day,fixed:0});G.miss.road=(G.miss.road||0)+1}
  G.ddr=G.ddr||{ok:0,bad:0};if(c==="ok"&&D[1]==="fix")G.ddr.bad++;else G.ddr.ok++;
  m.out=c===D[1]?["ok","Correct",D[3]+(c==="fix"&&D[2]>=250?" It's off the road today while it's repaired.":"")]:["bad","Not quite",D[3]];m.k="road"}
 else if(m.kind==="gd"){const d=GD[m.data.gd],o=d.o[i],fx=o[2];if(fx.c)bPay(fx.c,"Decision: "+o[0],"other");G.rep=Math.max(0,Math.min(5,G.rep+(fx.r||0)));G.ocrs=Math.max(0,G.ocrs+(fx.o||0));if(o[1]==="b")G.miss[d.k]=(G.miss[d.k]||0)+1;
  m.out=[{g:"ok",o:"mid",b:"bad"}[o[1]],{g:"Good call",o:"Legal, but…",b:"Costly mistake"}[o[1]],o[3]];m.k=d.k}
 else if(m.kind==="hol"){const d=bDrv(m.data.d);if(d){if(i===0){d.hol.push(m.data.date);d.leave++;d.morale=Math.min(100,d.morale+4);m.out=["ok","Approved",`Workers get 5.6 weeks' paid holiday a year: 28 days full time. ${d.n} has ${Math.max(0,28-d.leave)} left this year. Plan round ${bfds(m.data.date)}.`,["hr"]]}
   else{d.morale=Math.max(0,d.morale-8);d.hdec=(d.hdec||0)+1;m.out=[d.hdec>2?"bad":"mid","Declined",`You can refuse, with notice at least as long as the leave asked for plus a day, but you can't stop them taking their 5.6 weeks across the year.${d.hdec>2?" Refusing again and again is wearing down morale.":""}`,["hr"]]}}else m.out=["mid","Noted","They've left the company."]}
 else if(m.kind==="quit"){const d=bDrv(m.data.d);if(d){if(i===0&&d.morale>8){d.rate+=1;d.morale=Math.min(100,d.morale+30);d.qasked=0;m.out=["ok","They'll stay",`£1 an hour more, and a promise to look at their hours. Replacing a driver costs far more than keeping one.`,["emp","fat"]]}
   else{d.quit=bWorkAdd(G.day,5);m.out=["mid","Notice accepted",`${d.n} leaves on ${bfds(d.quit)}. Recruit now, or book agency drivers to cover. Watch long days and tiredness: they drive people away.`,["emp","fat"]]}}}
 else if(m.kind==="staff"){const d=G.drv.find(x=>x.n===m.from);if(d)d.morale=Math.max(0,Math.min(100,d.morale+(i===0?6:-6)));m.out=i===0?["ok","Sorted","Looking after drivers keeps them, and keeps them honest."]:["mid","Noted","Fair enough, but morale matters: unhappy drivers call in sick and leave."]}
 if(G.rep<=0){G.rep=.25;bPICall("rep")}bSave();bRender()}
// ---------- office, fleet, money, grow ----------
function bDue(days,lim){return days>lim?"bad":days>=lim-7?"warn":""}
function bRow(k,ttl,sub,stat,cls,btn){const done=G.did[k];return `<div class="gtask ${done?"done":""}"><div><b>${esc(ttl)}</b><small>${sub}</small>${stat?`<small class="gl ${cls||""}">${stat}</small>`:""}</div>${done?`<span class="gdone">${ic("check")}Done</span>`:`<button type="button" class="btn line sm" data-a="ts" data-v="${k}">${btn||"Open"}</button>`}</div>`}
function bCompOffice(){let h="";const p=G.pi,M=G.mv;
 if(p&&p.st!=="done")h+=`<div class="gform bcomp"><div class="gfh"><b>${ic("alert")}Public inquiry, ${bfdl(p.date)}</b><small>Called ${bfds(p.called)} · evidence ${p.sent?"sent "+bfds(p.sent):"due "+bfds(p.due)}</small></div><p class="small">${p.iss.map(x=>esc(BPII[x.k].t(x.n||1))).join(" ")}</p><button type="button" class="btn sm" data-a="ts" data-v="pi">${p.sent?"Review the letter":"Read the letter and prepare"}</button></div>`;
 if(M&&M.st==="booked")h+=`<div class="gform bcomp"><div class="gfh"><b>${ic("wrench2")}DVSA maintenance investigation, ${bfds(M.date)}</b><small>${M.why?esc(M.why):"Routine visit"}</small></div><p class="small">The examiner checks the lorries in the yard, 15 months of records, defect reporting, tyres, prohibitions and you as transport manager.</p></div>`;
 if((G.und||[]).length)h+=`<h3 class="gh">Undertakings on your licence</h3><ul class="glist">${G.und.map(u=>`<li class="${u.br?"caught":"ok"}"><span>${ic(u.br?"alert":"check")}</span><div>${esc(BUND[u.k][0])}<small>Since ${bfds(u.from)}${u.br?` · broken ${u.br} time${u.br>1?"s":""}`:""}</small></div></li>`).join("")}</ul>`;
 const hist=(G.piLog||[]).map(l=>`<li class="${l.out==="none"?"ok":"caught"}"><span>${ic("doc")}</span><div>Public inquiry: ${esc(BPIO[l.out][0])}<small>${bfds(l.day)} · transport manager repute ${l.tm}</small></div></li>`).concat((G.mvLog||[]).map(l=>`<li class="${l.ov==="S"||l.ov==="M"?"ok":"caught"}"><span>${ic("wrench2")}</span><div>Maintenance investigation: ${esc(BMVO["SMUR".indexOf(l.ov)][1].toLowerCase())}<small>${bfds(l.day)}</small></div></li>`));
 if(hist.length)h+=`<h3 class="gh">Licence record</h3><ul class="glist">${hist.join("")}</ul>`;return h}
function bOffice(){if(!G.drv.length)return `<p class="muted">No drivers yet.</p>`;const cd=Math.max(...G.drv.map(d=>G.day-d.card)),vu=G.veh.length?Math.max(...G.veh.map(v=>G.day-v.vu)):0,ck=Math.max(...G.drv.map(d=>G.day-d.chk)),R=bLastWeekRecs();
 return `${bCompOffice()}<div class="gnote">${ic("info")}<span>The transport manager's paperwork. None of it happens unless you do it, and DVSA can check any of it.</span></div>
 <a class="gtrcard" href="#learn"><span class="nodeico gtri">${ic("book")}</span><span><b>Staff training</b><br><span class="small muted">Unsure of a rule? Videos, lessons, flashcards and tests for every unit.</span></span>${ic("arrow")}</a>
 ${G.vatR?`<h3 class="gh">Accounts</h3><div class="gtask ${G.vatR.sub?"done":""}"><div><b>VAT return, quarter ${G.vatR.q}</b><small>Due by ${bfds(G.vatR.due)} through your MTD software</small>${G.vatR.sub?"":`<small class="gl ${G.day>G.vatR.due?"bad":G.vatR.due-G.day<8?"warn":""}">${G.day>G.vatR.due?"Late":"Due in "+(G.vatR.due-G.day)+" days"}</small>`}</div>${G.vatR.sub?`<span class="gdone">${ic("check")}Sent</span>`:`<button type="button" class="btn line sm" data-a="ts" data-v="vat">Open</button>`}</div>`:""}
 <h3 class="gh">Tachographs</h3>${bRow("anal","Tachograph analysis",R.length?`Last week's records for ${R.length} driver${R.length>1?"s":""}. Find the infringements, then debrief.`:"No records from last week yet.",R.length&&!G.did.anal?"Due this week":"","warn")}
 ${bRow("cards","Driver card downloads","At least every 28 days.",`Oldest: ${cd} day${cd===1?"":"s"} ago`,bDue(cd,28),"Open")}
 ${bRow("vu","Vehicle unit downloads","At least every 90 days.",`Oldest: ${vu} day${vu===1?"":"s"} ago`,bDue(vu,90),"Open")}
 <h3 class="gh">Drivers</h3>${bRow("chk","DVLA licence checks","About every 3 months, more often with points, and before anyone new drives.",G.drv.some(d=>d.seen==="Not checked")?"New driver not checked":ck>900?"":`Oldest: ${ck} day${ck===1?"":"s"} ago`,G.drv.some(d=>d.seen==="Not checked")?"bad":bDue(ck,91),"Open")}
 ${(()=>{const [n,b]=bQDue(),L=G.drv.filter(d=>!d.agency).flatMap(d=>bQItems(d).filter(q=>q.exp-bWeek()<=12).map(q=>`${esc(d.n)}: ${q.t.toLowerCase()} ${q.exp<bWeek()?"expired":"expires "+bfd(q.exp*7)}`));return bRow("qual","Driver qualifications","Licence, Driver CPC, tacho card and ADR dates.",L.join("<br>"),b?"bad":n?"warn":"","Open")})()}
 ${bRow("cpc","Driver CPC courses","Book 7-hour courses towards each driver's next 35 hours.","","","Open")}`}
function bFleet(){const plan=G.phase==="plan";
 return `<h3 class="gh">Lorries</h3>${G.veh.map(v=>{const iv=bInt(v),pd=G.day-v.insp,minT=Math.min(...v.ty),open=v.faults.filter(f=>!f.hidden);
  const st=[pd>iv*7?["bad","Inspection overdue"]:pd>=iv*7-7?["warn","Inspection "+bfds(v.insp+iv*7)]:null,G.day>v.test?["bad","Test expired"]:v.test-G.day<35?["warn","Test "+bfds(v.test)]:null,G.day>v.cal?["bad","Calibration expired"]:v.cal-G.day<35?["warn","Calibration "+bfds(v.cal)]:null,v.km>v.svcKm?["bad","Service overdue"]:null,minT<2?["warn","Tyres low"]:null,open.length?["bad",`${open.length} fault${open.length>1?"s":""}`]:null].filter(Boolean),isOpen=G.vx&&G.vx[v.id]!=null?G.vx[v.id]:st.some(x=>x[0]==="bad");
  return `<details class="gform bveh" data-vx="${v.id}"${isOpen?" open":""}><summary class="bvh"><div class="gvi">${bLorry(v.t,{u:.55,vor:v.vor,v})}</div><div><b>${esc(v.reg)}</b><small>${esc(BV[v.t].n)} · ${v.age} yrs · ${v.km.toLocaleString("en-GB")} km${v.pn?' · <b class="neg">prohibited until put right</b>':v.vor?' · <b class="neg">off the road today</b>':""}</small><span class="bvst">${st.length?st.map(x=>`<em class="${x[0]}">${esc(x[1])}</em>`).join(""):`<em class="ok">${ic("check")}All in date</em>`}</span></div><i class="bvch">${ic("arrow")}</i></summary>
  <div class="bvs"><div class="${pd>iv*7?"bad":pd>=iv*7-7?"warn":""}"><small>Safety inspection</small><b>${pd>iv*7?"Overdue":"Due "+bfds(v.insp+iv*7)}</b><small>every ${iv} weeks${(v.pmis||[]).filter(p=>!p.first).slice(-1).map(p=>p.bm==="laden"?" · laden RBT":" · road test").join("")}</small></div>
  <div class="${G.day>v.test?"bad":v.test-G.day<35?"warn":""}"><small>Annual test</small><b>${G.day>v.test?"Expired":"to "+bfds(v.test)}</b></div>
  <div class="${G.day>v.cal?"bad":v.cal-G.day<35?"warn":""}"><small>Tacho calibration</small><b>${G.day>v.cal?"Expired":"to "+bfds(v.cal)}</b><small>every 2 years</small></div>
  <div class="${v.km>v.svcKm?"bad":v.svcKm-v.km<5000?"warn":""}"><small>Service</small><b>${v.km>v.svcKm?"Overdue":"at "+Math.round(v.svcKm/1000)+"k km"}</b></div>
  <div class="${minT<2?"warn":""}"><small>Lowest tyre</small><b>${minT.toFixed(1)} mm</b><small>last measured</small></div></div>
  ${open.length?`<ul class="glist">${open.map((f,i)=>`<li class="caught"><span>${ic("alert")}</span><div>${esc(f.txt)}<small>Reported ${bfds(f.day)}</small></div><button type="button" class="gmini" data-a="fix" data-v="${v.id}:${v.faults.indexOf(f)}">Repair</button></li>`).join("")}</ul>`:""}
  ${plan&&!v.vor?`<div class="bvact"><button type="button" class="gmini" data-a="ts" data-v="pmi${v.id}"><b>Safety inspection</b><small>£180</small></button><button type="button" class="gmini" data-a="ts" data-v="mot${v.id}"><b>Annual test</b><small>DVSA fee</small></button><button type="button" class="gmini" data-a="cal" data-v="${v.id}"><b>Calibrate tacho</b><small>£120</small></button><button type="button" class="gmini" data-a="svc" data-v="${v.id}"><b>Service</b><small>£380</small></button></div>`:plan?"":`<p class="small muted">Book workshop jobs at the start of a day.</p>`}
  ${plan?`<button type="button" class="gmini vrm" data-a="vrem" data-v="${v.id}">${v.how==="lease"?"Hand back early":"Sell"}</button>`:""}${v.hist.length?`<details class="small"><summary>History</summary>${v.hist.slice(0,8).map(h=>`<p class="small">${bfds(h.d)}: ${esc(h.t)}</p>`).join("")}</details>`:""}</details>`}).join("")}
 <h3 class="gh">Drivers</h3>${G.drv.map(d=>{const bk=(d.hol||[]).filter(x=>x>=G.day),f=d.fat||0,cpcD=d.cpcExp*7-G.day,pills=[];
  if(d.quit)pills.push(["bad","Leaving "+bfds(d.quit)]);if(f>=80)pills.push(["bad","Very tired"]);else if(f>=60)pills.push(["warn","Tired"]);if(d.morale<40)pills.push(["warn","Low morale"]);if(cpcD<0)pills.push(["bad","Driver CPC expired"]);else if(cpcD<60)pills.push(["warn","CPC due soon"]);if(bk.length)pills.push(["","Holiday booked"]);
  const k="d"+d.id,isOpen=G.vx&&G.vx[k]!=null?G.vx[k]:pills.some(p=>p[0]==="bad");
  return `<details class="gform bveh bdrv3" data-vx="${k}"${isOpen?" open":""}><summary class="bvh"><div class="gvi">${bAvH(d.n,1)}</div><div><b>${esc(d.full)}${d.agency?' <em class="chip p">Agency</em>':""}</b><small>${esc(d.seen)}${d.adr?" · ADR":""} · £${d.rate.toFixed(2)}/h · driven ${gdur(d.wk.dr)} this week</small><span class="bvst">${pills.length?pills.map(p=>`<em class="${p[0]}">${esc(p[1])}</em>`).join(""):`<em class="ok">${ic("check")}Fit to drive</em>`}</span></div><i class="bvch">${ic("arrow")}</i></summary>
  <div class="dstat"><div><small>Driving</small><b>${gdur(d.wk.dr)}</b></div><div><small>Other work</small><b>${gdur(d.wk.wo)}</b></div><div><small>Last week</small><b>${gdur(d.lw.dr)}</b></div></div>
  <div class="dmet"><span>Tiredness</span><div class="bmor ft"><i style="width:${f}%"></i></div><span>Morale</span><div class="bmor"><i style="width:${d.morale}%"></i></div></div>
  ${d.agency?`<small class="muted">Agency driver, today only.</small>`:`<div class="dfoot"><span>Holiday left <b>${Math.max(0,28-(d.leave||0))} of 28 days</b></span><span>Driver CPC <b>to ${bfd(d.cpcExp*7)}</b></span><span>Contract <b>45 h a week</b></span></div>${bk.length?`<small>Holiday booked: ${bk.map(bfds).join(", ")}</small>`:""}${d.disc?`<small>On file: ${BDISC[d.disc].toLowerCase()}</small>`:""}`}</details>`}).join("")}
 ${bWhy(["fat","emp"],"Looking after drivers")}`}
function bMoney(){const rec=G.rec.reduce((a,r)=>a+r.amt,0),nx=G.rec.slice().sort((a,b)=>a.due-b.due)[0],wk=G.drv.reduce((a,d)=>a+d.guar*d.rate,0)+G.veh.reduce((a,v)=>a+(v.how==="lease"?BV[v.t].lease[0]:0)+(G.ins.motor?BV[v.t].ins:0),0)+(G.oc?G.oc.rent:0),fs=bFS(G.auth),avg=G.fsd.length?G.fsd.reduce((a,b)=>a+b,0)/G.fsd.length:bAvail();
 return `<div class="ggrid"><div><small>Bank</small><b class="${G.cash<0?"neg":""}">${gmoney(G.cash)}</b><small>Overdraft limit ${gmoney(G.od)}</small></div><div><small>Owed to you</small><b>${gmoney(rec)}</b><small>${nx?`Next ${gmoney(nx.amt)} on ${bfds(nx.due)}`:"Nothing outstanding"}</small></div>
 <div><small>Weekly fixed costs</small><b>${gmoney(wk)}</b><small>Wages, leases, rent, insurance</small></div><div class="${avg<fs?"bad":""}"><small>Financial standing</small><b>${gmoney(fs)}</b><small>Available funds, quarter average ${gmoney(avg)}</small></div></div>
 <div class="ggrid"><div><small>Diesel</small><b>£${(1.55*G.fuel).toFixed(2)}</b><small>a litre before VAT · changes weekly</small></div><div><small>Bad debts</small><b class="${G.bad?"neg":""}">${gmoney(G.bad||0)}</b><small>Customers who went bust</small></div></div>
 <h3 class="gh">Cash-flow forecast</h3>${bCashFc()}
 <h3 class="gh">Profit and loss <small>this quarter so far</small></h3>${bPL(G.pl.cur)}${G.pl.last?`<details class="glost"><summary>Last quarter</summary>${bPL(G.pl.last)}</details>`:""}
 <p class="small muted">Profit isn't cash. Sales count when you invoice; the money arrives a month or more later. Depreciation spreads the cost of lorries you bought.</p>${bWhy(["fin"],"Reading the accounts")}
 <h3 class="gh">VAT</h3><div class="ggrid"><div><small>Collected this quarter</small><b>${gmoney(G.vat.out)}</b><small>on payments received</small></div><div><small>Reclaimable</small><b>${gmoney(G.vat.inp)}</b><small>on fuel, repairs, leases</small></div></div>
 <p class="small muted">Prices are plus VAT at 20%. You hold the difference for HMRC until the quarter's return is due.${G.vatR?` Return due ${bfds(G.vatR.due)}: ${gmoney(G.vatR.b1-G.vatR.b4)}.`:""}</p>
 <h3 class="gh">Your real costs</h3>${(()=>{const M=bMyCost();return M?`<div class="ggrid"><div><small>Standing cost</small><b>${gmoney(M.day)}</b><small>per lorry per day</small></div><div><small>Running cost</small><b>${(M.km*100).toFixed(0)}p</b><small>per km</small></div></div><p class="small muted">From your last ${M.weeks} week${M.weeks>1?"s":""} of accounts: wages, leases, insurance, rent and depreciation per lorry-day; fuel and repairs per km.</p><button type="button" class="btn line sm" data-a="myc">${G.myc?"Price with standard costs":"Price with my real costs"}</button>`:`<p class="small muted">After a full week of trading, your real cost per day and per km appear here, ready to use in your rate card.</p>`})()}
 <h3 class="gh">Rate card</h3><div class="gform"><div class="gfh"><b>Quote at full cost plus ${G.rc}%</b><small>Starting price in "Price all" and when you price a job</small></div><div class="qprice"><button type="button" class="gmini" data-a="rc" data-v="-5">−5%</button><b>${G.rc}%</b><button type="button" class="gmini" data-a="rc" data-v="5">+5%</button></div>${bWhy(["cost"],"Costing")}</div>
 <h3 class="gh">Money owed to you</h3>${G.rec.length?`<div class="brec">${G.rec.slice().sort((a,b)=>a.due-b.due).map(r=>{const od=G.day-r.due;return `<div class="${od>0?"od":""}"><div><b>${esc(r.c||r.txt)}</b><small>${esc(r.txt)} · ${gmoney(r.amt)} · ${od>0?`<b class="neg">${od} day${od>1?"s":""} overdue</b>`:`due ${bfds(r.due)}`}${r.lc?` · claimed ${gmoney(r.lc)} + interest`:""}</small></div>${od>0?`<div class="bbtns">${r.ch?"":`<button type="button" class="gmini" data-a="chase" data-v="${r.id}">Chase</button>`}${r.lc?"":`<button type="button" class="gmini" data-a="claim" data-v="${r.id}">Claim ${gmoney(bLateFix(r.amt))} + interest</button>`}</div>`:""}</div>`}).join("")}</div>
 <p class="small muted">Late Payment Act: on overdue business invoices you can claim interest at 8% above the Bank of England base rate, plus a fixed £40, £70 or £100 depending on the size of the debt.</p>${bWhy(["comm"],"Payments and credit")}`:`<p class="small muted">Nothing owed.</p>`}
 <details class="glost"><summary>Customers and credit checks (${Object.keys(G.cust||{}).length})</summary><div class="brec">${Object.values(G.cust||{}).map(c=>`<div><div><b>${esc(c.n)}</b><small>${c.gone?"In administration":c.chk?{good:"Pays on time",slow:"Slow payer",risky:"High risk: ask for payment upfront"}[c.r]:"Credit not checked"}${c.rel<.95?" · unhappy with you":""}</small></div>${c.chk?"":`<button type="button" class="gmini" data-a="cchk2" data-v="${esc(c.n)}">Credit check · £15</button>`}</div>`).join("")}</div></details>
 <h3 class="gh">Bank statement</h3><div class="bled">${G.led.slice(0,40).map(l=>`<div><span>${bfds(l.d)}</span><span>${esc(l.t)}</span><b class="${l.a<0?"":"pos"}">${l.a===0?"—":(l.a<0?"":"+")+gmoney(l.a)}</b></div>`).join("")}</div>`}
function bGrow(){const spec=G.veh.length;
 return `${bGrowCard()}${G.tender?bTenderSheet():""}${bConList()}${bRivCard()}<h3 class="gh">Your licence</h3><div class="ggrid"><div><small>Licence</small><b>${G.lic.type==="si"?"Standard international":"Standard national"}</b>${G.lic.up?`<small>International from ${bfds(G.lic.up)}</small>`:""}</div><div><small>Authorised</small><b>${G.lic.auth} vehicles</b>${G.lic.var?`<small>+1 from ${bfds(G.lic.var)}</small>`:""}</div><div><small>Specified</small><b>${spec}</b><small>Margin ${G.lic.auth-spec}</small></div><div><small>Operating centre</small><b>${G.oc.cap} spaces</b></div></div>
 <h3 class="gh">Licence changes</h3>
 ${G.lic.var?"":`<div class="gtask"><div><b>Variation: authorise 1 more vehicle</b><small>£257 fee, newspaper advert £180, decision in about 2 weeks. Financial standing rises to ${gmoney(bFS(G.lic.auth+1))}.</small></div><button type="button" class="btn line sm" data-a="var">Apply</button></div>`}
 ${G.lic.type==="si"||G.lic.up?"":`<div class="gtask"><div><b>Upgrade to standard international</b><small>£257 fee. Needed for hire or reward abroad.</small></div><button type="button" class="btn line sm" data-a="upg">Apply</button></div>`}
 ${bShop()}<h3 class="gh">Recruit</h3>${bRecruit()}
 <h3 class="gh">Agency drivers</h3><div class="gtask"><div><b>Drive Force Recruitment</b><small>C+E drivers at £24 an hour plus VAT, minimum 9 hours, booked for today. Check their licence like anyone else's.</small></div><button type="button" class="btn line sm" data-a="agency" ${G.phase==="plan"?"":"disabled"}>Book one</button></div>
 <h3 class="gh">Insurance</h3>${[["git","Goods in transit","£24 a week"],["pl","Public liability","£14 a week"]].map(x=>`<label class="gchk gform"><input type="checkbox" data-a="ins" data-v="${x[0]}" ${G.ins[x[0]]?"checked":""}><span><b>${x[1]}</b><small>${x[2]}</small></span></label>`).join("")}
 ${bAchList()}
 <h3 class="gh">Game</h3><div class="seg3">${BDIFF.map((x,i)=>`<button type="button" class="${bDf()===x?"on":""}" data-a="diff" data-v="${i}"><b>${x.n}</b><small>${esc(x.d)}</small></button>`).join("")}</div><p class="small muted">Changing it now changes how often trouble happens, how choosy customers are and how often they go bust. Your bank balance stays as it is.</p><div class="bbtns"><button type="button" class="gmini" data-a="snd">${ic("bolt")}Sound: ${bSndOn()?"on":"off"}</button>${navigator.vibrate?`<button type="button" class="gmini" data-a="hap">${ic("phone")}Vibration: ${(()=>{try{return localStorage.getItem("tt_hap")!=="0"}catch(e){return true}})()?"on":"off"}</button>`:""}<button type="button" class="gmini" data-a="corestart">${ic("info")}Restart the guide</button><button type="button" class="gmini" data-a="restart">${ic("again")}Start a new firm</button></div>`}
// ---------- call modal ----------
function bCallScr(){const c=G.call,o=G.lastOut;
 return `<div class="bcall"><div class="bcb"><div class="bcr">${bAvH(c.who)}<div><small>Incoming call · ${ghm(G.t)}</small><b>${esc(c.who)}</b></div></div><p class="bbub">${esc(c.txt)}</p>
 <div class="gopts">${c.opts.map((x,i)=>`<button type="button" class="gopt" data-a="callans" data-v="${i}">${esc(x[0])}</button>`).join("")}</div></div></div>`}
function bOutScr(){const o=G.lastOut;return `<div class="bcall"><div class="bcb"><div class="gout ${o[0]}"><b>${ic(o[0]==="ok"?"check":o[0]==="bad"?"x":"info")}${esc(o[1])}</b>${o[2].split("\n").map(x=>`<p>${esc(x)}</p>`).join("")}</div>${o[0]!=="ok"&&o[3]?bWhy(o[3]):""}<button type="button" class="btn wide" data-a="outok">Carry on</button></div></div>`}
// ---------- results ----------
function bResult(){const weak=Object.entries(G.miss).sort((a,b)=>b[1]-a[1]).slice(0,5);
 return `<div class="gres"><div class="ggrade gF">${G.over==="bust"?"£":"!"}</div><h2>${G.over==="bust"?"Out of money":"Licence revoked"}</h2><p class="muted">${G.over==="bust"?"The bank stopped your payments past the overdraft limit. The firm went into administration.":"After a public inquiry, the traffic commissioner revoked your licence, disqualified the company and found that you lost your good repute as transport manager."} You lasted until ${bfds(G.day)}.</p>
 ${weak.length?`<h3 class="gh">Rules to revisit</h3><div class="gweak">${weak.map(([k,n])=>`<a href="#lesson/${k}">${esc(T[k]||k)}<em>${n}</em></a>`).join("")}</div>${bWhy(weak.map(x=>x[0]).slice(0,3),"Start with these")}`:""}
 <button type="button" class="btn wide mt16" data-a="new">Start a new firm</button></div>`}
// ---------- render & actions ----------
function bRender(){const el=bEl();if(!el)return;let body;
 if(!G)body=bStartScr();else if(G.over)body=bResult();else if(G.stage==="setup")body=bSetup();
 else if(G.ts)body=bHud()+bTS();
 else{const P={today:()=>G.phase==="plan"?bPlanScr():G.phase==="run"?bRunScr():G.phase==="report"?bReport():bWeekScr(),phone:bPhoneScr,office:()=>bNavTab("office"),fleet:()=>bNavTab("fleet"),money:()=>bNavTab("biz"),grow:()=>bNavTab("biz"),people:()=>bNavTab("people"),biz:()=>bNavTab("biz")};
  body=`${bHud()}${bTabs()}${bCoachCard()}<div class="gpanel">${P[G.tab]()}</div>`;if(G.call)body+=bCallScr();else if(G.lastOut)body+=bOutScr()}
 const y=scrollY;el.innerHTML=`${bTop()}<div class="game">${body}</div>`;
 const ab=el.querySelector(".gtopb");el.style.setProperty("--abh",(ab?ab.offsetHeight:0)+"px");
 if(G&&G.phase==="run"&&G.tab==="today")scrollTo(0,y);if(G&&G.stage!=="setup"&&!G.over)bCoachHL(el);
 el.onclick=e=>{const b=e.target.closest("[data-a]");if(!b||!el.contains(b))return;bAct(b.dataset.a,b.dataset.v,b)};
 bLoop()}
function bLoop(){clearInterval(BTIMER);BTIMER=null;if(!G||G.phase!=="run"||!G.run||G.call||G.lastOut)return;
 BTIMER=setInterval(()=>{if(!bEl()||bEl().hidden||view()!=="game"){clearInterval(BTIMER);return}if(document.getElementById("vid"))return;
  bTick(.025*G.spd);if(G.phase!=="run"||G.call){bSave();bRender();return}if(G.tab==="today")bLive();else{const c=document.querySelector(".bclk em");if(c)c.lastChild.textContent=ghm(G.t)}},100)}
// a bottom-sheet confirmation, so a stray tap can't spend money
function bConfirm(t,txt,ok,fn){document.querySelectorAll(".gtoast").forEach(x=>x.remove());const el=document.createElement("div");el.className="gsheet";
 el.innerHTML=`<div class="gsb bconf"><div class="gsh"><b>${esc(t)}</b><small>${esc(txt)}</small></div><div class="grow2"><button type="button" class="btn ghost" data-x="1">Not now</button><button type="button" class="btn" data-ok="1">${esc(ok)}</button></div></div>`;
 el.addEventListener("click",e=>{const b=e.target.closest("button");if(e.target===el||(b&&b.dataset.x)){el.remove();return}if(b&&b.dataset.ok){el.remove();fn()}});document.body.appendChild(el);setTimeout(()=>el.classList.add("on"),320)}
function bSheet(j){const job=G.jobs.find(x=>x.id===j),cur=job.a||{};let sd=cur.d,sv=cur.v;
 const el=document.createElement("div");el.className="gsheet";const draw=()=>{el.innerHTML=`<div class="gsb"><div class="gsh"><b>${esc(job.load)}</b><small>${gkg(job.kg)} · ${esc(BPL[job.from][0])} → ${esc(BPL[job.to][0])} · ${Math.round(job.km)} km · ready ${ghm(job.ready)}, due ${ghm(job.due)}</small></div>
  <h3 class="gh">Driver</h3><div class="gch">${G.drv.map(d=>{const p=bDayPlan(d),dis=d.sick||d.off;return `<button type="button" data-d="${d.id}" class="${sd===d.id?"on":""}" ${dis?"disabled":""}><b>${esc(d.n)}</b><small>${dis?(d.sick?"Sick":d.gar?"Garage run":d.onhol?"On holiday":"On a course"):d.seen==="Not checked"?"Licence not checked":d.seen}${d.adr?" · ADR":""}</small><small>${p?`Today: driving ${gdur(p.dr)}${(()=>{const x=G.jobs.find(y=>y.date===job.date&&y.a&&y.a.d===d.id&&y.id!==job.id);const vv=x&&bVeh(x.a.v);return vv?" · "+esc(vv.reg):""})()}`:"Free today"} · week ${gdur(d.wk.dr)}</small></button>`}).join("")}</div>
  <h3 class="gh">Lorry</h3><div class="gch">${G.veh.map(v=>{const us=G.jobs.filter(x=>x.id!==job.id&&x.date===job.date&&x.a&&x.a.v===v.id&&!x.sub),who=[...new Set(us.map(x=>x.a.d))].map(i=>bDrv(i)).filter(Boolean),other=who.some(d=>d.id!==sd),sdD=sd!=null&&bDrv(sd),why=typeof bVehFits==="function"?bVehFits(v,[job],sdD||null):"";
   const st=who.length?`${other?"Tasked":"Already"}: with ${who.map(d=>d.n).join(", ")} · ${us.length} job${us.length>1?"s":""}`:"Free today";
   return `<button type="button" data-v="${v.id}" class="${sv===v.id?"on":""}" ${v.vor||other?"disabled":""}><b>${esc(BV[v.t].n)}</b><small>${gkg(BV[v.t].pay)} payload · ${esc(v.reg)}</small><small class="${v.vor||other?"neg":who.length?"pos":""}">${v.pn?"Prohibited":G.lic.cur&&G.lic.cur.v===v.id?"Curtailed":v.vor?"Off the road":esc(st)}</small>${why&&!v.vor&&!other?`<small class="neg">${esc(why)}</small>`:""}</button>`}).join("")}</div>
  <div class="grow2"><button type="button" class="btn ghost" data-x="1">Cancel</button><button type="button" class="btn" data-ok="1" ${sd&&sv?"":"disabled"}>Assign</button></div></div>`};
 draw();el.addEventListener("click",e=>{const b=e.target.closest("button");if(e.target===el||(b&&b.dataset.x)){el.remove();return}if(!b)return;
  if(b.dataset.d){sd=+b.dataset.d;const x=G.jobs.find(y=>y.date===job.date&&y.a&&y.a.d===sd&&y.id!==job.id&&!y.sub);if(x)sv=x.a.v;else if(sv!=null&&G.jobs.some(y=>y.id!==job.id&&y.date===job.date&&y.a&&y.a.v===sv&&y.a.d!==sd&&!y.sub))sv=null;draw()}if(b.dataset.v){sv=+b.dataset.v;draw()}if(b.dataset.ok){if(job.date===G.day&&typeof bHrsBlock==="function"){const dd=bDrv(sd),jx=G.jobs.filter(y=>y.date===job.date&&y.a&&y.a.d===sd&&y.id!==job.id&&!y.sub).concat([job]),why=dd?bHrsBlock(dd,jx):"";if(why&&typeof bNoxTry==="function"&&bNoxTry(dd,jx,sv,()=>{job.a={d:sd,v:sv};job.state="booked";el.remove();bSave();bRender()}))return;if(why){bToast(`Can't plan that: ${why}. Work must be planned so drivers can keep to the rules.`);return}}job.a={d:sd,v:sv};job.state="booked";el.remove();bSave();bRender()}});document.body.appendChild(el);setTimeout(()=>el.classList.add("on"),320)}
function bAct(a,v,el){
 if(a==="help"){bHelp();return}
 if(bActTask(a,v)||bActComp(a,v)||bActTrade(a,v)||bActPlus(a,v))return;
 if(a==="new"){if(G&&!G.over&&G.stage!=="setup"&&G.day>0&&!confirm("Start a new firm? Your current one will be lost."))return;bNew(v==null?1:+v);G.cand=[];bRender();scrollTo(0,0);return}
 if(a==="cont"){G=bMig(bLoad());bRender();return}
 if(a==="restart"){if(confirm("Start a new firm? This one will be lost.")){bNew();bRender()}return}
 if(a==="tab"){G.tab=v;BDET=null;if(G.coach){G.coach.tabs=G.coach.tabs||{};G.coach.tabs[v]=1}bSave();bRender();scrollTo(0,0);return}
 // setup
 if(a==="step"){G.step++;bSave();bRender();scrollTo(0,0);return}
 if(a==="stepb"){G.step=Math.max(0,G.step-1);bSave();bRender();return}
 if(a==="oc"){G.oc=BOC[+v];bSave();bRender();return}
 if(a==="mplan"){G.mplan=+v;bSave();bRender();return}
 if(a==="ins"){G.ins[v]=G.ins[v]?0:1;bSave();if(G.stage!=="setup")bToast(G.ins[v]?"Cover added":"Cover cancelled");return}
 if(a==="lict"){G.lic.type=v;bSave();bRender();return}
 if(a==="lica"){G.lic.auth=Math.max(1,Math.min(G.oc.cap,G.lic.auth+ +v));bSave();bRender();return}
 if(a==="licad"){G.lic.ad=G.lic.ad?0:1;bSave();bRender();return}
 if(a==="licsub"){bPay(-257,"Operator licence application fee","lic");bPay(-180,"Newspaper advert for the licence application","lic");G.lic.sub=1;bSave();bRender();return}
 if(a==="licdec"){G.lic.granted=1;G.auth=G.lic.auth;bPay(-401,"Operator licence issue fee","lic");bSave();bRender();return}
 if(a==="lease"||a==="buy"){const auth0=G.lic?G.lic.auth:0;if(G.veh.length>=auth0){bToast("At your authorised number: you need a variation first.");return}if(a==="buy"&&G.cash<BV[v].buy[0]){bToast("Not enough money.");return}
  const V=BV[v];bConfirm(a==="lease"?`Lease a ${V.n}?`:`Buy a ${V.n}?`,a==="lease"?`About ${V.lease[1]} years old, ${gmoney(V.lease[0])} a week. It goes on your licence as a specified vehicle.`:`Used, about ${V.buy[1]} years old, ${gmoney(V.buy[0])} from the bank today. Older lorries need more maintenance.`,a==="lease"?`Lease it · ${gmoney(V.lease[0])}/week`:`Buy it · ${gmoney(V.buy[0])}`,()=>bAct(a+"!",v));return}
 if(a==="lease!"||a==="buy!"){a=a.slice(0,-1);const auth=G.lic?G.lic.auth:0;if(G.veh.length>=auth){bToast("At your authorised number: you need a variation first.");return}if(a==="buy"&&G.cash<BV[v].buy[0]){bToast("Not enough money.");return}
  const ve=bAddVeh(v,a);bToast(`${BV[v].n} ${ve.reg} ${a==="lease"?"leased":"bought"} and specified on the licence.`);if(G.stage!=="setup"&&!G.ins.motor)bToast("No motor insurance!");bSave();bRender();return}
 if(a==="advert"){bPay(-150,"Driver job advert","staff");G.cand=[0,1,2,3].map(()=>{const c=bCand(G.day);c.id=G.nid++;return c});bSave();bRender();return}
 if(a==="cchk"){const[id,k]=v.split("|"),c=G.cand.find(x=>x.id===+id);c.chk[k]=1;bSave();bRender();return}
 if(a==="reject"){G.cand=G.cand.filter(x=>x.id!==+v);bSave();bRender();return}
 if(a==="offer"){const[id,w]=v.split("|"),c=G.cand.find(x=>x.id===+id);if(!G.ins.el){bToast("You need employers' liability insurance before you employ anyone.");return}
  if(!c.chk.rtw){bToast("Check their right to work first: it's a legal requirement.");return}if(!c.rtw){bToast("No right to work in the UK: you can't employ them.");return}
  if(+w<c.want-.5&&Math.random()<.7){bToast(`${c.n} turned the offer down.`);G.cand=G.cand.filter(x=>x!==c);bSave();bRender();return}
  const d=bHire(c,+w);d.want=c.want;d.morale=+w>=c.want?75:55;G.cand=G.cand.filter(x=>x!==c);bToast(`${c.n} accepted. ${d.seen==="Not checked"?"Do a DVLA check before they drive.":""}`);bSave();bRender();return}
 if(a==="open"){G.stage="run";G.day=0;G.tab="today";G.fsd=[];bMorning();bRender();scrollTo(0,0);return}
 if(a==="vrem"){const ve=bVeh(+v),setup=G.stage==="setup",lease=ve.how==="lease";
  const cost=setup?0:lease?BV[ve.t].lease[0]*4:0,back=lease?0:Math.round(BV[ve.t].buy[0]*(setup?1:.8));
  bConfirm(lease?(setup?`Cancel the lease on ${ve.reg}?`:`Hand back ${ve.reg}?`):(setup?`Return ${ve.reg} to the dealer?`:`Sell ${ve.reg}?`),
   lease?(setup?"Nothing to pay: it hasn't been used yet.":`Ending a lease early costs 4 weeks' rental: ${gmoney(cost)}.`):(setup?`You get the full ${gmoney(back)} back: it hasn't been used yet.`:`The dealer offers ${gmoney(back)}, 80% of what you paid.`),
   lease?(setup?"Cancel lease":`Hand back (${gmoney(cost)})`):(setup?`Refund ${gmoney(back)}`:`Sell for ${gmoney(back)}`),()=>{
   if(cost)bPay(-cost,`Early lease return, ${ve.reg}`,"veh");if(back)bPay(back,`${setup?"Refund":"Sale"}: ${BV[ve.t].n} ${ve.reg}`,"capex");
   G.veh=G.veh.filter(x=>x!==ve);G.jobs.forEach(j=>{if(j.a&&j.a.v===ve.id){j.a=null;if(j.state==="booked")j.state="open"}});if(G.lic&&G.lic.cur&&G.lic.cur.v===ve.id)G.lic.cur=null;
   bToast(`${ve.reg} removed from your licence.`);bSave();bRender()});return}
 // licence changes
 if(a==="var"){bPay(-437,"Licence variation: fee £257 and advert £180","lic");G.lic.var=G.day+14;bSave();bRender();return}
 if(a==="upg"){bPay(-257,"Licence upgrade to standard international","lic");G.lic.up=G.day+14;bSave();bRender();return}
 // planning
 if(a==="assign"){bSheet(+v);return}
 if(a==="unassign"){const j=G.jobs.find(j=>j.id===+v);j.a=null;j.state="open";bSave();bRender();return}
 if(a==="book"){const j=G.jobs.find(j=>j.id===+v);j.state="booked";bToast(`Booked for ${bfds(j.date)}. Assign it on the day.`);bSave();bRender();return}
 if(a==="notify"){const j=G.jobs.find(j=>j.id===+v);if(!j.notified){let clear=0,d=G.day+1;while(d<j.date){if(bDow(d)<5)clear++;d++}j.notified=G.day;if(clear<2){j.lateN=1;bToast("Less than 2 clear working days' notice: too late for this date.")}else bToast("Police notified with "+clear+" clear working days.")}bSave();bRender();return}
 if(a==="startday"){if(G.pi&&G.pi.st!=="done"&&G.pi.date===G.day){bToast("Your public inquiry is this morning.");return}if(G.mv&&G.mv.st!=="done"&&G.mv.date===G.day){bToast("The DVSA examiner is waiting.");return}
  if(!G.ins.motor){bToast("You can't put lorries on the road without motor insurance.");return}if(G.phone.some(m=>m.day===G.day&&bNeedsAns(m)&&m.ans==null)){G.tab="phone";bRender();bToast("Answer today's messages first.");return}
  if(!G.jobs.some(j=>j.date===G.day&&(j.a||j.sub))){if(!confirm("No work assigned. Start the day anyway?"))return}
  G.jobs.filter(j=>j.sp==="wide"&&j.lateN).forEach(j=>j.notified=0);bStartDay();BDET=null;bRender();return}
 if(a==="spd"){if(+v===0)G.run=G.run?0:1;else{G.spd=+v;G.run=1}bSave();bRender();return}
 if(a==="skip"){let n=0;G.run=1;while(G.phase==="run"&&!G.call&&n<2000){bTick(.05);n++}bSave();bRender();return}
 if(a==="det"){BDET=BDET===+v?null:+v;if(G.coach)G.coach.det=1;document.querySelectorAll(".btrip").forEach(x=>x.classList.toggle("sel",x.id==="btr"+BDET));const dt=document.getElementById("bdet");if(dt)dt.innerHTML=bDet();return}
 if(a==="callans"){const who=G.call.who,q=G.call.txt,out=bAnswer(+v);bMsg(who,q,null,"log");G.phone[0].read=1;if(out){G.phone[0].out=out;G.phone[0].ans=+v}bSave();bRender();return}
 if(a==="outok"){G.lastOut=null;G.run=1;bSave();bRender();return}
 if(a==="nextday"){bNextDay();bRender();scrollTo(0,0);return}
 if(a==="monday"){G.wres=null;G.qres=null;G.drv.forEach(d=>{if(G.day-d.card>28)G.hid.push({s:1,k:"tacho",x:`${d.n}'s driver card download overdue`,d:d.id,day:G.day});if(G.day-d.chk>91&&d.chk>-900)G.hid.push({s:1,k:"mgr",x:`${d.n}'s licence check overdue`,d:d.id,day:G.day})});
  if(G.lic.var&&G.day>=G.lic.var){G.lic.auth++;G.auth=G.lic.auth;G.lic.var=0;bMsg("Traffic commissioner","Your variation is granted: one more vehicle authorised.",null,"info")}
  if(G.lic.up&&G.day>=G.lic.up){G.lic.type="si";G.lic.up=0;bMsg("Traffic commissioner","Your licence is now standard international.",null,"info")}
  bMorning();bRender();scrollTo(0,0);return}
 if(a==="ans"){const[id,i]=v.split("|");bMsgAns(+id,+i);return}
}
function bossGame(){if(!G||G.over){const s=bLoad();G=s||null} /* a finished firm keeps showing its result screen (with "Start a new firm") after a reload */if(G)bMig(G);if(G&&G.phase==="run")G.run=0;bRender()}
// leaving the game for training: pause the clock and save where you are
function bLeave(){clearInterval(BTIMER);BTIMER=null;if(G&&!G.over){if(G.phase==="run")G.run=0;bSave()}}

// test hook (used by automated checks)
try{window.__boss={get G(){return G},set G(x){G=x},bMVBook,bPICall,bRender,bSave}}catch(e){}
