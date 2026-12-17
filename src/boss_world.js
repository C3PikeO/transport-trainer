// ---------- v23 the world: economy cycles, rivals as real firms, the used-lorry market, trade press, reputation and awards ----------
const BECO={boom:["Boom",1.18,1.05,1.04,"Freight volumes are up across the country: more work, firmer rates, and drivers know their worth."],
 normal:["Steady",1,1,1,"A normal market: steady volumes and rates."],
 slow:["Slowdown",.86,.96,1,"Retail and construction have slowed. Fewer enquiries and customers are pushing rates down."],
 rec:["Recession",.72,.92,.98,"Recession: volumes have dropped sharply and hauliers are fighting over every load. Watch your cash."]};
const BECON={boom:["normal"],normal:["boom","slow"],slow:["normal","rec"],rec:["slow"]};
function bSeas(day){const dt=bDate(day==null?G.day:day),m=dt.getMonth();return [.82,.9,1,1,1.02,1,.98,.92,1.02,1.05,1.15,dt.getDate()<=20?1.22:.7][m]}
const bSeasName=()=>{const s=bSeas();return s>=1.15?"Peak season":s<=.85?"Quiet season":s<.95?"Quieter than usual":"Normal season"};
function bEco(){G.eco=G.eco||{ph:"normal",since:0,short:0};return G.eco}
const bEcoD=()=>BECO[bEco().ph][1]*bSeas();
const bEcoR=()=>BECO[bEco().ph][2]*(1+(bSeas()-1)*.35);
const bEcoW=()=>BECO[bEco().ph][3]*(bEco().short>G.day?1.06:1);
// v32: the going hourly rate for this driver (C+E or C), economy and skill adjusted. Pay requests, poaching and reviews are anchored to it.
function bMktRate(d){let ce=1;try{ce=bCan(d,"CE")}catch(e){}let r=(ce?17.75:16.25);try{r*=bEcoW()}catch(e){}const at=d&&d.at?Object.values(d.at):null;if(at&&at.length){const av=at.reduce((a,b)=>a+b,0)/at.length;r+=Math.max(-.6,Math.min(1.2,(av-10)*.12))}return +r.toFixed(2)}
function bWdMig(){if(!G)return;bEco();G.pr=G.pr||{rep:50,news:[],aw:[],seen:{}};G.lm=G.lm||[];G.aws=G.aws||{d0:G.day,jobs:0,ot:0,left:0,mor:[],v0:G.veh?G.veh.length:0,crs:0,proh:(G.proh||[]).length,pi:G.pi?G.pi.date:null};
 if(typeof bRivInit==="function"){bRivInit();G.riv.forEach(r=>{if(r.cash==null){r.cash=r.size*gri(9000,16000);r.rep=gri(40,72);r.style=r.ag<.99?"cheap":r.ag>1.02?"quality":gpick(["steady","aggressive"]);r.h=[]}})}}
// ---------- economy hooks ----------
const _bBoardWd=bBoard;bBoard=function(){const before=new Set(G.jobs.map(j=>j.id));_bBoardWd();try{bWdMig();const D=bEcoD(),nw=G.jobs.filter(j=>!before.has(j.id)&&j.state==="enq");
 if(D<1)nw.forEach(j=>{if(Math.random()<1-D)G.jobs=G.jobs.filter(x=>x!==j&&x.bl!==j.id)});else{let ex=(D-1)*nw.length;while(ex>0){if(Math.random()<ex)G.jobs.push(bMakeJob(G.day));ex-=1}}
 const P=G.pol||{};if(P.nights==="avoid")G.jobs=G.jobs.filter(j=>before.has(j.id)||!(j.two&&j.state==="enq"&&Math.random()<.7));
 if(P.nights==="max")for(let i=0;i<8;i++){const j=bMakeJob(G.day);if(j.two){G.jobs.push(j);break}}}catch(e){console.error(e)}};
