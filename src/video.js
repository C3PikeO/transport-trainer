// ---------- explainer videos ----------
// Scene: t (template), h (heading), b (narration, one sentence per beat), optional f (quiz feedback narration).
// Every visual element is a .cue with data-s = the beat it appears on (data-u = last beat it stays),
// so the picture never runs ahead of the voice. Voice: Kokoro MP3s in audio/<topic>/<scene>.mp3
// (VAUD = sentence start times), else the phone's speech, else timed captions.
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
 again:"M4 12a8 8 0 1 0 2.3-5.7M4 4v4h4",
 user:"M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
 x2:"M6 6l12 12M18 6L6 18"
});

// ---- side-view vehicles (viewBox units; ground at y=46) ----
const VEH={van:58,box:70,r18:92,r26:104,rt:124,dbar:156,artic:138};
function vVeh(kind,u){
 const W=VEH[kind],w=c=>`<circle cx="${c}" cy="40.5" r="5.5" class="wh"/><circle cx="${c}" cy="40.5" r="2" class="hb"/>`,
  box=(x,bw,h)=>`<rect x="${x}" y="${36-h}" width="${bw}" height="${h}" rx="2" class="bd"/>`,
  cab=(x,h=28)=>`<path d="M${x} ${38-h}h15a6 6 0 0 1 6 6v${h-6}h-21z" class="cb"/><rect x="${x+11}" y="${38-h+4}" width="7" height="${Math.round(h*.32)}" rx="1.5" class="wn"/>`,
  ch=(a,b)=>`<rect x="${a}" y="35" width="${b-a}" height="3.5" rx="1" class="cs"/>`,
  rigid=(o,bw,ax)=>ch(o+2,o+bw+22)+box(o+2,bw,32)+cab(o+bw+3)+ax.map(a=>w(o+a)).join("");
 let g="";
 if(kind==="van")g=`<path d="M2 36V14a3 3 0 0 1 3-3h34c3 0 5 1 7 3l8 9c1 1 2 3 2 5v8z" class="bd"/><path d="M38 11c3 0 5 1 7 3l8 9c1 1 2 3 2 5v8H38z" class="cb"/><path d="M41 15h4l6 7H41z" class="wn"/>`+w(13)+w(44);
 if(kind==="box")g=ch(2,68)+box(2,44,28)+cab(47,26)+w(14)+w(58);
 if(kind==="r18")g=rigid(0,66,[16,78]);
 if(kind==="r26")g=rigid(0,78,[14,26,90]);
 if(kind==="rt")g=`<rect x="2" y="20" width="24" height="16" rx="2" class="bd"/><rect x="25" y="33" width="9" height="2.5" class="cs"/>`+w(14)+rigid(32,66,[16,78]);
 if(kind==="dbar")g=ch(2,58)+box(2,56,32)+w(14)+w(44)+`<rect x="57" y="34" width="9" height="2.5" class="cs"/>`+rigid(64,66,[16,78]);
 if(kind==="artic")g=ch(2,104)+box(2,100,34)+w(12)+w(24)+w(36)+ch(84,134)+cab(112,30)+`<rect x="100" y="30" width="12" height="6" rx="1" class="cs"/>`+w(91)+w(102)+w(123);
 return `<svg class="veh" viewBox="0 0 ${W} 48" width="${Math.round(W*u)}" height="${Math.round(48*u)}" aria-hidden="true">${g}</svg>`;
}

const VID={
lic:{s:[
 {t:"title",h:"Driver licensing and CPC",sub:"What every lorry driver needs",
  chips:[["idc","The right licence category",1],["doc","A valid Driver CPC",2],["heart","An in-date medical",3]],foot:["Checking all three is a core TM duty",4],
  b:["Every lorry driver needs three things.","The right licence category for the vehicle.","A valid Driver CPC.","And an in-date medical.","Checking all three is one of your basic jobs as a transport manager."]},
 {t:"weigh",h:"Which licence?",plate:["Plated weight (MAM)","18,000 kg",1],
  rows:[["van","3.5 t","B","car",2],["box","7.5 t","C1","c1",3],["r18","18 t","C","c",4],["r26","26 t","C","c",4]],
  b:["Lorry licences are based on maximum authorised mass.","That's the plated weight: the most the vehicle can weigh when fully loaded.","Up to 3.5 tonnes, a car licence is enough.","C1 covers 3.5 to 7.5 tonnes.","And category C covers any rigid lorry over 3.5 tonnes."]},
 {t:"tow",h:"Towing a trailer",
  rows:[["rt","Trailer up to 750 kg","C","c",0],["artic","Artic","C+E","ce",1],["dbar","Drawbar","C+E","ce",1]],
  b:["With C or C1, any trailer must be 750 kilograms or less.","To drive an artic, or a rigid towing a drawbar trailer, the driver needs C plus E."]},
 {t:"quiz",h:"Quick check",q:"A driver has category C only. Can they drive an artic?",o:[["Yes, as long as it's under 44 t",0],["No, they need C+E",1]],
  b:["Quick check.","A driver has category C only. Can they drive an artic?"],
  f:["No. An artic needs C plus E.","Category C alone only allows a trailer up to 750 kilograms."]},
 {t:"age",h:"Minimum age for category C",from:16,to:26,
  b:["The minimum age for category C is 21.","A driver can start at 18 if they hold the Driver CPC, or are training for it."]},
 {t:"quiz",h:"Quick check",q:"Can an 18-year-old drive a category C lorry?",o:[["Yes, with Driver CPC",1],["No, not until 21",0]],
  b:["Quick check.","Can an 18-year-old drive a category C lorry?"],
  f:["Yes, if they hold the Driver CPC, or are training for it.","Without it, the minimum age is 21."]},
 {t:"cpc",h:"Driver CPC",
  b:["Driver CPC is the professional qualification on top of the licence.","Drivers must do 35 hours of training every 5 years.","Driving professionally without it can mean a fine of up to £1,000."]},
 {t:"stack",h:"Two types of course",
  b:["There are two types of course.","International courses last at least 7 hours.","National courses can be as short as three and a half hours.","Build all 35 hours from International courses, and the card is valid in the UK and the EU.","But include even one National course, and it's valid in the UK only."]},
 {t:"quiz",h:"Quick check",q:"28 hours International + 7 hours National. Where is the card valid?",o:[["UK and EU",0],["UK only",1]],
  b:["Quick check.","A driver does 28 hours of International courses and 7 hours of National. Where is their card valid?"],
  f:["UK only.","Any National course in the 35 hours makes the card valid in the UK only."]},
 {t:"hours",h:"Other training can count",top:[["Out of the 35 hours…",0,"sub"]],
  segs:[[14,"ADR course: up to 14 h","var(--amber)",1],[21,"Driver CPC courses","var(--mc)",3]],chips:[["TM CPC study: up to 7 h",2]],warn:["14 h max from all other courses put together",3,"info"],
  b:["Some other training can count towards the 35 hours.","A dangerous goods course, called ADR, can count for up to 14 hours.","Transport Manager CPC study can count for up to 7.","But no more than 14 hours in total can come from these other courses."]},
 {t:"track",h:"D4 medicals",
  b:["Lorry drivers need a D4 medical when they first apply for the licence.","Then again at 45, and every 5 years until 65.","From 65, it's every year.","If the medical is late, the lorry entitlement lapses."]},
 {t:"list",h:"Your checks as TM",items:[["Category matches the vehicle",1],["Licence checked about every 3 months",2],["Driver CPC expiry date",3],["D4 medical due date",4]],
  b:["So, as transport manager, you check four things.","The driver's category matches the vehicle they actually drive.","Their licence, about every three months.","Their Driver CPC expiry date.","And their medical due date."]},
 {t:"end",h:"In brief",items:[["C1 3.5–7.5 t · C over 3.5 t · +E for big trailers",1],["Driver CPC: 35 h every 5 years",2],["D4: first licence, 45, every 5 years, yearly from 65",3]],btn:4,
  b:["Quick recap.","C1 is 3.5 to 7.5 tonnes, C is over 3.5, and big trailers need the E.","Driver CPC is 35 hours every 5 years.","D4 medicals are at the first licence, at 45, every 5 years, then yearly from 65.","Now test yourself."]}
]}
};

