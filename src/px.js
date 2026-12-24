// ===================== Practical engine 2 (Dec 2026) =====================
// One engine for the ADR, DGSA and PRINCE2 practicals (and any new one). pxAdd({k,tk,t,u,i,d,ref,gen}): gen() builds a new scenario every go and
// returns {intro (html), qs:[tasks], tips:[take-aways]}. Task builders: pxOne, pxMany, pxNum, pxRef, pxSort (put each item in a group),
// pxOrd (tap the steps in order), pxFind (tap the lines that are wrong on a document).
// Scenarios don't repeat: pxDraw(deck,pool,n) deals from a deck kept on this device (tt_pxd): unseen entries first, then the ones seen longest ago.
// Anything you get wrong comes back two or more goes later. First-go scores are kept in st.prh[k] (last 10); st.pr[k] stays the best score.
const PXD=(()=>{try{const o=JSON.parse(localStorage.getItem("tt_pxd")||"{}");return o&&typeof o==="object"?o:{}}catch(e){return {}}})();
let PXDT=0;const pxKeep=()=>{clearTimeout(PXDT);PXDT=setTimeout(()=>{try{localStorage.setItem("tt_pxd",JSON.stringify(PXD))}catch(e){}},300)};
const pxH=x=>{let s;try{s=typeof x==="string"?x:JSON.stringify(x,(k,v)=>typeof v==="function"?String(v):v)}catch(e){s=String(x)}let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return (h>>>0).toString(36)};
const PXW=new WeakMap();// drawn item -> [deck, hash], so a wrong answer can send it back into the deck
function pxDraw(deck,pool,n,ok){
 const D=PXD[deck]||(PXD[deck]={s:[],m:{},g:0});D.g++;
 const c=(ok?pool.filter(ok):pool).map(x=>[x,pxH(x)]),live=new Set(pool.map(pxH));D.s=D.s.filter(h=>live.has(h));
 const rk=new Map(D.s.map((h,i)=>[h,i])),sh=prShuf(c);
 const back=sh.filter(([,h])=>D.m[h]!=null&&D.g-D.m[h]>=2).slice(0,Math.ceil(n/2)),bs=new Set(back.map(x=>x[1]));
 const fresh=sh.filter(([,h])=>!bs.has(h)&&!rk.has(h)),old=sh.filter(([,h])=>!bs.has(h)&&rk.has(h)).sort((a,b)=>rk.get(a[1])-rk.get(b[1]));
 const out=back.concat(fresh,old).slice(0,n);
 out.forEach(([x,h])=>{D.s=D.s.filter(y=>y!==h);D.s.push(h);delete D.m[h];if(x&&typeof x==="object")PXW.set(x,[deck,h])});
 pxKeep();return prShuf(out.map(x=>x[0]))}
const pxDraw1=(deck,pool,ok)=>pxDraw(deck,pool,1,ok)[0];
// like pxDraw, but the entries won't all fall in one group (g = entry -> group)
function pxDrawMix(deck,pool,n,g,ok){let L=pxDraw(deck,pool,n,ok);if(new Set(L.map(g)).size<2){const x=pxDraw(deck,pool,1,y=>(!ok||ok(y))&&g(y)!==g(L[0]));if(x.length)L=prShuf(L.slice(0,n-1).concat(x))}return L}
const pxMiss=src=>{const w=src&&typeof src==="object"&&PXW.get(src);if(!w)return;const D=PXD[w[0]];if(D){D.m[w[1]]=D.g;pxKeep()}};

