// ---------- v35 desktop (Mitchell: "not quite built for Mac desktop"): sidebar brand, page tags for the grid, keys ----------
// Layout is CSS ("Desktop v35" in head.html, from 1024 px). This file: marks the page on .gpanel (data-dk) so the
// grid can lay each page out, puts the brand and a keys hint in the sidebar, keeps toasts on screen, adds keys.
const BDKMQ=matchMedia("(min-width:1024px)");
function bDesk(){return BDKMQ.matches}
function bDkKey(){if(!G)return"";if(G.tab==="today")return G.phase==="run"?"today.run":G.phase==="report"?"today.report":"today."+(typeof bTdSub==="function"?bTdSub():"Yard");
 try{return bPgKey()||G.tab}catch(e){return G.tab}}
function bDkMark(){const v=document.querySelector("#v-game");if(!v)return;document.body.classList.toggle("grail",!!v.querySelector(".game .btabs")&&!v.hidden);const p=v.querySelector(".gpanel");if(p)p.dataset.dk=bDkKey();
 if(bDesk()){const r=v.querySelector(".game .pgrow");if(r){const h=v.querySelector(".gpanel .nhd")||v.querySelector(".gpanel .nbar");if(h&&!h.contains(r))h.appendChild(r)}}
 const t=v.querySelector(".game .btabs");if(!t||t.querySelector(".rbrand"))return;const n=v.querySelector(".gtopb .gname");
 if(n){const b=document.createElement("div");b.className="rbrand";b.innerHTML=n.innerHTML.replace(/id="bmk"/g,'id="bmkr"').replace(/url\(#bmk\)/g,"url(#bmkr)");t.prepend(b)}
 t.insertAdjacentHTML("beforeend",`<div class="rfoot"><b>Keyboard</b><kbd>1 – 6</kbd><span>Switch tab</span><kbd>C</kbd><span>Calendar</span><kbd>?</kbd><span>Help</span><kbd>Esc</kbd><span>Close</span></div>`)}
const _bRenDk=bRender;bRender=function(){_bRenDk.apply(this,arguments);try{bDkMark()}catch(e){console.error(e)}};
// toasts: with the tabs in a sidebar there's nothing along the bottom unless the action bar is showing
const _bToastPosDk=bToastPos;bToastPos=function(){if(!bDesk())return _bToastPosDk();const box=document.querySelector(".gtoasts");if(!box)return;
 const d=document.querySelector(".bdock"),r=d&&d.getBoundingClientRect();box.style.bottom=(r&&r.height?Math.max(16,innerHeight-r.top+10):20)+"px"};
// switching between phone and desktop layouts re-renders once
BDKMQ.addEventListener&&BDKMQ.addEventListener("change",()=>{try{if(G&&document.querySelector("#v-game:not([hidden]) .game"))bRender()}catch(e){}});
// keys (desktop and iPad keyboards): 1-6 tabs, C calendar, ? help, Esc closes the top sheet or tour
document.addEventListener("keydown",e=>{try{
 if(e.metaKey||e.ctrlKey||e.altKey)return;const vg=document.querySelector("#v-game:not([hidden])");if(!vg||!G||G.stage==="setup")return;
 const tg=e.target;if(tg&&(tg.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName)))return;
 if(e.key==="Escape"){const tr=document.querySelector(".btour [data-tb=skip]");if(tr){tr.click();e.preventDefault();return}
  const sh=[...document.querySelectorAll(".gsheet,.bwws,.bnox")].pop();if(sh){sh.dispatchEvent(new MouseEvent("click",{bubbles:true}));e.preventDefault()}return}
 if(document.querySelector(".gsheet,.btour,.bmom,.flvup,.bwb"))return;
 const tabs=[...vg.querySelectorAll(".btabs button[data-a=tab]")];
 if(/^[1-6]$/.test(e.key)&&tabs[+e.key-1]){tabs[+e.key-1].click();e.preventDefault();return}
 if(e.key==="c"||e.key==="C"){const b=vg.querySelector("[data-a=wcal]");if(b){b.click();e.preventDefault()}return}
 if(e.key==="?"){const b=vg.querySelector(".gtopb [data-a=help]");if(b){b.click();e.preventDefault()}}
}catch(err){}});
