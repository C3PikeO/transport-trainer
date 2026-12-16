// ===== Game v12 meta: firm name and livery, level unlocks, money charts, payday results, backup, share card, sound =====
// Loaded after boss_live. Wrappers only.

// ---------- 2. firm name and livery ----------
Object.assign(P,{lock:"M8 11V8a4 4 0 0 1 8 0v3M6.5 11h11a1 1 0 0 1 1 1v7.5a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1V12a1 1 0 0 1 1-1z"});
const BLIVS={blue:["Fleet blue","#1d5bd6","#164aad",1],red:["Post-box red","#c8102e","#9c0c24",2],green:["Racing green","#14703f","#0e5530",2],
 orange:["Sunset orange","#e0620d","#b34e0a",6],purple:["Royal purple","#5b3cc4","#462e99",6],black:["Midnight","#2a2f36","#15181c",6],gold:["Empire gold","#c99a17","#9e790f",10]};
function bLivApply(){const k=G&&G.liv&&BLIVS[G.liv]?G.liv:"blue",c=BLIVS[k];BLIV.cab=c[1];BLIV.cabD=c[2];BLIV.band=c[1]}
const bFirmShort=()=>String(G&&G.co||"Your firm").replace(/\s+(Ltd|Limited|plc|LLP)\.?$/i,"");
const bCleanName=s=>String(s||"").replace(/[<>"`]/g,"").replace(/\s+/g," ").trim().slice(0,32);
// the firm's name on the side of every curtain
const _bLorryMeta=bLorry;bLorry=function(t,o={}){bLivApply();let h=_bLorryMeta(t,o);if(o.plain||!G||!G.co||!["artic","r26","r18"].includes(t))return h;
 const B={artic:[4,164,4],r26:[4,120,6],r18:[4,104,8]}[t],w=B[1]-B[0]-20,nm=bFirmShort().toUpperCase(),fs=Math.min(11,Math.max(7,w/Math.max(6,nm.length)*1.55)),est=nm.length*fs*.62;
 return h.replace("</svg>",`<text x="${B[0]+10}" y="${B[2]+(36-B[2])/2+fs*.36+2}" font-size="${fs.toFixed(1)}" font-weight="800" letter-spacing=".4" fill="${BLIV.band}" font-family="Inter,system-ui,sans-serif"${est>w?` textLength="${w}" lengthAdjust="spacingAndGlyphs"`:""}>${esc(nm)}</text></svg>`)};
// the depot sign carries the firm's name
const _bDepotMeta=bDepot;bDepot=function(o){bLivApply();const h=_bDepotMeta(o);if(!G||!G.co)return h;const nm=bFirmShort().toUpperCase().slice(0,22),w=Math.max(70,Math.min(104,nm.length*5.2+14));
 return h.replace(/<rect x="26" y="36" width="70" height="11" rx="2.5" fill="#1f2328"\/><text x="61" y="44"[^>]*>OFFICE<\/text>/,`<rect x="${61-w/2}" y="36" width="${w}" height="11" rx="2.5" fill="${BLIV.cab}"/><text x="61" y="44" text-anchor="middle" font-size="${nm.length>16?5.8:6.6}" font-weight="800" letter-spacing=".5" fill="#fff">${esc(nm)}</text>`)};
function bFirmForm(){const lv=bLvAt(bF().xp),cur=G.liv||"blue";
 return `<div class="bfirm"><label class="bfl" for="bfirmn">Company name</label><input id="bfirmn" class="bfin" maxlength="32" autocomplete="off" value="${esc(G.co||"")}" placeholder="e.g. Kestrel Haulage Ltd">
 <p class="bfl">Livery colour</p><div class="bliv" role="radiogroup" aria-label="Livery colour">${Object.entries(BLIVS).map(([k,c])=>{const lock=lv<c[3];return `<button type="button" role="radio" aria-checked="${k===cur}" class="${k===cur?"on":""}${lock?" lk":""}" data-a="liv" data-v="${k}" aria-label="${c[0]}${lock?`, unlocks at level ${c[3]}`:""}" title="${c[0]}${lock?` · level ${c[3]}`:""}"><i style="background:${c[1]}">${lock?ic("lock"):""}</i></button>`}).join("")}</div>
 <p class="blivn" id="blivn">${esc(BLIVS[cur][0])}<span>${Object.values(BLIVS).some(c=>lv<c[3])?` · more colours unlock as you level up`:""}</span></p>
 <div class="bfprev" id="bfprev">${bLorry("artic",{u:1})}</div></div>`}
document.addEventListener("input",e=>{if(e.target&&e.target.id==="bfirmn"&&G){const v=bCleanName(e.target.value);G.co=v||"Kestrel Haulage Ltd";const p=document.getElementById("bfprev");if(p)p.innerHTML=bLorry("artic",{u:1});bSave()}});
document.addEventListener("change",e=>{if(e.target&&e.target.id==="bfirmn"&&G){e.target.value=G.co;bSave();bRender()}});
// setup step 1: name the firm and pick a colour
const _bSetupMeta=bSetup;bSetup=function(){const h=_bSetupMeta();if(G.step!==0)return h;return h.replace('<div class="gform"><div class="gfh"><b>Business bank account</b>',`<div class="gform"><div class="gfh"><b>Make it yours</b><small>Name your firm and choose its colours. You can change both later in Grow.</small></div>${bFirmForm()}</div><div class="gform"><div class="gfh"><b>Business bank account</b>`)};

// ---------- 3. level unlocks ----------
const BUNL=[[2,"liv2","New livery colours","Post-box red and racing green for your lorries."],[3,"fuel","Fuel card","2% off every fill-up of diesel."],
 [4,"parts","Parts trade account","10% off repairs, servicing and breakdown call-outs."],[5,"enq","Busier phone","One extra job enquiry every morning."],
 [6,"liv6","More livery colours","Sunset orange, royal purple and midnight."],[7,"od","Bank relationship","Your overdraft limit goes up by £10,000."],
 [8,"pref","Preferred supplier","Customers are 5% more likely to accept your quotes."],[9,"tele","Telematics","Smoother driving: 3% less diesel."],
 [10,"gold","Empire gold","A gold livery and a gold badge on your firm card."]];
const bHas=k=>{const u=BUNL.find(x=>x[1]===k);return !!(u&&G&&G.fun&&bLvAt(G.fun.xp||0)>=u[0])};
function bPerkSync(){if(!G||!G.fun)return;const F=G.fun;if(bHas("od")&&!F.odDone){F.odDone=1;G.od=(G.od||0)+10000}}
const _bPayMeta=bPay;bPay=function(amt,txt,cat){if(G&&amt<0){const t=String(txt||"");
 if(cat==="fuel"&&/^Fuel cards/.test(t))amt*=(bHas("fuel")?.98:1)*(bHas("tele")?.97:1);
 else if(cat==="maint"&&bHas("parts")&&/repair|service|recovery/i.test(t))amt*=.9}return _bPayMeta(amt,txt,cat)};
const _bBoardMeta=bBoard;bBoard=function(){_bBoardMeta();if(bHas("enq")&&G.veh.length)G.jobs.push(bMakeJob(G.day))};
const _bWinMeta=bWinP;bWinP=function(j,price,pf){const p=_bWinMeta(j,price,pf);return bHas("pref")?Math.min(.97,p*1.05):p};
const _bXPMeta=bXP;bXP=function(n){_bXPMeta(n);bPerkSync()};
const _bMorMeta=bMorning;bMorning=function(){_bMorMeta();bPerkSync()};
const bNextUnl=()=>{const l=bLvAt(bF().xp);return BUNL.find(u=>u[0]>l)};
function bUnlCard(){const F=bF(),l=bLvAt(F.xp),a=bLvBase(l),b=bLvBase(l+1),nx=bNextUnl(),pc=Math.round((F.xp-a)/(b-a)*100);
 return `<div class="gform bunl"><div class="gfh"><b>Level ${l}: ${esc(bLvName(l))}</b><small>${F.xp-a} of ${b-a} XP to level ${l+1}</small></div><div class="fbar xp"><i style="width:${pc}%"></i></div>
 ${nx?`<div class="bunx"><span>${ic("trophy")}</span><div><small>Next unlock · level ${nx[0]}</small><b>${esc(nx[2])}</b><small>${esc(nx[3])}</small></div></div>`:`<p class="small muted">Every unlock is yours.</p>`}
 <details class="bunall"><summary>All unlocks</summary><ul>${BUNL.map(u=>`<li class="${l>=u[0]?"ok":""}"><em>${l>=u[0]?ic("check"):u[0]}</em><div><b>${esc(u[2])}</b><small>${esc(u[3])}</small></div></li>`).join("")}</ul></details></div>`}
bLvUp=function(l){const o=document.createElement("div");o.className="flvup";const F=bF(),prev=F.lvSeen!=null&&F.lvSeen<l?F.lvSeen:l-1,got=BUNL.filter(u=>u[0]>prev&&u[0]<=l);F.lvSeen=l;
 o.innerHTML=`<div class="fconf">${Array.from({length:30},(_,i)=>`<i style="--x:${Math.random()*100}%;--d:${(Math.random()*.6).toFixed(2)}s;--r:${Math.round(Math.random()*360)}deg;--c:${["#0a62c9","#18794e","#d99a00","#8fb3f0"][i%4]}"></i>`).join("")}</div>
 <div class="flvc"><small>Level up</small><div class="flv big"><b>${l}</b><small>LV</small></div><h2>${esc(bLvName(l))}</h2>${got.length?got.map(u=>`<div class="flvu"><span>${ic("trophy")}</span><div><small>Unlocked</small><b>${esc(u[2])}</b><p>${esc(u[3])}</p></div></div>`).join(""):`<p>Your firm is growing. Keep it legal, keep it moving.</p>`}<button type="button" class="btn" data-ok="1">Keep going</button></div>`;
 o.addEventListener("click",e=>{if(e.target.closest("[data-ok]")||e.target===o)o.remove()});document.body.appendChild(o);try{bSfx("lvl")}catch(e){}bPerkSync()};

// ---------- 6. history for the charts ----------
// daily bank and money owed; weekly sales, costs and profit (sales are booked on invoice, costs as they're paid)
function bHist(){G.hist=G.hist||{d:[],w:[],cw:{s:0,c:0,cats:{}}};G.hist.cw=G.hist.cw||{s:0,c:0,cats:{}};return G.hist}
const _bAccMeta=bAcc;bAcc=function(cat,net){_bAccMeta(cat,net);if(!G||!G.pl||["inc","capex","vat","bank"].includes(cat))return;const W=bHist().cw,v=-net;W.c+=v;W.cats[cat]=(W.cats[cat]||0)+v};
const _bInvMeta=bInvoice;bInvoice=function(j,amt,R){const r=_bInvMeta.apply(this,arguments);try{bHist().cw.s+=Math.round(amt)}catch(e){}return r};
const _bEndMeta=bEndDay;bEndDay=function(){const r=_bEndMeta.apply(this,arguments);try{const H=bHist(),rec=G.rec.reduce((a,x)=>a+x.amt,0);H.d=H.d.filter(x=>x.d!==G.day);H.d.push({d:G.day,c:Math.round(G.cash),r:Math.round(rec)});if(H.d.length>130)H.d.shift()}catch(e){console.error(e)}return r};
const _bWkMeta=bWeekClose;bWeekClose=function(){const r=_bWkMeta.apply(this,arguments);try{const H=bHist(),W=H.cw,wk=G.wres?G.wres.wk:bWeek();const row={w:wk,s:Math.round(W.s),c:Math.round(W.c),p:Math.round(W.s-W.c),cats:Object.fromEntries(Object.entries(W.cats).map(([k,v])=>[k,Math.round(v)]))};
 H.w=H.w.filter(x=>x.w!==wk);H.w.push(row);if(H.w.length>52)H.w.shift();H.cw={s:0,c:0,cats:{}};
 // the firm valuation reads weekly profit from here: it was never filled in, so goodwill always came out as nothing
 const last=(G.wkh||[])[G.wkh.length-1];if(last){last.prof=row.p;last.sales=row.s}}catch(e){console.error(e)}return r};

// ---------- charts: SVG, light and dark tokens, crosshair or per-bar tooltip, table view ----------
const bK=v=>{const a=Math.abs(v),s=v<0?"−":"";return a>=1e6?`${s}£${(a/1e6).toFixed(1)}m`:a>=1e4?`${s}£${Math.round(a/1000)}k`:a>=1000?`${s}£${(a/1000).toFixed(1)}k`:`${s}£${Math.round(a)}`};
function bTicks(mn,mx,n=4){const span=mx-mn||1,raw=span/n,p=Math.pow(10,Math.floor(Math.log10(raw))),st=[1,2,2.5,5,10].map(x=>x*p).find(x=>x>=raw)||raw;const out=[],a=Math.floor(mn/st+1e-9)*st,b=Math.ceil(mx/st-1e-9)*st;for(let v=a;v<=b+st*.001;v+=st)out.push(Math.round(v));if(out.length<2)out.push(Math.round(a+st));return out}
let BCID=0;
function bLineChart(o){const id="bc"+(++BCID),W=340,Hh=168,L=46,R=12,T=12,B=24,D=o.data;if(D.length<2)return `<div class="bce">${esc(o.empty||"Your chart starts after your first day.")}</div>`;
 const vals=D.flatMap(d=>o.series.map(s=>d[s.k]));let lo=Math.min(...vals),hi=Math.max(...vals);if(lo>0&&lo<hi*.35)lo=0;if(hi<0&&hi>lo*.35)hi=0;if(hi-lo<4000){const m=(hi+lo)/2;lo=m-2000;hi=m+2000}const tk=bTicks(lo,hi),mn=tk[0],mx=tk[tk.length-1];
 const X=i=>L+i*(W-L-R)/(D.length-1),Y=v=>T+(1-(v-mn)/(mx-mn||1))*(Hh-T-B);
 const grid=tk.map(v=>`<line x1="${L}" x2="${W-R}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" class="cg${v===0?" z":""}"/><text x="${L-6}" y="${(Y(v)+3.5).toFixed(1)}" text-anchor="end" class="ct">${bK(v)}</text>`).join("");
 const xl=[0,Math.floor((D.length-1)/2),D.length-1].map(i=>`<text x="${X(i).toFixed(1)}" y="${Hh-6}" text-anchor="${i===0?"start":i===D.length-1?"end":"middle"}" class="ct">${esc(o.xl(D[i]))}</text>`).join("");
 const ref=o.ref&&o.ref.v>=mn&&o.ref.v<=mx?`<line x1="${L}" x2="${W-R}" y1="${Y(o.ref.v).toFixed(1)}" y2="${Y(o.ref.v).toFixed(1)}" class="cref"/><text x="${W-R}" y="${(Y(o.ref.v)-4).toFixed(1)}" text-anchor="end" class="ct">${esc(o.ref.n)} ${bK(o.ref.v)}</text>`:"";
 const lines=o.series.map((s,si)=>`<path d="M${D.map((d,i)=>X(i).toFixed(1)+" "+Y(d[s.k]).toFixed(1)).join("L")}" class="cl s${si+1}"/><circle cx="${X(D.length-1).toFixed(1)}" cy="${Y(D[D.length-1][s.k]).toFixed(1)}" r="4" class="cd s${si+1}"/>`).join("");
 const tip=D.map((d,i)=>({x:+X(i).toFixed(1),h:esc(o.xl(d,1)),v:o.series.map((s,si)=>[si+1,esc(s.n),bK(d[s.k])])}));
 return `<div class="bchart" id="${id}" data-tip='${JSON.stringify(tip).replace(/'/g,"&#39;")}'>${o.series.length>1?`<div class="clg">${o.series.map((s,si)=>`<span><i class="lk s${si+1}"></i>${esc(s.n)}</span>`).join("")}</div>`:""}
 <svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${esc(o.title)}">${grid}${ref}${lines}${xl}<line class="cx" y1="${T}" y2="${Hh-B}" x1="-10" x2="-10"/><rect class="chit" x="${L}" y="0" width="${W-L-R}" height="${Hh}"/></svg><div class="ctip" hidden></div>
 <details class="ctab"><summary>Show as a table</summary><table><tr><th>${esc(o.xh)}</th>${o.series.map(s=>`<th>${esc(s.n)}</th>`).join("")}</tr>${D.slice().reverse().map(d=>`<tr><td>${esc(o.xl(d,1))}</td>${o.series.map(s=>`<td>${gmoney(d[s.k])}</td>`).join("")}</tr>`).join("")}</table></details></div>`}
function bBarChart(o){const id="bc"+(++BCID),W=340,Hh=168,L=46,R=12,T=14,B=24,D=o.data;if(!D.length)return `<div class="bce">${esc(o.empty)}</div>`;
 const tk=bTicks(Math.min(0,...D.map(d=>d.v)),Math.max(0,...D.map(d=>d.v))),mn=tk[0],mx=tk[tk.length-1],Y=v=>T+(1-(v-mn)/(mx-mn||1))*(Hh-T-B),slot=(W-L-R)/D.length,bw=Math.min(24,slot-4);
 const grid=tk.map(v=>`<line x1="${L}" x2="${W-R}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" class="cg${v===0?" z":""}"/><text x="${L-6}" y="${(Y(v)+3.5).toFixed(1)}" text-anchor="end" class="ct">${bK(v)}</text>`).join("");
 const bars=D.map((d,i)=>{const x=L+i*slot+(slot-bw)/2,y0=Y(0),y1=Y(d.v),h=Math.max(1,Math.abs(y1-y0)),up=d.v>=0,r=Math.min(4,h);
  const path=up?`M${x} ${y0}V${y0-h+r}q0 -${r} ${r} -${r}H${x+bw-r}q${r} 0 ${r} ${r}V${y0}z`:`M${x} ${y0}V${y0+h-r}q0 ${r} ${r} ${r}H${x+bw-r}q${r} 0 ${r} -${r}V${y0}z`;
  return `<g class="cbar" tabindex="0" data-i="${i}"><rect x="${x-(slot-bw)/2}" y="${T}" width="${slot}" height="${Hh-T-B}" fill="transparent"/><path d="${path}" class="${up?"pos":"neg"}"/></g>`}).join("");
 const last=D[D.length-1],lx=L+(D.length-1)*slot+slot/2,ly=Y(last.v)+(last.v>=0?-5:13);
 const stp=Math.ceil(D.length/6),xl=D.map((d,i)=>(D.length-1-i)%stp===0?`<text x="${(L+i*slot+slot/2).toFixed(1)}" y="${Hh-6}" text-anchor="middle" class="ct">${esc(d.l)}</text>`:"").join("");
 const tip=D.map((d,i)=>({x:+(L+i*slot+slot/2).toFixed(1),h:esc(d.h||d.l),v:[[d.v>=0?"p":"n",esc(o.vn),bK(d.v)]]}));
 return `<div class="bchart bars" id="${id}" data-tip='${JSON.stringify(tip).replace(/'/g,"&#39;")}'><svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${esc(o.title)}">${grid}${bars}<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" class="ct cv">${bK(last.v)}</text>${xl}</svg><div class="ctip" hidden></div>
 <details class="ctab"><summary>Show as a table</summary><table><tr><th>${esc(o.xh)}</th><th>${esc(o.vn)}</th></tr>${D.slice().reverse().map(d=>`<tr><td>${esc(d.h||d.l)}</td><td>${gmoney(d.v)}</td></tr>`).join("")}</table></details></div>`}
function bHBars(o){const D=o.data.filter(d=>d.v>0).sort((a,b)=>b.v-a.v);if(!D.length)return `<div class="bce">${esc(o.empty)}</div>`;const top=D.slice(0,6),rest=D.slice(6).reduce((a,d)=>a+d.v,0);if(rest)top.push({n:"Everything else",v:rest});const mx=top[0].v,tot=top.reduce((a,d)=>a+d.v,0);
 return `<div class="bhb" role="img" aria-label="${esc(o.title)}">${top.map(d=>`<div class="bhr" tabindex="0" title="${esc(d.n)}: ${gmoney(d.v)} (${Math.round(d.v/tot*100)}%)"><span>${esc(d.n)}</span><div><i style="width:${Math.max(1.5,d.v/mx*100)}%"></i></div><b>${bK(d.v)}</b></div>`).join("")}</div>
 <details class="ctab"><summary>Show as a table</summary><table><tr><th>Cost</th><th>Amount</th><th>Share</th></tr>${top.map(d=>`<tr><td>${esc(d.n)}</td><td>${gmoney(d.v)}</td><td>${Math.round(d.v/tot*100)}%</td></tr>`).join("")}</table></details>`}
// one listener for every chart's crosshair or bar tooltip (pointer and keyboard)
function bChartTip(ch,x){let T=[];try{T=JSON.parse(ch.dataset.tip)}catch(e){return}if(!T.length)return;const svg=ch.querySelector("svg"),r=svg.getBoundingClientRect(),sx=r.width/340;
 let i=0,b=1e9;T.forEach((t,k)=>{const d=Math.abs(t.x-x);if(d<b){b=d;i=k}});const t=T[i],tip=ch.querySelector(".ctip"),cx=ch.querySelector(".cx");
 if(cx){cx.setAttribute("x1",t.x);cx.setAttribute("x2",t.x);cx.style.opacity=1}ch.querySelectorAll(".cbar").forEach(g=>g.classList.toggle("on",+g.dataset.i===i));
 tip.innerHTML=`<small>${t.h}</small>${t.v.map(v=>`<div><i class="lk s${v[0]}"></i><b>${v[2]}</b><span>${v[1]}</span></div>`).join("")}`;tip.hidden=false;
 const px=t.x*sx,w=tip.offsetWidth;tip.style.left=Math.max(0,Math.min(r.width-w,px-w/2))+"px"}
document.addEventListener("pointermove",e=>{const ch=e.target.closest&&e.target.closest(".bchart");if(!ch)return;const r=ch.querySelector("svg").getBoundingClientRect();bChartTip(ch,(e.clientX-r.left)/r.width*340)});
document.addEventListener("pointerdown",e=>{const ch=e.target.closest&&e.target.closest(".bchart");if(!ch)return;const r=ch.querySelector("svg").getBoundingClientRect();bChartTip(ch,(e.clientX-r.left)/r.width*340)});
document.addEventListener("pointerout",e=>{const ch=e.target.closest&&e.target.closest(".bchart");if(!ch||ch.contains(e.relatedTarget))return;const t=ch.querySelector(".ctip");if(t)t.hidden=true;const cx=ch.querySelector(".cx");if(cx)cx.style.opacity=0;ch.querySelectorAll(".cbar.on").forEach(g=>g.classList.remove("on"))});
document.addEventListener("focusin",e=>{const g=e.target.closest&&e.target.closest(".bchart .cbar");if(!g)return;const ch=g.closest(".bchart");let T=[];try{T=JSON.parse(ch.dataset.tip)}catch(x){}const t=T[+g.dataset.i];if(t)bChartTip(ch,t.x)});

// money: trends on the overview, costs in profit and loss
function bTrends(){const H=bHist(),D=H.d.slice(-60),W=H.w.slice(-12);
 return `<div class="gform btrend"><div class="gfh"><b>Bank over time</b><small>${D.length>1?`Last ${D.length} working days. `:""}Money owed is what customers will pay you.</small></div>
 ${bLineChart({title:"Bank balance and money owed by day",data:D.map(d=>({d:d.d,c:d.c,t:d.c+d.r})),xh:"Day",xl:(d,full)=>full?bfd(d.d):bfds(d.d).replace(/^\w+ /,""),series:[{k:"c",n:"Bank"},{k:"t",n:"Bank plus money owed"}],ref:{v:-G.od,n:"Overdraft limit"},empty:"Your chart starts after your first working day."})}</div>
 <div class="gform btrend"><div class="gfh"><b>Profit by week</b><small>Sales invoiced less every cost paid, week by week.</small></div>
 ${bBarChart({title:"Profit by week",data:W.map(w=>({v:w.p,l:"Wk "+w.w,h:`Week ${w.w}: sales ${gmoney(w.s)}, costs ${gmoney(w.c)}`})),xh:"Week",vn:"Profit",empty:"Your first week's profit shows here after Friday's close."})}</div>`}
const _bMoneyMeta=bMoney;bMoney=function(){const h=_bMoneyMeta(),i=h.indexOf('<h3 class="gh">');let out=i<0?h+bTrends():h.slice(0,i)+bTrends()+h.slice(i);
 const p=out.indexOf('<h3 class="gh">Profit and loss');if(p>=0){const e=out.indexOf("</h3>",p)+5,cur=(G.pl&&G.pl.cur)||{};
  out=out.slice(0,e)+`<div class="gform btrend"><div class="gfh"><b>Where the money goes</b><small>Costs so far this quarter</small></div>${bHBars({title:"Costs this quarter by type",data:BPLN.map(([k,n])=>({n,v:Math.round(cur[k]||0)})),empty:"No costs booked yet this quarter."})}</div>`+out.slice(e)}return out};

// ---------- 7. payday and quarter results ----------
function bGrade(p,s){const m=s>0?p/s:p>=0?0:-1;return m>=.15?["A","Strong week"]:m>=.08?["B","Good week"]:m>=0?["C","Break-even"]:m>=-.1?["D","Small loss"]:["E","Heavy loss"]}
const _bWeekMeta=bWeekScr;bWeekScr=function(){let h=_bWeekMeta();const W=G.wres;if(!W)return h;const H=bHist(),wk=H.w[H.w.length-1]||{p:0,s:0,c:0},g=bGrade(wk.p,wk.s);
 const paid=(W.wages||0)+(W.lease||0)+(W.rent||0)+(W.ins||0)+(W.ni||0)+(W.pen||0)+(W.vtax||0),D=H.d.slice(-6);
 const head=`<div class="gform bpay"><div class="bpgh"><div><small>Week ${W.wk} · payday</small><h2>${g[1]}</h2></div><div class="bgr g${g[0]}" aria-label="Grade ${g[0]}">${g[0]}</div></div>
  <div class="bpst"><div><small>Profit this week</small><b class="${wk.p<0?"neg":""}">${gmoney(wk.p)}</b></div><div><small>Sales</small><b>${gmoney(wk.s)}</b></div><div><small>Paid out today</small><b>${gmoney(paid)}</b></div></div>
  ${D.length>1?bLineChart({title:"Bank balance this week",data:D.map(d=>({d:d.d,c:d.c})),xh:"Day",xl:(d,full)=>full?bfd(d.d):bfds(d.d).split(" ")[0],series:[{k:"c",n:"Bank"}],ref:null}):""}
  ${H.w.length<=1?`<p class="small">${ic("info")} Your first week carries the start-up costs: licence fees, first rent and leases. Most new firms lose money in week 1.</p>`:""}<p class="small muted">Grade from this week's profit margin: A is 15% or more, B 8%, C break-even, D a small loss, E a heavy one.</p></div>`;
 h=h.replace('<div class="gdeb"><h2>Week '+W.wk+' closed</h2>','<div class="gdeb">'+head+'<h3 class="gh">Payroll</h3>');
 h=h.replace(/<ul class="glist">([\s\S]*?)<\/ul>\s*<div class="gsum">/,(m,li)=>`<details class="bpdrv"><summary>${W.list.length} driver${W.list.length===1?"":"s"} paid · ${gmoney(W.wages)}</summary><ul class="glist">${li}</ul></details><div class="gsum">`);
 return h};
