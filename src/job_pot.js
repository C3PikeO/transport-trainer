// ===== The cash box (Mitchell, 29 Dec 2026: "a proper while you were away pile of cash to collect. The pot should be capped at say 1000, then I upgrade to get a bigger pot"). =====
// It fills all the time from the clock, open or closed, until it's full. Nothing in it is ever lost. FD.pot = {l level, b in it at t, t}. It replaces the old "a fifth of the usual for 2 hours".
const POC=[1e3,2500,6e3,15e3,4e4,1e5,25e4,65e4,16e5,4e6,1e7,25e6,6e7,15e7,4e8,1e9,25e8,6e9,15e9,4e10,1e11];
// POM[stage] = the biggest box in it (30 Dec 2026: "capped, then unlocks again with stage 2"; 31 Dec, looking at £40,000: "far too big for stage one"). Stage 1 = £2,500, about a quarter of an hour of what a normal firm makes there.
// It counts for a box bought before the limits as well: it holds what the stage allows and gets its size back as he moves up, nothing to pay twice. Money already in it stays
const POM=[0,1,3,7,9,12,13,15,16,18,19,20,20],potMx=n=>POM[n||(FD.sep?2*FD.stg:fmSN())],potEl=()=>Math.min(FD.pot.l,potMx()),potNx=()=>{const l=potEl(),n=POM.findIndex((x,i)=>i&&x>l);return l>=potMx()&&n>0?FD.sep?Math.ceil(n/2):n:0};/* the stage the next size opens in, 0 = now */
const potHd=()=>{const n=potNx(),l=potEl();return n&&FD.pot.l>l?POC[Math.min(FD.pot.l,POM[FD.sep?2*n:n])]:POC[l+1]},potRw=()=>`Holds ${fmGb(potHd())}, not ${fmGb(potCap())}${FD.pot.l>potEl()?". It's already paid for":""}`;
const potCap=()=>Math.round(POC[potEl()]*(rxPerk("volt")?1.15:1)),potUp=()=>FD.pot.l<Math.min(potMx(),POC.length-1)?Math.round(POC[FD.pot.l]*.8):0;
const potRate=()=>fmRate()*(FD.kit.desk?.4:.25)*kxF("box");
const potNew=()=>{FD.pot={l:0,b:0,t:FD.t||Date.now()}};
function potFill(){if(!FD.pot||typeof FD.pot.b!=="number")potNew();const n=Date.now(),P=FD.pot,d=Math.max(0,(n-P.t)/1000);P.t=n;if(d&&!fmFirst())P.b=Math.max(P.b,Math.min(potCap(),P.b+potRate()*d));return P.b}
// a full box stops the lorries' own money, in the yard as well as away, until it's emptied (30 Dec 2026: "to stop people making unlimited money for several days without playing"). Shifts, jobs, questions and surprises always pay
// the bank has a limit in every stage as well (30 Dec 2026: "I think I have too much money for stage one"): 30 to 90 minutes of what the firm makes, and always more than the dearest thing worth saving for. Over that, only what he does himself pays
const bkCap=()=>{const n=FD.sep?2*FD.stg:fmSN();if(n>11)return Infinity;const nv=fmNextV();return Math.max(1500,fmRate()*60*[30,30,30,45,45,60,60,90,90,90,90,90][n],FD.sep?0:2*onUp(n),nv?1.6*FBC[nv]:0,...FD.own.filter(v=>fmLv(v)<FMAX()).map(v=>1.6*fmCost(v)))},bkFull=()=>opHas("pot")&&FD.b>=bkCap();
const potStop=()=>{if(!opHas("pot"))return false;return potFill()>=potCap()||bkFull()},potWhy=()=>bkFull()?["Bank full","fbank"]:["Box full","fpot"];
const bkHTML=()=>`<div class="tjsheet" data-k="fbank" data-tj="over"><div class="tjsh2 ycent" data-tj="stay"><button type="button" class="tjx" data-tj="over" aria-label="Close">${ic("x")}</button><h2>The bank is full</h2><p class="jbw bkf">${fmGb(FD.b)} is plenty for Stage ${fmSN()}. The lorries earn nothing more until you spend some or move up. Shifts, jobs, questions and loads still pay.</p>${tjBtn("fgrow:st","See what's next","pri wide")}${tjBtn("fsheet","Upgrade something","wide")}</div></div>`;
const potF=()=>FD.pot?Math.min(1,FD.pot.b/potCap()):0,potLv=f=>f>=1?3:f>.4?2:f>.03?1:0;
const hgImg=n=>`job/h/${n}.webp?v=${TJVV}`;
const potDur=s=>s<90?"about a minute":s<5400?`about ${Math.round(s/60)} minutes`:`about ${Math.round(s/3600)} hours`;
// the button in the yard: the box, with a ring that fills up
const potBtn=()=>{potFill();const f=potF(),k=potLv(f);return `<button type="button" class="ylb pot ${k===3?"full":""}" data-tj="fpot"${opA("pot")} aria-label="Cash box: ${fmGb(FD.pot.b)} of ${fmGb(potCap())}"><i class="ylr" style="--f:${Math.round(f*50)/50}"></i><img src="${hgImg("pot"+k)}" alt=""><span>${k===3?"Full":fmGb(FD.pot.b)}</span></button>`};
const potHTML=()=>{const x=FX.pot||{},n=x.got===undefined?FD.pot.b:x.got,f=x.got===undefined?potF():0,k=x.got===undefined?potLv(potF()):0,c=potUp(),full=x.got===undefined&&k===3;return `<div class="tjsheet" data-k="fpot" data-tj="${x.got===undefined&&x.aw?"stay":"over"}"><div class="tjsh2 ycent potb" data-tj="stay"><button type="button" class="tjx" data-tj="over" aria-label="Close">${ic("x")}</button><h2>${x.aw&&x.got===undefined?"While you were away":"Cash box"}</h2>
<div class="poti ${x.got===undefined?"":"out"}" data-k="i${k}"><img src="${hgImg("pot"+k)}" alt=""></div><b class="yaw" id="potn">${fmGb(n)}</b>
<div class="potg"><i class="ybar"><u style="width:${Math.round(f*100)}%"></u></i><small>${x.got!==undefined?`Paid in. The box holds ${fmGb(potCap())}`:full?`${x.aw&&x.fs?`Full after ${potDur(x.fs)}`:"Full"}. The lorries earn nothing more until you empty it. Shifts and jobs still pay.`:`${fmGb(potCap()-FD.pot.b)} to go until it's full`}</small></div>
${x.got===undefined?tjBtn("fpotc",`Collect ${fmGb(n)}`,`pri wide ${n>=1?"":"off"}`):""}
${c?`<div class="yrow potu"><i class="ygi">${YICO.up}</i><div><b>Bigger box</b><span>${potRw()}</span></div><button type="button" class="ybuy ${c<=FD.b?"ok":""}" data-tj="fpotu">${fmGb(c)}</button></div>`:potNx()?`<div class="yrow potu lock"><i class="ygi">${GLK}</i><div><b>Bigger box</b><span>${potRw()}</span></div><em>Stage ${potNx()}</em></div>`:""}
${x.got!==undefined?tjBtn("over","Back to the yard","wide"):""}</div></div>`};
{const _o=tjOverHTML;tjOverHTML=function(){return TJ.ui.over==="fpot"&&FD.pot?potHTML():TJ.ui.over==="fbank"?bkHTML():_o()}}
// coming back to the game: the box opens by itself if you've been gone a while and there's something worth having in it
function fmOpen(){if(!fmOn())return;FX.nv=Date.now()+14000;FX.nt=Date.now()+95000;if(FD.was||!FD.nm&&FD.qn){FD.t=Date.now();if(!TJ.ui.over)TJ.ui.over="fname";return}const d=Math.max(0,(Date.now()-FD.t)/1000),b0=FD.pot?FD.pot.b:0;potFill();
if(d>240&&!fmFirst()&&FD.pot.b>=20&&!TJ.ui.over){FX.pot={aw:1,fs:b0<potCap()*.98?Math.max(60,(potCap()-b0)/Math.max(.01,potRate())):0};TJ.ui.over="fpot"}FD.t=Date.now()}
function fmShut(){if(fmOn()){potFill();fmSave()}FX.last=0}
document.addEventListener("visibilitychange",()=>{if(!document.documentElement.classList.contains("tjon"))return;if(document.hidden)fmShut();else if(TJ.ui.scr==="title"&&!TJ.ui.over&&!TJ.ui.q&&!FX.hg&&!FX.sch){fmOpen();if(TJ.ui.over)tjPaint()}});
{const _c=fmClick;fmClick=function(a,v,b){const u=TJ.ui,A={
fbank(){u.over="fbank";tjSfx("paper");tjPaint()},
fpot(){potFill();FX.pot={};u.over="fpot";tjSfx("paper");tjPaint();tjQ("#tjover .tjb")&&0},
fpotc(){potFill();const n=Math.floor(FD.pot.b);if(n<1)return;FD.pot.b=0;FD.b+=n;FD.tot+=n;FD.n.pt=(FD.n.pt||0)+1;const e=tjQ("#tjover .poti"),r=e?e.getBoundingClientRect():{left:innerWidth/2,top:innerHeight/2,width:0,height:0};yCoins(r.left+r.width/2,r.top+r.height/2,14);setTimeout(()=>yCoins(r.left+r.width*.35,r.top+r.height/2,8),160);tjSfx("win");setTimeout(()=>tjSfx("coin"),260);FX.pot=Object.assign(FX.pot||{},{got:n});fmSave();tjPaint()},
fpotu(){const c=potUp();if(!c)return;if(FD.b<c){tjSfx("nope");return}FD.b-=c;potFill();FD.pot.l++;tjSfx("win");fmConf();fmSave();tjToast("A bigger cash box",`It holds ${fmGb(potCap())} now.`,"");tjPaint()}};
if(A[a]&&!(TJ.s&&TJ.s.tut)){tjAc();A[a]();return true}return _c(a,v,b)}}
