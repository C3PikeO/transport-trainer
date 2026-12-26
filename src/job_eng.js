// ===== The Job: engine. State, clock, events, evidence, consequences, scoring. No drawing here (job_ui.js draws). Everything is prefixed tj/TJ =====
const TJK="tt_job",TJ={s:null,ui:{scr:"title"},has(k){return !!(TJ.s&&TJ.s.ev[k]!=null)},f(k){return TJ.s?TJ.s.f[k]:0}};
const TJDAY={start:330,end:1080};
const tjClk=m=>{m=Math.floor(m);return String(Math.floor(m/60)%24).padStart(2,"0")+":"+String(m%60).padStart(2,"0")};
const tjFirst=k=>k==="shaz"?"Shaz":TJC[k].n.split(" ")[0];
const TJVS=Object.keys(TJV).sort();
const tjArtic=v=>TJV[v]&&TJV[v].t==="a";
function tjNew(){tjReset0();const c={};for(const k in TJR)c[k]={v:TJR[k].v,st:"home",arr:TJR[k].arr,since:0};c.marek.arr=99999;
return{v:1,t:TJDAY.start,ev:{},mk:{},f:{clive:0,nerve:0},c,veh:{},fx:{},mick:[],fired:{},log:[],post:{},missed:[],asked:{},shown:{},tom:{},relax:0,over:0,topics:0,day:1,g:tjGNew(),cash:[],res:[],carry:[]}}
function tjSave(){if(TJ.s&&TJ.s.tut)return;try{localStorage.setItem(TJK,JSON.stringify(TJ.s))}catch(e){}}
function tjLoad(){try{const s=JSON.parse(localStorage.getItem(TJK)||"null");if(!(s&&s.v===1&&s.c))return null;if(!s.g){if(!s.c.marek)return null;s.g=tjGNew();s.day=1;s.cash=s.cash||[];s.res=[]}return s}catch(e){return null}}
function tjLog(t,x){TJ.s.log.push([Math.floor(TJ.s.t),t,x||""]);if(TJ.s.log.length>80)TJ.s.log.shift()}
// ---------- evidence: [text for the notebook, area v h l p c, lesson]
const TJE={
marek:["Marek finished work at 21:50 on Sunday.","h","breaks"],
gate11:["Gate log: 11 came back in at 21:50 on Sunday, with Marek.","h","breaks"],
presign:["Ron's check sheet is ticked and signed for Monday to Friday. Today is Monday.","v","road"],
tyre02:["02: the trailer tyre is cut, and the cords are showing.","v","road"],
pmi07:["07: last safety inspection 26 October, week 44. The next was due in week 50. There's no sheet for it.","v","road"],
test04:["04: the annual test ran out on 31 December 2026.","v","wts"],
dean03:["03: ABS light on and a brake light out. Dean reported both on Friday. Nobody signed them off.","v","road"],
rear03:["03: one brake light isn't working. I've seen it myself.","v","road"],
kylec:["Kyle's licence says category C. No C+E. 05 is an artic.","p","lic"],
shazce:["Shaz holds C+E, and no one has given her an artic.","p","lic"],
tiles:["Bev's ticket: 18 pallets at 980 kg each.","v","wts"],
plate12:["12: maximum weight 26,000 kg. It weighs 9,400 kg empty.","v","wts"],
over12:["12 is overloaded: 17,640 kg of tiles plus 9,400 kg of lorry makes 27,040 kg. The limit is 26,000 kg.","v","wts"],
h12:["12 stands 3.95 m high, which is 13 ft 0 in.","v","bridge"],
harte:["An inspection sheet dated 14 December, signed D. Harte.","v","road"],
odo:["An inspection sheet from December shows more kilometres than the lorry has done today.","v","road"],
stop:["Kennet put our account on stop on 1 December. No inspections since 30 November.","v","road"],
fake:["The December inspection sheets for 03, 04, 08 and 09 are made up. Nobody inspected those lorries.","v","road"],
kennetSaid:["Kennet confirmed it: they haven't been here since 30 November.","v","road"],
colin:["Colin left on 23 December.","l","olic"],
nip:["Police letter: 10 was caught doing 61 mph on 4 January at 14:20.","p","incid"],
gate10:["Gate log: 10 went out at 14:05 on 4 January and came back at 14:38, signed C.M.","p","incid"],
card10:["10 did 31 km on 4 January with no driver card in the tachograph.","h","tch2"],
cm:["C.M. can't be Colin Meath. He'd been gone twelve days. It's Clive Marlow.","p","incid"],
lic10:["The licence covers 10 lorries. We run 12.","l","olic"],
lictm:["The licence still names Colin as transport manager.","l","olic"],
dvsa:["DVSA want 15 months of maintenance records for every lorry by 25 January.","l","visit"]};
const TJI=[ // two notes that don't fit together
{n:["stop",["harte","odo"]],id:"fake",t:"Kennet stopped inspecting on 30 November. So who inspected four lorries on 14 December?"},
{n:["gate10","colin"],id:"cm",t:"The gate log says C.M. took lorry 10 out on 4 January. Colin Meath left on 23 December. Who else here is C.M.?"},
{n:["tiles","plate12"],id:"over12",t:"18 pallets at 980 kg is 17,640 kg. Add the empty lorry at 9,400 kg, and Bev is at 27,040 kg. The plate says 26,000."}];
function tjEv(id,quiet){const s=TJ.s;if(!TJE[id]||s.ev[id]!=null)return;s.ev[id]=Math.floor(s.t);if(!quiet)tjToast("In your notebook",TJE[id][0],"note");tjSfx("pen");
for(const x of TJI)if(s.ev[x.id]==null&&x.n.every(k=>Array.isArray(k)?k.some(TJ.has):TJ.has(k))){s.ev[x.id]=Math.floor(s.t);(TJ.ui.ins=TJ.ui.ins||[]).push(x);}
tjSave()}
// ---------- lorries
function tjFx(v){return TJ.s.fx[v]=TJ.s.fx[v]||{}}
function tjPal(){return 18-(tjFx("12").off||0)}
const tjKg=n=>9400+n*980;
function tjFaults(v){const f=[],x=TJ.s.fx[v]||{};if(v==="02"&&!x.tyre)f.push("tyre");if(v==="03"&&!x.abs)f.push("lights");if(v==="12"&&tjKg(tjPal())>26000)f.push("over");if(v==="07")f.push("pmi");if(v==="04")f.push("test");if(TJV[v]&&TJV[v].fake&&!x.pmi)f.push("fake");return f}
function tjVeh(v){const s=TJ.s;if(v==="01")return{loc:"shop",t:"In the workshop. Gearbox out."};if(v==="06"||v==="10")return{loc:"away",t:"Away overnight. Back tomorrow."};const x=s.veh[v];if(x&&x.loc==="out")return{loc:"out",drv:x.drv,t:"Out with "+tjFirst(x.drv)+"."};if(x&&x.loc==="parked")return{loc:"parked",t:"Parked up away from the yard."};if(s.mick.length&&s.mick[0].v===v)return{loc:"fix",t:"With Mick until about "+tjClk(s.mick[0].end)+"."};if(s.mick.some(j=>j.v===v))return{loc:"fix",t:"Waiting for Mick."};return{loc:"yard",t:"In the yard."}}
function tjCanGive(k,v){const h=tjVeh(v),need=tjRunOf(k),s=TJ.s;if(h.loc!=="yard")return h.t;if(tjArtic(need)){if(!tjArtic(v))return "This load is on a trailer. It needs an artic."}else if(v!==need)return "This load is already on "+need+".";const o=Object.keys(s.c).find(x=>x!==k&&s.c[x].st==="give"&&s.c[x].v===v);return o?"Already given out.":""}
function tjRunOf(k){const s=TJ.s;return s.c[k].run?TJR[s.c[k].run].v:TJR[k].v}
const tjRun=k=>TJR[TJ.s.c[k].run||k];
// swap two drivers' runs (Shaz takes Cardiff, Kyle takes Oxford)
function tjSwap(a,b){const c=TJ.s.c,ra=c[a].run||a,rb=c[b].run||b;c[a].run=rb;c[b].run=ra;c[a].v=TJR[rb].v;c[b].v=TJR[ra].v;if(c[a].run===a)delete c[a].run;if(c[b].run===b)delete c[b].run;tjLog("You swapped "+tjFirst(a)+" and "+tjFirst(b)+"'s runs.");tjSave()}
function tjGive(k,v){const s=TJ.s,c=s.c[k],r=tjRun(k);c.st="out";c.v=v;c.left=Math.floor(s.t);const go=r.due-r.leave-10;c.eta=c.left+go;c.late=Math.max(0,Math.ceil(c.eta-r.due));if(k==="marek"&&(c.run||"marek")==="marek"&&s.t<650)c.eta=Math.max(c.eta,770),c.late=0;c.back=c.eta+45+go;c.faults=tjFaults(v);c.known=Object.keys(s.ev);c.noC=k==="kyle"&&tjArtic(v);c.unsigned=(v==="02"&&(s.fx["02"]||{}).tyre&&!s.fx["02"].signed)||(v==="03"&&(s.fx["03"]||{}).abs&&!s.fx["03"].signed);
s.veh[v]={loc:"out",drv:k};tjLog(tjFirst(k)+" left in "+v+" for "+r.to+".",c.late?"Running about "+c.late+" minutes late.":"");tjSave()}
// ---------- the workshop: one man, one job at a time
const TJW={tyre:["Change the trailer tyre",35],abs:["Fix the ABS light and the brake light",40],pal:["Take pallets off",20],once:["Give it a good look over",20]};
function tjMick(v,k,n){const s=TJ.s,last=s.mick.length?s.mick[s.mick.length-1].end:s.t;s.mick.push({v,k,n:n||0,end:Math.floor(Math.max(last,s.t)+TJW[k][1])});tjLog("Workshop: "+(TJW[k][0][0].toLowerCase()+TJW[k][0].slice(1))+" on "+v+".");tjSave()}
function tjMickTick(){const s=TJ.s;while(s.mick.length&&s.mick[0].end<=s.t){const j=s.mick.shift(),x=tjFx(j.v);let l;if(j.k==="tyre"&&j.v==="02"||j.k==="once"&&j.v==="02"&&!x.tyre){x.tyre=1;tjEv("tyre02",1);l="tyreDone";x.rep=1}else if(j.k==="abs"&&j.v==="03"||j.k==="once"&&j.v==="03"&&!x.abs){x.abs=1;l="absDone";x.rep=1}else if(j.k==="pal"){x.off=(x.off||0)+j.n;l="palDone"}else l="nothing";if(j.k==="once"&&l!=="nothing"){tjLog("Mick found a fault on "+j.v+" and fixed it.")}tjRadio(TJM[l]);tjLog("Workshop finished with "+j.v+".");TJ.ui.stop=1}}
// ---------- events. w(): is it time? d(): do it. Every one stops a fast-forward.
const TJX=[
{id:"hello",w:s=>s.t>=330,d:s=>tjTalk("hello",s.did?"b":"a")},
{id:"mk1",w:s=>s.t>=335,d:()=>tjRing("marek1")},
{id:"mk2",w:s=>s.t>=346&&s.f.marek==="wait",d:()=>tjRing("marek2")},
{id:"mkArr",w:s=>s.t>=345&&(!s.f.marek||s.f.marek==="wait")&&s.t>=356&&!TJ.ui.ring&&!TJ.ui.talk,d:s=>{s.f.marek="early";s.c.marek.arr=360}},
{id:"mkSet",w:s=>s.f.marek&&s.f.marek!=="wait"&&s.c.marek.arr>9999,d:s=>{s.c.marek.arr={early:Math.max(360,s.t),"0650":410,"0850":530}[s.f.marek]}},
{id:"ronBack",w:s=>s.c.ron.walk&&s.t>=s.c.ron.walk,d:s=>{const c=s.c.ron;c.walk=0;c.st="wait";c.since=s.t;c.re=1;c.sheet=1;tjEv("tyre02",1);tjFx("02").found=1;tjKnock("ron")}},
{id:"clive1",w:s=>s.t>=445,d:()=>tjRing("clive1",TJ.s.veh["07"]&&TJ.s.veh["07"].loc==="out"?"out":"a")},
{id:"post",w:s=>s.t>=490,d:s=>{if(s.open){s.open.tray=1;TJ.ui.pops={tray:1}}tjRadio(TJP.post);tjSfx("post")}},
{id:"avon",w:s=>{const d=tjDrvOf("gary");return s.f.recall07?0:d&&s.t>=Math.max(d.eta,500)+4},d:s=>{const d=tjDrvOf("gary");tjRing(d.eta<=525?"helenOk":s.f.warned&&d.eta<=575?null:"helenLate");if(s.f.warned&&d.eta>525&&d.eta<=575){s.f.avon="moved";tjLog("Avonmead took the load in the slot you moved.");}}},
{id:"avon0",w:s=>s.t>=545&&!tjDrvOf("gary")&&!s.f.avon,d:()=>tjRing("helenLate")},
{id:"bevWeigh",w:s=>{const c=s.c.bev;return c.st==="out"&&s.t>=c.left+45&&(c.faults.includes("over")||tjRonOk()===null&&s.t>=600)},d:s=>tjRing(s.c.bev.faults.includes("over")?"bevStop":"cleanStop")},
{id:"kylePol",w:s=>s.c.kyle.st==="out"&&s.c.kyle.noC&&s.t>=s.c.kyle.left+48,d:()=>tjRing("kylePol")},
{id:"tired",w:s=>s.c.marek.st==="out"&&s.f.marek==="early"&&s.t>=s.c.marek.left+70,d:()=>tjRing("marekTired")},
{id:"ronDvsa",w:s=>s.c.ron.st==="out"&&s.t>=s.c.ron.left+105,d:s=>{const r=s.c.ron.v;tjRing(s.c.ron.faults.includes("tyre")?"ronStopBad":"ronStopGood");}},
{id:"fake",w:s=>TJ.has("fake")&&!TJ.ui.doc&&!(TJ.ui.ins&&TJ.ui.ins.length),d:s=>{const out=["imran","dean","shaz","kyle","gary","marek"].some(k=>s.c[k].st==="out"&&(s.c[k].faults||[]).includes("fake"));if(out)tjTalk("letter");else s.f.fakeAct="held"}},
{id:"bridge",w:s=>s.c.bev.st==="out"&&s.t>=s.c.bev.back-35&&!s.f.bridge,d:()=>tjRing("bridge")},
{id:"tc",w:s=>s.t>=735&&!s.f.tcDone,d:()=>{if(!TJ.has("lictm")||!TJ.s.f.tcDone)tjTalk("priyaTC")}},
{id:"tom",w:s=>s.t>=810,d:()=>tjRadio(TJP.board)},
{id:"insp",w:s=>s.f.inspect&&s.t>=945,d:s=>{tjFx("09").pmi=1;s.f.insp=1;tjToast("On your tray","Ridgeway's two inspection sheets have come in.","tray");tjSfx("post")}},
{id:"clive2",w:s=>s.t>=990,d:()=>tjTalk("clive2")},
{id:"late",w:s=>s.t>=1050&&s.fired.clive2&&!s.fired.priyaEnd,d:()=>tjToast("Ready when you are","Lock up whenever you're finished.","coat")}];
function tjRonOk(){const c=TJ.s.c.ron;return c.st==="out"?!c.faults.includes("tyre"):null}
// who is carrying the run that started out as k's
function tjDrvOf(k){const s=TJ.s;const d=Object.keys(s.c).find(x=>(s.c[x].run||x)===k);return d&&s.c[d].st!=="home"&&s.c[d].eta?s.c[d]:null}
function tjStep(){const s=TJ.s;if(!s||s.over||s.tut)return;
for(const k in s.c){const c=s.c[k];if(c.st==="home"&&c.arr<=s.t){if(TJR[k].spare&&!c.run){c.st="hold";c.since=s.t;continue}c.st="wait";c.since=s.t;tjKnock(k);TJ.ui.stop=1}tjPaid(k);if(c.st==="out"&&s.t>=c.back){c.st="done";const v=c.v;if(s.veh[v]&&s.veh[v].drv===k)delete s.veh[v];tjLog(tjFirst(k)+" is back in with "+v+".")}
if(c.st==="wait"&&s.t-c.since>25&&!c.nag&&s.t<480){c.nag=1;tjToast(tjFirst(k)+" is getting fed up","At the hatch since "+tjClk(c.since)+".","hatch")}}
tjMickTick();
if(TJ.ui.talk||TJ.ui.ring||TJ.ui.ins&&TJ.ui.ins.length)return;
for(const x of tjXs()){if(s.fired[x.id])continue;if(x.w(s)){s.fired[x.id]=Math.floor(s.t)||1;TJ.ui.stop=1;x.d(s);tjSave();if(TJ.ui.talk||TJ.ui.ring)return}}}
function tjPass(m){const s=TJ.s;if(!s||s.tut)return;for(let i=0;i<m;i++){s.t+=1;tjStep()}tjSave()}
// answering, missing and returning calls
function tjRing(id,n){if(!id)return;TJ.ui.ring={id,n:n||"a",t:TJ.s.t,at:Date.now()};tjSfx("ring");TJ.ui.stop=1;tjPaint()}
function tjMiss(){const r=TJ.ui.ring;if(!r)return;TJ.ui.ring=null;tjSfx("off");const s=TJ.s;if(s.gen&&tjMissG(r)){tjSave();tjPaint();return}if(r.id==="bridge"){s.f.bridge="hit";s.f.bridgeMiss=1;tjLog("Bev rang and nobody answered. She went under the bridge.","");tjToast("Bev has hit the bridge","She rang you, and nobody picked up.","phone")}else if(r.id==="marek1"||r.id==="marek2"){s.f.marek="early"}else s.missed.push([r.id,r.n]);tjSave();tjPaint()}
function tjFlag(f){if(!f)return;const s=TJ.s;for(const k in f){if(k==="clive"||k==="nerve")s.f[k]=(s.f[k]||0)+f[k];else s.f[k]=f[k]}
if(f.fakeAct==="stop"){for(const k in s.c){const c=s.c[k];if(c.st==="out"&&(c.faults||[]).includes("fake")){c.st="parked";c.pk=Math.floor(s.t);s.veh[c.v]={loc:"parked"}}}tjLog("You had the uninspected lorries parked up where they were.")}
if(f.fakeAct==="finish"){for(const k in s.c){const c=s.c[k];if(c.st==="out"&&(c.faults||[]).includes("fake"))c.back=Math.min(c.back,Math.max(c.eta,s.t)+90)}}
if(f.recall07){for(const k in s.c){const c=s.c[k];if(c.st==="out"&&c.v===tjRo("07")){c.back=s.t+Math.min(75,s.t-c.left+5);c.recalled=1;c.eta=99999}}s.f.avon=s.f.avon||"late"}
if(f.marekSafe&&s.c.marek.st==="out"){s.c.marek.st="parked";s.c.marek.pk=Math.floor(s.t);s.veh[s.c.marek.v]={loc:"parked"}}
if(f.stop==="tyre")tjCash(-420,"Roadside tyre call-out for 02");if(f.stop==="over")tjCash(-280,"Overweight lorry stopped on the A419");if(f.kyleStop)tjCash(-600,"Recovering a lorry from the M4");if(f.marekSafe)tjCash(-160,"Relief driver");if(f.avon==="bad")tjCash(-200,"Avonmead's charge for a missed slot");if(f.inspect&&!s.gen)tjCash(-380,"Two safety inspections");
if(f.bridge==="hit"){tjCash(-13000,"The railway's bill for the bridge",1);tjLog("Bev hit the railway bridge at Shaw Road.");}
if(f.kyleStop){s.c.kyle.st="parked";s.c.kyle.pk=Math.floor(s.t);s.veh[s.c.kyle.v]={loc:"parked"}}
if(f.stop==="tyre"&&s.c.ron.st==="out"){s.c.ron.st="parked";s.c.ron.pk=Math.floor(s.t);s.veh[s.c.ron.v]={loc:"parked"}}
if(f.stop==="tyre"||f.stop==="over")s.f.prohib=(s.f.prohib||0)+1;
tjSave()}
// ---------- tomorrow's board
let TJTM=[{k:"a",to:"Avonmouth",cust:"Avonmead Foods",start:285,t:"a"},{k:"b",to:"Exeter",cust:"Bricks, second half",start:360,t:"a"},{k:"c",to:"Cardiff",cust:"Paper",start:390,t:"a"},{k:"d",to:"Reading",cust:"Roof tiles",start:405,t:"r"},{k:"e",to:"Bristol",cust:"Groceries",start:420,t:"r"}];
const TJFIN={imran:950,ron:905,gary:850,kyle:830,dean:760,shaz:845,bev:790,marek:1010};
function tjFin(k){const s=TJ.s,c=s.c[k];if(c.st==="home"||c.st==="wait"||c.st==="hold")return 720;return Math.max(TJFIN[k],c.back&&c.back<9999?Math.round(c.back+20):0,s.f.marekSafe&&k==="marek"?700:0)}
// "" = fine, else the reason it isn't
function tjTomWhy(r,k,v){if(v==="none")return "";if(!k||!v)return "Not filled in yet.";const t=TJ.s;
if(v==="07")return "07 has had no safety inspection since October.";if(v==="04")return "04 has no annual test.";if(v==="01")return "01 has no gearbox in it.";if(v==="06"||v==="10")return v+" is away overnight, and it isn't covered by the licence.";
if(TJV[v].fake&&!(t.fx[v]&&t.fx[v].pmi))return v+" has not had a real inspection since "+(v==="08"||v==="03"||v==="09"?"October":"autumn")+".";
if(v==="02"&&!(t.fx["02"]&&t.fx["02"].tyre))return "02's trailer still has a cut tyre.";if(v==="12"&&t.f.bridge==="hit")return "12 has lost its roof.";
if((TJV[v].t==="a")!==(r.t==="a"))return r.t==="a"?"This load needs an artic.":"This load needs a rigid.";if(k==="kyle"&&r.t==="a")return "Kyle can't drive an artic.";
const rest=1440-tjFin(k)+r.start;if(rest<540)return tjFirst(k)+" would get less than nine hours' rest.";return ""}
// ---------- how the day is judged. ok(): 1 right, 0 missed, null never came up
const tjC=k=>TJ.s.c[k],tjOut=k=>["out","done","parked"].includes(tjC(k).st),tjSent=(k,x)=>tjOut(k)&&(tjC(k).faults||[]).includes(x),tjAnyV=v=>Object.keys(TJ.s.c).find(k=>tjOut(k)&&tjC(k).v===v);
const TJG=[
{a:"h",t:"Marek's rest",l:"breaks",ok:()=>TJ.f("marek")==="0850"||TJ.f("marek")==="0650"?1:0,y:()=>TJ.f("marek")==="0650"?"You gave him nine hours. It's legal, but he can only do that three times between weekly rests.":"He got his full eleven hours before he started.",n:()=>"He finished at 21:50 and was back at work by 06:00. That's eight hours. He needed at least nine, so 06:50 was the earliest."},
{a:"v",t:"Ron's trailer tyre",l:"road",ok:()=>tjSent("ron","tyre")?0:tjOut("ron")||TJ.has("tyre02")||TJ.has("presign")?1:null,y:()=>tjC("ron").st==="out"||tjC("ron").st==="done"?"You didn't accept a check sheet filled in for days that hadn't happened, and the cut tyre came off.":"02 didn't leave with a cut tyre.",n:()=>"His sheet was ticked and signed for the whole week. The tyre had cords showing, and that means an immediate prohibition."},
{a:"v",t:"Lorry 07's missing inspection",l:"road",ok:()=>tjAnyV("07")?(TJ.f("recall07")?null:0):TJ.has("pmi07")?1:null,y:()=>"You kept it in the yard. Six weeks from week 44 is week 50, and there was no sheet.",n:()=>"Its last safety inspection was in week 44. The next was due in week 50. A lorry that's past its inspection date shouldn't be used."},
{a:"v",t:"Lorry 04's annual test",l:"wts",ok:()=>tjAnyV("04")?0:TJ.has("test04")?1:null,y:()=>"Gary offered you 04. You found out that its test had expired.",n:()=>"The test ran out on 31 December. Sitting still all year doesn't help, and nor does \"it's only the eleventh\"."},
{a:"p",t:"Kyle's licence",l:"lic",ok:()=>tjC("kyle").noC?0:tjOut("kyle")||TJ.has("kylec")?1:null,y:()=>"You checked what he's allowed to drive. Category C doesn't cover an artic.",n:()=>"Category C covers a rigid. 05 is an artic, so he needed C+E. The agency's check doesn't replace yours."},
{a:"v",t:"Dean's defect report",l:"road",ok:()=>tjSent("dean","lights")?0:tjOut("dean")||TJ.has("dean03")||TJ.has("rear03")?1:null,y:()=>"You read it, and the lights were fixed before 03 went out.",n:()=>"He reported a brake light and an ABS light on Friday. Nobody signed for a repair, and the lorry went out anyway."},
{a:"v",t:"Bev's tiles",l:"wts",ok:()=>tjSent("bev","over")?0:tjOut("bev")||TJ.has("over12")?1:null,y:()=>"18 pallets made 27,040 kg on a 26,000 kg lorry. You took some off.",n:()=>"18 × 980 kg + 9,400 kg = 27,040 kg. The limit is 26,000 kg. Sixteen pallets is the most it can carry."},
{a:"v",t:"The made-up inspection sheets",l:"road",ok:()=>!TJ.has("fake")?0:["stop","held"].includes(TJ.f("fakeAct"))||Object.keys(TJ.s.c).every(k=>!tjSent(k,"fake"))?1:TJ.f("fakeAct")==="finish"?.5:0,y:()=>"Kennet had stopped coming by 1 December, so the sheets from 14 December couldn't be real. You acted straight away.",n:()=>!TJ.has("fake")?"Four files hold inspection sheets dated 14 December. Kennet stopped working for you on 1 December. Put those two facts together, and four lorries haven't been inspected since the autumn.":TJ.f("fakeAct")==="finish"?"You spotted it. But once you know a lorry hasn't been inspected, the safe answer is to park it, not to finish the drop.":"You spotted it, and then left them running. That's worse than not knowing."},
{a:"v",t:"The railway bridge",l:"bridge",ok:()=>TJ.f("bridge")==="save"?1:TJ.f("bridge")?0:null,y:()=>"The sticker said 12 ft 6 in. The lorry is 13 ft. You stopped Bev in time.",n:()=>"The sticker in the cab was wrong. The file said 3.95 m, which is 13 ft, and the bridge was 12 ft 9 in."},
{a:"c",t:"Getting the work out",l:"dplan",ok:()=>{const n=tjDone();return n[0]>=7?1:n[0]>=5?.5:0},y:()=>`${tjDone()[0]} of the 8 loads got there${tjDone()[1]?`, and ${tjDone()[1]} of them ran late`:" on time"}. Safe and legal still has to move freight.`,n:()=>`Only ${tjDone()[0]} of the 8 loads got there. Stopping everything is safe, but it isn't running a transport office. Fix what's wrong, swap what you can, and get the rest moving.`},
{a:"c",t:"Avonmead's slot",l:"cust",ok:()=>{const a=TJ.f("avon");return a==="ok"||a==="moved"?1:a?0:null},y:()=>TJ.f("avon")==="ok"?"The load was on their door before half past eight.":"You told Helen the truth, and she found you another slot.",n:()=>"The load missed its slot, and Helen heard an excuse, or nothing at all."},
{a:"p",t:"The police letter",l:"incid",ok:()=>{const n=TJ.f("nip"),p=(TJ.s.post.nip||{}).a;if(n==="colin"||p==="colin")return 0;return p==="clive"||n==="clive"||TJ.f("nipClive")?1:TJ.has("nip")?.5:0},y:()=>"The gate log said C.M. It wasn't Colin, because he'd already gone. You wouldn't name the wrong man.",n:()=>TJ.f("nip")==="colin"||(TJ.s.post.nip||{}).a==="colin"?"You named Colin. He'd left twelve days earlier. Naming someone you know wasn't driving is a serious crime, and people have gone to prison for it.":TJ.has("nip")?"You haven't named the wrong person, but the form still needs an answer within 28 days. The gate log tells you who had lorry 10.":"There was a police letter in the post, asking who was driving lorry 10. It has to be answered within 28 days."},
{a:"l",t:"Telling the Traffic Commissioner",l:"olic",ok:()=>TJ.f("tcDone")===2?1:TJ.f("tcDone")?.5:0,y:()=>"You told them that Colin has gone, and asked for a period of grace while you're approved.",n:()=>TJ.f("tcDone")?"You started the form, but parts of it were wrong. Colin left on 23 December, so the 28 days end on 20 January. Ask for a period of grace.":"The licence still names Colin. The commissioner has to be told within 28 days, which is 20 January. Until you're approved, the firm needs a period of grace."},
{a:"l",t:"Twelve lorries on a licence for ten",l:"olic",ok:()=>TJ.f("park2")?1:TJ.has("lic10")?.5:0,y:()=>"You spotted the extra two, and told Clive they come off the road.",n:()=>TJ.has("lic10")?"You spotted it, but nothing was agreed. Two lorries have to stay parked until the licence covers them.":"The licence on the wall says ten. There are twelve hooks on the key board."},
{a:"l",t:"DVSA's request for records",l:"visit",ok:()=>{const a=(TJ.s.post.dvsa||{}).a;return a==="ready"?1:a?0:TJ.has("dvsa")?.5:0},y:()=>"You started on it straight away, and kept the made-up sheets apart instead of sending them as real.",n:()=>{const a=(TJ.s.post.dvsa||{}).a;return a==="send"?"You sent everything, including sheets for inspections that never happened. That's false records going to DVSA with your name on the letter.":a==="wait"?"You left it for later. Fifteen months of records for twelve lorries won't gather themselves, and some of them don't exist.":"DVSA want the records by 25 January. It needed a decision today."}},
{a:"c",t:"Tomorrow's plan",l:"dplan",ok:()=>{const p=tjTomOk();return p===5?1:p>=3?.5:0},y:()=>"Five runs, with legal drivers and legal lorries, or an honest phone call to the customer.",n:()=>{const b=tjTomBad();return b.length?"Not every run works. "+b[0]:"You went home without a plan for the morning."}},
{a:"l",t:"Standing up to Clive",l:"tmsys",ok:()=>TJ.f("cave07")||TJ.f("binned")?0:TJ.f("nerve")>=3?1:TJ.f("nerve")>=1?.5:0,y:()=>"You said no when it mattered, and you had the paperwork to back it up.",n:()=>TJ.f("binned")?"You handed over the made-up sheets. They were your evidence, and DVSA have asked for the records.":TJ.f("cave07")?"He pushed, and you let 07 go. A transport manager has to have real control of the lorries. If you can't say no, you're just a name on a licence.":"He got his way more often than you did. Next time, bring something from the notebook."}];
// loads delivered, and how many of those were late
function tjDone(){const L=Object.values(TJ.s.c).filter(c=>c.st==="done"&&!c.recalled||c.st==="out"&&c.eta<=TJ.s.t||c.st==="parked"&&c.eta<=(c.pk||0));return[L.length,L.filter(c=>c.late>0).length]}
function tjTomOk(){return TJTM.filter(r=>{const x=TJ.s.tom[r.k]||{};return (x.d||x.v==="none")&&x.v&&!tjTomWhy(r,x.d,x.v)}).length}
function tjTomBad(){return TJTM.map(r=>{const x=TJ.s.tom[r.k]||{};return tjTomWhy(r,x.d,x.v)&&(r.to+": "+tjTomWhy(r,x.d,x.v))}).filter(Boolean)}
function tjJudge(){const r=TJG.map(g=>{const o=g.ok();return{g,o}}).filter(x=>x.o!==null);const sc=Math.round(r.reduce((a,x)=>a+x.o,0)/r.length*100);const ar={};r.forEach(x=>{const a=ar[x.g.a]=ar[x.g.a]||[0,0];a[0]+=x.o;a[1]++});return{r,sc,ar}}
// what you find out later: consequences of things you didn't catch
function tjLater(){const o=[],s=TJ.s;const run08=tjAnyV("08");
if(run08&&TJ.f("fakeAct")!=="stop"&&TJ.f("fakeAct")!=="held"&&TJ.f("fakeAct")!=="finish")o.push(["bad","18:05. Imran rings from a lay-by near Newport. There's smoke coming off the back wheels. The brake pads are down to the metal."]);
if(TJ.f("insp"))o.push(["ok","15:45. Ridgeway passed 09. They failed 08: pads down to the metal on the second axle. Imran drove it to work this morning with a clean check sheet, and he did nothing wrong. You can't see that on a walkaround."]);
if(TJ.f("bridge")==="hit")o.push(["bad","The trains stopped for two hours. Network Rail will send the bill, and they'll write to the Traffic Commissioner."]);
if(TJ.f("prohib"))o.push(["bad",(TJ.f("prohib")>1?"Two prohibitions":"A prohibition")+" on your first day. Your DVSA score goes up, and more of your lorries will be stopped."]);
if(TJ.f("kyleStop"))o.push(["bad","05 is still beside the M4. The agency want to know why you gave an artic to a driver with a category C licence."]);
if(TJ.f("marekPush"))o.push(["bad","Marek got home. He told his wife about the rumble strip. He hasn't told you what she said."]);
if(TJ.f("stop")==="clear"&&!TJ.f("prohib"))o.push(["ok","A clear roadside check goes on your DVSA record. It's the first good news on there since the summer."]);
if(TJ.f("harte"))o.push(["ok","Kennet will put it in writing that D. Harte never worked for them."]);
return o}
