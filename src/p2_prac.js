// ===================== PRINCE2 7 practice (Dec 2026): randomised practicals and Foundation mock exams =====================
// Practicals reuse the ADR practical runner (adpAdd/adpRun): a new scenario every go, marked against computed answers.
// Mock exams use session() in exam mode: 60 questions drawn by the syllabus weighting, 60 minutes, pass 36.
const P2U0=(typeof P2U!=="undefined"&&P2U.length)?P2U[0]:23,p2u=n=>P2U0+n; /* 1-based unit numbers for PRX */
const P2PROJ=[["Calder Haulage","a new transport management system"],["Moorside Foods","moving the distribution centre to a new site"],["Northgate Logistics","rolling out telematics across the fleet"],["Riverside Council","a new depot for the waste collection fleet"],["Kestrel Freight","an online booking portal for customers"],["Hartwell Engineering","a driver training academy"],["Seaview Hotels","a new central purchasing system"]];
const P2NM=["Priya","Tom","Aisha","Gareth","Leanne","Marcus","Sophie","Dev","Hannah","Craig","Nadia","Owen"];
const p2Pj=()=>{const p=prPk(P2PROJ),n=prShuf(P2NM);return {org:p[0],what:p[1],pm:n[0],ex:n[1],su:n[2],ss:n[3],tm:n[4]}};
const p2Opts=(pool,ans,n)=>[[ans,1],...adPick(pool.filter(x=>x!==ans),(n||4)-1).map(x=>[x,0])];

// ---------- 1. Spot the principle ----------
const P2PRN=["Ensure continued business justification","Learn from experience","Define roles, responsibilities and relationships","Manage by stages","Manage by exception","Focus on products","Tailor to suit the project"];
const P2PRX=[
 ["At the end of each stage the board reviews the updated business case before committing more money.",0],["The project is stopped when a competitor's product makes the expected benefits disappear.",0],["The outline business case is checked before initiation is authorized.",0],
 ["The project manager reads the lessons reports of two similar earlier projects before planning.",1],["Team members add a note to the lessons log after a supplier delivered late.",1],["The end project report includes recommendations for the next depot project.",1],
 ["The senior user and senior supplier agree in writing what each is accountable for.",2],["Users, the business and the supplier are all represented on the project board.",2],["Role descriptions are agreed and everyone knows who to go to with a decision.",2],
 ["The project is split into initiation and three delivery stages, each authorized by the board.",3],["Only the next three months are planned in detail; the rest is in the high-level project plan.",3],
 ["The board agrees the stage can run 10% over budget before it needs to be told.",4],["The team manager raises an issue because the work package is forecast to finish a week late.",4],["The board only meets at stage ends and when an exception report arrives.",4],
 ["Before any work starts, each product has a description with its quality specifications.",5],["Planning starts by listing the products to be delivered, not the tasks.",5],["The users agree measurable acceptance criteria for the new system up front.",5],
 ["A small project combines the project manager and team manager roles and uses verbal highlight reports.",6],["The method is adapted to the organization's own templates and agile delivery.",6]];
function p2PrnGen(){const P=p2Pj(),pick=adPick(P2PRX,6),qs=pick.map((x,i)=>adO("s"+i,x[0],p2Opts(P2PRN,P2PRN[x[1]],4),"This applies: "+P2PRN[x[1]]+"."));
 return {intro:`<p>You're helping ${esc(P.org)} run a PRINCE2 project: ${esc(P.what)}. For each thing you see happening, which <b>principle</b> is it mainly applying?</p>`,qs}}

// ---------- 2. People in practice ----------
const P2PPL=[
 ["A shift supervisor with no formal role persuades her team to try the new system and keeps morale up.","Leadership"],["The project manager sets tolerances, issues work packages and checks progress against the plan.","Management"],
 ["Warehouse staff join workshops to design the new picking screens themselves.","Co-creation"],["The supplier and the in-house team share information and decide together how to test the system.","Collaboration"],
 ["The commissioning company, its customers, the regulator and the software supplier, before and after the project.","Organizational ecosystem"],["The project board, project manager, team managers and teams set up for the project.","Project ecosystem"],
 ["The document describing how staff will move from the old way of working to the new one, and how adoption will be measured.","Change management approach"],["The document setting out who gets which updates, how often, and how feedback is gathered.","Communication management approach"],
 ["A local residents' group worried about lorry movements near the new depot.","Stakeholder"],["The team, as a whole, has all the skills needed to build and test the system.","Capability"],
 ["Each tester can apply the testing method to the required standard.","Competence"],["The team includes people of different backgrounds, ages and experience, which improves decisions.","Diversity"],
 ["The shared values and ways of working that make people comfortable raising problems early.","Culture"]];
