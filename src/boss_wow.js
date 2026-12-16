// ---------- Transport Boss v16: guide pill, simpler job cards, welcome back, a yard that grows, music, big moments ----------
// Loaded after boss_ux. Wrappers only.
const bInGame=()=>typeof document!=="undefined"&&!!document.querySelector("#v-game:not([hidden])")&&!!G&&G.stage!=="setup"&&!G.over;

// ===== 1. Guide: full card the first time a step shows, then a one-line pill (tap to open) =====
const _bCoWow=bCoachCard;bCoachCard=function(){const h=_bCoWow();if(!h||!G||!G.coach)return h;const s=bCoachStep();if(!s)return h;const C=G.coach;C.seen=C.seen||{};
 const now=Date.now();if(!C.seen[s.id]){C.seen[s.id]=now;return h}if(now-C.seen[s.id]<6000||C.ex===s.id)return h;
 const n=BCO.indexOf(s)+1;return `<button type="button" class="coach fco cmini" data-a="coex" data-v="${s.id}" aria-label="Guide step ${n} of ${BCO.length}: ${esc(s.t)}. Tap to read"><i class="fcoav">${ic("user")}</i><span><small>Guide ${n}/${BCO.length}</small><b>${esc(s.t)}</b></span><em>Read</em></button>`};

