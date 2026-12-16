// ---------- Transport Boss v18: Driver CPC courses need your study. Book and pay as before; the hours only count once you've done 10 minutes of training in the app ----------
// Loaded after boss_play. Pending courses live in G.cpcP: {id,d,c,h,ty,via,s,day}. via "b" = booked from the CPC sheet, "q" = Driver qualifications "Firm pays" queue.
const BCPCN=600;
const BCPCL=[["hours","breaks","tacho","tch2"],["load","wts"],["env","road"],["well","fat"],["fors","dplan"],["fat","well"],["cust","drv"]];
const bCpcLes=c=>(BCPCL[c]||["drv"]).find(k=>typeof LES!=="undefined"&&LES[k])||"drv";
const bCpcFmt=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`;
let BQBYP=0;
function bCpcAdd(p){G.cpcP=G.cpcP||[];p.id=(G.cpcN=(G.cpcN||0)+1);p.s=0;p.day=G.day;G.cpcP.push(p)}
function bCpcNext(d){const used=new Set(d.crsT||[]);for(let i=0;i<BCOURSES.length;i++)if(!used.has(i))return i;return 0}
function bCpcDone(p){G.cpcP=(G.cpcP||[]).filter(x=>x!==p);const d=bDrv(p.d);if(!d)return;
 if(p.via==="q"){BQBYP=1;try{bQRenew(d,"cpc")}finally{BQBYP=0}}
 else{if(p.ty==="nat")d.natH=(d.natH||0)+3.5;d.cpch=Math.min(35,d.cpch+p.h);
  if(d.cpch>=35){d.cpcExp=Math.max(d.cpcExp,bWeek())+260;d.cpch=0;d.crsT=[];d.cpcUK=d.natH?1:0;d.natH=0;p.card=1}}
 bXP(50);G.tot.cpcs=(G.tot.cpcs||0)+1;if(typeof bMoment==="function")bMoment("cpc",{n:d.n,h:p.h,c:p.c,cpch:d.cpch,card:p.card,uk:d.cpcUK});bSave()}
// hours from the Driver qualifications queue ("Firm pays") wait for your study too
const _bQRCpc=bQRenew;bQRenew=function(d,k){if(k==="cpc"&&!BQBYP&&G&&G.stage!=="setup"&&typeof document!=="undefined"){bCpcAdd({d:d.id,c:bCpcNext(d),h:7,ty:"int",via:"q"});(d.crsT=d.crsT||[]).push(G.cpcP[G.cpcP.length-1].c);return}return _bQRCpc(d,k)};
const _bActCpc=bActPlus;bActPlus=function(a,v){
 if(a==="cpcb2"){const[di,i]=String(v).split("|"),d=bDrv(+di),o=bCpcOffers(d)[+i],vd=bCpcVerdict(d,o);if(vd[0]==="r")return _bActCpc(a,v);
  d.off=1;G.jobs.forEach(j=>{if(j.a&&j.a.d===d.id&&j.date===G.day)j.a=null});bPay(-o.cost,`Driver CPC course, ${d.n}`,"staff");(d.crsT=d.crsT||[]).push(o.c);
  bCpcAdd({d:d.id,c:o.c,h:o.h,ty:o.ty,via:"b"});bToast(`${d.n} booked: train 10 min to count the hours`);bSave();bRender();return 1}
 if(a==="cpctr"){const p=(G.cpcP||[]).find(x=>x.id===+v)||(G.cpcP||[])[0];if(!p)return 1;bSave();location.hash="lesson/"+bCpcLes(p.c);return 1}
 return _bActCpc(a,v)};

// ----- the study clock: counts while you're in the training side and active (or a video is playing) -----
function bCpcMedia(){try{if(window.speechSynthesis&&speechSynthesis.speaking)return true}catch(e){}return [...document.querySelectorAll("audio,video")].some(m=>!m.paused&&!m.ended)}
function bCpcRoute(){return (location.hash.slice(1).split("/")[0]||"game")}
let BCPCSV=0,BCPCAT=Date.now();
if(typeof document!=="undefined"){
 ["pointerdown","keydown","scroll","touchmove"].forEach(ev=>addEventListener(ev,()=>{BCPCAT=Date.now()},{passive:true,capture:true}));
 setInterval(()=>{try{const r=bCpcRoute();if(r==="game"){const e=document.querySelector(".bcpcb");if(e)e.remove();return}
  if(!G&&typeof bLoad==="function"){const s=bLoad();if(s&&!s.over&&s.cpcP&&s.cpcP.length){G=s;try{bMig(G)}catch(e){}}}
  const P=G&&G.cpcP&&G.cpcP[0];if(!P){bCpcBanner(null);return}
  const study=["learn","lesson","practise","scenarios"].includes(r)||document.body.classList.contains("focus"),active=!document.hidden&&(Date.now()-BCPCAT<75000||bCpcMedia());
  if(study&&active){P.s=Math.min(BCPCN,P.s+1);if(++BCPCSV%10===0)bSave();if(P.s>=BCPCN){bCpcDone(P);bCpcBanner(P,"done");bSfx("ach");return}}
  bCpcBanner(P,!study?"away":!active?"idle":"run")}catch(e){}},1000)}
function bCpcBanner(P,st){let el=document.querySelector(".bcpcb");if(!P){if(el&&!el.dataset.hold)el.remove();return}
 if(!el){el=document.createElement("div");el.className="bcpcb";el.setAttribute("role","status");el.setAttribute("aria-live","polite");document.body.appendChild(el)}
 const d=bDrv(P.d),nm=d?d.n:"Your driver",pc=Math.min(1,P.s/BCPCN),C=2*Math.PI*15;
 if(st==="done"){el.dataset.hold=1;el.classList.add("done");el.innerHTML=`<span class="bcr2 ok">${ic("check")}</span><span class="bcpt"><b>${esc(nm)}: course complete</b><small>+${P.h===3.5?"3 h 30":P.h+" h"} Driver CPC · +50 XP</small></span><a class="gmini" href="#game">Back to your firm</a>`;setTimeout(()=>{delete el.dataset.hold},9000)}
 else{if(el.dataset.hold)return;el.classList.remove("done");const n=(G.cpcP||[]).length;
  el.innerHTML=`<svg class="bcr2" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" fill="none" stroke="var(--soft,#eef1f4)" stroke-width="4"/><circle cx="18" cy="18" r="15" fill="none" stroke="var(--blue,#0a62c9)" stroke-width="4" stroke-linecap="round" stroke-dasharray="${(C*pc).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 18 18)"/></svg>
  <span class="bcpt"><b>${esc(nm)}'s CPC course${n>1?` (+${n-1} more)`:""}</b><small>${st==="idle"?"Paused: tap or scroll to carry on":st==="away"?"Open a lesson, video or flashcards to count":`${bCpcFmt(P.s)} of 10:00 · ${esc(BCOURSES[P.c]||"")}`}</small></span><a class="gmini" href="#game" aria-label="Back to your firm">Firm</a>`}
 const foot=[...document.querySelectorAll(".lfoot,.tabbar,nav.tabs,.tabs,.bnav,footer")].filter(x=>{const r=x.getBoundingClientRect();return r.height&&r.bottom>=innerHeight-2&&getComputedStyle(x).position.match(/fixed|sticky/)});
 const top=foot.length?Math.min(...foot.map(x=>x.getBoundingClientRect().top)):innerHeight;el.style.bottom=Math.max(12,innerHeight-top+10)+"px"}