// quarter profit as a proper chart
bQStory=(f=>function(Q){let h=f(Q);if(!Q)return h;const Hq=G.qh||[];if(Hq.length)h=h.replace(/<div class="qbars">[\s\S]*?<\/div><p class="small muted">Profit by quarter<\/p>/,bBarChart({title:"Profit by quarter",data:Hq.map(q=>({v:Math.round(q.profit),l:"Q"+q.q,h:`Quarter ${q.q}: sales ${gmoney(q.sales||0)}`})),xh:"Quarter",vn:"Profit",empty:""}));return h})(bQStory);

// ---------- 8. backup and install ----------
const bB64=u8=>{let s="";for(let i=0;i<u8.length;i+=8192)s+=String.fromCharCode.apply(null,u8.subarray(i,i+8192));return btoa(s)};
const bUnB64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function bGz(str,inv){const cs=inv?new DecompressionStream("gzip"):new CompressionStream("gzip"),blob=inv?new Blob([str]):new Blob([new TextEncoder().encode(str)]);const buf=await new Response(blob.stream().pipeThrough(cs)).arrayBuffer();return new Uint8Array(buf)}
async function bExportCode(){const raw=JSON.stringify({k:"tb2",at:Date.now(),g:localStorage.getItem(BKEY),s:localStorage.getItem("tt_fun_st")});
 try{if(window.CompressionStream)return "TB2Z:"+bB64(await bGz(raw))}catch(e){}return "TB2:"+btoa(unescape(encodeURIComponent(raw)))}