const P2PPA=[...new Set(P2PPL.map(x=>x[1]))];
function p2PplGen(){const P=p2Pj(),pick=adPick(P2PPL,6),qs=pick.map((x,i)=>adO("s"+i,x[0],p2Opts(P2PPA,x[1],4),"PRINCE2 7 term: "+x[1]+"."));
 return {intro:`<p>${esc(P.org)} is running a project: ${esc(P.what)}. Name the <b>people</b> concept each situation describes.</p>`,qs}}

// ---------- 3. Business case numbers ----------
const P2BEN=[["The new booking portal goes live","Output"],["Customers book their own delivery slots","Outcome"],["Customer service calls fall by 30%","Benefit"],["Some agency staff hours are no longer needed, upsetting the agency","Dis-benefit"],["Telematics units fitted to every lorry","Output"],["Drivers get feedback on harsh braking","Outcome"],["Fuel use falls by 6%","Benefit"],["Drivers feel more monitored at work","Dis-benefit"],["The new depot building is handed over","Output"],["Lorries park and load on one site","Outcome"],["Empty running falls by 12%","Benefit"],["Neighbours face more early-morning traffic","Dis-benefit"]];
function p2BenGen(){const P=p2Pj(),C=prRi(12,40)*10000,B=prRi(6,18)*5000,O=prRi(1,5)*2500,N=B-O,pay=Math.round(C/N*10)/10,roi=Math.round((5*N-C)/C*100),qs=[];
 qs.push(adN("pay",`The project costs £${C.toLocaleString()}. Benefits are £${B.toLocaleString()} a year and running the new product costs £${O.toLocaleString()} a year. What is the simple payback period?`,"Years (1 decimal place)",pay,0.1,`Net benefit is £${N.toLocaleString()} a year; £${C.toLocaleString()} ÷ £${N.toLocaleString()} = ${pay} years. Running costs belong in the business case.`));
 qs.push(adN("roi","Over 5 years, what is the return on investment, (total net benefits − cost) ÷ cost, as a percentage?","ROI %",roi,1,`5 × £${N.toLocaleString()} = £${(5*N).toLocaleString()}; minus £${C.toLocaleString()}; ÷ £${C.toLocaleString()} = ${roi}%.`));
 adPick(P2BEN,4).forEach((x,i)=>qs.push(adO("b"+i,`"${x[0]}" is:`,[["An output",x[1]==="Output"],["An outcome",x[1]==="Outcome"],["A benefit",x[1]==="Benefit"],["A dis-benefit",x[1]==="Dis-benefit"]],"Output = product; outcome = change; benefit = measurable improvement; dis-benefit = negative outcome.")));
 const own=prPk([["Who owns the business case?","The project executive"],["Who is accountable for realizing the benefits?","The senior user"],["Who updates the business case at each stage end?","The project manager"]]);
 qs.push(adO("own",own[0],p2Opts(["The project executive","The senior user","The project manager","The senior supplier","Project support"],own[1],4),"Executive owns it; senior user is accountable for benefits; the project manager maintains it."));
 return {intro:`<p>${esc(P.ex)} is the project executive for ${esc(P.org)}'s project (${esc(P.what)}). Work through the business case figures and terms.</p>`,qs}}

// ---------- 4. Who does what ----------
const P2WHO=[
 ["Owns the business case and has the final say on the project board","Project executive"],["Specifies the benefits and is accountable for showing they are realized","Senior user"],["Commits supplier resources and is responsible for the products' technical integrity","Senior supplier"],
 ["Runs the project day to day within the tolerances set by the board","Project manager"],["Produces the products in a work package and sends checkpoint reports","Team manager"],["Keeps the project log, product register and other records up to date","Project support"],
 ["Sets project tolerances and provides the project mandate","Business layer"],["Decides on requests for change and off-specifications within delegated limits","Change authority"],["Checks, independently of the project manager, that the project is being run properly","Project assurance"],
 ["Creates the stage plans and sends highlight reports","Project manager"],["Appoints the project executive","Business layer"],["Represents those who will operate and maintain the new products","Senior user"],["Provides user quality expectations and acceptance criteria","Senior user"],["May make a team plan when accepting a work package","Team manager"]];