// ===== 2. Job cards: cargo icon, a route line, weight and price up front; costs and notes behind a tap =====
const BCARGO=[[/long-life|uht|ambient/i,"pallet"],[/roll cage|supermarket|grocer|retail/i,"cage"],[/chill|fridge|frozen|dairy|milk|food|produce|fresh/i,"cold"],[/steel|coil|metal|beam|rebar/i,"steel"],[/timber|wood|plank|joist/i,"wood"],[/bulk bag|granule|aggregate|sand|gravel|fertili|seed/i,"bag"],[/drum|chemical|fuel|gas|paint|ibc|solvent/i,"drum"],[/container/i,"box"],[/pallet|carton|boxes/i,"pallet"]];
const BCI={pallet:'<path d="M4 18h16M6 18v2.5M12 18v2.5M18 18v2.5"/><rect x="5" y="9" width="6.5" height="9" rx=".8"/><rect x="12.5" y="12" width="6.5" height="6" rx=".8"/>',
 cage:'<rect x="6" y="4" width="12" height="15" rx="1"/><path d="M6 9h12M6 14h12M10 4v15M14 4v15"/><circle cx="8" cy="21" r="1"/><circle cx="16" cy="21" r="1"/>',
 cold:'<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5 12 6.5l2.5-2M9.5 19.5 12 17.5l2.5 2"/>',
 steel:'<path d="M5 6h14M5 18h14M12 6v12M8.5 6v1.5h7V6M8.5 18v-1.5h7V18"/>',
 wood:'<circle cx="7" cy="16" r="3"/><circle cx="13" cy="16" r="3"/><circle cx="10" cy="10.5" r="3"/><path d="M16 16h4M13 10.5h6"/>',
 bag:'<path d="M7 8h10l1.2 11.5a1 1 0 0 1-1 1.1H6.8a1 1 0 0 1-1-1.1z"/><path d="M9 8V5.5M15 8V5.5M8 13h8"/>',
 drum:'<rect x="7" y="4" width="10" height="16" rx="2"/><path d="M7 9h10M7 15h10"/>',
 box:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>'};
// What a real enquiry tells you: load, vehicle, loading and access, goods value. [load name regex, load, vehicle, loading, value £/kg]
const BJSP=[
[/^Ambient groceries/,"{p} pallets, not stackable","Curtainsider or box","Forklift at a dock; booked delivery slot",2.5],
[/^Steel coils/,"Coils on cradles","Curtainsider with a coil well","Overhead crane; chains and chocks",0.8],
[/^Bagged aggregate/,"1-tonne bags on pallets","Curtainsider or flatbed","Forklift, side loading; builders' yard",0.12],
[/^Supermarket trunk/,"Roll cages","Box or curtainsider, load bars","Rear loading at a dock; timed slot",3],
[/^Paint drums/,"Drums on pallets, ADR class 3","ADR driver, orange plates, 2 extinguishers","Forklift; DG transport document",3],
[/^Aerosols/,"Cartons on pallets, LQ marked","Curtainsider (no orange plates)","Forklift, side loading",2.5],
[/^Mixed fuels/,"Drums and cans: ADR small load","Any rigid; 2 kg extinguisher","Hand-ball or tail lift",2],
[/^Portable cabin/,"One cabin, 3.4 m wide","Low-loader or flatbed","Crane off-load; police notice",4],
[/^Machinery to Calais/,"Crated machinery","Curtainsider; international licence","Forklift; CMR note, GMR, export entry by agent",10],
[/^Urgent parts/,"Cartons on pallets","Rigid or artic","Forklift; timed delivery",12],
[/^Cement/,"{p} pallets, 1 t each","Curtainsider or flatbed with crane","Forklift or lorry crane; building site",0.15],
[/^Sawn timber/,"Strapped packs","Curtainsider or flatbed","Forklift, side loading",0.6],
[/^Container/,"One 40 ft container","Skeletal trailer","Port crane; book a port slot",5],
[/^Parcels trunk/,"Cages and loose parcels","Box trailer","Rear loading at a hub; night slot",8],
[/^Paper reels/,"Reels, loaded on their ends","Curtainsider with reel kit","Clamp truck, side loading",0.9],
[/^Plastic granules/,"{p} bulk bags on pallets","Curtainsider","Forklift, side loading",1.2],
[/^Malting barley/,"Bulk bags","Curtainsider","Forklift, side loading",0.25],
[/^Long-life milk/,"{p} pallets of UHT cartons, ambient","Curtainsider (no fridge needed)","Forklift at a dock; booked slot",1],
[/^Empty pallets/,"Empty pallets and cages","Curtainsider","Forklift, side loading",0.3],
[/^Bagged compost/,"{p} pallets","Curtainsider","Forklift, side loading",0.3],
[/^Flat-pack/,"{p} pallets, light but bulky","Curtainsider or box (space, not weight, limits it)","Forklift at a dock",4],
[/^Baled cardboard/,"Bales","Curtainsider","Forklift with bale clamps",0.1]];
function bJobSpec(j){const r=BJSP.find(x=>x[0].test(j.load||""));if(!r)return"";
 const pm=/(\d+) (pallets|bulk bags)/.exec(j.load||""),ld=r[1].replace("{p}",pm?pm[1]:"").trim(),val=Math.max(500,Math.round(j.kg*r[4]/500)*500);
 const intl=j.sp==="intl",cover=Math.round(j.kg/1000*1300),over=!intl&&val>cover;
 return `<dl class="jspec"><div><dt>Load</dt><dd>${esc(ld)} · ${(j.kg/1000).toFixed(1)} t</dd></div><div><dt>Vehicle</dt><dd>${esc(r[2])}</dd></div><div><dt>Loading</dt><dd>${esc(r[3])}</dd></div><div><dt>Goods value</dt><dd${over?' class="jwarn"':""}>About ${gmoney(val)}${intl?" · CMR limit applies":over?` · over the ${gmoney(cover)} RHA limit: agree cover`:""}</dd></div><div class="jtrip"><dt>Trip</dt><dd>${Math.round(j.km)} km from your yard and back</dd></div></dl>`}
function bCargo(j){const t=(j.load||"")+" "+(j.adr?"chemical":"");const m=BCARGO.find(x=>x[0].test(t));return m?m[1]:"box"}
const bTown=k=>esc(String((BPL[k]||[""])[0]).split(",")[0]);
const _bJCw=bJobCard;bJobCard=function(j){const h=_bJCw(j);if(typeof document==="undefined"||!h||j.state==="lost")return h;
 const tp=document.createElement("template");tp.innerHTML=h.trim();const c=tp.content.firstElementChild;if(!c||!c.classList.contains("gjob")||c.classList.contains("jc2"))return h;c.classList.add("jc2");
 const gjt=c.querySelector(".gjt"),ttl=gjt&&gjt.firstElementChild;if(!ttl)return h;const sm=ttl.querySelector("small");
 const fut=j.date>G.day;if(sm)sm.innerHTML=esc(j.c)+(fut?` · <b>${bfds(j.date)}</b>`:"");
 const ico=document.createElement("span");ico.className="jico";ico.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${BCI[bCargo(j)]}</svg>`;gjt.prepend(ico);
 const rt=document.createElement("div");rt.className="jrt";
 let lk=Math.round(j.km);try{if(BPL[j.to])lk=Math.round(bKm(j.from,j.to))}catch(e){}
 const dueD=j.two?bfds(j.date+1).split(" ")[0]+" ":"";
 rt.innerHTML=`<span class="jpt"><b>${bTown(j.from)}</b><small>Ready ${ghm(j.ready)}</small></span><span class="jln" aria-hidden="true"><i></i></span><span class="jmid">${lk} km loaded</span><span class="jpt r"><b>${bTown(j.to)}</b><small>Due ${dueD}${ghm(j.due)}</small></span>`;
 rt.setAttribute("aria-label",`${bTown(j.from)} to ${bTown(j.to)}, ${lk} km loaded, ${Math.round(j.km)} km round trip from your yard, ready ${ghm(j.ready)}, due ${dueD}${ghm(j.due)}`);gjt.after(rt);
 rt.insertAdjacentHTML("afterend",bJobSpec(j));
 const tags=c.querySelector(".gtags");if(tags){[...tags.children].forEach(t=>{const tx=t.textContent;if(!t.className.replace("gtag","").trim()&&(/ kg$| km$|^Ready /.test(tx)))t.remove()});if(!tags.children.length)tags.remove()}
 const more=[];const note=c.querySelector(".gjn");if(note){more.push(note.outerHTML);note.remove()}
 try{const co=bCostOf(j),tot=Math.round(co.tot),pr=j.state==="enq"?(j.offer||0):j.pay;
  more.push(`<div class="jcost"><span><small>Your cost</small><b>${gmoney(tot)}</b></span>${pr?`<span><small>${j.state==="enq"?"Offer":"Price"}</small><b>${gmoney(pr)}</b></span><span><small>Margin</small><b class="${pr-tot<0?"neg":""}">${gmoney(pr-tot)}</b></span>`:`<span><small>Rate card price</small><b>${gmoney(Math.round(tot*(1+(G.rc||25)/100)/5)*5)}</b></span>`}</div>`)}catch(e){}
 const cu=bCust(j.c);if(cu&&cu.chk)more.push(`<p class="small muted">Credit check: ${cu.r==="good"?"pays on time":cu.r==="slow"?"slow payer":"high risk of not paying"}.</p>`);
 if(more.length){const d=document.createElement("details");d.className="jmore";d.innerHTML=`<summary>${note?"Notes and costs":"Costs"}</summary>${more.join("")}`;c.appendChild(d)}
 return c.outerHTML};

// ===== 3. Welcome back: once a day, a daily bonus and what's waiting =====
const bTodayK=()=>new Date().toISOString().slice(0,10);
function bWBDay(){const s=bStreak(),d=new Date(),k=d.toISOString().slice(0,10),y=new Date(d-864e5).toISOString().slice(0,10);return s.last===k?(s.n||1):s.last===y?(s.n||0)+1:1}
function bWBShow(){try{if(localStorage.getItem("tt_wb")===bTodayK())return}catch(e){return}
 if(!bInGame()||G.day<1||document.querySelector(".bspl,.flvup,.bmom,.gsheet,.bwb"))return;try{localStorage.setItem("tt_wb",bTodayK())}catch(e){}
 const k=bWBDay(),cyc=((k-1)%7)+1,bonus=20+10*cyc;
 const un=G.phone.filter(m=>bNeedsAns(m)&&m.ans==null).length,enq=G.jobs.filter(j=>j.state==="enq"&&j.date===G.day).length;let off=0,fl=0;try{const o=bOfficeDue();off=o[1]}catch(e){}try{fl=bFleetDue()}catch(e){}
 const ph={plan:"Planning the day",run:"Day under way (paused)",report:"End-of-day report",week:"Friday close"}[G.phase]||"";
 const rows=[[un,`${un} message${un>1?"s":""} to answer`,"phone|","phone"],[enq,`${enq} enquir${enq>1?"ies":"y"} to price`,"today|Jobs","pound"],[off,`${off} office job${off>1?"s":""} waiting`,"office|","doc"],[fl,`${fl} fleet check${fl>1?"s":""} due or defects open`,"fleet|Checks","wrench"]].filter(r=>r[0]);
 const el=document.createElement("div");el.className="gsheet bwb";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-labelledby","bwbt");
 el.innerHTML=`<div class="gsb"><div class="bwbh"><small>${esc(G.co||"Your firm")}</small><h2 id="bwbt">Welcome back</h2><p>${ph?ph+" · ":""}${bfds(G.day)}</p></div>
 <div class="bwbb"><div class="bwbt"><b>Daily bonus</b><small>${k>1?`${k} days in a row`:"Come back tomorrow for more"}</small></div>
  <ol class="bwbd">${[1,2,3,4,5,6,7].map(i=>`<li class="${i<cyc?"ok":i===cyc?"now":""}"><span>${i<cyc?ic("check"):i===7?ic("star"):i}</span><small>+${20+10*i}</small></li>`).join("")}</ol></div>
 ${rows.length?`<h3 class="gh">Waiting for you</h3><div class="bwbl">${rows.map(r=>`<button type="button" data-go="${r[2]}">${ic(r[3])}<span>${r[1]}</span>${ic("arrow")}</button>`).join("")}</div>`:`<p class="small muted bwbn">${ic("check")} Nothing urgent. A good day to win some work.</p>`}
 <button type="button" class="btn wide" data-ok="1">Collect +${bonus} XP</button></div>`;
 const done=go=>{if(el.dataset.done)return;el.dataset.done=1;bXP(bonus);bSfx("coin");bSave();el.classList.add("out");setTimeout(()=>{el.remove();if(go){const[t,s]=go.split("|");if(t==="today"){G.sub=G.sub||{};G.sub.today=s;G.subD=G.day;G.tab="today";bSave();bRender()}else bAct("dgo",go)}else bRender()},220)};
 el.addEventListener("click",e=>{const g=e.target.closest("[data-go]");if(g)return done(g.dataset.go);if(e.target===el||e.target.closest("[data-ok]"))done()});
 document.body.appendChild(el);const b=el.querySelector("[data-ok]");if(b)b.focus({preventScroll:true})}

// ===== 4. The yard grows with your level =====
const BYARD=[[2,"Planters and a bench","Somewhere to sit outside the office."],[3,"Bunded diesel tank","Your own fuel, stored in a bund so a leak can't reach the drains."],[4,"Office upstairs","A second floor for the planners."],[5,"CCTV and floodlights","Thieves target lorries and diesel. Lights and cameras put them off."],[6,"Flag in your livery","Your colours flying over the yard."],[7,"Solar panels","Panels on the workshop roof cut the power bill."],[8,"Company sign","A big sign at the gate in your livery."]];
const bLvNow=()=>{try{return bLvAt((G.fun&&G.fun.xp)||0)}catch(e){return 1}};
function bYardSvg(L,sg){const liv=(BLIVS[G.liv]||BLIVS.blue),c1=liv[1],c2=liv[2],gold=G.liv==="gold",run=G.phase==="run",night=G.phase==="report",lit=night||(run&&G.t>=17*60)||(!run&&!night);let s="";
 if(L>=2)s+=`<g class="dy dy2"><rect x="17" y="107" width="13" height="7" rx="1.2" fill="#9b7653"/><circle cx="20.5" cy="105" r="3.6" fill="#7fae6f"/><circle cx="26.5" cy="104.4" r="4" fill="#8dbb7b"/><circle cx="23" cy="102" r="2.4" fill="#e9a3b8"/>
 <rect x="45" y="107" width="13" height="7" rx="1.2" fill="#9b7653"/><circle cx="48.5" cy="104.6" r="3.8" fill="#8dbb7b"/><circle cx="54.5" cy="105" r="3.4" fill="#7fae6f"/><circle cx="51.5" cy="102.6" r="2.2" fill="#f2c94c"/>
 <rect x="92" y="107" width="15" height="2" rx="1" fill="#8a6a4f"/><rect x="92" y="103.6" width="15" height="1.8" rx=".9" fill="#8a6a4f"/><path d="M93.5 109v5M105.5 109v5" stroke="#5b6068" stroke-width="1.4"/></g>`;
 if(L>=3)s+=`<g class="dy dy3"><rect x="210.5" y="111.5" width="13.5" height="3" rx=".8" fill="#b8c0c9"/><rect x="212" y="91" width="10.5" height="21" rx="3" fill="#2f7d5b"/><rect x="212" y="96" width="10.5" height="2.4" fill="#fff" opacity=".85"/><text x="217.25" y="106" text-anchor="middle" font-size="3.6" font-weight="800" fill="#fff">DIESEL</text><title>Bunded diesel tank</title></g>`;
 if(L>=4){const w=(x,y)=>`<rect x="${x}" y="${y}" width="11" height="9" rx="1.2" fill="${lit?"#ffe8a3":"#bcd2ec"}"/>`;
  s+=`<g class="dy dy4" data-a="dgo" data-v="office|"><rect x="12" y="27" width="98" height="24" fill="#f4f6f9"/><rect x="10" y="23" width="102" height="6" rx="2" fill="#2b3340"/>${[0,1,2].map(i=>w(20+i*30,34)).join("")}${sg||`<rect x="26" y="10" width="70" height="11" rx="2.5" fill="#1f2328"/><text x="61" y="18" text-anchor="middle" font-size="7" font-weight="700" letter-spacing=".8" fill="#fff">OFFICE</text>`}<path d="M61 21v2" stroke="#1f2328" stroke-width="2"/></g>`}
 if(L>=5)s+=`<g class="dy dy5"><rect x="186.4" y="40" width="1.8" height="74" fill="#8d949c"/><rect x="180" y="37" width="14.6" height="4" rx="1.5" fill="#3b4250"/><rect x="181" y="40.6" width="12.6" height="1.4" fill="${night?"#fff3c4":"#dfe5ec"}"/>${night?`<path d="M181 42 168 112h39L193.6 42z" fill="#fff3c4" opacity=".22"/>`:""}<rect x="188" y="60" width="7" height="3.6" rx="1" fill="#3b4250"/><circle cx="195.4" cy="61.8" r="1.2" fill="#c42b2b"/><title>CCTV and floodlight</title></g>`;
 if(L>=6)s+=`<g class="dy dy6"><rect x="115.4" y="20" width="1.6" height="94" fill="#9aa0a8"/><circle cx="116.2" cy="19.4" r="1.3" fill="#c7a24a"/><g class="dflag"><path d="M117 21.5c6-2 12 2 18 0v12c-6 2-12-2-18 0z" fill="${gold?"#c9a227":c1}"/><path d="M117 26.5c6-2 12 2 18 0v2c-6 2-12-2-18 0z" fill="#fff" opacity=".9"/></g><title>Flag in your livery</title></g>`;
 if(L>=7){const pan=(x0,y0,x1,y1)=>{const n=4,dx=(x1-x0)/n,dy=(y1-y0)/n;let p="";for(let i=0;i<n;i++){const a=x0+dx*i+.6,b=y0+dy*i,e=x0+dx*(i+1)-.6,f=y0+dy*(i+1);p+=`<path d="M${a.toFixed(1)} ${(b-1).toFixed(1)}L${e.toFixed(1)} ${(f-1).toFixed(1)}L${e.toFixed(1)} ${(f-5).toFixed(1)}L${a.toFixed(1)} ${(b-5).toFixed(1)}z" fill="#24427a" stroke="#9fb6dc" stroke-width=".5"/>`}return p};
  s+=`<g class="dy dy7">${pan(230,56.8,272,44.6)}${pan(290,44.6,332,56.8)}<title>Solar panels</title></g>`}
 if(L>=8){const ini=String(G.co||"Your firm").split(/\s+/).filter(w=>w&&!/^(ltd|limited|plc|llp|&|and|the)\.?$/i.test(w)).slice(0,3).map(w=>w[0].toUpperCase()).join("");
  s+=`<g class="dy dy8"><rect x="331" y="88" width="1.8" height="10" fill="#7c838c"/><rect x="351" y="88" width="1.8" height="10" fill="#7c838c"/><rect x="327" y="70" width="31" height="19" rx="3" fill="${gold?"#1f2328":c1}" stroke="${gold?"#c9a227":c2}" stroke-width="1.2"/><text x="342.5" y="82.6" text-anchor="middle" font-size="9" font-weight="800" letter-spacing=".5" fill="${gold?"#e3bd4f":"#fff"}">${esc(ini)}</text><title>${esc(G.co||"Company")} sign</title></g>`}
 return s}