async function bImportCode(code){code=String(code||"").trim().replace(/\s+/g,"");let raw;
 if(code.startsWith("TB2Z:"))raw=new TextDecoder().decode(await bGz(bUnB64(code.slice(5)),1));else if(code.startsWith("TB2:"))raw=decodeURIComponent(escape(atob(code.slice(4))));else if(code.startsWith("{"))raw=JSON.stringify({k:"tb2",g:code});else throw new Error("not a save code");
 const o=JSON.parse(raw);if(o.k!=="tb2"||!o.g)throw new Error("not a save code");const g=JSON.parse(o.g);if(!g||typeof g.day!=="number"||!g.stage)throw new Error("not a Transport Boss save");return o}
function bBackupSheet(){const el=document.createElement("div");el.className="gsheet";
 el.innerHTML=`<div class="gsb bbak"><div class="gsh"><b>Back up your firm</b><small>Your firm is saved on this device only. Keep a copy so you can restore it after clearing your browser, or carry on on another phone.</small></div>
 <div class="grow2"><button type="button" class="btn" data-k="copy">${ic("doc")}Copy save code</button><button type="button" class="btn ghost" data-k="file">Download file</button></div>
 <p class="small muted" data-k="msg" aria-live="polite"></p>
 <div class="gfh"><b>Restore a firm</b><small>Paste a save code or choose a saved file. This replaces the firm on this device.</small></div>
 <textarea class="bfin bcode" rows="3" placeholder="Paste a save code (starts TB2)" aria-label="Save code"></textarea>
 <div class="grow2"><label class="btn ghost bfile">Choose file<input type="file" accept=".json,.txt,application/json,text/plain" hidden></label><button type="button" class="btn" data-k="restore">Restore</button></div>
 <button type="button" class="btn ghost wide" data-x="1">Close</button></div>`;
 const msg=t=>{el.querySelector("[data-k=msg]").textContent=t};
 const restore=async code=>{try{const o=await bImportCode(code),g=JSON.parse(o.g);bConfirm("Replace this firm?",`${g.co||"The saved firm"}, day ${g.day+1}, will replace the firm on this device. This can't be undone.`,"Replace",()=>{try{localStorage.setItem(BKEY,o.g);if(o.s)localStorage.setItem("tt_fun_st",o.s)}catch(e){}location.reload()})}catch(e){msg("That isn't a Transport Boss save code. Check you copied all of it.")}};
 el.addEventListener("click",async e=>{const b=e.target.closest("button");if(e.target===el||(b&&b.dataset.x)){el.remove();return}if(!b)return;
  if(b.dataset.k==="copy"){bSave();const c=await bExportCode();try{await navigator.clipboard.writeText(c);msg(`Copied (${Math.round(c.length/1000)}k characters). Paste it into a note or email to yourself.`)}catch(x){const t=el.querySelector(".bcode");t.value=c;t.select();msg("Copy the code from the box below.")}}
  if(b.dataset.k==="file"){bSave();const c=await bExportCode(),a=document.createElement("a");a.href=URL.createObjectURL(new Blob([c],{type:"text/plain"}));a.download=`${bFirmShort().replace(/[^\w -]/g,"")||"Transport Boss"} save day ${G.day+1}.txt`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);msg("Saved to your downloads.")}
  if(b.dataset.k==="restore")restore(el.querySelector(".bcode").value)});
 el.querySelector("input[type=file]").addEventListener("change",async e=>{const f=e.target.files&&e.target.files[0];if(f)restore(await f.text())});
 document.body.appendChild(el)}
