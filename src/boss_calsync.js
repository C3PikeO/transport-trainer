// ---------- v32c: approvals go on the calendar (Mitchell: "when I approve things in messages it should be added to the calendar") ----------
// "Can I have Friday off for a family thing?" now books that Friday as leave (d.hol); approved holiday / Friday off / Saturday work
// say so in the reply. The calendar also lists dates the game already stored but never showed: Saturday work, drivers leaving,
// fixed-term contracts ending, pay reviews due, time off sick.
function bNextFri(day){const w=bDow(day);return day+(w<4?4-w:w===4?7:11-w)}
const _bMsgAnsCs=bMsgAns;bMsgAns=function(id,i){const m=(G.phone||[]).find(x=>x.id===id);const r=_bMsgAnsCs.apply(this,arguments);
 try{if(m&&i===0){const add=t=>{if(m.out&&m.out[2]!=null&&!/calendar/.test(m.out[2]))m.out[2]+=` ${t}`};
  if(m.kind==="staff"&&/Friday off/.test(m.txt||"")){const d=G.drv.find(x=>x.n===m.from);if(d){const f=bNextFri(m.day);d.hol=d.hol||[];if(!d.hol.includes(f)){d.hol.push(f);d.leave=(d.leave||0)+1}
    G.jobs.filter(j=>j.date===f&&j.a&&j.a.d===d.id&&j.leg!==2).forEach(j=>{j.a=null;j.state="open"});
    if(m.out){m.out[1]="Booked as leave";m.out[2]=`${d.n} is off on ${bfds(f)}. It counts against their 28 days' holiday (${Math.max(0,28-d.leave)} left), even if they "make it up". It's on your calendar.`}}}
  else if(m.kind==="hol")add("It's on your calendar.");
  else if(m.kind==="sat"&&m.data&&m.data.ids&&m.data.ids[i]!=null){const d=bDrv(m.data.ids[i]);if(d&&d.sat){d.satDay=m.day+1;add("It's on your calendar.")}}}}catch(e){console.error(e)}
 return r};
const _bWItCs=bWItems;bWItems=function(){const L=_bWItCs();try{const add=(d,c,t,s)=>{if(d!=null&&!isNaN(d))L.push({d:Math.round(d),c,t,s:s||"",a:"",v:""})};
 (G.drv||[]).filter(d=>!d.agency).forEach(d=>{
  if(d.satDay!=null&&d.satDay>=G.day-7)add(d.satDay,"drv",`Saturday work: ${d.n}`,d.sat?`${bTown(d.sat.from)} to ${bTown(d.sat.to)} · reduced weekly rest`:"Reduced weekly rest");
  if(d.quit)add(d.quit,"drv",`${d.n} leaves`,"Last day with you");
  if(d.ct&&d.ct.end&&!d.quit)add(d.ct.end,"drv",`Contract ends: ${d.n}`,"Fixed term: renew or it ends (that's a dismissal in law)");
  if(d.ct&&d.ct.rev)add(d.ct.rev,"drv",`Pay review: ${d.n}`,"Yearly pay review due");
  if(d.lta&&d.lta.until>=G.day)add(d.lta.until,"drv",`${d.n} back from sick leave`,"Expected return");
  if(d.inj&&d.inj>=G.day)add(d.inj,"drv",`${d.n} back after injury`,"Expected return")});
 L.sort((a,b)=>a.d-b.d||(a.c<b.c?-1:1))}catch(e){console.error(e)}return L};
try{Object.assign(window.__boss,{bWItems,bMsgAns,bNextFri})}catch(e){}
