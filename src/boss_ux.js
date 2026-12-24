// ===== Game v14 UX: docked action bar, toasts under the pinned bar, Settings sheet, livery accent, empty states =====
// Loaded after boss_meta. Wrappers only.
Object.assign(P,{gear:"M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zM19.4 13.5a7.6 7.6 0 0 0 0-3l2-1.6-2-3.4-2.4 1a7.6 7.6 0 0 0-2.6-1.5L14 2.5h-4l-.4 2.5A7.6 7.6 0 0 0 7 6.5l-2.4-1-2 3.4 2 1.6a7.6 7.6 0 0 0 0 3l-2 1.6 2 3.4 2.4-1a7.6 7.6 0 0 0 2.6 1.5l.4 2.5h4l.4-2.5a7.6 7.6 0 0 0 2.6-1.5l2.4 1 2-3.4z"});

// ---------- livery colour becomes the accent (buttons, highlights, active tab); status colours stay as they are ----------
const BACC={blue:["#0a62c9","#5aa2ff"],red:["#b3122e","#ff7a8a"],green:["#13703f","#4cc98a"],orange:["#b8530b","#ffa25c"],purple:["#5b3cc4","#a693ff"],black:["#2a2f36","#d7dbe0"],gold:["#8a6a0e","#e3bd4f"]};
function bAccApply(){const a=BACC[(G&&G.liv)||"blue"]||BACC.blue;document.body.style.setProperty("--acc",`light-dark(${a[0]},${a[1]})`)}

function bToastPos(){const box=document.querySelector(".gtoasts");if(!box)return;const g=document.querySelector("#v-game:not([hidden])"),fl=g&&(document.querySelector(".bdock")||g.querySelector(".btabs")),y=fl&&fl.getBoundingClientRect().height?fl.getBoundingClientRect().top:innerHeight-80;box.style.bottom=Math.max(12,innerHeight-y+8)+"px"}
// ---------- toasts: one small pill just above the tabs/action bar; never covers the top of the screen ----------
bToast=function(t){t=String(t).replace(/\s*\([^)]*\)\s*$/,"");const goal=/^Goal reached: /.test(t);
 let box=document.querySelector(".gtoasts");if(!box){box=document.createElement("div");box.className="gtoasts";box.setAttribute("role","status");box.setAttribute("aria-live","polite");document.body.appendChild(box)}
 bToastPos();
 let e=box.querySelector(".gtoast:not(.out)");
 if(e&&e.dataset.t===t){clearTimeout(e._k);}
 else if(e&&goal&&e.dataset.g){const n=+e.dataset.g+1;e.dataset.g=n;e.querySelector("span").textContent=n+" goals reached";clearTimeout(e._k)}
 else{if(e){e.remove()}e=document.createElement("button");e.type="button";e.className="gtoast"+(goal?" gok":"");e.dataset.t=t;if(goal)e.dataset.g=1;
  e.innerHTML='<i aria-hidden="true"></i><span></span>';e.querySelector("span").textContent=t;e.setAttribute("aria-label",t+". Tap to close");
  e.onclick=()=>{clearTimeout(e._k);e.classList.add("out");setTimeout(()=>e.remove(),200)};box.appendChild(e)}
 e._k=setTimeout(()=>{e.classList.add("out");setTimeout(()=>{e.remove();if(!box.children.length)box.remove()},220)},goal?3000:(typeof bWWFind==="function"&&bWWFind(t)?6000:2400))};

// ---------- docked action bar: the day's main button always sits just above the tabs ----------
function bDock(el){el.querySelectorAll(".bdock").forEach(x=>x.remove());if(!G||G.stage==="setup"||G.over||G.tab!=="today"||G.ts||G.call||G.lastOut)return document.body.classList.remove("hasdock");
 let btn=null,info="";const pn=el.querySelector(".gpanel")||el;
 if(G.phase==="plan"){btn=pn.querySelector(".gend .btn");const n=G.jobs.filter(j=>j.date===G.day&&(j.a||j.sub)).length,ck=el.querySelectorAll(".bchk .bcr").length,dn=el.querySelectorAll(".bchk .bcr.dn").length;info=ck?(dn===ck?"Ready to go":`${dn} of ${ck} ready`):""}
 else if(G.phase==="report"){btn=pn.querySelector('[data-a="nextday"]');info=G.res?`${gmoney((G.res.jobs||[]).reduce((a,j)=>a+(j.amt||j.pay||0),0))} invoiced today`:""}
 else if(G.phase==="week"){btn=pn.querySelector('[data-a="monday"]');info=G.wres?`Week ${G.wres.wk} closed`:""}
 if(!btn)return document.body.classList.remove("hasdock");
 const d=document.createElement("div");d.className="bdock";d.innerHTML=`<div class="bdi"><span class="bdt">${esc(info)}</span></div>`;const g=btn.closest(".gend");btn.classList.remove("wide","mt16");btn.classList.add("bdb");d.firstChild.appendChild(btn);
 if(g)g.classList.add("bdocked");el.appendChild(d);document.body.classList.add("hasdock")}