let BINST=null;addEventListener("beforeinstallprompt",e=>{e.preventDefault();BINST=e});
const bStandalone=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
const bIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
function bInstall(){if(BINST){BINST.prompt();BINST.userChoice.finally(()=>{BINST=null;bRender()});return}
 const el=document.createElement("div");el.className="gsheet";el.innerHTML=`<div class="gsb"><div class="gsh"><b>Add Transport Boss to your home screen</b><small>It opens full screen like an app and works offline.</small></div>
 ${bIOS()?`<ol class="binst"><li>Tap the <b>Share</b> button in Safari's toolbar.</li><li>Scroll down and tap <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>.</li></ol>`:`<ol class="binst"><li>Open your browser's menu (⋮).</li><li>Tap <b>Install app</b> or <b>Add to Home screen</b>.</li></ol>`}<button type="button" class="btn wide" data-x="1">Got it</button></div>`;
 el.addEventListener("click",e=>{if(e.target===el||e.target.closest("[data-x]"))el.remove()});document.body.appendChild(el)}
const bInstOff=()=>{try{return localStorage.getItem("tt_inst")==="off"}catch(e){return true}};

// ---------- 9. shareable firm card ----------
function bSvgImg(svg,w,h){return new Promise((res,rej)=>{const s=svg.replace("<svg ",`<svg xmlns="http://www.w3.org/2000/svg" `).replace(/width="\d+" height="\d+"/,`width="${w}" height="${h}"`),i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s)})}
async function bCardCanvas(){const S=1080,H=1350,c=document.createElement("canvas");c.width=S;c.height=H;const x=c.getContext("2d"),F=bF(),l=bLvAt(F.xp),gold=bHas("gold");
 try{await document.fonts.ready}catch(e){}const ff=getComputedStyle(document.body).fontFamily||"system-ui";bLivApply();
 const rr=(X,Y,w,h,r,fill)=>{x.beginPath();x.roundRect(X,Y,w,h,r);x.fillStyle=fill;x.fill()};
 x.fillStyle="#eef2f7";x.fillRect(0,0,S,H);rr(48,48,S-96,H-96,48,"#ffffff");
 const mk=await bSvgImg(BMARK,96,96);x.drawImage(mk,96,96,72,72);x.fillStyle="#5b6068";x.font=`600 30px ${ff}`;x.fillText("Transport Boss",186,144);
 if(gold){rr(S-96-210,100,210,64,32,"#fbf1d3");x.fillStyle="#9e790f";x.font=`700 28px ${ff}`;x.textAlign="center";x.fillText("★ Gold firm",S-96-105,143);x.textAlign="left"}
 x.fillStyle="#111214";let fs=78;x.font=`800 ${fs}px ${ff}`;const nm=String(G.co||"My firm");while(x.measureText(nm).width>S-192&&fs>40){fs-=4;x.font=`800 ${fs}px ${ff}`}x.fillText(nm,96,300);
 x.fillStyle="#5b6068";x.font=`500 34px ${ff}`;x.fillText(`Level ${l} · ${bLvName(l)} · ${esc(G.oc?G.oc.n:"").replace(/&amp;/g,"&")}`,96,356);
 rr(96,400,S-192,330,32,"#f2f5f9");const lor=await bSvgImg(bLorry(G.veh[0]?G.veh.find(v=>v.t==="artic")?"artic":G.veh[0].t:"artic",{u:1}),856,256);x.drawImage(lor,(S-856)/2,450,856,256);
 const V=typeof bFirmVal==="function"?bFirmVal().tot:0,band=bBand()[1],st=[["Lorries",String(G.veh.length)],["Drivers",String(G.drv.length)],["Days trading",String(G.day+1)],["Loads delivered",String((G.tot&&G.tot.jobs)||0)],["Firm value",gmoney(V)],["DVSA risk band",band]];
 st.forEach((s,i)=>{const cx=96+(i%2)*((S-192)/2+12),cy=780+Math.floor(i/2)*150,w=(S-192)/2-12;rr(cx,cy,w,130,28,"#f6f7f9");x.fillStyle="#5b6068";x.font=`500 28px ${ff}`;x.fillText(s[0],cx+30,cy+50);x.fillStyle="#111214";x.font=`750 46px ${ff}`;x.fillText(s[1],cx+30,cy+104)});
 x.fillStyle="#5b6068";x.font=`500 28px ${ff}`;x.fillText("Run your own haulage firm to real UK rules",96,H-120);x.fillStyle="#0a62c9";x.font=`650 28px ${ff}`;x.fillText((location.host+location.pathname).replace(/index\.html$/,"").replace(/\/$/,""),96,H-80);
 return c}