const _bMarketWd=bMarket;bMarket=function(j){const v=_bMarketWd(j);try{const P=G.pol||{},s=P.svc==="budget"?.95:P.svc==="premium"?1.06:1;return Math.round(v*bEcoR()*s)}catch(e){return v}};
const _bCandWd=bCand;bCand=function(day){const c=_bCandWd.apply(this,arguments);try{bWdMig();c.want=+(c.want*bEcoW()).toFixed(2);const rep=G.pr.rep;if(c.at){if(rep>=70&&Math.random()<.5)Object.keys(c.at).forEach(k=>c.at[k]=bClamp(c.at[k]+1));if(rep<35&&Math.random()<.5)Object.keys(c.at).forEach(k=>c.at[k]=bClamp(c.at[k]-1))}}catch(e){}return c};
const _bWinWd=bWinP;bWinP=function(j,price,pf){const p=_bWinWd(j,price,pf);try{const rep=(G.pr&&G.pr.rep)||50;return Math.max(.02,Math.min(.97,p*(.93+rep/700)))}catch(e){return p}};
function bEcoWeek(){const E=bEco();if(G.day-E.since>=28&&Math.random()<.1){const to=gpick(BECON[E.ph]);E.ph=to;E.since=G.day;bMsg("Trade press",`Market update: ${BECO[to][0]}. ${BECO[to][4]}`,{why:["mkt"]},"info");bPrLog(`Economy: ${BECO[to][0].toLowerCase()}`)}
 if(E.short<=G.day&&Math.random()<.03){E.short=G.day+56;bMsg("Trade press","Driver shortage: fewer candidates and higher wage demands for the next two months. Look after the drivers you've got.",null,"info");bPrLog("Driver shortage")}
 if(Math.random()<.02){G.fuel=Math.min(1.45,(G.fuel||1)*1.12);bMsg("Trade press","Diesel has jumped 12% on supply worries. Check your rates still cover your costs: a fuel surcharge clause helps.",{why:["cost"]},"info");bPrLog("Fuel price shock")}}
// ---------- rivals as real firms ----------
function bRivSim(){const live=G.riv.filter(r=>r.alive);live.forEach(r=>{const rev=r.size*2100*bEcoD()*(r.style==="cheap"?.95:r.style==="quality"?1.05:1)*(.85+Math.random()*.3),cost=r.size*1980*(G.fuel||1)*(r.style==="quality"?1.03:1);
  const p=rev-cost;r.cash+=p;r.h.push(Math.round(p));if(r.h.length>8)r.h.shift();r.rep=Math.max(5,Math.min(95,r.rep+(Math.random()-.5)*3+(r.style==="quality"?.4:0)));
  if(r.cash>r.size*22000&&Math.random()<.3){r.size++;r.cash-=15000;r.grew=G.day;bPrLog(`${r.n} add a lorry (${r.size} now)`)}
  if(r.cash<-r.size*7000&&r.size>2){r.alive=0;r.adm=G.day;bMsg("Trade press",`${r.n} have gone into administration. Their lorries are going to auction, their drivers are looking for work and their customers are ringing round.`,{why:["comm"]},"info");bPrLog(`${r.n} enter administration`);
   for(let i=0;i<Math.min(3,r.size);i++)G.lm.push(bLmMake("rival",r.n));for(let i=0;i<2;i++){if(G.cand&&G.cand.length<8){const c=bCand(G.day);c.id=G.nid++;c.src="poach";c.rival=r.n;Object.keys(c.at||{}).forEach(k=>c.at[k]=bClamp(c.at[k]+2));c.unc=2;G.cand.push(c)}}
   for(let i=0;i<3;i++){const j=bMakeJob(bWorkAdd(G.day,gri(1,3)));j.offer=bRound5(j.mkt*1.03);G.jobs.push(j)}
   if(G.riv.filter(x=>x.alive).length<=2){const n=BRIV.find(x=>!G.riv.some(y=>y.n===x[0]))||[gpick(["Cotswold Carriers","Thames Valley Freight","Marches Transport"]),1];if(!G.riv.some(y=>y.n===n[0]))G.riv.push({n:n[0],ag:n[1],size:2,alive:1,won:0,cash:20000,rep:45,style:"aggressive",h:[]})}}})
 // poaching your drivers
 const L=G.drv.filter(d=>!d.agency&&!d.quit&&!d.app&&!(d.poachD>G.day-21)),sh=bEco().short>G.day?1.6:1;const hunt=live.filter(r=>r.style==="aggressive"||r.grew>G.day-28);
 if(hunt.length&&L.length&&Math.random()<.12*sh){const d=L.sort((a,b)=>(a.morale+(a.trust||60))-(b.morale+(b.trust||60)))[0];if(d.rate<bMktRate(d)+1&&(d.morale<65||d.rate<d.want||Math.random()<.25)){const r=gpick(hunt),rr=+(Math.max(d.rate+.75,bMktRate(d)+.5+Math.random()*.75)).toFixed(2);d.poachD=G.day;
   bFMsg(d.n,`${r.n} have offered me £${rr.toFixed(2)} an hour. I'm tempted, to be honest.`,"poach",{d:d.id,rv:r.n,rr},["Open talks: make a counter-offer","Wish them well"])}}
 // undercutting your customers
 if(live.length&&typeof bKeyAcc==="function"&&Math.random()<.08){const K=bKeyAcc().filter(c=>!(c.uc>G.day-56));if(K.length){const c=gpick(K),r=gpick(live);c.uc=G.day;bFMsg(c.n,`${r.n} have quoted us 8% less than you for our regular work. Can you match it?`,"under",{c:c.n,rv:r.n},["Match it for 12 weeks","Hold your price: point to your service record","Meet halfway: 4% off"])}}}
