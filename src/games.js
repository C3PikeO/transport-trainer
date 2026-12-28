// ---------- One game, The Job (#job), and keeping the app up to date. Transport Boss (#game) and The Yard (/idle/) are still in the repo but nothing links to them. ----------
function gmSub(){try{return FD.qn?`Shift ${FD.qn+1} is ready. About 2 minutes.`:""}catch(e){}return ""}
// An app kept open in the background never reloads by itself, so it can run an old copy for days. Look for a new one every time it comes back.
const VERNOW="__VER__";let verNew="",verAt=0;
const verShown=q=>{const x=document.querySelector(q);return !!x&&!x.hidden&&x.getClientRects().length>0};
/* never in the middle of a quiz, lesson, video, game or something you're typing: a bar asks instead */
const verBusy=()=>{const h=location.hash.slice(1).split("/")[0]||"today";return h==="game"||h==="tools"||h==="scenarios"||(h==="job"&&(!verShown(".tjti:not(.qk)")||verShown("#tjsch .tjsh2")))||/^#practise\/./.test(location.hash)||verShown("#v-session")||verShown("#vstage")||verShown("#vid")||verShown(".thmsh")||h==="lesson"||/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement||{}).tagName||"")};
function verGo(){let n=0;try{n=sessionStorage.getItem("tt_ver")===verNew}catch(e){}if(n)return;try{sessionStorage.setItem("tt_ver",verNew)}catch(e){}try{if(fmOn())fmSave();if(TJ.s&&!TJ.s.tut&&!TJ.s.over&&location.hash==="#job")tjSave()}catch(e){}location.reload()}
function verBar(){if(document.querySelector(".verb"))return;const el=document.createElement("button");el.type="button";el.className="verb";el.textContent="There's a new version. Tap to update";el.addEventListener("click",verGo);document.body.appendChild(el)}
async function verChk(){if(document.hidden||VERNOW.startsWith("__")||Date.now()-verAt<20000)return;verAt=Date.now();try{const r=await fetch("version.json?"+Date.now(),{cache:"no-store"});if(!r.ok)return;const v=(await r.json()).v;if(!v||v===VERNOW)return;verNew=v;let tried=0;try{tried=sessionStorage.getItem("tt_ver")===v}catch(e){}if(tried)return;if(verBusy())verBar();else verGo()}catch(e){}}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)setTimeout(verChk,400)});addEventListener("pageshow",()=>setTimeout(verChk,1500));setInterval(verChk,30*60000);
