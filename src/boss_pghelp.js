// ---------- v33: every page has its own guide (Mitchell: "it only shows you around the home page... every page should have its own navigation and instructions") ----------
// BPG[key] = {t title, w what the page is for, d [what to do here], s [[selector,title,text]] tour steps, p {page:{d,s}} extras per page}.
// Keys: today.Yard/Jobs/Plan/run/report/week, phone, people/fleet/office/biz (hubs), <tab>.<section> (section pages).
// UI: a "How this page works" button on every page (.pgq), a one-time offer the first time a page is opened (.pgnew, localStorage tt_pgseen),
// the help sheet gets "This page" + "Show me this page" and "Tour the whole game" (bTourAll walks through every tab).
const BPGNS=[".nseg","Pages in this section","This section has more than one page. Tap to switch between them."];
const BPGBK=[".nback","Back","Takes you back to the tiles for this tab. Tapping the tab at the bottom does the same."];
const BPG={
 "today.Yard":{t:"Today: the yard",w:"Your firm at a glance before the day starts: your depot, what needs doing first, and the button that starts the day.",
  d:["Work through \"Before you start the day\": answer messages, price enquiries, plan your drivers.","Tap a building in the yard to jump to it: office, drivers' room, workshop.","When everything's ready, tap Start the day."],
  s:[[".fhud","Level and money","Your firm level, progress to the next level, the bank balance and the game date."],[".fstw","Bank, repute and OCRS","Bank balance, your standing with the traffic commissioner (repute) and DVSA's risk score (OCRS). Keep repute high and OCRS green."],[".btdsub","Yard, Jobs and Plan","Today is three pages: the yard, the work on offer, and your drivers' plans."],[".bdepot","Your yard","Tap the office, drivers' room or workshop to go straight there. Lorries out on the road leave their bay."],[".bchk","Before you start","Your checklist for the morning. Each line takes you to the job."],[".bdock","Start the day","Starts the clock. Lorries leave, and the phone rings when something happens."]]},
 "today.Jobs":{t:"Today: jobs",w:"Work customers want moving. Price it to win it at a profit.",
  d:["Each card shows the load, the route, when it's ready and when it's due.","Accept the offer, counter with your own price, or turn it down.","Jobs you win move to Plan, ready to give to a driver."],
  s:[[".jc2","A job","Load, customer, collection and delivery points, times and distance. Open Costs to see what it costs you to do."],["[data-a=qacc],[data-a=qopen]","Accept or price it","Some customers offer a price: accept it or counter. Others ask you to price it: tap Price it and set your figure."],["[data-a=qall]","Price all","Price every enquiry at your rate card in one go, and check them before sending."],[".btdsub","Plan","Won jobs wait in Plan. The number shows how many are waiting."]]},
 "today.Plan":{t:"Today: plan",w:"Give work to your drivers and lorries, inside the drivers' hours rules.",
  d:["Won jobs wait at the top under \"Won, not planned yet\".","Tap Plan on a driver to give them work and pick a lorry.","Red warnings block a plan; tap Why? on a warning to see the rule and the fix."],
  s:[["[data-a=pv]","Today or this week","Plan today, or see the whole week."],[".jc2","Won work","Jobs you've won for today. Give each one to a driver."],["[data-a=pdrv]","Plan a driver","Add jobs, pick the lorry and check the day is legal before you start."],["[data-a=pday]","Their day","Tap a driver to see their day step by step, with 9 h and 10 h driving markers."]]},
 "today.run":{t:"The live day",w:"Your lorries are out. Watch them on the map and answer the phone when it rings.",
  d:["Calls need an answer: delays, breakdowns, extra work, DVSA stops.","Use the speed buttons to speed up or pause.","Leaving Today pauses the day."],
  s:[[".bmap,.bmapc,svg.bmsvg","Live map","Your lorries on the road. The ringing badge is the one calling."],[".bcl,.bcs",  "Speed","Pause, or speed the day up."]]},
 "today.report":{t:"End of the day",w:"How the day went: deliveries, money in and what went wrong.",
  d:["Check late or failed jobs and why.","Tap Next day when you're ready."],s:[[".bdock","Next day","Moves on to tomorrow morning."]]},
 "today.week":{t:"End of the week",w:"Payday and the week's figures.",d:["Wages, leases and rent go out on Friday.","Check the grade and the profit for the week."],s:[[".bdock","Carry on","Starts next week."]]},
 "phone":{t:"The phone",w:"Messages and calls from drivers, customers, garages, the bank and the authorities.",
  d:["Messages with buttons need an answer: pick the one a good transport manager would.","Your answer is marked right, OK or wrong, with the reason and a link to learn more.","Approved leave, Saturday work and bookings go on the calendar."],
  s:[[".bmsg,.gmsg","A message","Who sent it, when, and what they want."],["[data-a=ans]","Your answer","Choose carefully: some answers break the law or cost money."]]},
 "people":{t:"People",w:"Everyone who works for you: drivers, recruiting, office staff, licences and training, and working time.",
  d:["Each tile opens an area. The line under it shows how it's doing.","A red ring and \"Needs you\" means something there needs action."],
  s:[[".ntile","Areas","Tap a tile to open it."],[".ntile.al","Needs you","Something here needs action now."]]},
 "fleet":{t:"Fleet",w:"Your lorries and trailers, their checks and due dates, buying and selling, and London and clean air zones.",
  d:["Keep every inspection, test and calibration in date: running a lorry without them gets you prohibitions and a public inquiry.","Red rings show what's overdue."],s:[[".ntile","Areas","Tap a tile to open it."],[".ntile.al","Needs you","Something here is overdue or due soon."]]},
 "office":{t:"Office",w:"The transport manager's desk: tachographs, your operator licence, fines, safety, insurance and audits.",
  d:["Start with To do: it lists what's due and overdue.","Download and analyse tachographs regularly: it's a legal duty and DVSA will ask."],s:[[".ntile","Areas","Tap a tile to open it."],[".ntile.al","Needs you","Something here needs action."]]},
 "biz":{t:"Business",w:"Money, customers, prices, the board, policies and your firm's progress.",
  d:["Watch cash, not just profit: customers pay weeks after you've paid wages and fuel.","Your rate card sets the prices you quote."],s:[[".ntile","Areas","Tap a tile to open it."],[".ntile.al","Needs you","Something here needs action."]]},
 "people.team":{t:"Your drivers",w:"Your drivers, how they're doing, and their full profiles.",
  d:["The table shows each driver's status, hours this week and what to work on.","Tap a driver for their full profile: skills, morale, what's affecting it, training and contract."],
  s:[BPGBK,["[data-a=dprof]","A driver","Opens their profile: praise, have a word, training focus, pay, warnings."]]},
 "people.recruit":{t:"Recruit",w:"Find new drivers, take on apprentices or book agency cover.",
  d:["Advertise to get candidates. Check right to work, the DVLA licence and Driver CPC before offering.","An interview or trial day shows their real skills."],
  s:[BPGBK,BPGNS],
  p:{"Find drivers":{s:[["[data-a=advert]","Advertise","A job board advert brings a few candidates. An agency costs more but finds better drivers."],["[data-a=cchk]","Checks","Do the pre-employment checks. Right to work is a legal must before you employ anyone."],["[data-a=cint]","Interview","Narrows the range on their skills."],["[data-a=negc],[data-a=offer]","Make an offer","Agree pay, hours and contract terms."]]},
   "Apprentices":{s:[["[data-a=appint]","Interview","See if they're a good fit."],["[data-a=apphire]","Take on","They train with you for their C and C+E licences. They can't drive for you until they pass."]]},
   "Agency":{s:[["[data-a=agency]","Book a driver","Cover for a day at £24 an hour. Useful for holidays and sickness, but expensive."]]}}},
 "people.staff":{t:"Office staff",w:"Hire a planner, clerk, fitter, assistant or depot manager, and choose what they handle for you.",
  d:["Staff cost a salary every week but save you time and money.","Delegation lets them deal with routine jobs automatically."],
  s:[BPGBK,BPGNS],p:{"Staff":{s:[["[data-a=stfad]","Advertise","Find candidates for a role."],["[data-a=stfint]","Interview","See their real skill before you hire."]]},"Delegation":{s:[["[data-a=dlg]","Hand it over","Switch on what your staff should do without asking you."]]}}},
 "people.quals":{t:"Licences and training",w:"Every driver's licence, Driver CPC, tachograph card and ADR, plus inductions, the handbook and toolbox talks.",
  d:["A driver with an expired licence, Driver CPC or card can't drive for you.","Induct every new driver and write a handbook: it cuts mistakes and incidents, and DVSA checks."],
  s:[BPGBK,BPGNS],p:{"Qualifications":{s:[["[data-a=ts]","Open","See what's due for each driver and book renewals or courses."]]},"Training records":{s:[["[data-a=trnind]","Induct","An hour of your time for each new driver."],["[data-a=trnhb]","Handbook","Your written rules for drivers, signed by each one."],["[data-a=tbt]","Toolbox talk","A short safety talk. Drivers who attend make fewer mistakes on that subject for 3 months."]]}}},
 "people.hours":{t:"Working time",w:"Drivers' working time: 60 hours in any week, 48 on average.",
  d:["Review the records regularly: working time is separate from driving hours.","Drivers over the average need lighter weeks."],s:[BPGBK,["[data-a=wtrev]","Review","Check the records and spot anyone heading over the limits."]]},
 "fleet.lorries":{t:"Lorries and trailers",w:"Every lorry and trailer with its due dates, faults and bookings.",
  d:["Tap a lorry to open it: inspection, test, calibration, service and tyres.","Book jobs into the garage early: late bookings find full days.","Booked jobs show in green with the date."],
  s:[BPGBK,BPGNS],p:{"Lorries":{s:[["details.bveh","A lorry","Status pills show what's due. Open it for the dates."],["[data-a=ts]","Book it in","Pick a day in the garage diary and a driver to take it."],["[data-a=vprof]","Full spec","Make, model, cab, weights, Euro class and condition."]]},"Trailers":{s:[["[data-a=tpmi]","Trailer inspection","Trailers need their own safety inspections and test."],["[data-a=loler]","Tail lift","A thorough examination every 6 months under LOLER."]]}}},
 "fleet.checks":{t:"Checks and dates",w:"Everything due on your fleet, the daily walkaround checks, and defects.",
  d:["Due dates: everything coming up in date order.","Walkarounds: every driver must check their lorry before driving.","Defects: fix them, let a trained driver do small fixes, or book them into the garage."],
  s:[BPGBK,BPGNS],p:{"Due dates":{s:[["[data-a=ts]","Do it","Book the check or open it."]]},"Defects":{s:[["[data-a=dfgar]","Garage","Book every open fault on a lorry into one garage visit."],["[data-a=dfdrv]","Driver fix","Bulbs, wipers and similar small items can be fixed by a trained driver."]]}}},
 "fleet.buy":{t:"Buy and sell",w:"Lease or buy new lorries, or buy used ones from a dealer or auction.",
  d:["Each lorry needs a space on your operator licence and £4,500 more financial standing.","Used lorries are cheaper but can hide faults: inspect before buying at auction."],
  s:[BPGBK,BPGNS],p:{"New":{s:[["[data-a=lease]","Lease","Pay monthly. Easier on cash."],["[data-a=buy]","Buy","Pay up front. Cheaper over time, but it takes cash."]]},"Used":{s:[["[data-a=lmins]","Inspect","£150 to find hidden faults before you buy."],["[data-a=lmbuy]","Buy","You'll see how much overdraft headroom you'd have left."]]}}},
 "fleet.caz":{t:"London and clean air zones",w:"London's HGV Safety Permit and clean air zone charges.",
  d:["Lorries over 12 t need a permit to drive in Greater London.","Older engines pay a daily charge in clean air zones."],s:[BPGBK,["[data-a=dvsp]","Permit","Free if the lorry has 3 stars or more, or the safety kit is fitted."]]},
 "office.todo":{t:"To do",w:"Everything due and overdue across the firm, in one list.",d:["Work from the top: overdue items first.","Tap Do it to open each job."],s:[BPGBK,["[data-a=ts]","Do it","Opens the job."]]},
 "office.tacho":{t:"Tachographs",w:"Download driver cards and vehicle units, and analyse the data for infringements.",
  d:["Driver cards at least every 28 days, vehicle units at least every 90.","Analyse each week, and deal with infringements with the driver."],s:[BPGBK,["[data-a=ts]","Open","Download or analyse."]]},
 "office.licence":{t:"Your operator licence",w:"Your licence, its authority, changes, undertakings and a second depot.",
  d:["You must tell the traffic commissioner about changes within 28 days.","Keep your promises (undertakings): breaking them puts the licence at risk."],
  s:[BPGBK,BPGNS],p:{"Licence":{s:[["[data-a=tmrev]","Fleet review","An hour of transport manager time. The traffic commissioner expects you to spend enough time managing."]]},"Changes":{s:[["[data-a=var]","Variation","Apply for more lorries or another operating centre."]]},"Second depot":{s:[["[data-a=d2vis]","Visit","You must visit a second depot regularly."]]}}},
 "office.fines":{t:"Fines and notices",w:"Speeding notices, parking penalties and congestion charges.",d:["Name the driver within 28 days on a notice of intended prosecution, or the firm is fined.","Pay early for the discount, or challenge with evidence."],s:[BPGBK]},
 "office.safety":{t:"Safety and insurance",w:"Incidents, risk assessments and insurance.",
  d:["Report serious injuries under RIDDOR and tell your insurer.","With 5 or more staff, risk assessments must be written."],s:[BPGBK,BPGNS],p:{"Risk":{s:[["[data-a=ra]","Write it","An hour each. HSE charges a fee if it finds them missing after an injury."]]},"Insurance":{s:[["[data-a=ins]","Cover","Motor, employers' liability, goods in transit and public liability."]]}}},
 "office.audit":{t:"Audit and data",w:"An independent compliance audit, and data protection.",d:["An audit finds problems before DVSA does.","Tachograph and tracking data is personal data: protect it."],s:[BPGBK,BPGNS,["[data-a=aud]","Book an audit","£650 for an independent check of your systems."]]},
 "biz.overview":{t:"Overview and data",w:"Your bank over time, weekly profit, and which lorries, drivers and customers make money.",d:["Compare lorries and customers to see where profit comes from."],s:[BPGBK,BPGNS]},
 "biz.cash":{t:"Cash",w:"Cash flow forecast, money owed to you, the bank and VAT.",
  d:["The forecast shows if you'll run short in the coming weeks.","Chase customers who pay late.","File your VAT return on time."],s:[BPGBK,BPGNS],p:{"Owed":{s:[["[data-a=cchk2]","Chase","Remind late payers. You can claim interest under the Late Payment Act."]]}}},
 "biz.profit":{t:"Profit and prices",w:"Profit and loss, your real costs per lorry, and your rate card.",d:["Your rate card is the margin you add to full cost when you quote.","Too high and rivals win the work. Too low and you work for nothing."],s:[BPGBK,BPGNS],p:{"Rate card":{s:[["[data-a=rc]","Margin","Change the margin you add to your costs."]]}}},
 "biz.cust":{t:"Customers",w:"Your customer accounts and contracts.",d:["Late deliveries cost you customers.","Key accounts get a business review: keep them happy."],s:[BPGBK,["[data-a=acc]","An account","On-time record, money and relationship. Book a visit from here."]]},
 "biz.market":{t:"Market and rivals",w:"How the market is doing, your rivals, and buying one out.",d:["Rivals undercut you, poach drivers and sometimes go bust.","From level 4 you can buy a rival's business."],s:[BPGBK,["[data-a=acq]","Buy a rival","Adds their lorries, drivers and a customer."]]},
 "biz.board":{t:"Board",w:"Your investor's targets for the quarter.",d:["Meet the targets to keep confidence up: high confidence brings investment.","Low confidence leads to an improvement plan, then a smaller overdraft."],s:[BPGBK]},
 "biz.policy":{t:"Policies",w:"How you run the firm: servicing, nights out, maintenance, walkarounds, bonuses, sick pay and overtime.",d:["Policies change costs, driver morale and compliance across the whole firm."],s:[BPGBK,["[data-a=pol]","A policy","Pick the option. The effect is shown beside each one."]]},
 "biz.firm":{t:"Your firm",w:"Your firm's name, livery, level, goals, season and career.",d:["Levels unlock perks.","Back up your game from here."],s:[BPGBK,BPGNS],p:{"Firm":{s:[["[data-a=firmed]","Edit","Change the firm's name and livery."],["[data-a=backup]","Back up","Save a copy of your game."]]}}}
};
function bPgKey(){if(typeof G==="undefined"||!G||G.stage==="setup"||G.over)return null;const t=G.tab;
 if(t==="today"){if(G.phase==="plan")return "today."+(typeof bTdSub==="function"?bTdSub():"Yard");return BPG["today."+G.phase]?"today."+G.phase:null}
 if(t==="phone")return "phone";if(typeof BNAV!=="undefined"&&BNAV[t]){const s=G.nav&&G.nav[t];return s?t+"."+s:t}return BPG[t]?t:null}