const _bDepWow=bDepot;bDepot=function(o){let h=_bDepWow(o);if(!h||!G||!G.fun)return h;const L=bLvNow();if(L<2)return h;let sg="";
 if(L>=4)h=h.replace(/<rect x="[\d.]+" y="36" width="[\d.]+" height="11" rx="2.5" fill="[^"]+"\/><text x="61" y="44"[^>]*>[^<]*<\/text>/,m=>{sg=m.replace('y="36"','y="10"').replace('y="44"','y="18"');return ""});const y=bYardSvg(L,sg);
 return h.includes('<g class="dexit">')?h.replace('<g class="dexit">',y+'<g class="dexit">'):h};
function bYardCard(){const L=bLvNow(),nx=BYARD.find(u=>u[0]>L);
 return `<div class="gform byard"><div class="gfh"><b>Your yard</b><small>${nx?`Next at level ${nx[0]}: ${esc(nx[1].toLowerCase())}`:"Every yard upgrade is yours"}</small></div><ul class="byl">${BYARD.map(u=>`<li class="${L>=u[0]?"ok":""}"><em>${L>=u[0]?ic("check"):u[0]}</em><div><b>${esc(u[1])}</b><small>${esc(u[2])}</small></div></li>`).join("")}</ul></div>`}
const _bUnlWow=bUnlCard;bUnlCard=function(){return _bUnlWow()+bYardCard()};
const _bLvUpWow=bLvUp;bLvUp=function(l){const F=bF(),prev=F.lvSeen!=null&&F.lvSeen<l?F.lvSeen:l-1;_bLvUpWow(l);const got=BYARD.filter(u=>u[0]>prev&&u[0]<=l);if(!got.length)return;
 const c=[...document.querySelectorAll(".flvup .flvc")].pop();if(!c)return;const b=c.querySelector("[data-ok]");
 got.forEach(u=>{const d=document.createElement("div");d.className="flvu";d.innerHTML=`<span>${ic("home")}</span><div><small>New at your yard</small><b>${esc(u[1])}</b><p>${esc(u[2])}</p></div>`;b?b.before(d):c.appendChild(d)})};