Object.assign(FMA,{under:(m,i)=>{const c=bCust(m.data.c),ot=bCOt(c,56);m.k="cust";
 if(i===0){c.cut=.08;c.gr=G.day+84;m.out=["mid","Matched","You keep the work, on 8% less. Make sure it still covers your costs."]}
 else if(i===1){if(ot>=.95||Math.random()<.35){c.rel=Math.min(1.15,c.rel+.02);m.out=["ok","They stayed",`${Math.round(ot*100)}% on time speaks for itself. Reliability is worth paying for.`]}else{c.st="lost";c.back=G.day+56;m.out=["bad","They switched",`At ${Math.round(ot*100)}% on time your service didn't justify the price. They've gone to ${m.data.rv}.`];if(G.brd)G.brd.conf=Math.max(0,G.brd.conf-6)}}
 else{if(Math.random()<.75){c.cut=.04;c.gr=G.day+84;m.out=["ok","Deal","Halfway works for both of you."]}else{c.st="lost";c.back=G.day+56;m.out=["bad","Not enough","They took the cheaper quote."]}}}});
// ---------- used-lorry market ----------
const BNEWP={r18:68000,r26:88000,artic:105000};
function bLVal(x){const kmY=x.age?x.km/x.age:90000;return Math.round(BNEWP[x.t]*Math.pow(.9,x.age)*(1-(kmY/100000-1)*.1)*(.8+(x.cond||70)/500)/100)*100}
function bVCond(v){const minT=Math.min(...v.ty),fl=(v.faults||[]).filter(f=>!f.fixed).length;return Math.max(5,Math.min(100,Math.round(100-(v.age||0)*3-Math.max(0,8-minT)*6-fl*6-Math.max(0,60-v.brk.svc)*1.2)))}
function bLmMake(src,who){const t=gpick(["r18","r26","artic","artic"]),age=src==="dealer"?gri(2,9):gri(4,14),km=age*gri(80000,115000)+gri(0,30000),cond=gri(src==="auction"?35:55,src==="dealer"?95:88);
 const L={id:G.nid++,t,age,km,cond,euro:age>=13?5:6,src,who:who||(src==="dealer"?gpick(["Westway Truck Sales","Severnside Commercials","M5 Trucks"]):src==="auction"?"Commercial vehicle auction":""),hid:src==="auction"?gri(0,3):src==="rival"?gri(0,2):0,war:src==="dealer",insp:0,ends:src==="auction"?bWorkAdd(G.day,5):G.day+21};
 const v=bLVal(L);L.price=Math.round(v*(src==="dealer"?1.12:src==="auction"?.82:.92)/100)*100;return L}
