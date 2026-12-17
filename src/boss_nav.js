// ---------- v24 navigation: People / Fleet / Office / Business hubs (Mitchell: "scrolling should be minimal, grouped better, logical") ----------
// Every section the old Office, Fleet, Money and Grow tabs drew is collected (split at its <h3 class="gh"> heading) and filed into a
// section on one of four hub tabs. A hub is a grid of tiles with live status; a section opens with a back button and, when it has
// more than one page, a segmented control (never more than four, never scrolling sideways).
const BNAV={
 people:{t:"People",secs:[
  ["team","Drivers","users",["Team"]],["recruit","Recruit","plus",["Find drivers","Apprentices","Agency"]],["staff","Office staff","office",["Staff","Delegation"]],
  ["quals","Licences and training","doc",["Qualifications","Training records"]],["hours","Working time","clock",["Working time"]]]},
 fleet:{t:"Fleet",secs:[
  ["lorries","Lorries","truck",["Lorries","Trailers"]],["checks","Checks and dates","check",["Due dates","Walkarounds","Defects"]],
  ["buy","Buy and sell","coin",["New","Used"]],["caz","London and CAZ","shield",["London and CAZ"]]]},
 office:{t:"Office",secs:[
  ["todo","To do","check",["To do"]],["tacho","Tachographs","clock",["Tachographs"]],["licence","Licence","shield",["Licence","Changes","Undertakings","Second depot"]],
  ["fines","Fines and notices","doc",["Fines"]],["safety","Safety and insurance","alert",["Incidents","Risk","Insurance"]],["audit","Audit and data","book",["Audit","Data protection"]]]},
 biz:{t:"Business",secs:[
  ["overview","Overview and data","trend",["Overview","Lorries","Drivers","Customers"]],["cash","Cash","bank",["Cash flow","Owed","Bank","VAT"]],["profit","Profit and prices","coin",["Profit and loss","Real costs","Rate card"]],
  ["cust","Customers","users",["Accounts","Contracts"]],["market","Market and rivals","map",["Market"]],["board","Board","star",["Board"]],
  ["policy","Policies","book",["Policies"]],["firm","Your firm","trophy",["Firm","Goals","Season","Career"]]]}};
// source tab + heading -> [tab, section, page]; "-" drops it (it lives in Settings)
const BNAVM={
 "fleet|Overview":["fleet","lorries","Lorries"],"fleet|Lorries":["fleet","lorries","Lorries"],"fleet|Drivers":["people","team","Team"],"fleet|Trailers and tail lifts":["fleet","lorries","Trailers"],
 "fleet|London and clean air zones":["fleet","caz","London and CAZ"],"fleet|Coming up: next 8 weeks":["fleet","checks","Due dates"],"fleet|Daily walkaround checks":["fleet","checks","Walkarounds"],"fleet|Open defects":["fleet","checks","Defects"],
 "office|Overview":["office","todo","To do"],"office|Tachographs":["office","tacho","Tachographs"],"office|Drivers":["people","quals","Qualifications"],"office|Licence and policies":["office","licence","Licence"],
 "office|Fines and notices":["office","fines","Fines"],"office|Working time records":["people","hours","Working time"],"office|Training records":["people","quals","Training records"],
 "office|Incidents and claims":["office","safety","Incidents"],"office|Risk assessments":["office","safety","Risk"],"office|Your operator licence":["office","licence","Licence"],
 "office|Data protection":["office","audit","Data protection"],"office|Compliance audit":["office","audit","Audit"],"office|Accounts":["biz","cash","VAT"],"office|Debriefs and discipline":["people","team","Team"],
 "money|Overview":["biz","overview","Overview"],"money|Cash-flow forecast":["biz","cash","Cash flow"],"money|Profit and loss":["biz","profit","Profit and loss"],"money|VAT":["biz","cash","VAT"],
 "money|Your real costs":["biz","profit","Real costs"],"money|Rate card":["biz","profit","Rate card"],"money|Money owed to you":["biz","cash","Owed"],"money|Bank statement":["biz","cash","Bank"],"money|Data":["biz","overview","Lorries"],"money|Driver data":["biz","overview","Drivers"],"money|Customer data":["biz","overview","Customers"],"grow|Apprentices":["people","recruit","Apprentices"],"grow|Delegation":["people","staff","Delegation"],
 "grow|Overview":["biz","firm","Firm"],"grow|Board":["biz","board","Board"],"grow|Customers":["biz","cust","Accounts"],"grow|Contracts":["biz","cust","Contracts"],"grow|Policies":["biz","policy","Policies"],
 "grow|Season":["biz","firm","Season"],"grow|Rivals":["biz","market","Market"],"grow|Your licence":["office","licence","Licence"],"grow|Licence changes":["office","licence","Changes"],
 "grow|Undertakings on your licence":["office","licence","Undertakings"],"grow|Get a lorry":["fleet","buy","New"],"grow|Used lorries":["fleet","buy","Used"],"grow|Office and workshop staff":["people","staff","Staff"],
 "grow|Recruit":["people","recruit","Find drivers"],"grow|Agency drivers":["people","recruit","Agency"],"grow|Insurance":["office","safety","Insurance"],"grow|Achievements":["biz","firm","Goals"],
 "grow|The road to ten lorries":["biz","firm","Goals"],"grow|Second depot":["office","licence","Second depot"],"grow|Career":["biz","firm","Career"],"grow|Trophy cabinet":["biz","firm","Career"],"grow|Quarters":["biz","firm","Career"],
 "grow|Game":"-","grow|Reminders":"-"};
