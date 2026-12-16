// ---------- v20: drivers away overnight (Mitchell: "how to track the overnight driver") ----------
// bEndDay records where each night-out driver parked, when, and how they're sleeping; a Yard card shows it.
const _bEndAway=bEndDay;bEndDay=function(){const trips=(G.trips||[]).slice(),day=G.day;const r=_bEndAway.apply(this,arguments);
 try{trips.forEach(tr=>{if(!tr.away)return;const d=bDrv(tr.d),v=bVeh(tr.v);if(!d||!v||!d.loc)return;
  const drv=tr.segs.filter(s=>s.ty==="drive").reduce((a,s)=>a+(s.e-s.s),0),j=G.jobs.find(x=>x.leg===2&&x.a&&x.a.d===d.id);
  d.aw={day,at:d.loc,end:bTripEnd(tr),drv,v:v.id,cab:!!BV[v.t].sleep,j:j?j.id:null}})}catch(e){console.error(e)}
 return r};
function bAwayList(){return (G.drv||[]).filter(d=>d.loc&&d.aw&&d.aw.at===d.loc)}
function bAwayCard(){const L=bAwayList();if(!L.length)return"";const pl=k=>esc(BPL[k][0].split(",")[0]);
 return `<div class="gform baway"><h3 class="gfh">Away overnight <small>${L.length} driver${L.length>1?"s":""}</small></h3>${L.map(d=>{const a=d.aw,v=bVeh(a.v),j=a.j!=null?G.jobs.find(x=>x.id===a.j):null,end=a.end%24,r11=(a.end+11)%24,r9=(a.end+9)%24;
  const home=G.oc?bRtH(a.at,G.oc.k):0;
  return `<div class="bawr">${bAvH(d.n)}<div class="bawt"><b>${esc(d.n)} · ${pl(a.at)}</b>
  <span>Parked up at ${ghm(end)} with ${v?esc(v.reg):"the lorry"} · ${a.cab?"sleeping in the sleeper cab (allowance and secure parking)":"in a hotel: a day cab has no bunk"}</span>
  <span>Drove ${gdur(a.drv)} today · rest until ${ghm(r11)} (regular 11 h)${(d.rdr||0)<3?`, or ${ghm(r9)} on a reduced 9 h rest`:""}</span>
  ${j?`<span class="bawn">Tomorrow: deliver ${esc(j.load.split(",")[0].toLowerCase())} for ${esc(j.c)} by ${ghm(j.due)}, then about ${gdur(home)} back to the yard</span>`:`<span class="bawn">No load booked for tomorrow: find a backload or the lorry comes home empty</span>`}</div></div>`}).join("")}</div>`}
const _bRenAway=bRender;bRender=function(){_bRenAway();if(typeof document==="undefined"||!G||G.tab!=="today")return;
 try{const el=bEl&&bEl();if(!el||el.querySelector(".baway"))return;const dep=el.querySelector(".bdepot");const h=bAwayCard();if(dep&&h)dep.insertAdjacentHTML("afterend",h)}catch(e){console.error(e)}};
