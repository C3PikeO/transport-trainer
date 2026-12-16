// ---------- Transport Boss v2: data and helpers ----------
// Real rules (UK, Dec 2026). Money figures for pay, wages, leases and repairs are game figures; licence fees and financial standing are real.
Object.assign(P,{box:"M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8",pen:"M4 20h4L19 9l-4-4L4 16zM14 6l4 4",shield:"M12 3l8 3v6c0 4.6-3.4 8.3-8 9-4.6-.7-8-4.4-8-9V6z",inbox:"M4 5h16v14H4zM4 13h5l1.5 2.5h3L15 13h5",plus:"M12 5v14M5 12h14",
 phone2:"M7 3h10a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 17 21H7a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 7 3zM10.5 18h3",
 pause2:"M8 5v14M16 5v14",ff:"M4 6l7 6-7 6zM13 6l7 6-7 6",pound:"M15 6.5a3.5 3.5 0 0 0-6.5 1.8V12m-2 0h7m-7.5 6.5h10M8.5 12c0 3-1 5-2.5 6.5",bank:"M3 10h18M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18M12 3l9 5H3z",
 office:"M4 21V5l8-2v18M12 8h8v13M7 8h2M7 12h2M7 16h2M15 12h2M15 16h2",wrench2:"M14.5 5.5a4 4 0 0 0 4.9 4.9L21 12l-9 9-3-3 9-9-1.6-1.6a4 4 0 0 1-.9-4.9z",
 cone:"M12 3l5 16H7zM9.5 11h5M8.5 15h7M5 19h14",sun:"M12 4v2M12 18v2M4 12h2M18 12h2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"});
const gri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const gpick=a=>a[Math.floor(Math.random()*a.length)];
const gmoney=n=>(n<0?"−":"")+"£"+Math.abs(Math.round(n)).toLocaleString("en-GB");
const gkg=n=>Math.round(n).toLocaleString("en-GB")+" kg";
// Calendar: day 0 = Mon 4 Jan 2027
const BD0=new Date(2027,0,4);
const bDate=day=>{const d=new Date(BD0);d.setDate(d.getDate()+day);return d};
const bfd=day=>bDate(day).toLocaleDateString("en-GB",{day:"2-digit",month:"2-digit",year:"numeric"});
const bfds=day=>bDate(day).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});
const bfdl=day=>bDate(day).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
const bWk=day=>Math.floor(day/7)+1,bDow=day=>((day%7)+7)%7;
const ghm=h=>{const m=Math.round(h*60);return String(Math.floor(m/60)%24).padStart(2,"0")+":"+String(((m%60)+60)%60).padStart(2,"0")};
const gdur=h=>{const m=Math.max(0,Math.round(h*60));return Math.floor(m/60)+" h "+String(m%60).padStart(2,"0")};
// Places: approximate grid (km east, km north)
const BPL={CHP:["Chippenham",391,173],CAL:["Calne",400,171],SWI:["Swindon",415,185],BRI:["Bristol",359,173],AVO:["Avonmouth",351,179],BAT:["Bath",375,165],GLO:["Gloucester",383,218],CAR:["Cardiff",318,176],NPT:["Newport",331,188],SOU:["Southampton",442,112],POR:["Portsmouth",464,100],RDG:["Reading",471,173],OXF:["Oxford",451,206],BHM:["Birmingham",407,287],COV:["Coventry",433,279],DIR:["Daventry DIRFT",457,268],MK:["Milton Keynes",485,238],LON:["Park Royal, London",520,182],EXE:["Exeter",292,92],PLY:["Plymouth",248,55],LEI:["Leicester",459,304],NOT:["Nottingham",457,340],SHE:["Sheffield",435,387],MAN:["Manchester",384,398],LDS:["Leeds",430,433],FXT:["Felixstowe",630,234],DOV:["Dover",632,141],FOL:["Folkestone",622,136],NOR:["Norwich",623,308],GLA:["Glasgow",259,665]};
// ---------- road network: motorway / A-road graph with real-world link distances (km) ----------
// Junction nodes in the same OS-grid km as BPL. Link: [a, b, km, type, congested]. Types: M motorway, D dual carriageway, A single carriageway, U urban.
const BJN={J17:[393,178],J16:[410,183],J15:[422,182],J13:[450,172],J11:[471,168],M25W:[504,178],ALM:[361,183],J18:[377,178],M5G:[385,220],M5B:[397,270],M42S:[412,272],M6C:[420,290],M6J2:[440,282],CAT:[456,278],M1J18:[458,266],M1J21:[455,300],M1J26:[452,342],M1J33:[440,387],M1J42:[432,425],M6S:[397,300],M6K:[385,342],M6J19:[373,378],LAN:[348,460],CARL:[340,557],M1J14:[488,240],M25N:[509,200],M25NW:[503,186],M25NE:[545,199],M25E:[557,178],M25S:[552,158],M20:[575,155],M3J9:[448,131],M25SW:[500,168],TAU:[322,125],KET:[487,279],CAMB:[546,262],BURY:[585,264],IPS:[616,245],THE:[587,283]};
const BRL=[["CAR","NPT",18,"M",1],["NPT","ALM",31,"M",0],["ALM","J18",16,"M",1],["J18","J17",17,"M",0],["J17","J16",18,"M",0],["J16","J15",7,"M",0],["J15","J13",40,"M",0],["J13","J11",22,"M",0],["J11","M25W",36,"M",1],["M25W","LON",17,"U",1],
 ["CHP","J17",6,"A",0],["CAL","CHP",10,"A",0],["BAT","J18",15,"A",0],["SWI","J16",5,"U",0],["RDG","J11",6,"U",1],["BRI","ALM",11,"U",1],["AVO","ALM",10,"M",0],
 ["ALM","M5G",50,"M",0],["GLO","M5G",6,"U",0],["M5G","M5B",53,"M",0],["M5B","BHM",20,"U",1],["M5B","M42S",14,"M",0],["M5B","M6S",28,"M",1],["M42S","M6C",21,"M",1],["M6C","BHM",14,"U",1],["M6C","M6J2",22,"M",1],["COV","M6J2",9,"U",0],["M6J2","CAT",18,"M",0],
 ["CAT","M1J18",8,"M",0],["DIR","M1J18",3,"A",0],["M1J18","M1J21",38,"M",0],["LEI","M1J21",7,"U",1],["M1J21","M1J26",44,"M",0],["NOT","M1J26",11,"U",0],["M1J26","M1J33",46,"M",0],["SHE","M1J33",8,"U",1],["M1J33","M1J42",40,"M",1],["LDS","M1J42",9,"M",1],["M1J42","MAN",70,"M",1],["SHE","MAN",62,"A",0],
 ["M6C","M6S",22,"M",1],["M6S","M6K",48,"M",0],["M6K","M6J19",41,"M",0],["M6J19","MAN",24,"M",1],["M6J19","LAN",85,"M",0],["LAN","CARL",106,"M",0],["CARL","GLA",155,"M",1],
 ["M1J18","M1J14",42,"M",0],["MK","M1J14",6,"U",0],["M1J14","M25N",48,"M",0],["M25N","LON",22,"U",1],["M25N","M25NW",16,"M",1],["M25NW","M25W",9,"M",1],["M25W","M25SW",13,"M",1],["M25N","M25NE",33,"M",1],["M25NE","M25E",22,"M",1],["M25E","M25S",18,"M",1],["M25S","M25SW",55,"M",1],["M25S","M20",25,"M",0],["M20","FOL",50,"M",0],["FOL","DOV",13,"A",0],
 ["OXF","M42S",85,"M",0],["OXF","M25NW",60,"M",1],["J13","OXF",38,"D",0],["J13","M3J9",42,"D",0],["M3J9","SOU",20,"M",1],["M3J9","M25SW",70,"M",0],["SOU","POR",32,"M",1],
 ["ALM","TAU",75,"M",0],["TAU","EXE",50,"M",0],["EXE","PLY",72,"D",0],["GLO","J15",52,"D",0],["SWI","OXF",47,"A",0],
 ["CAT","KET",32,"D",0],["KET","CAMB",70,"D",0],["CAMB","BURY",45,"D",0],["BURY","IPS",42,"D",0],["IPS","FXT",18,"D",0],["M25NE","CAMB",70,"M",0],["CAMB","THE",48,"D",0],["THE","NOR",47,"D",0],["IPS","NOR",70,"A",0],["M25NE","IPS",100,"D",1],["MK","CAMB",70,"D",0]];
