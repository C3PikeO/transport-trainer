// ---------- explainer videos ----------
// Each scene: h (heading), t (template), b (narration, one sentence per beat).
// Every visual element carries the beat index (s) at which it appears, so the picture
// never runs ahead of the voice. Voice: pre-rendered Kokoro MP3s (VAUD timings), else
// the phone's own speech, else timed captions.
Object.assign(P,{
 pause:"M8 5v14M16 5v14",
 vol:"M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12",
 mute:"M4 9v6h4l5 4V5L8 9zM17 9.5l5 5M22 9.5l-5 5",
 cc:"M3 6h18v12H3zM10.5 10.2a2.2 2.2 0 1 0 0 3.6M17.5 10.2a2.2 2.2 0 1 0 0 3.6",
 prev:"M18 6v12l-9-6zM6 6v12",
 next:"M6 6v12l9-6zM18 6v12",
 film:"M4 5h16v14H4zM8 5v14M16 5v14M4 9.5h4M4 14.5h4M16 9.5h4M16 14.5h4",
 idc:"M3 6h18v12H3zM7 10h5M7 14h7M16 10h1.5",
 heart:"M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z",
 again:"M4 12a8 8 0 1 0 2.3-5.7M4 4v4h4"
});

const VID={
lic:{s:[
 {t:"title",h:"Driver licensing and CPC",sub:"What every lorry driver needs",
  chips:[["idc","The right licence category",1],["doc","A valid Driver CPC",2],["heart","An in-date medical",3]],foot:["Checking all three is a core TM duty",4],
  b:["Every lorry driver needs three things.","The right licence category for the vehicle.","A valid Driver CPC.","And an in-date medical.","Checking all three is one of your basic jobs as a transport manager."]},
 {t:"scale",h:"Licence categories",max:32,def:["MAM = the plated weight, fully loaded",1],
  bands:[[3.5,7.5,"C1","3.5 to 7.5 tonnes",2],[3.5,32,"C","Any rigid over 3.5 tonnes",3]],
  marks:[[7.5,"7.5 t","box van",2],[18,"18 t","rigid",3],[26,"26 t","rigid",3],[32,"32 t","rigid",3]],
  b:["Lorry licences are based on maximum authorised mass.","That's the plated weight: the most the vehicle can weigh when fully loaded.","C1 covers 3.5 to 7.5 tonnes.","Category C covers any rigid lorry over 3.5 tonnes."]},
 {t:"vs",h:"Towing a trailer",a:["C or C1","Trailer up to 750 kg","Rigid lorries",0],c:["C+E","Trailer over 750 kg","Artics and drawbars",1],
  b:["With C or C1, any trailer must be 750 kilograms or less.","To drive an artic, or a rigid towing a drawbar trailer, the driver needs C plus E."]},
 {t:"big",h:"Minimum age",n:"21",u:"for category C",note:["18 with Driver CPC, or training for it",1],
  b:["The minimum age for category C is 21.","A driver can start at 18 if they hold the Driver CPC, or are training for it."]},
 {t:"hours",h:"Driver CPC",top:[["Certificate of Professional Competence",0,"sub"],["35 hours every 5 years",1]],
  segs:[[35,"Periodic training","var(--mc)",1]],warn:["No valid Driver CPC: fine up to £1,000",2],
  b:["Driver CPC is the professional qualification on top of the licence.","Drivers must do 35 hours of training every 5 years.","Driving professionally without it can mean a fine of up to £1,000."]},
 {t:"vs",h:"Two types of course",a:["International","At least 7 hours","Card valid in UK and EU",1],c:["National","At least 3½ hours","Card valid in UK only",2,3],warn:["Just one National course = a UK-only card",3],
  b:["There are two types of course.","International courses last at least 7 hours.","National courses can be as short as three and a half hours.","But include even one National course, and the card is valid in the UK only."]},
 {t:"hours",h:"Other training can count",top:[["Out of the 35 hours…",0,"sub"]],
  segs:[[14,"ADR course: up to 14 h","var(--amber)",1],[21,"Driver CPC courses","var(--mc)",3]],chips:[["TM CPC study: up to 7 h",2]],warn:["14 h max from all other courses put together",3,"info"],
  b:["Some other training can count towards the 35 hours.","A dangerous goods course, called ADR, can count for up to 14 hours.","Transport Manager CPC study can count for up to 7.","But no more than 14 hours in total can come from these other courses."]},
 {t:"timeline",h:"D4 medicals",pts:[["Start","first licence",0],["45","",1],["50","",1],["55","",1],["60","",1],["65","then yearly",1,2]],warn:["Late D4 = lorry entitlement lapses",3],
  b:["Lorry drivers need a D4 medical when they first apply for the licence.","Then again at 45, and every 5 years until 65.","From 65, it's every year.","If the medical is late, the lorry entitlement lapses."]},
 {t:"list",h:"Your checks as TM",items:[["Category matches the vehicle",1],["Licence checked about every 3 months",2],["Driver CPC expiry date",3],["D4 medical due date",4]],
  b:["So, as transport manager, you check four things.","The driver's category matches the vehicle they actually drive.","Their licence, about every three months.","Their Driver CPC expiry date.","And their medical due date."]},
 {t:"end",h:"In brief",items:[["C1 3.5–7.5 t · C over 3.5 t · +E for big trailers",1],["Driver CPC: 35 h every 5 years",2],["D4: first licence, 45, every 5 years, yearly from 65",3]],btn:4,
  b:["Quick recap.","C1 is 3.5 to 7.5 tonnes, C is over 3.5, and big trailers need the E.","Driver CPC is 35 hours every 5 years.","D4 medicals are at the first licence, at 45, every 5 years, then yearly from 65.","Now try the lesson to lock it in."]}
]}
};

