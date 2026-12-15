// ---------- tools v2: new tools ----------
Object.assign(P,{
 cal:"M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
 users:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
 fuel:"M3 22h12M4 9h10M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0V9.83a2 2 0 0 0-.59-1.42L18 5",
 shield:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4",
 calc:"M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h8",
 print:"M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
 plus:"M12 5v14M5 12h14",
 week:"M3 4h18v16H3zM3 9h18M8 4v16M13 4v16M18 4v16",
 search:"M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.35-4.35"
});
SRC.wtl=["Road Transport (Working Time) Regulations 2005, regulation 4","https://www.legislation.gov.uk/uksi/2005/639/regulation/4"];
SRC.ops=SRC.ops||["Drivers' hours: operator responsibilities","https://www.gov.uk/guidance/drivers-hours-goods-vehicles/5-responsibilities-of-vehicle-operators"];
SRC.photo=["Renew a photocard driving licence","https://www.gov.uk/renew-driving-licence"];
// tool catalogue (replaces v1 order)
TOOLS.splice(0,TOOLS.length,
 {id:"shift",g:"Drivers' hours",n:"Shift checker",d:"Check one shift against the break, daily driving and working time rules, under assimilated or GB domestic rules.",i:"clock",c:"var(--blue)",s:["hours","wt","gb"],k:["hours","breaks","wt","gb"]},
 {id:"week",g:"Drivers' hours",n:"Week rota checker",d:"Check a full week of shifts: daily rest, the 24-hour rule, 10-hour days, weekly rest and weekly limits.",i:"week",c:"var(--blue)",s:["hours","wt"],k:["breaks","weekly","hours"]},
 {id:"fort",g:"Drivers' hours",n:"Fortnight planner",d:"Plan two weeks of driving against the 10-hour, 56-hour and 90-hour limits.",i:"chart",c:"var(--blue)",s:["hours"],k:["hours","weekly"]},
 {id:"rest",g:"Drivers' hours",n:"Rest deadlines",d:"When the next daily and weekly rest must start, from the end of the last one.",i:"flame",c:"var(--blue)",s:["hours"],k:["breaks","weekly"]},
 {id:"comp",g:"Drivers' hours",n:"Weekly rest payback",d:"What a reduced weekly rest owes, and the date it must be paid back by.",i:"trend",c:"var(--blue)",s:["wkr"],k:["weekly"]},
 {id:"wtd",g:"Drivers' hours",n:"Working time average",d:"The 48-hour average over the reference period, with leave and sickness counted correctly.",i:"calc",c:"var(--blue)",s:["wt","wtl"],k:["wt"]},
 {id:"drv",g:"Compliance",n:"Driver compliance tracker",d:"Driver CPC, ADR certificates, licences, medicals and licence checks for every driver, with due dates.",i:"users",c:"var(--green)",s:["lic2","adrcard","photo","sd3"],k:["lic","drv","mgr"]},
 {id:"veh",g:"Compliance",n:"Vehicle compliance planner",d:"Safety inspections, annual tests, tachograph calibration and tyre age for every vehicle and trailer.",i:"shield",c:"var(--green)",s:["road","mot","ops"],k:["road","tacho"]},
 {id:"dl",g:"Compliance",n:"Download due dates",d:"Next driver card and vehicle unit downloads, and the records a driver must carry.",i:"doc",c:"var(--green)",s:["tacho"],k:["tacho"]},
 {id:"wts",g:"Compliance",n:"Weights and payload",d:"Maximum weight by vehicle and axles, payload, and gross and axle overload checks.",i:"truck",c:"var(--green)",s:["wts"],k:["wts"]},
 {id:"adr",g:"Compliance",n:"ADR small load check",d:"Add up a mixed dangerous goods load against the 1,000-point threshold.",i:"alert",c:"var(--green)",s:["hse","hsecrew"],k:["dg"]},
 {id:"fs",g:"Business",n:"Financial standing",d:"Money needed for your fleet, and a check of your average bank balance.",i:"star",c:"var(--purple)",s:["fs","fsd"],k:["fin","olic"]},
 {id:"cost",g:"Business",n:"Job costing",d:"Turn standing and running costs into a job cost, an hourly rate and a price.",i:"trend",c:"var(--purple)",s:[],k:["cost","cust"]},
 {id:"fuel",g:"Business",n:"Fuel and trip cost",d:"Fuel used and cost for a trip, cost per mile, and a yearly fuel budget.",i:"fuel",c:"var(--purple)",s:[],k:["cost","cust"]},
 {id:"cmr",g:"Business",n:"CMR claim limit",d:"The carrier's liability cap for lost or damaged goods on international work.",i:"truck",c:"var(--purple)",s:["cmr"],k:["intl"]},
 {id:"tax",g:"Business",n:"VAT, tax and ratios",d:"VAT, the registration threshold, Corporation Tax with marginal relief, and key ratios.",i:"doc",c:"var(--purple)",s:["vat","ct","ctm"],k:["fin"]},
 {id:"drill",g:"Exam and reference",n:"Exam sums drill",d:"Endless Paper 2-style calculations with fresh numbers each time, marked with full working.",i:"target",c:"var(--amber)",s:[],k:["cost","fin","dg","weekly","wts","intl"]},
 {id:"nums",g:"Exam and reference",n:"Key numbers",d:"Search every limit, time period and figure in the trainer in one place.",i:"book",c:"var(--amber)",s:[],k:[]}
);
const st3=(days)=>days==null?["","",""]:days<0?["bad","Overdue",`${-days} day${days===-1?"":"s"} overdue`]:days<=30?["warn","Due soon",`in ${days} day${days===1?"":"s"}`]:days<=90?["info","Upcoming",`in ${days} days`]:["good","OK",`in ${days} days`];
const chip=(c,t)=>`<span class="stat ${c}">${t}</span>`;
const addM=(d,m)=>new Date(d.getFullYear(),d.getMonth()+m,d.getDate());
const addY=(d,y)=>new Date(d.getFullYear()+y,d.getMonth(),d.getDate());
const uid=()=>Math.random().toString(36).slice(2,8);
const TODAY=()=>{const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())};
const DUE=(list)=>{list.sort((a,b)=>(a.days??1e9)-(b.days??1e9));const cnt=k=>list.filter(x=>st3(x.days)[0]===k).length;
 return `<div class="tiles">${[["bad","overdue","var(--red)"],["warn","due within 30 days","var(--amber)"],["info","due within 90 days","var(--blue)"],["good","OK","var(--green)"]].map(([k,l,c])=>`<div class="tile"><b style="color:${c}">${cnt(k)}</b><span>${l}</span></div>`).join("")}</div>
 <table class="dtab mt"><thead><tr><th>Item</th><th>Due</th><th>Status</th></tr></thead><tbody>${list.map(x=>{const s=st3(x.days);return `<tr><td><b>${esc(x.who)}</b><span>${esc(x.what)}${x.note?` · ${esc(x.note)}`:""}</span></td><td>${x.date?fD(x.date):"–"}</td><td>${x.flag?chip("bad",esc(x.flag)):x.days==null?chip("",""):chip(s[0],s[1])}<span class="small">${x.days==null?"":s[2]}</span></td></tr>`}).join("")||'<tr><td colspan="3" class="small">Nothing entered yet.</td></tr>'}</tbody></table>`};