// ===== 5. Music and more sounds =====
const BMUS={timer:null,g:null,next:0,step:0,seed:1};
const bMusOn=()=>{try{return localStorage.getItem("tt_mus")!=="0"&&bSndOn()}catch(e){return false}};
const BMCH=[[48,[60,64,67,71]],[45,[57,60,64,67]],[41,[57,60,64,65]],[43,[59,62,67,64]]];
const bMf=m=>440*Math.pow(2,(m-69)/12);
function bMusRnd(){BMUS.seed=(BMUS.seed*16807)%2147483647;return BMUS.seed/2147483647}
function bMusTick(){const A=BAC;if(!A||!BMUS.g)return;const E=.375;
 while(BMUS.next<A.currentTime+.7){const t=BMUS.next,st=BMUS.step,ch=BMCH[Math.floor(st/16)%4];
  const note=(f,s,d,type,g0,att,dest)=>{const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(g0,s+att);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g).connect(dest||BMUS.g);o.start(s);o.stop(s+d+.05)};
  if(st%16===0)ch[1].forEach((m,i)=>note(bMf(m),t,16*E+.6,"triangle",.07-i*.008,1.6));
  if(st%8===0)note(bMf(ch[0]),t,E*3.6,"sine",.16,.03);
  if(st%8===5)note(bMf(ch[0]+7),t,E*1.6,"sine",.08,.03);
  if(st%2===0&&bMusRnd()<.34){const pool=ch[1].concat([ch[1][0]+12,ch[1][1]+12]),m=pool[Math.floor(bMusRnd()*pool.length)]+12;note(bMf(m),t,.9,"sine",.05,.008)}
  if(st%4===2)note(3200,t,.05,"square",.004,.002);
  BMUS.next+=E;BMUS.step++}}
