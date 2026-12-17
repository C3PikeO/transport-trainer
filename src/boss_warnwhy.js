// ---------- v29: tap any warning to see what it means, why you got it and how to fix it (Mitchell's request) ----------
// BWW: [pattern, title, what the rule is, how to fix it (steps), where to go [act,val,label] or null, lesson keys for bWhy].
// Hooked into: refusal toasts (bToast wrapper adds "Why?" and opens the card on tap) and the red/amber warning lines in
// the planner (ul.pwn li, delegated click). Unknown "Can't ..." messages still get a generic card.
const BWW=[
 [/over the 10 h maximum|both 10-hour days|uses a 10-hour day/,"Daily driving limit","A driver can drive for 9 hours a day. Twice a week this can be extended to 10 hours.",["Give one of the jobs to another driver.","Pick jobs closer to the yard, or with less empty running.","Move a job to tomorrow if the customer allows it."],null,["hours"]],
 [/over 56 h/,"Weekly driving limit","No more than 56 hours' driving in a week (Monday to Sunday).",["Give the work to a driver with fewer hours this week.","Use an agency driver for the day.","Plan a lighter day for this driver."],["dgo","people|Team","See everyone's hours"],["hours","weekly"]],
 [/over 90 h/,"Two-week driving limit","No more than 90 hours' driving in any two weeks in a row.",["Spread the work across the team.","Plan this driver lighter until their total drops."],["dgo","people|Team","See everyone's hours"],["hours","weekly"]],
 [/rest since yesterday|reduced daily rest|reduced rest/,"Daily rest","Drivers need 11 hours' rest every day. It can be cut to 9 hours, but no more than 3 times between weekly rests.",["Start this driver later so they get their rest.","Give the early job to a driver who finished earlier yesterday."],null,["breaks","hours"]],
 [/rush-hour/,"Rush-hour traffic","Between 07:00 and 09:30, and 16:00 and 18:30, some roads slow right down and burn driving time.",["Change the start time or the order of the jobs.","Give the run to a driver who can leave earlier."],null,["dplan"]],
 [/Working time .*over 60 h|working time averaging|48 h/,"Working time limit","Under the Road Transport (Working Time) rules, a driver can work up to 60 hours in a week, but no more than 48 hours a week on average.",["Lighten this driver's week.","Share the work out across the team."],["dgo","people|Working time","Open working time"],["wt"]],
 [/is tired/,"Tired driver","Fatigue makes crashes more likely, even when the hours are legal.",["Give them a shorter day or a day off.","Watch nights away and early starts on the team page."],["dgo","people|Team","Open the team"],["fat"]],
 [/London HGV Safety Permit/,"London HGV Safety Permit","Lorries over 12 tonnes need a free HGV Safety Permit to drive in Greater London. Without one, the penalty is £550.",["Apply for the permit for this lorry.","Fit the safe system kit if the lorry has a low star rating."],["dgo","fleet|London and CAZ","Open London permits"],["fors"]],
 [/No GMR|GMR/,"Goods Movement Reference (GMR)","Lorries crossing the border need a GMR from the Goods Vehicle Movement Service before they reach the port. Without one, they're turned away.",["Tap \"Build the GMR for customs\" on the job card, then plan it.","Check the customs paperwork is ready."],["tdgo","Jobs","Open today's jobs"],["border","intl"]],
 [/tail lift .*overdue/,"Tail lift examination","Tail lifts must have a thorough examination every 6 months under LOLER.",["Book the examination for this lorry."],["dgo","fleet|Lorries","Open the lorries"],["depot"]],
 [/Trailer .*(out of test|overdue its inspection)/,"Trailer out of date","Trailers need their own safety inspections and annual test, just like the tractor unit.",["Book the trailer's inspection or test.","Use a different trailer until it's done."],["dgo","fleet|Trailers","Open the trailers"],["road"]],
 [/Driver CPC card is valid in the UK only/,"UK-only Driver CPC card","National courses made this driver's Driver CPC card valid in the UK only. International work needs the full card.",["Give the international job to another driver.","Book an approved international course for this driver."],["dgo","people|Qualifications","Open qualifications"],["cpc"]],
 [/Too heavy/,"Too heavy for the lorry","The load is more than this lorry's payload. Overloading is an offence and the lorry can be stopped at a weighbridge.",["Pick a bigger lorry.","Split the load if the customer agrees."],null,["wts"]],
 [/can't drive an artic|licence/,"Wrong licence category","An articulated lorry needs a C+E licence. A rigid over 7.5 tonnes needs category C.",["Give the artic to a C+E driver.","Use a rigid for this driver."],["dgo","people|Team","Open the team"],["lic"]],
 [/night-out trunk|weekly rest can't be taken in the cab|Friday/,"Night-out trunks","A trip that ends away needs a daily rest away, and it's planned on its own. A regular weekly rest can't be taken in the cab, so no night-outs start on a Friday.",["Plan the trunk on its own for a driver.","Move it to earlier in the week."],null,["weekly","breaks"]],
 [/In the garage today/,"Lorry in the garage","This lorry is booked into the garage today, so it can't be given work.",["Use another lorry.","Move the garage booking if the work matters more."],["dgo","fleet|Lorries","Open the lorries"],null],
 [/^Answer/,"Messages first","Some messages need an answer before the day can start, like defect reports and requests.",["Open the Phone and answer each one."],["tab","phone","Open the phone"],null],
 [/Not enough|can't afford|overdraft/i,"Not enough money","This would take you past what's in the bank and the overdraft.",["Chase money you're owed.","Wait for invoices to be paid, or cut a cost first."],["dgo","biz|Cash flow","Open cash flow"],["fin"]],
 [/^Check their|No right to work|right to work/,"Pre-employment checks","Before someone drives for you: right to work, DVLA licence check, Driver CPC, tachograph card and references.",["Do each check on the candidate's card before offering the job."],["dgo","people|Find drivers","Open recruiting"],["emp"]],
 [/No motor|insurance/i,"Insurance","Lorries can't be used without motor insurance, and you must have employers' liability insurance before anyone works for you.",["Arrange the insurance first."],null,["ins"]]];
function bWWFind(t){t=String(t||"");return BWW.find(w=>w[0].test(t))||(/^(Can't|You can't|You need|No |Not )/.test(t)?[null,"Why you can't do that","The game blocks anything that would break a rule or can't be done yet.",["Read the message: it says what's in the way.","Fix that first, then try again."],null,null]:null)}
function bWWOpen(text){const w=bWWFind(text);if(!w)return;document.querySelectorAll(".gsheet.bwws").forEach(x=>x.remove());const el=document.createElement("div");el.className="gsheet bwws";
 const msg=String(text).replace(/^Can't plan that:\s*/,"").replace(/\.\s*Work must be planned so drivers can keep to the rules\.?$/,"");
 el.innerHTML=`<div class="gsb"><div class="bwwh"><span class="bwwi">${ic("alert")}</span><div><small>Warning explained</small><b>${esc(w[1])}</b></div><button type="button" class="ghelp" data-x="1" aria-label="Close">${ic("x")}</button></div>
 <div class="bwwq">${esc(msg.charAt(0).toUpperCase()+msg.slice(1))}</div>
 <h3 class="gh">What it means</h3><p class="bwwp">${esc(w[2])}</p>
 <h3 class="gh">How to fix it</h3><ol class="bwwl">${w[3].map(s=>`<li>${esc(s)}</li>`).join("")}</ol>
 ${w[4]?`<button type="button" class="btn wide" data-wwgo="1">${esc(w[4][2])}</button>`:""}
 ${w[5]&&typeof bWhy==="function"?bWhy(w[5],w[1]):""}
 <button type="button" class="btn ghost wide" data-x="1">Got it</button></div>`;
 el.addEventListener("click",e=>{const b=e.target.closest("button");if(e.target===el||(b&&b.dataset.x)){el.remove();return}if(b&&b.dataset.wwgo){el.remove();document.querySelectorAll(".gsheet").forEach(x=>x.remove());const [a,v]=w[4];if(a==="tdgo"){G.tab="today";G.subD=G.day;G.sub=G.sub||{}}bAct(a,v)}});
 document.body.appendChild(el);setTimeout(()=>el.classList.add("on"),30)}
// toasts: add "Why?" and open the card on tap
const _bToastWW=bToast;bToast=function(t){const r=_bToastWW.apply(this,arguments);try{const s=String(t);if(!bWWFind(s))return r;
 const all=[...document.querySelectorAll(".gtoasts .gtoast, body>.gtoast")],e=all.reverse().find(x=>x.textContent.indexOf(s.slice(0,30).replace(/\s*\([^)]*\)\s*$/,""))>=0)||all[0];if(!e||e.dataset.ww)return r;
 e.dataset.ww=1;e.classList.add("gtww");e.style.pointerEvents="auto";const w=document.createElement("em");w.className="gtwy";w.textContent="Why?";e.appendChild(w);
 e.addEventListener("click",ev=>{ev.stopPropagation();ev.preventDefault();e.remove();bWWOpen(s)},true)}catch(err){console.error(err)}return r};
// planner warning lines
if(typeof document!=="undefined")document.addEventListener("click",e=>{const li=e.target.closest&&e.target.closest("ul.pwn li");if(!li||!bWWFind(li.textContent))return;e.stopPropagation();bWWOpen(li.textContent.trim())},true);
try{Object.assign(window.__boss,{bWWOpen,bWWFind,bToast})}catch(e){}
