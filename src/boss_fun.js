// ---------- Game feel (v8): firm levels and XP, daily missions, day results with stars,
// a real-life play streak, count-up bank, level-up celebration and a bottom tab bar. Wraps v1-v7 functions.
const BLV=["Owner-driver","Small fleet","Local haulier","Regional haulier","National carrier","Logistics firm","Transport group","Haulage empire"];
const bLvAt=x=>{let l=1;while(x>=50*l*(l+1))l++;return l};          // level for total XP
const bLvBase=l=>50*(l-1)*l;                                           // XP where level l starts
const bLvName=l=>BLV[Math.min(l,BLV.length)-1]+(l>BLV.length?" "+(l-BLV.length+1):"");
const bF=()=>G.fun||(G.fun={xp:0,mis:null,last:null,lvup:0});
function bXP(n){const F=bF(),l0=bLvAt(F.xp);F.xp+=n;const l1=bLvAt(F.xp);if(l1>l0)F.lvup=l1}
// real-life streak: days you've played (closed at least one game day)
function bStreak(){try{return JSON.parse(localStorage.getItem("tt_fun_st")||"{}")}catch(e){return {}}}
function bStreakBump(){const s=bStreak(),d=new Date(),k=d.toISOString().slice(0,10),y=new Date(d-864e5).toISOString().slice(0,10);
 if(s.last===k)return s;s.n=s.last===y?(s.n||0)+1:1;s.last=k;s.best=Math.max(s.best||0,s.n);try{localStorage.setItem("tt_fun_st",JSON.stringify(s))}catch(e){}return s}
function bStreakNow(){const s=bStreak(),d=new Date(),k=d.toISOString().slice(0,10),y=new Date(d-864e5).toISOString().slice(0,10);return s.last===k||s.last===y?s.n||0:0}

// ---------- daily missions ----------
function bMisGen(){const F=bF();if(F.mis&&F.mis.day===G.day)return F.mis;
 const nd=Math.max(1,G.drv.filter(d=>!d.sick&&!d.off).length);
 const third=G.day%2?{k:"calls",t:"Answer every phone message"}:{k:"earn",t:`Invoice ${gmoney(Math.max(300,Math.round(nd*420/50)*50))} of work`,n:Math.max(300,Math.round(nd*420/50)*50)};
 F.mis={day:G.day,l:[{k:"ontime",t:`Deliver ${Math.min(5,nd)} job${nd>1?"s":""} on time`,n:Math.min(5,nd)},{k:"clean",t:"No drivers' hours infringements"},third]};return F.mis}
function bJobsDone(){// live: jobs delivered so far today [onTime, late, invoiced]
 let ok=0,late=0,amt=0;(G.trips||[]).forEach(tr=>tr.segs.forEach(s=>{if(!s.end||s.e>G.t)return;const j=G.jobs.find(x=>x.id===s.j);if(!j||j.two&&j.leg!==2)return;const l=s.e>j.due+.25;if(l)late++;else ok++;amt+=j.pay*(l?.85:1)}));return [ok,late,amt]}
function bMisProg(m){const R=G.phase==="report"&&G.res&&G.res.day===G.day?G.res:null;
 if(m.k==="ontime"){const c=R?R.jobs.filter(j=>j.ok&&!j.late&&!j.transit).length:bJobsDone()[0];return [Math.min(c,m.n),m.n,c>=m.n]}
 if(m.k==="earn"){const c=R?R.jobs.reduce((a,j)=>a+(j.amt||0),0):bJobsDone()[2];return [Math.min(c,m.n),m.n,c>=m.n,1]}
 if(m.k==="clean"){const inf=G.drv.reduce((a,d)=>a+((d.hist.find(h=>h.day===G.day)||{}).inf||[]).length,0);const fin=!!R;return [inf?0:fin?1:0,1,fin&&!inf,0,inf]}
 if(m.k==="calls"){const open=G.phone.filter(x=>x.day===G.day&&(typeof bNeedsAns==="function"&&bNeedsAns(x))&&x.ans==null).length;const fin=!!R;return [fin&&!open?1:0,1,fin&&!open,0,open]}
 return [0,1,0]}
function bMisRow(m){const p=bMisProg(m),pc=Math.round(p[0]/p[1]*100),done=p[2];
 const sub=m.k==="clean"?(p[4]?`${p[4]} infringement${p[4]>1?"s":""} so far`:G.phase==="report"?"Clean day":"So far, so good"):m.k==="calls"?(p[4]?`${p[4]} waiting`:"All answered"):p[3]?`${gmoney(p[0])} of ${gmoney(p[1])}`:`${p[0]} of ${p[1]}`;
 return `<div class="fmr ${done?"done":""}"><i class="fmc">${ic(done?"check":m.k==="ontime"?"truck":m.k==="clean"?"shield":m.k==="earn"?"pound":"phone2")}</i><div><b>${esc(m.t)}</b><div class="fbar"><i style="width:${done?100:pc}%"></i></div><small>${sub}</small></div><em>+40</em></div>`}