async function bShareCard(){const el=document.createElement("div");el.className="gsheet";el.innerHTML=`<div class="gsb bshare"><div class="gsh"><b>Your firm card</b><small>Share it, or save the picture.</small></div><div class="bshi"><p class="small muted">Drawing your card…</p></div><div class="grow2"><button type="button" class="btn ghost" data-x="1">Close</button><button type="button" class="btn" data-k="go" disabled>${ic("arrow")}Share</button></div></div>`;
 document.body.appendChild(el);el.addEventListener("click",e=>{if(e.target===el||e.target.closest("[data-x]"))el.remove()});
 try{const c=await bCardCanvas(),blob=await new Promise(r=>c.toBlob(r,"image/png")),url=URL.createObjectURL(blob),file=new File([blob],`${bFirmShort().replace(/[^\w -]/g,"")||"My firm"}.png`,{type:"image/png"});
  el.querySelector(".bshi").innerHTML=`<img src="${url}" alt="Firm card for ${esc(G.co)}">`;const go=el.querySelector("[data-k=go]");go.disabled=false;
  const canFile=navigator.canShare&&navigator.canShare({files:[file]});if(!canFile)go.innerHTML=`${ic("doc")}Save picture`;
  go.addEventListener("click",async()=>{if(canFile){try{await navigator.share({files:[file],title:G.co,text:`${G.co} on Transport Boss`})}catch(e){}}else{const a=document.createElement("a");a.href=url;a.download=file.name;document.body.appendChild(a);a.click();a.remove()}})}
 catch(e){console.error(e);el.querySelector(".bshi").innerHTML=`<p class="small">Couldn't draw the card on this browser.</p>`}}