const P2ROLES=["Project executive","Senior user","Senior supplier","Project manager","Team manager","Project support","Business layer","Change authority","Project assurance"];
const P2CMB=[["Project executive and senior user",1,"Allowed, e.g. on an internal project."],["Project manager and team manager",1,"Allowed on smaller projects."],["Project manager and project support",1,"Allowed: support defaults to the project manager."],["Project manager and project executive",0,"Not allowed: the project manager can't be on the board."],["Project support and project assurance",0,"Not allowed: assurance must be independent."],["Project manager and senior user",0,"Not allowed: the project manager can't be on the board."]];
function p2WhoGen(){const P=p2Pj(),qs=adPick(P2WHO,6).map((x,i)=>adO("r"+i,x[0]+": which role?",p2Opts(P2ROLES,x[1],4),x[1]+"."));
 qs.push(adM("cmb",`${P.org} is short of people. Which of these role combinations are allowed?`,prShuf([...adPick(P2CMB.filter(x=>x[1]),2),...adPick(P2CMB.filter(x=>!x[1]),2)]).map(x=>[x[0],x[1],x[2]])));
 return {intro:`<p>${esc(P.org)} is setting up the project management team for its project: ${esc(P.what)}. Match the responsibilities to the right roles.</p>`,qs}}

// ---------- 5. Plan from products ----------
const P2PB=[
 {n:"a new depot",prod:["Site survey report","Planning permission","Building design","Built depot","Staff trained on the new site","Opening plan"],act:["Visit the site","Hold a design meeting","Train the staff"],ext:"Planning permission",first:"Site survey report"},
 {n:"a booking portal",prod:["User requirements","Portal design","Payment service contract","Built portal","Tested portal","User guide"],act:["Interview users","Write the code","Run the tests"],ext:"Payment service contract",first:"User requirements"},
 {n:"a telematics roll-out",prod:["Fleet list","Supplier contract","Installation schedule","Fitted units","Driver briefing pack","Reporting dashboard"],act:["Fit the units","Brief the drivers","Sign the contract"],ext:"Supplier contract",first:"Fleet list"}];
function p2PbpGen(){const P=p2Pj(),S=prPk(P2PB),qs=[];
 qs.push(adM("prod",`Planning ${S.n}: which of these are products (not activities)?`,prShuf([...adPick(S.prod.filter(x=>x!==S.ext),3).map(x=>[x,1,"A product: a thing that is created or delivered."]),...S.act.map(x=>[x,0,"An activity: work done to create a product."])])));
 qs.push(adO("ext",`Which product comes from outside the project's scope and should be shown differently on the product breakdown structure?`,p2Opts(S.prod,S.ext,4),"External products are supplied from outside the plan's scope."));
 qs.push(adO("first",`On the product flow diagram, which product is most likely to come first?`,p2Opts(S.prod.filter(x=>x!==S.ext),S.first,4),"The flow starts with the products everything else depends on."));
 const steps=["Write the project product description","Create the product breakdown structure","Write product descriptions","Create the product flow diagram"],k=prRi(0,3),pos=["first","second","third","fourth"][k];
 qs.push(adO("step",`Which is the ${pos} step of defining and analysing the products?`,steps.map(s=>[s,s===steps[k]]),"PPD → PBS → product descriptions → PFD."));
 const ps=[["Organize work packages","Group related products for a team or supplier"],["Prepare estimates","Effort, duration and resources for each activity"],["Prepare the schedule","Sequence, resources, control points and milestones"],["Document the plan","Assumptions, dependencies and tolerances"]],q=prPk(ps);
 qs.push(adO("pstep",`In which planning step do you: ${q[1].toLowerCase()}?`,ps.map(s=>[s[0],s[0]===q[0]]),"The plans technique steps."));
 return {intro:`<p>${esc(P.pm)}, project manager at ${esc(P.org)}, is planning ${esc(S.n)} using product-based planning.</p>`,qs}}