function bMisCard(){if(!G.drv.length)return "";const M=bMisGen();const n=M.l.filter(m=>bMisProg(m)[2]).length;
 return `<div class="fmis" id="fmis"><div class="fmh"><b>${ic("target")}Today's missions</b><span class="fstars">${[0,1,2].map(i=>`<i class="${i<n?"on":""}">${ic("star")}</i>`).join("")}</span></div>${M.l.map(bMisRow).join("")}</div>`}

// ---------- HUD ----------
const _bHud8=bHud;bHud=function(){const F=bF(),l=bLvAt(F.xp),a=bLvBase(l),b=bLvBase(l+1),pc=Math.round((F.xp-a)/(b-a)*100),st=bStreakNow(),bd=bBand(),clock=G.phase==="run"?ghm(G.t):G.phase==="plan"?"05:45":"";
 return `<div class="ghud fhud"><div class="fh1"><div class="flv" title="Firm level"><b>${l}</b><small>LV</small></div><div class="fxp"><div class="fxt"><b>${esc(bLvName(l))}</b><small class="fxx"><span class="fxpc">${F.xp-a} / ${b-a} XP</span><span class="fmb ${G.cash<0?"neg":""}" aria-hidden="true">${gmoney(G.cash)}</span></small></div><div class="fbar xp"><i style="width:${pc}%"></i></div><div class="fdate">${bDate(G.day).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}<span> · Week ${bWeek()} · Q${G.q}</span></div></div>
 <div class="bclk"><div class="fday"><b>${bfds(G.day)}</b><span>Week ${bWeek()} · Q${G.q}</span></div>${st?`<span class="fstreak" title="Days in a row you've played">${ic("flame")}<b>${st}</b></span>`:""}${clock?`<em class="${G.phase==="run"?"live":""}">${G.phase==="run"&&G.run?`<i></i>`:""}${clock}</em>`:""}</div></div></div>
 <div class="fstw"><div class="gst fst"><div class="fcash"><i class="fic">${ic("pound")}</i><div><small>Bank</small><b class="${G.cash<0?"neg":""}" id="fcash" data-v="${Math.round(G.cash)}">${gmoney(G.cash)}</b></div></div>
 <div><i class="fic rep">${ic("shield")}</i><div><small>Repute</small><span class="grep">${[0,1,2,3,4].map(i=>`<i class="${G.rep>=i+1?"on":G.rep>i?"half":""}">${ic("star")}</i>`).join("")}</span></div></div>
 <div><i class="fic oc ${bd[0]}">${ic("chart")}</i><div><small>OCRS</small><span class="gband ${bd[0]}"><i></i>${bd[1]}</span></div></div></div></div>`};

// ---------- missions on the Today screens ----------
const _bPlan8=bPlanScr;bPlanScr=function(){return bMisCard()+_bPlan8()};
const _bRun8=bRunScr;bRunScr=function(){return bMisCard()+_bRun8()};
const _bLive8=bLive;bLive=function(){_bLive8();const m=document.getElementById("fmis");if(m&&G.tab==="today"){const t=document.createElement("div");t.innerHTML=bMisCard();m.replaceWith(t.firstElementChild)}};

// ---------- end of day: XP, missions, stars ----------
const _bEnd8=bEndDay;bEndDay=function(){const F=bF(),xp0=F.xp;bMisGen();_bEnd8();const R=G.res;if(!R||R.day==null)return;
 const it=[];const on=R.jobs.filter(j=>j.ok&&!j.late&&!j.transit).length,lt=R.jobs.filter(j=>j.ok&&j.late).length;
 if(on)it.push([`${on} on-time deliver${on>1?"ies":"y"}`,on*15]);if(lt)it.push([`${lt} late deliver${lt>1?"ies":"y"}`,lt*5]);
 it.push(["Day completed",25]);const done=F.mis&&F.mis.day===R.day?F.mis.l.filter(m=>bMisProg(m)[2]):[];
 done.forEach(m=>it.push([m.t,40]));if(done.length===3)it.push(["All three missions",50]);
 const tot=it.reduce((a,x)=>a+x[1],0);F.last={day:R.day,xp0,it,tot,stars:done.length};bXP(tot);bStreakBump()};
