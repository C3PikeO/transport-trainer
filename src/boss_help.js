// ---------- v26: How to play as a short, visual guide + "Show me around" spotlight tour (Mitchell: "more informative but easier to digest, a mini tutorial showing where everything is") ----------
const BHTABS=[["today","sun","Today","Your yard, today's jobs and the plan. Price work, give drivers jobs, then start the day.","Yard · Jobs · Plan"],
 ["phone","phone","Phone","Messages and calls from drivers, customers and DVSA. Answer before you start the day.","Messages · calls · reminders"],
 ["people","users","People","Your drivers and office staff: profiles, hiring, training, licences and working time.","Drivers · Recruit · Staff · Training"],
 ["fleet","truck","Fleet","Every lorry and trailer: inspections, tests, walkaround checks, defects, buying and selling.","Lorries · Checks · Defects · Buy"],
 ["office","office","Office","The transport manager's paperwork: tachographs, licence admin, fines, safety and insurance.","Tachos · Licence · Fines · Safety"],
 ["biz","bank","Business","Money and growth: cash flow, profit, prices, customers, rivals, the board and your career.","Cash · Profit · Customers · Board"]];
const BHTOP=[["flv","Firm level","Earn XP from deliveries and daily missions. New levels unlock perks."],
 ["bank","Bank","Money in the bank. Customers pay about 30 days after you deliver."],
 ["star","Repute","How the traffic commissioner sees you. Lose it all and you face a public inquiry."],
 ["shield","OCRS","DVSA's risk score. Green is good; red means more roadside checks and a visit."],
 ["calw","Calendar","Every job, inspection, due date and reminder by day, week or month."],
 ["gear","Settings","Sound, music, difficulty, reminders and your save."],
 ["book","Training","The study side of the app: lessons, videos and tests on the real rules."]];
