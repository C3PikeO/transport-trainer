// ---------- Training inside the game (28 Dec 2026). The menu's Training button opens this over the yard: one lesson card at a time, the video, a short quiz, three stars a topic.
// It's a layer of its own (#tjsch, under the quick lesson box), so the question, sheet or shift behind it stays exactly as it was. It uses the same lessons and the same progress (st.learn, tt_vw) as the full training side.
FX.sch=null;
const schIn=()=>{const r=tjQ("#tj");return !!r&&!r.hidden&&location.hash==="#job"};
// the steps of a topic: lesson, video, quiz and, in ADR and DGSA, a practical. A star for each
const schS=k=>{const l=st.learn[k]||{},a=[!!l.r,!VID[k]||vWatched(k),!!l.d];if(PRTK[k])a.push((st.pr||{})[PRTK[k]]!=null);return a},schN=k=>schS(k).filter(Boolean).length,schF=k=>schS(k).every(Boolean);
// the four courses. The CPC follows the game's six stages, the others their own units
const SCCS=[["tm","Transport Manager"],["neb","Health and Safety"],["adr","ADR"],["dgsa","DGSA"]],schC=k=>CK(MODI(k));let schG=c=>c==="tm"?GST.slice(1).map(s=>({n:s.n,tk:s.tk})):CUS(c).map(i=>({n:PATH[i].m,tk:PATH[i].k}));
const schCur=()=>{const c=(FX.sch&&FX.sch.c)||tjOpt("sch_c");return SCCS.some(x=>x[0]===c)?c:"tm"};/* a course that has been taken out can still be the one remembered */
const SCQ=8,SCP=7;// quiz: 8 questions, 7 right for the star (over the 80% the full check asks for)
// where to carry on: the topic you were last on, then this stage's topics, then the rest in order
const schNext=(not,c)=>{c=c||"tm";const G=schG(c),A=(c==="tm"?GST[FD.stg].tk:[]).concat(...G.map(g=>g.tk)),t=st.tch||{},ok=k=>k!==not&&!schF(k),l=[...new Set(A)].filter(k=>t[k]&&ok(k)).sort((a,b)=>t[b]-t[a])[0];return l||A.find(ok)};
const SCSV='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.2l3 6.3 6.8.9-5 4.8 1.3 6.8L12 17.6 5.9 21l1.3-6.8-5-4.8 6.8-.9z"/></svg>';
const schSt=(k,nw)=>{const s=schS(k),n=s.filter(Boolean).length;return `<span class="scls" aria-label="${n} of ${s.length} stars">${s.map((_,i)=>`<i class="${i<n?"on":""} ${nw&&i===n-1?"new":""}">${SCSV}</i>`).join("")}</span>`};
const schPos=(k,v)=>{let o={};try{o=JSON.parse(localStorage.getItem("tt_sch")||"{}")}catch(e){}if(v===undefined)return o[k]||0;if(v)o[k]=v;else delete o[k];try{localStorage.setItem("tt_sch",JSON.stringify(o))}catch(e){}};
// what a star pays, the first time only
const schPay=s=>Math.max(Math.round(s*1.9),Math.round(fmRate()*s)),SCM=[240,120,120,240];
function schPaid(i){const n=schPay(SCM[i]);fmPay(n,"");fmSave();setTimeout(()=>tjSfx("coin"),220);return n}
// ---------- the lesson cut into cards of up to about 70 words, each page followed by its question
function schCards(k){const L=LES[k],C=[];L.s.forEach((s,i)=>{let b=[],n=0;const out=()=>{if(b.length)C.push({t:"p",i,h:s.h,p:b});b=[];n=0},W=s.x&&new Set(lrT(s.x.l.join(" ")));
for(const p of s.p){/* the worked example comes next on its own card */if(W&&/^\*\*Example/.test(p)){const w=lrT(p);if(w.filter(x=>W.has(x)).length>w.length*.6)continue}const w=p.split(/\s+/).length;if(n&&n+w>72)out();b.push(p);n+=w}out();
if(s.d)C.push({t:"d",i,h:s.h,d:s.d});if(s.x)C.push({t:"x",i,h:s.h,l:s.x.l});if(s.q)C.push({t:"q",i,q:s.q[0],O:s.q.slice(1,5).filter(Boolean),e:s.q[5]||""})});
const m=L.s.length;if(L.job)C.push({t:"job",i:m},{t:"q",cs:1,i:m,q:L.job.c[0],O:L.job.c.slice(1).map(x=>x[0]),F:L.job.c.slice(1).map(x=>x[1])});let b=[],n=0;L.t.forEach((x,i)=>{const w=x.split(/\s+/).length;if(n&&(n+w>58||b.length===4)){C.push({t:"traps",i:m,p:b});b=[];n=0}b.push(x);n+=w});C.push({t:"traps",i:m,p:b});return C}
// one point in a bubble of its own, with its first words ("Why:", "What it means:") as a small title
const schPara=x=>{const m=x.match(/^\*\*([^*]+):\*\*\s+([^]+)$/);if(!m)return `<div class="sclg">${lPara(x)}</div>`;const h=lPara(x),up=m[2].replace(/^(\*\*)?([a-z])/,(q,a,b)=>(a||"")+b.toUpperCase());return `<div class="sclg ${/^Example/.test(m[1])?"eg":""}"><b>${esc(m[1])}</b>${/^<p class="lp lpl">/.test(h)?h.replace(/^<p class="lp lpl">.*?<\/p>/,""):lPara(up)}</div>`};
const schFace=k=>{const F=["priya","mick","ron","shaz","bev"].filter(x=>TJC[x]);return F[(TOPA.indexOf(k)+99)%F.length]};
// ---------- one question, in a lesson or the quiz
const schAsk=(c,a,ord,id)=>`<p class="sclq">${esc(c.q)}</p><div class="qno">${ord.map(j=>`<button type="button" class="yan ${a==null?"":j===0?"yes":j===a?"no":"dim"}" data-tj="${a==null?"sans:"+j:"stay"}">${esc(c.O[j])}</button>`).join("")}</div>${a==null?"":`<div class="yres ${a===0?"ok":"no"}"><b>${a===0?"Right":"Not this one"}</b>${c.F?`<p>${esc(a===0?c.F[0]:c.F[a]+" "+c.F[0])}</p>`:c.e?`<p>${esc((a&&c.w&&c.w[a-1]?c.w[a-1]+" ":"")+c.e)}</p>`:""}</div>`}`;
const schBar=(n,i,f)=>`<i class="sclp" aria-hidden="true">${Array.from({length:n},(_,j)=>`<u><s style="width:${j<i?100:j===i?Math.round(f*100):0}%"></s></u>`).join("")}</i>`;
const schTop=(S,bar,back)=>`<div class="sclt">${back?`<button type="button" class="tjx" data-tj="sprev" aria-label="Back">${ic("left")}</button>`:"<span></span>"}${bar}<button type="button" class="tjx" data-tj="sback" aria-label="Close">${ic("x")}</button></div>`;
const schBox=(key,h,cls,out)=>`<div class="tjsheet" data-k="${key}" data-tj="${out||"stay"}"><div class="tjsh2 yq scl ${cls||""}" role="dialog" aria-modal="true" aria-label="Training" data-tj="stay">${h}</div></div>`;
const SCB=[["book","Learn it",k=>`${LES[k].s.length+1} short parts`],["play","Watch it",k=>`${vidMins(k)} minute${vidMins(k)===1?"":"s"}`],["target","Take the quiz",()=>`${SCQ} questions, ${SCP} to pass`],["wrench","Do the practical",()=>"A new task every time"]],SCA=["sread","svid","squiz","sprac"];
const schGo=(k,c)=>{const s=schS(k),i=s.indexOf(false);return i<0?"":tjBtn(SCA[i]+":"+k,i===0&&schPos(k)?"Carry on with the lesson":SCB[i][1],c||"pri wide")};
const SCV={
home(S){const c=schCur(),G=schG(c),A=G.flatMap(g=>g.tk),nk=schNext("",c),dn=A.filter(schF).length,g=Math.min(S.g||(c==="tm"?fmSN():Math.max(1,G.findIndex(x=>x.tk.includes(nk))+1)),G.length),x=G[g-1];return schBox("sh",`<div class="fmjh sclhd"><i class="ygi">${ic("book")}</i><div><p>${dn} of ${A.length} topics finished</p><h2>Training</h2></div><button type="button" class="tjx" data-tj="sx" aria-label="Back to the yard">${ic("x")}</button></div>
<div class="sclcs">${tjSeg("sc",SCCS,c)}</div>
<div class="sclL" data-k="L${c}">${nk?`<div class="scln"><small>${schN(nk)||schPos(nk)?"Carry on":"Next lesson"}</small><h3>${esc(T[nk])}</h3>${schSt(nk)}${schGo(nk)}</div>`:`<div class="scln"><h3>Every topic finished</h3><p>Keep it fresh with a few questions a day.</p></div>`}
<div class="scl2">${tjBtn("sround","8 quick questions","wide")}${tjBtn("slist:games","Games","wide")}</div>${gyTiles(c)}</div>
<div class="sclR" data-k="R${c}"><h3 class="sclh">Topics</h3>${tjSeg("sg",G.map((_,i)=>[String(i+1),String(i+1)]),String(g))}<p class="fmst">${esc(x.n)}, ${x.tk.filter(schF).length} of ${x.tk.length} finished</p>
<div class="scll">${x.tk.map(k=>`<button type="button" data-tj="sopen:${k}" class="${schF(k)?"on":""}"><b>${esc(T[k])}</b>${schSt(k)}</button>`).join("")}</div></div>
<div class="sclft"><button type="button" class="lrnb" data-mvopen="1">Move to another device</button><button type="button" class="lrnb" data-tj="leave">Open the full study app</button></div>`,"sclhm","sx")},
topic(S){const k=S.k,s=schS(k),f=schFace(k);return schBox("st"+k,`<div class="sclt"><button type="button" class="tjx" data-tj="sback" aria-label="Back">${ic("left")}</button><h2>${esc(T[k])}</h2><button type="button" class="tjx" data-tj="sx" aria-label="Back to the yard">${ic("x")}</button></div>
<div class="yqh">${tjSprite(f,"n")}<p><b>${tjFirst(f)}</b>${esc(LES[k].w)}</p></div>
<div class="sclk">${SCB.slice(0,s.length).map((x,i)=>`<button type="button" data-tj="${SCA[i]}:${k}" class="${s[i]?"on":i===s.indexOf(false)?"nx":""}"><i class="ygi">${ic(x[0])}</i><span><b>${x[1]}</b><small>${i===0&&schPos(k)?`Part ${(schCards(k)[schPos(k)]||{i:0}).i+1} of ${LES[k].s.length+1}`:x[2](k)}</small></span>${s[i]?`<em class="ok">${SCSV}</em>`:`<em>+${fmGb(schPay(SCM[i]))}</em>`}</button>`).join("")}${tgRows(k)}</div>
${SUM[k]?`<details class="lrnd"><summary>Key facts</summary><div class="lrnr">${SUM[k].map(r=>`<div><b>${esc(r[0])}</b><span>${esc(r[1])}</span></div>`).join("")}</div></details>`:""}${S.fr?"":tjBtn("scards:"+k,"Flashcards on this topic","wide")}`,"","sx")},
read(S){const k=S.k,C=S.C,c=C[S.i],P=C.filter(x=>x.i===c.i),n=C[C.length-1].i+1,a=S.a[S.i];let h="";
if(c.t==="p")h=`<div class="sclh2">${tjFace(schFace(k))}<h2>${esc(c.h)}</h2></div>${c.p.map(schPara).join("")}`;
if(c.t==="d")h=`<h2>${esc(c.h)}</h2>${c.d()}`;
if(c.t==="x")h=`<h2>${esc(c.h)}</h2><div class="sclx"><b>For example</b>${c.l.map(x=>`<p>${esc(x)}</p>`).join("")}</div>`;
if(c.t==="q")h=`<div class="sclf">${tjFace(schFace(k))}<b>${c.cs?"Your call":"Quick check"}</b></div>`+schAsk(c,a,S.o[S.i]||(S.o[S.i]=fmMix(c.O.map((_,j)=>j))));
if(c.t==="job")h=`<h2>What you do in the job</h2>${LES[k].job.d.map(x=>`<div class="sclg tk">${ic("check")}<p class="lp">${esc(x)}</p></div>`).join("")}<div class="sclx"><b>Keep as proof</b><ul class="lbl">${LES[k].job.e.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`;
if(c.t==="traps")h=`<h2>Easy mistakes</h2>${c.p.map(x=>`<div class="sclg tk al">${ic("alert")}<p class="lp">${lmd(x)}</p></div>`).join("")}`;
const q=c.t==="q"&&a==null;return schBox("sr"+k,`${schTop(S,schBar(n,c.i,(P.indexOf(c)+1)/P.length),S.i>0)}<div class="sclb" data-k="c${S.i}">${h}</div>${tjBtn("snext",S.i===C.length-1?"Finish":"Next",`pri wide ${q?"off":""}`,q?"disabled":"")}`,"sclr")},
quiz(S){const L=S.L,x=L[S.i],q=x.q,d=x.a!=null;return schBox("sq"+(S.k||S.md),`${schTop(S,schBar(L.length,S.i,d?1:0),0)}<div class="sclb" data-k="q${S.i}"><div class="sclf">${tjFace(schFace(q.t))}<b>${S.k?"":`${esc(T[q.t])}. `}Question ${S.i+1} of ${L.length}</b></div>${schAsk({q:q.q,O:q.o,e:q.e,w:q.w},x.a,x.o)}${lrnB(d,x.a===0)}</div>${tjBtn("snext",S.i===L.length-1?"See how you did":"Next",`pri wide ${d?"":"off"}`,d?"":"disabled")}`,"sclr")},
done(S){if(!S.k)return gyDone(S);const k=S.k,nx=schNext(k,schC(k)),all=schF(k),ms=S.L?S.L.filter(x=>x.a!==0):[];return schBox("sd"+k+S.w,`<div class="ycent scld">${schSt(k,S.nw)}<h2>${S.h}</h2>${S.m?`<div class="qkm"><b>+${fmGb(S.m)}</b></div>`:""}${S.p?`<p>${S.p}</p>`:""}</div>${ms.length?`<div class="yrows">${ms.map(x=>`<div class="fmms"><p>${esc(x.q.q)}</p><b>${esc(x.q.o[0])}</b></div>`).join("")}</div>`:""}
${S.w==="q"&&!S.ps?tjBtn("squiz:"+k,"Try 8 different questions","pri wide")+tjBtn("sread:"+k,"Go over the lesson","wide"):all?nx?tjBtn("sopen:"+nx,`Next: ${esc(T[nx])}`,"pri wide"):"":schGo(k)}${S.w==="q"&&!S.ps?"":tgBtn(k)}${S.fr?tjBtn("sx","Back to where you were","wide"):tjBtn("shome","All topics","wide")}`)}};
const schHTML=()=>FX.sch?SCV[FX.sch.v](FX.sch):"";
function schPaint(){const r=tjQ("#tj");if(!r)return;if(!tjQ("#tjsch")){if(!FX.sch)return;const e=document.createElement("div");e.id="tjsch";r.appendChild(e);TJLAST.tjsch=""}tjSetH("tjsch",schHTML())}
function schSet(o){const pc=schCur();if(o&&!o.c)o.c=o.k?schC(o.k):pc;FX.sch=o;schPaint();const s=o&&tjQ("#tjsch .tjsh2");if(s&&!/^(read|quiz)$/.test(o.v)&&o.v!==FX.schv)s.scrollTop=0;FX.schv=o&&o.v}
function schShut(){if(!FX.sch)return false;FX.sch=null;FX.schv="";schPaint();tjPaint();return true}
// close steps back one level: a lesson or quiz to its topic, a topic to the list, the list to the yard. Opened from a question, it goes straight back to that
function schBack(){const S=FX.sch;if(!S)return false;tjSfx("paper");if(S.fr||S.v==="home")return schShut();if(S.v==="topic"||S.v==="done")schSet({v:"home",g:S.g});else schSet(S.k?{v:"topic",k:S.k,g:S.g}:{v:"home",g:S.g});return true}
function schRead(k,h){hTouch(k);const C=schCards(k),i=h?Math.max(0,C.findIndex(c=>c.h===h)):Math.min(schPos(k),C.length-1);schSet({v:"read",k,C,i,a:{},o:{},g:(FX.sch||{}).g,fr:(FX.sch||{}).fr||(h?1:0)})}
const schItem=q=>({q,o:fmMix(q.o.map((_,i)=>i)),a:null});
function schQuiz(k){hTouch(k);const L=[],no=[];while(L.length<SCQ){const q=fmPickQ([k],no);if(!q)break;no.push(q.id);L.push(schItem(q))}tjSfx("door");schSet({v:"quiz",k,L,i:0,m:0,g:(FX.sch||{}).g,fr:(FX.sch||{}).fr})}
function schAns(j){const S=FX.sch;if(!S)return;S.ta=Date.now();let ok=j===0;if(S.v==="read"){const c=S.C[S.i];if(S.a[S.i]!=null)return;S.a[S.i]=j;if(!ok&&!c.cs){try{fxMiss("l:"+S.k+":"+fxHash(c.q),j);save()}catch(e){}}}
else{const x=S.L[S.i];if(x.a!=null)return;x.a=j;ok=S.k||S.md==="mix"?fmBank(x.q,j):gyBank(S,x,j);if(ok){FD.stars++;FD.n.ok++;const n=schPay(24);S.m+=n;fmPay(n,"")}FD.n.q++;fmSave()}
tjSfx(ok?"right":"wrong");schPaint();requestAnimationFrame(()=>{const b=tjQ("#tjsch .sclb");const v=b&&b.querySelector(".yres"),d=v?v.getBoundingClientRect().bottom-b.getBoundingClientRect().bottom+10:0;if(d>0)b.scrollBy({top:d,behavior:tjCalm()?"auto":"smooth"})})}
function schStep(){const S=FX.sch;if(!S||Date.now()-(S.ta||0)<400)return;const k=S.k;
if(S.v==="read"){if(S.C[S.i].t==="q"&&S.a[S.i]==null)return;if(S.i<S.C.length-1){S.i++;schPos(k,S.i);tjSfx("pop");schPaint();return}const was=schS(k)[0];schPos(k,0);lFinish(k);tjSfx("win");schSet({v:"done",w:"r",k,g:S.g,fr:S.fr,nw:!was,h:"Lesson done",m:was?0:schPaid(0),p:schS(k)[1]?"":"The video shows the same thing in pictures."});return}
const x=S.L[S.i];if(x.a==null)return;if(S.i<S.L.length-1){S.i++;tjSfx("pop");schPaint();return}
if(!k)return gyEnd(S);const n=S.L.length,r=S.L.filter(z=>z.a===0).length,ps=r>=Math.min(SCP,n),l=st.learn[k]||{},was=!!l.d;st.learn[k]=Object.assign({},l,{b:Math.max(l.b||0,Math.round(r/n*100)),d:was||ps?1:0});save();if(ps&&!was)addXP(50);refresh();tjSfx(ps?"win":"good");schSet({v:"done",w:"q",k,L:S.L,ps,g:S.g,fr:S.fr,nw:ps&&!was,h:`${r} of ${n} right`,m:S.m+(ps&&!was?schPaid(2):0),p:ps?schF(k)&&!was?"Topic finished.":"":`You need ${SCP} for the star.`})}
// ---------- the video plays on top and comes back here
function schVid(k){const S=FX.sch||{};FX.schw={k,was:vWatched(k),mu:!!TJMU,g:S.g,fr:S.fr,l:S.v==="list"?S.l:""};tjMusic(0);vOpen(k);const e=document.getElementById("vid");if(e)e.classList.add("gv")}
{const _c=vClose;vClose=function(){const w=FX.schw;_c();if(!w)return;FX.schw=null;if(!schIn())return;if(w.mu)tjMusic(1);const nw=!w.was&&vWatched(w.k);if(nw){tjSfx("win");schSet({v:"done",w:"v",k:w.k,g:w.g,fr:w.fr,nw:1,h:"Video watched",m:schPaid(1),p:""})}else schSet(w.l?{v:"list",l:w.l,g:w.g,c:schC(w.k)}:{v:"topic",k:w.k,g:w.g,fr:w.fr})}}
// ---------- taps
const SCT={sch(){tjSfx("paper");schSet({v:"home"})},shome(){tjSfx("paper");schSet({v:"home",g:(FX.sch||{}).g})},sx(){tjSfx("paper");schShut()},sback(){schBack()},sg(v){schSet(Object.assign({},FX.sch,{g:+v}))},sc(v){if(!SCCS.some(x=>x[0]===v))return;tjSet("sch_c",v);tjSfx("paper");schSet({v:"home",c:v})},
sopen(v){if(!LES[v])return;tjSfx("paper");const S=FX.sch;schSet({v:"topic",k:v,g:S&&S.g,fr:S?S.fr:1})},sread(v){const i=v.indexOf("|"),k=i<0?v:v.slice(0,i);if(!LES[k])return;if(FX.lrn)lrnShut();tjSfx("paper");schRead(k,i<0?"":v.slice(i+1))},svid(v){if(VID[v])schVid(v)},squiz(v){if(LES[v])schQuiz(v)},
sans(v){schAns(+v)},snext(){schStep()},sprev(){const S=FX.sch;if(S&&S.v==="read"&&S.i>0){S.i--;tjSfx("pop");schPaint()}},sround(){gyMix()}};
{const _c=fmClick;fmClick=function(a,v,b){if(!Object.prototype.hasOwnProperty.call(SCT,a))return _c(a,v,b);tjAc();SCT[a](v||"");return true}}
{const _p=tjPaint;tjPaint=function(){_p();schPaint()}}
{const _b=tjBack;tjBack=function(){if(VS.on){vClose();return}if(FX.lrn||!FX.sch)return _b();schBack()}}
{const _o=tjOpen;tjOpen=function(){FX.sch=null;_o()}}
{const _c=tjClose;tjClose=function(){FX.sch=null;const e=tjQ("#tjsch");if(e)e.textContent="";TJLAST.tjsch="";_c()}}
/* inside the quiz the quick lesson is about the question on the screen */
{const _g=lrnGet;lrnGet=function(v){const S=FX.sch;return S&&S.v==="quiz"?lrnQ(S.L[S.i].q._ref||S.L[S.i].q):_g(v)}}
// on a keyboard: 1 to 4 answers, Enter or the right arrow goes on, the left arrow goes back
document.addEventListener("keydown",e=>{const S=FX.sch;if(!S||VS.on||FX.lrn||!schIn()||!/^(read|quiz|cards)$/.test(S.v)||e.metaKey||e.ctrlKey||e.altKey)return;const O=tjQ("#tjsch")?[...document.querySelectorAll('#tjsch [data-tj^="sans:"]')]:[];if(S.v==="cards"){if(!gyKey(e))return}else if(/^[1-4]$/.test(e.key)){const b=O[+e.key-1];if(b)b.click()}else if(e.key==="ArrowRight"||e.key==="Enter"&&!(e.target.closest&&e.target.closest("button")))schStep();else if(e.key==="ArrowLeft")SCT.sprev();else return;e.preventDefault();e.stopPropagation()},true);
// the same keys for the questions in a shift, a test or from a customer (not in the story, which has its own)
document.addEventListener("keydown",e=>{if(TJ.s||FX.sch||FX.lrn||VS.on||!schIn()||e.metaKey||e.ctrlKey||e.altKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;const R=tjQ(TJ.ui.over?"#tjover":"#tjpan");if(!R)return;let b=null;if(/^[1-4]$/.test(e.key))b=[...R.querySelectorAll('.yan:not([data-tj="stay"])')][+e.key-1];else if(e.key==="Enter"&&!(e.target.closest&&e.target.closest("button")))b=R.querySelector('[data-tj="fknext"]');if(b&&!b.disabled){e.preventDefault();e.stopPropagation();b.click()}},true);