function bMusStart(){if(BMUS.timer||!bMusOn()||document.hidden||!bInGame())return;try{BAC=BAC||new (window.AudioContext||window.webkitAudioContext)();if(BAC.state==="suspended")BAC.resume();
 const A=BAC,g=A.createGain(),f=A.createBiquadFilter();f.type="lowpass";f.frequency.value=2200;g.gain.setValueAtTime(.0001,A.currentTime);g.gain.exponentialRampToValueAtTime(.35,A.currentTime+4);
 const out=A.createGain();out.gain.value=.22;g.connect(f).connect(out).connect(A.destination);BMUS.g=g;BMUS.out=out;BMUS.next=A.currentTime+.15;BMUS.step=0;BMUS.seed=(G&&G.day||1)*7919+1;BMUS.timer=setInterval(bMusTick,180);bMusTick()}catch(e){}}
function bMusStop(){if(!BMUS.timer)return;clearInterval(BMUS.timer);BMUS.timer=null;const g=BMUS.g,o=BMUS.out;BMUS.g=null;try{g.gain.cancelScheduledValues(BAC.currentTime);g.gain.setTargetAtTime(.0001,BAC.currentTime,.35);setTimeout(()=>{try{o.disconnect()}catch(e){}},2500)}catch(e){}}
if(typeof document!=="undefined"){
 document.addEventListener("pointerdown",()=>{if(bMusOn()&&bInGame())bMusStart()},{passive:true});
 document.addEventListener("visibilitychange",()=>{if(document.hidden)bMusStop();else if(bInGame())bMusStart()});
 addEventListener("hashchange",()=>setTimeout(()=>{if(!bInGame())bMusStop()},50));
 document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest(".gsubt button,.seg2 button"))bSfx("tap")},true)}
