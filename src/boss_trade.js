// ---------- Transport Boss: trading — costing, quoting, backloads, subcontracting, credit control ----------
// Late Payment of Commercial Debts (Interest) Act 1998: statutory interest at 8% above Bank of England base rate (simple),
// plus a fixed sum of £40 (debt under £1,000), £70 (£1,000 to £9,999.99) or £100 (£10,000 or more).
// Rates, costs and fuel prices are game figures.
const BLR=.12; // statutory interest used by the game: 8% plus an assumed base rate, per year
const BSUBN=["Hendry Haulage","M & J Transport","Cross Country Freight","Ridgeway Logistics","Bluebell Express","T. Morgan & Son","Vale Road Services","Pennant Freight"];
const BBL=[["Midland Pallet Network","Empty pallets and cages, 26 pallets",[3000,5000]],["Greenway Garden","Bagged compost, 22 pallets",[12000,15000]],["Flatline Furniture","Flat-pack furniture, 20 pallets",[6000,9000]],["Kerr Recycling","Baled cardboard",[9000,12000]]];
const BNEAR=["CHP","CAL","SWI","BRI","AVO","BAT","GLO"];
const bRound5=x=>Math.max(5,Math.round(x/5)*5);
function bCust(n){G.cust=G.cust||{};if(!G.cust[n]){const r=Math.random();G.cust[n]={n,r:r<.6?"good":r<.88?"slow":"risky",chk:0,rel:1}}return G.cust[n]}
const bVT=kg=>kg<=BV.r18.pay?"r18":kg<=BV.r26.pay?"r26":"artic";
function bJobHrs(j){return (j.hrs||bHrs(j.km))+j.loadT+j.unT+.5}
function bMarket(j){const t=bVT(j.kg),V=BV[t],fuel=V.fuel*(G.fuel||1);
 if(j.bl){const lk=bKm(j.from,j.to);return bRound5((lk*(fuel+.12)+(bHrs(lk)+j.loadT+j.unT)*16)*1.4+60)}
 let m=j.km*(fuel+.12)+bJobHrs(j)*16*1.16+{r18:150,r26:170,artic:205}[t]+(j.two?(V.sleep?55:115)+90:0);
 if(j.adr)m*=1.2;if(j.sp==="intl")m=m*1.3+220;if(j.sp==="rush")m*=1.3;if(j.sp==="wide")m*=1.25;if(j.sp==="lq")m*=1.05;
 return bRound5(m*1.37*(.9+Math.random()*.22))}
function bCostOf(j){if(G.myc){const t=bVT(j.kg),L=[["Standing cost (your figure)",G.myc.day,"per lorry per day, from your accounts: wages, leases, insurance, rent","f"],["Running cost (your figure)",j.km*G.myc.km,`${Math.round(j.km)} km at ${(G.myc.km*100).toFixed(0)}p, from your fuel and repair bills`,"v"]];if(j.sp==="intl")L.push(["Eurotunnel crossing",220,"Return, game figure","v"]);const tot=L.reduce((a,x)=>a+x[1],0);return{t,L,tot,run:L.filter(x=>x[3]==="v").reduce((a,x)=>a+x[1],0),extra:j.bl?bKm(j.from,j.to)*G.myc.km+G.myc.day*.25:null,mine:1}}
 const t=bVT(j.kg),V=BV[t],hrs=bJobHrs(j),rate=G.drv.length?G.drv.reduce((a,d)=>a+d.rate,0)/G.drv.length:15,n=Math.max(1,G.veh.length);
 const mine=G.veh.find(v=>v.t===t),fixedV=(mine&&mine.how==="buy"?V.buy[0]/1250:V.lease[0]/5)+V.ins/5,over=((G.oc?G.oc.rent:400)+150)/5/n;
 const L=[["Fuel",j.km*V.fuel*(G.fuel||1),`${Math.round(j.km)} km at ${(V.fuel*(G.fuel||1)*100).toFixed(0)}p a km`,"v"],["Tyres, maintenance and inspections",j.km*.12,"12p a km","v"],
  ["Driver",hrs*rate*1.16,`${gdur(hrs)} at £${rate.toFixed(2)}, plus about 16% employer's NI and pension`,"v"],["Lorry (lease or depreciation, insurance)",fixedV,`${V.n}, one day`,"f"],["Overheads",over,"Yard, licence and office, per lorry per day","f"]];
 if(j.sp==="intl")L.push(["Eurotunnel crossing",220,"Return, game figure","v"]);if(j.two)L.push(["Night out",(V.sleep?55:115)+hrs*0,V.sleep?"Allowance and secure parking (sleeper cab)":"Hotel: a day cab has no bunk","v"],["Second day",fixedV+over,"Lorry and overheads for the extra day","f"]);
 const tot=L.reduce((a,x)=>a+x[1],0),run=L.filter(x=>x[3]==="v").reduce((a,x)=>a+x[1],0);
 let extra=null;if(j.bl){const lk=bKm(j.from,j.to);extra=lk*(V.fuel*(G.fuel||1)+.12)+(bHrs(lk)+j.loadT+j.unT)*rate}
 return{t,L,tot,run,extra}}
