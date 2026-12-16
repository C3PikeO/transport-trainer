// ---------- Transport Boss v17b: long-term goals. Seasons (13 weeks, challenges, a reward track) and buying rival firms ----------
// Loaded after boss_motion. Wrappers only.
const BSLEN=91;
const bSeaN=()=>Math.floor(G.day/BSLEN)+1;
const BSCH={
 jobs:{t:n=>`Deliver ${n} loads`,n:v=>Math.max(30,v*20),val:S=>(G.tot.jobs||0)-S.snap.jobs},
 ontime:{t:n=>`${n} loads on time, 90% or better`,n:v=>Math.max(25,v*16),val:S=>S.c.ot,ok:(S,n)=>S.c.ot>=n&&S.c.ot/Math.max(1,S.c.ot+S.c.late)>=.9,sub:S=>`${Math.round(S.c.ot/Math.max(1,S.c.ot+S.c.late)*100)}% on time so far`},
 clean:{t:()=>"Pass a DVSA roadside check with nothing found",n:()=>1,val:S=>(G.tot.clean||0)-S.snap.clean},
 nights:{t:n=>`Run ${n} two-day trunks`,n:()=>3,val:S=>(G.tot.nights||0)-S.snap.nights},
 bl:{t:n=>`Fill ${n} backloads`,n:()=>4,val:S=>(G.tot.bl||0)-S.snap.bl},
 con:{t:()=>"Win a contract tender",n:()=>1,val:S=>(G.tot.con||0)-S.snap.con},
 full:{t:n=>`Every driver working on ${n} days`,n:()=>15,val:S=>(G.tot.full||0)-S.snap.full},
 green:{t:()=>"Keep your OCRS green all season",n:()=>1,end:1,val:S=>S.green?1:0,sub:S=>S.green?"On track: checked at the end of the season":"Missed: your OCRS left green"},
 noproh:{t:()=>"No prohibitions all season",n:()=>1,end:1,val:S=>(G.stats.prohib||0)-S.snap.prohib?0:1,sub:S=>(G.stats.prohib||0)-S.snap.prohib?"Missed: a lorry was prohibited":"On track: checked at the end of the season"},
 anal:{t:n=>`Analyse the tachographs ${n} weeks`,n:()=>10,val:S=>Object.keys(G.anl||{}).filter(w=>+w>=bWk(S.d0)&&+w<bWk(S.d0+BSLEN)).length}};
