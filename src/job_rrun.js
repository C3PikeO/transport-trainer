// ===== Rare lorries you take out yourself (Mitchell, 31 Dec 2026, about the one in his yard: "So it just cuts about without my input? That's not fun"). =====
// HRX[k] = the run for that lorry: g the hands-on game, t what it's called, d one line, p the parts it earns (one for every run done with 2 stars or more), pk what it does for the firm while it's parked outside.
// FD.rx[k] = {n runs, p parts, at the shift it's ready from}. HRX[k]: x = what the run is called on the card at the end, w = [3 stars, 2 stars] headings, pk = [how much, what of it, the same if it isn't parked outside, a kxF key and how much, if it's one of those].
// The games are in job_rg*.js (one each) and need 3D: without it a rare lorry goes out on loads of its own, as before. A new run: rgDef(), its 3D set, its parts in rare.js, and its perk
const HRX={heavy:{g:"heavy",t:"The big move",d:"Take a transformer, a boiler or a factory press across the county.",p:[["Beacons","bulb"],["Chrome","sparkle"],["Gold stripes","star"],["Your colours","truck"],["Night lights","moon"]],x:"Big move",w:["What a move","Delivered"],pk:["10%","more for loads on the map","more for map loads"],kx:["part",1.1],nd:1}};
const rxS=k=>{FD.rx=FD.rx||{};return FD.rx[k]||(FD.rx[k]={n:0,p:0,at:0})},rxN=k=>FD.rx&&FD.rx[k]&&FD.rx[k].p||0,hvParts=()=>rxN("heavy");
const rxCan=k=>!!HRX[k]&&(HRX[k].nd||!!Y3);
const rxLeft=k=>Math.max(0,rxS(k).at-FD.n.sh),rxRdy=k=>rxCan(k)&&(FD.rr||[]).includes(k)&&!rxLeft(k),rxPc=k=>3+rxN(k),rxShf=n=>`${n} more ${n===1?"shift":"shifts"}`;
rrMul=()=>1+(FD.rr||[]).reduce((a,k)=>a+rxPc(k),0)/100;
const rxImg=k=>{const p=HRX[k]?rxN(k):0;return `r_${k}${p?`_${p}${p>3&&k==="heavy"?FD.co:""}`:""}`};
// what the one parked outside does for the firm. The golden artic does what all of them do
const rxPerk=k=>{const r=FD.rr||[];return r.includes(k)&&(FD.rs===k||FD.rs==="gold"&&r.includes("gold"))};
kxF=(f=>k=>{let m=f(k);for(const r in HRX){const x=HRX[r].kx;if(x&&x[0]===k&&rxPerk(r))m*=x[1]}return m})(kxF);
const rxHTML=k=>{const X=HRX[k],p=rxN(k),r=rxRdy(k),lf=rxLeft(k),nx=X.p[p];return `<div class="tjsheet" data-k="frx${k}" data-tj="over"><div class="tjsh2 ycent rxs" data-tj="stay"><button type="button" class="tjx" data-tj="fhands:r" aria-label="Back to the rare lorries">${ic("x")}</button><img class="rrw" src="${hgImg(rxImg(k))}" alt=""><h2>${esc(rrName(k))}</h2><div class="rxf"><p><b>+${rxPc(k)}%</b><span>on everything</span></p><p class="${rxPerk(k)?"":"off"}"><b>${esc(X.pk[0])}</b><span>${esc(rxPerk(k)?X.pk[1]:X.pk[2]+", if you park it outside")}</span></p></div>
<ol class="rxp" aria-label="Parts">${X.p.map((q,i)=>`<li class="${i<p?"on":i===p?"nx":""}">${ic(i<p?"check":q[1])}<span>${q[0]}</span></li>`).join("")}</ol><p class="rxd"><b>${X.t}.</b> ${X.d} ${nx?`Do it with 2 stars and it gets its <b>${nx[0].toLowerCase()}</b>, and another 1%.`:"It's got everything. The run still pays 4 times what a yard job does."}</p>${!rxCan(k)?`<p class="rxw">${ic("truck")}This one needs 3D graphics, and this device hasn't got them</p>`:r?tjBtn("frgo:"+k,"Take it out","pri wide"):`<p class="rxw">${ic("clock")}Ready again after ${rxShf(lf)}</p>`}${FD.rs===k?"":tjBtn("frpk:"+k,"Park it in the yard",r?"wide":"pri wide")}</div></div>`};
{const _o=tjOverHTML;tjOverHTML=function(){const o=TJ.ui.over;return typeof o==="string"&&o.slice(0,4)==="frx:"&&HRX[o.slice(4)]?rxHTML(o.slice(4)):_o()}}
{const _c=fmClick;fmClick=function(a,v,b){const u=TJ.ui,go=(f)=>{tjAc();f();return true};if(TJ.s&&TJ.s.tut)return _c(a,v,b);
if((a==="frr"&&HRX[v]&&(FD.rr||[]).includes(v)))return go(()=>{u.over="frx:"+v;tjSfx("paper");tjPaint()});
if(a==="frr2"&&HRX[FD.rs])return go(()=>{u.over="frx:"+FD.rs;tjSfx("lorry");tjPaint()});
if(a==="frpk"&&(FD.rr||[]).includes(v))return go(()=>{FD.rs=v;u.over="";tjSfx("lorry");tjToast(rrName(v),"Parked by the office","");fmSave();tjPaint()});
if(a==="frgo"&&rxRdy(v))return go(()=>{tjSfx("up");hgOpen(HRX[v].g,0,{run:v})});return _c(a,v,b)}}
// home from a run: the part goes on, and it rests for 2 shifts. Gives the line for the card and says if there's a new part to show
function rxEnd(g,n){const k=g.run,s=rxS(k),X=HRX[k];s.n++;FD.n.rx=(FD.n.rx||0)+1;if(n<2){s.at=FD.n.sh+1;return{t:"Get 2 stars and it earns a new part. It's ready again after your next shift."}}s.at=FD.n.sh+2;if(s.p<X.p.length){const q=X.p[s.p++];return{t:`New on ${rrName(k).replace(/^The/,"the")}: ${q[0].toLowerCase()}. It adds ${rxPc(k)}% to everything now.`,nw:1}}return{t:"It's got every part there is. Ready again after 2 more shifts."}}
