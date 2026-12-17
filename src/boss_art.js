// ===== Game art (v11): driver portraits, lorry drawings, the depot home screen =====
// Loaded after boss_fun. Pure SVG, no images, deterministic from names and ids.
const bHash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const bShade=(hex,f)=>{const n=parseInt(hex.slice(1),16),c=[n>>16,n>>8&255,n&255].map(x=>Math.max(0,Math.min(255,Math.round(f<0?x*(1+f):x+(255-x)*f))));return "#"+c.map(x=>x.toString(16).padStart(2,"0")).join("")};
const BFEM=new Set(["Priya","Ellie","Nadia","Amy","Shaz","Becky","Kelly","Sophie","Jess","Hannah","Zara","Leanne","Sam W"]);
const BSKIN=["#f7dcc8","#efc4a6","#dca582","#bd8258","#8f5c3d","#61402b"],BHAIR=["#201a17","#3a2a21","#5a3b26","#8d6239","#cfa866","#a3a7ad","#a5522b"],
 BAVBG=["#dfe9fb","#e2f1e6","#fbe9dc","#ece4fb","#dff0f3","#f4efdf","#f8e3e8"],BSHIRT=["#2b3a55","#3d4654","#1f2a37","#4a3b5c","#2f4a45"];
// A driver portrait: head and shoulders in a hi-vis vest. Same name = same face, every time.
function bFace(name){const n=String(name||"?"),h=bHash(n),r=k=>(h>>>k)%997,first=n.split(/[ ,.]/)[0],fem=BFEM.has(first);
 const sk=BSKIN[r(1)%BSKIN.length],skd=bShade(sk,-.16),hc=BHAIR[(r(5)+(sk===BSKIN[4]||sk===BSKIN[5]?0:2))%BHAIR.length],hair=(sk===BSKIN[4]||sk===BSKIN[5])&&hc===BHAIR[4]?BHAIR[1]:hc,
  bg=BAVBG[r(7)%BAVBG.length],shirt=BSHIRT[r(9)%BSHIRT.length],vest=r(11)%3?"#f3c12e":"#f08a2c",age=r(13)%5,grey=age===4&&!fem,hcol=grey?"#b4b8be":hair,
  style=fem?["long","bob","pony","bun"][r(15)%4]:["short","buzz","side","quiff","bald","curly"][r(15)%6],fh=fem?"":["","","stub","beard","mous",""][r(17)%6],gl=r(19)%6===0;
 let back="",top="";
 if(style==="long")back=`<path d="M12.6 13.6C10 18.4 9.6 26 10.8 32h5.6l-.4-9.4zM27.4 13.6C30 18.4 30.4 26 29.2 32h-5.6l.4-9.4z" fill="${hcol}"/>`;
 if(style==="bob")back=`<path d="M12.6 13.8C11 17.6 10.8 22.4 11.6 26.2h4.2l-.2-6.6zM27.4 13.8C29 17.6 29.2 22.4 28.4 26.2h-4.2l.2-6.6z" fill="${hcol}"/>`;
 if(style==="pony")back=`<path d="M26.6 12.5c3.4 1 4.6 5 3.6 10.4-.4 2.2-1.6 3.4-2.6 3.6 1-3.6 1-8.4-1.6-11.2z" fill="${hcol}"/>`;
 if(style==="bun")back=`<circle cx="20" cy="7.6" r="3.6" fill="${hcol}"/>`;
 const cap=`M12.5 16.4C12 10.6 15.6 8 20 8s8 2.6 7.5 8.4`;
 if(style==="short")top=`<path d="${cap}c-1.6-2.7-4.2-3.9-7.5-3.9s-5.9 1.2-7.5 3.9z" fill="${hcol}"/>`;
 if(style==="buzz")top=`<path d="${cap}c-1.6-2.4-4.2-3.4-7.5-3.4s-5.9 1-7.5 3.4z" fill="${hcol}" opacity=".62"/>`;
 if(style==="side")top=`<path d="${cap}c-.8-2.4-2.8-3.4-5-3.6-1.6 1.6-5.4 2.6-10 3.6z" fill="${hcol}"/>`;
 if(style==="quiff")top=`<path d="M12.6 16.2C12 10.8 14.4 7.4 18.6 6.6c3.4-.7 6.6.4 8 2.4 1.2 1.9 1.2 4.4.9 7.2-1.5-2.4-4.2-3.6-7.5-3.6s-6 1.2-7.4 3.6z" fill="${hcol}"/>`;
 if(style==="bald")top=`<path d="M12.6 17.6c-.2-1.6 0-2.6.5-3.4l.7 3.6zM27.4 17.6c.2-1.6 0-2.6-.5-3.4l-.7 3.6z" fill="${hcol}"/>`;
 if(style==="curly")top=[[14,12.4,2.6],[17.2,10,2.8],[20.6,9.4,2.9],[24,10.4,2.7],[26.4,13,2.3],[13,14.8,1.9]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="${hcol}"/>`).join("");
 if(fem&&style!=="bun")top+=`<path d="M12.4 17C12 10.8 15.6 8 20 8s8 2.8 7.6 9c-2-3.4-4.6-4.6-6.4-4.8-1.6 1.6-4.6 2.8-8.8 4.8z" fill="${hcol}"/>`;
 if(style==="bun")top+=`<path d="${cap}c-1.6-2.9-4.2-4.1-7.5-4.1s-5.9 1.2-7.5 4.1z" fill="${hcol}"/>`;
 const beard=fh==="beard"?`<path d="M12.9 18.2c.2 5.6 3.2 8.6 7.1 8.6s6.9-3 7.1-8.6c-1 2.8-2.8 4.4-4.4 4.8-.8-.9-1.7-1.2-2.7-1.2s-1.9.3-2.7 1.2c-1.6-.4-3.4-2-4.4-4.8z" fill="${hcol}"/>`:fh==="stub"?`<path d="M13.2 19c.4 4.8 3.2 7.6 6.8 7.6s6.4-2.8 6.8-7.6c-1.4 2.4-3.8 3.6-6.8 3.6s-5.4-1.2-6.8-3.6z" fill="${hcol}" opacity=".28"/>`:fh==="mous"?`<path d="M17.4 21.6c1-.9 4.2-.9 5.2 0-.5.7-1.4.6-2.6.4-1.2.2-2.1.3-2.6-.4z" fill="${hcol}"/>`:"";
 const glasses=gl?`<g fill="none" stroke="#2f3640" stroke-width=".75"><rect x="14.6" y="15.9" width="4.6" height="3.4" rx="1.3"/><rect x="20.8" y="15.9" width="4.6" height="3.4" rx="1.3"/><path d="M19.2 17.2h1.6"/></g>`:"";
 const lines=age>=3?`<path d="M15.4 14.2h2.6M22 14.2h2.6" stroke="${skd}" stroke-width=".35" opacity=".7"/>`:"";
 return `<svg class="bface" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" fill="${bg}"/>${back}
<path d="M3.5 41c0-8.4 7.2-13.4 16.5-13.4S36.5 32.6 36.5 41z" fill="${shirt}"/>
<path d="M7.6 41c.3-6.6 3.2-10.6 8-12.2L20 34l4.4-5.2c4.8 1.6 7.7 5.6 8 12.2z" fill="${vest}"/>
<path d="M8.2 36.4h7.6M24.2 36.4h7.6" stroke="#e9ecef" stroke-width="1.5"/><path d="M15.6 28.8 20 34l4.4-5.2" fill="none" stroke="${bShade(vest,-.18)}" stroke-width=".6"/>
<path d="M16.9 22.4h6.2v6.4c0 1.6-1.4 3-3.1 3s-3.1-1.4-3.1-3z" fill="${skd}"/>
<circle cx="12.7" cy="18" r="1.7" fill="${skd}"/><circle cx="27.3" cy="18" r="1.7" fill="${skd}"/>
<ellipse cx="20" cy="17.4" rx="7.3" ry="8.4" fill="${sk}"/>${beard}
<path d="M15.8 15.2q1.5-.8 3 0M21.2 15.2q1.5-.8 3 0" fill="none" stroke="${bShade(hcol,-.1)}" stroke-width=".85" stroke-linecap="round"/>
<circle cx="17.3" cy="17.6" r=".9" fill="#1f2328"/><circle cx="22.7" cy="17.6" r=".9" fill="#1f2328"/>
<path d="M20 18.4v2.4" stroke="${skd}" stroke-width=".7" stroke-linecap="round"/>
<path d="M18.1 22.6q1.9 1.3 3.8 0" fill="none" stroke="#9a4c3a" stroke-width=".8" stroke-linecap="round"/>${lines}${top}${glasses}</svg>`}
// Avatars: people get a face; organisations get a plain icon disc.
const BORGAV=[[/commissioner|tribunal/i,"shield","#2b3a55"],[/dvsa|dvla|examiner/i,"shield","#0a62c9"],[/hmrc|payroll|charges|insolv|bank/i,"pound","#18794e"],[/dealer|workshop|garage/i,"wrench","#5b6068"],
 [/reminder|office/i,"cal","#6b4fd8"],[/news/i,"doc","#5b6068"],[/border|eurotunnel|transport for london|tfl|police/i,"map","#b45d00"],[/customer|ltd|plc|logistics|foods|freight|haulage|group|supplies|retail/i,"box","#b45d00"]];
function bAvH(name,big){const n=String(name||"?"),first=n.split(/[ ,.]/)[0],drv=(typeof G!=="undefined"&&G&&G.drv||[]).some(d=>n===d.n||n.startsWith(d.n+" ")||n.startsWith(d.n+","));
 const person=drv||/driver|director|foreman|secretary|mechanic|manager|fitter|planner|accountant|supervisor/i.test(n)||(typeof BFN!=="undefined"&&BFN.includes(first)&&!/ltd|plc|&/i.test(n));
 if(/^(TC|VE)$/.test(n))return `<span class="gav gorg${big?" big":""}" style="--av:${n==="TC"?"#2b3a55":"#0a62c9"}">${ic("shield")}</span>`;
 if(!person){const org=BORGAV.find(o=>o[0].test(n))||[0,"box","#b45d00"];return `<span class="gav gorg${big?" big":""}" style="--av:${org[2]}">${ic(org[1])}</span>`}
 return `<span class="gav gpt${big?" big":""}" title="${esc(n)}">${bFace(n)}</span>`}
// ---------- lorries: side view, facing right, firm livery ----------
const BLIV={cab:"#1d5bd6",cabD:"#164aad",band:"#1d5bd6",curt:"#f2f4f7",curtD:"#dfe3e9"};
function bBody(v){if(!v)return "curtain";if(v.body)return v.body;if(v.tl)return "box";const h=bHash(String(v.reg||v.id))%100,c={artic:[55,75],r26:[50,72],r18:[38,75]}[v.t]||[60,80];return h<c[0]?"curtain":h<c[1]?"box":"fridge"}
function bLorry(t,o={}){const u=o.u||.5,L=BLIV,CO=(typeof G!=="undefined"&&G&&G.cos)||{},bt=o.body||(o.v?bBody(o.v):"curtain"),tl=!!(o.v&&o.v.tl),
 wl=(x,r=7.4)=>`<g><circle cx="${x}" cy="52" r="${r}" fill="#22262b"/><circle cx="${x}" cy="52" r="${r*.52}" fill="${CO.chrome?"#eef1f5":"#c9ced6"}"/>${CO.chrome?`<circle cx="${x}" cy="52" r="${r*.4}" fill="none" stroke="#b5bcc6" stroke-width=".6"/>`:""}<circle cx="${x}" cy="52" r="${r*.18}" fill="#7c838d"/></g>`,
 flap=x=>`<rect x="${x}" y="46.6" width="1.7" height="8" rx=".5" fill="#22262b"/>`,
 guard=(a,b)=>`<rect x="${a}" y="${46}" width="${b-a}" height="2.2" rx="1" fill="#9aa1ab"/>`,
 cab=(x,top)=>{const h=46-top;return `<g><path d="M${x} 46V${top+5}q0-5 5-5h22q5 0 6.4 4.4l2.4 ${h-14}q.6 2.4.6 5V46z" fill="${L.cab}"/>
  <path d="M${x+25} ${top+3.2}h3.2q3 0 4 3l2.2 ${Math.round(h*.36)}h-9.4z" fill="#cfe2f6"/><path d="M${x+25} ${top+3.2}h3.2q3 0 4 3l.8 3h-8z" fill="#e8f1fb"/>
  <rect x="${x+9}" y="${top+4}" width="12.6" height="${Math.round(h*.3)}" rx="1.6" fill="#cfe2f6"/>
  <path d="M${x+7.4} ${top+3}V44" stroke="${L.cabD}" stroke-width=".8"/><rect x="${x+21}" y="${top+Math.round(h*.46)}" width="3.4" height="1.2" rx=".6" fill="${L.cabD}"/>
  <rect x="${x+34.6}" y="${top+Math.round(h*.56)}" width="3.2" height="${Math.round(h*.3)}" rx="1" fill="${L.cabD}"/><path d="M${x+35} ${top+Math.round(h*.6)}h2.6M${x+35} ${top+Math.round(h*.68)}h2.6M${x+35} ${top+Math.round(h*.76)}h2.6" stroke="#9fb7e6" stroke-width=".6"/>
  <rect x="${x+33}" y="42.4" width="7" height="3.6" rx="1.2" fill="#2a2f36"/><rect x="${x+36}" y="39.4" width="3.4" height="2" rx=".8" fill="#ffe9a8"/>
  <path d="M${x+37} ${top+4}l3.6-.6v9" stroke="#2a2f36" stroke-width="1" fill="none"/><rect x="${x+39.4}" y="${top+8}" width="2.2" height="6" rx=".8" fill="#2a2f36"/>
  <rect x="${x+1}" y="${top-.6}" width="30" height="1.6" rx=".8" fill="${L.cabD}"/>
  <rect x="${x+10}" y="44.2" width="7" height="1.6" rx=".6" fill="#2a2f36"/>
  <path d="M${x+1} ${top+5}q0-4.4 4.4-4.4h21.6q3.4 0 4.8 3l.6 2.4H${x+1}z" fill="#fff" opacity=".12"/>
  ${CO.lights?(t==="artic"?`<rect x="${x+3.2}" y="1.3" width="11" height="2.4" rx="1" fill="#c9ced6"/>${[0,1,2].map(i=>`<circle cx="${x+5.4+i*3.4}" cy="2.5" r=".95" fill="#ffd166"/>`).join("")}`:`<rect x="${x+3}" y="${top-3.2}" width="24" height="2.4" rx="1" fill="#c9ced6"/>${[0,1,2,3,4].map(i=>`<circle cx="${x+6+i*4.6}" cy="${top-2}" r=".95" fill="#ffd166"/>`).join("")}`):`<rect x="${x+4}" y="${top-1.8}" width="2.4" height="1.4" rx=".5" fill="#f5a524"/><rect x="${x+24}" y="${top-1.8}" width="2.4" height="1.4" rx=".5" fill="#f5a524"/>`}</g>`},
 body=(a,b,top,curtain=bt==="curtain")=>`<g><rect x="${a}" y="${top}" width="${b-a}" height="${44-top}" rx="1.8" fill="${bt==="curtain"?L.curt:"#f8f9fb"}"/>
  ${bt!=="curtain"?`<path d="M${a+3.2} ${top+2.6}V41.4" stroke="#c9cfd7" stroke-width=".7"/><rect x="${a+1.2}" y="${top+(44-top)*.45}" width="1.4" height="5" rx=".6" fill="#9aa1ab"/>${[0.18,0.82].map(f=>`<rect x="${a+.4}" y="${(top+(44-top)*f).toFixed(1)}" width="1.6" height="2.6" rx=".5" fill="#9aa1ab"/>`).join("")}`:""}
  ${bt==="fridge"?`<rect x="${b-2}" y="${top+3}" width="7" height="${Math.round((44-top)*.42)}" rx="1.4" fill="#d5dae1" stroke="#aab1bb" stroke-width=".6"/>${[0,1,2,3].map(i=>`<path d="M${b-.6} ${(top+6+i*3).toFixed(1)}h4.2" stroke="#9aa1ab" stroke-width=".6"/>`).join("")}`:""}
  ${tl?`<rect x="${a-2.8}" y="${top+(44-top)*.38}" width="2.8" height="${(44-top)*.62-2}" rx=".6" fill="#6b727c"/>`:""}
  ${curtain?[...Array(Math.max(2,Math.floor((b-a)/11)))].map((_,i,A)=>`<path d="M${(a+(b-a)/(A.length)*(i+.5)).toFixed(1)} ${top+3}V${41}" stroke="${L.curtD}" stroke-width=".6"/>`).join(""):""}
  <rect x="${a}" y="${top}" width="${b-a}" height="2.4" rx="1" fill="#c3c9d2"/><rect x="${a}" y="${36}" width="${b-a}" height="4.2" fill="${L.band}"/><rect x="${a}" y="${41.6}" width="${b-a}" height="2.8" rx=".8" fill="#9aa1ab"/>
  <rect x="${a+4}" y="${top+5}" width="${Math.min(26,(b-a)*.28)}" height="3.4" rx="1.7" fill="${L.band}" opacity=".9"/>
  ${CO.stripe?`<rect x="${a}" y="33.6" width="${b-a}" height="1.1" fill="#c9a227"/>`:""}
  ${[...Array(Math.max(2,Math.floor((b-a)/38)))].map((_,i,A)=>`<circle cx="${(a+8+(b-a-16)/(A.length-1||1)*i).toFixed(1)}" cy="43" r=".9" fill="#f5a524"/>`).join("")}</g>`,
 chassis=(a,b)=>`<rect x="${a}" y="44" width="${b-a}" height="3.6" rx="1" fill="#3a4048"/>`;
 let g="",W;
 // side view facing right: cab at the front (right), axles where a real lorry has them
 const under=x=>`<rect x="${x-3}" y="45.4" width="7" height="4.6" rx="1" fill="#3a4048"/>`,tank=(a,b)=>`<rect x="${a}" y="44.6" width="${b-a}" height="6.4" rx="1.8" fill="#b6bcc5"/><rect x="${a+1.5}" y="45.6" width="${b-a-3}" height="1.2" rx=".6" fill="#d7dbe1"/>`;
 if(t==="artic"){W=214;g=`<ellipse cx="108" cy="60" rx="104" ry="2.6" fill="#000" opacity=".08"/>`+chassis(4,162)+under(5)+flap(14.6)+wl(24)+wl(38)+wl(52)+guard(62,112)+`<rect x="121" y="46" width="2.4" height="8.6" fill="#6b727c"/><rect x="118.4" y="54" width="7.6" height="1.8" rx=".6" fill="#6b727c"/>`+body(2,164,4)+chassis(150,208)+`<rect x="144" y="40.6" width="22" height="4.4" rx="1.2" fill="#2a2f36"/>`+`<rect x="2" y="37.6" width="2.6" height="4.4" rx=".8" fill="#d7263d"/>`+tank(169,186)+`<path d="M167.4 12V6q0-2 2-2h9l10.6 8z" fill="${L.cabD}"/>`+cab(166,12)+flap(135.8)+wl(145,7.4)+wl(160,7.6)+wl(197,7.6)}
 else if(t==="r26"){W=170;g=`<ellipse cx="86" cy="60" rx="82" ry="2.6" fill="#000" opacity=".08"/>`+chassis(4,164)+under(5)+flap(26.6)+wl(36)+wl(51)+guard(61,100)+body(2,120,6)+`<rect x="2" y="37.6" width="2.6" height="4.4" rx=".8" fill="#d7263d"/>`+tank(103,119)+cab(122,12)+wl(152)}
 else if(t==="r18"){W=154;g=`<ellipse cx="78" cy="60" rx="74" ry="2.6" fill="#000" opacity=".08"/>`+chassis(4,148)+under(5)+flap(22.6)+wl(32)+guard(42,84)+body(2,104,8)+`<rect x="2" y="37.6" width="2.6" height="4.4" rx=".8" fill="#d7263d"/>`+tank(87,103)+cab(106,13)+wl(136)}
 else return vVeh(t,u*1.4);
 const vor=o.vor?`<g transform="translate(${W/2-9} 14)"><circle cx="9" cy="9" r="9" fill="#c42b2b"/><path d="M5.6 9h6.8" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g>`:"";
 return `<svg class="blorry" viewBox="0 0 ${W} 64" width="${Math.round(W*u)}" height="${Math.round(64*u)}" aria-hidden="true">${g}${vor}</svg>`}

// ---------- the depot: home screen scene ----------
function bFleetDue(){let n=0;try{n+=bCal().filter(x=>x.d-G.day<=7).length}catch(e){}n+=G.veh.reduce((s,v)=>s+v.faults.filter(f=>!f.hidden&&!f.fixed).length,0);return n}
function bOfficeDue(){const un=G.phone.filter(m=>!m.read||m.ans==null&&bNeedsAns(m)).length;let oc=(G.pi&&G.pi.st!=="done"?1:0)+(G.mv&&G.mv.st==="booked"?1:0)+(G.vatR&&!G.vatR.sub?1:0);try{if(typeof bQDue==="function"&&bQDue()[1])oc++}catch(e){}return [un,oc]}
function bSky(){const m=G.phase==="run"?G.t:G.phase==="report"?18*60:5*60+45,hr=m/60;
 return hr<7?["#f6dfcf","#eaf0f8"]:hr<9?["#e6eefa","#f3f6fb"]:hr<16?["#d9e7f8","#f2f6fb"]:hr<18?["#efe0d2","#eef1f7"]:["#c9cfe4","#e7e3ee"]}
function bDepot(){if(!G||!G.oc)return "";const S=bSky(),[un,oc]=bOfficeDue(),fd=bFleetDue(),cap=G.oc.cap,V=G.veh,run=G.phase==="run";
 const out=v=>run&&G.trips&&G.trips.some(tr=>tr.v===v.id&&G.t>=tr.st&&G.t<tr.en),away=v=>!!v.loc,shop=v=>!!v.vor&&!out(v)&&!away(v);
 const parked=V.filter(v=>!out(v)&&!away(v)&&!shop(v)),gone=V.filter(v=>out(v)||away(v)),ws=V.filter(shop);
 const free=G.drv.filter(d=>!d.sick&&!d.onhol&&!d.off&&!d.loc&&!(run&&G.trips&&G.trips.some(tr=>tr.d===d.id&&G.t>=tr.st&&G.t<tr.en))).slice(0,3);
 const badge=(x,y,n,lab)=>n?`<g class="dbad" transform="translate(${x} ${y})"><circle r="9" fill="#c42b2b"/><circle r="9" fill="none" stroke="#fff" stroke-width="2"/><text y="3.6" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">${n>9?"9+":n}</text><title>${lab}</title></g>`:"";
 const sign=(x,y,w,t)=>`<rect x="${x}" y="${y}" width="${w}" height="11" rx="2.5" fill="#1f2328"/><text x="${x+w/2}" y="${y+8}" text-anchor="middle" font-size="7" font-weight="700" letter-spacing=".8" fill="#fff">${t}</text>`;
 // bays: front row (closer, bigger) fills first, then the back row; up to 7 shown
 const nb=Math.min(7,Math.max(cap,V.length)),n0=Math.min(3,nb),n1=Math.min(4,nb-n0),slots=[];
 for(let i=0;i<n0;i++)slots.push({x:14+i*111,y:202,w:104,sc:.48});
 for(let i=0;i<n1;i++)slots.push({x:26+i*80,y:160,w:76,sc:.37});
 const LW={artic:214,r26:170,r18:154};let bays="",lor="",txt="";
 slots.forEach((s,i)=>{const d=s.sc>.4?26:20,first=i===0||(i===n0&&s.sc<.4);bays+=(first?`<path d="M${s.x} ${s.y+3}l${d*.25} -${d}" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`:"")+`<path d="M${s.x+s.w+(s.sc>.4?3.5:2)} ${s.y+3}l${d*.25} -${d}" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`;
  const v=parked[i],cx=(s.x+s.w/2+d*.12).toFixed(1);
  if(v){const lw=LW[v.t]||150,sc=Math.min(s.sc,(s.w-6)/lw),w=lw*sc;
   lor+=`<g class="dlor ${s.sc>.4?"rf":"rb"}" style="--i:${i}" data-a="dgo" data-v="fleet|Lorries" role="button" tabindex="0" aria-label="${esc(v.reg)}"><title>${esc(v.reg)} · ${esc(BV[v.t].n)}</title><g transform="translate(${(s.x+(s.w-w)/2+d*.12).toFixed(1)} ${(s.y-64*sc+1).toFixed(1)}) scale(${sc.toFixed(3)})">${bLorry(v.t,{u:1,v}).replace(/^<svg[^>]*>|<\/svg>$/g,"")}</g></g>`}
  else if(i<cap){const g=gone[i-parked.length],my=s.y-(s.sc>.4?13:10);txt+=`<text x="${cx}" y="${my-(g?2:-2)}" text-anchor="middle" font-size="${s.sc>.4?7.4:6.6}" font-weight="600" fill="#9aa0a8">${g?(away(g)?"Away overnight":"On the road"):"Free bay"}</text>${g?`<text x="${cx}" y="${my+7}" text-anchor="middle" font-size="6.4" fill="#aab0b7">${esc(g.reg)}</text>`:""}`}});
 const more=parked.length>slots.length?`<text x="352" y="208" text-anchor="end" font-size="8" font-weight="700" fill="#5b6068">+${parked.length-slots.length} more</text>`:"";
 const wsl=ws[0]?`<g transform="translate(252 95) scale(.27)">${bLorry(ws[0].t,{u:1,v:ws[0]}).replace(/^<svg[^>]*>|<\/svg>$/g,"")}</g>`:"";
 const wk=new Set(G.jobs.filter(j=>j.date===G.day&&j.a).map(j=>j.a.d)),ppl=free.map((d,i)=>{const x=130+i*12.5,c=["#f3c12e","#f08a2c"][bHash(d.n)%2],sk=BSKIN[(bHash(d.n)>>>1)%997%BSKIN.length];return `<g transform="translate(${x} 112.6)" class="${wk.has(d.id)?"dpw":""}"><g class="pb"><circle cx="0" cy="-17" r="3.2" fill="${sk}"/><path d="M-3.6 -12.4h7.2l.8 8h-8.8z" fill="${c}"/><path d="M-2.6 -4.4v6M2.6 -4.4v6" stroke="#2b3a55" stroke-width="2" stroke-linecap="round"/></g><title>${esc(d.n)}</title></g>`}).join("");
 const lit=G.phase==="report"||(run&&G.t>=17*60)||(!run&&G.phase!=="report");
 const win=(x,y)=>`<rect x="${x}" y="${y}" width="11" height="9" rx="1.2" fill="${lit?"#ffe8a3":"#bcd2ec"}"/>`;
 return `<div class="gform bdepot"><svg class="dscene" viewBox="0 0 360 236" role="img" aria-label="Your depot at ${esc(G.oc.n)}">
<defs><linearGradient id="dsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${S[0]}"/><stop offset="1" stop-color="${S[1]}"/></linearGradient></defs>
<rect width="360" height="118" fill="url(#dsky)"/>
<path d="M0 98c40-14 80-18 120-10s70 6 110-4 90-8 130 6v28H0z" fill="#dde5ef"/><path d="M0 108c50-8 110-10 170-4s120 2 190-6v20H0z" fill="#d2dbe6"/>
<circle cx="118" cy="98" r="9" fill="#b7cfae"/><circle cx="126" cy="102" r="7" fill="#a6c39c"/><rect x="117" y="102" width="2" height="12" fill="#8a7a63"/><circle cx="219" cy="100" r="7" fill="#b7cfae"/><rect x="218" y="104" width="2" height="10" fill="#8a7a63"/><rect y="112" width="360" height="124" fill="#e7eaee"/><rect y="215" width="360" height="21" fill="#dde1e6"/><path d="M0 225.5H360" stroke="#fff" stroke-width="1.4" stroke-dasharray="9 8"/><path d="M190 214l-8-100" stroke="#dde1e6" stroke-width="0"/><rect y="112" width="360" height="3" fill="#d5dae1"/>
<g class="dbld" data-a="dgo" data-v="office|" role="button" tabindex="0" aria-label="Office${un+oc?`: ${un+oc} need you`:""}">
 <rect x="12" y="52" width="98" height="62" rx="2" fill="#fbfcfd"/><rect x="10" y="48" width="102" height="6" rx="2" fill="#2b3340"/>
 ${[0,1,2,3,4,5].map(i=>win(20+(i%3)*30,62+Math.floor(i/3)*20)).join("")}<rect x="72" y="92" width="16" height="22" rx="1.5" fill="#4a5567"/><rect x="74" y="94" width="12" height="9" rx="1" fill="#bcd2ec"/>
 ${sign(26,36,70,"OFFICE")}<path d="M61 47v1" stroke="#1f2328" stroke-width="2"/></g>
<g class="dbld" data-a="dgo" data-v="fleet|Drivers" role="button" tabindex="0" aria-label="Drivers' room">
 <rect x="122" y="80" width="60" height="34" rx="2" fill="#f4f1e8"/><rect x="120" y="77" width="64" height="5" rx="1.5" fill="#6d6a61"/>${win(130,88)}${win(146,88)}<rect x="164" y="90" width="11" height="24" rx="1" fill="#8b8676"/>
 ${sign(124,64,56,"DRIVERS")}</g>
<g><rect x="194" y="76" width="28" height="4" rx="1.5" fill="#c42b2b"/><rect x="206" y="80" width="3" height="34" fill="#a3a8b0"/><rect x="200" y="96" width="9" height="18" rx="1.5" fill="#e9ecef"/><rect x="201.6" y="98" width="5.8" height="4" rx=".8" fill="#1f2328"/><text x="208" y="74" text-anchor="middle" font-size="6.6" font-weight="700" fill="#8a9099">FUEL</text></g>
<g class="dbld" data-a="dgo" data-v="fleet|Checks" role="button" tabindex="0" aria-label="Workshop${fd?`: ${fd} due or open`:""}">
 <path d="M226 114V58l55-16 55 16v56z" fill="#e3e8ee"/><path d="M224 59l57-17 57 17" fill="none" stroke="#2b3340" stroke-width="5" stroke-linejoin="round"/>
 ${[0,1,2,3,4,5,6,7,8,9,10].map(i=>`<path d="M${231+i*10} 60V114" stroke="#d3dae2" stroke-width="1"/>`).join("")}
 <rect x="247" y="70" width="68" height="44" rx="2" fill="${ws.length?"#3b4250":"#cbd3dc"}"/>${ws.length?"":[0,1,2,3,4,5,6,7].map(i=>`<path d="M247 ${74+i*5}h68" stroke="#b5bfca" stroke-width="1"/>`).join("")}${wsl}
 ${sign(250,48,62,"WORKSHOP")}</g>
<g class="dexit"><rect x="352" y="112" width="8" height="103" fill="#d5dbe2"/><rect x="354" y="106" width="3" height="10" rx="1" fill="#5b6068"/><circle class="dbeac" cx="355.5" cy="95" r="2.4" fill="#f5a524"/><rect x="334" y="98" width="24" height="10" rx="2" fill="#18794e"/><text x="341" y="105.4" text-anchor="middle" font-size="6" font-weight="800" letter-spacing=".5" fill="#fff">EXIT</text><path d="M350 103h5m-2-2.2 2.2 2.2-2.2 2.2" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
${bays}${txt}<g class="dppl">${ppl}</g>${lor}${more}
${badge(108,46,un+oc,"Office")}${badge(334,50,fd,"Workshop")}
</svg>
<div class="dcap"><b>${esc(G.oc.n)}</b><span>${V.length} of ${cap} spaces · ${parked.length} in the yard${gone.length?` · ${gone.length} out`:""}${ws.length?` · ${ws.length} off the road`:""}</span></div></div>`}
// tap a building: open that tab (and section)
const _bActArt=bActPlus;bActPlus=function(a,v){if(a==="hap"){try{const on=localStorage.getItem("tt_hap")!=="0";localStorage.setItem("tt_hap",on?"0":"1");if(!on)navigator.vibrate&&navigator.vibrate(15)}catch(e){}bRender();return 1}if(a==="dgo"){const [t,s]=String(v).split("|");if(s){G.sub=G.sub||{};G.sub[t]=s}if(typeof bHap==="function")bHap(8);return bAct("tab",t),1}return _bActArt(a,v)};
const _bPlanArt=bPlanScr;bPlanScr=function(){return bDepot()+_bPlanArt()};
try{Object.assign(window.__boss,{bFace,bAvH,bLorry,bDepot})}catch(e){}

// ---------- shorter guide, shown only where it applies ----------
const BCOX={price:"Tap Price all to quote every job at your rate card: full cost plus a margin. Too high loses the work; too low loses money.",
 plan:"Tap Plan on a driver, pick a lorry and add jobs. Red means the plan breaks the rules.",
 phone:"Drivers report defects and ask for time off. Answer before you start: every answer is a real rule.",
 start:"Every driver has a legal plan? Start the day.",watch:"Tap a lorry to see its tachograph. Calls come in as the day runs.",
 report:"Customers pay in 30 days, but fuel went out today. That gap is why profit isn't cash.",
 office:"Your paperwork lives in Office: tacho analysis, downloads, licence checks and VAT.",
 fleet:"Fleet holds inspection and test dates, defects and your drivers. Book inspections before they fall due.",
 money:"Bank, money owed, cash flow and profit. VAT you collect goes to HMRC.",week:"Wages, leases and rent go out on Friday. That's the guide done."};
BCO.forEach(s=>{if(BCOX[s.id])s.x=BCOX[s.id]});
const BCOTAB={price:["today"],plan:["today"],phone:["today","phone"],start:["today"],watch:["today"],report:["today"],office:["today","office"],fleet:["today","fleet"],money:["today","money"],week:["today"]};
const _bCoachArt=bCoachCard;bCoachCard=function(){const s=typeof bCoachStep==="function"?bCoachStep():null;if(s&&BCOTAB[s.id]&&!BCOTAB[s.id].includes(G.tab))return "";return _bCoachArt()};

// ---------- tab icons: one matched set, outline at rest, tinted fill when chosen ----------
const BTI={today:'<circle class="f" cx="12" cy="12" r="4.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>',
 phone:'<rect class="f" x="6.5" y="2.8" width="11" height="18.4" rx="2.8"/><path d="M10.5 17.6h3"/>',
 office:'<path class="f" d="M4.5 20.5V5.8c0-.8.6-1.4 1.4-1.4h7.7c.8 0 1.4.6 1.4 1.4v14.7z"/><path class="f" d="M15 9.5h3.1c.8 0 1.4.6 1.4 1.4v9.6H15"/><path d="M3 20.5h18M8 8h3.5M8 11.5h3.5M8 15h3.5"/>',
 fleet:'<path class="f" d="M2.8 6.2h10.7v10H2.8z"/><path class="f" d="M13.5 9.2h3.8l2.9 3.4v3.6h-6.7z"/><circle cx="6.6" cy="17.6" r="1.9"/><circle cx="16.8" cy="17.6" r="1.9"/>',
 money:'<circle class="f" cx="12" cy="12" r="9"/><path d="M14.6 8.4c-.6-1-1.5-1.5-2.6-1.5-1.6 0-2.6 1.1-2.6 2.6v6.6M8.2 12.2h4.8M8.2 16.1h7"/>',
 people:'<circle class="f" cx="9" cy="8" r="3.6"/><path class="f" d="M2.8 20c0-3.6 2.8-6 6.2-6s6.2 2.4 6.2 6z"/><path d="M15.5 4.6a3.4 3.4 0 0 1 0 6.6M17.5 14.4c2.2.7 3.7 2.8 3.7 5.6"/>',
 biz:'<rect class="f" x="3" y="7.5" width="18" height="12.5" rx="2"/><path d="M9 7.5V5.2c0-.6.5-1 1-1h4c.6 0 1 .4 1 1v2.3M3 13h18"/>',
 grow:'<rect class="f" x="3.8" y="13.4" width="4" height="6.8" rx="1"/><rect class="f" x="10" y="9.4" width="4" height="10.8" rx="1"/><rect class="f" x="16.2" y="4.6" width="4" height="15.6" rx="1"/>'};
const _bTabsArt=bTabs;bTabs=function(){return _bTabsArt().replace(/(<button type="button" data-a="tab" data-v="(\w+)"[^>]*>)<svg[^>]*>[\s\S]*?<\/svg>/g,(m,b,k)=>BTI[k]?`${b}<svg class="i tbi" viewBox="0 0 24 24" aria-hidden="true">${BTI[k]}</svg>`:m)};

// ---------- app mark (icon + splash) ----------
const BMARK=`<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="bmk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2d6ff0"/><stop offset="1" stop-color="#1240a8"/></linearGradient></defs><rect width="100" height="100" rx="22" fill="url(#bmk)"/>
<path d="M37 21l5.5 4.6L50 18l7.5 7.6L63 21l-2 9.4H39z" fill="#f6c343"/>
<path d="M27 36q0-4.5 4.5-4.5h37q4.5 0 4.5 4.5v37H27z" fill="#fff"/><rect x="25.5" y="31" width="49" height="5" rx="2.5" fill="#dbe5f7"/>
<path d="M31.5 39.5h37l-1.6 12h-33.8z" fill="#2f6ae0"/><path d="M36 51.5l11-12h6l-11 12z" fill="#fff" opacity=".22"/>
<path d="M16.5 38h4.6q1.4 0 1.4 1.4v16q0 1.4-1.4 1.4h-4.6zM83.5 38h-4.6q-1.4 0-1.4 1.4v16q0 1.4 1.4 1.4h4.6z" fill="#fff"/><path d="M22.5 42h4.5M73 42h4.5" stroke="#fff" stroke-width="2"/>
<rect x="33" y="55" width="34" height="13" rx="2.4" fill="#1446b8"/><path d="M36 58.5h28M36 61.5h28M36 64.5h28" stroke="#fff" stroke-width="1.4" opacity=".5"/>
<rect x="23" y="69" width="54" height="9" rx="3" fill="#dbe5f7"/><rect x="26" y="71" width="8" height="4.4" rx="1.6" fill="#ffd66b"/><rect x="66" y="71" width="8" height="4.4" rx="1.6" fill="#ffd66b"/><rect x="42" y="71.2" width="16" height="4.2" rx="1" fill="#ffd66b"/>
<rect x="28" y="78" width="11" height="8" rx="2" fill="#0c2a6e"/><rect x="61" y="78" width="11" height="8" rx="2" fill="#0c2a6e"/></svg>`;
let BSPL=0;function bSplash(){if(BSPL)return;BSPL=1;try{if(sessionStorage.getItem("tb_spl"))return;sessionStorage.setItem("tb_spl","1")}catch(e){}
 const d=document.createElement("div");d.className="bspl";d.innerHTML=`<div class="bspi">${BMARK}<b>Transport Boss</b><i><i></i></i></div>`;document.body.appendChild(d);
 setTimeout(()=>{d.classList.add("out");setTimeout(()=>d.remove(),450)},matchMedia("(prefers-reduced-motion:reduce)").matches?500:1100)}
const _bRenArt=bRender;bRender=function(){_bRenArt();{const gi=document.querySelector("#v-game .gtopb .gname i");if(gi&&!gi.dataset.mk){gi.dataset.mk=1;gi.classList.add("gmk");gi.innerHTML=BMARK}}if(location.hash===""||location.hash.startsWith("#game"))bSplash()};

// ---------- feel: haptics where the phone supports them, and small transitions ----------
const BRM=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
function bHap(p){try{if(localStorage.getItem("tt_hap")==="0"||!navigator.vibrate)return;navigator.vibrate(p)}catch(e){}}
const _bSfxArt=bSfx;bSfx=function(k){_bSfxArt(k);bHap(k==="ring"?[40,60,40,60,40]:k==="ach"?[18,40,28]:k==="cash"?12:8)};
// a light tick on taps
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest(".game .btn,.game .gtabs button,.game .gsubt button,.game .gmini,.gsheet .btn,.gsheet .gch button,.game .bopt");if(t&&!t.disabled)bHap(t.matches(".btn")?10:6)},true);
// content eases in when you change tab or section (not on every live refresh)
let BLASTV="";const _bRenArt2=bRender;bRender=function(){_bRenArt2();const el=bEl&&bEl();if(!el||!G)return;
 const key=[G.stage,G.tab,G.sub&&G.sub[G.tab],G.phase,G.ts,G.step,G.over?1:0].join("|");if(key===BLASTV||BRM()){BLASTV=key;return}BLASTV=key;
 const pn=el.querySelector(".gpanel")||el.querySelector(".gsetup,.gstart");if(!pn)return;[...pn.children].filter(c=>c.offsetParent!==null).slice(0,8).forEach((c,i)=>{c.classList.remove("bin");void c.offsetWidth;c.style.setProperty("--bi",i);c.classList.add("bin")});
 const on=el.querySelector(".btabs button.on .tbi");if(on){on.classList.remove("bpop");void on.getBoundingClientRect();on.classList.add("bpop")}};