const BSPD={M:80,D:70,A:54,U:28},bNode=k=>BPL[k]?[BPL[k][1],BPL[k][2]]:BJN[k];
const BADJ={};BRL.forEach(([a,b,km,t,c])=>{const h=km/BSPD[t];(BADJ[a]=BADJ[a]||[]).push({n:b,km,h,c});(BADJ[b]=BADJ[b]||[]).push({n:a,km,h,c})});
const BRTC={};
function bRte(a,b){if(a===b)return{km:0,h:0,cf:0,p:[a],legs:[]};const k=a+">"+b;if(BRTC[k])return BRTC[k];
 const D={[a]:0},P={},Q=new Set(Object.keys(BADJ));while(Q.size){let u=null;Q.forEach(x=>{if(D[x]!=null&&(u==null||D[x]<D[u]))u=x});if(u==null||u===b)break;Q.delete(u);(BADJ[u]||[]).forEach(e=>{const nd=D[u]+e.h;if(D[e.n]==null||nd<D[e.n]){D[e.n]=nd;P[e.n]={u,e}}})}
 if(D[b]==null){const A=bNode(a),B=bNode(b),km=Math.round(Math.hypot(A[0]-B[0],A[1]-B[1])*1.3);return BRTC[k]={km,h:km/60,cf:0,p:[a,b],legs:[{km,h:km/60,c:0}]}}
 const legs=[];let x=b;while(x!==a){legs.unshift({...P[x].e,from:P[x].u});x=P[x].u}
 const km=legs.reduce((s,l)=>s+l.km,0),h=legs.reduce((s,l)=>s+l.h,0),ch=legs.filter(l=>l.c).reduce((s,l)=>s+l.h,0);
 return BRTC[k]={km,h,cf:h?ch/h:0,p:[a].concat(legs.map(l=>l.n)),legs}}
const bKm=(a,b)=>bRte(a,b).km;
const bRtH=(a,b)=>bRte(a,b).h;
const bHrs=km=>km/62;
// rush hour on congested links: weekday 07:00-09:30 and 16:00-18:30
const bPeak=t=>(t>=7&&t<9.5)||(t>=16&&t<18.5);
const bTraf=(cf,t)=>1+cf*(bPeak(t)?.65:.08);
// Operating centres (yards)
const BOC=[{k:"CAL",n:"Calne Industrial Estate",cap:4,rent:320},{k:"CHP",n:"Bumpers Farm, Chippenham",cap:6,rent:480},{k:"SWI",n:"Kembrey Park, Swindon",cap:10,rent:760}];
// Vehicle catalogue. pay = payload kg. Lease = newer vehicle, weekly. Buy = used, cash.
const BV={r18:{n:"18 t rigid",cat:"C",pay:10000,lpk:.24,fuel:.24*1.55,ved:9,ins:55,lease:[380,2],buy:[26000,9],pos:["1 NS","1 OS","2 NS","2 OS"]},
 r26:{n:"26 t rigid",cat:"C",pay:16500,lpk:.29,fuel:.29*1.55,ved:19,ins:62,lease:[455,2],buy:[21000,13],pos:["1 NS","1 OS","2 NS","2 OS","3 NS","3 OS"]},
 artic:{n:"44 t artic",cat:"CE",pay:29000,lpk:.34,fuel:.34*1.55,sleep:1,ved:46,ins:78,lease:[565,2],buy:[39000,8],pos:["1 NS","1 OS","2 NS","2 OS","T1 NS","T1 OS"]}};
const BREGS=["KX","YD","WN","LK","SN","DE","WR","AV","CF","BV"];
const bReg=age=>{const y=27-age;const yy=String((y<0?100+y:y)%100).padStart(2,"0");return gpick(BREGS)+(age>=12?String(Math.max(1,yy)).padStart(2,"0"):yy)+" "+"ABCDEFGHJKLMNPRSTUVWXY".split("").sort(()=>Math.random()-.5).slice(0,3).join("")};
function bNewVeh(t,how){const V=BV[t],age=how==="lease"?V.lease[1]:V.buy[1]+gri(-1,1),worn=age>=10;
 return{id:0,t,how,reg:bReg(age),age,km:age*95000+gri(0,40000),ty:V.pos.map(()=>+(gri(worn?40:70,worn?110:150)/10).toFixed(1)),dot:V.pos.map(()=>String(gri(10,48)).padStart(2,"0")+String(27-Math.min(age,gri(1,worn&&Math.random()<.4?12:5))).padStart(2,"0")),
  brk:{svc:gri(worn?49:54,worn?60:66),sec:gri(worn?24:30,worn?34:42),park:gri(worn?15:18,worn?22:27)},faults:[],svcKm:0,insp:null,test:null,cal:null,vu:null,vor:0,hist:[]}}