// ---------- Grow > Your firm: one hub for name, level, unlocks, sharing and backup ----------
function bFirmHub(){bLivApply();return `<div class="gform bhub"><div class="bhubh"><div><small>Your firm</small><b>${esc(G.co)}</b></div><button type="button" class="gmini" data-a="firmed">${ic("pen")}Edit</button></div>
 <div class="bhubl">${bLorry(G.veh.find(v=>v.t==="artic")?"artic":(G.veh[0]||{t:"artic"}).t,{u:1})}</div>
 <div class="bbtns"><button type="button" class="gmini" data-a="share">${ic("arrow")}Share firm card</button><button type="button" class="gmini" data-a="backup">${ic("doc")}Back up</button>${bStandalone()?"":`<button type="button" class="gmini" data-a="install">${ic("home")}Add to home screen</button>`}</div></div>${bUnlCard()}`}
const _bGrowMeta=bGrow;bGrow=function(){return bFirmHub()+_bGrowMeta()};
function bFirmSheet(){const el=document.createElement("div");el.className="gsheet";el.innerHTML=`<div class="gsb"><div class="gsh"><b>Name and livery</b><small>Changes show on your lorries, depot and firm card.</small></div>${bFirmForm()}<button type="button" class="btn wide" data-x="1">Done</button></div>`;
 el.addEventListener("click",e=>{const b=e.target.closest("[data-a=liv]");if(b){bAct("liv",b.dataset.v);el.querySelectorAll(".bliv button").forEach(x=>x.classList.toggle("on",x.dataset.v===G.liv));const p=el.querySelector("#bfprev");if(p)p.innerHTML=bLorry("artic",{u:1});return}if(e.target===el||e.target.closest("[data-x]")){el.remove();bRender()}});document.body.appendChild(el)}