// ----- in the game: the CPC sheet and the Yard show courses waiting for your study -----
function bCpcRow(p){const d=bDrv(p.d);if(!d)return "";const pc=Math.round(p.s/BCPCN*100);
 return `<div class="bcpcr"><span class="bcpi">${ic("book")}</span><div><b>${esc(d.n)}: ${esc(BCOURSES[p.c]||"Driver CPC")}</b><small>${p.h===3.5?"3 h 30":p.h+" h"} waiting · ${bCpcFmt(p.s)} of 10:00 studied</small><div class="fbar"><i style="width:${pc}%"></i></div></div><button type="button" class="gmini pri" data-a="cpctr" data-v="${p.id}">${ic("play")}${p.s?"Carry on":"Start training"}</button></div>`}
function bCpcBlock(){const P=(G.cpcP||[]).filter(p=>bDrv(p.d));if(!P.length)return "";
 return `<div class="gform bcpcw"><div class="gfh"><b>${ic("book")}Training to make the hours count</b><small>In the game, a course's hours only go on the driver's record once you've done 10 minutes of training on the same topic here in the app. Lessons, videos and flashcards all count.</small></div>${P.map(bCpcRow).join("")}</div>`}
const _bTScpcW=bTScpc;bTScpc=function(t){const h=_bTScpcW(t);const b=bCpcBlock();if(!b)return h;const i=h.indexOf("</p>");return i>0?h.slice(0,i+4)+b+h.slice(i+4):b+h};
const _bPlanCpc=bPlanScr;bPlanScr=function(){const h=_bPlanCpc();if(!G||!G.cpcP||!G.cpcP.length)return h;const p=G.cpcP.find(x=>bDrv(x.d));if(!p)return h;const d=bDrv(p.d),n=G.cpcP.length;
 const s=`<button type="button" class="bseas bcpcs" data-a="cpctr" data-v="${p.id}"><span class="bsi">${ic("book")}</span><span class="bst"><b>CPC training: ${esc(d.n)}${n>1?` +${n-1}`:""}</b><small>${esc(BCOURSES[p.c]||"")} · ${bCpcFmt(p.s)} of 10:00</small><span class="fbar"><i style="width:${Math.round(p.s/BCPCN*100)}%"></i></span></span>${ic("arrow")}</button>`;
 return h.includes('<div class="gform bchk">')?h.replace('<div class="gform bchk">',s+'<div class="gform bchk">'):h};
