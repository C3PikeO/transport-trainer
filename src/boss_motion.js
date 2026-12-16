// ---------- Transport Boss v17a: motion. Coins into the bank, XP floats, delivery bursts on the map, a working yard ----------
// Loaded after boss_wow. Wrappers only. Everything here is decoration: it never changes the game state.
const bCalm=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}};

// ===== coins fly into the bank when cash goes up =====
let BMCASH=null;
function bCoinsTo(target,n,from){if(bCalm()||!target)return;const r=target.getBoundingClientRect();if(!r.width)return;const tx=r.left+Math.min(r.width,90)/2,ty=r.top+r.height/2;
 const fx=from?from[0]:innerWidth/2,fy=from?from[1]:innerHeight-150;
 for(let i=0;i<n;i++){const c=document.createElement("i");c.className="bcoin";c.setAttribute("aria-hidden","true");c.textContent="£";document.body.appendChild(c);
  const sx=fx+(Math.random()-.5)*70,sy=fy+(Math.random()-.5)*30,mx=(sx+tx)/2+(Math.random()-.5)*120,my=Math.min(sy,ty)-40-Math.random()*60;
  const a=c.animate([{transform:`translate(${sx}px,${sy}px) scale(.4)`,opacity:0},{transform:`translate(${sx}px,${sy-18}px) scale(1)`,opacity:1,offset:.15},{transform:`translate(${mx}px,${my}px) scale(1)`,opacity:1,offset:.55},{transform:`translate(${tx}px,${ty}px) scale(.55)`,opacity:.9}],{duration:900+i*70,delay:i*70,easing:"cubic-bezier(.45,.05,.55,.95)",fill:"forwards"});
  a.onfinish=()=>{c.remove();if(i===n-1){target.classList.remove("bpulse");void target.offsetWidth;target.classList.add("bpulse")}}}}
function bCashFx(){const c=document.getElementById("fcash");if(!c||!G)return;const v=+c.dataset.v;if(BMCASH==null||G.stage==="setup"){BMCASH=v;return}const d=v-BMCASH;BMCASH=v;
 if(d>=20){const tgt=document.body.classList.contains("fsoff")?document.querySelector(".fmb")||c:c;bCoinsTo(tgt,Math.min(9,3+Math.round(Math.log10(d)*1.5)));setTimeout(()=>bFloatAt(tgt,"+"+gmoney(d),"g"),300)}}

// ===== floating labels (+£, +XP) =====
function bFloatAt(el,txt,cls){if(bCalm()||!el)return;const r=el.getBoundingClientRect();if(!r.width)return;const f=document.createElement("b");f.className="bfloat "+(cls||"");f.textContent=txt;f.setAttribute("aria-hidden","true");
 f.style.left=(r.left+r.width/2)+"px";f.style.top=(r.top-4)+"px";document.body.appendChild(f);setTimeout(()=>f.remove(),1500)}
let BXPQ=0,BXPT=null,BXPW=null;
const _bXPMo=bXP;bXP=function(n){_bXPMo(n);if(typeof document==="undefined"||!(n>0))return;BXPQ+=n;clearTimeout(BXPT);BXPT=setTimeout(bXpFx,650)};
function bXpFx(){const n=BXPQ;BXPQ=0;if(!n||!bInGame())return;const bar=document.querySelector(".fhud .fbar.xp i");const lv=document.querySelector(".fhud .flv");bFloatAt(bar||lv,`+${n} XP`,"x");
 if(lv&&!bCalm()){lv.classList.remove("bpop2");void lv.offsetWidth;lv.classList.add("bpop2")}
 if(bar&&BXPW!=null&&!bCalm()){const to=bar.style.width;bar.style.transition="none";bar.style.width=BXPW;void bar.offsetWidth;bar.style.transition="width .9s cubic-bezier(.2,.8,.2,1)";bar.style.width=to}}
function bXpRemember(){const bar=document.querySelector(".fhud .fbar.xp i");if(bar)BXPW=bar.style.width}

// ===== deliveries burst on the live map =====
let BDLVS=null,BDLVSd=-1;
function bDelivKeys(){const out=[];(G.trips||[]).forEach(tr=>tr.segs.forEach((s,i)=>{if(!s.end||s.e>G.t)return;const j=G.jobs.find(x=>x.id===s.j);if(!j||j.two&&j.leg!==2)return;out.push([tr.id+":"+i,tr,j,s.e>j.due+.25])}));return out}
function bDelivFx(){if(!G||G.phase!=="run")return;const K=bDelivKeys();if(BDLVSd!==G.day||!BDLVS){BDLVS=new Set(K.map(k=>k[0]));BDLVSd=G.day;return}
 K.forEach(([k,tr,j,late])=>{if(BDLVS.has(k))return;BDLVS.add(k);const amt=Math.round(j.pay*(late?.85:1));bSfx(late?"tap":"cash");
  const mk=document.getElementById("mlm"+tr.id),svg=mk&&mk.ownerSVGElement;{const r=mk&&mk.getBoundingClientRect(),vis=r&&r.width&&r.top>60&&r.bottom<innerHeight-120;if(!vis){const f=document.getElementById("fmis")||document.querySelector(".btrip");if(f)bFloatAt(f,`+${gmoney(amt)} invoiced`,late?"w":"g")}}
  if(svg&&!bCalm()){const vb=svg.viewBox.baseVal,k2=vb.width/300,m=(mk.getAttribute("transform")||"").match(/translate\(([-\d.]+)[ ,]([-\d.]+)\)/);if(m){const g=document.createElementNS("http://www.w3.org/2000/svg","g");g.setAttribute("transform",`translate(${m[1]} ${m[2]})`);g.setAttribute("pointer-events","none");
   g.innerHTML=`<g class="mburst"><circle r="${(9*k2).toFixed(2)}" fill="none" stroke="${late?"#d99a00":"#18794e"}" stroke-width="${(2*k2).toFixed(2)}"/></g><g class="mbtxt"><text y="${(-14*k2).toFixed(2)}" text-anchor="middle" font-size="${(11*k2).toFixed(2)}" font-weight="800" fill="${late?"#b8530b":"#18794e"}" stroke="#fff" stroke-width="${(3*k2).toFixed(2)}" paint-order="stroke">+${gmoney(amt).replace(".00","")}</text></g>`;svg.appendChild(g);setTimeout(()=>g.remove(),2200)}}
  else{const card=document.querySelector(`.btrip[data-v="${tr.id}"]`);if(card)bFloatAt(card,`+${gmoney(amt)} invoiced`,late?"w":"g")}})}
