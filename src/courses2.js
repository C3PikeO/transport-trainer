// ===================== Cross-course study tools (Dec 2026 audit): per-course quick tests and weak spots, ADR module mock tests, exam dates, course progress =====================
const CRSX=[["tm","Transport Manager CPC","learn/tm"],["neb","NEBOSH General Certificate","learn/neb"],["adr","ADR dangerous goods driver","learn/adr"],["dgsa","DGSA safety adviser","learn/dgsa"],["p2","PRINCE2 Foundation","learn/p2"]].filter(c=>c[0]==="tm"||CUS(c[0]).length);
const CXN=c=>(CRSX.find(x=>x[0]===c)||[0,c])[1];
const CXQ=c=>{if(c==="tm")return TMQ();const ks=new Set(CKEYS(c));return Q.filter(q=>ks.has(q.t))};
function cxQuick(c){session(shuffle(CXQ(c)).slice(0,20),{mode:"quiz",label:CRSS[c]?CRSS[c]+" quick test":"Quick test",back:"learn/"+c,title:"Quick test complete",again:["Go again",()=>cxQuick(c)]})}
function cxWeak(c){let d=shuffle(CXQ(c).filter(q=>!isM(q.id))).sort((a,b)=>((st.q[b.id]||[0,0,0,0])[3])-((st.q[a.id]||[0,0,0,0])[3])).slice(0,20);if(!d.length)d=shuffle(CXQ(c)).slice(0,20);
 session(d,{mode:"quiz",label:CRSS[c]?CRSS[c]+" weak spots":"Weak spots",back:"learn/"+c,title:"Weak spots done",again:["Go again",()=>cxWeak(c)]})}

// ---------- ADR module practice tests ----------
// Training centres set the real papers (Qualifications Scotland/SQA computer-based tests); published guides put core at about 25 to 30 questions, packages 15, tanks 20, with pass marks around 70%.
const ADRM=[
 ["core","Core",["adlaw","adcard","adexm","adsec","adwst","adcls","adplt","addoc","adequ","adload","adtun","ademg"],25,40,18,"The law, your card, exemptions, security, classes, plates, documents, equipment, loading, tunnels and emergencies."],
 ["pkg","Packages",["adpkg","adblk","adexm","adplt","addoc","adequ","adload"],15,25,11,"Packages, labels and marks, bulk and IBCs, small loads, LQ and EQ, documents, equipment and mixed loading."],
 ["tnk","Tanks",["adtnk","adtop","adplt","addoc","adequ","ademg"],20,30,14,"Tank vehicles, tank codes, build and inspection, loading and unloading, plates and emergencies."],
 ["cls","Classes",["adcls","adexp","adgas","adflm","adsol","adox","adtox","adrad","adcor","admis"],25,35,18,"The nine classes: hazards, labels, packing groups and what each class needs on the road."]];
function adrmDeck(m){const per={},pool=shuffle(Q.filter(q=>m[2].includes(q.t))),cap=Math.ceil(m[3]/m[2].length)+1,out=[];
 for(const q of pool){if(out.length>=m[3])break;if((per[q.t]||0)>=cap)continue;per[q.t]=(per[q.t]||0)+1;out.push(q)}
 for(const q of pool){if(out.length>=m[3])break;if(!out.includes(q))out.push(q)}return shuffle(out)}
