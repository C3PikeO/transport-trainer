// ---------- v26: calendar with Day / Week / Month views and tappable events (Mitchell: "I will use the calendar to keep on track of the game") ----------
// Replaces the month-only sheet from boss_wcal. Items still come from bWItems (and every wrapper on it); bWx adds times, details and a "take me there" action.
const wHM=h=>{const m=Math.round(h*60);return String(Math.floor(m/60)%24).padStart(2,"0")+":"+String(m%60).padStart(2,"0")};
const BWCI={job:"truck",fleet:"wrench",drv:"users",off:"office",mine:"star"};
function bWx(){const raw=bWItems().filter(x=>!(x.c==="job"&&x.a==="jobs")),L=[];
 // jobs rebuilt here so the card can show the whole job
 (G.jobs||[]).forEach(j=>{if(["lost","enq","failed"].includes(j.state))return;const dr=j.a?bDrv(j.a.d):null,vh=j.a&&j.a.v!=null?bVeh(j.a.v):null,ld=j.load.split(",")[0];
  const two=j.two&&j.leg!==2,dueTx=two?`${bfds(j.date+(bDow(j.date)===4?3:1))} ${wHM(j.due)}`:wHM(j.due);
  L.push({d:j.date,c:"job",t:`${ld}${j.leg===2?" (day 2)":two?" (2 days)":""}`,s:`${j.c} · ${bTown(j.from)} to ${bTown(j.to)}${two?" · night out":""}`,tm:j.ready,te:two?Math.max(j.ready+1,20):j.due,two,j,
   lines:[["Customer",j.c],["Route",`${bTown(j.from)} → ${bTown(j.to)}`],["Collect from",wHM(j.ready)],["Deliver by",dueTx],...(two?[["Overnight","Driver takes the daily rest away, delivers next morning"]]:[]),["Load",`${j.load} · ${Math.round(j.kg).toLocaleString("en-GB")} kg`],["Distance",`${Math.round(j.km)} km round trip`],["Price",(j.q||j.pay)?`£${(j.q||j.pay).toLocaleString("en-GB")}`:"Not priced yet"],["Driver",dr?dr.n:"Not planned yet"],...(vh?[["Lorry",vh.reg]]:[]),["Status",j.state==="done"?"Delivered":j.late?"Delivered late":dr?"Planned":"Won, needs planning"],...(j.note?[["Note",j.note]]:[])],
   go:["tdgo",j.date===G.day&&!dr?"Plan":"Jobs",dr?"Open in Today":"Plan it"]})});
 raw.forEach(x=>{const y={...x,lines:[]};const t=x.t;
  const drv=(G.drv||[]).find(d=>t.includes(d.n));
  if(/^Garage:/.test(t)){y.tm=8;y.te=17;y.go=x.a==="gbkm"&&x.d>=G.day?["gbkm",x.v,x.d===G.day?"Open it":"Change or cancel"]:["dgo","fleet|Lorries","Open the lorry"]}
  else if(x.a==="ts"||x.a==="cal"||x.a==="loler"){y.go=[x.a,x.v,"Book it in"];y.lines.push(["What to do","Book a garage slot before this date. Late bookings find full days."])}
  else if(/DVSA maintenance/.test(t)){y.tm=8;y.te=12;y.go=["dgo","office|To do","Get ready"]}
  else if(/Public inquiry/.test(t)){y.tm=10;y.te=13;y.go=["dgo","office|To do","Prepare"]}
  else if(/VAT/.test(t))y.go=["dgo","biz|VAT","Open VAT"];
  else if(/Name the driver|Penalty|Discount ends/.test(t))y.go=["dgo","office|Fines","Open fines"];
  else if(/insurance/i.test(t))y.go=["dgo","office|Insurance","Open insurance"];
  else if(/ICO/.test(t))y.go=["dgo","office|Data protection","Open"];
  else if(/traffic commissioner|licence continuation/i.test(t))y.go=["dgo","office|Licence","Open licence"];
  else if(/Quarter review/.test(t)){y.tm=16;y.te=17;y.go=["dgo","biz|Board","Open the board"]}
  else if(/Tender/.test(t))y.go=["dgo","biz|Contracts","Open the tender"];
  else if(/Business review|Visit:|Watch ends/.test(t)){if(/Visit:/.test(t)){y.tm=10;y.te=11}y.go=["dgo","biz|Accounts","Open customers"]}
  else if(/1-to-1/.test(t)){y.tm=7;y.te=8;if(drv)y.go=["dprof",drv.id,"Driver profile"]}
  else if(/Toolbox talk/.test(t)){y.tm=7;y.te=7.5;y.go=["dgo","office|Training records","Training records"]}
  else if(/leaves$/.test(t))y.go=["dgo","people|Staff","Office staff"];
  else if(drv)y.go=["dprof",drv.id,"Driver profile"];
  if(x.a==="wnx")y.go=null;
  L.push(y)});
 return L.sort((a,b)=>a.d-b.d||(a.tm??99)-(b.tm??99)||(a.c<b.c?-1:1))}