const _bSfxWow=bSfx;bSfx=function(k){if(!["horn","ping","coin","fanfare","alert"].includes(k))return _bSfxWow(k);
 try{if(localStorage.getItem("tt_snd")==="0")return;BAC=BAC||new (window.AudioContext||window.webkitAudioContext)();if(BAC.state==="suspended")BAC.resume();const A=BAC,t=A.currentTime;
  const tone=(f,s,d,type="sine",g0=.08,f2)=>{const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f,t+s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+s+d);g.gain.setValueAtTime(.0001,t+s);g.gain.exponentialRampToValueAtTime(g0,t+s+.012);g.gain.exponentialRampToValueAtTime(.0001,t+s+d);o.connect(g).connect(A.destination);o.start(t+s);o.stop(t+s+d+.03)};
  if(k==="horn"){const hb=(s,d)=>{[[233,"sawtooth"],[294,"sawtooth"]].forEach(([f,ty])=>{const o=A.createOscillator(),g=A.createGain(),fl=A.createBiquadFilter();o.type=ty;o.frequency.value=f;fl.type="lowpass";fl.frequency.value=1400;g.gain.setValueAtTime(.0001,t+s);g.gain.exponentialRampToValueAtTime(.05,t+s+.03);g.gain.setValueAtTime(.05,t+s+d-.05);g.gain.exponentialRampToValueAtTime(.0001,t+s+d);o.connect(fl).connect(g).connect(A.destination);o.start(t+s);o.stop(t+s+d+.02)})};hb(0,.22);hb(.3,.45)}
  if(k==="ping"){tone(1318,0,.12,"sine",.06);tone(1976,.1,.3,"sine",.05)}
  if(k==="coin"){tone(988,0,.08,"square",.03);tone(1319,.07,.35,"square",.03);tone(2637,.07,.35,"sine",.02)}
  if(k==="fanfare"){[[523,0],[659,.12],[784,.24],[1047,.36]].forEach(([f,s])=>tone(f,s,.32,"triangle",.07));[523,659,784].forEach(f=>tone(f*2,.5,.7,"sine",.03))}
  if(k==="alert"){tone(392,0,.22,"triangle",.07);tone(311,.24,.4,"triangle",.07)}}catch(e){}};
// a soft ping when a new day starts with messages waiting; a horn as the lorries pull out
const _bActWow=bActPlus;bActPlus=function(a,v){
 if(a==="coex"){G.coach.ex=v;bSave();bRender();return 1}
 if(a==="mus"){try{localStorage.setItem("tt_mus",bMusOn()?"0":"1")}catch(e){}if(bMusOn())bMusStart();else bMusStop();bRender();return 1}
 const had=typeof document!=="undefined"&&!!document.querySelector(".bdepot .depart, .dscene.depart, .bdepot.depart");const r=_bActWow(a,v);
 if(typeof document!=="undefined"){if(a==="startday"&&!had&&document.querySelector(".bdepot .depart, .dscene.depart, .bdepot.depart"))bSfx("horn");
  if((a==="nextday"||a==="monday")&&G&&G.phase==="plan"&&G.phone.some(m=>m.day===G.day&&bNeedsAns(m)&&m.ans==null))setTimeout(()=>bSfx("ping"),700);
  if(a==="snd"&&!bSndOn())bMusStop()}
 return r};
