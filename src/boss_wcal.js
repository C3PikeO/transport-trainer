// ---------- v20: work calendar (Mitchell: "a quick glance where I can see everything") ----------
// Top-bar calendar button opens a month view: jobs, garage bookings, inspections and due dates, driver expiries,
// holidays and courses, office deadlines, plus your own reminders (G.wnotes), which ping the phone on the day.
Object.assign(P,{calw:"M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM4 10h16M8 3v4M16 3v4"});
const BWC={job:["Jobs","#2563eb"],fleet:["Fleet","#d97706"],drv:["Drivers","#0f9d6b"],off:["Office","#7c3aed"],mine:["Mine","#db2777"]};
const WCS={m:null,sel:null,f:"all",add:0};
const bDayOf=dt=>Math.round((new Date(dt.getFullYear(),dt.getMonth(),dt.getDate())-new Date(bDate(0).getFullYear(),bDate(0).getMonth(),bDate(0).getDate()))/864e5);
function bWItems(){const L=[],add=(d,c,t,s,a,v)=>{if(d!=null&&!isNaN(d))L.push({d:Math.round(d),c,t,s:s||"",a:a||"",v:v==null?"":v})};
 (G.jobs||[]).forEach(j=>{if(j.state==="lost"||j.state==="enq"||j.state==="failed")return;const dr=j.a?bDrv(j.a.d):null;add(j.date,"job",`${j.load.split(",")[0]}${j.leg===2?" (day 2)":""}`,`${j.c} · ${bTown(j.from)} to ${bTown(j.to)}${dr?" · "+dr.n:" · not planned yet"}${j.state==="done"?" · delivered":""}`,"jobs","")});
 (G.gbk||[]).filter(b=>!b.x).forEach(b=>{const v=bVeh(b.v),d=bDrv(b.d);add(b.day,"fleet",`Garage: ${v?v.reg:""} ${BGAR[b.k].t.toLowerCase()}`,`${BGAR[b.k].n} · taken in by ${d?d.n:"a driver"}${b.done?" · done":""}`,b.done?"":"gbkm",b.id)});
 (G.veh||[]).forEach(v=>{const iv=bInt(v);add(v.insp+iv*7,"fleet",`Safety inspection due: ${v.reg}`,`Every ${iv} weeks`,"ts",`pmi${v.id}`);add(v.test,"fleet",`Annual test due: ${v.reg}`,"Test certificate expires","ts",`mot${v.id}`);add(v.cal,"fleet",`Tachograph calibration due: ${v.reg}`,"Every 2 years","cal",v.id);add(v.vu+90,"fleet",`Vehicle unit download due: ${v.reg}`,"At least every 90 days","","");if(v.tl)add(v.tl.ex+182,"fleet",`Tail-lift examination due: ${v.reg}`,"LOLER, every 6 months","loler",v.id)});
 (G.drv||[]).filter(d=>!d.agency).forEach(d=>{add(d.card+28,"drv",`Driver card download due: ${d.n}`,"At least every 28 days","","");add(d.chk+91,"drv",`DVLA licence check: ${d.n}`,"About every 3 months","","");
  try{bQItems(d).forEach(q=>add(q.exp*7,"drv",`${q.t} expires: ${d.n}`,q.sub,"",""))}catch(e){}
  (d.hol||[]).forEach(h=>add(h,"drv",`${d.n} on holiday`,"Booked leave","",""));(d.crsL||[]).forEach(c=>add(c.d,"drv",`${d.n} on a course`,"Off the road for the day","",""));if(d.comp&&d.comp.due!=null)add(d.comp.due,"drv",`Rest payback due: ${d.n}`,"Reduced weekly rest compensation","","")});
 if(G.vatR&&!G.vatR.sub)add(G.vatR.due,"off","VAT return due",`Quarter ${G.vatR.q}`,"","");if(G.note&&!G.note.done)add(G.note.due,"off","Tell the traffic commissioner",G.note.ev,"","");
 if(G.licDay!=null)add(G.licDay+5*365,"off","Operator licence continuation","£401, every 5 years","","");
 (G.fines||[]).filter(f=>f.st==="open"||f.st==="appeal").forEach(f=>{add(f.due,"off",`${f.k==="nip"?"Name the driver":"Penalty charge due"}: ${f.reg}`,f.k==="nip"?"28 days from the notice":"After this it goes up 50%","","");if(f.due14)add(f.due14,"off",`Discount ends: ${f.reg} penalty`,`Pay £${f.disc} by today`,"","")});
 if(G.icoD!=null)add(G.icoD,"off","ICO data protection fee due","Every year","","");if(G.insR!=null)add(G.insR,"off","Fleet insurance renews",G.insC?"New policy arranged":"Get quotes before this date","","");
 if(G.pi&&G.pi.st!=="done"&&G.pi.date!=null)add(G.pi.date,"off","Public inquiry","Traffic commissioner hearing","","");if(G.mv&&G.mv.st==="booked"&&G.mv.date!=null)add(G.mv.date,"off","DVSA maintenance investigation","08:00 at your operating centre","","");
 if(G.tender&&G.tender.due!=null)add(G.tender.due,"job","Tender closes",G.tender.c||"Contract bid","","");
 (G.wnotes||[]).forEach(n=>add(n.day,"mine",n.t,"Your reminder","wnx",n.id));
 return L.sort((a,b)=>a.d-b.d||(a.c<b.c?-1:1))}