const vWords=t=>t.split(/\s+/).length;
const vDur=s=>vWords(s.b.join(" "))/2.3+0.6*s.b.length;
function vidMins(k){const t=VID[k].s.reduce((a,s)=>a+vDur(s)+1.2+(s.f?vWords(s.f.join(" "))/2.3+5:0),0)/60;return t<1.25?"1":t<1.75?"1½":t<2.25?"2":t<2.75?"2½":t<3.25?"3":t<3.75?"3½":t<4.25?"4":String(Math.round(t))}

const vc=(s,cls,inner,tag="div",ex="")=>`<${tag} class="cue ${cls}" data-s="${s}"${ex}>${inner}</${tag}>`;
const vcu=(s,u,cls,inner,tag="div",ex="")=>vc(s,cls,inner,tag,` data-u="${u}"${ex}`);
const TG={ // tachograph mode symbols
 drive:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.2"/><path d="M12 14.2v6.3M9.9 11.4 3.8 9.6M14.1 11.4l6.1-1.8"/>',
 work:'<path d="M5 20 15 9M19 20 9 9"/><path d="M12.3 6.3l5.4 5.4M6.3 11.7l5.4-5.4" stroke-width="3.4"/>',
 avail:'<rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M4 20 20 4"/>',
 rest:'<path d="M3 19V7M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-8v6"/><circle cx="6.6" cy="11.6" r="1.9"/>'};
const tg=k=>`<svg class="tg" viewBox="0 0 24 24" aria-hidden="true">${TG[k]}</svg>`;
const SEGC={drive:"var(--mc)",work:"var(--amber)",brk:"var(--green)",rest:"var(--rest)",avail:"var(--purple)",gb:"#8b5cf6",owed:"repeating-linear-gradient(135deg,var(--amber) 0 5px,color-mix(in srgb,var(--amber) 35%,var(--card)) 5px 10px)"};
const SEGN={drive:"Driving",work:"Other work",brk:"Break",rest:"Rest",avail:"Availability",gb:"GB driving"};
const hh=h=>String(((Math.round(h*60)/60%24)+24)%24|0).padStart(2,"0")+":"+String(Math.round((h%1+1)%1*60)%60).padStart(2,"0");
function vNotes(v){const n=[];if(v.warn)n.push(v.warn);(v.notes||[]).forEach(x=>n.push(x));
 return n.map(w=>vc(w[1],"vwarn"+(w[2]==="info"?" info":w[2]==="ok"?" good":""),`${ic(w[2]==="info"?"info":w[2]==="ok"?"check":"alert")}<span>${esc(w[0])}</span>`)).join("")}