const _bGrowWow=bGrow;bGrow=function(){return _bGrowWow().replace(/(<button type="button" class="gmini" data-a="snd">[\s\S]*?<\/button>)/,`$1<button type="button" class="gmini" data-a="mus">${ic("star")}Music: ${bMusOn()?"on":"off"}</button>`)};

// ===== 6. Big moments: a full-screen card for the things that matter =====
function bMoment(k,d){if(!G)return;G.mq=G.mq||[];if(k==="goal"){const q=G.mq.find(x=>x.k==="goal");if(q){if(!q.list.includes(d.t))q.list.push(d.t);return}G.mq.push({k,list:[d.t]});return}
 G.mq.push(Object.assign({k},d));if(G.mq.length>6)G.mq.splice(0,G.mq.length-6)}
const BMART={
 con:`<svg viewBox="0 0 120 100" aria-hidden="true"><rect x="28" y="10" width="56" height="74" rx="5" fill="#fff" stroke="#d5dbe2" stroke-width="2"/><path d="M38 26h36M38 35h36M38 44h26M38 53h32" stroke="#c4ccd6" stroke-width="3" stroke-linecap="round"/><path d="M38 70c5-6 8 4 12-1s6-5 9 0" stroke="#1f2328" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="84" cy="72" r="15" fill="var(--acc,#0a62c9)"/><path d="M77 72l5 5 9-10" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
 goal:`<svg viewBox="0 0 120 100" aria-hidden="true"><path d="M40 16h40v18a20 20 0 0 1-40 0z" fill="#e3bd4f"/><path d="M40 21H29a11 11 0 0 0 11 15M80 21h11a11 11 0 0 1-11 15" stroke="#c9a227" stroke-width="4" fill="none"/><rect x="55" y="53" width="10" height="13" fill="#c9a227"/><rect x="44" y="66" width="32" height="9" rx="2.5" fill="#8a6a0e"/><path d="M60 23l2.6 5.4 6 .8-4.3 4.2 1 5.9-5.3-2.8-5.3 2.8 1-5.9-4.3-4.2 6-.8z" fill="#fff" opacity=".9"/></svg>`,
 dvsa:`<svg viewBox="0 0 120 100" aria-hidden="true"><rect x="32" y="14" width="56" height="74" rx="6" fill="#8a5a1f"/><rect x="37" y="22" width="46" height="61" rx="3" fill="#fff"/><rect x="48" y="9" width="24" height="12" rx="3" fill="#5b6068"/>${[0,1,2,3].map(i=>`<rect x="43" y="${31+i*12}" width="7" height="7" rx="1.5" fill="none" stroke="#b8530b" stroke-width="2"/>${i<2?`<path d="M44.5 ${34.5+i*12}l2 2 4-4.5" stroke="#18794e" stroke-width="2" fill="none" stroke-linecap="round"/>`:""}<path d="M55 ${34.5+i*12}h21" stroke="#c4ccd6" stroke-width="3" stroke-linecap="round"/>`).join("")}</svg>`,
 pi:`<svg viewBox="0 0 120 100" aria-hidden="true"><path d="M60 14v66M40 80h40" stroke="#5b6068" stroke-width="4" stroke-linecap="round"/><path d="M30 28h60" stroke="#5b6068" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="14" r="5" fill="#5b6068"/><path d="M30 28l-12 26h24zM90 28l-12 26h24z" fill="none" stroke="#5b6068" stroke-width="2.5" stroke-linejoin="round"/><path d="M16 54a14 7 0 0 0 28 0zM76 54a14 7 0 0 0 28 0z" fill="#b3122e"/></svg>`};
function bMomHTML(m){const ok=(t,go,gl)=>`<div class="bmb">${go?`<button type="button" class="btn" data-go="${go}">${esc(gl)}</button><button type="button" class="btn ghost" data-ok="1">${esc(t)}</button>`:`<button type="button" class="btn" data-ok="1">${esc(t)}</button>`}</div>`;
 if(m.k==="lorry"){const V=BV[m.t]||{n:"Lorry"};return {tone:"good",art:`<div class="bmlor">${bLorry(m.t,{u:1,v:G.veh.find(x=>x.reg===m.reg)})}</div><div class="bmroad"></div>`,kick:"New lorry",h:`${m.reg} joins the fleet`,p:`${V.n}, ${m.how==="lease"?"leased":"bought"} and specified on your operating licence. Walkaround check before every shift, and a safety inspection at your planned interval.`,b:ok("Great","fleet|Lorries","See it in Fleet")}}
 if(m.k==="drv")return {tone:"good",art:`<div class="bmface">${bFace(m.n)}</div>`,kick:"New driver",h:`${m.full||m.n} joins the team`,p:m.chk?`Check their licence with DVLA before they drive. Then download their card at least every 28 days.`:`Download their card at least every 28 days and watch their hours.`,b:ok("Welcome aboard","fleet|Drivers","See drivers")};
 if(m.k==="con")return {tone:"good",art:BMART.con,kick:"Contract won",h:`${m.c} chose you`,p:`${gmoney(m.p)} a load, ${m.n} load${m.n>1?"s":""} a week for 13 weeks: about ${gmoney(m.p*m.n*13)} of work. Three failed loads and they'll end it.`,b:ok("Brilliant")};
 if(m.k==="goal")return {tone:"good",art:BMART.goal,kick:m.list.length>1?`${m.list.length} goals reached`:"Goal reached",h:m.list.length>1?"Your firm is growing":m.list[0].replace(/\s*\([^)]*\)\s*$/,""),p:m.list.length>1?m.list.map(x=>x.replace(/\s*\([^)]*\)\s*$/,"")).join(" · "):"Another step on the road to ten lorries.",b:ok("Keep going","grow|Your firm","See goals")};
 if(m.k==="dvsa")return {tone:"warn",art:BMART.dvsa,kick:"DVSA visit booked",h:`Maintenance investigation, ${bfds(m.date)}`,p:"A vehicle examiner is coming at 08:00. Get 15 months of inspection records, defect reports and your planner ready, and fix any open defects.",b:ok("Later","fleet|Checks","Get ready")};
 if(m.k==="pi")return {tone:"bad",art:BMART.pi,kick:"Public inquiry",h:`Called in on ${bfds(m.date)}`,p:"The traffic commissioner will examine how you run your licence. Evidence is due 7 days before the hearing.",b:ok("Later","office|","Prepare now")};
 return null}