// Job templates: [customer, load, kg range, special, from keys, to keys]
const BJT=[
 ["Severn Foods","Ambient groceries, 22 pallets",[7000,9500],"",["AVO","BRI"],["BHM","RDG","EXE","SOU","CAR","OXF"]],
 ["Forge Metals","Steel coils",[22000,27500],"",["NPT","CAR"],["BHM","SHE","COV","LEI"]],
 ["Cotswold Stone","Bagged aggregate",[14000,16200],"",["CAL","CHP"],["SWI","OXF","BAT","RDG","GLO"]],
 ["Brightmart","Supermarket trunk, roll cages",[10000,14000],"",["DIR"],["AVO","SWI","BRI"]],
 ["Colourcoat","Paint drums: UN 1263, class 3, 2,400 litres",[2500,3500],"adr",["GLO"],["BHM","SOU","CAR","RDG"]],
 ["Spraytech","Aerosols packed as limited quantities",[3000,5000],"lq",["SWI"],["BHM","EXE","SOU","LON"]],
 ["Hartley Garages","Mixed fuels and oils",[700,950],"small",["BRI"],["BAT","GLO","SWI","EXE"]],
 ["SiteSpace","Portable cabin, 3.4 m wide",[8000,9000],"wide",["CHP"],["OXF","BHM","SOU"]],
 ["Rhône Fresh","Machinery to Calais via Eurotunnel",[12000,16000],"intl",["SWI","CHP"],["FOL"]],
 ["Northline","Urgent parts to Glasgow, same day",[6000,8000],"rush",["SWI"],["GLA"]],
 ["BuildRight","Cement, 24 pallets",[14000,16000],"",["AVO"],["BHM","RDG","OXF","CAR"]],
 ["Wessex Timber","Sawn timber",[18000,24000],"",["SOU","POR"],["BRI","GLO","SWI","BHM"]],
 ["Felix Freight","Container from the port",[15000,25000],"",["FXT"],["SWI","BRI","AVO"]],
 ["Parcelline","Parcels trunk, night",[6000,9000],"",["MK"],["BRI","EXE","SWI"]],
 ["Highland Paper","Paper reels for a print works",[20000,26000],"",["AVO","BRI"],["GLA"]],
 ["Pennine Polymers","Plastic granules, 26 bulk bags",[18000,24000],"",["GLO","SWI"],["LDS","MAN","SHE"]],
 ["Anglia Maltings","Malting barley in bulk bags",[24000,28000],"",["AVO"],["NOR"]],
 ["Kernow Dairies","Long-life milk, 26 pallets",[18000,24000],"",["EXE"],["NOT","LEI","SHE"]]
];
// Candidates
const BFN=["Jas","Priya","Tom","Ellie","Rich","Gaz","Nadia","Luke","Chris","Amy","Dan","Shaz","Becky","Owen","Marek","Tariq","Kelly","Stu","Jordan","Bilal"];
const BSN=["Patel","Jones","Walsh","Hughes","Khan","Reid","Bennett","Clarke","Nowak","Price","Doyle","Okafor","Morgan","Evans"];
function bCand(day){const ce=Math.random()<.65,exp=ce&&Math.random()<.2,ptsN=gpick([0,0,0,3,3,6,9]),pts=[];let p=ptsN;while(p>0){const c=gpick([["SP30",3],["TS10",3],["CU80",6]]);if(c[1]>p)continue;pts.push([c[0],String(gri(1,28)).padStart(2,"0")+"/"+String(gri(1,12)).padStart(2,"0")+"/202"+gri(4,6),c[1]]);p-=c[1]}
 const wk=bWk(day),yrs=gri(1,22),age=21+yrs+gri(0,8),n=gpick(BFN);
 return{id:0,n,full:n+" "+gpick(BSN),age,yrs,claim:ce?"C+E":"C",adr:Math.random()<.3?1:0,want:+(ce?gri(165,190)/10:gri(150,170)/10).toFixed(2),rush:Math.random()<.3?1:0,
  lic:{photo:wk+gri(60,400),cats:[["C",age>=45&&Math.random()<.3?wk+gri(2,10):wk+gri(100,400),"06/20"+String(gri(5,18)).padStart(2,"0")]].concat(ce?[["CE",exp?wk-gri(1,4):wk+gri(100,400),"02/20"+String(gri(6,20)).padStart(2,"0")]]:[]),pts},
  cpch:gpick([35,35,35,21,28,14]),cpcExp:wk+gri(8,200),adrExp:wk+gri(8,240),tc:wk+gri(10,200),rtw:Math.random()<.96?1:0,ref:Math.random()<.85?1:0,
  chk:{}}}