function bPgPage(key){const [t,s]=key.split(".");if(!s||!BNAV[t])return null;const sec=BNAV[t].secs.find(x=>x[0]===s);if(!sec)return null;return (G.navp&&G.navp[t+"."+s])||sec[3][0]}
function bPgDef(key){const D=BPG[key];if(!D)return null;const pg=bPgPage(key),X=pg&&D.p&&D.p[pg];return {t:D.t+(pg&&BNAV[key.split(".")[0]].secs.find(x=>x[0]===key.split(".")[1])[3].length>1?` · ${pg}`:""),w:D.w,d:[...(D.d||[]),...((X&&X.d)||[])],s:[...(D.s||[]),...((X&&X.s)||[])]}}
// tour engine: step {sel,t,x,go} or intro {intro:def}; scrolls each target into view
function bTourRun(steps,done){document.querySelectorAll(".btour").forEach(x=>x.remove());let i=0;const ov=document.createElement("div");ov.className="btour";ov.innerHTML=`<div class="btr-h"></div><div class="btr-c" role="dialog" aria-live="polite"></div>`;document.body.appendChild(ov);
 const hole=ov.querySelector(".btr-h"),card=ov.querySelector(".btr-c");
 const shut=x=>{const d=x.closest("details:not([open])");return d&&!x.closest("summary")?d:null};
 const find=s=>{if(!s)return null;const qs=String(s).split(",");for(const q of qs){const e=[...document.querySelectorAll(q)].find(x=>{const r=x.getBoundingClientRect();return r.width>0&&r.height>0&&!shut(x)});if(e)return e}
  for(const q of qs){for(const x of document.querySelectorAll(q)){const d=shut(x);if(d&&d.getBoundingClientRect().width>0){d.open=true;return x}}}return null}; /* a step inside a folded card opens that card */
 const btns=()=>`<div class="btr-b"><button type="button" class="btn ghost" data-tb="skip">${i===steps.length-1?"Close":"Skip"}</button>${i?`<button type="button" class="btn line" data-tb="back">Back</button>`:""}<button type="button" class="btn" data-tb="next">${i===steps.length-1?"Done":"Next"}</button></div>`;
 const show=()=>{const s=steps[i];if(s.go){try{s.go()}catch(e){}}
  setTimeout(()=>{if(!ov.isConnected)return;
   if(s.intro){const D=s.intro;ov.classList.add("pgin");hole.style.cssText="left:50%;top:50%;width:0;height:0";
    card.innerHTML=`<small>${s.lab||"This page"}</small><b>${esc(D.t)}</b><p>${esc(D.w)}</p>${D.d&&D.d.length?`<ul class="pgul">${D.d.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}${btns()}`;card.style.top=Math.max(12,(innerHeight-card.offsetHeight)/2)+"px";return}
   ov.classList.remove("pgin");const t=find(s.sel);if(!t){if(s.opt!==false){steps.splice(i,1);if(i>=steps.length){ov.remove();done&&done();return}show();return}}
   t.scrollIntoView({block:"center",behavior:"instant"});
   setTimeout(()=>{const r=t.getBoundingClientRect(),p=6;hole.style.cssText=`left:${r.left-p}px;top:${r.top-p}px;width:${r.width+p*2}px;height:${r.height+p*2}px`;
    card.innerHTML=`<small>${i+1} of ${steps.length}</small><b>${esc(s.t)}</b><p>${esc(s.x)}</p>${btns()}`;const ch=card.offsetHeight,below=r.bottom+p+12,above=r.top-p-12-ch;card.style.top=(below+ch<innerHeight-8?below:above>8?above:Math.max(8,innerHeight-ch-8))+"px"},60)},s.go?260:0)};
 ov.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const k=b.dataset.tb;if(k==="next"){i++;if(i>=steps.length){ov.remove();done&&done();return}show()}else if(k==="back"){i=Math.max(0,i-1);show()}else{ov.remove();done&&done()}});
 show()}
function bPgSeen(){try{return JSON.parse(localStorage.getItem("tt_pgseen")||"{}")}catch(e){return {}}}
function bPgMark(k){try{const s=bPgSeen();s[k]=1;localStorage.setItem("tt_pgseen",JSON.stringify(s))}catch(e){}}
function bPgTour(key){key=key||bPgKey();const D=key&&bPgDef(key);if(!D)return;if(G.phase==="run"&&G.run){G.run=0;G.apause=1;bSave();bRender()}bPgMark(key);document.querySelectorAll(".pgnew").forEach(x=>x.remove());
 bTourRun([{intro:D},...D.s.map(s=>({sel:s[0],t:s[1],x:s[2]}))])}
// the whole game, tab by tab
function bTourAll(){if(!G)return;const tab=t=>()=>{const b=document.querySelector(`.btabs [data-a=tab][data-v=${t}],[data-a=tab][data-v=${t}]`);if(b)b.click()},chip=n=>()=>{tab("today")();setTimeout(()=>{const b=[...document.querySelectorAll(".btdsub button")].find(x=>x.textContent.trim().startsWith(n));if(b)b.click()},80)};
 const S=[{intro:{t:"A tour of the whole game",w:(typeof bDesk==="function"&&bDesk()?"Six tabs down the left run your firm.":"Six tabs along the bottom run your firm.")+" This tour walks through each one. Every page also has its own \"How this page works\" button.",d:["Today: start each day, price work and plan drivers.","Phone: answer messages and calls.","People, Fleet, Office and Business: everything else, in tiles."]},lab:"Welcome"}];
 const add=(go,key,n)=>{const D=BPG[key];S.push({intro:{t:D.t,w:D.w,d:D.d},go,lab:"Tab tour"});D.s.slice(0,n).forEach(s=>S.push({sel:s[0],t:s[1],x:s[2]}))};
 add(chip("Yard"),"today.Yard",3);add(chip("Jobs"),"today.Jobs",1);add(chip("Plan"),"today.Plan",2);add(tab("phone"),"phone",1);add(tab("people"),"people",2);add(tab("fleet"),"fleet",1);add(tab("office"),"office",1);add(tab("biz"),"biz",1);
 S.push({intro:{t:"That's the game",w:"Tap \"How this page works\" on any page for its own guide, or ? at the top for help and what to do next.",d:[]},go:chip("Yard"),lab:"Done"});
 if(G.phase==="run"&&G.run){G.run=0;G.apause=1;bSave()}bTourRun(S,()=>bToast("Tour done. Every page has its own \"How this page works\" button."))}
bTour=function(){bTourAll()};
// page button + first-visit offer
const _bRenPg=bRender;bRender=function(){const r=_bRenPg.apply(this,arguments);try{bPgUI()}catch(e){console.error(e)}return r};
function bPgUI(){if(typeof document==="undefined")return;const root=document.getElementById("v-game");if(!root)return;root.querySelectorAll(".pgq,.pgnew,.pgrow").forEach(x=>x.remove());const key=bPgKey();if(!key||!BPG[key])return;
 const btn=`<button type="button" class="pgq" data-pgt="1" aria-label="How this page works">${ic("info")}<span>How this page works</span></button>`;
 const bar=root.querySelector(".nbar"),hd=root.querySelector(".nhd"),td=root.querySelector(".btdsub");
 if(bar)bar.insertAdjacentHTML("afterend",`<div class="pgrow">${btn}</div>`);else if(hd)hd.insertAdjacentHTML("afterend",`<div class="pgrow">${btn}</div>`);else if(td)td.insertAdjacentHTML("afterend",`<div class="pgrow">${btn}</div>`);
 else{const p=root.querySelector(".gpanel");if(p)p.insertAdjacentHTML("afterbegin",`<div class="pgrow">${btn}</div>`)}
 const seen=bPgSeen();if(!seen[key]&&!(G.phase==="run"&&G.run)&&G.day>0&&!document.querySelector(".gsheet,.btour,.bmom,.bwb")){const row=root.querySelector(".pgrow");if(row)row.insertAdjacentHTML("afterend",`<div class="pgnew"><span>${ic("info")}</span><div><b>New here?</b><small>A quick tour of ${esc(BPG[key].t.replace(/^Today: /,"").toLowerCase())}.</small></div><button type="button" class="btn sm" data-pgt="1">Show me</button><button type="button" class="gmini" data-pgx="1" aria-label="No thanks">${ic("x")}</button></div>`)}}
if(typeof document!=="undefined")document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-pgt],[data-pgx]");if(!b||!document.getElementById("v-game")||!document.getElementById("v-game").contains(b))return;e.preventDefault();e.stopPropagation();const k=bPgKey();
 if(b.dataset.pgx){bPgMark(k);b.closest(".pgnew")&&b.closest(".pgnew").remove();return}bPgTour(k)},true);
// help sheet: "This page" card + both tours
const _bHelpPg=bHelp;bHelp=function(){const key=bPgKey();const r=_bHelpPg.apply(this,arguments);try{const el=document.querySelector(".gsheet.bhelp2"),D=key&&bPgDef(key);if(!el)return r;
  const tb=el.querySelector(".bhtour");if(tb)tb.innerHTML=`${ic("target")}Tour the whole game`;
  if(D){const h=`<div class="bhpg"><small>This page</small><b>${esc(D.t)}</b><p>${esc(D.w)}</p>${D.d.length?`<ul class="pgul">${D.d.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}<button type="button" class="btn wide" data-pgh="1">${ic("info")}Show me this page</button></div>`;
   const now=el.querySelector(".bhnow");if(now)now.insertAdjacentHTML("afterend",h);el.querySelector("[data-pgh]").addEventListener("click",ev=>{ev.stopPropagation();el.remove();setTimeout(()=>bPgTour(key),60)})}}catch(e){console.error(e)}return r};
try{Object.assign(window.__boss,{bPgKey,bPgDef,bPgTour,bTourAll,BPG})}catch(e){}