// ---------- Settings: sound, vibration, difficulty, guide, reminders and a new firm, out of Grow ----------
function bSettingsHTML(){const w=document.createElement("div");w.innerHTML=bGrow();const out=[];let take=false;
 [...w.children].forEach(k=>{if(k.matches("h3.gh")){const n=(k.childNodes[0]&&k.childNodes[0].textContent||k.textContent).trim();take=n==="Game"||n==="Reminders";if(take)out.push(`<h3 class="gh">${n==="Game"?"Game":"Office reminders"}</h3>`);return}if(take)out.push(k.outerHTML)});
 return out.join("")}
function bSettings(){document.querySelectorAll(".gsheet.bset").forEach(x=>x.remove());const el=document.createElement("div");el.className="gsheet bset";
 const draw=()=>{el.innerHTML=`<div class="gsb"><div class="gsh"><b>Settings</b><small>${esc(G.co||"")}</small></div><h3 class="gh">Background</h3>${thmOpts()}${bSettingsHTML()}<button type="button" class="btn ghost wide" data-x="1">Done</button></div>`};draw();
 el.addEventListener("click",e=>{if(e.target===el||e.target.closest("[data-x]")){el.remove();return}const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a;bAct(a,b.dataset.v,b);if(a==="restart"||a==="new"||!document.body.contains(el))return el.remove();setTimeout(()=>{if(document.body.contains(el))draw()},0)});
 document.body.appendChild(el)}

// ---------- render hook ----------
const _bRenUx=bRender;bRender=function(){if(G)bAccApply();_bRenUx();const el=bEl&&bEl();if(!el||!G)return;
 const tb=el.querySelector(".gtopb");if(tb&&!tb.querySelector(".gset")&&G.stage!=="setup"){const h=tb.querySelector(".ghelp");const s=document.createElement("button");s.type="button";s.className="ghelp gset";s.dataset.a="settings";s.setAttribute("aria-label","Settings");s.innerHTML=ic("gear");if(h)h.before(s)}
 bTodaySplit(el);bDock(el);bToastPos()};
const _bActUx=bActPlus;bActPlus=function(a,v){if(a==="settings"){bSettings();return 1}return _bActUx(a,v)};
try{Object.assign(window.__boss,{bSettings,bDock,bAccApply})}catch(e){}

// ---------- downloaded tachograph files: kept 12 months, open any file to read its records ----------
function bDlNm(k,day,n){return (k==="c"?"C_":"M_")+bDate(day).toISOString().slice(0,10).replace(/-/g,"")+"_"+String(n).toUpperCase().replace(/[^A-Z0-9]+/g,"_")+".DDD"}
function bDlKeep(){G.dlf=(G.dlf||[]).filter(f=>G.day-f.day<=365).slice(-80)}
function bDlCard(d){const from=d.card||0,days=(d.hist||[]).filter(h=>h.day>from&&h.day<=G.day).map(h=>({day:h.day,s:h.s,o:h.veh||""}));
 G.dlf.push({id:(G.dlN=(G.dlN||0)+1),k:"c",n:d.full||d.n,f:bDlNm("c",G.day,d.full||d.n),day:G.day,from,days})}
function bDlVu(v){const from=v.vu||0,days=[];G.drv.forEach(d=>(d.hist||[]).forEach(h=>{if(h.veh===v.reg&&h.day>from&&h.day<=G.day)days.push({day:h.day,s:h.s,o:d.full||d.n})}));days.sort((a,b)=>a.day-b.day);
 G.dlf.push({id:(G.dlN=(G.dlN||0)+1),k:"v",n:v.reg,t:v.t,cal:v.cal,f:bDlNm("v",G.day,v.reg),day:G.day,from,days})}
