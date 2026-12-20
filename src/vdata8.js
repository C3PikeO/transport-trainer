// ---------- Full audit (Dec 2026): extra scenes added before each video's recap ----------
const VADD=(k,scenes)=>{const v=VID[k];if(!v)return;const i=v.s.findIndex(x=>x.t==="end");v.s.splice(i<0?v.s.length:i,0,...scenes)};
VADD("olic",[
 {t:"list",h:"Getting a standard licence",items:[["Stable and effective establishment",1,"office"],["Good repute",2,"star"],["Appropriate financial standing",3,"pound"],["Professional competence: a TM",4,"user"]],
  notes:[["Advertise the operating centre: 21 days before to 21 days after applying",5,"info"]],
  b:["A standard licence has four requirements.","A stable and effective establishment in Great Britain.","Good repute.","Appropriate financial standing.","And professional competence, which means a transport manager with the TM CPC.","The operating centre must also be advertised in a local paper, between 21 days before and 21 days after the application."]},
 {t:"list",h:"Public inquiries",items:[["Notice: at least 21 days (TM 28)",1,"cal"],["Outcomes: warning to revocation",2,"alert"],["Grace: up to 6 months to replace a TM",3,"clock"],["Appeals: the Upper Tribunal",4,"doc"]],
  b:["If things go wrong, the traffic commissioner can call a public inquiry.","A goods operator gets at least 21 days' notice, and a transport manager 28.","Outcomes range from a warning to curtailment, suspension, revocation and disqualification.","A standard licence can get up to 6 months' grace to replace a transport manager who leaves.","And appeals go to the Upper Tribunal."]}]);
VADD("road",[
 {t:"hbars",h:"How often to inspect",max:13,rows:[["Lightly loaded",[[13,"var(--green)","10 to 13 weeks"]],"",1],["General haulage",[[10,"var(--blue)","6 to 10 weeks"]],"",2],["Arduous",[[6,"var(--amber)","4 to 6 weeks"]],"",3],["12 years or older",[[6,"var(--red)","6 weeks"]],"",4]],
  notes:[["New to your fleet? A first use inspection before it goes on the road",5,"info"]],
  b:["DVSA's guide suggests inspection intervals by the type of work.","Lightly loaded vehicles, 10 to 13 weeks.","General haulage, 6 to 10 weeks.","Arduous work, 4 to 6 weeks.","And vehicles or trailers 12 years or older, every 6 weeks.","And any vehicle new to your fleet needs a first use inspection before it goes on the road."]}]);
VADD("wts",[
 {t:"list",h:"Longer trailers and overhanging loads",items:[["Longer semi-trailers: artic up to 18.55 m, still 44 t",1,"truck"],["Rear overhang over 1 m: make it visible",2,"alert"],["Over 2 m: end marker",3,"alert"],["Over 3.05 m: police notice, attendant, marker boards",4,"users"]],
  b:["Two more length rules.","Since 2023, longer semi-trailers allow an artic up to 18.55 metres, but still at 44 tonnes.","A load overhanging the rear by more than a metre must be made clearly visible.","Over 2 metres, it needs an end marker.","And over 3.05 metres, the police need 2 clear working days' notice, with an attendant and marker boards."]}]);
VADD("reg",[
 {t:"list",h:"Smaller lorries, and accidents",items:[["Up to 7.5 t: 50, 60, 70 mph (60 if towing)",1,"truck"],["Report hitting dogs, horses, cattle, sheep, pigs, goats",2,"alert"],["Investigate, act and track to stop repeats",3,"chart"]],
  b:["A few more rules.","Lorries up to 7.5 tonnes can do 50 on single carriageways, 60 on dual carriageways and 70 on motorways, or 60 if articulated or towing.","Hitting a dog, horse, cattle, sheep, pig or goat must be reported like any other accident.","And after any accident, investigate the cause, act on it, and track incidents so it doesn't happen again."]}]);