// ===== week rota checker =====
const WDAY=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const WKEX=[["06:00","18:00",9,2],["06:00","18:00",9,2],["06:00","18:00",9,2],["06:00","18:00",9,2],["06:00","17:00",9,1.5],["","",0,0],["","",0,0]];
let wk=Array.isArray(tv.wk)&&tv.wk.length===7?tv.wk:WKEX.map(r=>r.slice());
TP.week={html:()=>`<p class="small">Enter each shift's start and finish times, and driving and other work in hours (for example 9 or 1.5). A finish earlier than the start means the shift ends the next day. Leave a day blank for a rest day. Check break timing within each shift with the shift checker.</p>
 <div class="wkgrid mt" id="wkg"></div>
 <div class="form mt">${S("k_pw","The weekly rest before this week was",[["r","Regular (45h+)"],["d","Reduced (24–45h)"]],"r")}</div>
 <div class="row mt"><button class="btn ghost" type="button" id="wkclr">Clear</button><button class="btn ghost" type="button" id="wkeg">Load example</button></div>`,
 init(){const draw=()=>{$("#wkg").innerHTML=`<span></span><span class="hd">Start</span><span class="hd">Finish</span><span class="hd">Driving</span><span class="hd">Other work</span>`+wk.map((r,i)=>`<span class="wl">${WDAY[i]}</span><input type="time" data-wi="${i}" data-wj="0" value="${r[0]}" aria-label="${WDAY[i]} start"><input type="time" data-wi="${i}" data-wj="1" value="${r[1]}" aria-label="${WDAY[i]} finish"><input type="number" min="0" max="15" step="0.25" inputmode="decimal" data-wi="${i}" data-wj="2" value="${r[2]||""}" placeholder="0" aria-label="${WDAY[i]} driving hours"><input type="number" min="0" max="20" step="0.25" inputmode="decimal" data-wi="${i}" data-wj="3" value="${r[3]||""}" placeholder="0" aria-label="${WDAY[i]} other work hours">`).join("");runT("week")};
  $("#wkg").addEventListener("input",e=>{const x=e.target;if(x.dataset.wi==null)return;const j=+x.dataset.wj;wk[+x.dataset.wi][j]=j<2?x.value:(+x.value||0);tv.wk=wk;tsave();runT("week")});
  $("#wkclr").addEventListener("click",()=>{wk=WKEX.map(()=>["","",0,0]);tv.wk=wk;tsave();draw()});
  $("#wkeg").addEventListener("click",()=>{wk=WKEX.map(r=>r.slice());tv.wk=wk;tsave();draw()});draw()},
 run(){const sh=[];wk.forEach((r,i)=>{const s=toMin(r[0]),f=toMin(r[1]);if(s==null||f==null)return;const S=i*1440+s,Fi=i*1440+f+(f<=s?1440:0);sh.push({i,S,F:Fi,d:+r[2]||0,o:+r[3]||0})});
  if(!sh.length)return RES([["w","Enter at least one shift."]]);
  const out=[];let tens=0,red=0,anchor=sh[0].S,wkRests=[],driveT=0,workT=0;
  const H2=m=>fmt(Math.round(m));
  sh.forEach((x,k)=>{const span=x.F-x.S,nx=sh[k+1],day=WDAY[x.i];driveT+=x.d;workT+=x.d+x.o;
   if(x.d>10)out.push(["f",`${day}: ${hmx(x.d)} of driving is over the 10-hour maximum.`]);else if(x.d>9){tens++;}
   if((x.d+x.o)*60>span)out.push(["w",`${day}: driving and other work (${hmx(x.d+x.o)}) add up to more than the shift length (${H2(span)}). Check the times.`]);
   let night=false;for(let t=x.S;t<x.F;t+=5){if(((t%1440)+1440)%1440<240){night=true;break}}
   if(night&&x.d+x.o>10)out.push(["f",`${day}: night work (between 00:00 and 04:00), so working time is limited to 10 hours. This shift has ${hmx(x.d+x.o)}.`]);
   if(nx){const gap=nx.S-x.F;
    if(gap<0){out.push(["f",`${day}: the shift overlaps the next one. Check the times.`]);return}
    if(gap>=1440){const reg=gap>=2700;wkRests.push({k,reg,gap,at:x.F});
     if(x.F>anchor+8640)out.push(["f",`Weekly rest after ${day} starts ${H2(x.F-anchor)} after the last weekly rest ended. It must start within six 24-hour periods (144 hours).`]);
     out.push([reg?"p":"w",`After ${day}: ${H2(gap)} off is a ${reg?"regular":"reduced"} weekly rest.${reg?"":" The shortfall must be paid back within 3 weeks."}`]);
     if(span>900)out.push(["f",`${day}: the shift spans ${H2(span)}, so even a reduced daily rest can't be completed within 24 hours of the last rest.`]);
     anchor=nx.S;red=0}
    else{const regD=gap>=660,ok9=gap>=540;
     if(!ok9)out.push(["f",`After ${day}: only ${H2(gap)} of rest. Daily rest must be at least 9 hours (reduced) or 11 hours (regular), unless it was split 3 + 9 hours.`]);
     else if(!regD){red++;out.push([red>3?"f":"w",`After ${day}: ${H2(gap)} is a reduced daily rest (${red} of 3 allowed between weekly rests).`])}
     const need=regD?660:540;if(span+need>1440)out.push(["f",`${day}: the shift spans ${H2(span)}. With a ${regD?"regular 11-hour":"reduced 9-hour"} rest after it, the rest isn't completed within 24 hours of the previous rest ending (maximum spread ${regD?"13":"15"} hours).`])}
   }else{if(span>900)out.push(["f",`${day}: the shift spans ${H2(span)}, so even a reduced daily rest can't be completed within 24 hours.`]);else if(span>780)out.push(["w",`${day}: the shift spans ${H2(span)}, so the rest after it must be at least a reduced 9 hours, completed within 24 hours.`]);
    if(x.F>anchor+8640)out.push(["f",`The last shift ends ${H2(x.F-anchor)} after the last weekly rest ended, beyond the 144-hour limit for starting a weekly rest.`])}
  });
  if(tens>2)out.push(["f",`${tens} days over 9 hours of driving. Only two 10-hour days are allowed in a fixed week.`]);else if(tens)out.push(["p",`${tens} of 2 ten-hour driving days used.`]);
  out.push(driveT>56?["f",`Weekly driving ${hmx(driveT)}: over the 56-hour limit.`]:["p",`Weekly driving ${hmx(driveT)} of 56 hours. Check the 90-hour fortnight with the previous or next week.`]);
  out.push(workT>60?["f",`Working time ${hmx(workT)}: over the 60-hour maximum for a single week.`]:["p",`Working time ${hmx(workT)}: within the 60-hour weekly maximum (the 48-hour average still applies).`]);
  const prevRed=$("#k_pw").value==="d",reds=wkRests.filter(x=>!x.reg).length;
  if(prevRed&&reds)out.push(["w","Last week's weekly rest was reduced and so is one this week. Two reduced in a row is only allowed for international goods work, under strict conditions."]);
  const dl=sh[0].S+8640,last=wkRests.length?anchor+8640:dl;
  const dn=m=>`${WDAY[Math.floor(m/1440)%7]}${m>=10080?" (next week)":""} ${clk(m%1440)}`;
  out.push(["p",`Next weekly rest must start by <b>${dn(last)}</b>${prevRed&&!wkRests.length?", and it should be a regular weekly rest because last week's was reduced":""}.`]);
  // timeline
  let tl='<div class="wtl" aria-hidden="true"><div class="wax"><span></span>'+[0,6,12,18,24].map(h=>`<span style="left:${h/24*100}%">${String(h).padStart(2,"0")}</span>`).join("")+'</div>';
  for(let i=0;i<7;i++){const a=i*1440,b=a+1440,bars=sh.filter(x=>x.F>a&&x.S<b).map(x=>{const s=Math.max(x.S,a)-a,e=Math.min(x.F,b)-a;return `<i style="left:${s/1440*100}%;width:${(e-s)/1440*100}%"${x.S<a?' class="cont"':""}></i>`}).join("");tl+=`<div class="wrow"><span>${WDAY[i]}</span><div class="trk">${bars}</div></div>`}
  tl+="</div>";
  const fails=out.filter(o=>o[0]==="f").length;
  return TILES([[String(fails),fails===1?"problem found":"problems found",fails?"var(--red)":"var(--green)"],[hmx(driveT),"driving this week",driveT>56?"var(--red)":""],[hmx(workT),"working time",workT>60?"var(--red)":""]])+tl+'<div class="mt">'+RES(out)+"</div>"}};