// ---------- 6. Quality checks ----------
const P2QX=[
 ["'The portal must be easy for customers to use without help.'","User quality expectation","Project product description"],["'95% of test bookings complete in under 90 seconds.'","Acceptance criterion","Project product description"],
 ["'The user guide has a contents page and screenshots for every task.'","Quality specification","Product description"],["Code is checked automatically every time a developer saves a change.","In-process quality method","Quality register"],
 ["The finished user guide is checked in a quality review meeting.","Appraisal quality method","Quality register"],["The company's audit team checks the project follows the organization's standards.","Quality assurance","Business layer"],
 ["The senior user's nominee checks that user needs are being met, independently of the project manager.","Project assurance","Project board"]];
const P2QT=["User quality expectation","Acceptance criterion","Quality specification","In-process quality method","Appraisal quality method","Quality assurance","Project assurance"];
function p2QuaGen(){const P=p2Pj(),pick=adPick(P2QX,5),qs=pick.map((x,i)=>adO("q"+i,x[0]+" What is this?",p2Opts(P2QT,x[1],4),x[1]+"."));
 const qr=prPk([["chair","Runs the review and decides the result"],["presenter","Introduces the product for the producers"],["reviewer","Checks the product against its specifications"],["administrator","Records the actions and results"]]);
 qs.push(adO("qr",`In a quality review, what does the ${qr[0]} do?`,[["Runs the review and decides the result",qr[0]==="chair"],["Introduces the product for the producers",qr[0]==="presenter"],["Checks the product against its specifications",qr[0]==="reviewer"],["Records the actions and results",qr[0]==="administrator"]],"Chair, presenter, reviewer, administrator."));
 const reg=prPk([["Where are planned and completed quality activities recorded?","Quality register"],["Where are the products and their status recorded?","Product register"]]);
 qs.push(adO("reg",reg[0],[["Quality register",reg[1]==="Quality register"],["Product register",reg[1]==="Product register"],["Issue register",0],["Daily log",0]],"Quality register = quality activities; product register = products and status."));
 return {intro:`<p>${esc(P.org)} is checking quality on its project: ${esc(P.what)}. Classify what's happening.</p>`,qs}}

// ---------- 7. Risk register ----------
const P2RK=[["the only crane on site is 20 years old","it breaks down during the lift","the steel frame is a week late"],["the supplier has just been taken over","the new owners change its priorities","the software is delivered two months late"],["fuel prices are rising","prices rise another 15%","the business case cost forecast is exceeded"],["two drivers are trained as assessors","they become available earlier than planned","the training finishes a month early"],["the council is reviewing local bus routes","a new route passes the depot","staff can commute more easily"]];
const P2RR=[["Pay a specialist firm to insure the loss","Transfer","threat"],["Split any savings and overruns 50:50 with the supplier","Share","threat"],["Redesign the route so it avoids the bridge entirely","Avoid","threat"],["Service the crane before the lift to lower the chance of failure","Reduce","threat"],["Note it and do nothing, because responding would cost more","Accept","threat"],["Write a plan now to hire a crane if ours fails","Prepare contingent plans","threat"],["Book the assessors' time now so the early slot is definitely used","Exploit","opportunity"],["Offer an incentive that makes the early finish more likely","Enhance","opportunity"]];
function p2RskGen(){const P=p2Pj(),r=prPk(P2RK),qs=[],part=prPk([["cause",r[0]],["event",r[1]],["effect",r[2]]]);
 qs.push(adO("cee",`Risk: "Because ${r[0]}, ${r[1]}, so ${r[2]}." Which part is the ${part[0]}?`,prShuf([[r[0],part[0]==="cause"],[r[1],part[0]==="event"],[r[2],part[0]==="effect"],["the project board",0]]),"Cause = a fact now; event = the uncertain occurrence; effect = the impact on objectives."));
 adPick(P2RR,3).forEach((x,i)=>qs.push(adO("rr"+i,`Response to a${x[2]==="threat"?" threat":"n opportunity"}: "${x[0]}". Which response type?`,p2Opts(["Avoid","Reduce","Transfer","Share","Accept","Prepare contingent plans","Exploit","Enhance"],x[1],4),x[1]+".")));
 const p=prRi(1,5),im=prRi(1,5),tol=prPk([8,10,12]),sc=p*im;
 qs.push(adN("sc",`The risk management approach scores risks as probability × impact on 1-5 scales. A risk has probability ${p} and impact ${im}. What is its score?`,"Score",sc,0,`${p} × ${im} = ${sc}.`));
 qs.push(adO("esc",`Risks scoring over ${tol} are outside the project manager's tolerance. What should happen to this one (score ${sc})?`,[["The project manager manages it within tolerance",sc<=tol],["Escalate it to the project board",sc>tol],["Delete it from the register",0],["Pass it to the team manager to decide",0]],sc>tol?"Above risk tolerance: escalate.":"Within tolerance: the project manager manages it."));
 return {intro:`<p>${esc(P.pm)} is updating ${esc(P.org)}'s risk register. The project: ${esc(P.what)}.</p>`,qs}}