function adrmRun(i){const m=ADRM[i];session(adrmDeck(m),{mode:"exam",label:"ADR "+m[1]+" practice test",mins:m[4],pass:m[5],passTxt:`Practice pass mark ${m[5]} out of ${m[3]} (about 70%). Your training centre sets the real paper.`,back:"practise/adrm",again:["Sit another",()=>adrmRun(i)]})}
function adrmHome(){const el=$("#v-practise"),ex=st.ex||[];
 el.innerHTML=`${BACK("learn/adr","ADR dangerous goods driver")}<div class="stack mt8">${PHEAD("ADR module practice tests","Timed multiple-choice tests for each module, drawn from the ADR question bank. A different paper every time.")}
 ${ADRM.map((m,i)=>{const s=ex.filter(x=>x.m==="ADR "+m[1]+" practice test"),b=s.length?Math.max(...s.map(x=>x.s)):null;return `<div class="card"><div class="row" style="justify-content:space-between;align-items:center;gap:10px"><h2 class="h3">${esc(m[1])}</h2><span class="tag ${b!=null&&b>=m[5]?"good":""}">${b!=null?`Best ${b} / ${m[3]}`:"Not sat"}</span></div><p class="small mt8">${esc(m[6])}</p><p class="small mt8">${m[3]} questions · ${m[4]} minutes · practice pass mark ${m[5]}</p><button class="btn wide mt" type="button" data-adm="${i}">${ic("play")}Start the ${esc(m[1].toLowerCase())} test</button></div>`}).join("")}
 <div class="card"><h2 class="h3">About the real exams</h2><ul class="small mt8" style="padding-left:18px;line-height:1.6"><li>Each module you train for has its own multiple-choice exam, taken on a computer at the training centre, usually on the last day.</li><li>You get your result straight away. A failed module can be re-sat within 16 weeks without repeating the training.</li><li>Published guides put the core paper at about 25 to 30 questions, packages at 15 and tanks at 20, with pass marks around 70%. Ask your training centre for the exact papers you'll sit.</li></ul><p class="small mt8">These tests are written for this app. They aren't the real papers.</p></div></div>`;
 el.querySelectorAll("[data-adm]").forEach(b=>b.addEventListener("click",()=>adrmRun(+b.dataset.adm)))}