// ===== working time average =====
let wtw=Array.isArray(tv.wtw)?tv.wtw:[];
TP.wtd={html:()=>`<div class="form">${S("t_w","Weeks in the reference period",[[17,"17 weeks"],[18,"18 weeks"],[26,"26 weeks (by agreement)"]],17)}</div>
 <p class="small mt8">Enter each week's working time (driving and other work, not breaks or periods of availability). For annual leave, sick leave or family leave, enter the days: each whole day counts as 8 hours and a whole week as 48.</p>
 <div class="wtg mt" id="wtg"></div><div class="row mt"><button class="btn ghost" type="button" id="wtclr">Clear</button><button class="btn ghost" type="button" id="wteg">Load example</button></div>`,
 init(){const draw=()=>{const C=+$("#t_w").value;while(wtw.length<C)wtw.push(["",0]);$("#wtg").innerHTML=`<span class="hd">Week</span><span class="hd">Hours worked</span><span class="hd">Leave or sick</span>`+wtw.slice(0,C).map((r,i)=>`<span class="wl">${i+1}</span><input type="number" min="0" max="100" step="0.25" inputmode="decimal" data-ti="${i}" value="${r[0]}" placeholder="–" aria-label="Week ${i+1} hours"><select data-tl="${i}" aria-label="Week ${i+1} leave">${[[0,"None"],[1,"1 day"],[2,"2 days"],[3,"3 days"],[4,"4 days"],[5,"5 days"],[6,"Whole week"]].map(([v,t])=>`<option value="${v}"${+r[1]===v?" selected":""}>${t}</option>`).join("")}</select>`).join("");runT("wtd")};
  const store=()=>{tv.wtw=wtw;tsave()};
  $("#wtg").addEventListener("input",e=>{const x=e.target;if(x.dataset.ti!=null)wtw[+x.dataset.ti][0]=x.value;if(x.dataset.tl!=null)wtw[+x.dataset.tl][1]=+x.value;store();runT("wtd")});
  $("#wtg").addEventListener("change",e=>{const x=e.target;if(x.dataset.tl!=null){wtw[+x.dataset.tl][1]=+x.value;store();runT("wtd")}});
  $("#t_w").addEventListener("change",draw);
  $("#wtclr").addEventListener("click",()=>{wtw=[];store();draw()});
  $("#wteg").addEventListener("click",()=>{wtw=[52,55,48,0,50,58,44,46,0,0,0,0,0,0,0,0,0].map((h,i)=>[i===3?"":h||"",i===3?6:0]).slice(0,9);store();draw()});draw()},
 run(){const C=+$("#t_w").value,w=wtw.slice(0,C);let A=0,B=0,k=0;const out=[];
  w.forEach((r,i)=>{const h=r[0]===""?null:+r[0],lv=+r[1]||0;if(h!=null||lv)k++;if(h!=null){A+=h;if(h>60)out.push(["f",`Week ${i+1}: ${hmx(h)} is over the 60-hour maximum for a single week.`])}B+=lv===6?48:lv*8});
  if(!k)return RES([["w","Enter hours for the weeks worked so far."]]);
  const avg=(A+B)/C,budget=48*C-(A+B),left=C-k,per=left?budget/left:0;
  const so=(A+B)/k;out.unshift(left?["p",`So far: (hours worked ${hmx(A)} + leave and sickness ${hmx(B)}) ÷ ${k} weeks = <b>${so.toFixed(1)} hours a week</b>. The whole period allows 48 × ${C} = ${48*C} hours.`]:["p",`Average = (hours worked ${hmx(A)} + leave and sickness ${hmx(B)}) ÷ ${C} weeks = <b>${avg.toFixed(1)} hours a week</b>.`]);
  if(left){out.push(budget<0?["f",`Already over: the period's total of ${48*C} hours (48 × ${C}) is exceeded by ${hmx(-budget)}.`]:[per<20?"w":"p",`To stay within the 48-hour average, the remaining ${left} week${left>1?"s":""} can average <b>${hmx(Math.min(60,per))}</b> a week (${hmx(budget)} in total, and never over 60 in a week).`])}
  else out.push(avg>48?["f",`Over the 48-hour average for the reference period by ${(avg-48).toFixed(1)} hours a week.`]:["p","Within the 48-hour average for the reference period."]);
  out.push(["w","Reference periods are fixed periods starting 1 April, 1 August and 1 December, unless an agreement or written notice sets 17-week periods (up to 26 weeks by agreement). Keep records for 2 years after the period ends."]);
  const shown=left?so:avg;return TILES([[shown.toFixed(1),left?"average so far":"average hours a week",budget<0||(!left&&avg>48)?"var(--red)":shown>48?"var(--amber)":"var(--green)"],[`${k} of ${C}`,"weeks entered",""],[left?hmx(Math.max(0,budget)):"–","hours left in the period",""]])+'<div class="mt">'+RES(out)+"</div>"}};