function bWCal(){if(!G)return;const now=bDate(G.day);if(WCS.m==null)WCS.m=[now.getFullYear(),now.getMonth()];if(WCS.sel==null)WCS.sel=G.day;
 const el=document.createElement("div");el.className="gsheet wcal";const all=bWItems();
 const draw=()=>{const [y,m]=WCS.m,first=new Date(y,m,1),lead=(first.getDay()+6)%7,dim=new Date(y,m+1,0).getDate(),d0=bDayOf(first),F=WCS.f,items=all.filter(x=>F==="all"||x.c===F);
  const by={};items.forEach(x=>(by[x.d]=by[x.d]||[]).push(x));const sel=by[WCS.sel]||[],next=items.filter(x=>x.d>WCS.sel&&x.d<=WCS.sel+14).slice(0,10);
  el.innerHTML=`<div class="gsb"><div class="wch"><button type="button" class="ghelp" data-wm="-1" aria-label="Previous month">${ic("left")}</button><b>${first.toLocaleDateString("en-GB",{month:"long",year:"numeric"})}</b><button type="button" class="ghelp wnx" data-wm="1" aria-label="Next month">${ic("left")}</button><button type="button" class="gmini" data-wt="1">Today</button></div>
  <div class="wcf">${[["all","All"],...Object.entries(BWC).map(([k,v])=>[k,v[0]])].map(([k,l])=>`<button type="button" data-wf="${k}" aria-pressed="${F===k}">${k!=="all"?`<i style="background:${BWC[k][1]}"></i>`:""}${l}</button>`).join("")}</div>
  <div class="wgrid">${["M","T","W","T","F","S","S"].map(x=>`<span class="wdh">${x}</span>`).join("")}${"<span></span>".repeat(lead)}${Array.from({length:dim},(_,i)=>{const day=d0+i,L=by[day]||[],cs=[...new Set(L.map(x=>x.c))];return `<button type="button" class="wd${day===G.day?" now":""}${day===WCS.sel?" on":""}${day<G.day?" past":""}" data-wd="${day}" aria-label="${bfds(day)}: ${L.length} item${L.length===1?"":"s"}"><b>${i+1}</b><span class="wdots">${cs.slice(0,4).map(c=>`<i style="background:${BWC[c][1]}"></i>`).join("")}</span>${L.length>1?`<small>${L.length}</small>`:""}</button>`}).join("")}</div>
  <div class="wday"><h3 class="gh">${WCS.sel===G.day?"Today, ":""}${bDate(WCS.sel).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}</h3>
  ${sel.length?sel.map(x=>`<div class="wit"><i style="background:${BWC[x.c][1]}"></i><span><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span>${x.a==="wnx"?`<button type="button" class="gmini wdel" data-wx="${x.v}" aria-label="Delete reminder">${ic("x")}</button>`:x.a==="cax"&&x.d>G.day?`<button type="button" class="gmini wdel" data-wcx="${x.v}" aria-label="Cancel">${ic("x")}</button>`:""}</div>`).join(""):`<p class="small muted">Nothing on this day.</p>`}
  ${WCS.add?`<form class="wadd" data-wform="1"><input type="text" maxlength="80" placeholder="e.g. Dan's licence runs out" aria-label="Reminder"><div class="wqk">${(G.drv||[]).filter(d=>!d.agency).slice(0,6).map(d=>`<button type="button" class="gmini" data-wq="${esc(d.n)}'s licence runs out">${esc(d.n)}: licence</button>`).join("")}</div><div class="grow2"><button type="button" class="btn ghost" data-wc="1">Cancel</button><button type="submit" class="btn">Add on ${bfds(WCS.sel)}</button></div></form>`:`<button type="button" class="btn line wide" data-wa="1">${ic("plus")}Add a reminder on this day</button>`}${typeof bWPlanHTML==="function"?bWPlanHTML(WCS.sel):""}</div>
  ${next.length?`<div class="wnext"><h3 class="gh">Next two weeks</h3>${next.map(x=>`<button type="button" class="wit wl" data-wd="${x.d}"><i style="background:${BWC[x.c][1]}"></i><span><b>${esc(x.t)}</b><small>${bfds(x.d)} · ${esc(x.s)}</small></span></button>`).join("")}</div>`:""}
  <div class="grow2"><button type="button" class="btn" data-x="1">Close</button></div></div>`;
  const f=el.querySelector("[data-wform]");if(f){const inp=f.querySelector("input");setTimeout(()=>inp.focus({preventScroll:true}),30);f.addEventListener("submit",e=>{e.preventDefault();const t=inp.value.trim();if(!t){inp.focus();return}G.wnotes=G.wnotes||[];G.wnotes.push({id:G.nid++,day:WCS.sel,t});WCS.add=0;bSave();all.splice(0,all.length,...bWItems());draw();bToast("Added to your calendar.")})}};
 draw();
 el.addEventListener("click",e=>{const b=e.target.closest("button");if(e.target===el||(b&&b.dataset.x)){el.remove();return}if(!b||b.type==="submit")return;const sb=el.querySelector(".gsb"),sy=sb?sb.scrollTop:0;
  if(b.dataset.wm){let [y,m]=WCS.m;m+=+b.dataset.wm;if(m<0){m=11;y--}if(m>11){m=0;y++}WCS.m=[y,m]}
  else if(b.dataset.wt){const n=bDate(G.day);WCS.m=[n.getFullYear(),n.getMonth()];WCS.sel=G.day}
  else if(b.dataset.wf)WCS.f=b.dataset.wf;
  else if(b.dataset.wd!=null){WCS.sel=+b.dataset.wd;WCS.p="";const n=bDate(WCS.sel);WCS.m=[n.getFullYear(),n.getMonth()];WCS.add=0}
  else if(b.dataset.wa)WCS.add=1;else if(b.dataset.wc)WCS.add=0;
  else if(b.dataset.wq){const i=el.querySelector(".wadd input");if(i){i.value=b.dataset.wq;i.focus()}return}
  else if(b.dataset.wx){G.wnotes=(G.wnotes||[]).filter(n=>n.id!==+b.dataset.wx);bSave();all.splice(0,all.length,...bWItems())}
  else if(b.dataset.wcx){G.cact=(G.cact||[]).filter(a=>a.id!==+b.dataset.wcx);bSave();all.splice(0,all.length,...bWItems())}
  else if(b.dataset.wp&&typeof bWPlanAct==="function"){bWPlanAct(b.dataset.wp,WCS.sel);all.splice(0,all.length,...bWItems())}
  else return;draw();const s2=el.querySelector(".gsb");if(s2&&!b.dataset.wd)s2.scrollTop=sy});
 document.body.appendChild(el);setTimeout(()=>el.classList.add("on"),30)}