// Office reminders count it as something waiting
const _bOffDueCpc=bOfficeDue;bOfficeDue=function(){const r=_bOffDueCpc();if(G&&G.cpcP&&G.cpcP.length&&Array.isArray(r))r[1]=(r[1]||0)+G.cpcP.length;return r};
// the moment when you come back to the firm
const _bMomCpc=bMomHTML;bMomHTML=function(m){if(m.k!=="cpc")return _bMomCpc(m);
 return {tone:"good",art:`<svg viewBox="0 0 120 100" aria-hidden="true"><rect x="22" y="16" width="76" height="56" rx="6" fill="#fff" stroke="#d5dbe2" stroke-width="2"/><path d="M34 32h52M34 42h40M34 52h30" stroke="#c4ccd6" stroke-width="3.4" stroke-linecap="round"/><circle cx="84" cy="66" r="14" fill="var(--acc,#0a62c9)"/><path d="M78 78l-4 14 10-5 10 5-4-14" fill="var(--acc,#0a62c9)" opacity=".8"/><path d="M78 66l4 4 8-8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  kick:"Driver CPC",h:`${m.n} +${m.h===3.5?"3 h 30":m.h+" hours"}`,p:m.card?`${BCOURSES[m.c]||"Course"} done, and that makes 35 hours: a new Driver CPC card, valid for 5 years${m.uk?" in the UK only":""}.`:`${BCOURSES[m.c]||"Course"} done. ${m.cpch} of 35 hours towards the next card. Your 10 minutes of training made it count.`,
  b:`<div class="bmb"><button type="button" class="btn" data-ok="1">Great</button></div>`}};
try{Object.assign(window.__boss,{bCpcAdd,bCpcDone})}catch(e){}
// the "Firm pays" course day message now says the hours wait for your training
const _bQMCpc=bQualMorning;bQualMorning=function(){_bQMCpc();try{(G.phone||[]).forEach(m=>{if(m.day===G.day&&typeof m.txt==="string"&&/^On my Driver CPC course today\./.test(m.txt))m.txt="On my Driver CPC course today. The hours go on my record once you've done 10 minutes of training on it in the app."})}catch(e){}};