// ---------- Exam dates ----------
const EXDF={adr:"2027-02-26",tm:"2027-04-13"};
const EXDN={tm:"TM CPC exam",neb:"NEBOSH GNC1 exam",adr:"ADR exams (last day of the course)",dgsa:"DGSA exams",p2:"PRINCE2 Foundation exam"};
function exdGet(){let o={};try{o=JSON.parse(localStorage.getItem("tt_exd")||"null")||{}}catch(e){}return Object.assign({},EXDF,o)}
function exdSet(k,v){let o={};try{o=JSON.parse(localStorage.getItem("tt_exd")||"null")||{}}catch(e){}o[k]=v||"";try{localStorage.setItem("tt_exd",JSON.stringify(o))}catch(e){}}
function exdDays(s){if(!s)return null;const d=new Date(s+"T12:00:00");if(isNaN(d))return null;const n=new Date();n.setHours(12,0,0,0);return Math.round((d-n)/86400000)}
function exdCard(){const D=exdGet(),rows=CRSX.map(c=>[c[0],D[c[0]]||"",exdDays(D[c[0]])]),set=rows.filter(r=>r[2]!=null&&r[2]>=0).sort((a,b)=>a[2]-b[2]),uns=rows.filter(r=>r[2]==null||r[2]<0);
 const nx=set[0],fd=s=>new Date(s+"T12:00:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
 return `<section class="card cxexd"><div class="hch"><h2 class="h3">Your exam dates</h2><button class="lnk" type="button" id="cxexe">Edit</button></div>
 ${nx?`<p class="small mt8">Next up: <b>${esc(EXDN[nx[0]])}</b>, ${nx[2]===0?"today":nx[2]===1?"tomorrow":`in ${nx[2]} days`}. <a href="#${CRSX.find(c=>c[0]===nx[0])[2]}">Study it</a></p>`:`<p class="small mt8">Add the dates you've booked to see what's next.</p>`}
 <ul class="cxexl mt8">${set.map(r=>`<li><span>${esc(CXN(r[0]))}</span><span><b>${r[2]===0?"Today":r[2]+" days"}</b><small>${esc(fd(r[1]))}</small></span></li>`).join("")}${uns.map(r=>`<li class="un"><span>${esc(CXN(r[0]))}</span><span><small>${r[0]==="dgsa"?"2027 sittings: 4 Mar, 10 Jun, 9 Sep, 25 Nov":"No date set"}</small></span></li>`).join("")}</ul>
 <div class="cxexf" hidden>${CRSX.map(c=>`<label class="cxexr"><span>${esc(CXN(c[0]))}</span><input type="date" data-exd="${c[0]}" value="${esc(D[c[0]]||"")}"></label>`).join("")}<p class="small">Dates are kept on this device. Clear a date to remove it.</p></div></section>`}
function exdWire(root){const b=root.querySelector("#cxexe");if(!b)return;b.addEventListener("click",()=>{const f=root.querySelector(".cxexf");f.hidden=!f.hidden;b.textContent=f.hidden?"Edit":"Done";if(f.hidden)refreshHome()});
 root.querySelectorAll("[data-exd]").forEach(i=>i.addEventListener("change",()=>exdSet(i.dataset.exd,i.value)))}
function refreshHome(){if(view()==="today")renderToday()}
{const _rT=renderToday;renderToday=function(){_rT.apply(this,arguments);const V=$("#v-today");if(!V||V.querySelector(".cxexd"))return;const hc=V.querySelector(".hcourses");if(!hc)return;hc.insertAdjacentHTML("afterend",exdCard());exdWire(V)}}

// ---------- Course pages: practise row ----------
{const _rL=renderLearn;renderLearn=function(k){_rL(k);if(!["neb","adr","dgsa","p2"].includes(k)||!CUS(k).length)return;const V=$("#v-learn");if(!V||V.querySelector(".cxprac"))return;
 const qs=CXQ(k),w=qs.filter(q=>st.q[q.id]&&!isM(q.id)).length,ph=V.querySelector(".stack > :first-child");
 const html=`<section class="card cxprac"><h2 class="h3">Practise the whole course</h2><p class="small mt8">${qs.length} questions across every topic. Readiness ${readyOf(qs)}%.</p><div class="cxbtns mt"><button class="btn sm" type="button" data-cxq="${k}">${ic("trend")}Quick test</button><button class="btn sm line" type="button" data-cxw="${k}">${ic("target")}Weak spots${w?` (${w})`:""}</button><button class="btn sm line" type="button" data-cxc="${k}">${ic("cards")}Flashcards</button>${k==="adr"?`<a class="btn sm line" href="#practise/adrm">${ic("clock")}Module tests</a>`:""}</div></section>`;
 if(ph)ph.insertAdjacentHTML("afterend",html);else V.querySelector(".stack")?.insertAdjacentHTML("afterbegin",html);
 V.querySelector("[data-cxq]")?.addEventListener("click",()=>cxQuick(k));V.querySelector("[data-cxw]")?.addEventListener("click",()=>cxWeak(k));
 V.querySelector("[data-cxc]")?.addEventListener("click",()=>{cardsTopic=k;location.hash="practise/cards"})}}

// ---------- Practise: ADR tests route and mode card ----------
{const _rP=renderPractise;renderPractise=function(sub){if(sub==="adrm")return adrmHome();_rP(sub);
 const hm=$("#v-practise .hubmodes");if(hm&&ADRU.length&&!hm.querySelector("[data-adrm]"))hm.insertAdjacentHTML("beforeend",`<a class="mode m${ADRU[0]+1}" data-adrm href="#practise/adrm" style="text-decoration:none;color:inherit"><span class="mi">${ic("clock")}</span><span><b>ADR module practice tests</b><span class="small">Timed multiple-choice tests for core, packages, tanks and the classes. A new paper every time.</span><span class="meta" style="display:block">4 tests</span></span></a>`)}}

// ---------- Progress: every course ----------
{const _rPg=renderProgress;renderProgress=function(sub){_rPg(sub);if(sub)return;const V=$("#v-progress"),t=V&&V.querySelector(".tiles");if(!t||V.querySelector(".cxprog"))return;
 const rows=CRSX.map(([c,n,h])=>{const us=c==="tm"?PATH.map((_,i)=>i).filter(i=>CK(i)==="tm"):CUS(c),ks=c==="tm"?TOP:CKEYS(c),done=ks.filter(k=>tInfo(k).base===100).length;return `<li><a href="#${h}"><span class="cxpn">${esc(n)}</span><span class="cxpv"><b>${cPct(us)}%</b><small>${done} of ${ks.length} topics · memory ${readyOf(CXQ(c))}%</small></span></a></li>`}).join("");
 t.insertAdjacentHTML("afterend",`<section class="card cxprog mt"><h2 class="h3">Your courses</h2><p class="small mt8">Course % counts lessons, videos, checks and practicals. Memory is how well you're holding on to the answers.</p><ul class="cxpl mt8">${rows}</ul></section>`)}}
