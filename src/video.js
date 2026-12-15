// ---------- explainer videos: animated scenes + free on-device voice ----------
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
 {v:{t:"title",h:"Driver licensing and CPC",sub:"Three things every lorry driver needs",chips:[["idc","The right licence category"],["doc","A valid Driver CPC"],["heart","An in-date medical"]]},
  n:"Every lorry driver needs three things. The right licence category for the vehicle. A valid Driver CPC. And an in-date medical. Checking all three is one of your basic jobs as a transport manager."},
 {v:{t:"scale",h:"Licence categories",max:44,bands:[[3.5,7.5,"C1","3.5 to 7.5 tonnes"],[3.5,44,"C","Anything over 3.5 tonnes"]],marks:[[7.5,"7.5 t","box van"],[18,"18 t","rigid"],[26,"26 t","rigid"],[44,"44 t","artic"]]},
  n:"Lorry licences are based on maximum authorised mass. That's the plated weight: the most the vehicle can weigh when fully loaded. C1 covers 3.5 to 7.5 tonnes. Category C covers anything over 3.5 tonnes."},
 {v:{t:"vs",h:"Towing a trailer",a:["C or C1","Trailer up to 750 kg","Rigid lorries"],b:["C+E","Trailer over 750 kg","Artics and drawbars"]},
  n:"With C or C1, any trailer must be 750 kilograms or less. To drive an artic, or a rigid towing a drawbar trailer, the driver needs C plus E."},
 {v:{t:"big",h:"Minimum age",n:"21",u:"for category C",note:"18 with Driver CPC, or training for it"},
  n:"The minimum age for category C is 21. A driver can start at 18 if they hold the Driver CPC, or are training for it."},
 {v:{t:"hours",h:"Driver CPC",big:"35 hours every 5 years",segs:[[35,"Periodic training","var(--mc)"]],note:"No valid Driver CPC: fine up to £1,000"},
  n:"Driver CPC is the professional qualification on top of the licence. Drivers must do 35 hours of training every 5 years. Driving professionally without it can mean a fine of up to £1,000."},
 {v:{t:"vs",h:"Two types of course",a:["International","At least 7 hours","Card valid in UK and EU"],b:["National","At least 3½ hours","Makes the card UK only"]},
  n:"There are two types of course. International courses last at least 7 hours. National courses can be as short as three and a half hours. But include even one National course, and the card is valid in the UK only."},
 {v:{t:"hours",h:"Other training can count",big:"Up to 14 hours from other courses",segs:[[14,"ADR course: up to 14 h","var(--amber)"],[21,"Driver CPC courses","var(--mc)"]],note:"TM CPC study: up to 7 h · 14 h max from all of these"},
  n:"Some other training counts too. Up to 14 hours of an ADR dangerous goods course, and up to 7 hours of Transport Manager CPC study. But no more than 14 hours in total can come from these other courses."},
 {v:{t:"timeline",h:"D4 medicals",pts:[["Start","first licence"],["45",""],["50",""],["55",""],["60",""],["65","then yearly"]]},
  n:"Lorry drivers need a D4 medical when they first apply. Then again at 45, every 5 years until 65, and every year after that. If the medical is late, the lorry entitlement lapses."},
 {v:{t:"list",h:"Your job as TM",items:["Category matches the vehicle","Licence checked about every 3 months","Driver CPC expiry tracked","D4 medical dates tracked"]},
  n:"So, as transport manager: check each driver's category matches the vehicle they actually drive. Check licences regularly, about every three months. And track every Driver CPC and medical expiry date."},
 {v:{t:"end",h:"That's the overview",sub:"Now work through the lesson and quick checks"},
  n:"That's the overview. Now work through the lesson and the quick checks to lock it in."}
]}
};

const vWords=t=>t.split(/\s+/).length;
const vDur=s=>vWords(s.n)/2.5+0.6;
function vidMins(k){const t=VID[k].s.reduce((a,s)=>a+vDur(s)+0.7,0)/60;return t<1.25?"1":t<1.75?"1½":t<2.25?"2":t<2.75?"2½":String(Math.round(t))}