// ---------- 8. Issue triage ----------
const P2IX=[["Users ask for an extra management report that wasn't in the agreed scope.","Request for change"],["The supplier admits the export function was missed and won't be in the release.","Off-specification"],["A key tester is off sick for three weeks.","Problem or concern"],["New regulations change how driver data must be stored.","External event"],["A cheaper licence deal becomes available that could save money.","Business opportunity"],["The finished user guide doesn't meet its quality specification.","Off-specification"],["The operations director asks for the depot to open a month earlier.","Request for change"]];
const P2IT=["Request for change","Off-specification","Problem or concern","External event","Business opportunity"];
function p2IssGen(){const P=p2Pj(),qs=adPick(P2IX,4).map((x,i)=>adO("t"+i,x[0]+" What type of issue is this?",p2Opts(P2IT,x[1],4),x[1]+"."));
 const pmL=prPk([1,2,3])*1000,caL=prPk([10,15,20])*1000,cost=prPk([pmL*0.5,(pmL+caL)/2,caL*1.5]),stageOk=Math.random()<.75;
 const BD="Project board, after an exception report from the project manager",who=!stageOk?BD:cost<=pmL?"Project manager":cost<=caL?"Change authority":"Project board";
 const wo=stageOk?["Project manager","Change authority","Project board","Team manager"]:["Project manager","Change authority",BD,"Team manager"];
 qs.push(adO("who",`The issue management approach says: the project manager can approve changes up to £${pmL.toLocaleString()}, the change authority up to £${caL.toLocaleString()}, the project board above that. A request for change will cost £${cost.toLocaleString()}${stageOk?" and can be absorbed within the stage tolerances":" and would take the stage beyond its cost tolerance"}. Who decides?`,wo.map(x=>[x,x===who]),stageOk?"Use the delegated limits in the issue management approach.":"Beyond stage tolerance, the project manager raises an exception and the board decides."));
 const ST=["Capture","Assess","Recommend","Decide","Implement"],st=prPk(ST),D={Capture:"Decide whether to handle it formally or informally, and classify it",Assess:"Analyse the impact on the performance targets, business case and risks",Recommend:"Identify and evaluate options and propose one",Decide:"The right authority approves, rejects or defers",Implement:"Carry out the decision and update the records"};
 qs.push(adO("step",`Which step of the issue technique is this: "${D[st].toLowerCase()}"?`,p2Opts(ST,st,4),"Capture, assess, recommend, decide, implement."));
 qs.push(adO("con","The board accepts the off-specification user guide as it is, without it being fixed. What is this called?",[["A concession",1],["A deferral",0],["A request for change",0],["An exception plan",0]],"Accepting an off-specification as it is, is a concession."));
 return {intro:`<p>Issues are coming in on ${esc(P.org)}'s project (${esc(P.what)}). Triage them.</p>`,qs}}