const VT={
 title:(v)=>`<div class="vt">${vc(0,"vk","Explainer","p")}${vc(0,"vh",esc(v.h),"h2")}${vc(0,"vsub",esc(v.sub),"p")}
  <div class="vchips">${v.chips.map(c=>vc(c[2],"vchip",`<span>${ic(c[0])}</span>${esc(c[1])}`)).join("")}</div>${v.foot?vc(v.foot[1],"vtag",esc(v.foot[0])):""}</div>`,
 weigh:(v,hd)=>`<div class="vwg">${hd}${vc(v.plate[2],"vplate",`<small>${esc(v.plate[0])}</small><b>${esc(v.plate[1])}</b>`)}
  ${v.rows.map(r=>vc(0,"vvrow",`<div class="vvi">${vVeh(r[0],1.75)}</div><b class="vwt">${esc(r[1])}</b>${vc(r[4],"vbadge "+r[3],esc(r[2]),"span")}`)).join("")}</div>`,
 tow:(v,hd)=>`<div class="vwg">${hd}${v.rows.map(r=>vc(r[4],"vvrow slide",`<div class="vvi">${vVeh(r[0],1.45)}<small>${esc(r[1])}</small></div>${vc(r[4],"vbadge "+r[3],esc(r[2]),"span")}`)).join("")}</div>`,
 quiz:(v)=>`<div class="vquiz">${vc(0,"vqk",`${ic("target")}Quick check`,"p")}${vc(1,"vqq",esc(v.q),"h3")}
  <div class="vqo">${v.o.map((o,j)=>vc(1,"",`<button class="vopt" data-vq="${j}">${esc(o[0])}</button>`)).join("")}</div><div class="vqf" id="vqf"></div></div>`,
 age:(v,hd)=>{const p=a=>(a-v.from)/(v.to-v.from)*100,ticks=[];for(let a=v.from;a<=v.to;a++)ticks.push(`<span style="left:${p(a)}%"${a===18||a===21?' class="k"':""}>${a}</span>`);
  return `<div class="vage">${hd}<div class="vagew">${vc(0,"amk",`<b>21</b><small>Category C</small>`,"div",` style="left:${p(21)}%"`)}${vc(1,"amk b",`<b>18</b><small>with Driver CPC</small>`,"div",` style="left:${p(18)}%"`)}
  <div class="vab">${vc(0,"fa","","i",` style="left:${p(21)}%;right:0"`)}${vc(1,"fb","","i",` style="left:${p(18)}%;width:${p(21)-p(18)}%"`)}</div><div class="vat">${ticks.join("")}</div></div><p class="vagel">Driver's age</p></div>`},
 cpc:(v,hd)=>`<div class="vcpc">${hd}
  ${vc(0,"vdqc",`<div class="ph">${ic("user")}</div><div><b>Driver Qualification Card</b><small>On top of the driving licence</small></div>`)}
  <div class="vring cue" data-s="1"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" class="bg"/><circle cx="60" cy="60" r="52" class="fg"/></svg><div class="rc"><b class="cue" data-s="1" data-count="35" data-cdur="2000">35</b><small>hours</small><small>every 5 years</small></div></div>
  ${vNotes({warn:["No valid Driver CPC: fine up to £1,000",2]})}</div>`,
 stack:(v,hd)=>{const blk=j=>`<div class="sb">${j<4?vc(3,"l","7 h","span"):vcu(3,3,"l","7 h","span")+vc(4,"l nat","National","span")}</div>`;
  return `<div class="vstk">${hd}<div class="vtiles">${vc(1,"vtile",`<h3>International</h3><b>7 h</b><small>minimum</small>`)}${vc(2,"vtile b",`<h3>National</h3><b>3½ h</b><small>can be this short</small>`)}</div>
  <div class="vblocks cue" data-s="3"><p>Your 35 hours</p><div class="row">${[0,1,2,3,4].map(blk).join("")}</div></div>
  <div class="vres">${vcu(3,3,"vbadge ce2","Card valid in UK + EU","span")}${vc(4,"vbadge uk","Card valid in UK only","span")}</div></div>`},
 hours:(v,hd)=>{let c=[];v.segs.forEach(s=>{for(let k=0;k<s[0];k++)c.push(`<i class="cue" data-s="${s[3]}" style="--c:${s[2]};--k:${k}"></i>`)});
  return `<div class="vhr">${hd}${v.top.map(t=>vc(t[1],"vbigt"+(t[2]?" "+t[2]:""),esc(t[0]),"p")).join("")}<div class="vcells">${c.join("")}</div>
  <div class="vleg">${v.segs.map(s=>vc(s[3],"",`<i style="background:${s[2]}"></i>${esc(s[1])}`,"span")).join("")}${(v.chips||[]).map(x=>vc(x[1],"",`<i class="ring"></i>${esc(x[0])}`,"span")).join("")}</div>${vNotes(v)}</div>`},
 track:(v,hd)=>{const P2={"1st":0,45:28,50:41,55:54,60:67,65:80},yr=[[66,84],[67,88],[68,92],[69,96],[70,100]],pts=[["1st","First licence",0],[45,"",1],[50,"",1],[55,"",1],[60,"",1],[65,"",1]];
  return `<div class="vtrk">${hd}<div class="vax"><span class="gap"></span><div class="tmk" data-mv='{"0":"0%","1":"80%","2":"100%"}' style="left:0%"><span>${ic("truck")}</span></div>
  ${pts.map(x=>vc(x[2],"td",`<i></i><b>${x[0]==="1st"?"Start":x[0]}</b>${x[1]?`<small>${x[1]}</small>`:""}`,"div",` style="left:${P2[x[0]]}%;--dl:${(x[2]?((P2[x[0]]-20)/60*2.4):0).toFixed(2)}s"`)).join("")}
  ${yr.map((a,j)=>vc(2,"ty","<i></i>","div",` style="left:${a[1]}%;--dl:${(0.4+j*0.15).toFixed(2)}s"`)).join("")}</div>
  ${vc(2,"tyl","Then every year from 65","p")}<p class="vagel">Driver's age</p>${vNotes({warn:["Late D4 = lorry entitlement lapses",3]})}</div>`},
 list:(v,hd)=>`<div class="vli">${hd}${v.items.map(t=>vc(t[1],"",`<span>${ic(t[2]||"check")}</span>${esc(t[0])}`)).join("")}${vNotes(v)}</div>`,
 end:(v,hd)=>`<div class="vli vend">${hd}${v.items.map(t=>vc(t[1],"",`<span>${ic("check")}</span>${esc(t[0])}`)).join("")}
  ${vc(v.btn,"vbtns",`<button class="btn" data-vact="lesson">${typeof FX!=="undefined"&&FX.schw||(st.learn&&st.learn[VS.k]||{}).r?"Carry on":ic("play")+"Start the lesson"}</button><button class="btn ghost" data-vact="again">${ic("again")}Watch again</button>`)}</div>`,
 // ---- new templates ----
 stats:(v,hd)=>{const rw=!v.cols&&(v.rowl||v.tiles.length%2),noI=rw&&!v.tiles.every(t=>t[4]);return `<div class="vst">${hd}<div class="vtl2 n${v.tiles.length}${v.cols?" cols":rw?" rows"+(v.tiles.some(t=>t[0].length>7)?" lng":""):""}">${v.tiles.map(t=>vc(t[2],"t "+(t[3]||"blue"),`${t[4]&&!noI?`<span class="ti">${t[4].startsWith("tg:")?tg(t[4].slice(3)):ic(t[4])}</span>`:""}<b>${esc(t[0])}</b><small>${esc(t[1])}</small>`)).join("")}</div>${vNotes(v)}</div>`},
 vs:(v,hd)=>{const card=(c,b)=>vc(c[3],"vcard"+(b?" b":""),`<h3>${esc(c[0])}</h3><p>${esc(c[1])}</p>${vc(c[4]??c[3],"vfoot",esc(c[2]),"small")}`);
  return `<div class="vvs-w">${hd}<div class="vvs">${card(v.a)}${card(v.c,1)}</div>${vNotes(v)}</div>`},
 icons:(v,hd)=>`<div class="vic">${hd}<div class="vicg">${v.tiles.map(t=>vc(t[3],"it"+(t[4]?" "+t[4]:""),`<span>${tg(t[0])}</span><b>${esc(t[1])}</b>${t[2]?`<small>${esc(t[2])}</small>`:""}`)).join("")}</div>${vNotes(v)}</div>`,
 day:(v,hd)=>{const span=v.to-v.from,x=h=>((h-v.from)/span*100).toFixed(2),step=v.step||(span>30?24:span>12?2:1),types=[];
  v.segs.forEach(s=>{if(!types.find(t=>t[0]===s[2]))types.push([s[2],s[4]]);else{const t=types.find(t=>t[0]===s[2]);t[1]=Math.min(t[1],s[4])}});
  const ticks=[];if(v.ticks)v.ticks.forEach(t=>ticks.push([t[0],t[1]]));else for(let h=Math.ceil(v.from/step)*step;h<=v.to+1e-6;h+=step)ticks.push([h,v.hours?h+" h":hh(h)]);
  return `<div class="vday">${hd}<div class="vdw${v.zones&&v.braces?" hz":""}">
  <div class="vbr">${(v.braces||[]).map(b=>vc(b[3],"br",`<span>${esc(b[2])}</span>`,"div",` style="left:${x(b[0])}%;width:${x(b[1]-b[0]+v.from)}%"`)).join("")}</div>
  <div class="vtr">${(v.zones||[]).map(z=>vc(z[3],"zn",`<span>${esc(z[2])}</span>`,"div",` style="left:${x(z[0])}%;width:${x(z[1]-z[0]+v.from)}%"`)).join("")}
  ${v.segs.map(s=>(s[5]!=null?vcu:(a,u,...r)=>vc(a,...r))(s[4],s[5],"sg"+(s[1]-s[0]<span*0.13?" sm":"")+(s[6]?" "+s[6]:""),`<span>${esc(s[3]||"")}</span>`,"div",` style="left:${x(s[0])}%;width:${x(s[1]-s[0]+v.from)}%;--c:${SEGC[s[2]]}"`)).join("")}
  ${(v.marks||[]).map(m=>vc(m[2],"mk"+(+x(m[0])>70?" r":+x(m[0])<30?" l":""),`<span>${esc(m[1])}</span>`,"div",` style="left:${x(m[0])}%"`)).join("")}</div>
  <div class="vtk">${ticks.map((t,j)=>`<span class="${+x(t[0])<4?"f":+x(t[0])>96?"l":""}" style="left:${x(t[0])}%">${esc(t[1])}</span>`).join("")}</div>${(v.marks||[]).length?'<div class="vmkpad"></div>':""}</div>
  <div class="vleg">${types.filter(t=>!v.nolegend).map(t=>vc(t[1],"",`<i style="background:${SEGC[t[0]]}"></i>${SEGN[t[0]]}`,"span")).join("")}</div>${vNotes(v)}</div>`},
 week:(v,hd)=>{const mx=v.max||11;
  return `<div class="vwk">${hd}<div class="vwb">${v.cap?vc(v.cap[2],"cap",`<span>${esc(v.cap[1])}</span>`,"div",` style="bottom:${v.cap[0]/mx*100}%"`):""}
  ${v.days.map(d=>`<div class="dc">${vc(d[3],"bar"+(d[2]?" "+d[2]:""),d[1]?`<b>${d[1]}</b>`:"","div",` style="height:${d[1]/mx*100}%"`)}<small>${esc(d[0])}</small></div>`).join("")}</div>
  ${v.total?vc(v.total[1],"vtot",esc(v.total[0]),"p"):""}${v.brace?vc(v.brace[1],"wbr",`<span>${esc(v.brace[0])}</span>`):""}${vNotes(v)}</div>`},
 calc:(v,hd)=>`<div class="vcalc">${hd}${v.rows.map(r=>`<div class="cr">${r.map(t=>vc(t[1],"ct"+(t[2]?" "+t[2].split(" ").map(c=>"k"+c).join(" "):""),`<b>${esc(t[0])}</b>${t[3]?`<small>${esc(t[3])}</small>`:""}`,"span")).join("")}</div>`).join("")}${vNotes(v)}</div>`,
 hbars:(v,hd)=>`<div class="vhb">${hd}${v.rows.map(r=>vc(r[3],"hbr",`<div class="hbl"><b>${esc(r[0])}</b>${r[2]?`<small>${esc(r[2])}</small>`:""}</div><div class="hbt">${r[1].map(sg=>vc(sg[3]??r[3],"hbs"+(sg[1]==="owed"?" ow":"")+(r[1].length===1&&((w,t)=>w<t&&330-w>t+8)(sg[0]/v.max*330,(sg[2]||"").length*7.4+22)?" sm":""),`<span>${esc(sg[2]||"")}</span>`,"i",` style="width:${sg[0]/v.max*100}%;--c:${SEGC[sg[1]]||sg[1]}"`)).join("")}</div>`)).join("")}${vNotes(v)}</div>`,
 bridge:(v,hd)=>`<div class="vbrg">${hd}<svg viewBox="0 0 320 180" class="bsvg" aria-hidden="true">
  <rect x="0" y="168" width="320" height="4" class="rd"/>
  <g class="cue lorry" data-s="0">${vVeh("r18",1.5).replace('<svg class="veh"','<svg class="veh" x="22" y="96"')}
   <path d="M14 99v69M10 99h8M10 168h8" class="dim"/><text x="18" y="92" class="dt">${esc(v.lorry)}</text>
   <rect x="120" y="113" width="34" height="14" rx="3" class="ntc"/><text x="137" y="123" class="ntt">${esc(v.lorry)}</text></g>
  <g class="cue" data-s="1"><rect x="232" y="80" width="88" height="24" class="dk"/><rect x="232" y="104" width="14" height="64" class="pl"/><rect x="306" y="104" width="14" height="64" class="pl"/>
   <path d="M224 104v64M220 104h8M220 168h8" class="dim"/></g>
  <g class="cue" data-s="2"><circle cx="276" cy="56" r="21" class="sgw"/><circle cx="276" cy="56" r="17.5" class="sgr"/><text x="276" y="60.5" class="st">${esc(v.sign)}</text></g>
  <g class="cue" data-s="3"><path d="M200 168V130" class="post"/><path d="M200 90l23 38h-46z" class="sgt"/><text x="200" y="121" class="st sm">${esc(v.sign)}</text></g>
  </svg><div class="bkey">${vc(0,"bk",`<i class="h">${esc(v.lorry)}</i>Over 3 m: height shown in the cab`)}${vc(2,"bk",`<i class="c"></i>Red circle: over this height must not pass`)}${vc(3,"bk",`<i class="t"></i>Red triangle: warning of the headroom ahead`)}</div>${vNotes(v)}</div>`,
 flow:(v,hd)=>`<div class="vflow">${hd}${vc(0,"fq",esc(v.q))}<div class="fb2 n${v.br.length}">${v.br.map(b=>vc(b[2],"fbr "+(b[3]||""),`<span class="fl">${esc(b[0])}</span><b>${esc(b[1])}</b>`)).join("")}</div>${vNotes(v)}</div>`
};
function vScene(v){const hd=vc(0,"vhd",esc(v.h),"p");return VT[v.t]?VT[v.t](v,hd):""}