// a quiet nudge to install, once the player is hooked (day 4 on, not installed, not dismissed)
const _bPlanMeta=bPlanScr;bPlanScr=function(){const h=_bPlanMeta();if(G.day<3||bStandalone()||bInstOff())return h;
 return `<div class="gform binstc"><span class="bmk">${BMARK}</span><div><b>Play it like an app</b><small>Add Transport Boss to your home screen: full screen and offline.</small></div><button type="button" class="gmini" data-a="install">Add</button><button type="button" class="gx" data-a="instoff" aria-label="Not now">${ic("x")}</button></div>`+h};
const _bActMeta=bActPlus;bActPlus=function(a,v){
 if(a==="liv"){const c=BLIVS[v];if(!c)return 1;if(bLvAt(bF().xp)<c[3]){bToast(`${c[0]} unlocks at level ${c[3]}.`);return 1}G.liv=v;bLivApply();bSave();const p=document.getElementById("bfprev");if(p)p.innerHTML=bLorry("artic",{u:1});document.querySelectorAll(".bliv button").forEach(x=>{x.classList.toggle("on",x.dataset.v===v);x.setAttribute("aria-checked",x.dataset.v===v)});const n=document.getElementById("blivn");if(n&&n.firstChild)n.firstChild.textContent=c[0];return 1}
 if(a==="firmed"){bFirmSheet();return 1}if(a==="share"){bShareCard();return 1}if(a==="backup"){bBackupSheet();return 1}if(a==="install"){bInstall();return 1}
 if(a==="instoff"){try{localStorage.setItem("tt_inst","off")}catch(e){}bRender();return 1}
 return _bActMeta(a,v)};