function bLmWeek(){G.lm=(G.lm||[]).filter(l=>l.ends>G.day&&!l.sold);while(G.lm.length<5)G.lm.push(bLmMake(gpick(["dealer","dealer","auction","auction"])));
 (G.sell||[]).forEach(s=>{const v=bVeh(s.v);if(!v)return;const amt=Math.round(s.val*(.7+Math.random()*.4)/100)*100;bLmRemove(v);bPay(amt,`Sold at auction: ${BV[v.t].n} ${v.reg}`,"capex");bMsg("Commercial vehicle auction",`Your ${v.reg} sold for £${amt.toLocaleString("en-GB")} (guide £${s.val.toLocaleString("en-GB")}).`,null,"info")});G.sell=[]}
function bLmRemove(v){G.jobs.forEach(j=>{if(j.a&&j.a.v===v.id)j.a=null});G.veh=G.veh.filter(x=>x!==v);G.gbk=(G.gbk||[]).filter(b=>b.v!==v.id);G.trl=(G.trl||[]).filter(t=>t.v!==v.id)}
function bLmBuy(L){if(G.veh.length>=G.lic.auth)return"You're at your licence authority: apply for a variation (Office > Licence > Changes) first.";if(G.cash-L.price<-(G.od||0))return"Not enough money (including your overdraft).";
 const s=G.mq?G.mq.length:0,v=bAddVeh(L.t,"lease");if(G.mq&&!L.moment)G.mq.length=s;v.how="buy";v.age=L.age;v.km=L.km;v.reg=bReg(L.age);v.euro=L.euro;v.bought=L.price;
 const w=(100-L.cond)/100;v.ty=v.ty.map(()=>+Math.max(2,(12-w*9+Math.random()*2)).toFixed(1));v.brk={svc:Math.round(64-w*16),sec:Math.round(40-w*12),park:Math.round(26-w*9)};
 for(let i=0;i<L.hid;i++)v.faults.push({txt:gpick(["Air leak at a brake chamber","Worn kingpin bushes","Cracked exhaust bracket","Oil leak from the gearbox","Corroded brake pipe","Worn anti-roll bar links"]),sev:2,day:G.day,fixed:0,hidden:1});
 if(L.war)v.war=G.day+91;v.insp=G.day-7*gri(4,8);bPay(-L.price,`Bought used: ${BV[L.t].n} ${v.reg} (${L.src==="auction"?"auction":L.who})`,"capex");L.sold=1;G.lm=G.lm.filter(x=>x!==L);
 bMsg("Workshop",`${v.reg} has arrived. Its last safety inspection was ${Math.round((G.day-v.insp)/7)} weeks ago: book one before it works for you, and add it to your licence.`,null,"info");return""}
const _bPayWd=bPay;bPay=function(amt,txt,cat){try{if(amt<0&&cat==="maint"&&/^Repair/.test(txt||"")){const v=G.veh.find(x=>x.war>G.day&&(txt||"").includes(x.reg));if(v){bToast&&bToast(`Covered by the dealer warranty on ${v.reg}.`);return _bPayWd(0,txt+" (dealer warranty)",cat)}}}catch(e){}return _bPayWd(amt,txt,cat)};
// ---------- press, reputation, awards ----------
function bPrLog(t){bWdMig();G.pr.news.unshift({day:G.day,t,d:0});if(G.pr.news.length>30)G.pr.news.length=30}
function bPrNews(t,d){bWdMig();G.pr.rep=Math.max(0,Math.min(100,G.pr.rep+d));G.pr.news.unshift({day:G.day,t,d});if(G.pr.news.length>30)G.pr.news.length=30;if(Math.abs(d)>=4)bMsg("Trade press",`${d>0?"Good news":"In the news"}: ${t}.`,null,"info")}
function bPrWeek(){const P=G.pr,S=P.seen;const pr=(G.proh||[]).length;if(pr>(S.proh||0)){bPrNews(`DVSA prohibition issued to a ${G.co||"local haulier"} lorry`,-3*(pr-(S.proh||0)))}S.proh=pr;
 if(G.pi&&G.pi.date&&S.pi!==G.pi.date){S.pi=G.pi.date;bPrNews(`${G.co||"Haulier"} called to a public inquiry by the traffic commissioner`,-10)}
 (G.incl||[]).filter(x=>x.id>(S.inc||0)).forEach(x=>{const k=x.k;if(k==="bridge")bPrNews("Lorry strikes a railway bridge, trains delayed",-6);else if(k==="crash")bPrNews("Lorry involved in a road collision",-3);else if(k==="injury")bPrNews("Worker injured at a haulage yard",-2)});S.inc=Math.max(S.inc||0,...(G.incl||[]).map(x=>x.id),0);
 const nc=(G.con||[]).length;if(nc>(S.con||0))bPrNews(`${G.co||"Local haulier"} wins a contract`,3);S.con=nc;const nv=G.veh.length;if(nv>(S.veh||nv))bPrNews(`${G.co||"Local haulier"} grows its fleet to ${nv} lorries`,2);S.veh=nv;
 const lost=Object.values(G.cust||{}).filter(c=>c.st==="lost").length;if(lost>(S.lost||0))bPrNews("A customer moves its work to a rival",-2);S.lost=lost;
 if(P.rep>50)P.rep-=.3;else if(P.rep<50)P.rep+=.3;
 const A=G.aws;A.mor.push(bAvgM());if(bWk(G.day-3)%26===0)bAwards()}