const BSPOOL=["clean","nights","bl","con","full","green","noproh","anal"];
const BSRW=[[1,"badge","Season badge","A season badge for your trophy shelf"],[2,"xp","+100 XP",100],[3,"lights","Cab light bar","Lights on every cab roof"],[4,"xp","+150 XP",150],[5,"chrome","Chrome wheel trims","Polished trims on every wheel"],[6,"xp","+200 XP",200],[7,"stripe","Gold pinstripe","A gold line along every body"],[8,"xp","+250 XP",250],[9,"bunting","Yard bunting","Flags strung across your yard"],[10,"champ","Season champion","A gold medal and the champion title"]];
function bSeaInit(n){const v=Math.max(1,G.veh.length),pool=BSPOOL.slice();let r=n*7919+13;const rnd=()=>{r=(r*16807)%2147483647;return r/2147483647};
 for(let i=pool.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
 const keys=["jobs","ontime"].concat(pool.slice(0,3));
 G.sea={n,d0:(n-1)*BSLEN,snap:{jobs:G.tot.jobs||0,clean:G.tot.clean||0,nights:G.tot.nights||0,bl:G.tot.bl||0,con:G.tot.con||0,full:G.tot.full||0,prohib:G.stats.prohib||0},c:{ot:0,late:0},green:1,ch:keys.map(k=>({k,n:BSCH[k].n(v)})),done:{},xp0:(G.fun&&G.fun.xp)||0,got:{}}}
function bSeaSP(S){S=S||G.sea;if(!S)return 0;const xp=Math.max(0,((G.fun&&G.fun.xp)||0)-S.xp0);return Math.floor(xp/50)+Object.keys(S.done).length*10}
const bSeaTier=S=>Math.min(10,Math.floor(bSeaSP(S)/15));
function bSeaProg(c,S){const D=BSCH[c.k],v=D.val(S),ok=S.done[c.k]?1:D.ok?D.ok(S,c.n):D.end?0:v>=c.n;return {v:Math.min(v,c.n),n:c.n,ok:!!(S.done[c.k]||ok),t:D.t(c.n),sub:D.sub?D.sub(S):null,end:!!D.end}}
function bSeaCheck(final){const S=G.sea;if(!S)return;S.ch.forEach(c=>{if(S.done[c.k])return;const D=BSCH[c.k],v=D.val(S),ok=D.ok?D.ok(S,c.n):D.end?(final&&v>=c.n):v>=c.n;if(ok){S.done[c.k]=G.day;if(!final&&typeof document!=="undefined")setTimeout(()=>bToast("Season challenge done: "+D.t(c.n)),900)}});
 const t=bSeaTier(S);BSRW.forEach(w=>{if(w[0]<=t&&!S.got[w[0]]){S.got[w[0]]=1;G.cos=G.cos||{};if(w[1]==="xp")bXP(w[3]);else G.cos[w[1]]=1;if(!final&&typeof document!=="undefined")setTimeout(()=>bToast(`Season tier ${w[0]}: ${w[2]}`),1400)}})}
function bSeaRoll(){if(!G||!G.tot||G.stage==="setup")return;const n=bSeaN();if(!G.sea){bSeaInit(n);return}if(n<=G.sea.n){bSeaCheck(false);return}
 bSeaCheck(true);const S=G.sea,tier=bSeaTier(S),medal=tier>=10?"gold":tier>=6?"silver":tier>=3?"bronze":"";G.seah=G.seah||[];G.seah.push({n:S.n,tier,done:Object.keys(S.done).length,of:S.ch.length,medal});
 if(typeof bMoment==="function")bMoment("season",{n:S.n,tier,medal,done:Object.keys(S.done).length,of:S.ch.length});bSeaInit(n)}
// engine hooks: count on-time and late loads, OCRS colour at the end of each day, roll seasons each morning
const _bEndSea=bEndDay;bEndDay=function(){_bEndSea();try{if(!G.sea)bSeaInit(bSeaN());const R=G.res;if(R&&R.jobs)R.jobs.forEach(j=>{if(j.transit||!j.ok)return;if(j.late)G.sea.c.late++;else G.sea.c.ot++});if(bBand()[0]!=="green")G.sea.green=0;bSeaCheck(false)}catch(e){}};
const _bMornSea=bMorning;bMorning=function(){_bMornSea();try{bSeaRoll();bAcqMorning()}catch(e){}};

// ----- season UI -----
function bSeaWeeksLeft(){return Math.max(0,Math.ceil((G.sea.d0+BSLEN-G.day)/7))}
function bSeaCard(){if(!G.sea)bSeaInit(bSeaN());const S=G.sea,sp=bSeaSP(S),t=bSeaTier(S),nx=BSRW.find(w=>w[0]>t),pc=t>=10?100:Math.round((sp-t*15)/15*100),P=S.ch.map(c=>bSeaProg(c,S)),nd=P.filter(p=>p.ok).length;
 const med=m=>m?`<span class="bmed ${m}" title="${m} medal">${ic("trophy")}</span>`:`<span class="bmed none">–</span>`;
 return `<div class="gform bsea"><div class="bsh"><div><small>Season ${S.n}</small><b>Tier ${t} of 10</b></div><em>${bSeaWeeksLeft()} week${bSeaWeeksLeft()===1?"":"s"} left</em></div>
 <div class="bstr" role="img" aria-label="Season tier ${t} of 10">${BSRW.map(w=>`<i class="${w[0]<=t?"on":w[0]===t+1?"nx":""}" title="Tier ${w[0]}: ${esc(w[2])}">${w[0]<=t?ic("check"):w[0]}</i>`).join("")}</div>
 <div class="fbar"><i style="width:${pc}%"></i></div><p class="small muted">${t>=10?"Every reward collected. Champion!":`${15-(sp-t*15)} more season points to tier ${t+1}: ${esc(nx[2])}${nx[1]==="xp"?"":` (${esc(nx[3])})`}`}. Points come from XP (1 per 50) and challenges (10 each).</p></div>
 <h3 class="ghsub bsh2">Challenges · ${nd} of ${P.length}</h3><div class="bsch">${P.map(p=>`<div class="bscr ${p.ok?"ok":""}"><i>${ic(p.ok?"check":"target")}</i><div><b>${esc(p.t)}</b>${p.end&&!p.ok?`<small>${esc(p.sub)}</small>`:`<div class="fbar"><i style="width:${Math.round(p.v/p.n*100)}%"></i></div><small>${p.ok?"Done: +10 season points":`${p.v} of ${p.n}${p.sub?" · "+esc(p.sub):""}`}</small>`}</div></div>`).join("")}</div>
 ${(G.seah||[]).length?`<h3 class="ghsub bsh2">Trophy shelf</h3><div class="bshelf">${G.seah.map(h=>`<div>${med(h.medal)}<b>Season ${h.n}</b><small>Tier ${h.tier} · ${h.done}/${h.of}</small></div>`).join("")}</div>`:""}`}
function bSeaStrip(){if(!G.sea)return "";const S=G.sea,t=bSeaTier(S),P=S.ch.map(c=>bSeaProg(c,S)),nd=P.filter(p=>p.ok).length,sp=bSeaSP(S),pc=t>=10?100:Math.round((sp-t*15)/15*100);
 return `<button type="button" class="bseas" data-a="dgo" data-v="grow|Season"><span class="bsi">${ic("trophy")}</span><span class="bst"><b>Season ${S.n} · tier ${t}</b><small>${nd} of ${P.length} challenges · ${bSeaWeeksLeft()} weeks left</small><span class="fbar"><i style="width:${pc}%"></i></span></span>${ic("arrow")}</button>`}
const _bPlanSea=bPlanScr;bPlanScr=function(){const h=_bPlanSea();if(!G||G.stage==="setup")return h;if(!G.sea&&G.tot)bSeaInit(bSeaN());const s=bSeaStrip();return s&&h.includes('<div class="gform bchk">')?h.replace('<div class="gform bchk">',s+'<div class="gform bchk">'):h};

// ----- cosmetics: bunting over the yard -----
const _bDepSea=bDepot;bDepot=function(o){const h=_bDepSea(o);if(!h||!G||!G.cos||!G.cos.bunting)return h;const c=(BLIVS[G.liv]||BLIVS.blue)[1],cols=[c,"#f2b705","#fff",c,"#18794e","#fff"];let f="";
 for(let i=0;i<13;i++){const x=114+i*9,y=46+Math.sin(i/12*Math.PI)*9;f+=`<path d="M${x} ${y.toFixed(1)}l3.6 7 3.6-7z" fill="${cols[i%cols.length]}" stroke="#c7ccd3" stroke-width=".3"/>`}
 const b=`<g class="dbunt" aria-hidden="true"><path d="M112 45q60 20 120 4" fill="none" stroke="#8d949c" stroke-width=".6"/>${f}</g>`;return h.includes('<g class="dexit">')?h.replace('<g class="dexit">',b+'<g class="dexit">'):h};

// ===== buying a rival firm =====
const bAcqPrice=r=>3500*r.size+6000;
function bAcqReq(r){const L=bLvNow(),room=(G.lic?G.lic.auth:0)-G.veh.length,price=bAcqPrice(r);return [[L>=4,"Firm level 4 or higher",`You're level ${L}`],[room>=2,"Room for 2 more lorries on your licence",room>=2?`${room} spare`:`${Math.max(0,room)} spare: apply for a variation first`],[G.cash>=price+5000,`${gmoney(price)} in the bank, plus £5,000 to spare`,`Bank ${gmoney(G.cash)}`]]}
const _bRivWow=bRivCard;bRivCard=function(){let h=_bRivWow();if(!G||!G.riv)return h;const L=bLvNow();
 G.riv.forEach((r,i)=>{if(!r.alive)return;const re=new RegExp(`(<div class="riv ">\\s*<b>${r.n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}</b><small>[^<]*</small>)`);h=h.replace(re,`$1<button type="button" class="gmini bacqb" data-a="acq" data-v="${i}">${L>=4?`Buy · ${gmoney(bAcqPrice(r))}`:"Buy from level 4"}</button>`)});
 G.riv.forEach(r=>{if(r.bought)h=h.replace(new RegExp(`(<b>${r.n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}</b><small>)Licence revoked`),"$1Bought by you")});
 return h+(G.acq&&G.acq.length?`<p class="small muted">${G.acq.map(a=>`${esc(a.n)}: bought ${bfds(a.day)}`).join(" · ")}. Their customers send you an extra enquiry each morning.</p>`:L<4?`<p class="small muted">From level 4 you can buy a rival firm: their customers, two lorries and two drivers.</p>`:"")};
function bAcqSheet(i){const r=G.riv[i];if(!r||!r.alive)return;const T=G.acqT&&G.acqT.i===i?G.acqT:(G.acqT={i,dd:{},seed:G.day*31+i*7+r.size});const price=bAcqPrice(r),R=bAcqReq(r),ok=R.every(x=>x[0]);
 const debt=1800+(T.seed%7)*200,F={m:"One of their lorries is three weeks past its safety inspection. It'll come off the road until it's inspected.",d:"One driver has 6 points for speeding and two hours infringements on file. Check their licence with DVLA and keep an eye on them.",f:`Their two drivers are owed ${gmoney(debt)} in unpaid holiday pay. Under TUPE that liability moves to you with them, so you knock it off the price.`};
 const DD=[["m","Maintenance records","Inspection sheets, defect reports and annual test dates for both lorries"],["d","Drivers' licences and records","DVLA checks, hours infringements and contracts for both drivers"],["f","Staff liabilities and contracts","Pay, holiday and claims owed to the staff who transfer, plus customer contracts"]];
 const pr=price-(T.dd.f?debt:0);
 const el=document.createElement("div");el.className="gsheet bacq";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");
 el.innerHTML=`<div class="gsb"><div class="gsh"><b>Buy ${esc(r.n)}</b><small>${r.size} lorries on their licence · ${r.ag<.985?"cheap":r.ag>1.02?"pricey":"market rate"}</small></div>
 <div class="bacqg"><div>${ic("pound")}<b>${gmoney(pr)}</b><small>Price${T.dd.f?" less holiday pay":""}</small></div><div>${ic("truck")}<b>2 lorries</b><small>Leases transfer</small></div><div>${ic("user")}<b>2 drivers</b><small>Under TUPE</small></div><div>${ic("phone")}<b>+1 enquiry</b><small>Every morning</small></div></div>
 <div class="gnote">${ic("info")}<span>You're buying their <b>business</b>: lorries, customers and staff. An operator licence <b>can't be transferred</b>, so their lorries must be specified on your licence and you need room for them (the lease company must agree to move the leases to you). Their drivers transfer under <b>TUPE</b>: on their existing pay and terms, and you can't pick and choose who comes.</span></div>
 <h3 class="gh">Due diligence · £400 each</h3><div class="bdd">${DD.map(d=>`<div class="bddr ${T.dd[d[0]]?"on":""}"><div><b>${d[1]}</b><small>${T.dd[d[0]]?esc(F[d[0]]):d[2]}</small></div>${T.dd[d[0]]?`<span class="gdone">${ic("check")}Checked</span>`:`<button type="button" class="gmini" data-dd="${d[0]}">Check</button>`}</div>`).join("")}</div>
 <h3 class="gh">Before you can buy</h3><ul class="breq">${R.map(x=>`<li class="${x[0]?"ok":"no"}">${ic(x[0]?"check":"x")}<span>${esc(x[1])}<small>${esc(x[2])}</small></span></li>`).join("")}</ul>
 <button type="button" class="btn wide" data-buy="1" ${ok?"":"disabled"}>Buy ${esc(r.n)} for ${gmoney(pr)}</button><button type="button" class="btn ghost wide" data-x="1">Not now</button></div>`;
 el.addEventListener("click",e=>{if(e.target===el||e.target.closest("[data-x]")){el.remove();return}const d=e.target.closest("[data-dd]");if(d){if(G.cash<400){bToast("Not enough money.");return}bPay(-400,`Due diligence on ${r.n}: ${DD.find(x=>x[0]===d.dataset.dd)[1].toLowerCase()}`,"other");T.dd[d.dataset.dd]=1;bSave();el.remove();bAcqSheet(i);bRender();return}
  if(e.target.closest("[data-buy]")){el.remove();bAcqBuy(i,pr,debt)}});
 document.querySelectorAll(".gsheet.bacq").forEach(x=>x.remove());document.body.appendChild(el)}
function bAcqBuy(i,price,debt){const r=G.riv[i],T=G.acqT||{dd:{}};if(!bAcqReq(r).every(x=>x[0])){bToast("You can't buy them yet.");return}
 bPay(-price,`Bought ${r.n} (goodwill and customers)`,"other");
 const vs=["artic","r26"].map(t=>bAddVehQuiet(t));const bad=vs[0],iv=bInt(bad);bad.insp=G.day-iv*7-21;bad.pmis=[{d:bad.insp,first:1}];if(T.dd.m){bad.vor=1}
 const s0=G.mq?G.mq.length:0;const ds=[0,1].map(k=>{let c,tries=0;do{c=bCand(G.day);tries++}while((c.claim!=="C+E"||!bCan(c,"CE")||G.drv.some(d=>d.n.split(" ")[0]===c.n))&&tries<120);c.id=G.nid++;c.chk={};c.rtw=1;
  if(k===1){const P=c.lic.pts||(c.lic.pts=[]);let tot=P.reduce((a,p)=>a+(+p[2]||0),0);while(tot<6){P.push(["SP30",String(gri(1,28)).padStart(2,"0")+"/"+String(gri(1,12)).padStart(2,"0")+"/2026",3]);tot+=3}}
  const d=bHire(c,Math.round(c.want*1.06*100)/100);d.want=c.want;d.tupe=r.n;if(k===1)d.infr=(d.infr||0)+2;return d});if(G.mq)G.mq.length=s0;try{bUniqNames()}catch(e){}
 if(!T.dd.f)G.acqDue=(G.acqDue||[]).concat([{day:G.day+gri(3,6),amt:debt,n:r.n}]);
 r.alive=0;r.bought=1;G.acq=(G.acq||[]).concat([{n:r.n,day:G.day}]);G.acqT=null;G.tot.acq=(G.tot.acq||0)+1;
 if(typeof bMoment==="function")bMoment("acq",{n:r.n,regs:vs.map(v=>v.reg),drv:ds.map(d=>d.full||d.n),flags:T.dd});bSave();bRender()}
function bAddVehQuiet(t){const s=G.mq?G.mq.length:0;const v=bAddVeh(t,"lease");if(G.mq)G.mq.length=s;return v}
function bAcqMorning(){if(!G.acqDue||!G.acqDue.length)return;G.acqDue=G.acqDue.filter(a=>{if(a.day>G.day)return true;bPay(-a.amt,`Holiday pay owed to drivers who joined from ${a.n} (TUPE)`,"wage");
 bMsg("Payroll",`The two drivers who joined from ${a.n} were owed ${gmoney(a.amt)} in holiday pay from before the takeover. Under TUPE that liability moved to you, so it has been paid today. Due diligence would have found it before you bought.`,{why:["emp"]},"info");return false})}
const _bBoardSea=bBoard;bBoard=function(){_bBoardSea();try{if(G.acq&&G.acq.length&&G.veh.length)G.acq.forEach(a=>{const j=bMakeJob(G.day);j.offer=bRound5(j.mkt*1.03);j.note=`Former ${a.n} customer: they've stayed with you.`;G.jobs.push(j)})}catch(e){}};
const _bActSea=bActPlus;bActPlus=function(a,v){if(a==="acq"){if(bLvNow()<4){bToast("Buying a rival firm opens at level 4.");return 1}bAcqSheet(+v);return 1}return _bActSea(a,v)};

// ----- Grow: a Season section (its own chip) before Rivals -----
const _bGrowSea=bGrow;bGrow=function(){const h=_bGrowSea();if(!G||G.stage==="setup"||!G.tot)return h;const s=`<h3 class="gh">Season</h3>${bSeaCard()}`;return h.includes('<h3 class="gh">Rivals</h3>')?h.replace('<h3 class="gh">Rivals</h3>',s+'<h3 class="gh">Rivals</h3>'):h+s};

// ----- moments -----
const _bMomSea=bMomHTML;bMomHTML=function(m){
 const ok=(t,go,gl)=>`<div class="bmb">${go?`<button type="button" class="btn" data-go="${go}">${esc(gl)}</button><button type="button" class="btn ghost" data-ok="1">${esc(t)}</button>`:`<button type="button" class="btn" data-ok="1">${esc(t)}</button>`}</div>`;
 if(m.k==="season")return {tone:"good",art:`<div class="bmedal ${m.medal||"none"}">${ic("trophy")}<b>${m.n}</b></div>`,kick:`Season ${m.n} complete`,h:m.medal?`${m.medal[0].toUpperCase()+m.medal.slice(1)} medal`:"Season over",p:`You reached tier ${m.tier} and finished ${m.done} of ${m.of} challenges. A new season starts today with new challenges.`,b:ok("Let's go","grow|Season","See the new season")};
 if(m.k==="acq")return {tone:"good",art:BMART.con,kick:"Takeover complete",h:`${m.n} is yours`,p:`${m.regs.join(" and ")} are now on your licence. ${m.drv.join(" and ")} join you under TUPE on their existing terms. ${m.flags&&m.flags.m?"One lorry is off the road until its safety inspection is done.":"Check both lorries' inspection dates now."} ${m.flags&&m.flags.d?"Check the drivers' licences before they drive.":"Do DVLA checks before they drive."}`,b:ok("Great","fleet|Lorries","See the fleet")};
 return _bMomSea(m)};
try{Object.assign(window.__boss,{bSeaInit,bSeaRoll,bSeaCheck,bAcqSheet,bSeaN})}catch(e){}