const VS={on:false};
/* voice was rendered at Kokoro speed 0.9, so 1x plays it at 1/0.9 */
const VBASE=0.9,VRATES=[0.9,1,1.1,1.25];
const vRate=()=>{let r=1;try{r=+localStorage.getItem("tt_vrate")||1}catch(e){}return VRATES.includes(r)?r:1};
const vRLab=r=>(r===1?"1":String(r))+"×";
function vRateApply(){const a=VS.au;if(!a)return;const r=vRate()/VBASE;try{a.preservesPitch=true;a.webkitPreservesPitch=true;a.defaultPlaybackRate=r;a.playbackRate=r}catch(e){}}
const vCanSpeak=()=>"speechSynthesis" in window&&typeof SpeechSynthesisUtterance!=="undefined";
function vPickVoice(){if(!vCanSpeak())return null;const vs=speechSynthesis.getVoices();if(!vs.length)return null;
 const sc=v=>(/en[-_]GB/i.test(v.lang)?10:/^en/i.test(v.lang)?2:0)+(/premium/i.test(v.name)?4:/enhanced|neural|natural/i.test(v.name)?3:0)+(/serena|kate|martha|stephanie|libby|sonia|female/i.test(v.name)?2:/google uk english/i.test(v.name)?1:0);
 return vs.slice().sort((a,b)=>sc(b)-sc(a))[0]}