// ===== driver compliance tracker =====
let drs=Array.isArray(tv.drs)?tv.drs:[{id:uid(),n:"Example driver",cpc:isoD(addM(TODAY(),2)),adr:"",ph:isoD(addY(TODAY(),4)),ent:"",dob:"1985-05-14",chk:isoD(addM(TODAY(),-2)),ci:"3"}];
const DRF=[["n","Name","text"],["cpc","Driver CPC card (DQC) expiry","date"],["adr","ADR certificate expiry","date"],["ph","Photocard licence expiry","date"],["ent","Lorry entitlement expiry (from licence)","date"],["dob","Date of birth","date"],["chk","Last licence check","date"]];
TP.drv={html:()=>`<div id="drl" class="stack" style="gap:10px"></div><div class="row mt"><button class="btn" type="button" id="dradd">${ic("plus")}Add driver</button></div>`,
 init(){const draw=()=>{$("#drl").innerHTML=drs.map((d,i)=>`<details class="rowc"${i===drs.length-1||drs.length<3?" open":""}><summary><b>${esc(d.n||"Unnamed driver")}</b><span class="small">Driver ${i+1}</span></summary><div class="form mt8">${DRF.map(([k,l,t])=>`<label>${l}<input type="${t}" data-dr="${i}" data-dk="${k}" value="${esc(d[k]||"")}"></label>`).join("")}<label>Check licence every<select data-dr="${i}" data-dk="ci">${[["1","Month"],["3","3 months"],["6","6 months"],["12","12 months"]].map(([v,t])=>`<option value="${v}"${d.ci===v?" selected":""}>${t}</option>`).join("")}</select></label></div><button class="btn ghost sm mt8" type="button" data-drx="${i}">Remove driver</button></details>`).join("")||'<p class="small">No drivers yet.</p>';runT("drv")};
  const store=()=>{tv.drs=drs;tsave()};
  const upd=e=>{const x=e.target;if(x.dataset.dr==null)return;drs[+x.dataset.dr][x.dataset.dk]=x.value;store();if(x.dataset.dk==="n"){const s=x.closest("details").querySelector("summary b");if(s)s.textContent=x.value||"Unnamed driver"}runT("drv")};
  $("#drl").addEventListener("input",upd);$("#drl").addEventListener("change",upd);
  $("#drl").addEventListener("click",e=>{const b=e.target.closest("[data-drx]");if(b){drs.splice(+b.dataset.drx,1);store();draw()}});
  $("#dradd").addEventListener("click",()=>{drs.push({id:uid(),n:"",ci:"3"});store();draw()});draw()},
 run(){const t=TODAY(),L=[];
  drs.forEach(d=>{const who=d.n||"Unnamed driver",it=(what,date,note)=>{const x=pD(date);if(x)L.push({who,what,date:x,days:dayDiff(t,x),note})};
   it("Driver CPC card expires",d.cpc,"35 hours of periodic training every 5 years");it("ADR certificate expires",d.adr,"valid 5 years");it("Photocard licence expires",d.ph,"renew every 10 years");it("Lorry entitlement expires",d.ent,"renewal needs a D4 medical");
   const ch=pD(d.chk);if(ch){const due=addM(ch,+d.ci||6);L.push({who,what:"Licence check due",date:due,days:dayDiff(t,due),note:"about every 3 months is the traffic commissioners' guidance"})}
   const dob=pD(d.dob);if(dob&&!pD(d.ent)){const age=(t-dob)/(365.2425*86400000);if(age<45){const due=addY(dob,45);L.push({who,what:"D4 medical due by 45th birthday",date:due,days:dayDiff(t,due)})}else L.push({who,what:"Lorry entitlement and medical",days:null,flag:"Enter entitlement expiry",note:"from 45, renew every 5 years with a D4 medical; yearly from 65"})}});
  return DUE(L)+'<div class="mt">'+RES([["w","Traffic commissioners' guidance is to check driver licences regularly, about every 3 months. A DVLA check code lasts 21 days and shows entitlements, points and disqualifications."]])+"</div>"}};