const _bActTaskDl=bActTask;bActTask=function(a,v){
 if(a==="dlc"||a==="dlv"){G.dlf=G.dlf||[];if(a==="dlc")G.drv.forEach(bDlCard);else G.veh.forEach(bDlVu);bDlKeep()}
 if(a==="dlfo"){G.ts.f=+v;G.ts.o=null;bSave();bRender();scrollTo(0,0);return 1}
 if(a==="dlfb"){G.ts.f=null;G.ts.o=null;bSave();bRender();scrollTo(0,0);return 1}
 if(a==="dlfd"){G.ts.o=G.ts.o===+v?null:+v;bSave();bRender();return 1}
 return _bActTaskDl(a,v)};
function bTSfiles(t){bDlKeep();const F=G.dlf,f=t.f!=null&&F.find(x=>x.id===t.f);
 if(!f){const grp=(k,ttl,none)=>{const L=F.filter(x=>x.k===k).slice().reverse();return `<h3 class="gh">${ttl}</h3>${L.length?`<div class="bdlL">${L.map(x=>`<button type="button" class="bdlf" data-a="dlfo" data-v="${x.id}">${ic("doc")}<span><b>${esc(x.f)}</b><small>${esc(x.n)} · downloaded ${bfd(x.day)} · ${x.days.length} day${x.days.length===1?"":"s"} of driving</small></span>${ic("arrow")}</button>`).join("")}</div>`:`<p class="small muted">${none}</p>`}`};
  return `<h2>Downloaded files</h2><p class="muted">Every download is kept here for 12 months, as the law requires. Tap a file to read what it recorded.</p>
  ${F.length?grp("c","Driver cards","No card downloads yet.")+grp("v","Vehicle units","No vehicle unit downloads yet."):`<div class="gempty">${ic("doc")}<b>No downloads yet</b><span>Download driver cards and vehicle units in Office, Tachographs. The files appear here.</span></div>`}`}
 const tot=f.days.reduce((a,h)=>a+h.s.filter(s=>s[2]==="drive").reduce((b,s)=>b+s[1]-s[0],0),0);
 const rows=f.days.map((h,i)=>{const open=t.o===i,dr=h.s.filter(s=>s[2]==="drive").reduce((a,s)=>a+s[1]-s[0],0);
  return `<div class="tday ${open?"open":""}"><button type="button" class="tdh" data-a="dlfd" data-v="${i}"><span><b>${bfds(h.day)}</b><small>${esc(h.o)} · ${ghm(h.s[0][0])}–${ghm(h.s[h.s.length-1][1])} · driving ${gdur(dr)}</small></span>${ic("arrow")}</button>${BAX}${bBar(h.s)}
  ${open?`<div class="tdet"><table>${h.s.map(g=>`<tr><td>${ghm(g[0])}–${ghm(g[1])}</td><td><i style="background:${BTY[g[2]][1]}"></i>${BTY[g[2]][0]}</td><td>${gdur(g[1]-g[0])}</td></tr>`).join("")}</table></div>`:""}</div>`}).join("");
 return `<h2 class="bdlh">${esc(f.f)}</h2>
 <div class="gsum"><div><small>${f.k==="c"?"Driver":"Vehicle"}</small><b>${esc(f.n)}</b></div><div><small>Covers</small><b>${f.days.length?bfd(f.days[0].day).slice(0,5)+"–"+bfd(f.day).slice(0,5):"No driving"}</b></div><div><small>Driving</small><b>${gdur(tot)}</b></div></div>
 <p class="small muted">${f.k==="c"?"Driver card file: everything this driver did, whichever lorry they drove.":"Vehicle unit file: everyone who drove this lorry"+(f.cal?`. Next calibration due ${bfd(f.cal)}`:"")+"."} Downloaded ${bfd(f.day)}, keep until ${bfd(f.day+365)}.</p>
 ${f.days.length?`<div class="tleg">${Object.values(BTY).map(x=>`<span><i style="background:${x[1]}"></i>${x[0]}</span>`).join("")}<span><i style="background:var(--soft)"></i>Rest</span></div>${rows}`:`<div class="gempty">${ic("info")}<b>No driving recorded</b><span>Nothing was driven since the last download.</span></div>`}`}