function bDayWin(){const F=bF(),L=F.last;if(!L||!G.res||L.day!==G.res.day)return "";const l0=bLvAt(L.xp0),l1=bLvAt(F.xp),a=bLvBase(l1),b=bLvBase(l1+1);
 const from=l1>l0?0:Math.round((L.xp0-a)/(b-a)*100),to=Math.round((F.xp-a)/(b-a)*100);
 const msg=["Tomorrow's another day","Good shift","Great day's work","Perfect day!"][L.stars];
 return `<div class="fwin"><div class="fwrow"><div class="fwst">${[0,1,2].map(i=>`<i class="${i<L.stars?"on":""}" style="--d:${.25+i*.25}s">${ic("star")}</i>`).join("")}</div><div class="fwtx"><h2>${msg}</h2><span class="fxpn">+${L.tot} XP</span></div></div>
 <div class="fxpw"><div class="fbar xp big"><i data-to="${to}" style="width:${from}%"></i></div><small>Level ${l1} · ${esc(bLvName(l1))} · ${F.xp-a} / ${b-a} XP${bStreakNow()>1?` · ${bStreakNow()}-day streak`:""}</small></div>
 <details class="fxpd"><summary>Where the XP came from</summary><ul class="fxpl">${L.it.map(x=>`<li><span>${esc(x[0])}</span><b>+${x[1]}</b></li>`).join("")}</ul></details></div>`}
const _bRep8=bReport;bReport=function(){return bDayWin()+_bRep8()};
// achievements also give XP
const _bAch8=bAchCheck;bAchCheck=function(){const n0=Object.keys(G.ach||{}).length;_bAch8();const n1=Object.keys(G.ach||{}).length;if(n1>n0)bXP(100*(n1-n0))};

// ---------- after each render: avatars, count-up bank, XP bar fill, level-up ----------
let BCASH=null;
const _bRen8=bRender;bRender=function(){_bRen8();const el=bEl();if(!el||!G)return;
 el.querySelectorAll(".gav:not(.gpt):not(.gorg)").forEach(a=>{const t=(a.textContent||"?").trim(),h=[...t].reduce((x,c)=>x+c.charCodeAt(0),0);a.style.setProperty("--av",["#2f6fed","#16a34a","#c2410c","#7c3aed","#db2777","#0891b2","#ca8a04"][h%7])});
 const c=document.getElementById("fcash");if(c){const to=+c.dataset.v;if(BCASH!=null&&BCASH!==to){const fr=BCASH,t0=performance.now();c.classList.add(to>fr?"up":"down");
  const stp=t=>{const k=Math.min(1,(t-t0)/700),v=fr+(to-fr)*(1-Math.pow(1-k,3));c.textContent=gmoney(v);if(k<1)requestAnimationFrame(stp);else{c.textContent=gmoney(to);setTimeout(()=>c.classList.remove("up","down"),400)}};requestAnimationFrame(stp)}BCASH=to}
 el.querySelectorAll(".fbar i[data-to]").forEach(b=>setTimeout(()=>b.style.width=b.dataset.to+"%",350));
 const F=bF();if(F.lvup&&!document.querySelector(".flvup")){const l=F.lvup;F.lvup=0;bSave();setTimeout(()=>bLvUp(l),G.phase==="report"?1400:200)}};
function bLvUp(l){const o=document.createElement("div");o.className="flvup";
 o.innerHTML=`<div class="fconf">${Array.from({length:36},(_,i)=>`<i style="--x:${Math.random()*100}%;--d:${(Math.random()*.6).toFixed(2)}s;--r:${Math.round(Math.random()*360)}deg;--c:${["#2f6fed","#16a34a","#f59e0b","#db2777","#7c3aed"][i%5]}"></i>`).join("")}</div>
 <div class="flvc"><small>Level up</small><div class="flv big"><b>${l}</b><small>LV</small></div><h2>${esc(bLvName(l))}</h2><p>Your firm is growing. Keep it legal, keep it moving.</p><button type="button" class="btn" data-ok="1">Keep going</button></div>`;
 o.addEventListener("click",e=>{if(e.target.closest("[data-ok]")||e.target===o)o.remove()});document.body.appendChild(o);try{bSfx("ach")}catch(e){}}

// ---------- friendlier guide ----------
const _bCoach8=bCoachCard;bCoachCard=function(){const h=_bCoach8();return h?h.replace('<div class="coach">','<div class="coach fco"><i class="fcoav">'+ic("user")+'</i>'):h};
try{Object.assign(window.__boss,{bXP,bLvAt,bMisGen,bMisProg,bF})}catch(e){}

// ---------- pinned header: HUD shrinks to one line once you scroll; section menu sits under it ----------
// the slim level row stays pinned; the bank/repute/OCRS card scrolls away with the page, and the bank figure fades into the pinned row once it has gone
let BSOFF=0;function bSoff(){const w=document.querySelector("#v-game .fstw"),h=document.querySelector("#v-game .fhud");const on=!!(w&&h&&document.body.classList.contains("gm")&&w.getBoundingClientRect().bottom<h.getBoundingClientRect().bottom+4);if(on!==!!BSOFF){BSOFF=on;document.body.classList.toggle("fsoff",on)}}
function bHudH(){const el=bEl&&bEl();if(!el)return;const h=el.querySelector(".ghud");el.style.setProperty("--hudh",(h?h.offsetHeight:0)+"px")}
addEventListener("scroll",bSoff,{passive:true});
addEventListener("resize",()=>{bHudH();bSoff()});
const _bRen8b=bRender;bRender=function(){_bRen8b();bHudH();bSoff()};