function bWinP(j,price,pf){const c=bCust(j.c),D=bDf();let p=1/(1+Math.exp((price/j.mkt-1.02-D.off)*D.k));p*=Math.min(1.15,c.rel);if(pf)p*=c.r==="risky"?.35:.55;return Math.max(.02,Math.min(.97,p))}
function bQuote(j,price,pf){const won=Math.random()<bWinP(j,price,pf);j.q=price;
 if(won){j.state="open";j.pay=price;j.pf=pf?1:0;return 1}
 j.state="lost";j.lostBy=Math.max(5,bRound5(price-j.mkt*(.9+Math.random()*.08)));return 0}
function bRC(j){const c=bCostOf(j);return bRound5((j.bl&&c.extra?Math.max(c.extra*1.6,c.tot*.7):c.tot)*(1+(G.rc==null?15:G.rc)/100))}
function bQuoteAll(){let n=0,w=0;G.jobs.filter(j=>j.state==="enq").forEach(j=>{n++;const p=bRC(j);
  if(j.offer&&j.offer>=p){j.state="open";j.pay=j.offer;w++}else w+=bQuote(j,p,bCust(j.c).chk&&bCust(j.c).r==="risky")});return[w,n]}
// backloads: a load from near a far drop back towards the yard, so the lorry isn't running empty
function bBackload(j){const base=G.oc?G.oc.k:"CHP";if(bKm(base,j.to)<110||j.sp==="intl")return null;
 const B=gpick(BBL),to=BNEAR.slice().sort((a,b)=>bKm(base,a)-bKm(base,b))[gri(0,3)];
 const kg=gri(B[2][0],B[2][1]),bj={id:G.nid++,date:j.date,c:B[0],load:B[1],kg,sp:"",from:j.to,to,bl:j.id,ready:Math.min(17,j.due-.5),due:Math.min(21,j.due+.5+bRtH(j.to,to)+1.5),loadT:.5,unT:.5,a:null,notified:0,state:"enq"};
 bj.km=bKm(base,bj.from)+bKm(bj.from,to)+bKm(to,base);bj.mkt=bMarket(bj);if(Math.random()<.5)bj.offer=bRound5(bj.mkt*(.85+Math.random()*.15));
 bj.note=`Backload from ${BPL[j.to][0]}, where the ${j.load.split(",")[0].toLowerCase()} job drops. Give both to the same driver and lorry and the return trip isn't empty.`;return bj}
// subcontracting
function bSubOffers(j){if(j.subs)return j.subs;const bad=Math.random()<.45?gri(0,2):-1;
 j.subs=shuffle(BSUBN).slice(0,3).map((n,i)=>({n,cost:bRound5(j.mkt*(.8+Math.random()*.14)),lic:i===bad&&Math.random()<.55?"none":"valid",git:!(i===bad)||Math.random()<.4,chk:{}}));
 if(bad>=0&&j.subs[bad].lic==="valid"&&j.subs[bad].git)j.subs[bad].git=false;return j.subs}