VADD("spec",[
 {t:"list",h:"Speeds, livestock and ATP",items:[["STGO Cat 1: 60 mph motorway · Cat 2 and 3: 40",1,"truck"],["Livestock over 8 hours: approved vehicle, journey log for exports",2,"map"],["ATP: first certificate 6 years, then every 3",3,"doc"]],
  b:["Some more detail on special loads.","Category 1 abnormal loads can do 60 on motorways; categories 2 and 3 only 40.","Livestock journeys over 8 hours need an approved vehicle, and a journey log when exporting.","And an ATP certificate lasts 6 years at first, then the equipment is retested every 3."]}]);
VADD("ins",[
 {t:"list",h:"How insurance works",items:[["Utmost good faith: disclose every material fact",1,"doc"],["Indemnity: back where you were, no better off",2,"shield"],["Excess: the part of each claim you pay",3,"pound"],["Follow the conditions, or claims can fail",4,"alert"]],
  b:["A few principles of insurance.","Utmost good faith: tell the insurer every material fact, even if they don't ask.","Indemnity: insurance puts you back where you were, no better off.","The excess is the part of each claim you pay yourself.","And policy conditions, like secure parking, must be followed, or a claim can fail."]}]);
VADD("intl",[
 {t:"stats",h:"Drivers abroad",tiles:[["90 days","in any 180 in the Schengen area",1,"blue","cal"],["3 months","left on the passport after you leave",1,"amber","idc"]],
  b:["Drivers have their own limits abroad.","UK drivers can spend 90 days in any 180 in the Schengen area without a visa, with no exemption for lorry drivers.","Their passport must have been issued less than 10 years ago, and still be valid for at least 3 months after they leave."]}]);
VADD("border",[
 {t:"vs",h:"T1 and T2",a:["T1","Duty not paid","Non-Union goods, duty suspended",1],c:["T2","Union goods","Keep EU status through a non-EU country",2],
  notes:[["Poor security alone: up to £6,000 per person",3,"alert"]],
  b:["Transit uses T documents.","T1 moves goods whose duty hasn't been paid, with the duty suspended until the destination.","T2 moves goods already in free circulation in the EU through a non-EU country, keeping their status.","And remember, poor vehicle security alone can cost each responsible person up to £6,000."]}]);
VADD("carr",[
 {t:"list",h:"Who's who in freight",items:[["Forwarders arrange; brokers match loads",1,"users"],["Customs agents and groupage operators",2,"doc"],["Lien: hold goods until paid",3,"shield"]],
  b:["Other businesses help move freight.","Freight forwarders arrange transport, and brokers match loads with hauliers.","Customs agents handle declarations, and groupage operators combine part-loads.","And a lien lets a haulier keep goods until it's paid."]}]);
VADD("env",[
 {t:"list",h:"Cleaner, quieter lorries",items:[["SCR and AdBlue cut nitrogen oxides",1,"fuel"],["A particulate filter traps soot",2,"shield"],["HVO, gas, electric and hydrogen",3,"bolt"],["Quiet kit for night deliveries",4,"moon"]],
  b:["Technology helps too.","Euro six engines use SCR and AdBlue to cut nitrogen oxides.","And a diesel particulate filter traps soot.","Alternative fuels include HVO, gas, battery electric and hydrogen.","And quiet equipment and training make night deliveries possible near homes."]}]);
VADD("fin",[
 {t:"stats",h:"Gross and net margin",tiles:[["30%","gross margin: £150k gross profit ÷ £500k sales",1,"green","chart"],["10%","net margin: £50k net profit ÷ £500k sales",2,"blue","pound"]],
  notes:[["Also: ROCE, acid test, gearing, debtor days",3,"info"]],
  b:["Ratios turn accounts into a story.","Gross profit of £150,000 on sales of £500,000 is a 30 percent gross margin.","After overheads, net profit of £50,000 is a 10 percent net margin.","Other key ratios are return on capital employed, the acid test, gearing and debtor days."]}]);