// ---------- 9. Tolerance and escalation ----------
function p2TolGen(){const P=p2Pj(),qs=[],bud=prRi(8,30)*5000,up=prPk([5,10,15]),dn=prPk([5,10]),hi=Math.round(bud*(1+up/100)),lo=Math.round(bud*(1-dn/100));
 qs.push(adN("hi",`The stage budget is £${bud.toLocaleString()} with a cost tolerance of +${up}% / −${dn}%. What is the highest forecast cost before an exception?`,"£",hi,0,`£${bud.toLocaleString()} + ${up}% = £${hi.toLocaleString()}.`));
 const fc=Math.round(bud*(1+prPk([-dn-3,-dn+2,0,up-2,up+3])/100));const out=fc>hi||fc<lo;
 qs.push(adO("fc",`The project manager now forecasts the stage will cost £${fc.toLocaleString()}. What should happen?`,[["Carry on: it's within tolerance; report it in the highlight report",!out],["Send an exception report to the project board",out],["Ask the business layer to change the project tolerance",0],["Ask a team manager to write an exception plan",0]],out?"Outside stage tolerance (an underspend can be an exception too): exception report to the board.":"Within tolerance: no escalation needed."));
 const lv=prPk([["work package","Team manager raises an issue to the project manager"],["stage","Project manager sends an exception report to the project board"],["project","Project board refers it to the business layer"]]);
 qs.push(adO("lv",`A ${lv[0]} tolerance is forecast to be exceeded. What happens?`,[["Team manager raises an issue to the project manager",lv[0]==="work package"],["Project manager sends an exception report to the project board",lv[0]==="stage"],["Project board refers it to the business layer",lv[0]==="project"],["Project support updates the daily log and closes it",0]],"Each level escalates to the one above."));
 const tl=prPk([["Benefits tolerance","Business case"],["Quality tolerance for the project product","Project product description"],["Time and cost tolerance for the stage","Stage plan"],["Time and cost tolerance for a work package","Work package"]]);
 qs.push(adO("where",`Where is this set: ${tl[0].toLowerCase()}?`,p2Opts(["Business case","Project product description","Stage plan","Work package","Risk register"],tl[1],4),tl[0]+": "+tl[1]+"."));
 qs.push(adO("ctl","Which of these is a time-driven control?",prShuf([[prPk(["Highlight report","Checkpoint report"]),1],["End stage report",0],["Exception report",0],["End project report",0]]),"Highlight and checkpoint reports are produced at regular intervals."));
 return {intro:`<p>${esc(P.pm)} is managing a stage of ${esc(P.org)}'s project (${esc(P.what)}) by exception.</p>`,qs}}

// ---------- 10. Which report or log? ----------
const P2RP=[["The team manager tells the project manager how the work package is going, every Friday.","Checkpoint report"],["The project manager tells the board how the stage is going, every fortnight.","Highlight report"],["The stage is forecast to run 3 weeks over its time tolerance.","Exception report"],["The stage is ending and the board needs to decide on the next one.","End stage report"],["The project is closing and the board needs a review against the PID.","End project report"],["The project manager notes an informal action agreed in a corridor conversation.","Daily log"],["A supplier delivered late; this should be avoided next time.","Lessons log"],["A request for change needs a full impact analysis and options for the board.","Issue report"],["The status and version of every product in the stage plan.","Product register"],["A new threat with its owner, probability and impact.","Risk register"]];
const P2RPA=[...new Set(P2RP.map(x=>x[1]))];
function p2RepGen(){const P=p2Pj(),qs=adPick(P2RP,6).map((x,i)=>adO("p"+i,x[0]+" Which management product?",p2Opts(P2RPA,x[1],4),x[1]+"."));
 return {intro:`<p>On ${esc(P.org)}'s project (${esc(P.what)}), which <b>report, log or register</b> should be used?</p>`,qs}}

// ---------- 11. Which process? ----------
const P2PC=[["The project mandate arrives and the project executive is appointed.","Starting up a project"],["The board authorizes initiation on the project brief.","Directing a project"],["The project manager prepares the management approaches and assembles the PID.","Initiating a project"],["The project manager authorizes a work package and sends a highlight report.","Controlling a stage"],["The team manager accepts a work package and makes a team plan.","Managing product delivery"],["The project manager plans the next stage and writes the end stage report.","Managing a stage boundary"],["The products are handed over and the end project report is written.","Closing a project"],["The board gives advice on an escalated issue between stage ends.","Directing a project"],["The project manager produces an exception plan the board asked for.","Managing a stage boundary"],["The project manager takes corrective action that keeps the stage within tolerance.","Controlling a stage"]];
const P2PCA=["Starting up a project","Directing a project","Initiating a project","Controlling a stage","Managing product delivery","Managing a stage boundary","Closing a project"];
function p2PrcGen(){const P=p2Pj(),qs=adPick(P2PC,6).map((x,i)=>adO("c"+i,x[0]+" Which process?",p2Opts(P2PCA,x[1],4),x[1]+"."));
 const tr=prPk([["Starting up a project","Project mandate"],["Initiating a project","Authority to initiate"],["Managing product delivery","Authority to deliver a work package"],["Directing a project","Request to initiate a project"]]);
 qs.push(adO("tr",`What triggers ${tr[0].toLowerCase()}?`,p2Opts(["Project mandate","Authority to initiate","Authority to deliver a work package","Request to initiate a project","End project report"],tr[1],4),tr[1]+"."));
 return {intro:`<p>Follow ${esc(P.org)}'s project (${esc(P.what)}) through its life. Which <b>process</b> is happening?</p>`,qs}}

