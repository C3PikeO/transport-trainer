// ===== Game v12: the live day (map first), compact missions, depot animation =====
// Loaded after boss_art. Wrappers only; the engine is untouched.

// ---------- map: smooth coast, real road network, towns, lorries with faces ----------
const bSmoothPath=pts=>{const n=pts.length,P=i=>pts[(i+n)%n];let d=`M${P(0)[0]} ${-P(0)[1]}`;
 for(let i=0;i<n;i++){const p0=P(i-1),p1=P(i),p2=P(i+1),p3=P(i+2),c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];
  d+=`C${c1[0].toFixed(1)} ${(-c1[1]).toFixed(1)} ${c2[0].toFixed(1)} ${(-c2[1]).toFixed(1)} ${p2[0]} ${-p2[1]}`}return d+"Z"};
let BCOAST=null;const bCoast=()=>BCOAST||(BCOAST=bSmoothPath(BGB));
const BBIG=new Set(["BHM","MAN","LON","BRI","LDS","GLA","CAR","SOU","EXE","NOR","FXT","DOV"]);
const BMST={drive:"#0a62c9",work:"#c77700",brk:"#18794e",avail:"#6b4fd8",rest:"#8a929c"};
function bMapView(){const pts=[bNode(G.oc.k)];(G.trips||[]).forEach(tr=>tr.tasks.forEach(k=>{if(k.from&&k.to&&k.from!==k.to)bRte(k.from,k.to).p.forEach(n=>pts.push(bNode(n)));else if(k.to&&BPL[k.to])pts.push(bNode(k.to))}));
 if(G.mz==="uk"||pts.length<2&&G.mz!=="fit")return {x:118,y:-718,w:564,h:724,uk:1};
 let x0=Math.min(...pts.map(p=>p[0])),x1=Math.max(...pts.map(p=>p[0])),y0=Math.min(...pts.map(p=>p[1])),y1=Math.max(...pts.map(p=>p[1]));
 let w=Math.max(90,x1-x0),h=Math.max(70,y1-y0);const pad=Math.max(w,h)*.16+10;w+=pad*2;h+=pad*2;const cx=(x0+x1)/2,cy=(y0+y1)/2;
 if(w/h>4/3)h=w*3/4;else w=h*4/3;return {x:cx-w/2,y:-(cy+h/2),w,h}}