// reminders ping the phone on the day
const _bMorWc=bMorning;bMorning=function(){_bMorWc();try{(G.wnotes||[]).filter(n=>n.day===G.day).forEach(n=>bMsg("Your calendar",`Reminder for today: ${n.t}`,null,"rem"))}catch(e){}};
// top-bar button
const _bRenWc=bRender;bRender=function(){_bRenWc();if(typeof document==="undefined"||!G||G.stage==="setup")return;try{const el=bEl&&bEl();const tb=el&&el.querySelector(".gtopb");if(tb&&!tb.querySelector(".gwcal")){const s=tb.querySelector(".gset")||tb.querySelector(".ghelp");const b=document.createElement("button");b.type="button";b.className="ghelp gwcal";b.dataset.a="wcal";b.setAttribute("aria-label","Work calendar");b.innerHTML=ic("calw");if(s)s.before(b)}}catch(e){}};
const _bActWc=bAct;bAct=function(a,v,el){if(a==="wcal"){bWCal();return}return _bActWc(a,v,el)};

// tap or hover a tachograph bar block for its exact times
if(typeof document!=="undefined"){let tipEl=null,tipFor=null;const hide=()=>{if(tipEl){tipEl.remove();tipEl=null;tipFor=null}};
 const show=t=>{if(tipFor===t)return;hide();tipFor=t;tipEl=document.createElement("div");tipEl.className="tbtip";tipEl.textContent=t.dataset.tip;document.body.appendChild(tipEl);
  const r=t.getBoundingClientRect(),w=tipEl.offsetWidth,h=tipEl.offsetHeight;let x=r.left+r.width/2-w/2;x=Math.max(8,Math.min(innerWidth-w-8,x));let y=r.top-h-8;if(y<8)y=r.bottom+8;tipEl.style.left=x+"px";tipEl.style.top=y+"px";
  t.classList.add("tsel");tipEl._t=t};
 const clear=()=>{if(tipEl&&tipEl._t)tipEl._t.classList.remove("tsel");hide()};
 document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest(".tbar i[data-tip]");if(t){e.stopPropagation();if(tipFor===t&&tipEl&&tipEl._src==="click")clear();else{clear();show(t);if(tipEl)tipEl._src="click"}}else clear()},true);
 document.addEventListener("pointerover",e=>{if(e.pointerType!=="mouse")return;const t=e.target.closest&&e.target.closest(".tbar i[data-tip]");if(t){if(tipFor!==t){clear();show(t);if(tipEl)tipEl._src="hover"}}else if(tipEl&&tipEl._src==="hover"&&!e.target.closest(".tbar"))clear()});
 addEventListener("scroll",clear,{passive:true});addEventListener("hashchange",clear)}
