// ---------- career plan: now to Feb 2028 ----------
SRC.ctp=["Career Transition Partnership (GOV.UK)","https://www.gov.uk/guidance/career-transition-partnership"];
SRC.elc=["Enhanced Learning Credits (Discover My Benefits)","https://discovermybenefits.mod.gov.uk/army/professional-development/enhanced-learning-credits"];
SRC.dcpcx=["Driver CPC: when you don't need it (GOV.UK)","https://www.gov.uk/become-lorry-bus-driver/when-you-dont-need-driver-cpc"];
SRC.dcpct=["Driver CPC training for qualified drivers (GOV.UK)","https://www.gov.uk/driver-cpc-training/getting-your-driver-cpc-card"];
P.flag="M4 22V4a1 1 0 0 1 1-1h11l-2 4 2 4H5";
TOOLS.unshift({id:"plan",g:"Your plan",n:"My plan to February 2028",d:"A full tick list from now to your first 90 days in a transport job: resettlement, qualifications, LinkedIn, CV, applications, money and leaving.",i:"flag",c:"var(--purple)",s:["ctp","elc","dcpcx"],k:[]});
// [id, task, detail, due yyyy-mm, category]
const PLAN=[
 {h:"Now to March 2027: set up",sub:"Lock in your entitlements, start the qualification and get your profile right.",i:[
  ["a1","Confirm your exit date in writing","Check your EDP date of February 2028 with your unit admin office, plus the notice and paperwork needed, and the last date to choose to extend to 2030 instead.","2026-12","Army"],
  ["a2","Register with the Career Transition Partnership (CTP)","CTP support usually runs from 2 years before discharge, so your window is already open. Get your CTP account and named career consultant.","2026-12","Army"],
  ["a3","Book your Career Transition Workshop","Book the earliest workshop you can. It sets up the rest of your resettlement.","2027-01","Army"],
  ["a4","Plan how you'll use your Graduated Resettlement Time","With 16+ years' service you can get up to 35 days. Pencil them in for courses, a work attachment and interviews, and agree dates with your chain of command early.","2027-01","Army"],
  ["a5","Use an Enhanced Learning Credits claim on the TM CPC before 31 March 2027","You have 2 claims left (one went on your Level 7). Higher tier pays up to 80% of the fee, capped at £2,000, and only one claim is allowed per financial year (April to March). Get approval from your education officer in early January; the provider must be ELCAS-approved.","2027-03","Quals"],
  ["a6","Get your official pension and EDP figures","Ask for an official forecast and check it against your own estimate. Note any tax-free lump sum and when payments start.","2027-02","Money"],
  ["a7","Book the Transport Manager CPC course (Road Haulage)","Choose an ELCAS-approved provider and check the exam dates and booking deadlines with the exam body. Aim to sit the exam by summer 2027.","2027-02","Quals"],
  ["a8","Work through every lesson and topic check in this trainer","Get each topic to 80% or more, and keep your daily reviews going.","2027-03","Quals"],
  ["a9","Chase your ILM Level 5 certificate","Request the replacement from ILM so you can show it to employers.","2027-01","Quals"],
  ["a10","Check your driving licence","Note the photocard expiry and your C and C+E entitlement expiry. The D4 medical is due at 45. Download a DVLA licence summary for your records.","2027-01","Quals"],
  ["a11","Finish your LinkedIn profile","Professional photo, headline aimed at transport and logistics roles, About section, experience in civilian language, skills, and education (Level 7, ILM Level 5). Then make it visible.","2027-01","Profile"],
  ["a12","Write your civilian CV","Two pages, no military jargon, results with numbers (people led, pass rates, vehicles and kit managed). Get it reviewed by your CTP consultant.","2027-03","Profile"],
  ["a13","List your military qualifications and translate them","Driving, management, instructing, health and safety, and any accredited courses, with what each means to a civilian employer.","2027-02","Profile"],
  ["a14","Start a contacts list","Transport managers, ex-forces people in logistics, recruiters and firms in the Stoke area. Note how you know each one.","2027-03","Job"],
  ["b17","ADR course, 22 to 26 February 2027","Try to get loaded onto the unit course. Check it leads to the civilian ADR driver training certificate (the SQA card, valid 5 years), not a military-only qualification, and keep a copy. It helps with C+E work on dangerous goods and when managing a firm that carries them. The full DGSA qualification is for safety advisers and is a bigger step.","2027-02","Quals"]]},
 {h:"April to September 2027: qualify and build experience",sub:"Pass the Transport Manager CPC and get real transport experience on your CV.",i:[
  ["b1","Keep your last Enhanced Learning Credits claim for the CILT Level 6","Decided: you will do the CILT Level 6 Advanced Professional Diploma after you leave, alongside your new job. Leavers can claim for up to 5 years after discharge (so until about February 2033). Don't spend this claim on smaller courses; fund those with your resettlement grant (IRTC) or yourself.","2027-06","Quals"],
  ["b2","Sit and pass the Transport Manager CPC exams","Do at least 3 full mock exams in the trainer first, and practise Paper 2 case studies against the clock.","2027-07","Quals"],
  ["b3","Add the Transport Manager CPC to your CV and LinkedIn","Add it under Licences and certifications as soon as you have your result.","2027-08","Profile"],
  ["b4","Decide on Driver CPC","Military vehicles are exempt, but civilian professional lorry driving needs a Driver CPC card (35 hours of periodic training). Worth having if you might drive part-time or as a fallback.","2027-08","Quals"],
  ["b5","Do PRINCE2 Foundation (if it fits your target jobs)","Useful for project and operations management roles. Pay with your IRTC resettlement grant or yourself; your last ELCAS claim is kept for the Level 6.","2027-09","Quals"],
  ["b16","Do the NEBOSH National General Certificate","About 100 hours self-paced (around 8 to 10 hours a week from May to August, after the TM CPC exam). Two parts: an online open-book exam with a short closing interview, and a workplace risk assessment. Pick a provider teaching the 2026 syllabus. Pay with your IRTC resettlement grant or yourself, not your last ELCAS claim.","2027-08","Quals"],
  ["b7","Arrange a work attachment with a haulier or logistics firm","Ask CTP how to use Graduated Resettlement Time for it. Aim to sit with their transport office and planners.","2027-07","Job"],
  ["b8","Try tachograph analysis and planning software","Many providers offer free trials or demos. Learn what the reports look like and how live driver hours are shown.","2027-06","Job"],
  ["b9","Get comfortable with Excel","Filters, sorting, lookups and pivot tables. Most transport offices run on spreadsheets alongside their systems.","2027-06","Job"],
  ["b10","Join a professional body","For example CILT (the Transport Manager CPC exam body) or Logistics UK. Go to at least one local event or webinar.","2027-05","Job"],
  ["b11","Grow your LinkedIn network","Connect with 100+ transport managers, planners and recruiters, and follow the big operators and hauliers near Stoke.","2027-08","Profile"],
  ["b12","Post on LinkedIn once or twice a month","Share what you're learning, for example passing the Transport Manager CPC or a lesson from your work attachment.","2027-09","Profile"],
  ["b13","Prepare 10 interview stories","Use STAR (Situation, Task, Action, Result): leading a team, solving a crisis, planning under pressure, compliance, dealing with a difficult person, and getting results through others.","2027-09","Job"],
  ["b14","Ask for references","Line up two or three referees from your chain of command, with their civilian-friendly contact details.","2027-09","Job"],
  ["b15","Decide on the Army Reserve","If you're joining the Stoke reserve unit, contact them now to understand the transfer process and timings.","2027-08","Army"]]},
 {h:"October to December 2027: apply and interview",sub:"Most employers hire 1 to 3 months ahead, so this is when applications count.",i:[
  ["c1","Set LinkedIn to Open to Work (recruiters only)","Set your target job titles (Transport Planner, Transport Manager, Transport Supervisor, Operations Manager) and location to Stoke and nearby.","2027-10","Profile"],
  ["c2","Register with transport and logistics recruiters","Agencies that specialise in transport office roles, plus ex-forces recruitment schemes.","2027-10","Job"],
  ["c3","Target forces-friendly employers","Look for employers that have signed the Armed Forces Covenant or hold Defence Employer Recognition awards.","2027-10","Job"],
  ["c4","Tailor your CV for each type of role","Separate versions for planner, transport manager and operations roles.","2027-10","Profile"],
  ["c5","Apply for 5 to 10 well-matched jobs a week","Keep a log of each application, contact and follow-up date.","2027-11","Job"],
  ["c6","Practise interviews","Do mock interviews with your CTP consultant and rehearse your 10 stories out loud.","2027-11","Job"],
  ["c7","Research each company before interview","Check their fleet size and licence, their OCRS if you can, the depots and the type of work.","2027-11","Job"],
  ["c8","Compare offers properly","Salary, shift pattern, on-call, pension, holiday, travel time, training and progression, not just pay.","2027-12","Money"],
  ["c9","Build your civilian budget","Plan for take-home pay after tax and National Insurance, plus your pension and any lump sum.","2027-11","Money"],
  ["c10","Check your start date fits your discharge","Confirm with your unit what applies before your discharge date, and agree a start date the employer is happy with.","2027-12","Army"]]},
 {h:"January to February 2028: leave well",sub:"Tie off the Army side cleanly and land ready to start.",i:[
  ["d1","Complete your discharge admin","Clearance, kit hand-in, ID card, final pay and the paperwork your unit needs.","2028-02","Army"],
  ["d2","Get copies of your records","Service record, training and qualification records, medical and dental records, and your references.","2028-01","Army"],
  ["d3","Register with a civilian GP and dentist","Tell the GP you're a veteran so it goes on your record.","2028-02","Life"],
  ["d4","Apply for your Veteran Card","Apply through GOV.UK once you're eligible.","2028-02","Life"],
  ["d5","Sort your tax and pay","Check your P45 and first civilian tax code, and update your bank and pension contact details.","2028-02","Money"],
  ["d6","Update LinkedIn with your new job","Turn off Open to Work and thank the people who helped.","2028-02","Profile"],
  ["d7","Sort Reserve service if joining","Complete the transfer or enlistment paperwork for the Stoke unit.","2028-02","Army"]]},
 {h:"First 90 days in the job",sub:"Get on top of the operation before anyone asks you to.",i:[
  ["e1","Read the operator licence","Authorised vehicles and trailers, operating centres, undertakings and conditions, and the continuation date.","2028-03","Job"],
  ["e2","Check the OCRS and any recent DVSA visits","Read past reports, prohibitions and the action taken.","2028-03","Job"],
  ["e3","Review the maintenance system","Inspection intervals, the planner 6 months ahead, brake tests, defect reports and the maintenance contract.","2028-03","Job"],
  ["e4","Review drivers' hours and tachograph processes","Download schedule, analysis software, infringement reports and driver debriefs.","2028-03","Job"],
  ["e5","Audit driver files","Licence checks, Driver CPC, ADR, medicals and inductions for every driver.","2028-04","Job"],
  ["e6","Meet the people","Drivers, planners, the workshop or maintenance provider, and the managers you report to.","2028-03","Job"],
  ["e7","Run the DVSA visit readiness check","Use the tool in this trainer and fix the gaps first.","2028-04","Job"],
  ["e8","Set up your own CPD record","Log training, reading and events. Traffic commissioners expect transport managers to keep up to date.","2028-05","Job"],
  ["b6","Start the CILT Level 6 with your last ELCAS claim","Once you are settled in the new job: about 18 months at 8 to 10 hours a week, all written assignments based on real work (no exams). As a leaver you apply to ELCAS directly within 5 years of discharge; ELCAS pays up to 80% (max £2,000), you pay the rest (about £1,330 on the current £3,329 fee). Check the provider is still ELCAS-approved when you apply.","2028-09","Quals"]]}
];
const PCAT={Army:"var(--green)",Quals:"var(--blue)",Profile:"var(--purple)",Job:"var(--flame)",Money:"var(--amber)",Life:"var(--mute)"};
const pmonth=s=>{const[y,m]=s.split("-").map(Number);return new Date(y,m-1,1).toLocaleDateString("en-GB",{month:"short",year:"numeric"})};
const pDue=s=>{const[y,m]=s.split("-").map(Number);return new Date(y,m,0)};
function planAll(){const own=(tv.planx||[]).map(x=>[x.id,x.t,x.d||"",x.due||"",x.c||"Job",1]);return PLAN.flatMap(p=>p.i).concat(own)}
function planCard(){const all=planAll(),done=all.filter(x=>(tv.plan||{})[x[0]]).length,t=TODAY(),next=all.filter(x=>!(tv.plan||{})[x[0]]&&x[3]).sort((a,b)=>a[3]<b[3]?-1:1)[0];
 const od=all.filter(x=>!(tv.plan||{})[x[0]]&&x[3]&&pDue(x[3])<t).length;
 return `<a class="card plancard" href="#tools/plan"><span class="ti" style="--tc:var(--purple)">${ic("flag")}</span><span style="flex:1;min-width:0"><span class="eyebrow">My plan to February 2028</span><br><b style="font-size:17px">${done} of ${all.length} done${od?` · <span style="color:var(--red)">${od} overdue</span>`:""}</b><div class="bar mt8"><i style="width:${all.length?done/all.length*100:0}%;background:var(--purple)"></i></div>${next?`<span class="small">Next: ${esc(next[1])} (by ${pmonth(next[3])})</span>`:""}</span>${ic("arrow")}</a>`}