function bMapSvg(o={}){const V=o.view||bMapView(),k=V.w/300,trips=o.trips||G.trips||[],peak=G.phase==="run"&&bPeak(G.t),sel=BDET;
 const inV=(x,y,m=0)=>x>=V.x-m&&x<=V.x+V.w+m&&-y>=V.y-m&&-y<=V.y+V.h+m;
 const roads=["U","A","D","M"].map(ty=>BRL.filter(l=>l[3]===ty).map(l=>{const a=bNode(l[0]),b=bNode(l[1]);if(!a||!b)return "";if(!inV(a[0],a[1],V.w*.5)&&!inV(b[0],b[1],V.w*.5))return "";
  const jam=peak&&l[4];const w=(ty==="M"?2.6:ty==="D"?1.9:ty==="A"?1.5:1.2)*k;const col=jam?"#e0962f":ty==="M"?"#5b8ee6":ty==="D"?"#8fbf8c":ty==="A"?"#b4c8a8":"#c3c9d1";
  return (ty==="M"?`<line x1="${a[0]}" y1="${-a[1]}" x2="${b[0]}" y2="${-b[1]}" stroke="#fff" stroke-width="${(w+1.6*k).toFixed(2)}" stroke-linecap="round"/>`:"")+`<line x1="${a[0]}" y1="${-a[1]}" x2="${b[0]}" y2="${-b[1]}" stroke="${col}" stroke-width="${w.toFixed(2)}" stroke-linecap="round"/>`}).join("")).join("");
 const used=new Set([G.oc.k]);trips.forEach(tr=>tr.tasks.forEach(t=>{if(t.from)used.add(t.from);if(t.to)used.add(t.to)}));
 const fs=Math.max(10.5*k,V.uk?15:0),box=[],lab=[];
 const places=Object.keys(BPL).filter(p=>inV(BPL[p][1],BPL[p][2])).sort((a,b)=>(b===G.oc.k)-(a===G.oc.k)||used.has(b)-used.has(a)||BBIG.has(b)-BBIG.has(a));
 places.forEach(p=>{const x=BPL[p][1],y=-BPL[p][2];box.push([x-3*k,y-3*k,x+3*k,y+3*k])});
 const hit=b=>box.some(q=>b[0]<q[2]&&b[2]>q[0]&&b[1]<q[3]&&b[3]>q[1]);
 places.forEach(p=>{if(!(used.has(p)||BBIG.has(p)||!V.uk))return;const nm=BPL[p][0].split(",")[0].replace(" DIRFT",""),x=BPL[p][1],y=-BPL[p][2],w=nm.length*fs*.56+2;
  for(const [dx,dy,an] of [[5*k,fs*.36,"start"],[-5*k,fs*.36,"end"],[0,-5.5*k,"middle"],[0,fs+4*k,"middle"]]){const x0=an==="start"?x+dx:an==="end"?x+dx-w:x-w/2,b=[x0,y+dy-fs*.85,x0+w,y+dy+fs*.15];
   if(b[0]>V.x&&b[2]<V.x+V.w&&b[1]>V.y&&b[3]<V.y+V.h&&!hit(b)){box.push(b);lab.push(`<text x="${(x+dx).toFixed(1)}" y="${(y+dy).toFixed(1)}" text-anchor="${an}" font-size="${fs.toFixed(1)}" class="${p===G.oc.k?"mb":used.has(p)?"mu":""}">${esc(nm)}</text>`);break}}});
 const dots=places.map(p=>{const x=BPL[p][1],y=-BPL[p][2];return p===G.oc.k?`<g transform="translate(${x} ${y})"><rect x="${-4.2*k}" y="${-4.2*k}" width="${8.4*k}" height="${8.4*k}" rx="${2*k}" fill="#1f2328"/><path d="M${-2.2*k} ${1.6*k}V${-.6*k}L0 ${-2.2*k}L${2.2*k} ${-.6*k}V${1.6*k}z" fill="#fff"/></g>`:`<circle cx="${x}" cy="${y}" r="${(used.has(p)?2.6:1.9)*k}" fill="${used.has(p)?"#1f2328":"#8a929c"}" stroke="#fff" stroke-width="${.8*k}"/>`}).join("");
 const routes=trips.map(tr=>{const pts=tr.tasks.filter(t=>t.from&&t.to&&t.from!==t.to).flatMap(t=>bRte(t.from,t.to).p.map(bNode));if(pts.length<2)return "";const on=sel===tr.id;
  return `<path d="M${pts.map(n=>n[0]+" "+(-n[1])).join("L")}" fill="none" stroke="#0a62c9" stroke-width="${(on?2.4:1.6)*k}" stroke-linecap="round" stroke-linejoin="round" ${on?"":`stroke-dasharray="${3*k} ${3*k}"`} opacity="${on?.9:.45}"/>`}).join("");
 const R=11*k,marks=trips.map(tr=>{const d=bDrv(tr.d);if(!d)return "";const p=bLmPos(tr),st=bTripState(tr,G.t),m=bModeOf(tr,st),call=G.call&&G.call.tr===tr.id;
  return `<g class="mlm${sel===tr.id?" sel":""}" id="mlm${tr.id}" data-a="det" data-v="${tr.id}" role="button" tabindex="0" aria-label="${esc(d.n)}: ${esc(m[0])}" transform="translate(${p[1].toFixed(1)} ${(-p[2]).toFixed(1)})">
  <circle r="${R*1.9}" fill="transparent"/><circle class="mpu" r="${R}" fill="${BMST[m[1]]||BMST.rest}" opacity=".22"/>
  <circle r="${R+1.6*k}" fill="#fff"/><circle class="mring" r="${R+.4*k}" fill="none" stroke="${BMST[m[1]]||BMST.rest}" stroke-width="${2.2*k}"/>
  <svg x="${-R}" y="${-R}" width="${R*2}" height="${R*2}" viewBox="0 0 40 40"><clipPath id="mc${tr.id}"><circle cx="20" cy="20" r="20"/></clipPath><g clip-path="url(#mc${tr.id})">${bFace(d.n).replace(/^<svg[^>]*>|<\/svg>$/g,"")}</g></svg>
  ${call?`<g class="mcall" transform="translate(${R*.85} ${-R*.85})"><circle r="${5.2*k}" fill="#c42b2b" stroke="#fff" stroke-width="${1.2*k}"/><path d="M${-2*k} ${-1.8*k}c0 2.6 1.4 4 4 4l.8-1.4-1.6-.9-.8.7c-.7-.4-1.1-.9-1.5-1.5l.7-.8-.9-1.6z" fill="#fff"/></g>`:""}
  <text y="${R+10.5*k}" text-anchor="middle" font-size="${9.5*k}" class="mnm">${esc(d.n)}</text></g>`}).join("");
 return `<svg class="bmap2" style="aspect-ratio:${(V.w/V.h).toFixed(3)}" viewBox="${V.x.toFixed(1)} ${V.y.toFixed(1)} ${V.w.toFixed(1)} ${V.h.toFixed(1)}" role="img" aria-label="Live map of your lorries">
 <rect x="${V.x-50}" y="${V.y-50}" width="${V.w+100}" height="${V.h+100}" fill="#dfeaf6"/><path d="${bCoast()}" fill="#f4f1ea" stroke="#c9d7e6" stroke-width="${1.2*k}" stroke-linejoin="round"/>
 ${roads}${routes}${dots}<g class="mlab">${lab.join("")}</g>${marks}${o.extra||""}</svg>`}
