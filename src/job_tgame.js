// ===== The hands-on jobs inside Training (Mitchell, 31 Dec 2026: "can we add the games to the lessons, ie any ADR games in ADR, any health and safety in health and safety") =====
// Every one is open here from the start, whatever has been built, and as often as he likes. It's for learning, so it pays nothing and leaves the firm's levels, buildings and goals alone. Levels here: FD.tl[k]. FX.hg.tr = where in Training to go back to
// GTM[game] = the topics it belongs to, in every course that teaches it. A new hands-on job needs a row
const GTM={route:["dplan","hours","breaks"],load:["load","wts"],ws:["road","visit"],tac:["tacho","breaks"],brake:["visit"],couple:["depot","nbveh"],back:["depot","nbveh"],lot:["depot"],border:["border"],lift:["nblift","depot"],safe:["nbra","nbveh"],sign:["adplt","dgplc"],spill:["ademg","dgemg"],mix:["adload","dgload"]};
const tgOf=c=>Object.keys(GTM).filter(k=>GTM[k].some(t=>LES[t]&&schC(t)===c)),tgLv=k=>FD.tl&&FD.tl[k]||1,tgIn=k=>Object.keys(GTM).filter(g=>GTM[g].includes(k)).sort((a,b)=>GTM[a].indexOf(k)-GTM[b].indexOf(k));
// the rows on a topic's own page, and the button after its lesson or quiz
function tgRows(k){return tgIn(k).map(g=>`<button type="button" class="tgr" data-tj="sgame:${g}.${k}"><i class="ygi" style="background-image:url(job/h/m_${g}.webp?v=${TJVV})"></i><span><b>Play: ${esc(HGD[g][0])}</b><small>${esc(HGD[g][1])}</small></span><em>${ic("right")}</em></button>`).join("")}
function tgBtn(k){const g=tgIn(k)[0];return g?tjBtn(`sgame:${g}.${k}`,`Play it: ${HGD[g][0]}`,"wide"):""}
GYL.games={t:"Games",s:"Get your hands on it. As often as you like.",L:c=>tgOf(c).map(g=>["g:"+g,HGD[g][0],HGD[g][1],tgLv(g)>1?`Level ${tgLv(g)}`:"",`tj:sgame:${g}.${GTM[g].find(t=>LES[t]&&schC(t)===c)}`])};
SCT.sgame=v=>{const[g,t]=v.split("."),S=FX.sch||{v:"home"},r=S.v==="topic"||S.v==="done"&&S.k?{v:"topic",k:S.k,g:S.g,fr:S.fr}:S.v==="list"?{v:"list",l:S.l,g:S.g,c:S.c}:{v:"home",g:S.g,c:S.c};if(!HGG[g])return;tjSfx("up");FX.sch=null;FX.schv="";schPaint();hgOpen(g,tgLv(g),{tr:r,tt:t})};
{const _s=hgShut;hgShut=function(){const g=FX.hg,r=_s();if(r&&g&&g.tr)schSet(g.tr);return r}}
