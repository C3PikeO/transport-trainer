// ---------- v20b: running out of driving time on the road ----------
// If extra work or delays push a driver's day past the daily driving limit, the driver phones before it happens.
// Right answer: stop at a safe place, take the daily rest (in a sleeper cab, or a hotel), finish tomorrow.
// Overtime pay doesn't change the law; the "reach home" extension is only for unforeseen events, up to 1 hour
// (2 hours before a regular weekly rest, after a 30-minute break), and never for planned extra work.
function bDrvLim(d){return (d.wk.days||[]).filter(x=>x>9.01).length<2?10:9}
function bOohCheck(){if(G.phase!=="run")return;(G.trips||[]).forEach(tr=>{if(tr.oohLoc||tr.oohPush||tr.ev.some(x=>x.k==="ooh"&&!x.fired))return;const d=bDrv(tr.d);if(!d)return;
 const lim=bDrvLim(d),drv=tr.segs.filter(s=>s.ty==="drive"),tot=drv.reduce((a,s)=>a+s.e-s.s,0);const late=bTripEnd(tr)>23.85;if(tot<=lim+.02&&!late)return;
 let acc=0,at=null;for(const s of drv){const len=s.e-s.s;if(acc+len>=lim-.25){at=s.s+Math.max(0,lim-.25-acc);break}acc+=len}
 if(at==null||late&&at>23.3){const ls=drv.filter(x=>x.s<23.3).pop();at=Math.min(at==null?23.3:at,23.3,ls?Math.max(ls.s,ls.e-.25):23.3)}at=Math.max(at,G.t+.05);if(at>=bTripEnd(tr))return;tr.ev.push({k:"ooh",at,lim,tot,late})})}
function bOohTown(tr){const s=bSegAt(tr,G.t);let k=null;if(s&&s.ty==="drive"&&s.from&&s.to)k=(G.t-s.s)>(s.e-G.t)?s.to:s.from;
 if(!k){const p=tr.segs.filter(x=>x.e<=G.t&&(x.to||x.from)).pop();k=p?(p.to||p.from):null}if(!k){const L=tr.segs.filter(x=>x.s<=G.t&&x.to).pop();k=L?L.to:G.oc.k}return BPL[k]?k:G.oc.k}