const BAW=[["safety","Safety and Compliance Award",A=>A.proh===0&&!A.piHit&&bBand()[0]==="green","No prohibitions, no public inquiry and a green OCRS"],
 ["service","Customer Service Award",A=>A.jobs>=60&&A.ot/A.jobs>=.95,"At least 60 deliveries, 95% or more on time"],
 ["employer","Employer of the Year",A=>(A.mor.reduce((a,b)=>a+b,0)/Math.max(1,A.mor.length))>=70&&A.left<=1&&(A.crs>=3||G.drv.some(d=>d.app)),"Average morale 70+, at most one leaver, and real investment in training"],
 ["rising","Rising Star Award",A=>G.day<400&&G.veh.length>A.v0,"Your first year, and growing"]];
function bAwards(){const A=G.aws;A.proh=(G.proh||[]).length-A.proh;A.piHit=G.pi&&G.pi.date!=null&&G.pi.date>=A.d0&&A.pi!==G.pi.date;const res=[];
 BAW.forEach(([k,n,f,why])=>{if(!f(A))return;const won=Math.random()<.5+G.pr.rep/250;res.push([n,won]);if(won){G.pr.aw.push({k,n,day:G.day});G.pr.rep=Math.min(100,G.pr.rep+8);bXP(150);if(G.brd)G.brd.conf=Math.min(100,G.brd.conf+6);G.pr.news.unshift({day:G.day,t:`${G.co||"You"} win the ${n}`,d:8})}});
 bMsg("Regional Transport Awards",res.length?res.map(([n,w])=>`${n}: ${w?"WINNER":"shortlisted"}`).join(". ")+".":"No shortlisting this time. Judges look for: "+BAW.map(x=>x[1]+" ("+x[3].toLowerCase()+")").join("; ")+".",null,"info");
 if(res.some(r=>r[1])&&typeof bMoment==="function")bMoment("goal",{t:"Award won: "+res.filter(r=>r[1]).map(r=>r[0]).join(", ")});
 G.aws={d0:G.day,jobs:0,ot:0,left:0,mor:[],v0:G.veh.length,crs:0,proh:(G.proh||[]).length,pi:G.pi?G.pi.date:null}}