const _bTSdl=bTS;bTS=function(){const t=G.ts;if(t&&t.k==="files"){const back=t.f!=null?`<button type="button" class="gback" data-a="dlfb">${ic("left")}All files</button>`:`<button type="button" class="gback" data-a="tsx">${ic("left")}Back</button>`;return `<div class="gts">${back}${bTSfiles(t)}</div>`}return _bTSdl()};
const BDLV=`<button type="button" class="btn line wide" data-a="ts" data-v="files">${ic("doc")}View the files</button>`;
const _bTSvuDl=bTSvu;bTSvu=function(t){let h=_bTSvuDl(t);if(t.run){const L=(G.dlf||[]).filter(x=>x.k==="v"&&x.day===G.day).slice(-G.veh.length);
 h=h.replace(/<div class="gok">[\s\S]*?<\/div>/,`<div class="gform"><div class="gfh"><b>Download complete</b></div><ul class="gfile">${L.map(x=>`<li>${ic("doc")}${esc(x.f)}</li>`).join("")}</ul></div>`+BDLV)}return h};
const _bTScardsDl=bTScards;bTScards=function(t){let h=_bTScardsDl(t);if(t.run)h=h.replace(/(<button type="button" class="btn wide" data-a="tsx">)/,BDLV+"$1");return h};
const _bOfficeDl=bOffice;bOffice=function(){const h=_bOfficeDl();if(!G.drv.length)return h;const n=(G.dlf||[]).filter(f=>G.day-f.day<=365).length;
 const row=`<div class="gtask"><div><b>Downloaded files</b><small>Card and tachograph files, kept for 12 months.</small><small class="gl">${n?n+" file"+(n>1?"s":""):"None yet"}</small></div><button type="button" class="btn line sm" data-a="ts" data-v="files">View</button></div>`;
 return h.replace('<h3 class="gh">Drivers</h3>',row+'<h3 class="gh">Drivers</h3>')};
try{window.__boss.bToast=bToast}catch(e){}