[["p2x_prn","p2pr1",1,"Spot the principle","star","Six things happening on a real project: which principle is each applying?",p2PrnGen],
 ["p2x_ppl","p2chg",2,"People in practice","users","Leadership, co-creation, ecosystems, approaches and teams in real situations.",p2PplGen],
 ["p2x_bc","p2ben",3,"Business case numbers","chart","Payback, ROI, outputs, outcomes and benefits, with new figures every go.",p2BenGen],
 ["p2x_who","p2rol",3,"Who does what","users","Match duties to roles, and decide which role combinations are allowed.",p2WhoGen],
 ["p2x_pbp","p2pbp",3,"Plan from products","doc","Products v activities, external products, flow and the planning steps.",p2PbpGen],
 ["p2x_qua","p2qc",4,"Quality checks","check","Classify expectations, criteria, specifications, methods and assurance.",p2QuaGen],
 ["p2x_rsk","p2rtc",4,"Risk register","alert","Cause, event, effect; response types; scoring and escalation.",p2RskGen],
 ["p2x_iss","p2ict",4,"Issue triage","inbox","Classify issues, apply delegated authority and the issue technique.",p2IssGen],
 ["p2x_tol","p2prg",4,"Tolerance and escalation","target","Work out tolerances, spot exceptions and escalate to the right level.",p2TolGen],
 ["p2x_rep","p2rep",4,"Which report or log?","doc","Pick the right report, log or register for each situation.",p2RepGen],
 ["p2x_prc","p2cs",5,"Which process?","arrow","Follow a project through the seven processes and their triggers.",p2PrcGen]
].forEach(([k,tk,u,t,i,d,gen])=>adpAdd({k,tk,t,u:p2u(u),i,d,gen}));

// ---------- Foundation mock exam ----------
const P2AREA=[["Key concepts",["p2int"],2],["Principles",["p2pr1","p2pr2"],5],["People",["p2peo","p2chg"],8],["Practices",["p2bc","p2ben","p2org","p2rol","p2pln","p2pbp","p2qua","p2qc","p2rsk","p2rtc","p2iss","p2ict","p2prg","p2rep"],36],["Processes",["p2su","p2dp","p2ip","p2cs","p2mpd","p2sb","p2cp"],9]];
function p2MockDeck(){const used=new Set();let deck=[];
 for(const [,ks,n] of P2AREA){const pool=shuffle(Q.filter(q=>ks.includes(q.t)));const per={};const pick=[];
  for(const q of pool){if(pick.length>=n)break;if((per[q.t]||0)>=Math.ceil(n/ks.length)+1)continue;per[q.t]=(per[q.t]||0)+1;pick.push(q)}
  for(const q of pool){if(pick.length>=n)break;if(!pick.includes(q))pick.push(q)}
  deck=deck.concat(pick)}
 return shuffle(deck)}
function p2MockAfter(R){const by=P2AREA.map(([a,ks,n])=>{const got=R.ans.filter(x=>ks.includes(x.q.t)&&x.ok).length;return [a,got,n]});
 return `<div class="card" style="text-align:left;margin-top:18px"><h2 class="h3">By syllabus area</h2><table class="ltab mt8"><thead><tr><th>Area</th><th>Score</th></tr></thead><tbody>${by.map(([a,g,n])=>`<tr><td>${a}</td><td>${g} / ${n}</td></tr>`).join("")}</tbody></table></div>`}