// ---------- hooks ----------
const _bEndWd=bEndDay;bEndDay=function(){const r=_bEndWd.apply(this,arguments);try{bWdMig();(G.res&&G.res.jobs||[]).forEach(j=>{if(j.transit)return;G.aws.jobs++;if(j.ok&&!j.late)G.aws.ot++})}catch(e){}return r};
const _bMorWd=bMorning;bMorning=function(){const n0=G.drv?G.drv.filter(d=>!d.agency).length:0;_bMorWd();try{bWdMig();const n1=G.drv.filter(d=>!d.agency).length;if(n1<n0)G.aws.left+=n0-n1;if(!G.lm.length)bLmWeek();if(typeof bFMFlush==="function")bFMFlush()}catch(e){console.error(e)}};
const _bWkWd=bWeekClose;bWeekClose=function(){const r=_bWkWd.apply(this,arguments);try{bWdMig();bEcoWeek();bRivSim();bLmWeek();bPrWeek()}catch(e){console.error(e)}return r};
const _bCrsEndWd=bCrsEnd;bCrsEnd=function(){const n=G.drv.reduce((a,d)=>a+(d.tc2||[]).filter(c=>c.d1<=G.day&&!c.done).length,0);_bCrsEndWd();try{if(n&&G.aws)G.aws.crs+=n}catch(e){}};
// ---------- UI: market report, lorry market, press ----------
function bMktHTML(){bWdMig();const E=bEco(),B=BECO[E.ph],d=bEcoD(),r=bEcoR();
 return `<div class="gform mktr"><div class="gfh"><b>Market report</b><small>${bSeasName()} · ${B[0]} economy</small></div>
 <div class="dgrid"><div><small>Work</small><b class="${d>=1.05?"atg":d<=.9?"atb":""}">${d>=1?"+":""}${Math.round((d-1)*100)}%</b></div><div><small>Rates</small><b class="${r>=1.02?"atg":r<=.97?"atb":""}">${r>=1?"+":""}${Math.round((r-1)*100)}%</b></div><div><small>Wages</small><b class="${bEcoW()>1.02?"atw":""}">${bEcoW()>1.05?"High":bEcoW()>1.01?"Rising":"Normal"}</b></div></div>
 <p class="small muted">${B[4]}${E.short>G.day?` Driver shortage until ${bfds(E.short)}.`:""} Diesel index ${Math.round((G.fuel||1)*100)}.</p>
 <div class="rtab"><div class="rtr rth"><span>Firm</span><span>Lorries</span><span>Prices</span><span>Name</span><span>Money</span></div>
 ${G.riv.map(x=>`<div class="rtr${x.alive?"":" gone"}"><span><b>${esc(x.n)}</b><small>${x.alive?{cheap:"Undercuts on price",quality:"Sells on service",steady:"Steady operator",aggressive:"Growing fast, poaches drivers"}[x.style]:x.adm?"In administration":"Licence revoked"}</small></span><span>${x.alive?x.size:"–"}</span><span>${x.alive?(x.ag<.985?"Cheap":x.ag>1.02?"Dear":"Market"):"–"}</span><span>${x.alive?Math.round(x.rep):"–"}</span><span class="${x.cash>x.size*15000?"atg":x.cash<0?"atb":"atw"}">${x.alive?(x.cash>x.size*15000?"Strong":x.cash<0?"Weak":"Tight"):"–"}</span></div>`).join("")}</div>
 ${G.pr.news.length?`<details class="small"><summary>Trade news (${G.pr.news.length})</summary>${G.pr.news.slice(0,12).map(n=>`<p class="small">${bfds(n.day)}: ${esc(n.t)}${n.d?` <b class="${n.d>0?"atg":"atb"}">${n.d>0?"+":""}${n.d} reputation</b>`:""}</p>`).join("")}</details>`:""}</div>`}