// ---------- Today in three pages: Yard (home) / Jobs / Plan, instead of one long scroll ----------
const BTDS=["Yard","Jobs","Plan"];
function bTdSub(){G.sub=G.sub||{};if(G.subD!==G.day){G.sub.today="Yard";G.subD=G.day}return BTDS.includes(G.sub.today)?G.sub.today:"Yard"}
const _bPlanTd=bPlanScr;bPlanScr=function(){if(G.tab==="today"&&bTdSub()==="Jobs"&&G.pv==="week"){G.pv="day";const h=_bPlanTd();G.pv="week";return h}
 let h=_bPlanTd();return h.replace("Or price each one below.","Or price each one in Jobs.").replace("Won jobs are below","Won jobs are in Jobs").replace("Check the drivers' plans below for warnings","Check the drivers' plans in Plan")
  .replace(/(<small>Won jobs are in Jobs<\/small><\/div>)/,'$1<button type="button" class="gmini" data-a="tdgo" data-v="Jobs">Jobs</button>')
  .replace(/(<small>Check the drivers' plans in Plan<\/small><\/div>)/,'$1<button type="button" class="gmini" data-a="tdgo" data-v="Plan">Plan</button>')};
function bTodaySplit(el){if(G.tab!=="today"||G.phase!=="plan"||G.ts||G.stage==="setup"||G.over)return;const pn=el.querySelector(".gpanel");if(!pn||!pn.querySelector(".seg2"))return;
 const cur=bTdSub(),P={Yard:[],Jobs:[],Plan:[]};let zone="Yard",jh=null;const J={enq:[],won:[],rest:[]};
 [...pn.children].forEach(k=>{if(k.matches(".gend"))return;if(k.matches(".seg2"))zone="Plan";
  if(zone!=="Yard"&&k.matches("h3.gh")){const t=k.textContent.trim();if(/^Enquiries/.test(t)){zone="Jobs";jh="enq"}else if(/^Won/.test(t)){zone="Jobs";jh="won"}else if(!/^Your drivers/.test(t)){zone="Jobs";jh="rest"}}
  if(zone!=="Yard"&&k.matches("details.glost")&&!/more enquir/.test(k.textContent)){zone="Jobs";jh="rest"}
  if(zone==="Jobs")J[jh||"rest"].push(k);else P[zone].push(k)});
 P.Jobs=[...J.enq,...J.rest];P.Plan=[...J.won,...P.Plan]; /* Mitchell: won (accepted) work for today sits in Plan, above the drivers */
 if(cur==="Plan"&&J.won.length){const anc=P.Plan.find(k=>!J.won.includes(k)&&k.matches("h3.gh"))||pn.querySelector(".seg2");J.won.forEach(k=>anc?anc.before(k):pn.prepend(k))}
 const enq=G.jobs.filter(j=>j.state==="enq"&&j.date===G.day).length,won=G.jobs.filter(j=>j.date===G.day&&(j.state==="open"||j.state==="booked")&&!j.a&&!j.sub).length;
 if(cur==="Jobs"){const gend=pn.querySelector(".gend");P.Jobs.forEach(k=>gend?gend.before(k):pn.appendChild(k));
  if(!P.Jobs.length){const e=document.createElement("div");e.className="gempty";e.innerHTML=`${ic("doc")}<b>No work for today yet</b><span>New enquiries come in each morning. Won work for later days shows here too.</span>`;gend?gend.before(e):pn.appendChild(e)}
  else{const hd=document.createElement("p");hd.className="small muted bjh";hd.textContent=enq?"Price the enquiries. Jobs you win move to Plan, ready to give to a driver.":won?"Today's won jobs are waiting in Plan.":"Everything for today is priced and planned.";P.Jobs[0].before(hd)}}
 BTDS.forEach(n=>{if(n!==cur)P[n].forEach(k=>k.style.display="none")});
 const bar=document.createElement("nav");bar.className="gsubt btdsub";bar.setAttribute("aria-label","Today");
 const badge={Jobs:enq,Plan:won+pn.querySelectorAll(".bdrv2.bad").length};
 BTDS.forEach(n=>{const b=document.createElement("button");b.type="button";b.className=n===cur?"on":"";if(n===cur)b.setAttribute("aria-current","page");
  b.innerHTML=esc(n)+(badge[n]?(n==="Jobs"?`<em class="btdn">${badge[n]}</em>`:n==="Plan"&&won?`<em class="btdn">${won}</em>`:'<i class="gdot"></i>'):"");
  b.addEventListener("click",ev=>{ev.stopPropagation();if(n===cur)return;G.sub.today=n;bSave();bRender();scrollTo(0,0)});bar.appendChild(b)});
 let at=pn;while(at.previousElementSibling&&at.previousElementSibling.matches(".coach,.gtip,.gnote"))at=at.previousElementSibling;at.before(bar)}
// the guide's "price" step points at Price all (on Yard); "plan" step points at a driver (on Plan): follow the guide to its page
const _bCoachTd=bCoachStep;bCoachStep=function(){const s=_bCoachTd();if(s&&G&&G.tab==="today"&&G.phase==="plan"){const want=s.id==="plan"?"Plan":s.id==="price"?"Yard":null;if(want&&G.subC!==s.id){G.sub=G.sub||{};G.sub.today=want;G.subD=G.day;G.subC=s.id}}return s};
// tapping a "Plan" or "Jobs" action from the Yard checklist lands on that page
const _bActTd=bActPlus;bActPlus=function(a,v){if(a==="startday"&&G&&G.phase==="plan"&&G.tab==="today"&&bTdSub()!=="Yard"&&!document.querySelector(".bdepot.depart")){G.sub.today="Yard";bRender();scrollTo(0,0)}
 if(a==="tdgo"){G.sub=G.sub||{};G.sub.today=v;bSave();bRender();scrollTo(0,0);return 1}return _bActTd(a,v)};

// ---------- sheets that redraw (price +/-, plan sheets, settings) keep their scroll position and don't replay the slide-in ----------
if(typeof document!=="undefined"){
 document.addEventListener("scroll",e=>{const t=e.target;if(t&&t.classList&&t.classList.contains("gsb")){const s=t.closest(".gsheet");if(s)s.__sy=t.scrollTop}},{capture:true,passive:true});
 new MutationObserver(M=>{M.forEach(m=>{if(!m.target.classList||!m.target.classList.contains("gsheet"))return;m.addedNodes.forEach(n=>{if(!(n.classList&&n.classList.contains("gsb")))return;
  if(m.removedNodes.length){n.classList.add("gre");if(m.target.__sy){n.scrollTop=m.target.__sy;requestAnimationFrame(()=>{n.scrollTop=m.target.__sy})}}})})}).observe(document.body,{childList:true,subtree:true})}