const BHDAY=[["phone","Answer the phone","Drivers report defects, ask for time off or raise problems."],["pound","Price the work","Jobs › Price all. Too high and you lose it, too low and you work for nothing."],["users","Plan each driver","Plan › pick a lorry and add jobs. Red warnings mean a rule is broken."],["play","Start the day","Watch the map and answer calls as they come in."],["chart","Read the results","Invoices go out. Check cash, then tap Next day."]];
const BHKEEP=[["Fleet","truck","Safety inspections, annual tests, tacho calibration, walkaround checks, defects"],["Office","office","Tacho analysis weekly, driver cards every 28 days, lorry units every 90 days, DVLA checks"],["People","users","Driver CPC hours, licences, holidays, morale and fatigue"],["Business","bank","Cash flow, VAT every quarter, financial standing, customers who pay late"]];
const BHLOSE=[["Licence revoked","A public inquiry goes badly after too many failings: overdue inspections, hours offences, prohibitions."],["Out of money","Bills go out every Friday. If the bank and overdraft run dry, the firm folds."],["No one to drive","Drivers quit if morale, pay or hours are poor."]];
bHelp=function(){if(G&&G.phase==="run"&&G.run){G.run=0;G.apause=1;bSave();bRender()}document.querySelectorAll(".gsheet").forEach(x=>x.remove());const n=bHelpNow(),el=document.createElement("div");el.className="gsheet bhelp2";const inGame=G&&G.stage!=="setup"&&!G.over;
 const sec=(id,icn,t,sub,body,open)=>`<details class="bhs"${open?" open":""} data-hs="${id}"><summary><span class="bhi">${ic(icn)}</span><span><b>${t}</b><small>${sub}</small></span>${ic("chev")}</summary><div class="bhb">${body}</div></details>`;
 el.innerHTML=`<div class="gsb hlp2"><div class="bhh"><div><b>How to play</b><small>Run a haulage firm without losing your operator licence.</small></div><button type="button" class="ghelp" data-x="1" aria-label="Close">${ic("x")}</button></div>
 <div class="bhnow"><small>What to do now</small><b>${esc(n[0])}</b><p>${esc(n[1])}</p></div>
 ${inGame?`<button type="button" class="btn wide bhtour" data-tour="1">${ic("target")}Show me around</button>`:""}
 ${sec("aim","target","Your aim","Three things decide how you do",`<div class="bhaim">${[["shield","Keep your licence","Repute up, OCRS green, no prohibitions."],["bank","Stay solvent","Enough cash for wages, bills and financial standing."],["trend","Grow","Profit, more lorries, higher firm level."]].map(([i,t,d])=>`<div><span>${ic(i)}</span><b>${t}</b><small>${d}</small></div>`).join("")}</div>`,1)}
 ${sec("day","clock","A day in 5 steps","The loop you repeat",`<ol class="bhsteps">${BHDAY.map(([i,t,d],k)=>`<li><span class="bhn">${k+1}</span><span><b>${t}</b><small>${d}</small></span></li>`).join("")}</ol>`)}
 ${sec("top","home","The top of the screen","What each number and button means",`<div class="bhtop">${BHTOP.map(([i,t,d])=>`<div class="bhr"><span class="bhti${i==="flv"?" flv":""}">${i==="flv"?"<b>1</b>":ic(i)}</span><span><b>${t}</b><small>${d}</small></span></div>`).join("")}</div>`)}
 ${sec("tabs","map","The six tabs","Where everything lives",`<div class="bhtabs">${BHTABS.map(([k,i,t,d,s])=>`<div class="bhr"><span class="bhti tab">${ic(i)}</span><span><b>${t}</b><small>${d}</small><em>${s}</em></span>${inGame?`<button type="button" class="gmini" data-hgo="${k}">Open</button>`:""}</div>`).join("")}</div>`)}
 ${sec("keep","check","Keep on top of","Regular jobs, by tab",`<div class="bhtop">${BHKEEP.map(([t,i,d])=>`<div class="bhr"><span class="bhti tab">${ic(i)}</span><span><b>${t}</b><small>${d}</small></span></div>`).join("")}<p class="small muted">The calendar and the Office › To do list show what's due. Red dots mean something needs you.</p></div>`)}
 ${sec("lose","alert","How you lose","Avoid these",`<div class="bhtop">${BHLOSE.map(([t,d])=>`<div class="bhr bad"><span class="bhti">${ic("alert")}</span><span><b>${t}</b><small>${d}</small></span></div>`).join("")}</div>`)}
 ${sec("words","book","Words you'll see","Short meanings",`<dl class="bhdl">${[["OCRS","DVSA's risk score, from roadside checks and tests."],["Repute","Your good name with the traffic commissioner."],["PMI","Safety inspection, every few weeks."],["VOR","Vehicle off road: can't be used."],["Financial standing","Cash you must show: £8,000 for the first lorry, £4,500 for each one after."],["Night out","A two-day trip: the driver rests away overnight."],["Walkaround","The driver's check of the lorry before every shift."]].map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl>`)}
 <div class="grow2"><button type="button" class="btn ghost" data-h="guide">Restart the guide</button><a class="btn line" href="#learn">Study the rules</a></div></div>`;
 el.addEventListener("click",e=>{const b=e.target.closest("button,a");if(e.target===el||(b&&b.dataset.x)){el.remove();return}if(!b)return;
  if(b.dataset.tour){el.remove();bTour();return}
  if(b.dataset.hgo){el.remove();bAct("tab",b.dataset.hgo);return}
  if(b.dataset.h==="guide"){el.remove();try{G.coach={on:1,done:{},tabs:{}};bSave();bRender();scrollTo(0,0)}catch(e){}return}
  if(b.tagName==="A")el.remove()});
 document.body.appendChild(el);setTimeout(()=>el.classList.add("on"),30)};
// ---- spotlight tour over the real screen ----
const BTOUR=[
 [".fhud .flv","Firm level","Your level. Deliveries and daily missions earn XP; each level unlocks a perk."],
 [".fstw .fst","Bank, repute and OCRS","The three numbers that matter: money in the bank, your repute with the traffic commissioner, and DVSA's risk score."],
 [".fhud .bclk em","The clock","Each day starts at 05:45. Once you start the day it runs; speed it up or skip to the end."],
 ["[data-a=wcal]","Calendar","Everything planned or due, by day, week or month. Tap any item to see it and go there."],
 [".gtopb .gset","Settings","Sound, music, difficulty, reminders and your save."],
 [".gtopb .gtrain","Study the rules","The training side: lessons, videos and tests. Driver CPC courses need some study here to count."],
 [".btdsub","Yard, Jobs and Plan","Yard shows your depot. Jobs is where you price enquiries. Plan is where you give each driver a lorry and jobs."],
 [".bdock","Start the day","Once everything is answered, priced and planned, start the day here."],
 ["[data-a=tab][data-v=phone]","Phone","Messages and calls. Each answer is a real rule; wrong ones cost money or repute."],
 ["[data-a=tab][data-v=people]","People","Drivers and staff: profiles, hiring, training, licences and working time."],
 ["[data-a=tab][data-v=fleet]","Fleet","Lorries and trailers: inspections, walkaround checks, defects, buying and selling."],
 ["[data-a=tab][data-v=office]","Office","Tachographs, licence admin, fines, safety and insurance."],
 ["[data-a=tab][data-v=biz]","Business","Cash, profit, prices, customers, rivals, the board and your career."],
 ["[data-a=help]","Help is here","Tap ? any time for what to do next, or to take this tour again."]];
function bTour(){if(!G)return;try{if(G.tab!=="today"){G.tab="today";bRender()}}catch(e){}scrollTo(0,0);
 const steps=BTOUR.filter(s=>{const e=document.querySelector(s[0]);return e&&e.getBoundingClientRect().width>0});let i=0;
 const ov=document.createElement("div");ov.className="btour";ov.innerHTML=`<div class="btr-h"></div><div class="btr-c" role="dialog" aria-live="polite"></div>`;document.body.appendChild(ov);
 const hole=ov.querySelector(".btr-h"),card=ov.querySelector(".btr-c");
 const show=()=>{const s=steps[i],t=document.querySelector(s[0]);if(!t){next();return}const r=t.getBoundingClientRect(),p=6;
  hole.style.cssText=`left:${r.left-p}px;top:${r.top-p}px;width:${r.width+p*2}px;height:${r.height+p*2}px`;
  card.innerHTML=`<small>${i+1} of ${steps.length}</small><b>${s[1]}</b><p>${s[2]}</p><div class="btr-b"><button type="button" class="btn ghost" data-tb="skip">${i===steps.length-1?"Close":"Skip"}</button>${i?`<button type="button" class="btn line" data-tb="back">Back</button>`:""}<button type="button" class="btn" data-tb="next">${i===steps.length-1?"Done":"Next"}</button></div>`;
  const ch=card.offsetHeight,below=r.bottom+p+12,above=r.top-p-12-ch;card.style.top=(below+ch<innerHeight-8?below:Math.max(8,above))+"px"};
 const next=()=>{i++;if(i>=steps.length){ov.remove();bToast("Tour done. Tap ? any time.");return}show()};
 ov.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const k=b.dataset.tb;if(k==="next")next();else if(k==="back"){i=Math.max(0,i-1);show()}else{ov.remove()}});
 addEventListener("resize",()=>{if(ov.isConnected)show()});show()}
try{Object.assign(window.__boss,{bTour})}catch(e){}