function bSubDone(j,R){const s=j.sub,bad=s.lic!=="valid"||!s.git;
 if(bad&&Math.random()<.45){const claim=Math.min(6000,Math.round(j.kg*.25/50)*50+800);bPay(-claim,`Claim: ${j.c}'s goods damaged by ${s.n}${s.git?"":" (no goods in transit cover)"}`,"fine");
  bCust(j.c).rel=Math.max(.4,bCust(j.c).rel-.3);G.miss.carr=(G.miss.carr||0)+1;j.state="failed";R.jobs.push({t:j.load,c:j.c,ok:0,d:"Subcontracted: "+s.n,why:["carr"],sub:1,claim});
  bMsg(j.c,`Your subcontractor ${s.n} damaged our load${s.lic!=="valid"?". We've since found out they don't even hold an operator's licence":""}. We're claiming ${gmoney(claim)} from you: our contract was with you.`,{why:["carr"]},"info");return}
 bInvoice(j,j.pay,R);bPay(-s.cost,`Subcontractor ${s.n}: ${j.load.split(",")[0]}`,"sub");j.state="done";G.stats.jobs++;R.jobs.push({t:j.load,c:j.c,ok:1,amt:j.pay,d:"Subcontracted: "+s.n,margin:j.pay-s.cost,sub:1})}
// invoicing and credit control
function bInvoice(j,amt,R){const c=bCust(j.c);amt=Math.round(amt);
 G.pl.cur.sales=(G.pl.cur.sales||0)+amt;
 if(j.pf){bPay(Math.round(amt*1.2),`Paid upfront with VAT: ${j.c}, ${j.load.split(",")[0]}`,"inc");G.vat.out+=amt*.2;G.vat.sales+=amt;return}
 const late=c.r==="good"?(Math.random()<.15?gri(2,8):0):c.r==="slow"?gri(10,35):gri(15,45),bust=c.r==="risky"?Math.random()<.14*bDf().bust:c.r==="slow"?Math.random()<.015*bDf().bust:0;
 G.rec.push({id:G.nid++,amt,vat:Math.round(amt*.2),due:G.day+30,pay:G.day+30+late,txt:`${j.c}: ${j.load.split(",")[0]}`,c:j.c,bust:bust?1:0,inv:G.day})}
function bCollect(){G.rec.forEach(r=>{if(r.done)return;
  if(r.bust&&G.day>=r.due+3){r.done=1;G.bad=(G.bad||0)+r.amt;G.pl.cur.bad=(G.pl.cur.bad||0)+r.amt;bCust(r.c).r="risky";bCust(r.c).chk=1;bCust(r.c).gone=1;
   bMsg("Insolvency practitioner",`${r.c} has gone into administration. You're an unsecured creditor for ${gmoney(r.amt)}. Expect to get little or nothing back.`,{why:["comm"]},"info");bPay(0,`Bad debt written off: ${r.c}, ${gmoney(r.amt)}`,"inc");return}
  if(!r.bust&&G.day>=r.pay){r.done=1;const extra=r.lc?r.lc+Math.round(r.amt*BLR*Math.max(0,G.day-r.due)/365):0;G.vat.out+=r.vat||0;G.vat.sales+=r.amt;bPay(r.amt+(r.vat||0)+extra,`Payment received with VAT: ${r.txt}${extra?` (+${gmoney(extra)} late payment compensation and interest)`:""}`,"inc")}});
 G.rec=G.rec.filter(r=>!r.done)}
const bLateFix=a=>a<1000?40:a<10000?70:100;
function bActTrade(a,v){
 if(a==="qall"){bQAllSheet();return 1}
 if(a==="qacc"){const j=G.jobs.find(x=>x.id===+v);j.state="open";j.pay=j.offer;bSave();bRender();if(typeof bToast==="function")bToast(j.date===G.day?"Won. It's waiting in Plan, ready to give to a driver.":`Won. It's booked for ${bfds(j.date)}.`);return 1}
 if(a==="qdec"){const j=G.jobs.find(x=>x.id===+v);j.state="lost";j.lostBy=0;bSave();bRender();return 1}
 if(a==="qopen"){bQuoteSheet(+v);return 1}
 if(a==="sub"){bSubSheet(+v);return 1}
 if(a==="unsub"){const j=G.jobs.find(x=>x.id===+v);j.sub=null;j.state="open";bSave();bRender();return 1}
 if(a==="cchk2"){const c=bCust(v);if(!c.chk){c.chk=1;bPay(-15,`Credit check: ${c.n}`,"other")}bSave();bRender();return 1}
 if(a==="chase"){const r=G.rec.find(x=>x.id===+v);r.ch=1;if(!r.bust&&Math.random()<.7)r.pay=Math.min(r.pay,G.day+gri(1,5));bToast(r.bust?"No answer. Their phones go to voicemail.":"They've promised to pay this week.");bSave();bRender();return 1}
 if(a==="claim"){const r=G.rec.find(x=>x.id===+v);r.lc=bLateFix(r.amt);G.tot.lpa++;bCust(r.c).rel=Math.max(.5,bCust(r.c).rel-.1);if(!r.bust)r.pay=Math.min(r.pay,G.day+gri(3,10));bToast(`Claimed ${gmoney(r.lc)} plus interest. They won't love you for it.`);bSave();bRender();return 1}
 if(a==="rc"){G.rc=Math.max(0,Math.min(40,(G.rc==null?15:G.rc)+ +v));bSave();bRender();return 1}
 return 0}