const vWords=t=>t.split(/\s+/).length;
const vDur=s=>vWords(s.b.join(" "))/2.5+0.3*s.b.length;
function vidMins(k){const t=VID[k].s.reduce((a,s)=>a+vDur(s)+0.6,0)/60;return t<1.25?"1":t<1.75?"1½":t<2.25?"2":t<2.75?"2½":t<3.25?"3":String(Math.round(t))}

const vc=(s,cls,inner,tag="div",ex="")=>`<${tag} class="cue ${cls}" data-s="${s}"${ex}>${inner}</${tag}>`;
function vScene(v){
 const hd=vc(0,"vhd",esc(v.h),"p"),warn=w=>w?vc(w[1],"vwarn"+(w[2]==="info"?" info":""),`${ic(w[2]==="info"?"info":"alert")}<span>${esc(w[0])}</span>`):"";
 switch(v.t){
 case"title":return `<div class="vt">${vc(0,"vk","Explainer","p")}${vc(0,"vh",esc(v.h),"h2")}${vc(0,"vsub",esc(v.sub),"p")}
  <div class="vchips">${v.chips.map(c=>vc(c[2],"vchip",`<span>${ic(c[0])}</span>${esc(c[1])}`)).join("")}</div>${v.foot?vc(v.foot[1],"vtag",esc(v.foot[0])):""}</div>`;
 case"scale":return `<div class="vsc">${hd}${v.def?vc(v.def[1],"vdef",esc(v.def[0])):""}
  ${v.bands.map(b=>vc(b[4],"vrow",`<div class="vrl"><b>${esc(b[2])}</b><small>${esc(b[3])}</small></div><div class="vtrack"><i style="left:${b[0]/v.max*100}%;width:${(b[1]-b[0])/v.max*100}%"></i></div>`)).join("")}
  <div class="vaxis"><span class="z">0</span>${v.marks.map(m=>vc(m[3],"m"+(m[0]>=v.max?" r":""),`<b>${esc(m[1])}</b>${esc(m[2])}`,"span",` style="left:${m[0]/v.max*100}%"`)).join("")}</div></div>`;
 case"vs":{const card=(c,b)=>vc(c[3],"vcard"+(b?" b":""),`<h3>${esc(c[0])}</h3><p>${esc(c[1])}</p>${vc(c[4]??c[3],"vfoot",esc(c[2]),"small")}`);
  return `<div class="vvs-w">${hd}<div class="vvs">${card(v.a)}${card(v.c,1)}</div>${warn(v.warn)}</div>`}
 case"big":return `<div class="vbig">${hd}${vc(0,"n",esc(v.n),"div",` data-count="${esc(v.n)}"`)}${vc(0,"u",esc(v.u))}${v.note?vc(v.note[1],"vnote",esc(v.note[0])):""}</div>`;
 case"hours":{let c=[];v.segs.forEach(s=>{for(let k=0;k<s[0];k++)c.push(`<i class="cue" data-s="${s[3]}" style="--c:${s[2]};--k:${k}"></i>`)});
  return `<div class="vhr">${hd}${v.top.map(t=>vc(t[1],"vbigt"+(t[2]?" "+t[2]:""),esc(t[0]),"p")).join("")}<div class="vcells">${c.join("")}</div>
  <div class="vleg">${v.segs.map(s=>vc(s[3],"",`<i style="background:${s[2]}"></i>${esc(s[1])}`,"span")).join("")}${(v.chips||[]).map(x=>vc(x[1],"",`<i class="ring"></i>${esc(x[0])}`,"span")).join("")}</div>${warn(v.warn)}</div>`}
 case"timeline":return `<div class="vtl">${hd}<div class="vline">${v.pts.map(p=>vc(p[2],"p",`<span class="dot"></span><b>${esc(p[0])}</b>${p[1]?vc(p[3]??p[2],"",esc(p[1]),"small"):"<small>&nbsp;</small>"}`)).join("")}</div>${warn(v.warn)}</div>`;
 case"list":return `<div class="vli">${hd}${v.items.map(t=>vc(t[1],"",`<span>${ic("check")}</span>${esc(t[0])}`)).join("")}</div>`;
 case"end":return `<div class="vli vend">${hd}${v.items.map(t=>vc(t[1],"",`<span>${ic("check")}</span>${esc(t[0])}`)).join("")}
  ${vc(v.btn,"vbtns",`<button class="btn" data-vact="lesson">${ic("play")}Start the lesson</button><button class="btn ghost" data-vact="again">${ic("again")}Watch again</button>`)}</div>`;
 }
 return "";
}

