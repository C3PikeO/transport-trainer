// ---------- v32b: show what's booked (Mitchell: "once it's booked it should say booked, with the date") ----------
// After every render, any open garage booking (G.gbk: pmi, mot, cal, svc, loler, rep) marks its date box and its button
// on the lorry card / tail-lift card / defects list: "Booked Mon 1 Mar", who takes it in, and the button reads "Booked ... · change".
const BBKL={pmi:["Safety inspection",'[data-a="ts"][data-v="pmi#"]'],mot:["Annual test",'[data-a="ts"][data-v="mot#"]'],cal:["Tacho calibration",'[data-a="cal"][data-v="#"]'],svc:["Service",'[data-a="svc"][data-v="#"]'],loler:["Thorough examination",'[data-a="loler"][data-v="#"]'],rep:[null,'[data-a="dfgar"][data-v="#"]']};
function bBkWhen(b){return b.day===G.day?"today":bfds(b.day)}
function bBkMark(root){if(!root||!G||!G.gbk)return;const L=G.gbk.filter(b=>!b.done&&!b.x&&b.day>=G.day&&BBKL[b.k]);
 L.forEach(b=>{const [lab,sel]=BBKL[b.k],dn=(bDrv(b.d)||{}).n,when=bBkWhen(b);
  root.querySelectorAll(sel.replace("#",b.v)).forEach(btn=>{if(btn.dataset.bkd)return;btn.dataset.bkd=1;btn.classList.add("bkd");
   if(btn.classList.contains("gmini")){const s=btn.querySelector("small");if(s)s.innerHTML=`${ic("check")}Booked ${esc(when)}`;btn.title="Booked: tap to move or cancel"}
   else btn.innerHTML=`${ic("check")}Booked ${esc(when)} · change`;
   // the matching date box: on lorry cards it is in the same <details>, on tail-lift cards in the same .gform
   if(!lab)return;const card=btn.closest("details.bveh,.gform");if(!card)return;
   [...card.querySelectorAll(".bvs>div")].filter(x=>{const s=x.querySelector("small");return s&&s.textContent.trim()===lab}).forEach(box=>{if(box.dataset.bkd)return;box.dataset.bkd=1;
    const bb=box.querySelector("b"),was=bb?bb.textContent:"";box.classList.remove("warn","bad");box.classList.add("bkd");
    if(bb)bb.innerHTML=`${ic("check")}Booked ${esc(when)}`;const sm=box.querySelectorAll("small");const tail=`${esc(was)}${dn?` · ${esc(dn)} takes it in`:""}`;
    if(sm[1])sm[1].innerHTML=tail;else box.insertAdjacentHTML("beforeend",`<small>${tail}</small>`)})});
  // status pill on the lorry card header
  const det=root.querySelector(`details.bveh[data-vx="${b.v}"] .bvst`);if(det&&!det.querySelector(`[data-bk="${b.id}"]`)&&lab){det.insertAdjacentHTML("beforeend",`<em class="bkp" data-bk="${b.id}">${ic("cal")}${esc({pmi:"Inspection",mot:"Test",cal:"Calibration",svc:"Service",loler:"Tail lift"}[b.k])} ${esc(when)}</em>`)}});
}
const _bRenBkd=bRender;bRender=function(){const r=_bRenBkd.apply(this,arguments);try{if(typeof document!=="undefined")bBkMark(document.getElementById("v-game"))}catch(e){console.error(e)}return r};
try{Object.assign(window.__boss,{bBkMark})}catch(e){}
