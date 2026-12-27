// ---------- Daily goals (Home): questions answered, topic steps completed, XP ----------
st.set=Object.assign({dq:20,ds:1},st.set);
st.dgh=st.dgh||{};st.dgs=st.dgs||{};
const GLQ=[10,20,30,50],GLS=[1,2,3],GLX=[30,50,100,150];
const dgSum=()=>TOPA.reduce((s,k)=>{try{return s+tInfo(k).n}catch(e){return s}},0);
function dgSteps(){const d=today();let n=dgSum();
 if(!st.dg||st.dg.d!==d){st.dg={d,s0:n};save()}
 const v=Math.max(0,n-st.dg.s0);if((st.dgs[d]||0)!==v){st.dgs[d]=v;save()}return v}
function dgState(){const d=today(),q=H(d)[0]||0,x=xpDay(d),s=dgSteps(),pt=plToday(),ds=pt||st.set.ds;/* the exam plan sets the number of steps when it's on */
 const G=[
  {k:"q",t:`Answer ${st.set.dq} questions`,v:q,n:st.set.dq,i:"rev",sub:"Revision, warm-ups and checks all count"},
  {k:"s",t:`Complete ${ds} topic step${ds>1?"s":""}`,v:s,n:ds,i:"book",sub:pt?"Set by your exam plan":"A lesson, video, check or practical"},
  {k:"x",t:`Earn ${st.set.goal} XP`,v:x,n:st.set.goal,i:"bolt",sub:"Comes from questions and steps"}];
 G.forEach(g=>g.ok=g.v>=g.n);const done=G.filter(g=>g.ok).length;
 if(done===3&&!st.dgh[d]){st.dgh[d]=1;Object.keys(st.dgh).forEach(k=>{if(+k<d-90)delete st.dgh[k]});save()}
 return {G,done}}
const dgMet=d=>!!st.dgh[d];
function dgRun(){let d=today(),n=0;if(!dgMet(d))d--;while(dgMet(d)){n++;d--}return n}
function dgRing(v,n,ok){const p=Math.min(1,n?v/n:0),c=2*Math.PI*15;
 return `<svg class="hgr${ok?" ok":""}" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15"/>${p>0?`<circle cx="18" cy="18" r="15" class="f" stroke-dasharray="${(p*c).toFixed(1)} ${c.toFixed(1)}"/>`:""}</svg>`}
function dgCard(){
 const {G,done}=dgState(),d=today(),run=dgRun(),L="SMTWTFS";
 const nk=typeof hNext==="function"?hNext():null,nx=nk?hNx(nk):null;
 const act=g=>{if(g.ok)return `<span class="hok">${ic("check")}</span>`;
  if(g.k==="q")return `<button class="btn sm line" type="button" data-dga="q">${ic("play")}Start</button>`;
  if(g.k==="s"&&nx&&nx[1]!=="Open"){const tag=nx[2].startsWith("href")?"a":"button";return `<${tag} class="btn sm line" ${tag==="button"?'type="button" ':""}${nx[2]}>${ic(nx[0])}${nx[1]}</${tag}>`}
  return ""};
 const sub=g=>g.k==="s"&&!g.ok&&nk?`Next: ${esc(hNx(nk)[3])}, ${esc(T[nk])}`:g.sub;
 const days=[];for(let i=6;i>=0;i--){const dd=d-i,dt=dayDate(dd);days.push(`<span class="${dgMet(dd)?"m":""}${i===0?" t":""}" title="${dt.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"short"})}"><small>${L[dt.getDay()]}</small><i>${dgMet(dd)?ic("check"):""}</i></span>`)}
 const sel=(id,arr,cur,fmt)=>`<div><label class="small" for="${id}">${fmt[0]}</label><select id="${id}">${arr.map(v=>`<option value="${v}"${v===cur?" selected":""}>${fmt[1](v)}</option>`).join("")}</select></div>`;
 return `<section class="card hgoal${done===3?" all":""}" aria-label="Today's goals">
 <div class="hgh"><h2 class="h3">Today's goals</h2><span class="hgc">${done===3?`${ic("check")}All done`:`<b>${done}</b> of 3 done`}</span></div>
 <ul class="hgl">${G.map(g=>`<li class="${g.ok?"ok":""}">${dgRing(g.v,g.n,g.ok)}<span class="hgt"><b>${esc(g.t)}</b><span>${Math.min(g.v,g.n)} of ${g.n} · ${sub(g)}</span></span>${act(g)}</li>`).join("")}</ul>
 <div class="hgw"><div class="hgd">${days.join("")}</div><p>${run?`<b>${run} day${run>1?"s":""}</b> in a row with all three goals hit`:done===3?"":"Hit all three today to start a run"}</p></div>
 <details class="hgs"><summary>Change goals</summary><div class="hgsf">
  ${sel("dgq",GLQ,st.set.dq,["Questions a day",v=>v+" questions"])}
  ${plToday()?`<div><span class="small">Topic steps a day</span><p class="small" style="margin:8px 0 0">${plToday()}, from your exam plan below</p></div>`:sel("dgs",GLS,st.set.ds,["Topic steps a day",v=>v+" step"+(v>1?"s":"")])}
  ${sel("dgx",GLX,st.set.goal,["XP a day",v=>v+" XP"])}
 </div></details>
</section>`}
function dgWire(V){
 const c=V.querySelector(".hgoal");if(!c)return;
 c.querySelectorAll("[data-dga=q]").forEach(b=>b.addEventListener("click",()=>startToday()));
 c.querySelectorAll("[data-hck]").forEach(b=>b.addEventListener("click",()=>startCheck(b.dataset.hck)));
 [["dgq","dq"],["dgs","ds"],["dgx","goal"]].forEach(([id,k])=>{const s=c.querySelector("#"+id);if(s)s.addEventListener("change",()=>{st.set[k]=+s.value;st.set.su=Date.now();save();refresh();renderToday();const n=$("#v-today .hgs");if(n)n.open=true})});
}
{const _rT=renderToday;renderToday=function(){_rT.apply(this,arguments);const V=$("#v-today");if(!V||V.querySelector(".hgoal"))return;
 const st0=V.querySelector(".hcols>.stack");if(!st0)return;st0.insertAdjacentHTML("afterbegin",dgCard());dgWire(V);
 const ch=V.querySelectorAll(".hstat>span")[1];if(ch){const {done}=dgState();ch.innerHTML=`${ic("target")}<b>${done}</b>of 3 goals`}}}
try{dgSteps()}catch(e){}/* start the day count at load, not only when Home is opened */