const VS={on:false};
const vCanSpeak=()=>"speechSynthesis" in window&&typeof SpeechSynthesisUtterance!=="undefined";
function vPickVoice(){if(!vCanSpeak())return null;const vs=speechSynthesis.getVoices();if(!vs.length)return null;
 const sc=v=>(/en[-_]GB/i.test(v.lang)?10:/^en/i.test(v.lang)?2:0)+(/premium/i.test(v.name)?4:/enhanced|neural|natural/i.test(v.name)?3:0)+(/daniel|arthur|serena|kate|martha|oliver|google uk english/i.test(v.name)?1:0);
 return vs.slice().sort((a,b)=>sc(b)-sc(a))[0]}
if(vCanSpeak()){try{speechSynthesis.getVoices();speechSynthesis.addEventListener("voiceschanged",()=>{VS.vo=vPickVoice()})}catch(e){}}

function vOpen(k){
 if(!VID[k])return;vStop();
 let voice=true;try{voice=localStorage.getItem("tt_vvoice")!=="0"}catch(e){}
 const aud=typeof VAUD!=="undefined"&&!!VAUD[k];
 Object.assign(VS,{on:true,k,i:0,playing:true,voice:voice&&(aud||vCanSpeak()),cc:true,aud,noaud:false,done:false,cur:-1});
 if(aud&&!VS.au){VS.au=new Audio();VS.au.preload="auto"}
 if(!VS.vo)VS.vo=vPickVoice();
 const mi=PATH.findIndex(p=>p.k.includes(k)),el=document.createElement("div");
 el.className="vid m"+(mi+1);el.id="vid";el.setAttribute("role","dialog");el.setAttribute("aria-label","Explainer: "+T[k]);
 el.innerHTML=`<div class="vtop"><button class="xbtn" id="vx" aria-label="Close explainer">${ic("x")}</button><div class="vseg">${VID[k].s.map((s,j)=>`<button data-j="${j}" aria-label="Scene ${j+1}: ${esc(s.h)}"><i></i></button>`).join("")}</div></div>
 <div class="vstage" id="vstage"></div><p class="vcap" id="vcap" aria-live="polite"></p>
 <div class="vctl"><button id="vvo" aria-label="Voice" aria-pressed="${VS.voice}"${aud||vCanSpeak()?"":" hidden"}>${ic(VS.voice?"vol":"mute")}</button><button id="vprev" aria-label="Previous scene">${ic("prev")}</button><button class="vplay" id="vpp" aria-label="Pause">${ic("pause")}</button><button id="vnext" aria-label="Next scene">${ic("next")}</button><button id="vcc" aria-label="Captions" aria-pressed="true">${ic("cc")}</button></div>`;
 document.body.appendChild(el);document.body.classList.add("vopen");
 el.querySelector("#vx").onclick=vClose;
 el.querySelector("#vprev").onclick=()=>{VS.playing=VS.playing||VS.done;vGo(VS.cur>0&&VS.playing?VS.i:VS.i-1)};
 el.querySelector("#vnext").onclick=()=>vGo(VS.i+1);
 el.querySelector("#vpp").onclick=vToggle;
 el.querySelector("#vstage").onclick=e=>{if(!e.target.closest("button"))vToggle()};
 el.querySelector(".vseg").onclick=e=>{const b=e.target.closest("button");if(b)vGo(+b.dataset.j)};
 el.querySelector("#vvo").onclick=e=>{VS.voice=!VS.voice;try{localStorage.setItem("tt_vvoice",VS.voice?"1":"0")}catch(x){}const b=e.currentTarget;b.setAttribute("aria-pressed",VS.voice);b.innerHTML=ic(VS.voice?"vol":"mute");if(VS.playing)vGo(VS.i)};
 el.querySelector("#vcc").onclick=e=>{VS.cc=!VS.cc;e.currentTarget.setAttribute("aria-pressed",VS.cc);$("#vcap").classList.toggle("off",!VS.cc)};
 el.addEventListener("click",e=>{const a=e.target.closest("[data-vact]");if(!a)return;if(a.dataset.vact==="lesson"){vClose();location.hash="lesson/"+k}else{VS.playing=true;vGo(0)}});
 VS.onrs=()=>vFit();addEventListener("resize",VS.onrs);
 vGo(0);
}
function vStop(){VS.tok=(VS.tok||0)+1;cancelAnimationFrame(VS.raf);clearTimeout(VS.t1);clearTimeout(VS.t2);(VS.tt||[]).forEach(clearTimeout);VS.tt=[];
 if(VS.au){try{VS.au.pause();VS.au.onended=VS.au.onerror=VS.au.onloadedmetadata=null}catch(e){}}
 if(vCanSpeak())try{speechSynthesis.cancel()}catch(e){}}