if(vCanSpeak()){try{speechSynthesis.getVoices();speechSynthesis.addEventListener("voiceschanged",()=>{VS.vo=vPickVoice()})}catch(e){}}
const vSay=t=>t.replace(/\bTM\b/g,"transport manager");
const vSrc=i=>`audio/${VS.k}/${i}.mp3`+(typeof VAUDV!=="undefined"&&VAUDV[VS.k]?"?v="+VAUDV[VS.k]:"");
const vTimes=i=>typeof VAUD!=="undefined"&&VAUD[VS.k]?VAUD[VS.k][i]:null;

function vOpen(k){
 if(!VID[k])return;
 {const t=Date.now();if(VS.ok===k&&t-(VS.ot||0)<800)return;VS.ok=k;VS.ot=t}
 vStop();
 let voice=true;try{voice=localStorage.getItem("tt_vvoice")!=="0"}catch(e){}
 const aud=typeof VAUD!=="undefined"&&!!VAUD[k];
 Object.assign(VS,{on:true,k,i:0,playing:true,voice:voice&&(aud||vCanSpeak()),cc:true,aud,noaud:false,done:false,cur:-1,ans:{}});
 if(aud&&!VS.au){VS.au=new Audio();VS.au.preload="auto";const au=VS.au;au.addEventListener("pause",()=>{const t=VS.tok;setTimeout(()=>{if(VS.on&&VS.playing&&VS.mode==="aud"&&t===VS.tok&&au.paused&&!au.ended){VS.playing=false;cancelAnimationFrame(VS.raf);vBtn()}},120)})/* iOS paused it (lock, call): show Play */}vRateApply();
 if(!VS.vo)VS.vo=vPickVoice();
 const mi=PATH.findIndex(p=>p.k.includes(k)),el=document.createElement("div");
 el.className="vid m"+(mi+1);el.id="vid";el.setAttribute("role","dialog");el.setAttribute("aria-label","Explainer: "+T[k]);
 el.innerHTML=`<div class="vtop"><button class="xbtn" id="vx" aria-label="Close explainer">${ic("x")}</button><div class="vseg">${VID[k].s.map((s,j)=>`<button data-j="${j}" aria-label="Scene ${j+1}: ${esc(s.h)}"${s.t==="quiz"?' class="q"':""}><i></i></button>`).join("")}</div><button id="vsp" class="vsp" aria-label="Speed ${vRLab(vRate())}">${vRLab(vRate())}</button>${thmBtn()}</div>
 <div class="vstage" id="vstage"></div><p class="vcap" id="vcap" aria-live="polite"></p>
 <div class="vctl"><button id="vvo" aria-label="Voice" aria-pressed="${VS.voice}"${aud||vCanSpeak()?"":" hidden"}>${ic(VS.voice?"vol":"mute")}</button><button id="vprev" aria-label="Previous scene">${ic("prev")}</button><button class="vplay" id="vpp" aria-label="Pause">${ic("pause")}</button><button id="vnext" aria-label="Next scene">${ic("next")}</button><button id="vcc" aria-label="Captions" aria-pressed="true">${ic("cc")}</button></div>`;
 document.body.appendChild(el);document.body.classList.add("vopen");
 el.querySelector("#vx").onclick=vClose;
 el.querySelector("#vprev").onclick=()=>{const re=VS.cur>0&&VS.playing;VS.playing=true;vGo(re?VS.i:VS.i-1)};
 el.querySelector("#vnext").onclick=()=>{VS.playing=VS.playing||VS.wait;vGo(VS.i+1)};
 el.querySelector("#vpp").onclick=vToggle;
 el.querySelector("#vstage").onclick=e=>{if(!e.target.closest("button"))vToggle()};
 el.querySelector(".vseg").onclick=e=>{const b=e.target.closest("button");if(b)vGo(+b.dataset.j)};
 el.querySelector("#vvo").onclick=e=>{VS.voice=!VS.voice;try{localStorage.setItem("tt_vvoice",VS.voice?"1":"0")}catch(x){}const b=e.currentTarget;b.setAttribute("aria-pressed",VS.voice);b.innerHTML=ic(VS.voice?"vol":"mute");if(VS.playing)vGo(VS.i)};
 el.querySelector("#vsp").onclick=e=>{const r=VRATES[(VRATES.indexOf(vRate())+1)%VRATES.length];try{localStorage.setItem("tt_vrate",String(r))}catch(x){}vRateApply();const b=e.currentTarget;b.textContent=vRLab(r);b.setAttribute("aria-label","Speed "+vRLab(r));};
 el.querySelector("#vcc").onclick=e=>{VS.cc=!VS.cc;e.currentTarget.setAttribute("aria-pressed",VS.cc);$("#vcap").classList.toggle("off",!VS.cc)};
 el.addEventListener("click",e=>{
  const q=e.target.closest("[data-vq]");if(q){vAnswer(+q.dataset.vq);return}
  const a=e.target.closest("[data-vact]");if(!a)return;const act=a.dataset.vact;
  if(act==="lesson"){const g=typeof FX!=="undefined"&&FX.schw;vClose();if(!g)location.hash=((st.learn&&st.learn[k]||{}).r?"learn/":"lesson/")+k}else if(act==="cont"){VS.playing=true;vGo(VS.i+1)}else{VS.playing=true;VS.ans={};vGo(0)}});
 VS.onrs=()=>vFit();addEventListener("resize",VS.onrs);
 vGo(0);
}
function vStop(){VS.tok=(VS.tok||0)+1;VS.wait=false;cancelAnimationFrame(VS.raf);clearTimeout(VS.t1);clearTimeout(VS.t2);(VS.tt||[]).forEach(clearTimeout);VS.tt=[];
 if(VS.au){try{VS.au.pause();VS.au.onended=VS.au.onerror=VS.au.onloadedmetadata=null}catch(e){}}
 if(vCanSpeak())try{speechSynthesis.cancel()}catch(e){}}