// price sheet
function bQuoteSheet(id){const j=G.jobs.find(x=>x.id===id),C=bCostOf(j),c=bCust(j.c);let price=j.q||Math.max(bRC(j),j.offer||0),pf=c.chk&&c.r==="risky";
 const el=document.createElement("div");el.className="gsheet";
 const draw=()=>{const m=price-C.tot,mp=Math.round(m/price*100);el.innerHTML=`<div class="gsb qsb"><div class="gsh"><b>${esc(j.load)}</b><small>${esc(j.c)} · ${esc(BPL[j.from][0])} → ${esc(BPL[j.to][0])} · ${gkg(j.kg)} · ${bfds(j.date)}</small></div>
  <h3 class="gh">Your cost <small>${esc(BV[C.t].n)}</small></h3><table class="qcost">${C.L.map(x=>`<tr><td>${esc(x[0])}<small>${esc(x[2])}</small></td><td>${gmoney(x[1])}</td></tr>`).join("")}
  <tr class="qt"><td>Full cost</td><td>${gmoney(C.tot)}</td></tr><tr class="qr"><td>Running cost only<small>Fuel, tyres, driver: what the job itself adds</small></td><td>${gmoney(C.run)}</td></tr>${C.extra!=null?`<tr class="qr"><td>Extra cost as a backload<small>If the lorry is already there and coming home empty</small></td><td>${gmoney(C.extra)}</td></tr>`:""}</table>
  <h3 class="gh">Customer</h3><div class="qcus"><span>${esc(c.n)}</span>${c.chk?`<span class="crd ${c.r}">${{good:"Pays on time",slow:"Slow payer",risky:"High risk"}[c.r]}</span>`:`<button type="button" class="gmini" data-cc="1">Credit check · £15</button>`}</div>
  ${c.chk&&c.r!=="good"?`<label class="gchk"><input type="checkbox" data-pf="1" ${pf?"checked":""}><span><b>Ask for payment before delivery</b><small>Safer, but many customers will go elsewhere.</small></span></label>`:""}
  ${j.offer?`<p class="small">They've offered <b>${gmoney(j.offer)}</b>.</p>`:""}
  <h3 class="gh">Your price</h3><div class="qprice"><button type="button" class="gmini" data-p="-50">−50</button><button type="button" class="gmini" data-p="-10">−10</button><b>${gmoney(price)}</b><button type="button" class="gmini" data-p="10">+10</button><button type="button" class="gmini" data-p="50">+50</button></div>
  <p class="qm ${m<0?"neg":m<C.tot*.08?"warnc":"pos"}">${m<0?`Loss of ${gmoney(-m)} on full cost`:`Margin ${gmoney(m)} · ${mp}%`}${m<0&&price>C.run?". Still covers the running cost.":""}</p>
  ${(()=>{if(!j.gr)j.gr=bRound5(j.mkt*(.95+Math.random()*.1));const lo=bRound5(j.gr*.92),hi=bRound5(j.gr*1.08),wp=bWinP(j,price,pf),pc=Math.round(wp*100),lv=wp>=.75?["Very likely","qok"]:wp>=.55?["Likely","qok"]:wp>=.4?["About even","qmid"]:wp>=.2?["Unlikely","qbad"]:["Very unlikely","qbad"],ev=Math.round(wp*m);
   return `<div class="qwin"><div class="qwr"><span>Going rate for this run</span><b>${gmoney(lo)} to ${gmoney(hi)}</b></div><div class="qwr"><span>Chance of winning at ${gmoney(price)}</span><b class="${lv[1]}">${lv[0]} · about ${pc}%</b></div><div class="qwbar" aria-hidden="true"><i class="${lv[1]}" style="width:${pc}%"></i></div><div class="qwr"><span>Expected profit (chance × margin)</span><b class="${ev<0?"neg":""}">${gmoney(ev)}</b></div></div>
   <p class="small muted">The going rate comes from freight exchanges and your past quotes. Customers compare prices: near the rate you'll often win; well above it you'll usually lose. Aim for the price with the best expected profit, not the biggest margin.</p>`})()}
  ${bWhy(["cost","cust"],"Costing and quoting")}
  <div class="grow2"><button type="button" class="btn ghost" data-x="1">Cancel</button><button type="button" class="btn" data-ok="1">Send quote</button></div></div>`};
 draw();el.addEventListener("click",e=>{const b=e.target.closest("button,input");if(e.target===el||(b&&b.dataset.x)){el.remove();return}if(!b)return;
  if(b.dataset.p){price=Math.max(5,price+ +b.dataset.p);draw()}if(b.dataset.cc){c.chk=1;bPay(-15,`Credit check: ${c.n}`,"other");pf=c.r==="risky";bSave();draw()}if(b.dataset.pf){pf=b.checked;draw()}
  if(b.dataset.ok){el.remove();if(j.offer&&price<=j.offer&&!pf){j.state="open";j.pay=price;bToast("Accepted.")}else{const w=bQuote(j,price,pf);bToast(w?`${j.c} accepted ${gmoney(price)}.`:`Lost. ${j.c} went with ${j.lostTo||"someone"}, about ${gmoney(j.lostBy)} cheaper.`)}bSave();bRender()}});document.body.appendChild(el);setTimeout(()=>el.classList.add("on"),320)}
// review every enquiry at the rate card, adjust any price, then send them together
function bQAllSheet(){const E=G.jobs.filter(j=>j.state==="enq").sort((a,b)=>a.date-b.date||a.ready-b.ready);if(!E.length)return;const P={},C={};
 E.forEach(j=>{C[j.id]=bCostOf(j);const r=bRC(j);P[j.id]=j.offer&&j.offer>=r?j.offer:r});
 const pfOf=j=>{const c=bCust(j.c);return !!(c.chk&&c.r==="risky")};
 const el=document.createElement("div");el.className="gsheet";
 const draw=()=>{const sb=el.querySelector(".gsb"),y=sb?sb.scrollTop:0;let sum=0;
  el.innerHTML=`<div class="gsb qsb"><div class="gsh"><b>Price ${E.length} enquir${E.length>1?"ies":"y"}</b><small>Each starts at your rate card: full cost plus ${G.rc==null?15:G.rc}%. Change any price, then send them all. Once a customer accepts, the price is agreed.</small></div>
  <div class="qal">${E.map(j=>{const c=C[j.id],p=P[j.id],m=p-c.tot,mp=Math.round(m/p*100);sum+=p;return `<div class="qai"><div class="qah"><b>${esc(j.load)}</b><small>${esc(j.c)} · ${esc(BPL[j.from][0].split(",")[0])} → ${esc(BPL[j.to][0].split(",")[0])} · ${Math.round(j.km)} km${j.date!==G.day?` · ${bfds(j.date)}`:""}</small>${j.offer?`<small class="qoff">They've offered ${gmoney(j.offer)}${p<=j.offer?": accepted at that price":""}</small>`:""}${pfOf(j)?`<small class="neg">High-risk payer: payment asked for upfront</small>`:""}</div>
   <div class="qprice"><button type="button" class="gmini" data-j="${j.id}" data-p="-50">−50</button><button type="button" class="gmini" data-j="${j.id}" data-p="-10">−10</button><b>${gmoney(p)}</b><button type="button" class="gmini" data-j="${j.id}" data-p="10">+10</button><button type="button" class="gmini" data-j="${j.id}" data-p="50">+50</button></div>
   <p class="qm ${m<0?"neg":m<c.tot*.08?"warnc":"pos"}">Cost ${gmoney(c.tot)} · ${m<0?`loss ${gmoney(-m)}`:`margin ${gmoney(m)} (${mp}%)`}</p>
   <button type="button" class="gmini qdet" data-q1="${j.id}">${ic("pound")}Full costing</button></div>`}).join("")}</div>
  <p class="small muted">Total quoted ${gmoney(sum)}. Too high and you lose the work; too low and you're busy for nothing.</p>
  <div class="grow2"><button type="button" class="btn ghost" data-x="1">Cancel</button><button type="button" class="btn" data-ok="1">Send ${E.length} quote${E.length>1?"s":""}</button></div></div>`;
  const nb=el.querySelector(".gsb");if(nb)nb.scrollTop=y};
 draw();el.addEventListener("click",e=>{const b=e.target.closest("button");if(e.target===el||(b&&b.dataset.x)){el.remove();return}if(!b)return;
  if(b.dataset.p){const id=+b.dataset.j;P[id]=Math.max(5,P[id]+ +b.dataset.p);draw();return}
  if(b.dataset.q1){el.remove();bQuoteSheet(+b.dataset.q1);return}
  if(b.dataset.ok){el.remove();let w=0;E.forEach(j=>{const p=P[j.id],pf=pfOf(j);if(j.offer&&p<=j.offer&&!pf){j.state="open";j.pay=p;w++}else w+=bQuote(j,p,pf)});
   bToast(`Quoted ${E.length}: won ${w}, lost ${E.length-w}.`);bSave();bRender()}});
 document.body.appendChild(el);setTimeout(()=>el.classList.add("on"),320)}
function bSubSheet(id){const j=G.jobs.find(x=>x.id===id),S=bSubOffers(j);bSave();
 const el=document.createElement("div");el.className="gsheet";
 const draw=()=>{el.innerHTML=`<div class="gsb"><div class="gsh"><b>Subcontract: ${esc(j.load)}</b><small>${esc(BPL[j.from][0])} → ${esc(BPL[j.to][0])} · you charge ${gmoney(j.pay)}</small></div>
  <p class="small muted">Another haulier moves it for you. Your contract is still with ${esc(j.c)}, so if it goes wrong, the claim is yours. Check them first.</p>
  ${S.map((s,i)=>`<div class="gform"><div class="gfh"><b>${esc(s.n)}</b><small>Price ${gmoney(s.cost)} · your margin ${gmoney(j.pay-s.cost)}</small></div>
   <div class="bchks"><button type="button" class="${s.chk.vol?"on":""}" data-c="${i}|vol">${s.chk.vol?ic("check"):""}Check licence on VOL</button><button type="button" class="${s.chk.git?"on":""}" data-c="${i}|git">${s.chk.git?ic("check"):""}Goods in transit certificate</button></div>
   ${s.chk.vol?`<p class="small ${s.lic==="valid"?"pos":"neg"}">VOL: ${s.lic==="valid"?"standard national licence, valid":"no operator's licence found"}.</p>`:""}${s.chk.git?`<p class="small ${s.git?"pos":"neg"}">Goods in transit: ${s.git?"certificate valid":"cover lapsed last month"}.</p>`:""}
   <button type="button" class="btn line sm" data-u="${i}">Use ${esc(s.n.split(" ")[0])}</button></div>`).join("")}
  ${bWhy(["carr"],"Contracts of carriage")}<div class="grow2"><button type="button" class="btn ghost" data-x="1">Cancel</button></div></div>`};
 draw();el.addEventListener("click",e=>{const b=e.target.closest("button");if(e.target===el||(b&&b.dataset.x)){el.remove();return}if(!b)return;
  if(b.dataset.c){const[i,k]=b.dataset.c.split("|");S[+i].chk[k]=1;bSave();draw()}
  if(b.dataset.u){j.sub=S[+b.dataset.u];j.a=null;j.state="booked";el.remove();bToast(`Subcontracted to ${j.sub.n}.`);bSave();bRender()}});document.body.appendChild(el);setTimeout(()=>el.classList.add("on"),320)}