VADD("cost",[
 {t:"calc",h:"Break-even",rows:[[["£400",1,"a sm","price"],["−",1,"op"],["£250",1,"b sm","variable cost"]],[["=",1,"op"],["£150",1,"res","contribution"]],[["£120,000",2,"a sm","fixed costs"],["÷",2,"op"],["£150",2,"b sm","contribution"]],[["=",2,"op"],["800 jobs",2,"res","break-even"]]],
  b:["How many jobs before you make a profit?","Each job pays £400 and costs £250 to run, so it contributes £150.","With fixed costs of £120,000 a year, that's 800 jobs to break even."]},
 {t:"list",h:"Choosing a vehicle",items:[["Start with the load and the delivery",1,"box"],["Body, axles, payload and cab",2,"truck"],["Safety and clean air zones",3,"shield"],["Buy, HP, lease or contract hire",4,"pound"]],
  b:["Choosing the right vehicle starts with the job.","What's carried, how it's loaded, and where it goes.","Then the body, the axles for payload, and the cab.","Then safety, like direct vision, and clean air zone standards.","And how to fund it: buy, hire purchase, lease or contract hire."]}]);
VADD("lic",[
 {t:"chain",h:"Becoming a professional driver",items:[["Part 1: theory","multiple choice and hazard perception",1],["Part 2: case studies","real situations",2],["Part 3: driving ability","off-road and on-road",3],["Part 4: practical demonstration","load security and vehicle checks",4]],
  notes:[["Exemptions include non-commercial use and carrying your own work tools",5,"info"]],
  b:["New drivers take four parts to get Driver CPC.","Part 1 is the theory test, with multiple choice and hazard perception.","Part 2 is case studies.","Part 3 tests driving ability, off-road and on the road.","And Part 4 is a practical demonstration, such as securing a load.","Some drivers are exempt, such as for non-commercial use, or carrying tools for their own work."]}]);
VADD("ved",[
 {t:"list",h:"Categories and DVLA",items:[["N1 up to 3.5 t · N2 up to 12 t · N3 over 12 t",1,"truck"],["Trailers: O1 to O4",2,"truck"],["DVLA: V5C, tax, licences, tacho cards",3,"doc"]],
  b:["Vehicles are grouped into categories.","Goods vehicles are N1 up to 3.5 tonnes, N2 up to 12 tonnes, and N3 above that.","Trailers run from O1 to O4.","And DVLA handles registration, vehicle tax, driving licences and tachograph cards."]}]);
VADD("staff",[
 {t:"list",h:"Unions and institutions",items:[["Trade unions: collective bargaining",1,"users"],["Acas: advice and early conciliation",2,"phone"],["Employment tribunals",3,"doc"],["RHA and Logistics UK: trade associations",4,"office"]],
  b:["Several bodies shape employment in transport.","Trade unions negotiate pay and conditions for workers.","Acas gives advice, and early conciliation is normally needed before a tribunal claim.","Employment tribunals decide claims like unfair dismissal.","And trade associations such as the RHA and Logistics UK represent businesses."]}]);
VADD("enf",[
 {t:"chain",h:"How DVSA enforces",items:[["Warning or rectification notice","21 days to fix non-safety issues",1],["Fixed penalty or deposit","deposit if no UK address",2],["Prohibition or immobilisation","until it's put right",3],["Prosecution or TC referral","for serious cases",4]],
  b:["DVSA has a ladder of actions.","A verbal warning, or a rectification notice giving 21 days to fix a non-safety problem.","A fixed penalty, or a deposit for drivers without a UK address.","A prohibition, and the vehicle can be immobilised until it's put right.","And for serious cases, prosecution, or a report to the traffic commissioner."]}]);

// Dec 2026: two drivers on board (Driving limits video)
VADD("hours",[
 {t:"vs",h:"Two drivers on board",a:["Each driver","own limits","9 hours a day, 10 twice a week, 56 a week, 90 a fortnight",1],c:["The vehicle","both added","Two 10-hour drivers: up to 20 hours before daily rest",2],notes:[["Two 9-hour days: 18 hours · a 10 and a 9: 19 hours",3,"info"]],
  b:["With two drivers on board, each driver keeps their own limits.","Nine hours a day, or ten twice a week, plus the weekly and fortnightly limits.","But while one drives, the other can take a break, so the lorry can be driven for both totals added together: up to 20 hours if both have a 10-hour day.","Two 9-hour days give 18 hours, and a 10 and a 9 give 19."]}
]);