// ---------- task builders ----------
// one: o = [[text, points 1 | .5 | 0, why this option is wrong/right]]; why = the rule. src = pool entry it came from
const pxOne=(id,q,o,why,src)=>({id,ty:"one",q,o:o.map((x,j)=>["v"+j,x[0],+x[1]||0,x[2]||""]),why:why||"",src});
// a situation from a pool: [question, right answer, [wrong answers], why]; wrong may be [text, points, why]
const pxSel=q=>q.cats.length>3||(q.cats.length>2&&q.cats.reduce((a,c)=>a+c[1].length,0)>26);// long group names: a drop-down instead of buttons
const pxSit=(id,x)=>pxOne(id,x[0],[[x[1],1]].concat(x[2].map(w=>Array.isArray(w)?w:[w,0])),x[3],x);
const pxFix=q=>{q.fix=1;return q};// keep the options in the order given (dates, amounts)
const pxMany=(id,q,o,why)=>({id,ty:"many",q,o:o.map((x,j)=>["v"+j,x[0],x[1]?1:0,x[2]||"",x[3]]),why:why||""});
const pxNum=(id,q,lab,ans,tol,why,unit,src)=>({id,ty:"num",q,lab,ans,tol:tol||0,why:why||"",unit:unit||"",src});
const pxRef=(id,q,acc,why,src)=>({id,ty:"ref",q,acc,why:why||"",src});
// sort: cats = [[key, label]], it = [[text, key, why, src]]
const pxSort=(id,q,cats,it)=>({id,ty:"sort",q,cats,o:it.map((x,j)=>["v"+j,x[0],x[1],x[2]||"",x[3]])});
// ord: steps in the right order: [[text, why]]
const pxOrd=(id,q,steps,why)=>({id,ty:"ord",q,o:steps.map((x,j)=>["v"+j,Array.isArray(x)?x[0]:x,j,Array.isArray(x)?x[1]||"":""]),why:why||""});
// find: rows = [[label, value, wrong 0/1, why, src]]; head = document title
const pxFind=(id,q,head,rows)=>({id,ty:"find",q,head,o:rows.map((x,j)=>["v"+j,x[1],x[2]?1:0,x[3]||"",x[4],x[0]])});
const pxOpt=(right,wrong,n)=>prShuf([[right,1]].concat(prShuf([...new Set(wrong)].filter(w=>w!==right)).slice(0,n||3).map(w=>[w,0])));// [text,points] from a right answer and a pool of wrong ones
const pxTbl=(h,rows,c)=>`<div class="p3tw"><table class="prrec pxt mt8 ${c||""}"><thead><tr>${h.map(x=>`<th scope="col">${x}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const pxDl=rows=>`<dl class="pxdl mt8">${rows.map(r=>`<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join("")}</dl>`;
const pxTm=m=>{m=((Math.round(m)%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0")};
const pxLi=a=>a.length<2?a.join(""):a.slice(0,-1).join(", ")+" and "+a[a.length-1];
const pxUp=s=>s.charAt(0).toUpperCase()+s.slice(1);

// ---------- people, firms and places (all fictional firms) ----------
const PXFIRM=["Harrow Lane Chemicals","Calder Bridge Haulage","Northgate Distribution","Severnside Tankers","Marlow Freight","Ashby Industrial Gases","Fenland Logistics","Penrose Transport","Tamar Valley Haulage","Whitlock Supplies","Beacon Road Carriers","Dunmore Bulk","Irwell Logistics","Kingsmead Storage","Lomond Freight Services","Merrivale Transport","Orwell Quay Logistics","Stanhope Distribution","Trentside Carriers","Wharfe Valley Haulage"];
const PXTOWN=["Hull","Leeds","Bristol","Carlisle","Swindon","Derby","Preston","Ipswich","Exeter","Cardiff","Stoke","Lincoln","Perth","Reading","Sunderland","Warrington","Peterborough","Telford","Doncaster","Worcester"];
const PXNAME=["Priya","Marek","Gemma","Callum","Aisha","Tom","Nina","Rob","Sofia","Lee","Kerry","Dan","Mei","Owen","Fatima","Jack","Ruth","Ibrahim","Ellie","Gareth"];
const pxFirm=()=>pxDraw1("firm",PXFIRM),pxTown=n=>n?pxDraw("town",PXTOWN,n):pxDraw1("town",PXTOWN),pxName=n=>n?pxDraw("name",PXNAME,n):pxDraw1("name",PXNAME);

// ---------- marking ----------
const pxNear=(v,a,t)=>v!=null&&v!==""&&isFinite(+v)&&Math.abs(+v-a)<=t+1e-9;
// picks: right ones found, less wrong ones picked, out of the number to find. Doing nothing scores nothing
const pxPick=(m,o)=>{const need=o.filter(x=>x[2]).length;let hit=0,bad=0;o.forEach(x=>{if(m[x[0]])x[2]?hit++:bad++});return need?Math.max(0,(hit-bad)/need):(bad?0:1)};
function pxMark(S,q){
 if(q.ty==="one"){const p=q.o.find(x=>x[0]===S.a[q.id]);return p?p[2]:0}
 if(q.ty==="many"||q.ty==="find")return pxPick(S.m[q.id]||{},q.o);
 if(q.ty==="num")return pxNear(S.n[q.id],q.ans,q.tol)?1:0;
 if(q.ty==="ref")return dgRefMark(S.n[q.id],q.acc);
 if(q.ty==="sort"){const m=S.m[q.id]||{};return q.o.filter(x=>m[x[0]]===x[2]).length/q.o.length}
 if(q.ty==="ord"){const s=S.m[q.id]||[];if(s.length<q.o.length)return 0;const pos=q.o.map(x=>s.indexOf(x[0]));let ok=0,n=0;for(let i=0;i<pos.length;i++)for(let j=i+1;j<pos.length;j++){n++;if(pos[i]<pos[j])ok++}
  /* share of pairs the right way round, scaled so a random order earns about nothing */return Math.max(0,(ok/n-.5)*2)}
 return 0}
function pxBlank(S,q){if(q.ty==="one")return !S.a[q.id];if(q.ty==="num"||q.ty==="ref")return S.n[q.id]==null||S.n[q.id]==="";if(q.ty==="sort")return Object.keys(S.m[q.id]||{}).length<q.o.length;if(q.ty==="ord")return (S.m[q.id]||[]).length<q.o.length;return !Object.values(S.m[q.id]||{}).some(Boolean)}
function pxSend(S,q){/* wrong answers go back into the deck */
 if(q.ty==="many"||q.ty==="find"){const m=S.m[q.id]||{};q.o.forEach(x=>{if(!!m[x[0]]!==!!x[2])pxMiss(x[4])})}
 else if(q.ty==="sort"){const m=S.m[q.id]||{};q.o.forEach(x=>{if(m[x[0]]!==x[2])pxMiss(x[4])})}
 else if(pxMark(S,q)<1)pxMiss(q.src)}

// ---------- drawing a task ----------
function pxBody(S,q){const E=esc;
 if(q.ty==="one")return `${/\?\s*$/.test(q.q)?"":`<p class="small mt8">Pick the best answer.</p>`}<div class="fsl mt8">${(q.fix?q.o:p3Ord(S,q.id,q.o)).map(x=>`<button type="button" class="prc fsi" data-pxo="${q.id}" data-v="${x[0]}" aria-pressed="${S.a[q.id]===x[0]}">${E(x[1])}</button>`).join("")}</div>`;
 if(q.ty==="many")return `<p class="small mt8">Pick every one that applies.</p><div class="fsl mt8">${(q.fix?q.o:p3Ord(S,q.id,q.o)).map(x=>`<button type="button" class="prc fsi" data-pxm="${q.id}" data-v="${x[0]}" aria-pressed="${!!(S.m[q.id]||{})[x[0]]}">${E(x[1])}</button>`).join("")}</div>`;
 if(q.ty==="num")return `<div class="prf mt8"><label>${E(q.lab)}<input type="number" inputmode="decimal" step="any" data-pxn="${q.id}" value="${E(S.n[q.id]??"")}"></label></div>`;
 if(q.ty==="ref")return `<div class="prf mt8"><label>ADR reference<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-pxn="${q.id}" value="${E(S.n[q.id]??"")}" placeholder="e.g. 5.4.1.1.1"></label></div>`;
 if(q.ty==="sort"){const m=S.m[q.id]||{};return `<div class="pxso mt8">${p3Ord(S,q.id,q.o).map(x=>`<div class="pxsi"><p>${E(x[1])}</p>${pxSel(q)?`<select class="pxsl" data-pxs2="${q.id}" data-i="${x[0]}" aria-label="${E(x[1])}"><option value="">Choose…</option>${q.cats.map(c=>`<option value="${E(c[0])}"${m[x[0]]===c[0]?" selected":""}>${E(c[1])}</option>`).join("")}</select>`:`<div class="pxsc" role="group" aria-label="${E(x[1])}">${q.cats.map(c=>`<button type="button" class="prc" data-pxs="${q.id}" data-i="${x[0]}" data-v="${c[0]}" aria-pressed="${m[x[0]]===c[0]}">${E(c[1])}</button>`).join("")}</div>`}</div>`).join("")}</div>`}
 if(q.ty==="ord"){const s=S.m[q.id]||[];return `<p class="small mt8">Tap them in order. Tap again to take one back.</p><div class="fsl mt8">${p3Ord(S,q.id,q.o).map(x=>{const at=s.indexOf(x[0]);return `<button type="button" class="prc fsi sqb" data-pxq="${q.id}" data-v="${x[0]}" aria-pressed="${at>=0}"><span class="sqn">${at>=0?at+1:""}</span>${E(x[1])}</button>`}).join("")}</div>`}
 if(q.ty==="find"){const m=S.m[q.id]||{};return `<p class="small mt8">Tap every line that's wrong.</p><div class="pxdoc mt8"><p class="pxdh">${E(q.head)}</p>${q.o.map(x=>`<button type="button" class="pxln" data-pxm="${q.id}" data-v="${x[0]}" aria-pressed="${!!m[x[0]]}"><small>${E(x[5])}</small><span>${E(x[1])}</span></button>`).join("")}</div>`}
 return ""}