// badge numbers bump when they change
let BBADGE="";const _bRenArt3=bRender;bRender=function(){_bRenArt3();const el=bEl&&bEl();if(!el)return;const now=[...el.querySelectorAll(".btabs em")].map(e=>e.parentElement.dataset.v+e.textContent).join();if(now!==BBADGE&&BBADGE&&!BRM())el.querySelectorAll(".btabs em").forEach(e=>e.classList.add("bbump"));BBADGE=now};
try{Object.assign(window.__boss,{bHap,bMsg})}catch(e){}

// ---------- pronouns follow the driver: messages were written "he/his"; swap them for a woman driver ----------
const BPMAP={he:"she",He:"She",him:"her",his:"her",His:"Her",himself:"herself"};
function bSwapPro(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(/got in at/.test(n.nodeValue))continue;n.nodeValue=n.nodeValue.replace(/\b(he|He|him|his|His|himself)\b/g,m=>BPMAP[m])}}
const bFemN=n=>BFEM.has(String(n||"").split(/[ ,.]/)[0]);let BPRN=null;
const _bRenArt4=bRender;bRender=function(){_bRenArt4();const el=bEl&&bEl();if(!el||!G||!G.drv)return;
 el.querySelectorAll(".bmsg").forEach(m=>{const t=m.textContent,ds=G.drv.filter(d=>new RegExp("\\b"+d.n+"\\b").test(t));if(ds.length===1&&bFemN(ds[0].n))bSwapPro(m)});
 if(G.call&&G.call.who)BPRN=G.call.who;const bc=el.querySelector(".bcall");if(bc&&BPRN){const d=G.drv.find(d=>BPRN===d.n||BPRN.startsWith(d.n+" ")||BPRN.startsWith(d.n+","));if(d&&bFemN(d.n))bSwapPro(bc)}};