// ---------- 10. sound: engine, till, answers, level up; subtle and switchable ----------
let BENGD=-1;const _bSfxMeta=bSfx;bSfx=function(k){if(k==="engine"){if(BENGD===G.day)return;BENGD=G.day}if(!["engine","till","lvl","good","wrong","gate"].includes(k))return _bSfxMeta(k);
 try{if(localStorage.getItem("tt_snd")==="0")return;BAC=BAC||new (window.AudioContext||window.webkitAudioContext)();if(BAC.state==="suspended")BAC.resume();const t=BAC.currentTime,A=BAC;
  const tone=(f,s,d,type="sine",g0=.1,f2)=>{const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f,t+s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+s+d);g.gain.setValueAtTime(.0001,t+s);g.gain.exponentialRampToValueAtTime(g0,t+s+.015);g.gain.exponentialRampToValueAtTime(.0001,t+s+d);o.connect(g).connect(A.destination);o.start(t+s);o.stop(t+s+d+.03)};
  if(k==="engine"){const o=A.createOscillator(),lf=A.createOscillator(),lg=A.createGain(),fl=A.createBiquadFilter(),g=A.createGain();o.type="sawtooth";o.frequency.setValueAtTime(42,t);o.frequency.linearRampToValueAtTime(70,t+.5);o.frequency.linearRampToValueAtTime(58,t+1.4);
   lf.frequency.value=18;lg.gain.value=9;lf.connect(lg).connect(o.frequency);fl.type="lowpass";fl.frequency.value=320;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.09,t+.12);g.gain.setValueAtTime(.09,t+1.1);g.gain.exponentialRampToValueAtTime(.0001,t+1.6);
   o.connect(fl).connect(g).connect(A.destination);o.start(t);lf.start(t);o.stop(t+1.65);lf.stop(t+1.65)}
  if(k==="till"){tone(1568,0,.08,"triangle",.07);tone(2093,.07,.22,"triangle",.07);tone(3136,.07,.3,"sine",.03)}
  if(k==="lvl"){[523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.08,.28,"triangle",.08))}
  if(k==="good"){tone(784,0,.1,"sine",.08);tone(1175,.09,.18,"sine",.08)}
  if(k==="wrong"){tone(330,0,.14,"triangle",.07,300);tone(247,.13,.24,"triangle",.07,220)}
  if(k==="gate"){tone(1046,0,.06,"square",.025);tone(1046,.12,.06,"square",.025)}}catch(e){}};
// play outcome and till sounds once, when they first appear
let BSNDO=null,BSNDR=null;const _bRenMeta=bRender;bRender=function(){bLivApply();_bRenMeta();try{if(G&&G.lastOut&&G.lastOut!==BSNDO){BSNDO=G.lastOut;bSfx(G.lastOut[0]==="ok"?"good":G.lastOut[0]==="bad"?"wrong":"tap")}
 if(G&&G.phase==="report"&&G.tab==="today"&&G.res&&BSNDR!==G.day){BSNDR=G.day;bSfx("till")}}catch(e){}};
// the engine also starts when the day starts without the depot on screen
const _bActSnd=bActPlus;bActPlus=function(a,v){const r=_bActSnd(a,v);if(a==="startday"&&!r)setTimeout(()=>{if(G&&G.phase==="run")bSfx("engine")},0);return r};
try{Object.assign(window.__boss,{bHas,bExportCode,bImportCode,bCardCanvas,bHist,bLivApply})}catch(e){}

// ---------- office overview: what's coming up, so the first screen is useful ----------
const _bOfficeMeta=bOffice;bOffice=function(){const h=_bOfficeMeta();if(!G.drv.length)return h;let C=[];try{C=bCal().filter(x=>x.d-G.day<=14).slice(0,6)}catch(e){}
 const card=`<div class="gform bocu"><div class="gfh"><b>${ic("cal")}Coming up</b><small>${C.length?"Due in the next two weeks, or overdue":"Nothing due in the next two weeks"}</small></div>${C.map(x=>{const o=x.d<G.day,s=x.d-G.day<=7;return `<div class="crow ${o?"bad":s?"warn":""}"><div class="cd"><b>${o?"Overdue":bfds(x.d)}</b><small>${o?`was ${bfds(x.d)}`:x.d===G.day?"today":`in ${x.d-G.day} days`}</small></div><div class="ct"><b>${esc(x.t)}</b><small>${esc(x.w)}</small></div>${x.a&&G.phase==="plan"?`<button type="button" class="gmini" data-a="${x.a}" data-v="${x.v}">${o||s?"Do it":"Book"}</button>`:""}</div>`}).join("")}</div>`;
 const i=h.indexOf('<a class="gtrcard"');return i<0?card+h:h.slice(0,i)+card+h.slice(i)};
try{window.__boss.bDepotL=o=>bDepot(o)}catch(e){}