function bMapCard(){const leg=[["drive","Driving"],["work","Loading or other work"],["brk","Break"],["rest","Not started or finished"]];
 return `<div class="gform bmapc"><div class="bmch"><b>${ic("map")}Live map</b><div class="seg2 sm"><button type="button" class="${G.mz!=="uk"?"on":""}" data-a="mzoom" data-v="fit">Routes</button><button type="button" class="${G.mz==="uk"?"on":""}" data-a="mzoom" data-v="uk">UK</button></div></div>
 <div id="bmapw">${bMapSvg()}</div>
 <div class="bmleg">${leg.map(l=>`<span><i style="background:${BMST[l[0]]}"></i>${l[1]}</span>`).join("")}${bPeak(G.t)?`<span><i class="jam"></i>Rush hour: slow roads</span>`:""}</div></div>`}
// live update: move markers smoothly, recolour rings, refresh traffic once an hour
let BMHOUR=-1;function bMapLive2(){const w=document.getElementById("bmapw");if(!w)return;const h=Math.floor(G.t);if(h!==BMHOUR&&(bPeak(G.t)!==bPeak(BMHOUR+.5))){BMHOUR=h;w.innerHTML=bMapSvg();return}BMHOUR=h;
 (G.trips||[]).forEach(tr=>{const g=document.getElementById("mlm"+tr.id);if(!g)return;const p=bLmPos(tr),st=bTripState(tr,G.t),m=bModeOf(tr,st),c=BMST[m[1]]||BMST.rest;
  g.setAttribute("transform",`translate(${p[1].toFixed(1)} ${(-p[2]).toFixed(1)})`);const r=g.querySelector(".mring");if(r&&r.getAttribute("stroke")!==c){r.setAttribute("stroke",c);g.querySelector(".mpu").setAttribute("fill",c)}})}