// ===== vehicle compliance planner =====
let vhs=Array.isArray(tv.vhs)?tv.vhs:[{id:uid(),r:"Example tractor unit",t:"v",y:String(new Date().getFullYear()-6),li:isoD(addD(TODAY(),-30)),iw:"6",mot:isoD(addM(TODAY(),5)),tk:"d",tc:isoD(addM(TODAY(),-20)),ty:"0322"},{id:uid(),r:"Example trailer",t:"t",y:String(new Date().getFullYear()-13),li:isoD(addD(TODAY(),-40)),iw:"8",mot:isoD(addM(TODAY(),1))}];
TP.veh={html:()=>`<div id="vhl" class="stack" style="gap:10px"></div><div class="row mt"><button class="btn" type="button" id="vhadd">${ic("plus")}Add vehicle or trailer</button></div>`,
 init(){const draw=()=>{$("#vhl").innerHTML=vhs.map((v,i)=>{const tr=v.t==="t";return `<details class="rowc"${vhs.length<4?" open":""}><summary><b>${esc(v.r||"Unnamed")}</b><span class="small">${tr?"Trailer":"Vehicle"}</span></summary><div class="form mt8">
   <label>Registration or ID<input data-vh="${i}" data-vk="r" value="${esc(v.r||"")}"></label>
   <label>Type<select data-vh="${i}" data-vk="t"><option value="v"${!tr?" selected":""}>Motor vehicle</option><option value="t"${tr?" selected":""}>Trailer</option></select></label>
   <label>Year first used<input type="number" min="1980" max="2100" inputmode="numeric" data-vh="${i}" data-vk="y" value="${esc(v.y||"")}"></label>
   <label>Last safety inspection<input type="date" data-vh="${i}" data-vk="li" value="${esc(v.li||"")}"></label>
   <label>Inspection interval (weeks)<input type="number" min="1" max="26" inputmode="numeric" data-vh="${i}" data-vk="iw" value="${esc(v.iw||"")}"></label>
   <label>Annual test (MOT) due<input type="date" data-vh="${i}" data-vk="mot" value="${esc(v.mot||"")}"></label>
   ${tr?"":`<label>Tachograph<select data-vh="${i}" data-vk="tk"><option value="d"${v.tk!=="a"?" selected":""}>Digital or smart</option><option value="a"${v.tk==="a"?" selected":""}>Analogue</option></select></label>
   <label>Last tachograph calibration or inspection<input type="date" data-vh="${i}" data-vk="tc" value="${esc(v.tc||"")}"></label>
   <label>Oldest front steered axle tyre (DOT date, e.g. 0322)<input inputmode="numeric" maxlength="4" pattern="[0-9]{4}" data-vh="${i}" data-vk="ty" value="${esc(v.ty||"")}"></label>`}
   </div><button class="btn ghost sm mt8" type="button" data-vhx="${i}">Remove</button></details>`}).join("")||'<p class="small">Nothing added yet.</p>';runT("veh")};
  const store=()=>{tv.vhs=vhs;tsave()};
  const upd=e=>{const x=e.target;if(x.dataset.vh==null)return;vhs[+x.dataset.vh][x.dataset.vk]=x.value;store();if(x.dataset.vk==="t"&&e.type==="change"){draw();return}if(x.dataset.vk==="r"){const s=x.closest("details").querySelector("summary b");if(s)s.textContent=x.value||"Unnamed"}runT("veh")};
  $("#vhl").addEventListener("input",upd);$("#vhl").addEventListener("change",upd);
  $("#vhl").addEventListener("click",e=>{const b=e.target.closest("[data-vhx]");if(b){vhs.splice(+b.dataset.vhx,1);store();draw()}});
  $("#vhadd").addEventListener("click",()=>{vhs.push({id:uid(),t:"v",iw:"6",tk:"d"});store();draw()});draw()},
 run(){const t=TODAY(),L=[],yr=t.getFullYear();
  vhs.forEach(v=>{const who=v.r||"Unnamed",tr=v.t==="t",y=+v.y,age=y?yr-y:null,iw=+v.iw;
   const li=pD(v.li);if(li&&iw){const due=addD(li,iw*7);let flag="";if(iw>13)flag="Interval over 13 weeks";else if(age!=null&&age>=12&&iw>6)flag=`Aged ${age}: use 6 weeks or less`;L.push({who,what:"Safety inspection due",date:due,days:dayDiff(t,due),flag,note:`every ${iw} weeks, with a brake performance check`})}
   const mot=pD(v.mot);if(mot)L.push({who,what:"Annual test (MOT) due",date:mot,days:dayDiff(t,mot)});
   if(!tr){const tc=pD(v.tc);if(tc){const due=addY(tc,2);L.push({who,what:v.tk==="a"?"Tachograph 2-yearly inspection due":"Tachograph recalibration due",date:due,days:dayDiff(t,due),note:v.tk==="a"?"analogue: recalibrate every 6 years":"also after repairs, a registration change or tyre size change"})}
    const m=/^(\d\d)(\d\d)$/.exec(v.ty||"");if(m){const wkN=+m[1],yy=2000+ +m[2];if(wkN>=1&&wkN<=53){const made=addD(new Date(yy,0,1),(wkN-1)*7),ten=addY(made,10),d=dayDiff(t,ten);L.push({who,what:"Front steered axle tyre reaches 10 years",date:ten,days:d,flag:d<0?"Over 10 years: not allowed":"",note:`made around week ${wkN} of ${yy}`})}}}});
  return DUE(L)+'<div class="mt">'+RES([["w","Inspection intervals are usually 4 to 13 weeks, set by age, use and load; 6 weeks for vehicles or trailers aged 12 years or more. Plan about 6 months ahead. Tyre dates are approximate from the DOT week and year."]])+"</div>"}};