function vScene(v,d){
 const D=(j,n,f=0.7)=>`--dl:${(0.2+j*(d*f)/Math.max(1,n)).toFixed(2)}s`;
 const hd=`<p class="vhd va" style="--dl:0s">${esc(v.h)}</p>`;
 switch(v.t){
 case"title":return `<div class="vt"><p class="vk va" style="--dl:.1s">Explainer</p><h2 class="vh va" style="--dl:.25s">${esc(v.h)}</h2><p class="vsub va" style="--dl:.45s">${esc(v.sub)}</p><div class="vchips">${v.chips.map((c,j)=>`<div class="vchip va" style="${D(j+1,v.chips.length+1)}"><span>${ic(c[0])}</span>${esc(c[1])}</div>`).join("")}</div></div>`;
 case"scale":return `<div class="vsc">${hd}${v.bands.map((b,j)=>`<div class="vrow va" style="${D(j+1,v.bands.length+1)}"><div class="vrl"><b>${esc(b[2])}</b><small>${esc(b[3])}</small></div><div class="vtrack"><i style="left:${b[0]/v.max*100}%;width:${(b[1]-b[0])/v.max*100}%;${D(j+1,v.bands.length+1)}"></i></div></div>`).join("")}
  <div class="vaxis va" style="--dl:.4s">${v.marks.map((m,j)=>`<span class="m${m[0]>=v.max?" r":""}" style="left:${m[0]/v.max*100}%"><b>${esc(m[1])}</b>${esc(m[2])}</span>`).join("")}</div></div>`;
 case"vs":return `<div class="vvs-w">${hd}<div class="vvs">${[v.a,v.b].map((c,j)=>`<div class="vcard${j?" b":""} va" style="${D(j+0.5,2,0.6)}"><h3>${esc(c[0])}</h3><p>${esc(c[1])}</p><small>${esc(c[2])}</small></div>`).join("")}</div></div>`;
 case"big":return `<div class="vbig">${hd}<div class="n va" style="--dl:.3s">${esc(v.n)}</div><div class="u va" style="--dl:.5s">${esc(v.u)}</div><div class="vnote va" style="${D(1,1,0.55)}">${esc(v.note)}</div></div>`;
 case"hours":{let cells=[],c=0;v.segs.forEach(s=>{for(let i=0;i<s[0];i++)cells.push(`<i style="--c:${s[2]};--dl:${(0.5+c++*0.045).toFixed(2)}s"></i>`)});
  return `<div class="vhr">${hd}<p class="vbigt va" style="--dl:.2s">${esc(v.big)}</p><div class="vcells">${cells.join("")}</div><div class="vleg">${v.segs.map((s,j)=>`<span class="va" style="--dl:${(0.6+j*0.5).toFixed(2)}s"><i style="background:${s[2]}"></i>${esc(s[1])}</span>`).join("")}</div><p class="vnote va" style="${D(1,1,0.6)}">${esc(v.note)}</p></div>`}
 case"timeline":return `<div class="vtl">${hd}<div class="vline">${v.pts.map((p,j)=>`<div class="p va" style="${D(j,v.pts.length)}"><span class="dot"></span><b>${esc(p[0])}</b><small>${esc(p[1])}</small></div>`).join("")}</div></div>`;
 case"list":return `<div class="vli">${hd}${v.items.map((t,j)=>`<div class="va" style="${D(j+0.5,v.items.length)}"><span>${ic("check")}</span>${esc(t)}</div>`).join("")}</div>`;
 case"end":return `<div class="vt"><span class="vok va" style="--dl:.1s">${ic("check")}</span><h2 class="vh va" style="--dl:.3s">${esc(v.h)}</h2><p class="vsub va" style="--dl:.5s">${esc(v.sub)}</p></div>`;
 }
 return "";
}