// ---------- feedback for a task ----------
function pxFb(S,q){const E=esc,g=pxMark(S,q),L=[];const row=(ok,t,w)=>L.push(prRes(ok,t,w));
 if(q.ty==="one"){const p=q.o.find(x=>x[0]===S.a[q.id]),b=q.o.reduce((a,x)=>x[2]>a[2]?x:a);const bits=[];if(g<1)bits.push((p?`You chose: “${E(p[1])}”. `:"Not answered. ")+(p&&p[3]?p[3]:""));if(g>0&&g<1)bits.push("Half marks: not wrong, but not the best answer.");if(b[3])bits.push(b[3]);if(q.why)bits.push(q.why);row(g===1,b[1],bits.join(" "))}
 else if(q.ty==="num")row(g===1,`${q.ans<0?"−":""}${adF(Math.abs(q.ans))}${q.unit?(q.unit==="%"||q.unit.startsWith("°")?"":" ")+q.unit:""}`,(g===1?"":`You put ${S.n[q.id]==null||S.n[q.id]===""?"nothing":E(S.n[q.id])}. `)+q.why);
 else if(q.ty==="ref")row(g===1,q.acc.join(" or "),(g===1?"":g?`Nearly: you put ${E(S.n[q.id])}. Give the full sub-section. `:`You put ${S.n[q.id]?E(S.n[q.id]):"nothing"}. `)+q.why);
 else if(q.ty==="sort"){const m=S.m[q.id]||{},n=k=>(q.cats.find(c=>c[0]===k)||["","nothing"])[1];q.o.forEach(x=>{const ok=m[x[0]]===x[2];row(ok,`${x[1]}: ${n(x[2])}`,(ok?"":`You put ${E(n(m[x[0]]))}. `)+x[3])})}
 else if(q.ty==="ord"){const s=S.m[q.id]||[];q.o.forEach((x,i)=>row(s[i]===x[0],`${i+1}. ${x[1]}`,x[3]));if(q.why)L.push(`<li class="pxw"><span class="small">${q.why}</span></li>`)}
 else{const m=S.m[q.id]||{};q.o.forEach(x=>{const ok=!!m[x[0]]===!!x[2];if(q.ty==="find"){if(ok&&!x[2])return;row(ok,`${x[5]}: ${x[1]}`,(x[2]?"Wrong on the document. ":"This line was right. ")+x[3])}else row(ok,`${x[2]?"Yes":"No"}: ${x[1]}`,x[3])});if(q.why)L.push(`<li class="pxw"><span class="small">${q.why}</span></li>`)}
 return L.join("")}