const _bRivCardWd=bRivCard;bRivCard=function(){const h=_bRivCardWd();try{if(!G||G.stage!=="run")return h;return h+bMktHTML()}catch(e){return h}};
function bLmHTML(){bWdMig();const own=G.veh.filter(v=>v.how==="buy");
 return `<h3 class="gh">Used lorries</h3><div class="gform lmk"><div class="gfh"><b>For sale this week</b><small>Dealers give a 3-month warranty; auctions are cheaper but sold as seen</small></div>
 ${G.lm.map(L=>`<div class="lmr"><div class="lmv">${bLorry(L.t,{})}</div><div class="lmi"><b>${BV[L.t].n} · ${L.age} yr${L.age>1?"s":""} · ${Math.round(L.km/1000)}k km</b><small>${esc(L.who)} · Euro ${L.euro===5?"V":"VI"}${L.war?" · warranty":""}${L.src==="auction"?` · ends ${bfds(L.ends)}`:""}</small><small>${L.src==="auction"&&!L.insp?"Condition unknown":`Condition ${L.cond}%${L.insp&&L.hid?` · ${L.hid} hidden fault${L.hid>1?"s":""} found`:L.insp?" · no hidden faults":""}`}</small></div>
  <div class="lmb"><b>£${L.price.toLocaleString("en-GB")}</b>${L.src==="auction"&&!L.insp?`<button type="button" class="gmini" data-a="lmins" data-v="${L.id}">Inspect · £150</button>`:""}<button type="button" class="gmini" data-a="lmbuy" data-v="${L.id}">Buy</button></div></div>`).join("")}
 <p class="small muted">Euro V lorries pay clean air zone and London LEZ charges. Valuations fall about 10% a year, faster with high mileage or poor condition.</p></div>
 ${own.length?`<div class="gform lmk"><div class="gfh"><b>Sell a lorry you own</b><small>Dealer pays now; auction takes a week and could go either way</small></div>${own.map(v=>{const val=bLVal({t:v.t,age:v.age,km:v.km,cond:bVCond(v)}),onS=(G.sell||[]).some(s=>s.v===v.id);return `<div class="lmr"><div class="lmi"><b>${esc(v.reg)} · ${BV[v.t].n}</b><small>${v.age} yrs · ${Math.round(v.km/1000)}k km · condition ${bVCond(v)}% · worth about £${val.toLocaleString("en-GB")}</small></div><div class="lmb">${onS?`<small>In next auction</small>`:`<button type="button" class="gmini" data-a="lmsell" data-v="${v.id}|d">Dealer £${(Math.round(val*.82/100)*100).toLocaleString("en-GB")}</button><button type="button" class="gmini" data-a="lmsell" data-v="${v.id}|a">Auction</button>`}</div></div>`}).join("")}</div>`:""}`}
const _bGrowWd=bGrow;bGrow=function(){let h=_bGrowWd();if(!G||G.stage!=="run")return h;try{const i=h.indexOf('<h3 class="gh">Office and workshop staff');const x=bLmHTML();h=i>=0?h.slice(0,i)+x+h.slice(i):h+x}catch(e){console.error(e)}return h};

const _bActWd=bAct;bAct=function(a,v,el){try{
 if(a==="lmins"){const L=G.lm.find(x=>x.id===+v);if(L&&!L.insp){bPay(-150,`Pre-purchase inspection: ${BV[L.t].n} at auction`,"maint");L.insp=1;bSave();bRender()}return}
 if(a==="lmbuy"){const L=G.lm.find(x=>x.id===+v);if(!L)return;if(G.cash-L.price<-(G.od||0)){bToast("Not enough money (including your overdraft).");return}if(!confirm(`Buy this ${BV[L.t].n} for £${L.price.toLocaleString("en-GB")}?\n\n${typeof bRoomTxt==="function"?bRoomTxt(L.price):""}`))return;const e=bLmBuy(L);bToast(e||"Bought. It's in your fleet: book its safety inspection.");bSave();bRender();return}
 if(a==="lmsell"){const [id,how]=v.split("|"),veh=bVeh(+id);if(!veh)return;const val=bLVal({t:veh.t,age:veh.age,km:veh.km,cond:bVCond(veh)});
  if(how==="d"){const amt=Math.round(val*.82/100)*100;if(!confirm(`Sell ${veh.reg} to the dealer for £${amt.toLocaleString("en-GB")}?`))return;bLmRemove(veh);bPay(amt,`Sold to dealer: ${BV[veh.t].n} ${veh.reg}`,"capex");bToast(`Sold. Tell the traffic commissioner it's no longer specified on your licence.`)}
  else{(G.sell=G.sell||[]).push({v:veh.id,val});bToast(`${veh.reg} goes in next week's auction.`)}bSave();bRender();return}
}catch(e){console.error(e)}return _bActWd(a,v,el)};
try{Object.assign(window.__boss,{bLmWeek,bLmBuy,bRivSim,bEcoWeek,bAwards,bPrNews,bLVal})}catch(e){}