const BNAVDEF={fleet:["fleet","lorries","Lorries"],office:["office","todo","To do"],money:["biz","cash","Cash flow"],grow:["biz","firm","Firm"]};
const BNAVT=["people","fleet","office","biz"];
Object.assign(P,{user:"M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c0-3.3 3.6-6 8-6s8 2.7 8 6",users:"M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c0-3 2.9-5.4 6.5-5.4s6.5 2.4 6.5 5.4M16 4.3a3.5 3.5 0 0 1 0 6.6M17.5 14.8c2.4.6 4 2.6 4 5.2",bank:"M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18",office:"M5 21V4h10v17M15 9h4v12M3 21h18M8 8h4M8 12h4M8 16h4",chev:"M9 6l6 6-6 6",chevl:"M15 6l-6 6 6 6",coin:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM14.6 8.4c-.6-1-1.5-1.5-2.6-1.5-1.6 0-2.6 1.1-2.6 2.6v6.6M8.2 12.2h4.8M8.2 16.1h7"});
let BNC=null;// chunks cache for one render
function bNavChunks(){if(BNC)return BNC;const out=[],src={fleet:bFleet,office:bOffice,money:bMoney,grow:bGrow};
 Object.entries(src).forEach(([s,fn])=>{let html="";try{html=fn()}catch(e){console.error(e);return}const t=document.createElement("template");t.innerHTML=html;let cur={src:s,title:"Overview",nodes:[],head:null};
  [...t.content.childNodes].forEach(n=>{if(n.nodeType===1&&n.matches("h3.gh")){if(cur.nodes.length||cur.head)out.push(cur);const ti=(n.childNodes[0]&&n.childNodes[0].textContent||n.textContent).trim();cur={src:s,title:ti,nodes:[],head:n}}else if(n.nodeType===1||(n.nodeType===3&&n.textContent.trim()))cur.nodes.push(n)});
  if(cur.nodes.length||cur.head)out.push(cur)});
 out.forEach(c=>{const m=BNAVM[c.src+"|"+c.title];c.to=m==="-"?null:m||BNAVDEF[c.src];const box=document.createElement("div");c.nodes.forEach(n=>box.appendChild(n.cloneNode(true)));c.html=box.innerHTML;c.alert=!!box.querySelector("em.bad,.gl.bad,.crow.bad,.bad")});
 BNC=out;setTimeout(()=>{BNC=null},0);return out}
const bNavSec=(tab,k)=>BNAV[tab].secs.find(s=>s[0]===k);
function bNavStat(tab,k){try{const D=G.drv.filter(d=>!d.agency),gk=n=>n>=1000?"£"+(n/1000).toFixed(n>=10000?0:1)+"k":"£"+Math.round(n);
 const S={team:()=>`${D.length} driver${D.length===1?"":"s"}${D.length?" · morale "+bAvgM():""}`,recruit:()=>(G.cand||[]).length?`${G.cand.length} candidate${G.cand.length>1?"s":""} waiting`:"Advertise to find drivers",
  staff:()=>{const n=(G.stf||[]).filter(s=>!s.gone).length;return n?`${n} on the payroll`:"Planner, fitter, clerk and more"},quals:()=>{const q=typeof bQDue==="function"?bQDue():[0,0];return q[0]?`${q[0]} due soon${q[1]?`, ${q[1]} overdue`:""}`:"All in date"},
  hours:()=>`48-hour average over 17 weeks`,lorries:()=>{const v=G.veh.filter(x=>x.vor).length;return `${G.veh.length} lorr${G.veh.length===1?"y":"ies"}${v?` · ${v} off the road`:""}`},
  checks:()=>{const L=typeof bCal==="function"?bCal().filter(x=>x.d<=G.day+14):[];return L.length?`${L.length} due in 2 weeks`:"Nothing due in 2 weeks"},buy:()=>`${(G.lm||[]).length} used for sale`,caz:()=>"Permits and zone charges",
  todo:()=>"Coming up and overdue",tacho:()=>"Downloads and analysis",licence:()=>`${G.veh.length} of ${G.lic.auth} vehicles authorised`,fines:()=>{const n=(G.fines||[]).filter(f=>!f.done).length;return n?`${n} open`:"Nothing open"},
  safety:()=>{const n=(G.incl||[]).filter(x=>x.ins==null||x.ins<0).length;return n?`${n} incident${n>1?"s":""} to deal with`:"Incidents, risk, insurance"},audit:()=>"Audit and data protection",
  overview:()=>`Bank ${gk(G.cash)} · profit by lorry, driver, customer`,cash:()=>{const o=(G.rec||[]).reduce((a,r)=>a+(r.amt||r.a||0),0);return `${gk(o)} owed to you`},profit:()=>{const P=G.pl&&G.pl.cur||{};const v=(P.sales||0)-bPlCost(P);return `Quarter so far ${v<0?"−":""}${gk(Math.abs(v))}`},
  cust:()=>{const L=Object.values(G.cust||{}).filter(c=>(c.h||[]).length),w=L.filter(c=>c.watch>=G.day).length;return `${L.length} account${L.length===1?"":"s"}${w?` · ${w} on watch`:""}`},
  market:()=>`${typeof bEco==="function"?BECO[bEco().ph][0]:"Steady"} economy · ${G.riv.filter(r=>r.alive).length} rivals`,board:()=>G.brd?`Confidence ${G.brd.conf}`:"Targets from day 1",
  policy:()=>{const P=G.pol||{};return ({budget:"Budget",std:"Standard",premium:"Premium"}[P.svc]||"Standard")+" service"},data:()=>"Profit by lorry, driver, customer",
  firm:()=>`Level ${typeof bLvAt==="function"?bLvAt(G.fun?G.fun.xp:0):1}${typeof bCarScore==="function"?` · score ${bCarScore()}`:""}`};return S[k]?S[k]():""}catch(e){return ""}}
function bNavTab(tab){if(typeof document==="undefined")return"";G.nav=G.nav||{};G.navp=G.navp||{};const C=bNavChunks().filter(c=>c.to&&c.to[0]===tab),k=G.nav[tab],sec=k&&bNavSec(tab,k);
 if(!sec){const nal=BNAV[tab].secs.filter(([sk])=>C.some(c=>c.to[1]===sk&&c.alert)).length;return `<div class="nhd"><h2>${BNAV[tab].t}</h2><small class="${nal?"al":""}">${nal?nal+(nal>1?" areas need":" area needs")+" you":"All in order"}</small></div><div class="nhub">${BNAV[tab].secs.map(([sk,t,icn])=>{const cs=C.filter(c=>c.to[1]===sk);if(!cs.length)return"";const al=cs.some(c=>c.alert);
   return `<button type="button" class="ntile${al?" al":""}" data-a="navs" data-v="${sk}"><span class="nti">${ic(icn)}</span><span class="ntt"><b>${t}</b><small>${al?'<i class="nneed">Needs you</i>':""}${esc(bNavStat(tab,sk))}</small></span>${al?'<i class="gdot" aria-label="Needs attention"></i>':""}<span class="nchev">${ic("chev")}</span></button>`}).join("")}</div>`}
 const cs=C.filter(c=>c.to[1]===k),pages=sec[3].filter(p=>cs.some(c=>c.to[2]===p));let pg=G.navp[tab+"."+k];if(!pages.includes(pg))pg=pages[0];
 const BNO={"grow|Your licence":0,"office|Your operator licence":1,"office|Licence and policies":2},show=cs.filter(c=>c.to[2]===pg).sort((a,b)=>(BNO[a.src+"|"+a.title]??5)-(BNO[b.src+"|"+b.title]??5));const body=show.map((c,i)=>{const hd=c.head&&!(show.length===1||i===0&&c.title===pg)?`<h3 class="gh ghsub">${esc(c.title)}</h3>`:"";return hd+c.html}).join("");
 return `<div class="nsec"><div class="nbar"><button type="button" class="nback" data-a="navb" aria-label="Back to ${BNAV[tab].t}">${ic("chevl")}<span>${BNAV[tab].t}</span></button><b>${sec[1]}</b></div>
 ${pages.length>1?`<div class="nseg" role="tablist">${pages.map(p=>{const al=cs.some(c=>c.to[2]===p&&c.alert);return `<button type="button" role="tab" class="${p===pg?"on":""}" aria-selected="${p===pg}" data-a="navp" data-v="${esc(p)}">${esc(p)}${al&&p!==pg?'<i class="gdot"></i>':""}</button>`}).join("")}</div>`:""}
 <div class="nbody">${body||`<div class="gempty">${ic("check")}<b>Nothing here yet</b></div>`}</div></div>`}
// resolve old links ("grow|Season", "fleet|Checks", "office|") and old tab names to the new places
function bNavGo(tab,name){G.nav=G.nav||{};G.navp=G.navp||{};const n=(name||"").trim();
 if(!n){G.tab=tab==="money"||tab==="grow"?"biz":tab;G.nav[G.tab]=null;return}
 const chip={Checks:"Coming up: next 8 weeks","Due dates":"Coming up: next 8 weeks",Walkarounds:"Daily walkaround checks",Defects:"Open defects",Trailers:"Trailers and tail lifts",Work:"Rivals",Licence:"Your licence","Your firm":"Overview","Fleet and staff":"Get a lorry",Goals:"The road to ten lorries",Prices:"Rate card",Cash:"Cash-flow forecast",Profit:"Profit and loss"}[n]||n;
 let m=BNAVM[tab+"|"+chip];if(!m||m==="-"){for(const t of ["fleet","office","money","grow"]){const x=BNAVM[t+"|"+chip];if(x&&x!=="-"){m=x;break}}}
 if(!m||m==="-"){for(const t of BNAVT){const s=BNAV[t].secs.find(s=>s[1]===n||s[0]===n||s[3].includes(n));if(s){m=[t,s[0],s[3].includes(n)?n:s[3][0]];break}}}
 if(!m)m=BNAVDEF[tab]||["biz","overview","Overview"];G.tab=m[0];G.nav[m[0]]=m[1];G.navp[m[0]+"."+m[1]]=m[2]}
const _bActNav=bAct;bAct=function(a,v,el){try{
 if(a==="tab"&&G){const t=v==="money"||v==="grow"?"biz":v;if(BNAVT.includes(t)){G.nav=G.nav||{};const again=G.tab===t;if(v==="grow"&&G.tender&&!G.tender.bid){bNavGo("grow","Contracts");bSave();bRender();scrollTo(0,0);return}
   G.nav[t]=null;G.coach=G.coach||{};G.coach.tabs=G.coach.tabs||{};G.coach.tabs[t]=1;if(t==="biz")G.coach.tabs.money=1;if(t!==G.tab)return _bActNav("tab",t,el);bRender();scrollTo(0,0);return}}
 if(a==="navs"){G.nav=G.nav||{};G.nav[G.tab]=v;bSave();bRender();scrollTo(0,0);return}
 if(a==="navb"){G.nav[G.tab]=null;bSave();bRender();scrollTo(0,0);return}
 if(a==="navp"){G.navp=G.navp||{};G.navp[G.tab+"."+G.nav[G.tab]]=v;bSave();bRender();scrollTo(0,0);return}
 if(a==="fv"&&G){bNavGo("fleet",v==="chk"?"Checks":"Lorries");bSave();bRender();scrollTo(0,0);return}
 if(a==="dgo"&&G){const [t,s]=String(v).split("|");bNavGo(t,s);bSave();bRender();scrollTo(0,0);return}
}catch(e){console.error(e)}return _bActNav(a,v,el)};
// old saves and old code paths that set G.tab to money/grow directly
const _bRenNav=bRender;bRender=function(){if(G&&(G.tab==="money"||G.tab==="grow")){const s=G.sub&&G.sub[G.tab];bNavGo(G.tab,s&&s!=="Overview"?s:"");}_bRenNav()};
try{BCOTAB.money=["today","biz"];BCOTAB.office=["today","office"];BCOTAB.fleet=["today","fleet"];const st=BCO.find(s=>s.id==="money");if(st){st.t="Watch the business";st.x="Business shows your bank, who owes you, cash flow, profit and loss, your rate card, customers and the market. VAT you collect isn't yours: it goes to HMRC every quarter.";st.tgt='[data-a="tab"][data-v="biz"]';const d0=st.done;st.done=()=>!!(G.coach.tabs&&(G.coach.tabs.biz||G.coach.tabs.money))||d0()}
 const sf=BCO.find(s=>s.id==="fleet");if(sf)sf.x="Fleet shows each lorry's inspection, test and calibration dates, its tyres and faults, and where to buy or sell lorries. Your drivers are under People. Book inspections before they fall due."}catch(e){}
try{Object.assign(window.__boss,{bNavGo,bNavTab})}catch(e){}
// candidate cards fold up so a long shortlist doesn't mean a long scroll; the one you're working on stays open
let BCOPEN=new Set();
const _bRecNav=bRecruit;bRecruit=function(){let h=_bRecNav();try{if(typeof document==="undefined"||!G||G.stage==="setup")return h;const t=document.createElement("template");t.innerHTML=h;
 t.content.querySelectorAll(".gform.bcand").forEach(el=>{const b=el.querySelector("[data-a=cchk]");const id=b?b.dataset.v.split("|")[0]:"";const head=el.querySelector(".gfh");if(!head)return;
  const d=document.createElement("details");d.className="gform bcand bcd";d.dataset.cid=id;if(BCOPEN.has(id))d.open=true;const sm=document.createElement("summary");sm.innerHTML=head.innerHTML+`<span class="bcdc">${ic("chev")}</span>`;head.remove();
  d.appendChild(sm);const box=document.createElement("div");box.className="bcdb";while(el.firstChild)box.appendChild(el.firstChild);d.appendChild(box);el.replaceWith(d)});return t.innerHTML}catch(e){console.error(e);return h}};
document.addEventListener("toggle",e=>{const d=e.target;if(d&&d.classList&&d.classList.contains("bcd")){if(d.open)BCOPEN.add(d.dataset.cid);else BCOPEN.delete(d.dataset.cid)}},true);
const _bActNav2=bAct;bAct=function(a,v,el){if(a==="cchk"||a==="cint"||a==="ctrial"||a==="negc")BCOPEN.add(String(v).split("|")[0]);return _bActNav2(a,v,el)};
// v26: Drivers page showed the team twice (squad table + one card per driver). Fold each card's pay, hours and
// fit/tired badge into the table row and drop the card; agency drivers (not in the table) keep their cards.
const _bRenSq=bRender;bRender=function(){_bRenSq();if(typeof document==="undefined"||!G)return;try{const el=bEl&&bEl();if(!el)return;
 el.querySelectorAll(".squad .sqr[data-v]").forEach(r=>{const c=el.querySelector(`details.bdrv3[data-vx="d${r.dataset.v}"]`);if(!c)return;
  const sm=c.querySelector("summary small"),pill=c.querySelector("summary .bvst");const n=r.querySelector(".sqn");
  if(n&&!n.querySelector(".sqx")){const x=document.createElement("span");x.className="sqx";const t=((sm?sm.textContent:"").split(" · ").find(p=>/driven/.test(p))||"").replace("driven ","");if(pill)x.appendChild(pill);x.insertAdjacentHTML("beforeend",`<em>${esc(t)}</em>`);n.appendChild(x)}
  c.remove()})}catch(e){console.error(e)}};

// v26: a red dot on every hub tab with something to action (sections whose content carries red .bad markers)
const _bRenDot=bRender;bRender=function(){_bRenDot();if(typeof document==="undefined"||!G||G.stage==="setup"||G.phase==="run")return;try{const el=bEl&&bEl();if(!el)return;const C=bNavChunks();
 BNAVT.forEach(t=>{const b=el.querySelector(`.btabs [data-a=tab][data-v=${t}]`);if(!b)return;b.querySelectorAll(".tdot").forEach(x=>x.remove());if(b.querySelector("em"))return;
  if(C.some(c=>c.to&&c.to[0]===t&&c.alert)){const i=document.createElement("i");i.className="tdot";i.setAttribute("aria-label","Needs attention");b.appendChild(i)}})}catch(e){console.error(e)}};