const VS={on:false};
const vCanSpeak=()=>"speechSynthesis" in window&&typeof SpeechSynthesisUtterance!=="undefined";
function vPickVoice(){if(!vCanSpeak())return null;const vs=speechSynthesis.getVoices();if(!vs.length)return null;
 const sc=v=>(/en[-_]GB/i.test(v.lang)?10:/^en/i.test(v.lang)?2:0)+(/premium/i.test(v.name)?4:/enhanced|neural|natural/i.test(v.name)?3:0)+(/daniel|arthur|serena|kate|martha|oliver|google uk english/i.test(v.name)?1:0);
 return vs.slice().sort((a,b)=>sc(b)-sc(a))[0]}
if(vCanSpeak()){try{speechSynthesis.getVoices();speechSynthesis.addEventListener("voiceschanged",()=>{VS.voice=vPickVoice()})}catch(e){}}

function vOpen(k){
 if(!VID[k])return;vStop();
 let voice=true;try{voice=localStorage.getItem("tt_vvoice")!=="0"}catch(e){}
 const hasAud=typeof VAUD!=="undefined"&&!!VAUD[k];
 Object.assign(VS,{on:true,k,i:0,playing:true,voice:voice&&(hasAud||vCanSpeak()),cc:true,tok:0,aud:hasAud});
 if(hasAud){VS.au=VS.au||new Audio();VS.au.preload="auto";try{VS.au.play().catch(()=>{})}catch(e){}}
 VS.voice&&(VS.vo=VS.voice&&vPickVoice());
 const el=document.createElement("div");const mi=PATH.findIndex(p=>p.k.includes(k));el.className="vid m"+(mi+1);el.id="vid";el.setAttribute("role","dialog");el.setAttribute("aria-label","Explainer: "+T[k]);
 el.innerHTML=`<div class="vtop"><button class="xbtn" id="vx" aria-label="Close explainer">${ic("x")}</button><div class="vseg">${VID[k].s.map(()=>"<i></i>").join("")}</div></div>
 <div class="vstage" id="vstage"></div><div class="vcap" id="vcap" aria-live="polite"></div>
 <div class="vctl"><button id="vvo" aria-label="Voice" aria-pressed="${VS.voice}"${hasAud||vCanSpeak()?"":" hidden"}>${ic(VS.voice?"vol":"mute")}</button><button id="vprev" aria-label="Previous scene">${ic("prev")}</button><button class="vplay" id="vpp" aria-label="Pause">${ic("pause")}</button><button id="vnext" aria-label="Next scene">${ic("next")}</button><button id="vcc" aria-label="Captions" aria-pressed="true">${ic("cc")}</button></div>`;
 document.body.appendChild(el);document.body.classList.add("vopen");
 el.querySelector("#vx").onclick=vClose;
 el.querySelector("#vprev").onclick=()=>vGo(VS.i-1);
 el.querySelector("#vnext").onclick=()=>vGo(VS.i+1);
 el.querySelector("#vpp").onclick=()=>{if(VS.playing)vPause();else{VS.playing=true;vGo(VS.done?0:VS.i)}};
 el.querySelector("#vvo").onclick=e=>{VS.voice=!VS.voice;try{localStorage.setItem("tt_vvoice",VS.voice?"1":"0")}catch(x){}const b=e.currentTarget;b.setAttribute("aria-pressed",VS.voice);b.innerHTML=ic(VS.voice?"vol":"mute");if(VS.voice&&!VS.vo)VS.vo=vPickVoice();if(VS.playing)vGo(VS.i)};
 el.querySelector("#vcc").onclick=e=>{VS.cc=!VS.cc;e.currentTarget.setAttribute("aria-pressed",VS.cc);$("#vcap").classList.toggle("off",!VS.cc)};
 vGo(0);
}
function vStop(){VS.tok=(VS.tok||0)+1;if(VS.au){try{VS.au.pause();VS.au.onended=VS.au.ontimeupdate=VS.au.onerror=null}catch(e){}}clearTimeout(VS.t1);clearTimeout(VS.t2);(VS.tt||[]).forEach(clearTimeout);VS.tt=[];if(vCanSpeak())try{speechSynthesis.cancel()}catch(e){}}
function vClose(){vStop();VS.on=false;const el=$("#vid");if(el)el.remove();document.body.classList.remove("vopen")}
function vPause(){vStop();VS.playing=false;const el=$("#vid");if(!el)return;el.classList.add("paused");const b=$("#vpp");b.innerHTML=ic("play");b.setAttribute("aria-label","Play")}
function vGo(i){
 const V=VID[VS.k];if(!V||i<0)return;if(i>=V.s.length){vEnd();return}
 vStop();VS.i=i;VS.done=false;const s=V.s[i],d=vDur(s),el=$("#vid");if(!el)return;
 el.classList.toggle("paused",!VS.playing);el.classList.toggle("still",!VS.playing);
 const b=$("#vpp");b.innerHTML=ic(VS.playing?"pause":"play");b.setAttribute("aria-label",VS.playing?"Pause":"Play");
 el.querySelectorAll(".vseg i").forEach((x,j)=>{x.className=j<i?"d":j===i?"c":"";x.style.setProperty("--dur",d.toFixed(1)+"s")});
 const st=$("#vstage");st.innerHTML=`<div class="vsc-in">${vScene(s.v,d)}</div>`;
 const sents=s.n.replace(/([.!?])\s+/g,"$1\u0001").split("\u0001").map(x=>x.trim()).filter(Boolean);
 $("#vcap").innerHTML=sents.map((x,j)=>`<span data-j="${j}">${esc(x)}</span>`).join(" ");
 if(!VS.playing)return;
 const tok=VS.tok,hl=j=>{if(tok!==VS.tok)return;$("#vcap").querySelectorAll("span").forEach(x=>x.classList.toggle("on",+x.dataset.j===j))},
  nx=()=>{if(tok!==VS.tok)return;VS.t2=setTimeout(()=>{if(tok===VS.tok)vGo(VS.i+1)},700)};
 if(VS.voice&&VS.aud&&VS.au&&!VS.noaud){
  const au=VS.au,st=VAUD[VS.k][i]||[0];au.src=`audio/${VS.k}/${i}.mp3`;
  au.ontimeupdate=()=>{if(tok!==VS.tok)return;let j=0;st.forEach((t,n)=>{if(au.currentTime+0.05>=t)j=n});hl(j)};
  au.onended=nx;au.onerror=()=>{if(tok!==VS.tok)return;VS.noaud=true;vGo(VS.i)};
  au.onloadedmetadata=()=>{if(tok===VS.tok&&au.duration)el.querySelectorAll(".vseg i.c").forEach(x=>x.style.setProperty("--dur",au.duration.toFixed(1)+"s"))};
  hl(0);const p=au.play();if(p&&p.catch)p.catch(()=>{if(tok===VS.tok)vPause()});VS.t1=setTimeout(nx,(d*2.5+8)*1000);
 }else if(VS.voice&&vCanSpeak()){
  sents.forEach((x,j)=>{const u=new SpeechSynthesisUtterance(x);u.lang="en-GB";if(VS.vo)u.voice=VS.vo;u.rate=1;u.onstart=()=>hl(j);if(j===sents.length-1)u.onend=nx;speechSynthesis.speak(u)});
  hl(0);VS.t1=setTimeout(nx,(d*1.8+3)*1000);
 }else{
  let t=0;const tot=vWords(s.n);sents.forEach((x,j)=>{VS.tt.push(setTimeout(()=>hl(j),t*1000));t+=vWords(x)/tot*d});
  VS.t1=setTimeout(nx,d*1000+300);
 }
}
function vEnd(){vStop();VS.playing=false;VS.done=true;const el=$("#vid");if(!el)return;el.classList.add("paused","still");el.querySelectorAll(".vseg i").forEach(x=>x.className="d");const b=$("#vpp");b.innerHTML=ic("again");b.setAttribute("aria-label","Watch again")}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-vid]");if(b){e.preventDefault();vOpen(b.dataset.vid)}});
addEventListener("hashchange",()=>{if(VS.on)vClose()});