function vClose(){vStop();VS.on=false;const el=$("#vid");if(el)el.remove();document.body.classList.remove("vopen");if(VS.onrs)removeEventListener("resize",VS.onrs)}
function vBtn(){const b=$("#vpp");if(!b)return;const n=VS.playing?"pause":VS.done?"again":"play";b.innerHTML=ic(n);b.setAttribute("aria-label",VS.playing?"Pause":VS.done?"Watch again":"Play");$("#vid").classList.toggle("paused",!VS.playing)}
function vToggle(){
 if(VS.playing){ // pause where we are
  VS.playing=false;cancelAnimationFrame(VS.raf);clearTimeout(VS.t1);clearTimeout(VS.t2);(VS.tt||[]).forEach(clearTimeout);
  if(VS.mode==="aud"){try{VS.au.pause()}catch(e){}}else{vStop();vCue(99)}
  vBtn();return}
 VS.playing=true;
 if(VS.done){vGo(0);return}
 if(VS.mode==="aud"&&VS.au&&VS.au.currentTime>0&&!VS.au.ended){VS.tok++;const tok=VS.tok;vAudGo(tok);vBtn();return}
 vGo(VS.i);
}
function vFit(){const st=$("#vstage"),inn=st&&st.firstElementChild;if(!inn)return;inn.style.zoom="";inn.style.width="";
 const cs=getComputedStyle(st),ah=st.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom),aw=st.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
 const cw=Math.min(inn.scrollWidth,460),mx=aw>=560?1.4:1,s=Math.floor(Math.min(mx,ah/inn.scrollHeight,aw/cw)*1000)/1000;
 if(s!==1){inn.style.zoom=String(s);inn.style.width=(100/s).toFixed(2)+"%"}}