function bMomShow(){if(!bInGame()||!G.mq||!G.mq.length||(G.phase==="run"&&G.run)||G.call||G.lastOut||document.querySelector(".bspl,.flvup,.bmom,.gsheet"))return;
 const m=G.mq.shift(),c=bMomHTML(m);bSave();if(!c)return;const good=c.tone==="good";
 const el=document.createElement("div");el.className="bmom "+c.tone;el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-labelledby","bmomt");
 el.innerHTML=`${good?`<div class="fconf">${Array.from({length:26},(_,i)=>`<i style="--x:${Math.random()*100}%;--d:${(Math.random()*.6).toFixed(2)}s;--r:${Math.round(Math.random()*360)}deg;--c:${["var(--acc,#0a62c9)","#18794e","#d99a00","#8fb3f0"][i%4]}"></i>`).join("")}</div>`:""}
 <div class="bmc"><div class="bmart">${c.art}</div><small class="bmk">${esc(c.kick)}</small><h2 id="bmomt">${esc(c.h)}</h2><p>${esc(c.p)}</p>${c.b}</div>`;
 const close=go=>{el.classList.add("out");setTimeout(()=>{el.remove();if(go){if(go==="grow|Your firm"){G.sub=G.sub||{};G.sub.grow="Your firm";G.tab="grow";bSave();bRender()}else bAct("dgo",go)}else setTimeout(bMomShow,300)},240)};
 el.addEventListener("click",e=>{const g=e.target.closest("[data-go]");if(g)return close(g.dataset.go);if(e.target.closest("[data-ok]"))close()});
 document.body.appendChild(el);bSfx(good?"fanfare":"alert");const b=el.querySelector(".bmb .btn");if(b)b.focus({preventScroll:true})}
// hooks
const _bTDWow=bTenderDecide;bTenderDecide=function(){const n0=(G.con||[]).length;_bTDWow();const C=G.con||[];if(C.length>n0){const c=C[C.length-1];bMoment("con",{c:c.c,p:c.price,n:(c.days||[]).length||1})}};
const _bMVWow=bMVBook;bMVBook=function(why){const p=G.mv;_bMVWow(why);if(G.mv&&G.mv!==p&&G.mv.st==="booked")bMoment("dvsa",{date:G.mv.date})};
const _bPIWow=bPICall;bPICall=function(x){const p=G.pi;_bPIWow(x);if(G.pi&&G.pi!==p)bMoment("pi",{date:G.pi.date})};
const _bAVWow=bAddVeh;bAddVeh=function(t,how){const v=_bAVWow(t,how);if(G&&G.stage!=="setup"&&v)bMoment("lorry",{t,how,reg:v.reg});return v};
const _bHireWow=bHire;bHire=function(c,rate){const d=_bHireWow(c,rate);if(G&&G.stage!=="setup"&&d&&!d.agency)bMoment("drv",{n:d.n,full:d.full,chk:d.seen==="Not checked"});return d};
const _bToastWow=bToast;bToast=function(t){const s=String(t);if(/^Goal reached: /.test(s)&&bInGame()&&G.day>0){bMoment("goal",{t:s.slice(15)});setTimeout(bMomShow,50);return}
 if(/ (leased|bought) and specified on the licence\.$/.test(s)&&bInGame())return;if(/ accepted\. /.test(s+" ")&&G&&G.mq&&G.mq.some(m=>m.k==="drv"))return;return _bToastWow(t)};
try{window.__boss.bToast=bToast;window.__boss.bMoment=bMoment;window.__boss.bMomShow=bMomShow;window.__boss.bWBShow=bWBShow}catch(e){}

// render hook: guide pill, welcome back, moments, music
const _bRenWow=bRender;bRender=function(){_bRenWow();if(typeof document==="undefined"||!G)return;setTimeout(()=>{bWBShow();bMomShow()},400)};