// ===== fuel and trip cost =====
TP.fuel={html:()=>`<div class="form">${F("u_e","Fuel economy",'type="number" min="0" step="0.1" inputmode="decimal"',"8.5")}${S("u_eu","Economy unit",[["mpg","Miles per gallon (UK)"],["l100","Litres per 100 km"]],"mpg")}${F("u_p","Fuel price (pence per litre, before VAT)",'type="number" min="0" step="0.1" inputmode="decimal"',"125")}${F("u_d","Trip distance",'type="number" min="0" step="1" inputmode="decimal"',"300")}${S("u_du","Distance unit",[["mi","Miles"],["km","Kilometres"]],"mi")}${F("u_a","Yearly distance (optional)",'type="number" min="0" step="100" inputmode="decimal" placeholder="For a yearly budget"',"")}</div>`,
 run(){const e=nv("u_e"),p=nv("u_p"),d=nv("u_d"),a=nv("u_a"),mpg=$("#u_eu").value==="mpg",mi=$("#u_du").value==="mi";
  if([e,p,d].some(isNaN)||e<=0)return RES([["w","Enter the fuel economy, price and distance."]]);
  const KM=1.609344,GAL=4.54609,km=mi?d*KM:d,lpk=mpg?GAL/(e*KM):e/100,L=km*lpk,cost=L*p/100,per=cost/d,out=[];
  out.push(["p",mpg?`${e} mpg = ${(GAL/e).toFixed(3)} litres per mile (1 UK gallon = 4.54609 litres). ${d} ${mi?"miles":"km"} uses <b>${L.toFixed(1)} litres</b>.`:`${e} L/100 km over ${km.toFixed(0)} km uses <b>${L.toFixed(1)} litres</b>.`]);
  out.push(["p",`Fuel cost = ${L.toFixed(1)} litres × ${p}p = <b>${gbp(cost,1)}</b>, or <b>${gbp(per,1)} per ${mi?"mile":"km"}</b>.`]);
  if(!isNaN(a)&&a>0)out.push(["p",`Yearly: ${a.toLocaleString("en-GB")} ${mi?"miles":"km"} × ${gbp(per,1)} = <b>${gbp(per*a)}</b> of fuel. Fuel is a running cost: add it to the running costs in job costing.`]);
  out.push(["w","Fuel is a running (variable) cost: it rises with mileage. Use the price your business actually pays."]);
  return TILES([[`${L.toFixed(0)} L`,"fuel for the trip",""],[gbp(cost),"trip fuel cost","var(--blue)"],[gbp(per,1),`per ${mi?"mile":"km"}`,""]])+'<div class="mt">'+RES(out)+"</div>"}};