function pxKey(G){const r={one:{},many:{},n:{},sort:{},ord:{}};G.qs.forEach(q=>{if(q.ty==="one")r.one[q.id]=q.o.reduce((a,x)=>x[2]>a[2]?x:a)[0];else if(q.ty==="many"||q.ty==="find")r.many[q.id]=q.o.filter(x=>x[2]).map(x=>x[0]);else if(q.ty==="sort")r.sort[q.id]=Object.fromEntries(q.o.map(x=>[x[0],x[2]]));else if(q.ty==="ord")r.ord[q.id]=q.o.map(x=>x[0]);else r.n[q.id]=q.ty==="ref"?q.acc[0]:q.ans});return r}

// ---------- the page: do it -> first mark (second go at the misses) -> answers ----------
const PXP={};
function pxRun(k){
 const D=PXP[k],S=p3S(k),G=S.sc,el=$("#v-practise"),re=()=>pxRun(k);window.__pra[k]=()=>pxKey(G);const V=S.st;
 const PG=G.pages,pn=PG?Math.min(S.pg||0,PG.length-1):0,seen=n=>PG?PG.slice(0,n).filter(x=>x[1]).map(x=>`<p class="eyebrow mt">${x[0]}</p>${x[1]}`).join(""):"";
 const job=(open)=>`<${open?"div":"details"} class="card p3ev">${open?`<p class="eyebrow">The job</p>`:`<summary><b>${V===0?"What you know so far":"The job again"}</b></summary>`}<div class="small mt8 pxin">${G.intro}${open?"":seen(V===0?pn:99)}</div></${open?"div":"details"}>`;
 const ref=G.ref||D.ref,notes=ref?`<details class="card pxnt"><summary>${ic("doc")}<b>On your desk: quick reference</b></summary><div class="small mt8">${ref}</div></details>`:"";
 const task=(q,i,extra)=>p3Q(esc(q.q),pxBody(S,q)+(extra||""),"Task "+(i+1));
 let body="";
 if(V===0){const last=!PG||pn===PG.length-1,on=G.qs.filter(q=>!PG||(q.pg||0)===pn);
  body=(PG?`<p class="pxpg">Step ${pn+1} of ${PG.length}: <b>${PG[pn][0]}</b></p>`:"")+job(pn===0)+(PG&&PG[pn][1]?`<div class="card p3ev"><p class="eyebrow">${PG[pn][0]}</p><div class="small mt8 pxin">${PG[pn][1]}</div></div>`:"")+notes+on.map(q=>task(q,G.qs.indexOf(q))).join("")+`<div class="card"><p class="small pxlf" hidden></p>${last?`<button class="btn wide" type="button" data-pxgo="1">Mark it${ic("check")}</button>`:`<button class="btn wide" type="button" data-pxpg="1">Next: ${PG[pn+1][0].toLowerCase()}${ic("arrow")}</button><p class="small mt8">You can't change these answers after this.</p>`}</div>`}
 else{const miss=G.qs.filter(q=>S.f[q.id]<1),h=((st.prh||{})[k]||[]),hist=h.length>1?`<p class="small mt8">Your first-go scores: ${h.map(x=>x+"%").join(", ")}</p>`:"";
  const big=(m)=>`<div class="card pilet"><p class="eyebrow">Results</p>${p3Big(S.sc1,m)}${hist}`;
  if(V===1){body=big(`${G.qs.length-miss.length} of ${G.qs.length} tasks fully right.`)+`<p class="small mt8">Have a second go at the ${miss.length===1?"one":miss.length} below before you look at the answers. Putting your own mistake right is what makes it stick. Your score stays as it is.</p><button class="btn ghost wide mt" type="button" data-pxgo="3">Skip and show the answers</button></div>`+job(0)+notes+miss.map(q=>task(q,G.qs.indexOf(q),pxHint(S,q))).join("")+`<div class="card"><button class="btn wide" type="button" data-pxgo="2">Mark my second go${ic("check")}</button></div>`}
  else{const fixed=miss.filter(q=>pxMark(S,q)>=1).length;
   const li=q=>{const i=G.qs.indexOf(q),now=pxMark(S,q),first=S.f[q.id];return `<section class="card"><p class="eyebrow">Task ${i+1}${first<1?now>=1?" · right on the second go":" · learn this one":""}</p><h2 class="h3">${esc(q.q)}</h2><ul class="nbck mt8">${pxFb(S,q)}</ul></section>`};
   const good=G.qs.filter(q=>!miss.includes(q)),all=miss.length?"":S.sc1===100?"Every task right first time.":"";
   body=big(all||(S.sc1>=80?"Good enough to do it for real.":"Read the notes below, then try a new scenario."))+(miss.length&&V===2?`<p class="small mt8">Second go: you put right ${fixed} of ${miss.length}.</p>`:"")+`</div>`+miss.map(li).join("")+(good.length?`<details class="card pxgd"${miss.length?"":" open"}><summary>${ic("check")}<b>${miss.length?`${good.length} right first time: see why`:"Why each answer is right"}</b></summary></details><div class="pxgl">${good.map(li).join("")}</div>`:"")
   +(G.tips||D.tips?`<div class="card pxtp"><p class="eyebrow">Take away</p><ul class="pxul mt8">${(G.tips||D.tips).map(t=>`<li>${t}</li>`).join("")}</ul></div>`:"")
   +`<div class="card"><button class="btn wide" type="button" data-pxnew="1">${ic("again")}Try a new ${D.nw||"scenario"}</button><p class="small mt"><a href="#learn/${G.les||D.les||D.tk}">${esc(T[G.les||D.les||D.tk])} lesson</a>${D.more||""}</p></div>`}}
 el.innerHTML=p3Top(D.t,`Practical · ${ULAB(D.u-1)} · new ${D.nw||"scenario"} every go`,["Do the job","Put it right","Answers"],V===0?0:V===1?1:2)+body+"</div>";pxWire(el,S,D,re)}
// second go: point at what to look at again without giving the answer
function pxHint(S,q){let t="";if(q.ty==="one")t=S.f[q.id]>0?"Not wrong, but there's a better answer.":S.a[q.id]?"Not this one. Try another.":"You left this blank.";
 else if(q.ty==="num"){const v=S.n[q.id];t=v==null||v===""?"You left this blank.":+v>q.ans?"Too high. Check your working.":"Too low. Check your working."}
 else if(q.ty==="ref")t=S.f[q.id]>0?"Nearly: go one level deeper.":"Not there. Which part of ADR would this rule live in?";
 else if(q.ty==="ord")t="Some steps are out of order.";
 else if(q.ty==="sort"){const m=S.m[q.id]||{},n=q.o.filter(x=>m[x[0]]!==x[2]).length;t=`${n} of ${q.o.length} ${n===1?"is":"are"} in the wrong group or blank.`}
 else{const m=S.m[q.id]||{},a=q.o.filter(x=>x[2]&&!m[x[0]]).length,b=q.o.filter(x=>!x[2]&&m[x[0]]).length;t=[a?`${a} still to find`:"",b?`${b} picked that ${b===1?"is":"are"} fine`:""].filter(Boolean).join(", ");if(q.ty==="many"&&b)t=[a?`${a} still to find`:"",`${b} picked that ${b===1?"doesn't":"don't"} belong`].filter(Boolean).join(", ");t=t.charAt(0).toUpperCase()+t.slice(1)+"."}
 return `<p class="pxh mt8">${ic("info")}<span>${t}</span></p>`}
function pxWire(el,S,D,re){const k=D.k,G=S.sc;
 el.querySelectorAll("[data-pxo]").forEach(b=>b.onclick=()=>{S.a[b.dataset.pxo]=b.dataset.v;b.closest(".fsl").querySelectorAll("[data-pxo]").forEach(x=>x.setAttribute("aria-pressed",x===b))});
 el.querySelectorAll("[data-pxm]").forEach(b=>b.onclick=()=>{const m=S.m[b.dataset.pxm]=S.m[b.dataset.pxm]||{};m[b.dataset.v]=!m[b.dataset.v];b.setAttribute("aria-pressed",!!m[b.dataset.v])});
 el.querySelectorAll("[data-pxs]").forEach(b=>b.onclick=()=>{const m=S.m[b.dataset.pxs]=S.m[b.dataset.pxs]||{};m[b.dataset.i]=b.dataset.v;b.parentElement.querySelectorAll("[data-pxs]").forEach(x=>x.setAttribute("aria-pressed",x===b))});
 el.querySelectorAll("[data-pxs2]").forEach(f=>f.onchange=()=>{const m=S.m[f.dataset.pxs2]=S.m[f.dataset.pxs2]||{};if(f.value)m[f.dataset.i]=f.value;else delete m[f.dataset.i]});
 el.querySelectorAll("[data-pxq]").forEach(b=>b.onclick=()=>{const id=b.dataset.pxq,s=S.m[id]=S.m[id]||[],i=s.indexOf(b.dataset.v);if(i>=0)s.splice(i,1);else s.push(b.dataset.v);b.closest(".fsl").querySelectorAll("[data-pxq]").forEach(x=>{const at=s.indexOf(x.dataset.v);x.setAttribute("aria-pressed",at>=0);x.querySelector(".sqn").textContent=at>=0?at+1:""})});
 el.querySelectorAll("[data-pxn]").forEach(f=>f.oninput=()=>{S.n[f.dataset.pxn]=f.value});
 el.querySelectorAll("[data-pxgo]").forEach(b=>b.onclick=()=>{const t=+b.dataset.pxgo;
  if(t===1){const lp=G.pages?G.pages.length-1:0,bl=G.qs.map((q,i)=>(q.pg||0)===lp&&pxBlank(S,q)?i+1:0).filter(Boolean),n=el.querySelector(".pxlf");if(bl.length&&!S.wb){S.wb=1;n.hidden=false;n.textContent=`Task${bl.length>1?"s":""} ${pxLi(bl)} ${bl.length>1?"aren't":"isn't"} finished. Tap Mark it again to mark it as it is.`;return}
   S.f={};G.qs.forEach(q=>{S.f[q.id]=pxMark(S,q);pxSend(S,q)});S.sc1=p3Score(k,G.qs.map(q=>[S.f[q.id],1]));st.prh=st.prh||{};(st.prh[k]=st.prh[k]||[]).push(S.sc1);st.prh[k]=st.prh[k].slice(-10);save();S.st=G.qs.some(q=>S.f[q.id]<1)?1:2}
  else S.st=t;re();scrollTo(0,0)});
 el.querySelectorAll("[data-pxpg]").forEach(b=>b.onclick=()=>{const pn=S.pg||0,bl=G.qs.map((q,i)=>(q.pg||0)===pn&&pxBlank(S,q)?i+1:0).filter(Boolean),n=el.querySelector(".pxlf");
  if(bl.length&&S.wp!==pn){S.wp=pn;n.hidden=false;n.textContent=`Task${bl.length>1?"s":""} ${pxLi(bl)} ${bl.length>1?"aren't":"isn't"} finished. Tap Next again to move on anyway.`;return}S.pg=pn+1;S.wb=0;re();scrollTo(0,0)});
 el.querySelectorAll("[data-pxnew]").forEach(b=>b.onclick=()=>{P3[k]=p3New(k);re();scrollTo(0,0)});
 const gd=el.querySelector(".pxgd"),gl=el.querySelector(".pxgl");if(gd&&gl){const s=()=>{gl.hidden=!gd.open};gd.addEventListener("toggle",s);s()}}
// put tasks on step n of a paged case: G.pages = [[title, html shown at the start of the step]]
const pxOn=(n,qs)=>{qs.forEach(q=>q.pg=n);return qs};
// ---------- part 2 for the hands-on practicals (prac*.js): "what happens next" decisions dealt from a deck. Part 1 is 70% of the mark, part 2 is 30% ----------
const PXF={},PXFS={};
const pxFollow=(k,les,pool,tips,gen)=>{PXF[k]={les,pool,tips,gen}};
const pxFSc=(k,s)=>{const X=PXFS[k]||(PXFS[k]={});X.s1=s;return Math.round(s*.7+(X.done?X.s2*.3:0))};
function pxF2(k){const F=PXF[k],host=$("#v-practise .stack");if(!F||!host||!location.hash.endsWith("/"+k))return;const X=PXFS[k]||(PXFS[k]={});
 if(!X.S)X.S={a:{},m:{},n:{},ord:{},f:{},sc:{qs:(F.gen?F.gen():[]).concat(pxDraw("f2."+k,F.pool,F.gen?3:4).map((x,i)=>pxSit("f"+i,x)))}};
 const S=X.S,G=S.sc;window.__pra[k+"__2"]=()=>pxKey(G);
 let c=$("#pxf2");if(!c){host.insertAdjacentHTML("beforeend",`<div id="pxf2" class="stack"></div>`);c=$("#pxf2")}
 if(!$("#v-practise .pxp2")){const b=$("#v-practise .big");if(b)b.closest("p").insertAdjacentHTML("afterend",`<p class="small mt8 pxp2">${X.done?`With part 2, your mark is <b>${Math.round(X.s1*.7+X.s2*.3)}%</b>.`:`That's 70% of your mark. The rest is <button type="button" class="linkb" data-pxj>part 2: what happens next</button>.`}</p>`)}
 const j=$("#v-practise [data-pxj]");if(j)j.onclick=()=>c.scrollIntoView({block:"start"});
 if(!X.done){c.innerHTML=`<div class="card p3ev"><p class="eyebrow">Part 2</p><h2 class="h3 mt8">What happens next</h2><p class="small mt8">The job never stops at the paperwork. ${G.qs.length} quick decisions, different every time.</p></div>${G.qs.map((q,i)=>p3Q(esc(q.q),pxBody(S,q),"Decision "+(i+1))).join("")}<div class="card"><button class="btn wide" type="button" data-pxf2>Mark part 2${ic("check")}</button></div>`;
  pxWire(c,S,{k},()=>{});c.querySelector("[data-pxf2]").onclick=()=>{let g=0;G.qs.forEach(q=>{const m=pxMark(S,q);S.f[q.id]=m;g+=m;pxSend(S,q)});X.s2=Math.round(g/G.qs.length*100);X.done=1;const o=$("#v-practise .pxp2");if(o)o.remove();prSave(k,X.s1);pxF2(k);c.scrollIntoView({block:"start"})}}
 else c.innerHTML=`<div class="card pilet"><p class="eyebrow">Part 2</p><p class="mt"><span class="big">${G.qs.filter(q=>S.f[q.id]>=1).length}/${G.qs.length}</span> <span class="small">Overall ${Math.round(X.s1*.7+X.s2*.3)}%: part 1 ${X.s1}%, part 2 ${X.s2}%.</span></p></div>${G.qs.map((q,i)=>`<section class="card"><p class="eyebrow">Decision ${i+1}</p><h2 class="h3">${esc(q.q)}</h2><ul class="nbck mt8">${pxFb(S,q)}</ul></section>`).join("")}<div class="card pxtp"><p class="eyebrow">Take away</p><ul class="pxul mt8">${F.tips.map(t=>`<li>${t}</li>`).join("")}</ul></div><div class="card"><button class="btn wide" type="button" data-pxr>${ic("again")}Try a new scenario</button><p class="small mt"><a href="#learn/${F.les}">${esc(T[F.les])} lesson</a></p></div>`;
 const r=c.querySelector("[data-pxr]");if(r)r.onclick=()=>{const b=$("#prnew,#pire,#hzre,#v-practise [data-p3re]");if(b)b.click();scrollTo(0,0)}}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#prnew,#pire,#hzre,[data-p3re]");if(b)delete PXFS[location.hash.split("/").pop()]},true);
function pxAdd(d){PXP[d.k]=d;if(d.tk)PRTK[d.tk]=d.k;P3G[d.k]=d.gen;PRX.push({k:d.k,tk:d.tk,t:d.t,u:d.u,i:d.i,d:d.d,run:()=>pxRun(d.k)})}

// ---------- drawings: hazard labels and orange plates ----------
const PXSYM={ex:'<path d="M50 14l5 11 11-5-4 12 12 4-12 5 5 11-11-5-6 11-5-11-12 5 5-11-12-5 12-4-5-12 12 5z"/>',
 fl:'<path d="M50 14c3 9 14 13 14 25 0 8-6 13-14 13s-14-5-14-13c0-6 4-9 6-14 2 3 3 5 5 6 3-5 4-10 3-17z"/>',
 cy:'<path d="M27 38h40a6 6 0 0 1 0 12H27a6 6 0 0 1 0-12zM73 41h5v6h-5z"/>',
 sk:'<path d="M50 15c-9 0-15 6-15 13 0 5 2 8 6 10v5h18v-5c4-2 6-5 6-10 0-7-6-13-15-13zm-6 17a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm12 0a4 4 0 1 1 0-8 4 4 0 0 1 0 8zM30 45l40 10-1 4-40-10zM70 45L30 55l1 4 40-10z" fill-rule="evenodd"/>',
 ox:'<path d="M50 12c3 7 11 10 11 19 0 7-5 10-11 10s-11-3-11-10c0-5 3-7 5-11 1 2 2 4 4 5 2-4 3-8 2-13z"/><circle cx="50" cy="47" r="7.5" fill="none" stroke="currentColor" stroke-width="3.5"/>',
 bio:'<g fill="none" stroke="currentColor" stroke-width="4"><circle cx="50" cy="25" r="9"/><circle cx="40" cy="42" r="9"/><circle cx="60" cy="42" r="9"/><circle cx="50" cy="36" r="6" stroke-width="3"/></g>',
 ra:'<path d="M50 34L41 18a18 18 0 0 1 18 0zM46 37l-9 16a18 18 0 0 1-9-16zM54 37h18a18 18 0 0 1-9 16z"/><circle cx="50" cy="36" r="3.4"/>',
 co:'<path d="M26 20l18 8-2 4-18-8zM74 20l-18 8 2 4 18-8zM40 34l3 6h-6zM60 34l3 6h-6zM24 43h24v5H24zM52 45l22-4 3 4-20 9h-8z"/>'};
const PXLAB={"1":["#f39200","#111","ex"],"2.1":["#d7261e","#fff","fl"],"2.2":["#1f9a4b","#fff","cy"],"2.3":["#fff","#111","sk"],"3":["#d7261e","#fff","fl"],"4.1":["rw","#111","fl"],"4.2":["wr","#111","fl"],"4.3":["#1f5fbf","#fff","fl"],"5.1":["#ffd500","#111","ox"],"5.2":["ry","#111","fl"],"6.1":["#fff","#111","sk"],"6.2":["#fff","#111","bio"],"7":["yw","#111","ra"],"8":["wk","#111","co"],"9":["s9","#111",""]};
// c = class, o.hide = leave the class number off
function pxLabel(c,o){o=o||{};const L=PXLAB[c],id="px"+c.replace(".","_"),D='M50 2L98 50 50 98 2 50z';const B={rw:Array.from({length:7},(_,i)=>`<rect x="${7+i*13.5}" y="0" width="6.75" height="100" fill="#d7261e"/>`).join(""),wr:'<rect y="50" width="100" height="50" fill="#d7261e"/>',ry:'<rect width="100" height="50" fill="#d7261e"/><rect y="50" width="100" height="50" fill="#ffd500"/>',yw:'<rect width="100" height="50" fill="#ffd500"/>',wk:'<rect y="50" width="100" height="50" fill="#111"/>',s9:Array.from({length:7},(_,i)=>`<rect x="${11+i*11.6}" y="0" width="5.8" height="50" fill="#111"/>`).join("")};
 const flat=L[0].startsWith("#");const num=c.startsWith("6")?"6":c.startsWith("5")?c:c.split(".")[0],nc=c==="8"?"#fff":L[1];
 return `<svg class="pxlb" viewBox="0 0 100 100" role="img" aria-label="Hazard label${o.hide?"":" class "+c}"><defs><clipPath id="${id}"><path d="${D}"/></clipPath></defs><path d="${D}" fill="${flat?L[0]:"#fff"}"/>${flat?"":`<g clip-path="url(#${id})">${B[L[0]]}</g>`}<path d="${D}" fill="none" stroke="#111" stroke-width="2"/><path d="M50 8L92 50 50 92 8 50z" fill="none" stroke="${flat&&L[1]==="#fff"?"#fff":"#111"}" stroke-width="1.6"/>${L[2]?`<g fill="${c==="5.2"?"#fff":L[1]}" color="${L[1]}" transform="translate(0 6)">${PXSYM[L[2]]}</g>`:""}${o.hide?"":`<text x="50" y="86" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="15" fill="${nc}">${num}</text>`}</svg>`}
const pxPlate=(h,u)=>`<span class="pxpl${h?"":" pl0"}" role="img" aria-label="${h?`Orange plate ${h} over ${u}`:"Plain orange plate"}">${h?`<b>${h}</b><b>${u}</b>`:""}</span>`;
const pxRow=a=>`<div class="pxrw mt8">${a.join("")}</div>`;
const pxFig=(d,t)=>`<figure class="pxfg">${d}<figcaption>${t}</figcaption></figure>`;