const _bFireH=bFire;bFire=function(tr,e){if(tr&&tr.oohLoc&&e&&e.k!=="ooh"){return}if(e&&e.k==="ooh"){G.callsT=(G.callsT||0)+1;const d=bDrv(tr.d),v=bVeh(tr.v),k=bOohTown(tr),cab=v&&BV[v.t].sleep;
 G.call={tr:tr.id,k:"ooh",who:d.n,loc:k,txt:`${e.tot>e.lim+.02?`I'm going to run out of driving time. The plan has me driving ${gdur(e.tot)} today and my limit is ${e.lim} hours.`:`This would have me working past midnight with no proper rest.`} I'm near ${BPL[k][0].split(",")[0]}${cab?" and I've got the sleeper cab":", and this is a day cab"}. What do you want me to do?`,
  opts:[[`Stop at the next safe place and take your daily rest${cab?" in the cab":": I'll book a hotel"}. Finish tomorrow`,0],["Push on and finish tonight: I'll pay you overtime",1],["Use the extension to get it done",2]],ex:!!tr.extraAdded,over:Math.max(0,e.tot-e.lim),lim:e.lim};
 bSave();if(typeof bSfx==="function")bSfx("ring");return}return _bFireH(tr,e)};
const _bAnsH=bAnswer;bAnswer=function(i){const c=G.call;if(c&&c.k==="extra"&&i===0){const tr=G.trips.find(x=>x.id===c.tr);if(tr)tr.extraAdded=1}
 if(!c||c.k!=="ooh"){const r=_bAnsH(i);try{bOohCheck()}catch(e){console.error(e)}return r}
 const tr=G.trips.find(x=>x.id===c.tr),d=tr&&bDrv(tr.d),v=tr&&bVeh(tr.v);let out;
 const stop=()=>{const T=G.t,left=tr.jobs.filter(id=>!tr.segs.some(s=>s.j===id&&s.end&&s.e<=T)),cab=v&&BV[v.t].sleep;
  left.forEach(id=>{const j=G.jobs.find(x=>x.id===id);if(!j)return;const loaded=tr.segs.some(s=>s.j===id&&/^Loading/.test(s.txt||"")&&s.e<=T+1e-6);
   if(loaded){j.two=1;j.leg=2;j.date=G.day+1;j.slot2=7+gri(0,3)*.5;j.ready=j.slot2-.35;j.due=j.slot2+.75;j.oohMoved=1;const cu=bCust(j.c);if(cu)cu.rel=Math.max(.5,(cu.rel||1)-.04)}
   else{j.date=G.day+1;j.a=null;j.oohMoved=1}});
  tr.jobs=tr.jobs.filter(id=>!left.includes(id));tr.oohLoc=c.loc;tr.away=1;
  bReplan(tr,T,[{k:"drive",h:.25,km:15,from:c.loc,to:c.loc,txt:"To safe parking for the night"},{k:"work",h:.25,txt:`Park up: daily rest ${cab?"in the sleeper cab":"in a hotel"}`}],{cut:1})};
 if(i===0){stop();out=["ok","Right call",`${d.n} stops and takes the daily rest${v&&BV[v.t].sleep?" in the sleeper cab (allowed when the lorry is parked and has a proper bunk)":" in a hotel"}. The load is delivered tomorrow: ring the customer now. You pay the hours worked and the night-out allowance: that's the cost of taking on extra work late in the day.`,["hours","dplan"]]}
 else if(i===1){tr.oohPush=1;G.miss.hours=(G.miss.hours||0)+1;G.rep=Math.max(0,G.rep-.3);d.fat=Math.min(100,(d.fat||0)+20);out=["bad","Infringement",`Overtime pay doesn't change the law: ${d.n} will go over the ${c.lim}-hour daily driving limit, it's on the tachograph, and a tired driver late at night is how crashes happen. The operator must not plan or pay in a way that leads to breaches.`,["hours","enf","fat"]]}
 else{const ok=!c.ex&&c.over<=1;tr.oohPush=1;if(ok){out=["mid","Only just",`The extension is for unexpected events only, up to 1 hour to reach base or home for the rest (2 hours before a regular weekly rest, after a 30-minute break). ${d.n} must record the reason on a printout. Fine this time, but plan more slack.`,["hrx"]]}
  else{G.miss.hours=(G.miss.hours||0)+1;G.rep=Math.max(0,G.rep-.2);out=["bad","Not allowed",c.ex?"The extension can't cover work you chose to add: it's only for unforeseen events like crashes or closures.":`The extension is at most 1 hour (2 hours before a regular weekly rest). ${d.n} is ${gdur(c.over)} over.`,["hrx","hours"]]}}
 G.call=null;G.lastOut=out;try{bWTop(out[3]);if(typeof bSfx==="function")bSfx(out[0]==="ok"?"ok":out[0]==="bad"?"bad":"tap")}catch(e){}bSave();return out};
// park the driver and lorry where they stopped, and pay for the night
const _bEndH=bEndDay;bEndDay=function(){try{(G.trips||[]).forEach(tr=>{if(!tr.oohLoc)return;const d=bDrv(tr.d),v=bVeh(tr.v);if(!d||!v)return;d.loc=tr.oohLoc;v.loc=tr.oohLoc;tr.away=1;
 if(G.oc&&tr.oohLoc===G.oc.k){d.loc=null;v.loc=null;tr.away=0;return}const hotel=!BV[v.t].sleep;bPay(-(hotel?115:55),`Night out, ${d.n} near ${BPL[tr.oohLoc][0]}: ${hotel?"hotel (day cab)":"allowance and secure parking"}`,"staff")})}catch(e){console.error(e)}return _bEndH.apply(this,arguments)};
const _bStartH=bStartDay;bStartDay=function(){const r=_bStartH.apply(this,arguments);try{bOohCheck()}catch(e){console.error(e)}return r};
