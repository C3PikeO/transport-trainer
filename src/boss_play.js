// ---------- Transport Boss v17c: playtest kit. Local, anonymous stats + a short feedback form + a shareable report ----------
// Nothing leaves the phone unless the player taps Share. Stored in localStorage tt_pt.
const BPTK="tt_pt";
function bPt(){try{return JSON.parse(localStorage.getItem(BPTK)||"null")||{v:1,first:Date.now(),sess:0,ms:0,scr:{},acts:{},dead:0,deadOn:{},rage:0,rageOn:{},blk:{},err:[],fb:[],ask:0}}catch(e){return {v:1,first:Date.now(),sess:0,ms:0,scr:{},acts:{},dead:0,deadOn:{},rage:0,rageOn:{},blk:{},err:[],fb:[],ask:0}}}
let BPT=null,BPTIN=Date.now(),BPTS=false;
function bPtSave(){try{localStorage.setItem(BPTK,JSON.stringify(BPT))}catch(e){}}
const bPtCap=(o,k,n=1,max=40)=>{if(o[k]==null&&Object.keys(o).length>=max)return;o[k]=(o[k]||0)+n};
function bPtScreen(){if(!G)return "Start";if(G.stage==="setup")return "Setup";if(G.ts)return "Office task: "+G.ts.k;if(G.call)return "Phone call";const T={today:"Today",phone:"Phone",office:"Office",fleet:"Fleet",money:"Money",grow:"Grow"}[G.tab]||G.tab;
 if(G.tab==="today")return T+" · "+(G.phase==="plan"?((G.sub&&G.sub.today)||"Yard"):G.phase==="run"?"Live day":G.phase==="report"?"Day report":"Friday close");return T+" · "+((G.sub&&G.sub[G.tab])||"Overview")}
function bPtDesc(el){const c=el.closest("[class]");if(!c)return el.tagName.toLowerCase();const cl=String(c.className.baseVal!=null?c.className.baseVal:c.className).split(/\s+/).filter(Boolean).slice(0,2).join(".");const tx=(el.innerText||el.textContent||"").trim().replace(/\s+/g," ").slice(0,28);return (cl?"."+cl:c.tagName.toLowerCase())+(tx?` "${tx}"`:"")}
if(typeof document!=="undefined"){
 BPT=bPt();
 setInterval(()=>{if(document.hidden||!G||typeof bInGame!=="function")return;const vis=document.querySelector("#v-game:not([hidden])");if(!vis)return;if(!BPTS){BPTS=true;BPT.sess++}if(Date.now()-BPTIN>90000)return;BPT.ms+=2000;bPtCap(BPT.scr,bPtScreen(),2000,60);if(G.day>(BPT.day||0))BPT.day=G.day;if(BPT.ms%20000===0)bPtSave()},2000);
 let taps=[];
 document.addEventListener("pointerdown",e=>{BPTIN=Date.now();if(!document.querySelector("#v-game:not([hidden])"))return;const t=Date.now(),x=e.clientX,y=e.clientY;taps=taps.filter(p=>t-p[0]<900&&Math.hypot(p[1]-x,p[2]-y)<36);taps.push([t,x,y]);
  if(taps.length===3){BPT.rage++;bPtCap(BPT.rageOn,bPtDesc(e.target),1,30);taps=[]}},{passive:true,capture:true});
 document.addEventListener("click",e=>{const g=document.querySelector("#v-game:not([hidden])");if(!g||!g.contains(e.target))return;
  if(!e.target.closest("button,a,input,select,textarea,label,summary,details>summary,[data-a],[role=button],[tabindex],.gsheet,.bmom,.bwb"))
   {const d=bPtDesc(e.target);if(!/^\.(game|gpanel|wrap)\b/.test(d)){BPT.dead++;bPtCap(BPT.deadOn,d,1,40)}}},true);
 addEventListener("keydown",()=>{BPTIN=Date.now()},{passive:true});
 addEventListener("error",e=>{if(BPT.err.length<12)BPT.err.push(String(e.message||e).slice(0,140));bPtSave()});
 addEventListener("pagehide",bPtSave);document.addEventListener("visibilitychange",()=>{if(document.hidden)bPtSave()})}
