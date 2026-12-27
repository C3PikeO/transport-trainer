// Things that go wrong in a real yard. Each one shows in the yard and waits for a decision.
// {d} = the driver, {r} = what the lorry carries. w = who's talking ('d' = the driver of the lorry it happened to)
// option: [what you do, grade g right / o works but costs you / b wrong, effects, what happened, hint]
// effects: c = cost in seconds of income, off = seconds that lorry is off the road, sl = [everything takes this much longer, for this many seconds],
//          hi = seconds the high-sided lorries stay parked, oc = points on the DVSA score, luck = chance a wrong answer costs nothing this time
export const KIT={
 cover:{n:'Breakdown cover',t:'Recovery is paid for, and a broken-down lorry is back in half the time.',c:9e3},
 grit:{n:'Grit store',t:'The yard is gritted before the first lorry moves, so snow doesn\'t slow you down.',c:2.5e4},
 height:{n:'Heights and lorry sat navs',t:'The height in every cab and routes that miss low bridges. No more bridge strikes.',c:2.2e5},
 spill:{n:'Spill kits',t:'Any leak is soaked up on the spot, before it gets near a drain.',c:1.2e6},
 fence:{n:'Fence, lights and cameras',t:'Thieves try somewhere else.',c:9e6}};
export const TRB={
 brk:{n:'Breakdown',kit:'cover',bays:[0,1,2,3,4,5],v:[
  {w:'d',s:'{d} has broken down',q:'Temperature\'s in the red and there\'s steam pouring out of the front.',o:[
    ['Get him recovered','g',{c:22,off:25},'Towed in and fixed. The engine\'s saved.'],
    ['Send Mick out to it','o',{off:75},'Mick got there in the end. It cost you time, not money.'],
    ['Top it up with water, then carry on','b',{off:150,oc:5,luck:.3},'The engine cooked itself on the A34. Now it\'s a proper repair.','Free, no delay']],why:'An overheating engine needs to stop. Driving on turns a hose into a new engine.'},
  {w:'d',s:'{d} has a brake warning',q:'I\'m losing air and the brake light won\'t go out. I\'m in a lay-by.',o:[
    ['Stay there, help\'s coming','g',{c:22,off:25},'It turned out to be a split air line. Fixed, tested and back out.'],
    ['Wait there for Mick','o',{off:75},'Mick found a split air line and fixed it in the lay-by.'],
    ['Bring it home slowly, hazards on','b',{off:120,oc:14},'DVSA pulled him in on the way. Prohibition on the spot, and points on your score.','Free, back sooner']],why:'A lorry with a brake fault doesn\'t move. Lose enough air and the brakes lock on by themselves.'},
  {w:'d',s:'{d} has a blowout',q:'Tyre\'s gone on the motorway. I\'m on the hard shoulder with my jack out.',o:[
    ['Get behind the barrier and wait','g',{c:18,off:22},'New tyre on and nobody hurt.'],
    ['Leave it for the motorway recovery people','o',{off:70},'They towed him to the next services. Slow, but safe.'],
    ['Change it, and be quick','b',{off:110,oc:8},'A police car stopped him before a lorry hit him. That\'s one for your score.','Free, 10 minutes']],why:'Nobody changes a wheel on a hard shoulder. Out of the left-hand door, behind the barrier, and wait.'}]},
 bridge:{n:'Bridge strike',kit:'height',bays:[1,2,3,4],v:[
  {w:'d',s:'{d} has hit a bridge',q:'I\'ve hit a railway bridge, boss. The roof\'s peeled back. What do I do first?',o:[
    ['Ring the number on the bridge plate','g',{c:20,off:45},'The trains were stopped in time and the bridge was checked. The lorry\'s in for a new roof.'],
    ['Back it out and clear the road first','b',{off:130,oc:18},'Bits of roof all over the road, and nobody told the railway. That\'s as bad as it gets.','Clears the road'],
    ['Ring the insurance company\'s helpline','b',{off:90,oc:10},'A train crossed the bridge before anyone checked it. The call to the railway comes first.','They\'ll sort it']],why:'Railway first, so they can stop the trains. Then 999, then you. Don\'t move the lorry.'},
  {w:'d',s:'{d} has hit a bridge',q:'It\'s a road bridge, not a railway one. There\'s no plate on it. Who do I ring?',o:[
    ['999','g',{c:20,off:45},'The police closed the road until the bridge was checked.'],
    ['Nobody, it\'s only a scrape','b',{off:130,oc:18},'Someone filmed it. Not reporting it is worse than the strike.','Saves the bother'],
    ['The council, on Monday','b',{off:90,oc:10},'It could have come down before Monday.','No rush']],why:'No plate means ring 999. Any damaged bridge could be unsafe for whoever comes next.'}]},
 snow:{n:'Snow',kit:'grit',all:1,v:[
  {w:'priya',s:'It\'s snowing',q:'It\'s settling. The yard\'s like glass and the first lorries are due out.',o:[
    ['Grit the yard, then go','g',{c:18,sl:[1.25,45]},'Gritted and salted. Everyone got out in one piece.'],
    ['Send them out slowly','o',{sl:[1.55,90]},'Slow going, but nobody got hurt.'],
    ['Normal times, please','b',{sl:[1.55,90],off:90,oc:4,luck:.25},'{d} slid into the gate before he got to the road.','No delay']],why:'Yards are where most people slip and most lorries slide. Grit first, then give everyone more time.'},
  {w:'ron',s:'It\'s snowing',q:'Blizzard on the high road. They\'re telling lorries to stay off it.',o:[
    ['Go round by the low road','g',{c:10,sl:[1.35,55]},'Longer way round, but they kept moving.'],
    ['Wait for the snowplough','o',{sl:[1.7,75]},'The plough came through after an hour.'],
    ['Risk the high road','b',{sl:[1.6,80],off:110,oc:4,luck:.2},'{d} got stuck on the hill until a tractor pulled him out.','Shortest way']],why:'A stuck lorry shuts the road for everyone, gritters included.'}]},
 wind:{n:'High winds',all:1,need:s=>s.r[2].l&&s.r[2].d,v:[
  {w:'shaz',s:'Gale warning',q:'Gusts of 60 on the bridge and I\'m going out empty. It\'s shut to high-sided lorries.',o:[
    ['Park the high ones for now','g',{hi:35},'They sat it out for a bit. All still the right way up.'],
    ['Send them the long way round','o',{c:14,sl:[1.4,60]},'More miles and more diesel, but it worked.'],
    ['It\'s only wind. Go','b',{off:140,oc:8,luck:.2},'{d}\'s lorry went over on its side. He\'s all right. The lorry isn\'t.','No delay']],why:'An empty high-sided lorry is the easiest to blow over. If the bridge is shut to them, they wait.'}]},
 sick:{n:'Off sick',bays:[0,1,2,3,4,5],v:[
  {w:'d',s:'{d} is ill',q:'Been up all night being sick, boss. I can hardly stand up.',o:[
    ['Go home. I\'ll get cover','g',{c:20,off:12},'You checked his licence, his tacho card and his CPC, then gave him the keys.'],
    ['Go home. The lorry can wait','o',{off:70},'Nobody drove it today. It costs you the runs, but nothing else.'],
    ['Could you just manage the first one?','b',{off:130,oc:6},'He pulled over halfway, too ill to go on. You knew before he left.','No delay']],why:'If you know a driver isn\'t fit and you send them, it\'s on you as well as them.'},
  {w:'priya',x:1,s:'{d} hasn\'t come in',q:'{d} rang in sick. {x} says he\'ll do both shifts, his and {d}\'s.',o:[
    ['No. Get an agency driver','g',{c:20,off:12},'Checked, briefed and out of the gate.'],
    ['No. Leave it parked today','o',{off:70},'You lost a day on one lorry. {x} got his rest.'],
    ['Good lad, {x}. Get yourself a coffee','b',{off:60,oc:12},'14 hours\' driving, all on his card. DVSA found it in a minute.','Free, no delay']],why:'Two shifts is far over the daily limit, and it leaves no time for his 11 hours\' rest.'}]},
 spill:{n:'Diesel spill',kit:'spill',yard:1,v:[
  {w:'mick',s:'Diesel on the yard',q:'Someone\'s overfilled. There\'s diesel all over and it\'s running for the drain.',o:[
    ['Block the drain, soak it up','g',{c:12,sl:[1.15,25]},'Drain covered, granules down, all swept up.'],
    ['Close the yard and call a firm in','o',{c:30,sl:[1.4,40]},'They did a proper job and sent a proper bill.'],
    ['Hose it away while it\'s still wet','b',{c:70,oc:8},'It went straight into the river. The Environment Agency want a word, and a cheque.','Free, 5 minutes']],why:'Yard drains often run straight to a river. If it does get in, ring the pollution hotline: 0800 80 70 60.'}]},
 boxes:{n:'Dropped pallet',bays:[0,1,2,3,4,5],tap:1,v:[
  {w:'dean',s:'Pallet\'s gone over',q:'It wasn\'t wrapped and it\'s gone all over the yard. Tap the boxes to pick them up.',why:'Wrapped, stacked square and strapped. It takes two minutes and saves an hour.'}]},
 road:{n:'Road closed',all:1,v:[
  {w:'priya',s:'The motorway\'s shut',q:'Crash on the M4, both ways. Everything we\'ve got is heading for it.',o:[
    ['Send them on the lorry route','g',{c:12,sl:[1.2,55]},'Extra miles, but they stayed on roads that fit.'],
    ['Wait for it to open','o',{sl:[1.5,75]},'It opened in the end.'],
    ['Let them cut through the villages','b',{sl:[1.45,75],oc:7,luck:.2},'There\'s a 7.5 tonne limit through there. Someone sent the council your number plates.','Quickest way']],why:'Weight limits on village roads are there day and night. A diversion has to be one your lorry can use.'},
  {w:'d',s:'{d}\'s running out of hours',q:'Stuck behind a crash and I\'m on 4 hours 20. There\'s a lay-by just ahead. The depot\'s 50 minutes.',o:[
    ['Pull in and take your 45','g',{off:20},'Break done, card clean, and he\'s home in time for tea.'],
    ['Send another driver out to him','o',{c:20,off:5},'It worked, but you paid two drivers to move one lorry.'],
    ['You\'re nearly here. Keep going','b',{oc:12,luck:.15},'40 minutes over, on his record for a year.','No delay']],why:'He can only run over to reach a safe place to stop, and he\'s got one right there.'}]},
 theft:{n:'Break-in',kit:'fence',bays:[1,2,3,4,5],v:[
  {w:'priya',s:'Somebody\'s been in',q:'The lock\'s cut on {d}\'s lorry and half the load has gone.',o:[
    ['Ring the police, then the customer','g',{c:15,off:30},'Crime number, photos and an honest phone call. The customer\'s staying with you.'],
    ['Pay for the load yourself','o',{c:45,off:10},'It\'s gone away, but that was a lot of money.'],
    ['Deliver what\'s left and say nothing','b',{off:60,oc:6},'They counted it. Now they think it was you.','No delay']],why:'Tell the customer before they find out. Most policies want to hear quickly as well.'}]}};
export const VISIT={n:'DVSA visit',w:'officer',s:'DVSA are here',q:'Your score\'s in the red, so we\'d like to go through your records. Three questions.'};
export const INQ={n:'Public inquiry',w:'tc',s:'Public inquiry',q:'I\'ve read DVSA\'s report. Three questions, and then I\'ll decide what happens to your licence.'};