function vClose(){if(VS.k&&VID[VS.k]&&VS.i>=VID[VS.k].s.length-1)vMark(VS.k);/* reached the recap scene = watched */vStop();VS.on=false;const el=$("#vid");if(el)el.remove();document.body.classList.remove("vopen");if(VS.onrs)removeEventListener("resize",VS.onrs);const hh=location.hash;if(/^#learn\/[a-z0-9]+$/.test(hh)&&typeof renderLearn==="function")renderLearn(hh.slice(1).split("/")[1]);else if((hh===""||hh==="#today")&&typeof renderToday==="function")renderToday();else if(hh==="#learn"&&typeof renderLearn==="function")renderLearn()}
function vBtn(){const b=$("#vpp");if(!b)return;b.disabled=false;const n=VS.playing?"pause":VS.done?"again":"play";b.innerHTML=ic(n);b.setAttribute("aria-label",VS.playing?"Pause":VS.done?"Watch again":"Play");$("#vid").classList.toggle("paused",!VS.playing)}
function vToggle(){
 if(VS.wait)return;
 if(VS.playing){
  VS.playing=false;cancelAnimationFrame(VS.raf);clearTimeout(VS.t1);clearTimeout(VS.t2);(VS.tt||[]).forEach(clearTimeout);
  if(VS.mode==="aud"){try{VS.au.pause()}catch(e){}}else{vStop();vCue(99)}
  vBtn();return}
 VS.playing=true;
 if(VS.done){VS.ans={};vGo(0);return}
 if(VS.gap){vGo(VS.i+1);return}/* paused between scenes: move on */
 if(VS.fb&&!(VS.mode==="aud"&&VS.au&&VS.au.currentTime>0&&!VS.au.ended)){vGo(VS.i+1);return}
 if(VS.mode==="aud"&&VS.au&&VS.au.currentTime>0&&!VS.au.ended){/* keep the same tok: the scene's done callback holds it */vAudGo(VS.tok,VS.fb?null:vTimes(VS.i));vBtn();return}
 vGo(VS.i);
}
function vFit(){const st=$("#vstage"),inn=st&&st.firstElementChild;if(!inn)return;inn.style.zoom="";inn.style.width="";
 const art=inn.querySelector(":scope>.vart");if(art)art.style.display="none";
 const cs=getComputedStyle(st),ah=st.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom),aw=st.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
 inn.classList.remove("tight");const cw=Math.min(inn.scrollWidth,460),mx=aw>=560?1.4:1;let ch=inn.scrollHeight,s=Math.min(mx,ah/ch,aw/cw);
 /* the picture gets only the height the text leaves free (72 to 210 px), so it never makes the words smaller; if room is short the cards close up a little */
 if(art){const fit=()=>{ch=inn.scrollHeight;const s2=Math.max(1,Math.min(mx,aw/cw,ah/(ch+168)));return[s2,Math.min(210,Math.floor(ah/s2-ch-16))]};let[s2,A]=fit();
  if(A<96){inn.classList.add("tight");[s2,A]=fit()}
  if(A>=72){art.style.display="";art.style.height=A+"px";s=s2;vArtBox(art,aw/s2+16,A)}else{inn.classList.remove("tight");s=Math.min(mx,ah/inn.scrollHeight,aw/cw)}}
 s=Math.floor(s*1000)/1000;
 const put=()=>{inn.style.zoom=s!==1?String(s):"";inn.style.width=s!==1?(100/s).toFixed(2)+"%":"";if(s!==1&&inn.getBoundingClientRect().width>aw+2)inn.style.width="100%"};put();
 /* enlarged words can wrap onto more lines than were measured, so check it really fits: first less zoom, then a lower picture, then smaller */
 const pic=art&&art.style.display!=="none"?art:null;for(let n=0;n<24&&inn.getBoundingClientRect().height>ah+1;n++){const h=pic?parseFloat(pic.style.height):0;if(s>1)s=Math.max(1,Math.floor(s*950)/1000);else if(h>84)pic.style.height=Math.max(80,h-14)+"px";else s=Math.floor(s*960)/1000;put();if(pic)vArtBox(pic,aw/s+16,parseFloat(pic.style.height))}}
function vCount(e){const n=parseInt(e.dataset.count,10);if(!n)return;const t0=performance.now(),dur=+e.dataset.cdur||900,run=t=>{const p=Math.min(1,(t-t0)/dur);e.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(run)};requestAnimationFrame(run)}
/* captions: figures in bold so the eye catches what matters */
const vCapH=t=>`<span>${esc(t).replace(/&#39;/g,"\u2019").replace(/((?:£|€)?\d[\d,.]*\d|(?:£|€)?\d)( ?(?:%|hours?|hrs?|minutes?|days?|weeks?|months?|years?|tonnes?|kilograms?|kg|km|metres?|mph|points?|micrograms|litres?|t|h)\b)?/g,m=>/[.,]$/.test(m)?`<b>${m.slice(0,-1)}</b>${m.slice(-1)}`:`<b>${m}</b>`)}</span>`;
function vCue(j){
 const st=$("#vstage"),s=VID[VS.k].s[VS.i];if(!st)return;VS.cur=j;
 st.querySelectorAll(".cue").forEach(e=>{const n=+e.dataset.s,u=e.dataset.u!=null?+e.dataset.u:1e9,was=e.classList.contains("in"),on=n<=j&&j<=u;
  e.classList.toggle("in",on);e.classList.toggle("now",n===j&&j<99&&n>0);if(!was&&on&&e.dataset.count&&j<99)vCount(e)});
 st.querySelectorAll("[data-mv]").forEach(e=>{const m=JSON.parse(e.dataset.mv);let pos=null;Object.keys(m).forEach(b=>{if(+b<=j)pos=m[b]});if(pos!=null)e.style.left=pos});
 const cap=$("#vcap");if(cap&&!VS.wait&&!VS.fb){cap.classList.toggle("all",j>=99);cap.innerHTML=j>=99?(VS.done?"Finished. Tap a scene at the top to watch it again.":s.t==="quiz"?"Pick an answer.":"Paused. Press play to hear this scene."):vCapH(s.b[j]||"")}
}
function vGo(i){
 const V=VID[VS.k];if(!V)return;if(i<0)i=0;if(i>=V.s.length){vEnd();return}
 vStop();VS.i=i;VS.done=false;VS.cur=-1;VS.fb=false;VS.gap=false;const s=V.s[i],d=vDur(s),el=$("#vid");if(!el)return;
 el.querySelectorAll(".vseg button").forEach((x,j)=>{x.classList.remove("d","c");if(j<i)x.classList.add("d");if(j===i)x.classList.add("c");x.style.setProperty("--dur",d.toFixed(1)+"s")});
 const st=$("#vstage");st.style.visibility="hidden";st.innerHTML=`<div class="vsc-in vk-${s.t}">${vArt(VS.k,i)}${vScene(s)}</div>`;requestAnimationFrame(()=>requestAnimationFrame(()=>{st.style.visibility=""}));vFit();vBtn();
 if(s.t==="quiz"&&VS.ans[i]!=null){vCue(99);vShowFb(i,false);return}
 if(!VS.playing){VS.mode="";vCue(99);return}
 vCue(0);const tok=VS.tok;vSpeak(s.b,vTimes(i),vSrc(i),d,()=>vNext(tok));
}
function vSpeak(sents,times,src,d,done){
 const tok=VS.tok,el=$("#vid");
 if(VS.voice&&VS.aud&&!VS.noaud&&(times||times===false)){
  VS.mode="aud";const au=VS.au;au.src=src;
  au.onloadedmetadata=()=>{if(tok===VS.tok&&au.duration&&el&&times)el.querySelectorAll(".vseg button.c").forEach(x=>x.style.setProperty("--dur",(au.duration/(au.playbackRate||1)).toFixed(1)+"s"))};
  au.onerror=()=>{if(tok!==VS.tok)return;VS.noaud=true;vSpeak(sents,times,src,d,done)};
  VS.onDone=done;vAudGo(tok,times||null);
 }else if(VS.voice&&vCanSpeak()){
  VS.mode="tts";
  sents.forEach((x,j)=>{const u=new SpeechSynthesisUtterance(vSay(x));u.lang="en-GB";u.rate=vRate();if(VS.vo)u.voice=VS.vo;u.onstart=()=>{if(tok===VS.tok&&times!==false)vCue(j)};if(j===sents.length-1)u.onend=()=>{if(tok===VS.tok)done()};speechSynthesis.speak(u)});
  VS.t1=setTimeout(()=>{if(tok===VS.tok)done()},(d*2+5)*1000);
 }else{
  VS.mode="txt";let t=0;const tot=vWords(sents.join(" "));
  sents.forEach((x,j)=>{VS.tt.push(setTimeout(()=>{if(tok===VS.tok&&times!==false)vCue(j)},t*1000));t+=vWords(x)/tot*(d-0.6*sents.length)+0.6});
  VS.t1=setTimeout(()=>{if(tok===VS.tok)done()},d*1000+400);
 }
}
function vAudGo(tok,times){
 const au=VS.au;vRateApply();au.onended=()=>{if(tok===VS.tok&&VS.onDone)VS.onDone()};
 const p=au.play();if(p&&p.catch)p.catch(()=>{if(tok===VS.tok){VS.playing=false;vBtn()}});
 if(!times||!times.length)return;
 const loop=()=>{if(tok!==VS.tok||!VS.playing)return;let j=0;times.forEach((t,n)=>{if(au.currentTime+0.06>=t)j=n});if(j!==VS.cur)vCue(j);VS.raf=requestAnimationFrame(loop)};loop();
}
function vNext(tok){
 if(tok!==VS.tok)return;const s=VID[VS.k].s[VS.i];
 if(s.t==="quiz"&&VS.ans[VS.i]==null){vCue(99);VS.wait=true;const pp=$("#vpp");if(pp)pp.disabled=true;const c=$("#vcap");if(c){c.classList.remove("all");c.textContent="Tap your answer."}return}
 const c=$("#vcap"),t=c?c.innerHTML:"";vCue(99);if(c){c.classList.remove("all");c.innerHTML=t}VS.gap=true;VS.t2=setTimeout(()=>{if(tok===VS.tok)vGo(VS.i+1)},1200);
}
function vAnswer(j){
 const i=VS.i,s=VID[VS.k].s[i];if(!s||s.t!=="quiz"||VS.ans[i]!=null)return;
 vStop();VS.ans[i]=j;VS.playing=true;vCue(99);vShowFb(i,true);
}
function vShowFb(i,speak){
 const s=VID[VS.k].s[i],j=VS.ans[i],ok=!!(s.o[j]&&s.o[j][1]),st=$("#vstage");VS.fb=true;
 st.querySelectorAll(".vopt").forEach((b,n)=>{b.disabled=true;b.classList.toggle("right",s.o[n][1]===1);b.classList.toggle("wrong",n===j&&!ok)});
 const f=$("#vqf");if(f){f.innerHTML=`<p class="vqr ${ok?"ok":"no"}">${ic(ok?"check":"x2")}${ok?"Correct":"Not quite"}</p><p>${esc(s.f.join(" "))}</p><button class="btn" data-vact="cont">Continue${ic("arrow")}</button>`;f.classList.add("in")}
 vFit();const cap=$("#vcap");if(cap){cap.classList.remove("all");cap.textContent=s.f[0]}
 if(!speak){VS.playing=false;vBtn();return}
 vBtn();const tok=VS.tok;
 vSpeak(s.f,false,vSrc(i+"f"),vWords(s.f.join(" "))/2.3+1.5,()=>{if(tok===VS.tok){VS.playing=false;vBtn();if(cap)cap.textContent="Press Continue when you're ready."}});
 if(s.f[1]){const L=s.f[0].length/s.f.join(" ").length,au=VS.au,step=()=>{if(tok!==VS.tok||!cap)return;
  if(VS.mode==="aud"&&au.duration&&au.currentTime>au.duration*L){cap.textContent=s.f[1];return}
  if(VS.mode!=="aud"){VS.tt.push(setTimeout(()=>{if(tok===VS.tok)cap.textContent=s.f[1]},vWords(s.f[0])/2.3*1000+500));return}
  VS.raf=requestAnimationFrame(step)};step()}
}
function vMark(k){try{const w=JSON.parse(localStorage.getItem("tt_vw")||"[]");if(!w.includes(k)){w.push(k);localStorage.setItem("tt_vw",JSON.stringify(w))}}catch(e){}}
function vEnd(){vStop();VS.playing=false;VS.done=true;vMark(VS.k);const el=$("#vid");if(!el)return;el.querySelectorAll(".vseg button").forEach(x=>{x.classList.remove("c");x.classList.add("d")});vCue(99);vBtn()}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-vid]");if(b){e.preventDefault();vOpen(b.dataset.vid)}});
addEventListener("hashchange",()=>{if(VS.on)vClose()});