let pf="all";
TP.plan={html:()=>`<div class="pfil" id="pfil">${[["all","All"],["todo","To do"],["Army","Army"],["Quals","Qualifications"],["Profile","LinkedIn and CV"],["Job","Job search"],["Money","Money"],["Life","Life admin"]].map(([v,t])=>`<button type="button" data-pf="${v}" aria-pressed="${pf===v}">${t}</button>`).join("")}</div><div id="pll" class="mt"></div>
 <details class="more mt"><summary>${ic("plus")}Add your own task</summary><div class="form mt8"><label>Task<input type="text" id="px_t" placeholder="For example: book PRINCE2 exam"></label><label>Due month<input type="month" id="px_d"></label><label>Category<select id="px_c"><option>Army</option><option>Quals</option><option>Profile</option><option>Job</option><option>Money</option><option>Life</option></select></label></div><div class="row mt8"><button class="btn" type="button" id="px_add">${ic("plus")}Add task</button></div></details>`,
 init(){const draw=()=>{const d=tv.plan||{},t=TODAY();
   $("#pll").innerHTML=PLAN.concat((tv.planx||[]).length?[{h:"Your own tasks",sub:"Tasks you've added.",own:1,i:(tv.planx||[]).map(x=>[x.id,x.t,"",x.due||"",x.c||"Job"])}]:[]).map((p,pi)=>{const its=p.i.filter(x=>pf==="all"||(pf==="todo"?!d[x[0]]:x[4]===pf));if(!its.length)return"";const dn=p.i.filter(x=>d[x[0]]).length;
    return `<section class="psec"><div class="psh"><div><h3 class="h3">${esc(p.h)}</h3><p class="small">${esc(p.sub)}</p></div><span class="stat ${dn===p.i.length?"good":dn?"info":""}">${dn}/${p.i.length}</span></div><div class="bar mt8"><i style="width:${dn/p.i.length*100}%;background:var(--purple)"></i></div>
    <ul class="chk mt8">${its.map(([id,tx,dt,due,c])=>{const late=!d[id]&&due&&pDue(due)<t;return `<li><label><input type="checkbox" data-pl="${id}"${d[id]?" checked":""}><span><b>${esc(tx)}</b>${dt?`<span class="small">${esc(dt)}</span>`:""}<span class="pmeta"><span class="pcat" style="--pc:${PCAT[c]||"var(--mute)"}">${c==="Quals"?"Qualifications":c==="Profile"?"LinkedIn and CV":c==="Job"?"Job search":c==="Life"?"Life admin":c}</span>${due?`<span class="${late?"plate":""}">${late?"Overdue · ":"By "}${pmonth(due)}</span>`:""}${p.own?`<button type="button" class="plink" data-px="${id}">Remove</button>`:""}</span></span></label></li>`}).join("")}</ul></section>`}).join("")||'<p class="small">Nothing to show for this filter.</p>';runT("plan")};
  $("#pfil").addEventListener("click",e=>{const b=e.target.closest("[data-pf]");if(!b)return;pf=b.dataset.pf;document.querySelectorAll("#pfil button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.pf===pf));draw()});
  $("#pll").addEventListener("change",e=>{const x=e.target;if(!x.dataset.pl)return;tv.plan=tv.plan||{};tv.planu=tv.planu||{};if(x.checked){tv.plan[x.dataset.pl]=Date.now();delete tv.planu[x.dataset.pl]}else{delete tv.plan[x.dataset.pl];tv.planu[x.dataset.pl]=Date.now()}tsave();draw()});
  $("#pll").addEventListener("click",e=>{const b=e.target.closest("[data-px]");if(!b)return;e.preventDefault();tv.planx=(tv.planx||[]).filter(x=>x.id!==b.dataset.px);tv.planxd=tv.planxd||{};tv.planxd[b.dataset.px]=Date.now();if(tv.plan)delete tv.plan[b.dataset.px];tsave();draw()});
  $("#px_add").addEventListener("click",()=>{const t=$("#px_t").value.trim();if(!t)return;tv.planx=tv.planx||[];tv.planx.push({id:"x"+uid(),t,due:$("#px_d").value||"",c:$("#px_c").value});tsave();$("#px_t").value="";draw()});
  draw()},
 run(){const all=planAll(),d=tv.plan||{},t=TODAY(),done=all.filter(x=>d[x[0]]).length,od=all.filter(x=>!d[x[0]]&&x[3]&&pDue(x[3])<t),soon=all.filter(x=>!d[x[0]]&&x[3]&&pDue(x[3])>=t).sort((a,b)=>a[3]<b[3]?-1:1).slice(0,4),days=Math.max(0,dayDiff(t,new Date(2028,1,1)));
  return TILES([[`${done}/${all.length}`,"tasks done",done===all.length?"var(--green)":""],[String(od.length),"overdue",od.length?"var(--red)":""],[String(days),"days to Feb 2028","var(--purple)"]])+'<div class="mt">'+RES([...od.slice(0,5).map(x=>["f",`<b>Overdue:</b> ${esc(x[1])}`]),...soon.map(x=>["p",`<b>By ${pmonth(x[3])}:</b> ${esc(x[1])}`]),["w","Army processes vary by unit and change over time: confirm dates and entitlements with your resettlement office and CTP consultant."]])+"</div>"}};