const BCOURSES=["Drivers' hours and tachographs","Safe loading and load security","Safe and fuel-efficient driving","First aid for drivers","Vulnerable road users","Health, fatigue and wellbeing","Customer service and the law"];
const BINF={brk:"Over 4 h 30 driving without a 45-minute break",daily:"Over the daily driving limit",rest:"Daily rest too short",weekly:"Weekly rest too short",comp:"Weekly rest compensation not taken"};
const GD=[
{k:"breaks",w:"Dave, driver",t:"I've done 4 h 20 of driving and the depot's 25 minutes away. Can I take a 15-minute break now and the 30 at the depot?",o:[
 ["Yes, split it 15 then 30","b",{r:-.5,o:4},"The split only completes when the 30 is taken. By then he'd have driven 4 h 45 without a full break, over the 4 h 30 limit."],
 ["No: take the full 45 now, then finish","g",{c:-100},"Right. A 45-minute break before 4 h 30 resets the count. A late drop beats an infringement."],
 ["Push on, it's only 15 minutes over","b",{r:-.5,o:5},"Any driving past 4 h 30 without a 45-minute break is an infringement, and the tachograph records it."]]},
{k:"weekly",w:"Sam, driver",t:"My regular 45-hour weekly rest is due and I'm away from base. I'll sleep in the cab and save you the hotel.",o:[
 ["Great, thanks Sam","b",{r:-.5,o:5},"A regular weekly rest can't be taken in the vehicle. The operator must pay for suitable accommodation."],
 ["Book him a hotel","g",{c:-140},"Correct. Regular weekly rest is never taken in the cab, and the operator pays for the room."]]},
{k:"hours",w:"Agency planner",t:"Lee drove 40 hours last week. I've booked him 56 hours this week, the weekly maximum. OK?",o:[
 ["Fine, 56 is the limit","b",{r:-.5,o:5},"Over any two weeks in a row the limit is 90 hours. 40 + 56 = 96, so this week he can do 50 at most."],
 ["Cap him at 50 hours","g",{},"Right: 90 − 40 = 50 hours this week."],
 ["Give him 45 to be safe","o",{c:-300},"Legal, but you've turned away 5 hours of work. The real cap is 90 − 40 = 50."]]},
{k:"tacho",w:"Mo, driver",t:"I've left my driver card at home, 40 minutes away. Can I use printouts today?",o:[
 ["Yes, printouts are fine","b",{r:-1,o:6},"No. Printouts are only for a lost, stolen or faulty card. Without his card he mustn't drive in scope."],
 ["Go home and get it","g",{c:-150},"Correct. A forgotten card isn't lost: no card, no driving."]]},
{k:"tacho",w:"Mo, driver",t:"My driver card was stolen from the cab overnight. What do I do?",o:[
 ["Report it, apply within 7 days, drive on signed printouts","g",{},"Right. He can drive for up to 15 days with printouts at the start and end of each day."],
 ["Use the spare card in the office drawer","b",{r:-2,o:15},"Using any card but your own is falsifying records: a criminal offence, up to 2 years in prison."],
 ["Stand him down until the new card comes","o",{c:-900},"Legal, but costly. He could drive for up to 15 days on signed printouts."]]},
{k:"drv",w:"Customer",t:"One of your drivers was seen reading his phone while queuing on the M5.",o:[
 ["He was stationary, so it's fine","b",{r:-.5},"Queuing still counts as driving: 6 points and £200, and up to £2,500 in court for a lorry driver."],
 ["Brief every driver: phones only when safely parked","g",{},"Good. A briefing record is also evidence your systems work."]]},
{k:"road",w:"Night shift",t:"05:30. The driver's walkaround found a cracked brake hose. The load must be there by 09:00.",o:[
 ["Send it, fix it tonight","b",{r:-1,o:8},"A dangerous defect must be fixed before the vehicle is driven, however urgent the load."],
 ["Fix it first and warn the customer","g",{c:-300},"Correct. Defect reported in writing, fixed and signed off before use."]]},
{k:"road",w:"Tyre supplier",t:"Cheap part-worn tyre for the artic's front steered axle. It's 11 years old but the tread's great.",o:[
 ["Fit it","b",{r:-.5,o:6},"Tyres over 10 years old are banned on the front steered axles of HGVs, whatever the tread."],
 ["Buy new for the front","g",{c:-350},"Right. Age matters, not just tread: rubber breaks down over time."]]},
{k:"road",w:"Dave, driver",t:"A roadside fitter has just changed my wheel. Anything else before I crack on?",o:[
 ["Re-torque the wheel nuts after 40 to 80 km","g",{},"Correct. Nuts can settle after a refit, so they're re-checked after 40 to 80 km, or 30 minutes standing, and it's recorded."],
 ["No, crack on","b",{r:-.5,o:3},"Wheel nuts can settle and loosen. Re-torque after 40 to 80 km and record it."]]},
{k:"wts",w:"Warehouse",t:"The customer wants 2 more pallets on the 18 t rigid. That takes it to 18.6 tonnes gross.",o:[
 ["Load them, it's close enough","b",{c:150,r:-.5,o:6},"There's no legal tolerance: 18.6 t on an 18 t plated lorry is an overload, and both driver and company can be prosecuted."],
 ["Leave them for tomorrow","g",{},"Right. Know the plated weight and stay under it."]]},
{k:"wts",w:"Sam, driver",t:"The part-load is all up against the headboard at the front. Gross weight is fine.",o:[
 ["Gross is fine, go","b",{r:-.5,o:5},"Each axle has its own limit. A front-heavy part-load can overload the front axle: a separate offence."],
 ["Re-load it to spread the weight","g",{c:-80},"Correct. Within gross weight doesn't mean every axle is legal."]]},
{k:"reg",w:"Dave, driver",t:"Can we get the artic's limiter set to 60? The motorway limit's 60.",o:[
 ["Sure, ring the garage","b",{r:-1,o:8},"Limiters on lorries over 3.5 t must be set at no more than 56 mph (90 km/h). Tampering is a serious offence."],
 ["No: 56 mph is the maximum","g",{},"Correct. The lorry can't reach the 60 limit, by design."]]},
{k:"reg",w:"Sam, driver",t:"I clipped a parked car in a dark street. Nobody's around to swap details with.",o:[
 ["Leave a note and go","b",{r:-1},"If details can't be exchanged at the scene, report it to the police as soon as possible, and within 24 hours."],
 ["Report it to the police within 24 hours, and tell the insurer","g",{},"Correct. And tell the insurer about every accident, even with no claim."]]},
{k:"dg",w:"Mo, driver",t:"Paint drums delivered. I'm driving back empty with the orange plates showing.",o:[
 ["Cover or remove the plates","g",{},"Right. Plates show only when dangerous goods are on board."],
 ["Leave them, it saves time","b",{o:3},"Plates must be covered or removed when empty, or emergency services may treat a crash as a hazardous incident."]]},
{k:"dg",w:"Planner",t:"Aerosols packed as limited quantities. Kev hasn't got an ADR certificate. Can he take it?",o:[
 ["Yes, limited quantities don't need an ADR certificate","g",{c:200},"Correct. Limited quantities don't need an ADR certificate or orange plates."],
 ["No, turn the job down","o",{c:-200},"It was allowed: limited quantities don't need an ADR certificate."]]},
{k:"enf",w:"Director",t:"Let's pay drivers £5 a drop. They'll get round faster.",o:[
 ["Great idea","b",{r:-1},"Pay linked to distance, speed or amount carried is banned if it encourages breaking the rules, like skipping breaks."],
 ["Only if it can't encourage hours breaches","g",{},"Right. Pay schemes mustn't push drivers to break the rules."]]},
{k:"enf",w:"Kev, driver",t:"A mate of mine uses a magnet on the tacho for long days. Want me to?",o:[
 ["Never: that's falsification","g",{},"Correct. Interfering with a tachograph is a criminal offence."],
 ["Just this once","b",{r:-2,o:15},"Up to 2 years in prison, and the transport manager's repute is finished."]]},
{k:"olic",w:"Director",t:"My brother's joining the company as a director next week.",o:[
 ["Tell the traffic commissioner within 28 days","g",{},"Correct. Relevant changes are reported within 28 days."],
 ["Wait for the 5-year continuation","b",{r:-1},"Relevant changes, like a new director, must be reported within 28 days."]]},
{k:"olic",w:"Sales manager",t:"If we're at our authorised number of vehicles, can we hire one in from Monday and tell the traffic commissioner afterwards?",o:[
 ["Yes, tell them after","b",{r:-1,o:5},"Going over the authorised number needs a variation granted before the extra vehicle is used."],
 ["No, a variation first","g",{},"Correct. Within your margin you can add vehicles; over it, you need a variation first."]]},
{k:"mgr",w:"DVLA check",t:"Dave's licence check shows 9 points, from speeding in his own car.",o:[
 ["Car points don't affect his lorry work","b",{r:-.5},"There's only one licence. 3 more points within the 3 years would usually mean a ban from driving anything."],
 ["Talk to him, and check his licence more often","g",{},"Right. Drivers with points get checked more often than every 3 months."]]},
{k:"wt",w:"Payroll",t:"Sam did 45 hours of driving and 18 hours of loading last week.",o:[
 ["Fine, driving's under 56","b",{r:-.5,o:4},"That's 63 hours of working time, over the 60-hour weekly maximum."],
 ["Flag it: 63 hours of work is over 60","g",{},"Correct. Working time counts all work, not just driving."]]},
{k:"wt",w:"Planner",t:"New night trunk: 23:00 to 10:00, 11 hours of work.",o:[
 ["Book it","b",{o:4},"Work that includes time between midnight and 04:00 is limited to 10 hours in that 24 hours, unless an agreement allows more."],
 ["Cut it to 10 hours, or check for a workforce agreement","g",{},"Correct: the night work limit is 10 hours."]]},
{k:"hours",w:"Dave, driver",t:"I've done two 10-hour days this week. Can I do 10 today to finish the job?",o:[
 ["Yes, finish it","b",{o:5,r:-.5},"Only two 10-hour days are allowed in a fixed week. Today he's limited to 9."],
 ["No, 9 hours today","g",{c:-200},"Right. 10 hours twice a fixed week, otherwise 9."]]},
{k:"spec",w:"Planner, Thursday 3pm",t:"A 4.2 m wide cabin moves Monday. Can we notify the police now?",o:[
 ["Yes, Monday's fine","b",{o:4},"Police need 2 clear working days. Thursday isn't clear and the weekend doesn't count, so Monday is too soon."],
 ["Notify now and move it on Tuesday","g",{c:-200},"Correct: Friday and Monday are the 2 clear working days."]]},
{k:"ins",w:"Insurance broker",t:"Want to drop employers' liability cover to save £1,200 a year?",o:[
 ["Yes, cut it","b",{c:100,r:-1},"Employers' liability is compulsory: at least £5 million cover, with fines up to £2,500 for each day without it."],
 ["No, it's compulsory","g",{},"Correct, along with third-party motor insurance."]]},
{k:"ins",w:"Yard supervisor",t:"A loader is off work for 9 days after falling from a trailer.",o:[
 ["Record it in the accident book","b",{r:-.5},"Over 7 days off must be reported to HSE, within 15 days of the accident."],
 ["Report it to HSE within 15 days","g",{},"Correct. Over 3 days is recorded; over 7 days is reported."]]},
{k:"intl",w:"French customer",t:"After your laden run to Lyon, can you do 3 more jobs for us in France this week?",o:[
 ["Yes, all 3","b",{r:-1,o:5},"After a laden trip from the UK, a UK haulier can do up to 2 more jobs in the EU within 7 days, and only one of them can be cabotage."],
 ["Up to 2 jobs, and only one inside France","g",{c:600},"Correct: 2 jobs in 7 days, only one cabotage."]]},
{k:"border",w:"Sam, at Calais",t:"I stopped at services 20 miles out. Do I need to check anything?",o:[
 ["Check seals, roof and underneath, and write it down","g",{},"Correct. Checks after every stop, recorded, are your defence."],
 ["No, it was only a quick stop","b",{c:-2000,r:-.5},"Fines go up to £10,000 per clandestine entrant, and failing to secure the vehicle is an offence even if nobody gets in."]]},
{k:"intl",w:"Claims department",t:"1,500 kg of goods went missing on an international run. The customer claims £40,000.",o:[
 ["Pay the full £40,000","b",{c:-4000},"CMR caps carrier liability at 8.33 SDR per kg: 1,500 × 8.33 = 12,495 SDR."],
 ["Offer up to the CMR limit: 12,495 SDR","g",{c:-1500},"Correct: 8.33 SDR per kilogram."]]},
{k:"cost",w:"New customer",t:"Regular work at £1.20 a mile. Your full cost is £1.45 a mile.",o:[
 ["Take it, it keeps the lorries busy","b",{c:-800},"Every mile loses 25p. Price on full cost plus a margin."],
 ["Decline, or negotiate above full cost","g",{},"Right. Busy and losing money is still losing money."]]},
{k:"lic",w:"Kev, driver",t:"My Driver CPC card expires soon. Is there a grace period?",o:[
 ["Yes, a few weeks","b",{r:-.5},"There's no grace period. 35 hours every 5 years, and driving without a valid card risks a fine of up to £1,000."],
 ["No: finish the 35 hours before it expires","g",{},"Correct. Courses are at least 7 hours each."]]},
{k:"gb",w:"Skip hire client",t:"Your driver's on GB domestic rules today. Can he do 10 h 30 of driving?",o:[
 ["Yes, GB rules are looser","b",{o:4},"Under GB domestic rules, driving is limited to 10 hours a day, and duty to 11."],
 ["No, 10 hours max","g",{},"Correct: 10 hours of driving, 11 on duty."]]},
{k:"weekly",w:"Planner",t:"Sam's weekly rest ended at 08:00 on Tuesday. When must the next one start?",o:[
 ["By midnight on Sunday","b",{o:3},"It's 144 hours (six 24-hour periods) from the end of the last one: 08:00 next Monday."],
 ["By 08:00 next Monday","g",{},"Correct: six 24-hour periods after the last weekly rest ended."]]},
{k:"tacho",w:"Sam, driver",t:"My tacho was on 'other work' during my break. Does it matter?",o:[
 ["Correct it with a signed manual entry","g",{},"Right. Wrong modes are corrected with a signed manual entry."],
 ["Leave it, nobody will notice","b",{o:3},"The record then shows no break. Correct it with a signed manual entry."]]}
];
const GDEF=[
 ["Nearside rear marker lamp not working","fix",15,"Every obligatory lamp must work. A quick bulb change, but it's done before the lorry is used."],
 ["Crack across the windscreen in the driver's line of sight","fix",600,"Damage in the driver's view makes the vehicle unroadworthy. Replace it before use."],
 ["Tyre cut about 30 mm long, cords showing, axle 2 offside","fix",450,"Exposed cords make a tyre unroadworthy. Off the road until it's replaced."],
 ["Audible air leak from the brake system when parked","fix",250,"An air leak affects the brakes. Off the road until it's repaired."],
 ["Scuff on the rear nearside body panel","ok",0,"Cosmetic. It doesn't affect roadworthiness: record it and carry on."],
 ["Driver's seat cover torn","ok",0,"Not a roadworthiness defect. Record it and fix it when convenient."],
 ["Wheel nut indicators on axle 1 nearside have moved","fix",60,"Moved indicators can mean loose nuts. Check and re-torque before use."],
 ["Spray suppression flap missing, rear offside","fix",80,"Spray suppression is required on lorries over 12 tonnes. Fit a new flap before use."],
 ["Tread about 5 mm, wearing evenly on all tyres","ok",0,"Well above the 1 mm legal minimum. Nothing to do yet."],
 ["Horn not working","fix",40,"The horn must work. Fix it before use."],
 ["Nearside wide-angle mirror glass cracked","fix",90,"Required mirrors must give a clear view. Replace the glass before use."],
 ["Cab interior light not working","ok",0,"Not a roadworthiness item. Record it and fix it at the next service."],
 ["Offside indicator flashing fast (bulb out)","fix",15,"A failed indicator is a defect. Replace the bulb before use."],
 ["Rear number plate cracked and hard to read","fix",40,"Plates must be readable. Replace it before use."]
];
// ---------- Dec 2026: more driver and office questions (Mitchell: "more of these would be good") ----------
GD.push(
{k:"breaks",w:"Dave, driver",t:"I took a 30-minute break after 2 hours. I've now driven another 2 h 20. Can I take 15 minutes and carry on?",o:[
 ["Yes, 30 then 15 makes 45","b",{r:-.5,o:4},"The second part of a split break must be at least 30 minutes. A 15 now doesn't complete it."],
 ["Take at least 30 minutes now","g",{},"Right. The earlier 30 counts as the first part (it's over 15), and the second part must be at least 30."],
 ["Take a full 45 to be safe","o",{c:-60},"Legal, but more than needed: 30 now completes the split."]]},
{k:"breaks",w:"Mo, driver",t:"I'm stuck in the queue at the docks, moving forward every few minutes. Can this count as my 45-minute break?",o:[
 ["No: moving the lorry is driving, so it's not a break","g",{c:-80},"Right. A break must be uninterrupted. Creeping forward in a queue is recorded as driving."],
 ["Yes, it's mostly sitting still","b",{r:-.5,o:4},"Every move forward is driving, which breaks the break. Plan the break somewhere else."]]},
{k:"breaks",w:"Planner",t:"Kev finished at 22:00. Can I start him at 04:00 tomorrow for the early run?",o:[
 ["Yes, he's keen","b",{r:-.5,o:5},"22:00 to 04:00 is only 6 hours. Daily rest is at least 9 hours (reduced) or 11 (regular)."],
 ["Not before 07:00, and only if he has a reduced rest left","g",{c:-150},"Right. 9 hours is the minimum, and only 3 reduced rests are allowed between weekly rests."]]},
{k:"weekly",w:"Lee, driver",t:"I took a reduced 26-hour weekly rest last week. Can I take another reduced one this week?",o:[
 ["Yes, reduced rests are fine","b",{r:-.5,o:4},"In any two weeks in a row there must be at least one regular 45-hour rest. On UK work he needs a regular one this week."],
 ["No: this week's must be a regular 45 hours","g",{c:-120},"Right. And last week's 19-hour shortfall must be paid back in one block by the end of the third week after."]]},
{k:"wt",w:"Agency",t:"Our driver has done 52 hours for another firm this week. He can do 12 more hours for you.",o:[
 ["Book him for all 12","b",{r:-.5,o:3},"Working time counts all his work, for every employer: 52 + 12 = 64, over the 60-hour maximum."],
 ["Book him for 8 at most","g",{},"Right. 60 − 52 = 8 hours, whoever he worked for."]]},
{k:"tacho",w:"Office",t:"Sam's driver card was last downloaded 35 days ago.",o:[
 ["It's fine until 90 days","b",{r:-.5,o:3},"90 days is for vehicle units. Driver cards must be downloaded at least every 28 days."],
 ["Download it today and fix the schedule","g",{},"Right. Driver cards every 28 days at most, vehicle units every 90."]]},
{k:"tacho",w:"Mo, driver",t:"I'm going to France tomorrow. How many days of records do I need with me?",o:[
 ["Today and the previous 28 days","b",{o:3},"That's for UK work. On international journeys drivers carry today and the previous 56 days."],
 ["Today and the previous 56 days","g",{},"Right: 56 days on international work, 28 on UK work."]]},
{k:"tch2",w:"Sam, driver",t:"The clock on my tacho is an hour behind. Shall I get it changed?",o:[
 ["No: tachographs run on UTC, an hour behind UK summer time","g",{},"Right. Tachographs always show UTC. Only a difference of more than 20 minutes from UTC needs calibrating."],
 ["Yes, book it in today","b",{c:-120},"It isn't wrong: tachographs use UTC, which is an hour behind UK summer time."]]},
{k:"hrx",w:"Dave, driver",t:"I've got a cabin on the 8-hour ferry. I drive 30 minutes to the port and 20 minutes off the boat. Can this be my daily rest?",o:[
 ["No, rest can't be on a ferry","o",{c:-200},"It can. Daily rest on a ferry or train can be interrupted up to twice, for no more than 1 hour in all, with a bunk or cabin."],
 ["Yes, with a cabin and under 1 hour of interruptions","g",{},"Right. Up to two interruptions, totalling 1 hour or less, and he must have a bed or couchette."],
 ["Only if the crossing is over 11 hours","b",{c:-150},"There's no such rule: the rest can be interrupted for the boarding and disembarking."]]},
{k:"hrx",w:"Lee, driver",t:"A crash has shut the motorway. I'm out of driving time, and the nearest safe parking is 20 minutes away.",o:[
 ["Stop on the hard shoulder","b",{r:-.5},"That's unsafe and not allowed for rest. The unforeseen events rule (Article 12) covers driving on to a safe place."],
 ["Drive to the safe parking and write down why","g",{},"Right. He can go over to reach a suitable stopping place, recording the reason by the time he gets there."]]},
{k:"road",w:"Kev, driver",t:"A brake warning light has just come on. I'm 30 minutes from the drop.",o:[
 ["Finish the drop, then get it looked at","b",{r:-1,o:8},"A brake warning means a possible dangerous defect. Stop safely and get it checked before going on."],
 ["Stop safely and call for a check","g",{c:-250},"Right. Brakes are never 'finish the job first'."]]},
{k:"road",w:"Garage",t:"The artic's safety inspection is due Friday. We can't fit it in until next Wednesday.",o:[
 ["Keep running it, it's only a few days","b",{r:-.5,o:5},"Inspections must happen within the interval on your licence. A late inspection is a maintenance failure."],
 ["Find another garage, or park it until inspected","g",{c:-200},"Right. Keep to the notified interval, even if it costs a few days' work."]]},
{k:"road",w:"Office",t:"The rigid's annual test ran out yesterday.",o:[
 ["Use it until the test next week","b",{r:-1,o:8},"Without a valid test certificate it can only be driven to a pre-booked test."],
 ["Off the road, except to a booked test","g",{c:-300},"Right. And put annual tests on the planner at least 6 months ahead."]]},
{k:"wts",w:"Weighbridge",t:"The 18 t rigid weighs 17.2 t gross, but the front axle is 7.4 t. The plate says 7,100 kg.",o:[
 ["Re-load it to take weight off the front","g",{c:-80},"Right. Each axle has its own plated limit: 7.4 t on a 7.1 t axle is an overload."],
 ["It's under 18 t, so go","b",{r:-.5,o:6},"Gross weight is fine, but the front axle is over its plate. That's a separate offence."]]},
{k:"dg",w:"Mo, driver",t:"Can I have a smoke while they load the paint drums? I'll stand by the cab.",o:[
 ["Yes, by the cab is fine","b",{r:-.5},"Smoking is banned during handling of dangerous goods, near the vehicle and inside it."],
 ["No smoking near the vehicle while it's loaded","g",{},"Right. That includes e-cigarettes, near the vehicle and in the cab."]]},
{k:"dg",w:"Planner",t:"Kev's ADR certificate ran out last week. He's down for the full load of class 3 paint.",o:[
 ["Send another ADR driver","g",{c:-100},"Right. Without a valid certificate he can't carry dangerous goods above the small-load limits."],
 ["Send Kev and book his refresher","b",{r:-1,o:8},"An expired ADR certificate means he isn't qualified for this load today."]]},
{k:"load",w:"Sam, driver",t:"It's a curtainsider. The curtains will hold these pallets, so I don't need straps.",o:[
 ["Fine, the curtains will hold it","b",{r:-.5,o:5},"Standard curtains aren't load restraint. The load must be secured to the vehicle itself."],
 ["Strap it: curtains aren't restraint","g",{c:-30},"Right. Unless the curtains are a tested load-restraint system, the load needs securing."]]},
{k:"load",w:"Dave, driver",t:"Half the drops are done. The rest of the pallets are at the back of the trailer.",o:[
 ["Check the axle weights and move them forward","g",{c:-40},"Right. As a load gets smaller, the weight can shift onto one axle and overload it."],
 ["Carry on: it's lighter now","b",{r:-.5,o:4},"Lighter overall doesn't mean every axle is legal. Diminishing loads can overload an axle."]]},
{k:"fat",w:"Lee, driver",t:"I've had no sleep, the baby was up all night. I'm OK to drive, honest.",o:[
 ["Thanks Lee, crack on","b",{r:-.5},"The employer must manage fatigue. A driver who hasn't slept shouldn't drive, however keen."],
 ["Find cover or move the work, and give him yard duties","g",{c:-200},"Right. Fatigue is the employer's risk to manage, with no blame on the driver."]]},
{k:"bridge",w:"Mo, driver",t:"The sat nav's sending me under a bridge signed 13 ft 9 in. My trailer is 4.2 m, about 13 ft 9 in.",o:[
 ["Go through slowly","b",{c:-3000,r:-1},"With no margin at all, any bounce or wrong height can mean a strike. Find another route."],
 ["Find another route","g",{c:-40},"Right. Never go under a bridge with no clearance. Check the sat nav has the real height."]]},
{k:"bridge",w:"Kev, driver",t:"I've just clipped a railway bridge. It looks fine. Can I carry on?",o:[
 ["Call the number on the bridge plate and wait","g",{c:-200},"Right. The bridge may be weakened. Network Rail must check it, and the strike is reported."],
 ["If it looks fine, carry on","b",{r:-2},"Trains may be running over a damaged bridge. Call the number on the bridge first, every time."]]},
{k:"depot",w:"Yard",t:"A visiting driver wants to stay in his cab while our forklift loads his trailer.",o:[
 ["That's fine","b",{r:-.5},"Drivers should wait in a safe area away from the vehicle while it's loaded by lift truck."],
 ["Send him to the drivers' waiting area","g",{},"Right. Keep people clear of loading."]]},
{k:"depot",w:"Agency",t:"Our forklift driver has a licence card from his last job. Can he start straight away?",o:[
 ["Yes, he's licensed","b",{r:-.5},"There's no such thing as a forklift licence. The employer must check training and authorise in writing."],
 ["Check his training, familiarise him, then authorise in writing","g",{c:-60},"Right. Basic, specific job and familiarisation training, then written authorisation."]]},
{k:"emp",w:"Office",t:"The new driver starts Monday. We haven't done his right to work check yet.",o:[
 ["Do it before he starts","g",{},"Right. Checks done before work starts give a defence against penalties of up to £60,000 per worker."],
 ["Do it in his first week","b",{r:-.5},"The check must come before he starts work."]]},
{k:"emp",w:"Sam, driver",t:"I've been off sick for 5 days. Do I need a fit note?",o:[
 ["No: up to 7 days you can self-certify","g",{},"Right. 7 calendar days, then a fit note. Statutory Sick Pay starts from the first day off since April 2026."],
 ["Yes, from day 3","b",{},"Up to 7 days can be self-certified."]]},
{k:"data",w:"Dave, driver",t:"I want copies of all the camera footage and tracking data you've got on me.",o:[
 ["Treat it as a subject access request: reply within a month","g",{},"Right. Usually free, within one month."],
 ["Refuse: it's company data","b",{r:-.5},"Footage and tracking that identify him are his personal data. He has a right to it."]]},
{k:"data",w:"Office",t:"A laptop with copies of drivers' licences was stolen from a car last night.",o:[
 ["Assess the risk and report it to the ICO within 72 hours","g",{},"Right. Tell the ICO within 72 hours if people's rights are at risk, and tell the drivers."],
 ["Just get a new laptop","b",{r:-1},"It's a personal data breach. It must be assessed and, if risky, reported within 72 hours."]]},
{k:"border",w:"Lee, at Dover",t:"I'm at check-in and there's no GMR on my phone.",o:[
 ["Try your luck at check-in","b",{c:-400},"No GMR, no boarding on a GVMS route."],
 ["Create the GMR in GVMS and send it to him","g",{c:-50},"Right. The haulier makes the GMR, linking the customs declarations, before the crossing."]]},
{k:"env",w:"Planner",t:"We've got a Euro V artic booked into Greater London tomorrow.",o:[
 ["Send a Euro VI lorry, or pay the £100 LEZ charge","g",{c:-100},"Right. Lorries in the LEZ must meet Euro VI or pay £100 a day."],
 ["It'll be fine, it's UK-registered","b",{c:-500},"UK lorries pay too. Unpaid charges become a penalty."]]},
{k:"carr",w:"Sam, at collection",t:"The shipper won't let me count the sealed cartons before I sign.",o:[
 ["Sign it clean, they know what's in there","b",{c:-1200},"A clean signature accepts the count. If cartons are short later, you may pay."],
 ["Sign with a reservation: 'not checked, said to contain'","g",{},"Right. Reservations protect the carrier when it can't check the load."]]},
{k:"comm",w:"Accounts",t:"A customer is 45 days late on an £8,000 invoice. No interest rate was agreed.",o:[
 ["Claim statutory interest (8% + base) and £70","g",{c:120},"Right. Under the late payment rules, plus fixed compensation of £70 for debts of £1,000 to £9,999.99."],
 ["Wait: chasing upsets customers","o",{c:-60},"Your right, but waiting costs cash flow. You can claim interest and compensation."]]},
{k:"staff",w:"Kev, driver",t:"I'm being left off the good runs because of my age. It's not fair.",o:[
 ["Tell him to stop moaning","b",{r:-1},"Age is a protected characteristic. A complaint like this needs a proper grievance process."],
 ["Handle it as a formal grievance, under the Acas Code","g",{},"Right. Investigate, meet, decide in writing, and offer an appeal."]]},
{k:"well",w:"Mo, driver",t:"The customer won't let me use their toilet while I wait to unload.",o:[
 ["Raise it with the customer: they must give access","g",{},"Right. Sites must give visiting drivers reasonable access to toilets and washing facilities."],
 ["Tell him to find a services","b",{r:-.5},"Visiting drivers must be given access to welfare facilities."]]},
{k:"mgr",w:"Dave, driver",t:"DVSA stopped me and gave me a fixed penalty for a light that wasn't working.",o:[
 ["Pay it and move on","o",{r:-.2},"Paying isn't enough on its own. Find out why the walkaround missed it, retrain and record it: it counts on your OCRS."],
 ["Find out why the walkaround missed it, retrain and record it","g",{},"Right. Roadside encounters feed your OCRS, so fix the cause."]]},
{k:"lic",w:"Recruitment",t:"A 19-year-old applicant has a C licence and a full Driver CPC. Can he drive our 18 t rigid?",o:[
 ["No, he must be 21","o",{c:-200},"With a full Driver CPC (initial qualification), category C can be driven from 18."],
 ["Yes, with his Driver CPC he can from 18","g",{},"Right. Without a Driver CPC, the minimum age is 21."]]},
{k:"drv",w:"Lee, driver",t:"My GP has put me on insulin for diabetes. I feel fine.",o:[
 ["Tell DVLA, and stop driving lorries until they say","g",{c:-300},"Right. Lorry drivers must tell DVLA about insulin-treated diabetes. Not telling them can mean a fine of up to £1,000."],
 ["If you feel fine, carry on","b",{r:-1},"It must be reported to DVLA, who decide whether he can keep driving lorries."]]},
{k:"spec",w:"Yard",t:"The steel beams overhang the back of the trailer by 2.5 m.",o:[
 ["Make it visible with a rag","b",{o:4},"Over 1 m must be made visible, but over 2 m needs end marker boards."],
 ["Fit end marker boards","g",{c:-30},"Right. Over 3.05 m also needs police notice and an attendant."]]},
{k:"eur",w:"Sam, in Germany",t:"It's Sunday 10:00 and I'm an hour from the drop. Shall I crack on?",o:[
 ["Yes, early is good","b",{c:-400},"Germany bans lorries over 7.5 t on Sundays from 00:00 to 22:00, with few exceptions."],
 ["Park up: the Sunday ban runs until 22:00","g",{c:-80},"Right. Plan international runs around weekend driving bans."]]}
);
GDEF.push(
 ["Driver's seat belt won't latch","fix",120,"Seat belts must work. Repair it before use."],
 ["Windscreen washers not working","fix",30,"Washers must work so the driver can see. Fix them before use."],
 ["Wiper blade split and smearing","fix",25,"Wipers must clear the screen properly. Replace the blade before use."],
 ["Small stone chip, low on the passenger side, outside the wiper area","ok",0,"Small damage outside the driver's view isn't a roadworthiness defect. Record it and keep an eye on it."],
 ["Fuel filler cap missing","fix",20,"A missing cap can leak fuel onto the road. Fit one before use."],
 ["AdBlue low warning on the dash","fix",30,"Top it up before use. The emissions system must work, and the engine may lose power without it."],
 ["Two load straps frayed","fix",40,"Damaged straps can fail. Replace them before they're used to secure a load."],
 ["Gap showing at the fifth wheel jaws after coupling","fix",80,"The trailer may not be locked on. Re-couple and check it before moving."],
 ["Red trailer air line coupling leaking","fix",90,"An air leak affects the trailer brakes. Repair it before use."],
 ["Rear offside reflector missing","fix",15,"Rear reflectors are required. Fit one before use."],
 ["Radio clock showing the wrong time","ok",0,"Nothing to do with roadworthiness. Carry on."],
 ["Small dent in the fuel tank, no leak","ok",0,"Record it. With no leak and the tank secure, it's not a reason to stop."],
 ["Heavy black smoke from the exhaust","fix",250,"Excessive smoke points to an engine or emissions fault. Get it checked before use."],
 ["Cab step loose","fix",40,"Steps must be secure so the driver doesn't fall. Fix it before use."],
 ["Sun visor broken","ok",0,"Not a roadworthiness item. Record it and fix it later."]
);
