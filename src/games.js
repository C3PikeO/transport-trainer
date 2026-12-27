// ---------- Pick a game (the round Game button, Home) and keeping the app up to date ----------
const GMS=[["idle/","job/yard_l.webp","The Yard","Start with one van and build a haulage firm. A few minutes at a time.","New"],
 ["#job","job/title_l.webp","The Job","Your first week as a transport manager. 15 to 40 minutes a day.",""],
 ["#game","job/boss_l.webp","Transport Boss","Run your own firm in full detail.",""]];
function gmSub(h){try{if(h==="#job"){const nf=!localStorage.getItem("tt_job_tutd"),s=JSON.parse(localStorage.getItem("tt_job")||"null");return nf?"Starts with a 5-minute tutorial":s&&!s.over&&typeof TJDY!=="undefined"?"Carry on from "+TJDY[s.day||1][2]:""}
 if(h==="idle/"){return localStorage.getItem("tt_yard")?"Carry on where you left off":"Shows you how as you go"}}catch(e){}return ""}
function gmOpen(from){document.querySelectorAll(".thmsh").forEach(x=>x.remove());const el=document.createElement("div");el.className="thmsh gmsh";
 el.innerHTML=`<div class="thmc" role="dialog" aria-modal="true" aria-label="Pick a game"><b class="thmh">Pick a game</b>${GMS.map(([h,p,n,d,t])=>`<a class="gmc" href="${h}" style="background-image:url(${p}?v=2)">${t?`<small>${t}</small>`:""}<b>${n}</b><span>${d}</span>${gmSub(h)?`<em>${esc(gmSub(h))}</em>`:""}</a>`).join("")}<button type="button" class="btn ghost wide" data-gmx="1">Not now</button></div>`;
 const shut=()=>{el.remove();if(from&&document.contains(from))from.focus({preventScroll:true})};
 el.addEventListener("click",e=>{if(e.target===el||e.target.closest("[data-gmx]"))shut();else if(e.target.closest("a.gmc"))setTimeout(()=>el.remove(),30)});
 el.addEventListener("keydown",e=>{e.stopPropagation();if(e.key==="Escape")shut()});document.body.appendChild(el);const box=el.querySelector(".thmc");box.tabIndex=-1;box.style.outline="none";box.focus({preventScroll:true})}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".tgame");if(b){e.preventDefault();gmOpen(b)}});
// An app kept open in the background never reloads by itself, so it can run an old copy for days. Look for a new one every time it comes back.
const VERNOW="__VER__";let verNew="",verAt=0;
const verShown=q=>{const x=document.querySelector(q);return !!x&&!x.hidden&&x.getClientRects().length>0};
/* never in the middle of a quiz, lesson, video, game or something you're typing: a bar asks instead */
const verBusy=()=>{const h=location.hash.slice(1).split("/")[0]||"today";return h==="game"||h==="tools"||h==="scenarios"||(h==="job"&&!verShown(".tjti"))||/^#practise\/./.test(location.hash)||verShown("#v-session")||verShown("#vstage")||verShown(".thmsh")||h==="lesson"||/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement||{}).tagName||"")};
function verGo(){let n=0;try{n=sessionStorage.getItem("tt_ver")===verNew}catch(e){}if(n)return;try{sessionStorage.setItem("tt_ver",verNew)}catch(e){}try{if(TJ.s&&!TJ.s.tut&&!TJ.s.over&&location.hash==="#job")tjSave()}catch(e){}location.reload()}
function verBar(){if(document.querySelector(".verb"))return;const el=document.createElement("button");el.type="button";el.className="verb";el.textContent="There's a new version. Tap to update";el.addEventListener("click",verGo);document.body.appendChild(el)}
async function verChk(){if(document.hidden||VERNOW.startsWith("__")||Date.now()-verAt<20000)return;verAt=Date.now();try{const r=await fetch("version.json?"+Date.now(),{cache:"no-store"});if(!r.ok)return;const v=(await r.json()).v;if(!v||v===VERNOW)return;verNew=v;let tried=0;try{tried=sessionStorage.getItem("tt_ver")===v}catch(e){}if(tried)return;if(verBusy())verBar();else verGo()}catch(e){}}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)setTimeout(verChk,400)});addEventListener("pageshow",()=>setTimeout(verChk,1500));setInterval(verChk,30*60000);