const _bLiveMo=bLive;bLive=function(){_bLiveMo();try{bDelivFx()}catch(e){}};

// ===== a working yard: drifting clouds, a pallet stack and a forklift loading today's lorries =====
function bYardLife(h){const cl=(x,y,s,d,dl)=>`<g class="dcloud" style="--cd:${d}s;--cdl:${dl}s"><g transform="translate(${x} ${y}) scale(${s})"><path d="M0 10a7 7 0 0 1 7-7 9 9 0 0 1 16-1 7 7 0 0 1 12 5 5 5 0 0 1 0 10H4a5 5 0 0 1-4-7z" fill="#fff" opacity="${G.phase==="report"?.35:.85}"/></g></g>`;
 h=h.replace('<rect width="360" height="118" fill="url(#dsky)"/>',m=>m+cl(-40,14,.9,95,-20)+cl(-40,34,.6,120,-75)+cl(-40,6,.5,140,-110));
 const stack=`<g class="dpal" aria-hidden="true"><rect x="181" y="125" width="14" height="2" fill="#a07850"/><rect x="182" y="117" width="12" height="8" rx="1" fill="#d9b98a"/><path d="M182 121h12M188 117v8" stroke="#b8956a" stroke-width=".6"/><rect x="181" y="114.6" width="14" height="2" fill="#a07850"/><rect x="182.5" y="108.4" width="11" height="6.2" rx="1" fill="#c7d3e0"/><path d="M182.5 111.5h11" stroke="#9fb0c3" stroke-width=".6"/></g>`;
 let fx="";const tgt=h.match(/<g class="dlor rf dout[^"]*"[^>]*>(?:<title>[^<]*<\/title>)?<g transform="translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+)\)">/);
 const hx=197,hy=118;
 const fork=`<g class="fkb"><rect x="-6" y="-9" width="10" height="6" rx="1.2" fill="#f2b705"/><path d="M-5 -9v-5h6l1 5" fill="none" stroke="#3b4250" stroke-width="1"/><rect x="4" y="-15" width="1.6" height="14" fill="#5b6068"/><path d="M5.6 -1.6h5" stroke="#5b6068" stroke-width="1.2"/><circle cx="-3.5" cy="-2" r="2" fill="#22262b"/><circle cx="2.6" cy="-2" r="2" fill="#22262b"/><circle cx="-1.4" cy="-13" r="1.4" fill="#f0c39a"/><g class="fkp"><rect x="5.4" y="-6.8" width="6.4" height="5" rx=".6" fill="#d9b98a"/><rect x="5" y="-2.2" width="7.2" height="1" fill="#a07850"/></g></g>`;
 if(G.phase==="plan"&&tgt){const X=+tgt[1],Y=+tgt[2],S=+tgt[3],dx=(X+44-hx).toFixed(1),dy=(Y+60*S+5-hy).toFixed(1);fx=`<g class="dfork go" aria-hidden="true" transform="translate(${hx} ${hy})"><g class="fkm" style="--fl:${(6-hx).toFixed(1)}px;--fd:${(224-hy).toFixed(1)}px;--fx:${dx}px;--fy:${dy}px">${fork}</g></g>`}
 else fx=`<g class="dfork" aria-hidden="true" transform="translate(${hx+4} ${hy})"><g class="fkm">${fork.replace('<g class="fkp">','<g class="fkp" style="opacity:0">')}</g></g>`;
 if(!h.includes('<g class="dppl">'))return h;h=h.replace('<g class="dppl">',stack+'<g class="dppl">');const si=h.indexOf('class="dscene"'),ei=si<0?-1:h.indexOf("</svg>",si);
 if(ei<0)return h;return h.slice(0,ei)+fx+h.slice(ei)}
const _bDepMo=bDepot;bDepot=function(o){const h=_bDepMo(o);if(!h||!G||typeof document==="undefined")return h;try{return bYardLife(h)}catch(e){return h}};

// ===== render hook =====
const _bRenMo=bRender;bRender=function(){bXpRemember();_bRenMo();if(typeof document==="undefined"||!G)return;try{bCashFx()}catch(e){}};