function vCount(e){const n=parseInt(e.dataset.count,10);if(!n)return;const t0=performance.now(),run=t=>{const p=Math.min(1,(t-t0)/700);e.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(run)};requestAnimationFrame(run)}
function vCue(j){
 const st=$("#vstage"),s=VID[VS.k].s[VS.i];if(!st)return;VS.cur=j;
 st.querySelectorAll(".cue").forEach(e=>{const n=+e.dataset.s,was=e.classList.contains("in");e.classList.toggle("in",n<=j);e.classList.toggle("now",n===j&&j<99&&n>0);if(!was&&n<=j&&e.dataset.count&&j<99)vCount(e)});
 const cap=$("#vcap");if(cap){cap.classList.toggle("all",j>=99);cap.textContent=j>=99?(VS.done?"Finished. Tap a scene to jump back to it.":"Paused. Press play to hear this scene."):(s.b[j]||"")}
}
function vGo(i){
 const V=VID[VS.k];if(!V)return;if(i<0)i=0;if(i>=V.s.length){vEnd();return}
 vStop();VS.i=i;VS.done=false;VS.cur=-1;const s=V.s[i],d=vDur(s),el=$("#vid");if(!el)return;
 el.querySelectorAll(".vseg button").forEach((x,j)=>{x.className=j<i?"d":j===i?"c":"";x.style.setProperty("--dur",d.toFixed(1)+"s")});
 const st=$("#vstage");st.innerHTML=`<div class="vsc-in">${vScene(s)}</div>`;vFit();vBtn();
 if(!VS.playing){VS.mode="";vCue(99);return}
 vCue(0);const tok=VS.tok;
 if(VS.voice&&VS.aud&&!VS.noaud){
  VS.mode="aud";const au=VS.au;au.src=`audio/${VS.k}/${i}.mp3`;
  au.onloadedmetadata=()=>{if(tok===VS.tok&&au.duration)el.querySelectorAll(".vseg button.c").forEach(x=>x.style.setProperty("--dur",au.duration.toFixed(1)+"s"))};
  au.onerror=()=>{if(tok!==VS.tok)return;VS.noaud=true;vGo(VS.i)};
  vAudGo(tok);
 }else if(VS.voice&&vCanSpeak()){
  VS.mode="tts";
  s.b.forEach((x,j)=>{const u=new SpeechSynthesisUtterance(x.replace(/\bTM\b/g,"transport manager"));u.lang="en-GB";if(VS.vo)u.voice=VS.vo;u.onstart=()=>{if(tok===VS.tok)vCue(j)};if(j===s.b.length-1)u.onend=()=>vNext(tok);speechSynthesis.speak(u)});
  VS.t1=setTimeout(()=>vNext(tok),(d*2+4)*1000);
 }else{
  VS.mode="txt";let t=0;const tot=vWords(s.b.join(" "));
  s.b.forEach((x,j)=>{VS.tt.push(setTimeout(()=>{if(tok===VS.tok)vCue(j)},t*1000));t+=vWords(x)/tot*(d-0.3*s.b.length)+0.3});
  VS.t1=setTimeout(()=>vNext(tok),d*1000+400);
 }
}
function vAudGo(tok){
 const au=VS.au,st=VAUD[VS.k][VS.i]||[0];
 au.onended=()=>vNext(tok);
 const p=au.play();if(p&&p.catch)p.catch(()=>{if(tok===VS.tok){VS.playing=false;vBtn()}});
 const loop=()=>{if(tok!==VS.tok||!VS.playing)return;let j=0;st.forEach((t,n)=>{if(au.currentTime+0.06>=t)j=n});if(j!==VS.cur)vCue(j);VS.raf=requestAnimationFrame(loop)};loop();
}
function vNext(tok){if(tok!==VS.tok)return;vCue(99);VS.t2=setTimeout(()=>{if(tok===VS.tok)vGo(VS.i+1)},800)}
function vEnd(){vStop();VS.playing=false;VS.done=true;const el=$("#vid");if(!el)return;el.querySelectorAll(".vseg button").forEach(x=>x.className="d");vCue(99);vBtn()}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-vid]");if(b){e.preventDefault();vOpen(b.dataset.vid)}});
addEventListener("hashchange",()=>{if(VS.on)vClose()});
