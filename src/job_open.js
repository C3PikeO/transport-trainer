// ===== One new thing at a time (Mitchell, 29 Dec 2026: yes to "bring things in one at a time" and "tie the jobs into shifts"). =====
// A new firm starts with shifts and upgrades. The rest opens in this order, one at a time: the next one waits until the last one has been tapped or another shift is done.
// FD.opn = {key: 1 open and still marked New, 2 tapped, all: 1 = a firm from before this, which keeps everything}. FD.opl = {k, sh} the last one opened.
// opHas(k) hides a button until it's open; opA(k) goes inside its tag and draws the New mark (CSS [data-new]). [key, when, can't wait (a goal needs it), title, words]
const OPK=[/* straight after the first shift (30 Dec 2026: he looked for the games twice and tapped a picture of them) */["hands",()=>FD.n.sh>0,()=>FD.n.sh>0,"New under Jobs: the yard","Jobs to get your hands on, and new ones after every shift."],
["desk",()=>FD.jb.length>0&&(FD.n.up>0||FD.n.sh>1),()=>FD.g>1,"Your first jobs","The paperwork is under Jobs. It pays, and every shift brings 3 more."],
["train",()=>FD.n.jb>0||FD.n.sh>1,0,"Training is open","Lessons, videos and quizzes on every topic."],
["go",()=>FD.g>2,()=>FD.g>2,"New under Jobs: Set going","The workshop and long runs carry on while you play."],
["ask",()=>FD.n.sh>1,()=>FD.stg>1,"",""],
["pot",()=>FD.n.sh>1,0,"You've got a cash box","It fills up while you're away."],
["grow",()=>FD.n.sh>2||FD.g>4,()=>FD.stg>1||FD.g>3,"Stage and Map are open","What to aim for next, and loads to send out."],
["day",()=>FD.n.sh>3,0,"Your first shift each day pays 3 times","It's made from what you find hardest."],
["firm",()=>FD.n.sh>4,()=>FD.stg>1,"Contracts are open","Pick the work your lorries do, under Firm."],
["pk",()=>FD.n.sh>3,0,"",""],
["courses",()=>!!FD.sep&&FD.n.sh>4,()=>!!(cpOn()||azOn()),"3 more courses are open","Health and Safety, ADR and DGSA, in the same firm."]];
/* a firm from before this: past the start it keeps everything, otherwise whatever has been used stays */
function opOld(){const n=FD.n,o={},sh=Math.max(n.sh||0,FD.qn||0);if(!sh)return o;if(FD.stg>1||sh>5)return{all:1};const U={desk:n.up||n.jb,train:1,go:n.ws||n.crs||FD.run.length,ask:n.q,pot:sh>1,hands:n.hd,grow:FD.g>4||FD.dep.length,day:(FD.dy||{}).d,pk:n.gd||(FD.rr||[]).length,courses:AZ().st||CPL.some(c=>cpA(c).st)||(FD.cxs||[]).length};for(const k in U)if(U[k])o[k]=2;return o}
const opHas=k=>{const o=FD.opn||(FD.opn=opOld());return !!(o.all||o[k])};
const opA=k=>{const o=FD.opn||{};return !o.all&&o[k]===1?` data-new="${k}"`:""};
function opStep(){if(opHas("all"))return;const o=FD.opn,l=FD.opl,wait=l&&o[l.k]===1&&FD.n.sh<=l.sh;const x=OPK.find(x=>!o[x[0]]&&(x[2]&&x[2]()||!wait&&x[1]()));if(!x)return;for(const k in o)if(x[3]&&o[k]===1)o[k]=2;/* only the newest one is marked */o[x[0]]=x[3]?1:2;if(x[3])FD.opl={k:x[0],sh:FD.n.sh};fmSave();if(x[3])tjToast(x[3],x[4],"")}
{const _p=tjPaint;tjPaint=function(){const u=TJ.ui;if(u.scr==="title"&&!u.q&&!u.dp&&!u.over&&!FX.hg&&!FX.sch&&!fmFirst()&&document.documentElement.classList.contains("tjon"))opStep();_p()}}
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest('#tj .ywj [data-tj]')&&FD.opn&&FD.opn.hands===1)FD.opn.hands=2;const b=e.target.closest&&e.target.closest("#tj [data-new]");if(b&&FD.opn&&FD.opn[b.dataset.new]===1){FD.opn[b.dataset.new]=2;fmSave()}},true);