// ---------- missions: one compact strip ----------
const bMisShort=m=>{const p=bMisProg(m);return m.k==="ontime"?`${p[1]} on time`:m.k==="clean"?"No infringements":m.k==="earn"?`Invoice ${gmoney(p[1])}`:"Answer every call"};
function bMisStrip(){if(!G.drv.length)return "";const M=bMisGen(),n=M.l.filter(m=>bMisProg(m)[2]).length;
 return `<div class="fmstrip" id="fmis"><div class="fmsh"><b>${ic("target")}Missions <span class="fmsx">+40 XP each</span></b><span class="fstars" aria-label="${n} of 3 done">${[0,1,2].map(i=>`<i class="${i<n?"on":""}">${ic("star")}</i>`).join("")}</span></div><div class="fmsr">${M.l.map(m=>{const p=bMisProg(m),done=p[2],pc=done?1:Math.max(0,Math.min(1,p[1]?p[0]/p[1]:0)),C=2*Math.PI*15;
  const sub=m.k==="clean"?(p[4]?`${p[4]} so far`:"So far, so good"):m.k==="calls"?(p[4]?`${p[4]} waiting`:"All answered"):p[3]?`${gmoney(p[0])}`:`${p[0]} of ${p[1]}`;
  return `<div class="fmp ${done?"done":""}" title="${esc(m.t)}"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" class="tr"/><circle cx="18" cy="18" r="15" class="pg" stroke-dasharray="${(pc*C).toFixed(1)} ${C.toFixed(1)}"/></svg><span class="fmi">${ic(done?"check":m.k==="ontime"?"truck":m.k==="clean"?"shield":m.k==="earn"?"pound":"phone2")}</span><b>${esc(bMisShort(m))}</b><small>${sub}</small></div>`}).join("")}</div></div>`}
bMisCard=function(){return bMisStrip()};

// ---------- the run screen: missions strip, controls, map, then each lorry ----------
const _bRunOrig=bRunScr;bRunScr=function(){if(G.rv==="map")G.rv="list";const h=_bRunOrig(),ctl=h.indexOf('<div class="bctl">'),i=h.indexOf('<div class="seg2">',ctl);
 if(i<0||ctl<0)return h;const ctlEnd=h.indexOf("</div>",ctl)+6,j=h.indexOf("</div>",i)+6;
 return h.slice(0,ctl)+h.slice(ctl,ctlEnd)+bMapCard()+`<h3 class="gh lh">Your lorries</h3>`+h.slice(j)};
const _bLiveMap=bLive;bLive=function(){_bLiveMap();bMapLive2()};
const _bActLive=bActPlus;bActPlus=function(a,v){if(a==="mzoom"){G.mz=v==="uk"?"uk":"fit";const w=document.getElementById("bmapw");if(w){w.innerHTML=bMapSvg();document.querySelectorAll(".bmapc .seg2 button").forEach(b=>b.classList.toggle("on",b.dataset.v===v))}else bRender();bSave();return 1}return _bActLive(a,v)};

// ---------- plan: missions sit inside the "Before you start" card ----------
const _bRenLive=bRender;bRender=function(){_bRenLive();const el=bEl&&bEl();if(!el||!G||G.phase!=="plan"||G.tab!=="today")return;const ck=el.querySelector(".bchk"),ms=el.querySelector(".fmstrip");
 if(ck&&ms&&!ck.contains(ms)){ms.classList.add("in");ck.appendChild(ms)}};

// ---------- the depot comes alive ----------
// lorries with work today get data-out so they can drive out when the day starts
const _bDepotLive=bDepot;bDepot=function(o){const h=_bDepotLive();if(!G)return h;const out=new Set(G.jobs.filter(j=>j.date===G.day&&j.a).map(j=>j.a.v));
 return h.replace(/<g class="dlor([^"]*)"([^>]*)aria-label="([^"]*)">/g,(m,c,a,reg)=>{const v=G.veh.find(x=>x.reg===reg);return `<g class="dlor${c}${v&&out.has(v.id)?" dout":""}"${a}aria-label="${reg}">`}).replace('class="gform bdepot"',`class="gform bdepot${o&&o.arrive?" arrive":""}"`)};
let BDEPART=0;const _bActDep=bActPlus;bActPlus=function(a,v){if(a==="startday"&&BDEPART===2){BDEPART=0;return _bActDep(a,v)}if(a==="startday"&&!BDEPART&&!(G.pi&&G.pi.st!=="done"&&G.pi.date===G.day)&&!(G.mv&&G.mv.st!=="done"&&G.mv.date===G.day)&&G.ins.motor&&!G.phone.some(m=>m.day===G.day&&bNeedsAns(m)&&m.ans==null)){const sc=document.querySelector(".dscene"),outs=sc?[...sc.querySelectorAll(".dout")]:[];
  if(sc&&outs.length&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&sc.getBoundingClientRect().bottom>0&&sc.getBoundingClientRect().top<innerHeight){BDEPART=1;sc.classList.add("depart");outs.slice().sort((a,b)=>b.getBoundingClientRect().right-a.getBoundingClientRect().right).forEach((g,i)=>{if(g.classList.contains("rf"))g.parentNode.appendChild(g);g.style.setProperty("--i",i);g.classList.add("go")});try{bSfx("engine")}catch(e){}
   setTimeout(()=>{BDEPART=2;bAct("startday")},1750+outs.length*260);return 1}}return _bActDep(a,v)};
// end of the day: the lorries come home
const _bRepLive=bReport;bReport=function(){return bDepot({arrive:1})+_bRepLive()};
// calls: a small map of where the lorry is, so you can see the problem on the road
const _bCallLive=bCallScr;bCallScr=function(){const h=_bCallLive(),c=G.call,tr=c&&(G.trips||[]).find(t=>t.id===c.tr);if(!tr)return h;
 const p=bLmPos(tr),near=Object.keys(BPL).map(k=>[k,Math.hypot(BPL[k][1]-p[1],BPL[k][2]-p[2])]).sort((a,b)=>a[1]-b[1])[0];
 const m=`<div class="bcmap">${bMapSvg({view:{x:p[1]-64,y:-p[2]-40,w:128,h:80},trips:[tr]})}<span>${near&&near[1]<6?"At "+esc(BPL[near[0]][0].split(",")[0]):"Near "+esc(BPL[near[0]][0].split(",")[0])}</span></div>`;
 return h.replace('<div class="bcb">','<div class="bcb">'+m)};
