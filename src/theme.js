// ---------- Background: Auto (follows the phone), Light, Sepia (warm page, like an e-reader) and Dark ----------
// Kept per device in localStorage tt_theme. The small script at the top of head.html sets data-theme / data-dk before the first paint (window.__thm).
const THMS=[["auto","Auto","Follows your phone"],["light","Light","White page"],["sepia","Sepia","Warm page, like a Kindle"],["dark","Dark","Best for a dark room"]];
function thmGet(){let t="auto";try{t=localStorage.getItem("tt_theme")||"auto"}catch(e){}return THMS.some(x=>x[0]===t)?t:"auto"}
function thmSet(t){try{localStorage.setItem("tt_theme",t)}catch(e){}window.__thm&&window.__thm(t);document.querySelectorAll("[data-thm]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.thm===t)))}
function thmOpts(){const g=thmGet();return `<div class="thmg" role="group" aria-label="Background">${THMS.map(([k,n,d])=>`<button type="button" class="thmo" data-thm="${k}" aria-pressed="${g===k}"><span class="thms ${k}" aria-hidden="true"><i>Aa</i></span><span class="thmt"><b>${n}</b><small>${d}</small></span></button>`).join("")}</div>`}
function thmBtn(c){return `<button type="button" class="${c||"xbtn"} thmb" data-thmopen="1" aria-label="Change background">${ic("moon")}</button>`}
function thmOpen(from){document.querySelectorAll(".thmsh").forEach(x=>x.remove());const el=document.createElement("div");el.className="thmsh";
 el.innerHTML=`<div class="thmc" role="dialog" aria-modal="true" aria-label="Background"><b class="thmh">Background</b>${thmOpts()}<button type="button" class="btn wide" data-thmx="1">Done</button></div>`;
 const shut=()=>{el.remove();if(from&&document.contains(from))from.focus({preventScroll:true})};
 el.addEventListener("click",e=>{if(e.target===el||e.target.closest("[data-thmx]"))shut()});
 /* the quiz listens for 1-4 and Enter on the page: keep keys inside the sheet */
 el.addEventListener("keydown",e=>{e.stopPropagation();if(e.key==="Escape")shut();if(e.key==="Tab"){const f=[...el.querySelectorAll("button")],a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
 document.body.appendChild(el);(el.querySelector("[aria-pressed=true]")||el.querySelector("button")).focus({preventScroll:true})}
document.addEventListener("click",e=>{const o=e.target.closest&&e.target.closest("[data-thmopen]");if(o){e.preventDefault();thmOpen(o);return}const b=e.target.closest&&e.target.closest("[data-thm]");if(b)thmSet(b.dataset.thm)});
window.addEventListener("hashchange",()=>document.querySelectorAll(".thmsh").forEach(x=>x.remove()));
{const p=document.querySelector(".appbar .pills");if(p)p.insertAdjacentHTML("beforeend",thmBtn("pill"))}
{const _rPt=renderProgress;renderProgress=function(sub){_rPt(sub);if(sub)return;const g=document.querySelector("#v-progress #goal"),c=g&&g.closest(".card");if(c)c.insertAdjacentHTML("beforebegin",`<div class="card"><h2 class="h3">Background</h2><p class="small mt8">Sepia and Dark are easier on your eyes at night.</p>${thmOpts()}</div>`)}}