// ===== Hands-on at the gate: a fault you spot can be put right by you, and now and then somebody needs a hand between two drivers. Always optional: Next leaves it to Mick. =====
// c.fxd = stars once it's fixed. FX.hg.at = {c the round, or j the job between rounds; small: one quick job, not a whole level; p share of the pay}
const FXL={cut:["Change the wheel yourself","ws",.55],nut:["Sort the wheel nuts yourself","ws",.5],lamp:["Change the bulb yourself","ws",.35],tear:["Patch the curtain yourself","ws",.3],strap:["Strap it down yourself","load",.55],insp:["Do the inspection yourself","ws",1],wt:["Load it again yourself","load",1]};
const FXD={cut:"New wheel on",nut:"Wheel nuts sorted",lamp:"New bulb in",tear:"Curtain patched",strap:"Strapped down"};
// which job puts this fault right. Only ones that suit the lorry on the card
const fxOf=c=>{const k=fxOf0(c);return k&&bdL(FXL[k][1])?k:""}/* its building has to be there first */,fxOf0=c=>{const f=c.f&&c.f[c.b];if(!f)return "";const kd=y3Kind(c.v),rg=kd==="box"||kd==="flat";if(f.k==="walk")return /^Tyre cut/.test(f.t)?"cut":/wheel nuts/.test(f.t)?"nut":/light not/.test(f.t)?"lamp":/^Curtain/.test(f.t)?"tear":"";if(f.k==="strap")return rg||kd==="curt"?"strap":"";if(f.k==="insp")return "insp";return f.k==="wt"&&rg?"wt":""};
const fxPay=k=>hgPay(3,hgS(FXL[k][1]).lv)*FXL[k][2];
const fxCan=c=>{const q=qkQ();return !!q&&(q.kind==="gate"&&q.g>1||q.kind==="daily")&&!c.ty&&c.b>=0&&c.a===c.b&&!c.fxd&&(q.fxn||0)<2&&fxOf(c)};
const fxBtn=c=>{const k=fxCan(c);return k?`<button type="button" class="qkfx" data-tj="fkfix"><i style="background-image:url(job/h/m_${FXL[k][1]}.webp?v=${TJVV})"></i><span><b>${FXL[k][0]}</b><small>Up to ${fmGb(fxPay(k))}${FXL[k][2]<1?", and it's quick":""}</small></span>${ic("right")}</button>`:""};
const fxMsg=c=>`<div class="qkv ok"><b>${FXD[c.fxk]||"Put right"}, and on the way</b><span>You did it yourself. ${hgSt(c.fxd)}</span></div>`;
function fxGo(c){const k=fxCan(c),q=qkQ();if(!k)return;q.fxn=(q.fxn||0)+1;c.fxk=k;const L=FXL[k],small=L[2]<1;tjSfx("up");hgOpen(L[1],0,{at:{c,k,small,p:L[2]},v:c.v,lor:k==="insp"?c.v:undefined})}
// one between two drivers, every other shift from the fourth, unless you've already had your sleeves up
const FXJ=[["lot",()=>["One of yours is blocked in","Somebody has parked across it. Shuffle the others about and get it out."]],["back",()=>["One's back early","There's a space between two others. Reverse it in."]],["tac",()=>["A driver's stuck on the tachograph","Tell him which button to press."]],["safe",()=>["Something in the yard isn't safe","Find it and put it right before the next one."]],["sign",()=>["Dangerous goods are going out","Put the right plates on them."]],["couple",()=>["This one's got no trailer yet","Couple it up, in the right order."]],["mix",()=>["Two mixed loads to sort","Keep the wrong ones apart."]],["spill",()=>["A driver's rung in with a leak","Talk him through it, one step at a time."]],["lift",()=>["There's a lorry to unload","Put every pallet in its bay."]],["brake",()=>["One's in for its brake test","Read the rollers and find the bad brake."]]],fxJs=()=>FXJ.filter(x=>bdL(x[0])).filter(x=>GBD[x[0]].co?!FD.sep&&oneIn().includes(GBD[x[0]].co):1);
const fxTurn=q=>q.kind==="gate"&&q.g>3&&q.g%2===0&&!q.jd&&!q.fxn&&opHas("hands")&&fxJs().length&&q.i+1===Math.ceil(q.L.length/2);
function fxJob(q){const L=fxJs(),x=L[(FD.hjn=(FD.hjn||0)+1)%L.length];q.jd=1;q.st="job";q.job={k:x[0],t:x[1](q.L[q.i+1])};tjSfx("pop")}
const fxJobHTML=q=>{const j=q.job,d=j.fxd;return `<div class="tjti ytt qk"><div class="ydock"><div class="ydk"><div class="qkc jbx" data-k="job${q.n}${d||""}"><i class="qkjp" style="background-image:url(job/h/m_${j.k}.webp?v=${TJVV})"></i><h2>${esc(d?"Sorted":j.t[0])}</h2>${d?`<div class="qkm"><b>+${fmGb(j.m)}</b><span>${hgSt(d)}</span></div>${tjBtn("fknext","Next driver","pri wide")}`:`<p class="qkr">${esc(j.t[1])}</p>${tjBtn("fkjob","Do it yourself","pri wide")}${tjBtn("fknext","Leave it to Mick","wide")}`}</div></div></div></div>`};
{const _s=hgShut;hgShut=function(){const g=FX.hg,at=g&&g.at,r=_s();if(at&&at.c&&at.c.fxd&&!at.c.fxl){const i=qkYI(at.c.v);at.c.fxl=1;tjSfx("lorry");if(Y3&&Y3.v[i])Y3.leave(i);tjPaint();fmShowQ()}else if(at&&at.c&&!at.c.fxd&&qkQ())qkQ().fxn=Math.max(0,(qkQ().fxn||1)-1);if(at&&at.c)tjPaint();return r}}
{const _c=fmClick;fmClick=function(a,v,b){const q=qkQ();if(a==="fkfix"||a==="fkjob"){tjAc();if(!q||FX.hg)return true;if(a==="fkfix"&&q.st==="go")fxGo(qkC());else if(a==="fkjob"&&q.st==="job"&&!q.job.fxd){tjSfx("up");hgOpen(q.job.k,0,{at:{j:q.job,p:1}})}return true}return _c(a,v,b)}}