const _bActPt=bAct;bAct=function(a,v,el){try{if(BPT&&a){bPtCap(BPT.acts,a,1,80);if(a==="startday"&&BPT.firstStart==null)BPT.firstStart=BPT.ms;if(a==="coskip")BPT.guideSkip=1}}catch(e){}return _bActPt(a,v,el)};
const BPTBLK=/^(Answer|You need|Not enough|At your|Check their|No right|Too heavy|You can't|No motor|Buying a rival)/;
const _bToastPt=bToast;bToast=function(t){try{const s=String(t);if(BPT&&BPTBLK.test(s))bPtCap(BPT.blk,s.slice(0,70),1,30)}catch(e){}return _bToastPt(t)};
try{window.__boss.bToast=bToast}catch(e){}

// ----- feedback form: once after day 3 (asked at most twice), and any time from Settings -----
function bPtForm(){if(document.querySelector(".gsheet.bptf"))return;const A={fun:0,easy:0,again:""};
 const el=document.createElement("div");el.className="gsheet bptf";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-labelledby","bptft");
 const scale=(k,lo,hi)=>`<div class="bpts" data-k="${k}" role="radiogroup">${[1,2,3,4,5].map(n=>`<button type="button" role="radio" aria-checked="false" data-n="${n}">${n}</button>`).join("")}</div><div class="bptl"><small>${lo}</small><small>${hi}</small></div>`;
 el.innerHTML=`<div class="gsb"><div class="gsh"><b id="bptft">Help make the game better</b><small>Five quick questions. Your answers stay on this phone until you share them.</small></div>
 <label class="bptq">How fun is it?</label>${scale("fun","Not fun","Really fun")}
 <label class="bptq">How easy is it to understand?</label>${scale("easy","Confusing","Easy")}
 <label class="bptq">Would you play again tomorrow?</label><div class="seg3 bpta">${["Yes","Maybe","No"].map(x=>`<button type="button" data-ag="${x}"><b>${x}</b></button>`).join("")}</div>
 <label class="bptq" for="bptc">What confused you, or where did you get stuck?</label><textarea id="bptc" rows="2" maxlength="600" placeholder="For example: I didn't know how to…"></textarea>
 <label class="bptq" for="bptw">What one thing would you change?</label><textarea id="bptw" rows="2" maxlength="600"></textarea>
 <button type="button" class="btn wide" data-save="1">Save my answers</button><button type="button" class="btn ghost wide" data-x="1">Not now</button></div>`;
 el.addEventListener("click",e=>{const s=e.target.closest(".bpts button");if(s){const k=s.parentElement.dataset.k;A[k]=+s.dataset.n;s.parentElement.querySelectorAll("button").forEach(b=>{const on=+b.dataset.n<=A[k];b.classList.toggle("on",on);b.setAttribute("aria-checked",String(+b.dataset.n===A[k]))});return}
  const g=e.target.closest("[data-ag]");if(g){A.again=g.dataset.ag;el.querySelectorAll("[data-ag]").forEach(b=>b.classList.toggle("on",b===g));return}
  if(e.target===el||e.target.closest("[data-x]")){el.remove();return}
  if(e.target.closest("[data-save]")){const c=el.querySelector("#bptc").value.trim(),w=el.querySelector("#bptw").value.trim();if(!A.fun&&!A.easy&&!A.again&&!c&&!w){el.remove();return}
   BPT.fb.push({at:new Date().toISOString().slice(0,10),day:G?G.day:0,fun:A.fun,easy:A.easy,again:A.again,c,w});BPT.ask=9;bPtSave();el.remove();bSfx("good");bPtReport(true)}});
 document.body.appendChild(el)}
function bPtMaybeAsk(){if(!BPT||!G||G.day<3||G.phase!=="plan"||BPT.ask>=2||(BPT.askDay&&G.day<BPT.askDay)||!bInGame()||document.querySelector(".gsheet,.bmom,.bwb,.flvup,.bspl"))return;
 BPT.ask++;BPT.askDay=G.day+3;bPtSave();bPtForm()}

// ----- the report: readable text, share / copy / download -----
const bPtMin=ms=>ms<60000?Math.round(ms/1000)+" s":Math.round(ms/60000)+" min";
const BPTAN={tab:"Switch tab",step:"Setup: next step",cchk:"Recruit: check a candidate",offer:"Recruit: offer a job",ins:"Choose insurance",lease:"Lease a lorry","lease!":"Lease confirmed",buy:"Buy a lorry","buy!":"Purchase confirmed",new:"Start a new game",help:"Open help",pdrv:"Plan a driver's day",pday:"See a driver's day",qall:"Price all enquiries",qopen:"Price one job",qacc:"Accept an offer",qdec:"Decline a job",assign:"Assign a job",unassign:"Unassign a job",sub:"Subcontract",startday:"Start the day",nextday:"Next day",monday:"Start Monday",callans:"Answer a call",outok:"Close a call result",det:"Open a lorry's details",dgo:"Tap a yard building",ts:"Open an office task",tsx:"Close an office task",settings:"Open settings",coex:"Open the guide",cook:"Guide: got it",coskip:"Skip the guide",spd:"Change speed",skip:"Skip to end of day",pv:"Today / This week",msg:"Read a message",ans:"Answer a message",dlc:"Download driver cards",dlv:"Download vehicle units",acq:"Look at buying a rival",mus:"Music on/off",snd:"Sound on/off",ptrep:"Playtest report",ptfb:"Give feedback",tdgo:"Jump to Jobs / Plan"};
function bPtTop(o,n){return Object.entries(o||{}).sort((a,b)=>b[1]-a[1]).slice(0,n)}
function bPtText(){const P=BPT,F=P.fb,L=[];const lv=(()=>{try{return bLvNow()}catch(e){return "?"}})();
 L.push("TRANSPORT BOSS PLAYTEST REPORT",`Made ${new Date().toISOString().slice(0,16).replace("T"," ")} · first played ${new Date(P.first).toISOString().slice(0,10)}`,"",
 `Played: ${P.sess} session${P.sess===1?"":"s"}, ${bPtMin(P.ms)} active · reached game day ${P.day||0}, level ${lv}`+(G&&G.sea?`, season ${G.sea.n} tier ${bSeaTier(G.sea)}`:""),
 `First "Start the day" after: ${P.firstStart==null?"never started a day":bPtMin(P.firstStart)}`+(P.guideSkip?" · skipped the guide":""),"");
 L.push("WHERE THE TIME WENT");bPtTop(P.scr,8).forEach(([k,v])=>L.push(`  ${k}: ${bPtMin(v)} (${Math.round(v/Math.max(1,P.ms)*100)}%)`));L.push("");
 L.push("MOST USED");bPtTop(P.acts,10).forEach(([k,v])=>L.push(`  ${BPTAN[k]||k}: ${v}`));L.push("");
 L.push("SIGNS OF GETTING STUCK",`  Taps on things that don't respond: ${P.dead}`);bPtTop(P.deadOn,5).forEach(([k,v])=>L.push(`    ${v}× ${k}`));
 L.push(`  Repeated angry taps: ${P.rage}`);bPtTop(P.rageOn,4).forEach(([k,v])=>L.push(`    ${v}× ${k}`));
 const bl=bPtTop(P.blk,6);L.push(`  Blocked actions: ${bl.reduce((a,x)=>a+x[1],0)}`);bl.forEach(([k,v])=>L.push(`    ${v}× ${k}`));
 L.push(`  Errors: ${P.err.length}`);P.err.slice(0,5).forEach(x=>L.push("    "+x));L.push("");
 L.push("FEEDBACK");if(!F.length)L.push("  None given yet.");F.forEach(f=>{L.push(`  ${f.at} (game day ${f.day}): fun ${f.fun||"-"}/5, easy ${f.easy||"-"}/5, play again: ${f.again||"-"}`);if(f.c)L.push(`    Confusing: ${f.c}`);if(f.w)L.push(`    Would change: ${f.w}`)});
 return L.join("\n")}
function bPtReport(thanks){document.querySelectorAll(".gsheet.bptr").forEach(x=>x.remove());const P=BPT,el=document.createElement("div");el.className="gsheet bptr";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");
 const tot=Math.max(1,P.ms),top=bPtTop(P.scr,6),bl=bPtTop(P.blk,3).reduce((a,x)=>a+x[1],0);
 el.innerHTML=`<div class="gsb"><div class="gsh"><b>${thanks?"Thank you!":"Playtest report"}</b><small>${thanks?"Share this report with whoever asked you to test the game. It's anonymous: no name, no save file.":"What this phone has recorded while playing. It never leaves the phone unless you share it."}</small></div>
 <div class="bptg"><div><b>${bPtMin(P.ms)}</b><small>played</small></div><div><b>${P.sess}</b><small>session${P.sess===1?"":"s"}</small></div><div><b>${P.day||0}</b><small>game days</small></div><div><b>${P.dead+P.rage+bl}</b><small>stuck signs</small></div></div>
 <h3 class="gh">Where the time went</h3><div class="bptb">${top.length?top.map(([k,v])=>`<div><span>${esc(k)}</span><i style="--w:${Math.round(v/tot*100)}%"></i><em>${bPtMin(v)}</em></div>`).join(""):`<p class="small muted">Nothing recorded yet.</p>`}</div>
 <details class="jmore"><summary>Full report</summary><pre class="bptx">${esc(bPtText())}</pre></details>
 <button type="button" class="btn wide" data-share="1">${ic("arrow")}Share report</button><div class="bbtns"><button type="button" class="gmini" data-copy="1">${ic("doc")}Copy</button><button type="button" class="gmini" data-dl="1">${ic("doc")}Download</button><button type="button" class="gmini" data-fb="1">${ic("star")}Give feedback</button><button type="button" class="gmini x" data-clr="1">Clear data</button></div>
 <button type="button" class="btn ghost wide" data-x="1">Done</button></div>`;
 el.addEventListener("click",async e=>{if(e.target===el||e.target.closest("[data-x]")){el.remove();return}const txt=bPtText();
  if(e.target.closest("[data-share]")){try{if(navigator.share){await navigator.share({title:"Transport Boss playtest report",text:txt});return}}catch(err){if(err&&err.name==="AbortError")return}try{await navigator.clipboard.writeText(txt);bToast("Report copied. Paste it into a message.")}catch(err){bToast("Couldn't share. Use Download instead.")}return}
  if(e.target.closest("[data-copy]")){try{await navigator.clipboard.writeText(txt);bToast("Report copied.")}catch(err){bToast("Couldn't copy on this phone. Use Download.")}return}
  if(e.target.closest("[data-dl]")){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([txt],{type:"text/plain"}));a.download="transport-boss-playtest.txt";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);return}
  if(e.target.closest("[data-fb]")){el.remove();bPtForm();return}
  if(e.target.closest("[data-clr]")){bConfirm("Clear the playtest data?","Time played, taps and feedback on this phone are deleted. Your game is not affected.","Clear",()=>{BPT={v:1,first:Date.now(),sess:1,ms:0,scr:{},acts:{},dead:0,deadOn:{},rage:0,rageOn:{},blk:{},err:[],fb:[],ask:9};bPtSave();el.remove();bToast("Playtest data cleared.")});return}});
 document.body.appendChild(el)}
const _bActPt2=bActPlus;bActPlus=function(a,v){if(a==="ptfb"){document.querySelectorAll(".gsheet.bset").forEach(x=>x.remove());bPtForm();return 1}if(a==="ptrep"){document.querySelectorAll(".gsheet.bset").forEach(x=>x.remove());bPtReport(false);return 1}return _bActPt2(a,v)};
const _bGrowPt=bGrow;bGrow=function(){const h=_bGrowPt();return h.replace(/(<button type="button" class="gmini" data-a="mus">[\s\S]*?<\/button>)/,`$1<button type="button" class="gmini" data-a="ptfb">${ic("star")}Give feedback</button><button type="button" class="gmini" data-a="ptrep">${ic("chart")}Playtest report</button>`)};
const _bRenPt=bRender;bRender=function(){_bRenPt();if(typeof document==="undefined"||!G)return;setTimeout(bPtMaybeAsk,1200)};
try{Object.assign(window.__boss,{bPtText,bPtForm,bPtReport,bAct})}catch(e){}
