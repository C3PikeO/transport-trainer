// ===== Game v14 UX: docked action bar, toasts under the pinned bar, Settings sheet, livery accent, empty states =====
// Loaded after boss_meta. Wrappers only.
Object.assign(P,{gear:"M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zM19.4 13.5a7.6 7.6 0 0 0 0-3l2-1.6-2-3.4-2.4 1a7.6 7.6 0 0 0-2.6-1.5L14 2.5h-4l-.4 2.5A7.6 7.6 0 0 0 7 6.5l-2.4-1-2 3.4 2 1.6a7.6 7.6 0 0 0 0 3l-2 1.6 2 3.4 2.4-1a7.6 7.6 0 0 0 2.6 1.5l.4 2.5h4l.4-2.5a7.6 7.6 0 0 0 2.6-1.5l2.4 1 2-3.4z"});

// ---------- livery colour becomes the accent (buttons, highlights, active tab); status colours stay as they are ----------
const BACC={blue:["#0a62c9","#5aa2ff"],red:["#b3122e","#ff7a8a"],green:["#13703f","#4cc98a"],orange:["#b8530b","#ffa25c"],purple:["#5b3cc4","#a693ff"],black:["#2a2f36","#d7dbe0"],gold:["#8a6a0e","#e3bd4f"]};
function bAccApply(){const a=BACC[(G&&G.liv)||"blue"]||BACC.blue;document.body.style.setProperty("--acc",`light-dark(${a[0]},${a[1]})`)}

// ---------- toasts: under the pinned bar, stacked, never over the action bar ----------
bToast=function(t){let box=document.querySelector(".gtoasts");if(!box){box=document.createElement("div");box.className="gtoasts";box.setAttribute("role","status");box.setAttribute("aria-live","polite");document.body.appendChild(box)}
 const h=document.querySelector("#v-game:not([hidden]) .fhud")||document.querySelector("#v-game:not([hidden]) .gtopb"),top=h?Math.max(8,h.getBoundingClientRect().bottom+8):12;box.style.top=top+"px";
 if([...box.children].some(x=>x.textContent===t&&!x.classList.contains("out")))return;[...box.children].slice(0,-1).forEach(x=>x.remove());const e=document.createElement("div");e.className="gtoast";e.textContent=t;box.appendChild(e);
 setTimeout(()=>{e.classList.add("out");setTimeout(()=>{e.remove();if(!box.children.length)box.remove()},260)},2800)};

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
 const draw=()=>{el.innerHTML=`<div class="gsb"><div class="gsh"><b>Settings</b><small>${esc(G.co||"")}</small></div>${bSettingsHTML()}<button type="button" class="btn ghost wide" data-x="1">Done</button></div>`};draw();
 el.addEventListener("click",e=>{if(e.target===el||e.target.closest("[data-x]")){el.remove();return}const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a;bAct(a,b.dataset.v,b);if(a==="restart"||a==="new"||!document.body.contains(el))return el.remove();setTimeout(()=>{if(document.body.contains(el))draw()},0)});
 document.body.appendChild(el)}

// ---------- render hook ----------
const _bRenUx=bRender;bRender=function(){if(G)bAccApply();_bRenUx();const el=bEl&&bEl();if(!el||!G)return;
 const tb=el.querySelector(".gtopb");if(tb&&!tb.querySelector(".gset")&&G.stage!=="setup"){const h=tb.querySelector(".ghelp");const s=document.createElement("button");s.type="button";s.className="ghelp gset";s.dataset.a="settings";s.setAttribute("aria-label","Settings");s.innerHTML=ic("gear");if(h)h.before(s)}
 bDock(el)};
const _bActUx=bActPlus;bActPlus=function(a,v){if(a==="settings"){bSettings();return 1}return _bActUx(a,v)};
try{Object.assign(window.__boss,{bSettings,bDock,bAccApply})}catch(e){}