// ===== exam sums drill =====
const rnd=(a,b,s=1)=>Math.round((a+Math.random()*(b-a))/s)*s;
const pick=a=>a[Math.floor(Math.random()*a.length)];
const DRL=[
 ["Financial standing",()=>{const n=rnd(2,25);return {q:`An operator applies for a standard licence for ${n} HGVs. How much financial standing must it show?`,a:8000+(n-1)*4500,u:"£",w:`£8,000 for the first + ${n-1} × £4,500 = ${gbp(8000+(n-1)*4500)}`}}],
 ["Financial standing",()=>{const n=rnd(2,12);return {q:`A restricted licence covers ${n} vehicles. What financial standing is needed?`,a:3100+(n-1)*1700,u:"£",w:`£3,100 for the first + ${n-1} × £1,700 = ${gbp(3100+(n-1)*1700)}`}}],
 ["ADR small loads",()=>{const c1=rnd(0,12),c2=rnd(0,250,10),c3=rnd(0,600,25),t=c1*50+c2*3+c3;return {q:`A van carries ${c1} kg of transport category 1, ${c2} litres of category 2 and ${c3} litres of category 3 goods. How many points is that? (Over 1,000 means full ADR.)`,a:t,u:"pts",w:`${c1} × 50 + ${c2} × 3 + ${c3} × 1 = ${t}. ${t>1000?"Over 1,000: full ADR applies.":"Not over 1,000: the small load exemption applies."}`}}],
 ["Depreciation",()=>{const p=rnd(80000,150000,1000),r=rnd(10000,30000,1000),y=rnd(4,7);return {q:`A tractor unit costs ${gbp(p)} and will be sold for ${gbp(r)} after ${y} years. What is the straight-line depreciation per year?`,a:(p-r)/y,u:"£",tol:1,w:`(${gbp(p)} − ${gbp(r)}) ÷ ${y} = ${gbp((p-r)/y,1)}`}}],
 ["Standing costs",()=>{const s=rnd(30000,60000,500),d=pick([220,230,240,250,260]);return {q:`A vehicle's standing costs are ${gbp(s)} a year and it works ${d} days a year. What is the standing cost per day?`,a:s/d,u:"£",tol:0.01,w:`${gbp(s)} ÷ ${d} = ${gbp(s/d,1)} per day`}}],
 ["Running costs",()=>{const r=rnd(40000,90000,500),m=rnd(70000,130000,1000);return {q:`Running costs are ${gbp(r)} a year for ${m.toLocaleString("en-GB")} miles. What is the running cost per mile, in pence?`,a:r/m*100,u:"p",tol:0.1,w:`${gbp(r)} ÷ ${m.toLocaleString("en-GB")} = ${(r/m*100).toFixed(1)}p per mile`}}],
 ["Job costing",()=>{const spd=rnd(150,260,5),rpm=rnd(45,85)/100,dd=pick([0.5,1,1.5,2]),mm=rnd(120,600,10);const c=spd*dd+rpm*mm;return {q:`Standing cost is ${gbp(spd)} a day and running cost is ${Math.round(rpm*100)}p a mile. A job takes ${dd} day${dd===1?"":"s"} and ${mm} miles. What does it cost?`,a:c,u:"£",tol:0.01,w:`${dd} × ${gbp(spd)} + ${mm} × ${gbp(rpm,1)} = ${gbp(c,1)}`}}],
 ["Pricing",()=>{const c=rnd(300,1500,10),m=pick([10,12.5,15,20,25]);return {q:`A job costs ${gbp(c)}. What price gives a ${m}% markup on cost?`,a:c*(1+m/100),u:"£",tol:0.01,w:`${gbp(c)} × ${1+m/100} = ${gbp(c*(1+m/100),1)}`}}],
 ["Weekly rest",()=>{const h=rnd(24,44);return {q:`A driver takes a reduced weekly rest of ${h} hours. How many hours must be paid back?`,a:45-h,u:"h",w:`45 − ${h} = ${45-h} hours, in one block attached to a rest of at least 9 hours, by the end of the third week after.`}}],
 ["Drivers' hours",()=>{const w1=rnd(30,56);return {q:`A driver drove ${w1} hours last week. What is the most they can drive this week?`,a:Math.min(56,90-w1),u:"h",w:`90 − ${w1} = ${90-w1}${90-w1>56?", but the weekly limit caps it at 56":""}. Answer: ${Math.min(56,90-w1)} hours.`}}],
 ["VAT",()=>{const n=rnd(200,9000,10);return {q:`An invoice is ${gbp(n)} before VAT. What is the total including VAT at 20%?`,a:n*1.2,u:"£",tol:0.01,w:`${gbp(n)} × 1.2 = ${gbp(n*1.2,1)}`}}],
 ["VAT",()=>{const g=rnd(240,9600,12);return {q:`A bill is ${gbp(g)} including VAT at 20%. How much of it is VAT?`,a:g/6,u:"£",tol:0.01,w:`${gbp(g)} ÷ 6 = ${gbp(g/6,1)} (the VAT is one sixth of a gross figure at 20%)`}}],
 ["CMR",()=>{const k=rnd(200,5000,50);return {q:`${k.toLocaleString("en-GB")} kg of goods are lost on a CMR journey. What is the carrier's maximum liability in SDR?`,a:k*8.33,u:"SDR",tol:0.5,w:`${k.toLocaleString("en-GB")} × 8.33 = ${(k*8.33).toLocaleString("en-GB",{maximumFractionDigits:2})} SDR`}}],
 ["Ratios",()=>{const ca=rnd(60000,300000,5000),cl=rnd(50000,200000,5000);return {q:`Current assets are ${gbp(ca)} and current liabilities ${gbp(cl)}. What is the current ratio? (2 decimal places)`,a:ca/cl,u:":1",tol:0.01,w:`${gbp(ca)} ÷ ${gbp(cl)} = ${(ca/cl).toFixed(2)}`}}],
 ["Corporation Tax",()=>{const p=pick([rnd(20000,50000,1000),rnd(60000,240000,5000),rnd(260000,600000,10000)]);const t=p<=50000?p*.19:p>250000?p*.25:p*.25-3/200*(250000-p);return {q:`A company with no associated companies makes a taxable profit of ${gbp(p)} in a 12-month period. How much Corporation Tax is due?`,a:t,u:"£",tol:1,w:p<=50000?`£50,000 or less: 19% × ${gbp(p)} = ${gbp(t,1)}`:p>250000?`Over £250,000: 25% × ${gbp(p)} = ${gbp(t,1)}`:`25% × ${gbp(p)} = ${gbp(p*.25,1)}, less marginal relief 3/200 × (£250,000 − ${gbp(p)}) = ${gbp(3/200*(250000-p),1)}. Tax ${gbp(t,1)}`}}],
 ["Payload",()=>{const g=pick([18000,26000,32000,40000,44000]),u=rnd(Math.round(g*.3),Math.round(g*.45),100);return {q:`A vehicle is plated at ${kg(g)} and weighs ${kg(u)} ready to go with driver and fuel. What is its payload in kg?`,a:g-u,u:"kg",w:`${kg(g)} − ${kg(u)} = ${kg(g-u)}`}}],
 ["Working time",()=>{const C=17,lv=pick([0,5,10]),A=rnd(700,860,5);return {q:`Over a 17-week reference period a driver works ${A} hours and takes ${lv} days of annual leave. What is the average weekly working time? (1 decimal place)`,a:(A+lv*8)/C,u:"h",tol:0.05,w:`(${A} + ${lv} × 8) ÷ 17 = ${((A+lv*8)/C).toFixed(1)} hours. ${(A+lv*8)/C>48?"Over the 48-hour average.":"Within 48 hours."}`}}]
];
let dq=null,dsc={n:0,r:0,s:0};
TP.drill={html:()=>`<div class="form">${S("x_t","Topic",[["all","Mixed"],...[...new Set(DRL.map(d=>d[0]))].map(t=>[t,t])],"all")}</div><div id="xdq" class="mt"></div>`,
 init(){const next=()=>{const t=$("#x_t").value,pool=DRL.filter(d=>t==="all"||d[0]===t),g=pick(pool);dq=Object.assign({t:g[0]},g[1]());dq.done=false;
   $("#xdq").innerHTML=`<div class="drq"><span class="tag">${esc(dq.t)}</span><p class="dq">${esc(dq.q)}</p><div class="row mt"><label class="ans">${dq.u==="£"?"<span>£</span>":""}<input id="x_a" type="number" step="any" inputmode="decimal" placeholder="Your answer" aria-label="Your answer">${dq.u!=="£"?`<span>${esc(dq.u)}</span>`:""}</label><button class="btn" type="button" id="x_go">Check</button><button class="btn ghost" type="button" id="x_sk">Skip</button></div><div id="x_r" class="mt"></div></div>`;
   $("#x_a").focus({preventScroll:true});runT("drill")};
  const check=()=>{if(!dq||dq.done)return next();const v=parseFloat($("#x_a").value);if(isNaN(v)){$("#x_r").innerHTML=RES([["w","Type your answer first, then press Check."]]);$("#x_a").focus();return}const tol=dq.tol??0.5,ok=Math.abs(v-dq.a)<=tol+1e-9;dq.done=true;dsc.n++;if(ok){dsc.r++;dsc.s++;addXP(10);save();refresh()}else dsc.s=0;
   const fmtA=dq.u==="£"?gbp(dq.a,!Number.isInteger(Math.round(dq.a*100)/100)):Number.isInteger(dq.a)?dq.a.toLocaleString("en-GB")+" "+dq.u:dq.a.toLocaleString("en-GB",{maximumFractionDigits:2})+" "+dq.u;
   $("#x_r").innerHTML=RES([[ok?"p":"f",`<b>${ok?"Correct. +10 XP":"Not quite."}</b> Answer: ${fmtA}.`],["w",`Working: ${dq.w}`]]);$("#x_go").textContent="Next question";$("#x_sk").hidden=true;runT("drill")};
  $("#xdq").addEventListener("click",e=>{if(e.target.closest("#x_go"))check();if(e.target.closest("#x_sk"))next()});
  $("#xdq").addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="x_a"){e.preventDefault();check()}});
  $("#x_t").addEventListener("change",next);next()},
 run(){return TILES([[String(dsc.r),"correct",dsc.r?"var(--green)":""],[String(dsc.n),"answered",""],[dsc.n?pct(dsc.r,dsc.n)+"%":"–","accuracy",""],[String(dsc.s),"in a row","var(--flame)"]])+'<div class="mt">'+RES([["w","Numbers change every time, so you practise the method, not the answer. Show your working in the exam: method marks count."]])+"</div>"}};
