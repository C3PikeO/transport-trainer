/* Home diary (Mitchell: "a diary of upcoming events and tasks"): your own events and tasks (localStorage tt_diary)
   plus what the app knows is coming: exam dates (tt_exd), DGSA sittings, topic recaps falling due (21 days after
   completion) and the number of revision questions due each day. Next 7 days shown, the rest of 60 days folds away. */
P.dcal="M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z";
P.dplus="M12 5v14M5 12h14";
const DGSIT=["2027-03-04","2027-06-10","2027-09-09","2027-11-25"];
const dyGet=()=>{try{return JSON.parse(localStorage.getItem("tt_diary")||"[]")}catch(e){return []}};
const dySet=a=>{try{localStorage.setItem("tt_diary",JSON.stringify(a))}catch(e){}};
const dyIdx=s=>{const n=exdDays(s);return n==null?null:today()+n};
const dyStr=d=>{const x=dayDate(d);return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,"0")}-${String(x.getDate()).padStart(2,"0")}`};
function dyItems(span){const d0=today(),end=d0+span,out=[],ex=exdGet();
 dyGet().forEach(e=>{const d=dyIdx(e.d);if(d==null)return;if(d<d0&&(e.k!=="task"||e.done))return;out.push({d:Math.max(d,d0),late:d<d0,ty:e.k,t:e.t,id:e.id,done:e.done})});
 CRSX.forEach(c=>{const d=dyIdx(ex[c[0]]);if(d!=null&&d>=d0&&d<=end)out.push({d,ty:"exam",t:EXDN[c[0]],h:"#"+c[2]})});
 if(!ex.dgsa)DGSIT.forEach(s=>{const d=dyIdx(s);if(d!=null&&d>=d0&&d<=end)out.push({d,ty:"sit",t:"DGSA exam sitting (if booked)",h:"#learn/dgsa"})});
 TOPA.forEach(k=>{const l=st.learn[k];if(!l||!l.rc||tInfo(k).base<100)return;const d=Math.max(d0,l.rc+21);if(d<=end)out.push({d,ty:"recap",t:`Recap due: ${T[k]}`,h:"#learn/"+k,k})});
 const by={};Q.forEach(q=>{const e=st.q[q.id];if(!e)return;const d=Math.max(d0,e[1]);if(d<=end)by[d]=(by[d]||0)+1});
 Object.entries(by).forEach(([d,n])=>out.push({d:+d,ty:"rev",t:`${n} revision question${n===1?"":"s"}`,n}));
 const rank={exam:0,sit:1,event:2,task:3,recap:4,rev:5};
 return out.filter(i=>i.d<=end).sort((a,b)=>a.d-b.d||rank[a.ty]-rank[b.ty])}
function dyCard(){const d0=today(),it=dyItems(60),wk=it.filter(i=>i.d<=d0+6),later=it.filter(i=>i.d>d0+6);
 const dlab=d=>d===d0?"Today":d===d0+1?"Tomorrow":dayDate(d).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});
 const ico={exam:"flag",sit:"flag",event:"dcal",task:"check",recap:"rev",rev:"rev"};
 const recapN=(d)=>it.filter(i=>i.d===d&&i.ty==="recap").length;
 const row=i=>{
  if(i.ty==="recap"&&recapN(i.d)>2&&i!==it.find(j=>j.d===i.d&&j.ty==="recap"))return "";
  const t=i.ty==="recap"&&recapN(i.d)>2?`${recapN(i.d)} topic recaps due`:i.t;
  const lead=i.ty==="task"?`<button type="button" class="dytk${i.done?" on":""}" data-dyt="${i.id}" aria-label="${i.done?"Mark not done":"Mark done"}">${i.done?ic("check"):""}</button>`:`<span class="dyi ${i.ty}">${ic(ico[i.ty])}</span>`;
  const body=i.h?`<a class="dyt" href="${i.h}">${esc(t)}</a>`:`<span class="dyt${i.done?" done":""}">${esc(t)}${i.late?` <em>overdue</em>`:""}</span>`;
  const act=i.ty==="rev"&&i.d===d0?`<button type="button" class="lnk" id="dyrev">Start</button>`:i.id?`<button type="button" class="dyx" data-dyx="${i.id}" aria-label="Delete">${ic("x")}</button>`:"";
  return `<li class="dyr">${lead}${body}${act}</li>`};
 const group=a=>{const ds=[...new Set(a.map(i=>i.d))];return ds.map(d=>{const r=a.filter(i=>i.d===d).map(row).join("");return r?`<li class="dyd"><b>${dlab(d)}</b><ul>${r}</ul></li>`:""}).join("")};
 return `<section class="card hdiary"><div class="hch"><h2 class="h3">Diary</h2><button class="lnk" type="button" id="dyadd">${ic("dplus")}Add</button></div>
 <form class="dyf" hidden><div class="dyfr"><input type="text" id="dytx" placeholder="e.g. Book the ADR course" maxlength="80" required><input type="date" id="dydt" value="${dyStr(d0)}" required></div>
 <div class="dyfr"><select id="dyty"><option value="task">Task (tick it off)</option><option value="event">Event</option></select><button class="btn sm" type="submit">Add</button></div></form>
 <ul class="dyl">${wk.length?group(wk):`<li class="small">Nothing in the next 7 days.</li>`}</ul>
 ${later.length?`<details class="hmorel"><summary>Later (next 60 days)</summary><ul class="dyl">${group(later)}</ul></details>`:""}</section>`}
function dyWire(V){const f=V.querySelector(".dyf"),b=V.querySelector("#dyadd");if(!f)return;
 b.addEventListener("click",()=>{f.hidden=!f.hidden;if(!f.hidden)V.querySelector("#dytx").focus()});
 f.addEventListener("submit",e=>{e.preventDefault();const t=V.querySelector("#dytx").value.trim(),d=V.querySelector("#dydt").value,k=V.querySelector("#dyty").value;if(!t||!d)return;
  const a=dyGet();a.push({id:"d"+Date.now().toString(36),d,t,k,done:false});dySet(a);renderToday()});
 V.querySelectorAll("[data-dyt]").forEach(x=>x.addEventListener("click",()=>{const a=dyGet(),e=a.find(y=>y.id===x.dataset.dyt);if(e){e.done=!e.done;dySet(a);renderToday()}}));
 V.querySelectorAll("[data-dyx]").forEach(x=>x.addEventListener("click",()=>{dySet(dyGet().filter(y=>y.id!==x.dataset.dyx));renderToday()}));
 const r=V.querySelector("#dyrev");if(r)r.addEventListener("click",startToday)}
{const _rT=renderToday;renderToday=function(){_rT.apply(this,arguments);const V=$("#v-today");if(!V||V.querySelector(".hdiary"))return;
 const col=V.querySelectorAll(".hcols>.stack")[1];if(!col)return;col.insertAdjacentHTML("afterbegin",dyCard());dyWire(V)}}
