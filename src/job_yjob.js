// ===== Yard jobs (Mitchell, 29 Dec 2026: "Is there any reason to the games?... can they be incorporated into the flow of the game"). =====
// The hands-on jobs come out of your own yard: a lorry that's due its inspection, a load to go out, one that's come home. Each has a lorry or a driver of yours, a reason, and something it does for the firm.
// FD.yj = [{k job, v lorry, d driver, to}] what's waiting, up to 3. One more after each shift, and now and then while the yard is open. Nothing runs out. FD.yjk = {k: when it last came up}. FX.hg.yj = the one being done
const YJ={ws:{t:j=>`Lorry ${j.v} is due its inspection`,w:"Find what's wrong and put it right.",r:"Then it earns 25% more, for up to 8 shifts"},
load:{t:j=>`Lorry ${j.v} has a load for ${j.to}`,w:"Get the pallets on and strap them down.",r:"Then it earns 25% more for 3 shifts"},
back:{t:j=>j.v?`Lorry ${j.v} is home, and it's tight`:"An agency lorry needs parking",w:"Reverse it in without touching anything.",r:"Pays 50% more if it goes well"},
lot:{t:j=>`Lorry ${j.v} is blocked in`,w:"Shuffle the others until it can get out.",r:"Pays 50% more if it goes well"},
tac:{t:j=>`${tjFirst(j.d)} is unsure of the tachograph`,w:"Say which button to press, and when.",r:"A better DVSA score"}};
const yjRig=v=>["box","flat"].includes(y3Kind(v)),yjL=()=>FD.yj||[];
function yjAdd(){const L=FD.yj||(FD.yj=[]),K=FD.yjk||(FD.yjk={}),H=fmHome();if(L.length>2||!H.length)return;const no=k=>L.some(j=>j.k===k),qn=FD.qn||0,mk={
ws(){const v=H.filter(v=>(FD.fr[v]||0)<=qn&&!FD.run.some(r=>r.v===v));return v.length&&{v:hgP(v)}},load(){const v=H.filter(yjRig);return v.length&&{v:hgP(v),to:hgP(QKT[Math.min(4,FD.stg)])}},
back(){const a=hbLv(hgS("back").lv).k==="art",v=H.filter(v=>yjRig(v)!==a);return{v:v.length?hgP(v):""}},lot(){const v=H.filter(v=>y3Kind(v)==="box");return v.length&&{v:hgP(v)}},tac(){return{d:hgP(FD.dr)}}};
for(const k of Object.keys(YJ).filter(k=>!no(k)).sort((a,b)=>(K[a]||0)-(K[b]||0))){const o=mk[k]();if(!o)continue;K[k]=(FD.yjn=(FD.yjn||0)+1);L.push(Object.assign({k},o));return}}
{const _e=qkEnd;qkEnd=function(q){_e(q);if(opHas("hands")&&!qkSide(q.kind))yjAdd()}}
{let n=0;const _t=fmTick;fmTick=function(){_t();if(document.hidden||TJ.ui.scr!=="title"||TJ.ui.q||!FX.last||!opHas("hands"))return;if(!FD.yj){yjAdd();yjAdd();fmSave()}else if(++n>960){n=0;yjAdd()}}}
const yjHTML=()=>{const L=yjL();return `<div class="yjl">${L.map((j,i)=>{const Y=YJ[j.k];return `<button type="button" class="qkfx yjb" data-tj="fhj:${i}"><i style="background-image:url(job/h/m_${j.k}.webp?v=${TJVV})"></i><span><b>${esc(Y.t(j))}</b><small>${Y.w}</small><em>${Y.r}</em></span>${ic("right")}</button>`}).join("")}</div>${L.length?"":`<p class="fmst">All done for now. Finish a shift and something else will need doing.</p>${tjBtn("over","Back to the yard","pri wide")}`}`};
// what it did for the firm. Called when a yard job is finished with n stars; gives the line for the card
function yjEnd(g,n){const j=g.yj,q=FD.qn||0;if(n<2&&j.k!=="ws")return "It'll do for now, but it's still on the list. Do it with 2 stars and it's sorted.";const L=yjL(),i=L.indexOf(j);if(i>=0)L.splice(i,1);FD.n.yj=(FD.n.yj||0)+1;FD.oc=Math.max(0,FD.oc-(j.k==="tac"?3:1));if(j.k==="ws")return `Lorry ${j.v} earns 25% more for the next ${n===3?8:6} shifts.`;if(j.k==="load"){FD.fr[j.v]=Math.max(FD.fr[j.v]||0,q+3);return `Lorry ${j.v} earns 25% more for the next 3 shifts.`}return j.k==="tac"?"Fewer mistakes on the card, and a better DVSA score.":j.k==="lot"?`Lorry ${j.v} got away on time.`:"Nothing scraped, so nothing to pay for."}
{const _c=fmClick;fmClick=function(a,v,b){if(a!=="fhj")return _c(a,v,b);const j=yjL()[+v];if(!j)return true;tjAc();tjSfx("up");hgOpen(j.k,0,{yj:j,v:j.v,lor:j.k==="ws"?j.v:undefined});return true}}