function p2Mock(){session(p2MockDeck(),{mode:"exam",label:"PRINCE2 Foundation mock",mins:60,pass:36,passTxt:"Pass mark is 36 out of 60 (60%).",back:"practise/p2f",again:["Sit another",p2Mock],after:p2MockAfter})}
function p2fHome(){const el=$("#v-practise"),ex=(st.ex||[]).filter(x=>x.m==="PRINCE2 Foundation mock"),best=ex.length?Math.max(...ex.map(x=>x.s)):null,prs=PRX.filter(p=>p.k.startsWith("p2x_"));
 el.innerHTML=`${BACK("learn/p2","PRINCE2 Foundation")}<div class="stack mt8">${PHEAD("PRINCE2 Foundation practice","Mock exams in the real format, and practicals that put the method to work with a new scenario every go.")}
 <div class="card"><h2 class="h3">Foundation mock exam</h2><p class="small mt8">60 questions drawn by the syllabus weighting (practices 36, processes 9, people 8, principles 5, key concepts 2) from ${Q.filter(q=>P2S.has(q.t)).length} questions. 60 minutes, closed book, pass mark 36. A different paper every time.</p><p class="small mt8">${ex.length?`Sat ${ex.length} time${ex.length===1?"":"s"} · best ${best} / 60 ${best>=36?"(pass)":""}`:"Not sat yet"}</p><button class="btn wide mt" type="button" id="p2mk">${ic("play")}Start a mock exam</button></div>
 ${HUB(prs.map(p=>({h:"practise/pr/"+p.k,c:UC[p.u-1],i:p.i,t:p.t,d:p.d,m:(st.pr||{})[p.k]!=null?`Best ${(st.pr||{})[p.k]}%`:"Not tried"})))}
 <div class="card"><h2 class="h3">About the exam</h2><ul class="small mt8" style="padding-left:18px;line-height:1.6"><li>60 multiple-choice questions, 60 minutes (75 if not in your first language), closed book.</li><li>Pass mark 36 (60%). No negative marking: answer every question.</li><li>Question types: standard, missing word, list (pick the two correct statements) and negative.</li></ul><p class="small mt8">These mocks are written for this app; they aren't PeopleCert papers.</p><a class="btn ghost mt" href="${SRC.p2_pc[1]}" target="_blank" rel="noopener">PeopleCert exam page</a></div></div>`;
 $("#p2mk").addEventListener("click",p2Mock)}
{const _rP=renderPractise;renderPractise=function(sub){if(sub==="p2f")return p2fHome();_rP(sub);
 const hm=$("#v-practise .hubmodes");if(hm&&!hm.querySelector("[data-p2m]"))hm.insertAdjacentHTML("beforeend",`<a class="mode m${P2U0+1}" data-p2m href="#practise/p2f" style="text-decoration:none;color:inherit"><span class="mi">${ic("target")}</span><span><b>PRINCE2 Foundation practice</b><span class="small">Timed 60-question mock exams in the real format, and practicals with a new scenario every go.</span></span></a>`)}}
{const _rL=renderLearn;renderLearn=function(k){_rL(k);
 if(k==="p2"&&!$("#v-learn [data-p2x]")){const hubs=[...document.querySelectorAll("#v-learn .hub")],h=hubs[hubs.length-1];if(h)h.insertAdjacentHTML("afterend",`<div data-p2x><h2 class="h3 mt">Exam practice</h2>${HUB([
  {h:"practise/p2f",c:UC[P2U0],i:"target",t:"Foundation mock exams",d:"60 questions, 60 minutes, pass 36: a new paper every time",m:(()=>{const ex=(st.ex||[]).filter(x=>x.m==="PRINCE2 Foundation mock");return ex.length?`Best ${Math.max(...ex.map(x=>x.s))} / 60`:"Not sat"})()},
  {h:"practise/p2f",c:UC[P2U0+2],i:"star",t:"Practicals",d:`${PRX.filter(p=>p.k.startsWith("p2x_")).length} scenario drills: principles, tailoring, people, roles, planning, quality, risk, issues, progress, processes, products`,m:`${PRX.filter(p=>p.k.startsWith("p2x_")&&(st.pr||{})[p.k]!=null).length} of ${PRX.filter(p=>p.k.startsWith("p2x_")).length} tried`}])}</div>`)}}}