const WC2={v:null,det:null};
bWCal=function(){if(!G)return;if(WC2.v==null)try{WC2.v=localStorage.getItem("tt_wcv")||"week"}catch(e){WC2.v="week"}
 if(WCS.sel==null)WCS.sel=G.day;WC2.det=null;WCS.add=0;WCS.p="";
 const el=document.createElement("div");el.className="gsheet wcal wcal2";let all=bWx();
 const F=()=>all.filter(x=>WCS.f==="all"||x.c===WCS.f),by=()=>{const o={};F().forEach(x=>(o[x.d]=o[x.d]||[]).push(x));return o};
 const mon=d=>d-bDow(d),dl=(d,o)=>bDate(d).toLocaleDateString("en-GB",o);
 const row=(x,i,showDay)=>`<button type="button" class="wev" data-we="${i}" style="--wc:${BWC[x.c][1]}"><span class="wtm">${x.tm!=null?`<b>${wHM(x.tm)}</b>${x.two?`<small>+1 day</small>`:x.te!=null?`<small>${wHM(x.te)}</small>`:""}`:`<b class="wdue">${x.c==="mine"?"Note":x.c==="drv"&&/holiday|course|off the road/i.test(x.t+x.s)?"All day":"Due"}</b>`}</span><span class="wtx"><b>${esc(x.t)}</b><small>${showDay?bfds(x.d)+" · ":""}${esc(x.s)}</small></span>${ic("chev")}</button>`;
 const idx=x=>all.indexOf(x);
 const title=()=>{const s=WCS.sel;if(WC2.v==="day")return (s===G.day?"Today · ":"")+dl(s,{weekday:"short",day:"numeric",month:"short"});
  if(WC2.v==="week"){const m=mon(s),a=bDate(m),b=bDate(m+6);return a.getMonth()===b.getMonth()?`${a.getDate()}–${b.getDate()} ${dl(m+6,{month:"short"})}`:`${dl(m,{day:"numeric",month:"short"})} – ${dl(m+6,{day:"numeric",month:"short"})}`}
  return dl(s,{month:"long",year:"numeric"})};
 const dayView=B=>{const s=WCS.sel,L=B[s]||[],tl=L.filter(x=>x.tm!=null),un=L.filter(x=>x.tm==null);
  let h0=6,h1=19;tl.forEach(x=>{h0=Math.min(h0,Math.floor(x.tm));h1=Math.max(h1,Math.ceil(x.te??x.tm+1))});const PX=46;
  // lay overlapping events side by side
  const cols=[];const pos=tl.map(x=>{const a=x.tm,b=Math.max(x.te??a+1,a+.75);let c=0;while(cols[c]!=null&&cols[c]>a)c++;cols[c]=b;return {x,a,b,c}});
  pos.forEach(p=>{p.n=Math.max(...pos.filter(q=>q.a<p.b&&q.b>p.a).map(q=>q.c))+1});
  const strip=Array.from({length:7},(_,k)=>{const d=mon(s)+k,n=(B[d]||[]).length;return `<button type="button" class="wsd${d===s?" on":""}${d===G.day?" now":""}" data-wd="${d}"><small>${"MTWTFSS"[k]}</small><b>${bDate(d).getDate()}</b><i>${n?"•".repeat(Math.min(n,3)):""}</i></button>`}).join("");
  return `<div class="wstrip">${strip}</div>
  ${un.length?`<div class="wsec"><h3 class="gh">Due and all day</h3>${un.map(x=>row(x,idx(x))).join("")}</div>`:""}
  <div class="wsec"><h3 class="gh">Timeline</h3>${tl.length?`<div class="wtl" style="height:${(h1-h0)*PX}px">${Array.from({length:h1-h0},(_,k)=>`<div class="wh" style="top:${k*PX}px"><span>${String(h0+k).padStart(2,"0")}:00</span></div>`).join("")}
   ${pos.map(p=>`<button type="button" class="wblk" data-we="${idx(p.x)}" style="--wc:${BWC[p.x.c][1]};top:${(p.a-h0)*PX}px;height:${Math.max(PX*.75,(p.b-p.a)*PX)-3}px;left:calc(52px + (100% - 54px) * ${p.c}/${p.n});width:calc((100% - 54px) / ${p.n} - 4px)"><b>${esc(p.x.t)}</b><small>${wHM(p.x.tm)}${p.x.two?" · delivers next day":p.x.te!=null?"–"+wHM(p.x.te):""}${p.n<3?" · "+esc(p.x.s):""}</small></button>`).join("")}
   ${(()=>{const c=G.phase==='run'&&G.t!=null?G.t/60:null;return s===G.day&&c!=null&&c>=h0&&c<=h1?`<div class="wnow" style="top:${(c-h0)*PX}px"></div>`:""})()}</div>`:`<p class="small muted">Nothing with a set time on this day.</p>`}</div>
  ${WCS.add?`<form class="wadd" data-wform="1"><input type="text" maxlength="80" placeholder="e.g. Dan's licence runs out" aria-label="Reminder"><div class="wqk">${(G.drv||[]).filter(d=>!d.agency).slice(0,6).map(d=>`<button type="button" class="gmini" data-wq="${esc(d.n)}'s licence runs out">${esc(d.n)}: licence</button>`).join("")}</div><div class="grow2"><button type="button" class="btn ghost" data-wc="1">Cancel</button><button type="submit" class="btn">Add on ${bfds(s)}</button></div></form>`:`<button type="button" class="btn line wide" data-wa="1">${ic("plus")}Add a reminder on this day</button>`}
  ${typeof bWPlanHTML==="function"?bWPlanHTML(s):""}`};
 const weekView=B=>{const m=mon(WCS.sel);return Array.from({length:7},(_,k)=>{const d=m+k,L=B[d]||[];return `<div class="wwd${d===G.day?" now":""}${d<G.day?" past":""}"><button type="button" class="wwh" data-wd="${d}" data-wv="day"><b>${dl(d,{weekday:"short"})}</b><span>${bDate(d).getDate()}</span>${d===G.day?"<em>Today</em>":""}<small>${L.length?L.length+" item"+(L.length>1?"s":""):""}</small>${ic("chev")}</button>${L.length?L.map(x=>row(x,idx(x))).join(""):`<p class="wnone">Nothing planned</p>`}</div>`}).join("")};
 const monthView=B=>{const n=bDate(WCS.sel),y=n.getFullYear(),mo=n.getMonth(),first=new Date(y,mo,1),lead=(first.getDay()+6)%7,dim=new Date(y,mo+1,0).getDate(),d0=bDayOf(first);
  const next=F().filter(x=>x.d>=G.day&&x.d<=G.day+14).slice(0,12);
  return `<div class="wgrid">${["M","T","W","T","F","S","S"].map(x=>`<span class="wdh">${x}</span>`).join("")}${"<span></span>".repeat(lead)}${Array.from({length:dim},(_,i)=>{const day=d0+i,L=B[day]||[],cs=[...new Set(L.map(x=>x.c))];return `<button type="button" class="wd${day===G.day?" now":""}${day===WCS.sel?" on":""}${day<G.day?" past":""}" data-wd="${day}" data-wv="day" aria-label="${bfds(day)}: ${L.length} item${L.length===1?"":"s"}"><b>${i+1}</b><span class="wdots">${cs.slice(0,4).map(c=>`<i style="background:${BWC[c][1]}"></i>`).join("")}</span>${L.length>1?`<small>${L.length}</small>`:""}</button>`}).join("")}</div>
  <p class="small muted wtip">Tap a day to open it.</p>
  ${next.length?`<div class="wsec"><h3 class="gh">Next two weeks</h3>${next.map(x=>row(x,idx(x),1)).join("")}</div>`:""}`};
 const detail=()=>{const x=all[WC2.det];if(!x)return"";const col=BWC[x.c][1],lines=x.lines&&x.lines.length?x.lines:[];
  return `<div class="gsb"><div class="wdet-h" style="--wc:${col}"><button type="button" class="nback" data-wb="1">${ic("chevl")}<span>Calendar</span></button><span class="wcat"><i style="background:${col}"></i>${BWC[x.c][0]}</span></div>
  <div class="wdet" style="--wc:${col}"><span class="wdi">${ic(BWCI[x.c]||"calw")}</span><div><h2>${esc(x.t)}</h2><p>${dl(x.d,{weekday:"long",day:"numeric",month:"long"})}${x.tm!=null?` · ${wHM(x.tm)}${x.two?" start":x.te!=null?"–"+wHM(x.te):""}`:""}${x.d===G.day?" · <b>today</b>":x.d<G.day?" · past":x.d-G.day<=7?` · in ${x.d-G.day} day${x.d-G.day>1?"s":""}`:""}</p></div></div>
  ${x.s?`<p class="wds">${esc(x.s)}</p>`:""}
  ${lines.length?`<dl class="wdl">${lines.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(String(v))}</dd>`).join("")}</dl>`:""}
  <div class="wdact">${x.go?`<button type="button" class="btn wide" data-wgo="1">${esc(x.go[2])}</button>`:""}
   ${x.a==="wnx"?`<button type="button" class="btn bad wide" data-wx="${x.v}">${ic("x")}Delete reminder</button>`:""}${x.a==="cax"&&x.d>G.day?`<button type="button" class="btn line wide" data-wcx="${x.v}">Cancel this</button>`:""}
   <button type="button" class="btn ghost wide" data-wday="${x.d}">See ${x.d===G.day?"today":"the whole day"}</button></div></div>`};
 const draw=()=>{if(WC2.det!=null){el.innerHTML=detail();return}const B=by(),v=WC2.v;
  el.innerHTML=`<div class="gsb"><div class="wch2"><button type="button" class="ghelp" data-wm="-1" aria-label="Back">${ic("chevl")}</button><b>${title()}</b><button type="button" class="ghelp" data-wm="1" aria-label="Forward">${ic("chev")}</button>${WCS.sel!==G.day||v!=="day"?`<button type="button" class="gmini" data-wt="1">Today</button>`:""}<button type="button" class="ghelp wxc" data-x="1" aria-label="Close">${ic("x")}</button></div>
  <div class="nseg wvs" role="tablist">${[["day","Day"],["week","Week"],["month","Month"]].map(([k,l])=>`<button type="button" role="tab" class="${v===k?"on":""}" aria-selected="${v===k}" data-wv="${k}">${l}</button>`).join("")}</div>
  <div class="wcf">${[["all","All"],...Object.entries(BWC).map(([k,c])=>[k,c[0]])].map(([k,l])=>`<button type="button" data-wf="${k}" aria-pressed="${WCS.f===k}">${k!=="all"?`<i style="background:${BWC[k][1]}"></i>`:""}${l}</button>`).join("")}</div>
  <div class="wbody">${v==="day"?dayView(B):v==="week"?weekView(B):monthView(B)}</div></div>`;
  const f=el.querySelector("[data-wform]");if(f){const inp=f.querySelector("input");setTimeout(()=>inp.focus({preventScroll:true}),30);f.addEventListener("submit",e=>{e.preventDefault();const t=inp.value.trim();if(!t){inp.focus();return}G.wnotes=G.wnotes||[];G.wnotes.push({id:G.nid++,day:WCS.sel,t});WCS.add=0;bSave();all=bWx();draw();bToast("Added to your calendar.")})}};
 const top=()=>{const s=el.querySelector(".gsb");if(s)s.scrollTop=0};
 draw();
 el.addEventListener("click",e=>{const b=e.target.closest("button");if(e.target===el||(b&&b.dataset.x)){el.remove();return}if(!b||b.type==="submit")return;const sb=el.querySelector(".gsb"),sy=sb?sb.scrollTop:0;let keep=1;
  const d=b.dataset;
  if(d.we!=null){WC2.det=+d.we;WC2.sy=sy;draw();top();return}
  if(d.wb){WC2.det=null;draw();const s=el.querySelector(".gsb");if(s)s.scrollTop=WC2.sy||0;return}
  if(d.wday!=null){WC2.det=null;WCS.sel=+d.wday;WC2.v="day";draw();top();return}
  if(d.wgo){const x=all[WC2.det];if(x&&x.go){el.remove();const [a,v]=x.go;if(a==="tdgo"){G.tab="today";G.subD=G.day;G.sub=G.sub||{}}bAct(a,v)}return}
  if(d.wm){const k=+d.wm;WCS.sel+=WC2.v==="day"?k:WC2.v==="week"?7*k:0;if(WC2.v==="month"){const n=bDate(WCS.sel);WCS.sel=bDayOf(new Date(n.getFullYear(),n.getMonth()+k,1))}keep=0}
  else if(d.wt){WCS.sel=G.day;keep=0}
  else if(d.wv&&d.wd==null){WC2.v=d.wv;try{localStorage.setItem("tt_wcv",d.wv)}catch(e){}keep=0}
  else if(d.wd!=null){WCS.sel=+d.wd;if(d.wv)WC2.v=d.wv;WCS.p="";WCS.add=0;keep=0}
  else if(d.wf)WCS.f=d.wf;
  else if(d.wa)WCS.add=1;else if(d.wc)WCS.add=0;
  else if(d.wq){const i=el.querySelector(".wadd input");if(i){i.value=d.wq;i.focus()}return}
  else if(d.wx){G.wnotes=(G.wnotes||[]).filter(n=>n.id!==+d.wx);bSave();all=bWx();WC2.det=null;bToast("Reminder deleted.")}
  else if(d.wcx){G.cact=(G.cact||[]).filter(a=>a.id!==+d.wcx);bSave();all=bWx();WC2.det=null;bToast("Cancelled.")}
  else if(d.wp&&typeof bWPlanAct==="function"){bWPlanAct(d.wp,WCS.sel);all=bWx()}
  else return;draw();const s2=el.querySelector(".gsb");if(s2)s2.scrollTop=keep?sy:0});
 document.body.appendChild(el);setTimeout(()=>el.classList.add("on"),30)};
try{Object.assign(window.__boss,{bWx,bWCal})}catch(e){}
