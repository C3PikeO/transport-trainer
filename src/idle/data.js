import {MORE} from './cards2.js';
// Runs, people, yards, goals and the cards that come up. Facts are UK rules, all taught in the trainer.
export const RUNS=[
 {k:'parcel',n:'Parcels',s:'Parcels',d:'kyle',dn:'Kyle',t:7,rev:3.5,c0:4,cf:1.1,tier:0},
 {k:'flat',n:'Bricks',s:'Bricks',d:'ron',dn:'Ron',t:11,rev:37,c0:120,cf:1.14,tier:0},
 {k:'box',n:'Groceries',s:'Groceries',d:'dean',dn:'Dean',t:15,rev:300,c0:2200,cf:1.14,tier:0},
 {k:'fridge',n:'Chilled food',s:'Chilled',d:'gary',dn:'Gary',t:21,rev:3300,c0:38000,cf:1.135,tier:1},
 {k:'cont',n:'Containers',s:'Containers',d:'shaz',dn:'Shaz',t:29,rev:35500,c0:520000,cf:1.13,tier:1},
 {k:'tank',n:'Fuel tanker',s:'Fuel',d:'imran',dn:'Imran',t:40,rev:420000,c0:9e6,cf:1.125,tier:2}];
export const DRV=[60,1400,20000,1.8e5,2.2e6,4e7];
export const STEPS=[10,25,50,75,100,150,200,250,300,400,500];
export const LOOK=[10,25,50,100];                      // levels where the lorry gets a new look
export const YARDS=[{n:'Muddy yard',c:0},{n:'Concrete yard',c:28000},{n:'Proper depot',c:6.5e6}];
export const CREW={mick:{n:'Mick',r:'Fitter',c:6000,t:'Inspects every lorry on time, so none get parked up.'},priya:{n:'Priya',r:'Night desk',c:9e4,t:'Keeps the yard earning for 10 hours while you\'re away, not 2.'}};
export const SITES=[{n:'Marlpit',sky:'day'},{n:'Kennet Vale',sky:'eve'},{n:'Harte Docks',sky:'night'}];
// [face, mood, who, text, right, [wrong,wrong], why]
export const CARDS=[
 ['officer','DVSA stop','How long can your driver drive before a 45-minute break?','4 hours 30 minutes',['5 hours 30 minutes','6 hours'],'4 hours 30 of driving, then a 45-minute break.'],
 ['officer','DVSA stop','The daily driving limit is 9 hours. How often can it go up to 10?','Twice a week',['Every day','Once a month'],'Two 10-hour days a week, and no more.'],
 ['officer','DVSA stop','How long do you keep your drivers\' defect reports?','15 months',['3 weeks','6 months'],'Reports with a defect, and the repair record, are kept for 15 months.'],
 ['officer','DVSA stop','What\'s the most a driver can drive in one week?','56 hours',['48 hours','70 hours'],'56 hours in a week, and 90 across any two weeks in a row.'],
 ['officer','DVSA stop','And across any two weeks in a row?','90 hours',['112 hours','100 hours'],'It\'s 90, not double 56. A 56-hour week leaves 34 for the next.'],
 ['officer','DVSA stop','How often must you download a driver\'s card?','At least every 28 days',['Once every 90 days','Once a year'],'Driver cards every 28 days. The lorry\'s own unit is every 90.'],
 ['officer','DVSA stop','Your driver splits the 45-minute break in two. Which way round?','15 minutes, then 30',['30 minutes, then 15','20 minutes, then 25'],'At least 15 first, then at least 30. The order matters.'],
 ['officer','DVSA stop','What\'s a normal daily rest?','11 hours',['8 hours','10 hours'],'11 hours. It can drop to 9, but only 3 times between weekly rests.'],
 ['officer','DVSA stop','How long is a full weekly rest?','45 hours',['24 hours','36 hours'],'45 hours. 24 is a reduced one, and the time has to be paid back.'],
 ['officer','DVSA stop','How much training keeps a Driver CPC card going?','35 hours every 5 years',['7 hours every 5 years','35 hours every year'],'35 hours in each 5-year period. No card, no driving for a living.'],
 ['officer','DVSA stop','What can a 6-axle artic weigh, fully loaded?','44 tonnes',['38 tonnes','50 tonnes'],'44 tonnes is the limit on 6 axles, if the lorry\'s plate allows it.'],
 ['tc','Traffic Commissioner','Your transport manager has left. How long have you got to tell me?','28 days',['3 months','Until the licence renewal'],'Changes like this must be reported within 28 days.'],
 ['kyle','Kyle','I\'ve done my walkaround check, boss. From the cab. With a brew.','Get out and walk round it',['Fair enough, it\'s raining','Do it when you get back'],'The check is done on foot, before the lorry goes on the road.'],
 ['kyle','Kyle','The bridge says 12 foot 9. My cab says 13 foot. I reckon it\'ll go.','Stop. Find another way',['Go through slowly','Let some air out of the tyres'],'If your height is more than the sign, you don\'t fit.'],
 ['bev','Bev','They want 2 more pallets on. I\'m at 25.9 tonnes and my limit is 26.','No, leave them behind',['Squeeze one on','Load them over the front axle'],'A pallet is far more than 100 kg. Overloading is on you and the driver.'],
 ['dean','Dean','There\'s an orange light on the dash. It\'s probably nothing.','Report it. Mick checks it first',['Put some tape over it','See if it goes off by Bristol'],'A fault gets reported and looked at before the lorry leaves.'],
 ['gary','Gary','You rang while I was driving, boss. Shall I just pick up next time?','Never. Park up, then ring me',['Yes, but be quick','Only on the motorway'],'Holding a phone at the wheel is 6 points and a £200 fine.'],
 ['marek','Marek','I finished at ten to ten last night. Can I start at five?','No, you need at least 9 hours off',['Yes, if you feel fine','Yes, with a long break later'],'9 hours is the shortest daily rest. That makes it 06:50 at the earliest.'],
 ['shaz','Shaz','It\'s a heavy load, it won\'t slide. Do I need the straps?','Yes, strap every load',['No, the weight holds it','Only if it\'s windy'],'Heavy loads shift too. Brake hard and an unstrapped one keeps going.'],
 ['imran','Imran','I\'ve lost my tacho card. Am I off the road?','Use printouts and order a new one today',['Use Ron\'s card for now','Just write it down when you\'re back'],'You can drive for up to 15 days on printouts. Never on someone else\'s card.'],
 ['clive','Clive','That inspection we missed. Just write last month\'s date on the sheet.','No. We do a real one',['Fine, just this once','Get Mick to sign it'],'False records can cost the licence and end your career.'],
 ['tyler','Tyler','My mate says he\'ll lend us his operator licence disc. Handy, eh?','No. Discs can\'t be lent',['Great, how much?','Only for the weekend'],'Lending a licence is illegal. Both firms could lose theirs.'],
 ['mick','Mick','Tyre\'s got cords showing. You want it back out today?','Not until there\'s a new tyre on',['One more run, then change it','Swap it to the back'],'Cords showing means the lorry is stopped on the spot, and the driver can get points.'],
 ['officer','DVSA stop','What does a driver do first thing, before pulling away?','A walkaround check',['Warm up the engine','Ring the customer'],'Every day, before the first journey. Write down any faults.'],
 ...MORE
];
export const GOALS=[
 {t:'Send the van out 3 times',f:s=>s.n.sent,g:3},{t:'Get Parcels to level 5',f:s=>s.r[0].l,g:5},{t:'Hire Kyle to drive for you',f:s=>s.r[0].d,g:1,go:'team'},{t:'Open bay 2',f:s=>s.r[1].l?1:0,g:1},
 {t:'Get Parcels to level 10',f:s=>s.r[0].l,g:10},{t:'Get a lorry inspected',f:s=>s.n.insp||s.mick,g:1},{t:'Hire Ron',f:s=>s.r[1].d,g:1,go:'team'},{t:'Take a contract',f:s=>s.n.con+(s.con?1:0),g:1,go:'jobs'},{t:'Answer someone in your yard',f:s=>s.n.right+s.n.wrong,g:1},
 {t:'Get Bricks to level 10',f:s=>s.r[1].l,g:10},{t:'Open bay 3',f:s=>s.r[2].l?1:0,g:1},{t:'Hire Mick the fitter',f:s=>s.mick,g:1,go:'team'},{t:'Tap ×1 to buy more levels at once',f:s=>s.n.buy||0,g:1},{t:'Sort out trouble in the yard',f:s=>s.n.tb||0,g:1},{t:'Get Parcels to level 25',f:s=>s.r[0].l,g:25},{t:'Concrete the yard',f:s=>s.tier,g:1,go:'yard'},
 {t:'Open bay 4',f:s=>s.r[3].l?1:0,g:1},{t:'Get 5 answers right',f:s=>s.n.right,g:5},{t:'Hire Dean',f:s=>s.r[2].d,g:1,go:'team'},{t:'Swap two drivers over',f:s=>s.n.swap,g:1,go:'team'},{t:'Get Groceries to level 25',f:s=>s.r[2].l,g:25},{t:'Hire Priya for the night desk',f:s=>s.priya,g:1,go:'team'},
 {t:'Finish 5 contracts',f:s=>s.n.con,g:5,go:'jobs'},{t:'Buy some kit for the yard',f:s=>Object.keys(s.kit||{}).length,g:1,go:'yard'},{t:'Open bay 5',f:s=>s.r[4].l?1:0,g:1},{t:'Get Chilled to level 25',f:s=>s.r[3].l,g:25},{t:'Hire Shaz',f:s=>s.r[4].d,g:1,go:'team'},{t:'Build a proper depot',f:s=>s.tier,g:2,go:'yard'},{t:'Get 10 answers right',f:s=>s.n.right,g:10},{t:'Open bay 6',f:s=>s.r[5].l?1:0,g:1},{t:'Hire Imran',f:s=>s.r[5].d,g:1,go:'team'},{t:'Get every lorry to level 25',f:s=>s.r.filter(r=>r.l>=25).length,g:6},{t:'Sell up and start a bigger yard',f:s=>0,g:1,go:'yard'}];

// The drivers. sp = quick, ca = careful, both 1 to 5. lic: C drives bays 1 to 3, CE anything. adr: allowed on the fuel tanker.
export const DR=[
 {k:'kyle',n:'Kyle',sp:5,ca:1,lic:'C',p:'Quick, but DVSA stop him a lot'},
 {k:'ron',n:'Ron',sp:1,ca:5,lic:'CE',p:'Slow and spotless'},
 {k:'dean',n:'Dean',sp:3,ca:4,lic:'CE',p:'Reports every fault'},
 {k:'gary',n:'Gary',sp:4,ca:2,lic:'CE',p:'Customers love him: double trust',tr:2},
 {k:'shaz',n:'Shaz',sp:4,ca:4,lic:'CE',p:'Quick and tidy'},
 {k:'imran',n:'Imran',sp:3,ca:5,lic:'CE',adr:1,p:'Never late, whatever happens',ot:1},
 {k:'bev',n:'Bev',sp:3,ca:3,lic:'CE',p:'Gets 20% more for every contract',pay:1.2,need:4},
 {k:'marek',n:'Marek',sp:5,ca:3,lic:'CE',adr:1,p:'Overnight jobs pay half as much again',nt:1.5,need:10}];
export const CUST=['Avonmead Foods','Kennet Builders','Brightwater Stores','Severn Steel','Ridgeway Farms','Portway Freight'];
// [what it is, which kinds of job, which bays can carry it, customer]
export const LOADS=[
 ['Online orders','safe rush',[0,2],2],['Flat-pack furniture','safe',[0,2],2],['Machine parts','risky rush',[0,1],3],['Roof tiles','safe risky',[1],1],['Steel beams','risky',[1,4],3],['Scaffolding','safe risky',[1],1],
 ['Hospital supplies','rush',[0,2,3],2],['Bottled water','safe',[2,3],0],['Fresh milk','rush',[2,3],4],['Frozen chips','safe risky',[3],0],['Christmas turkeys','rush risky',[2,3],4],['Festival staging','rush risky',[0,1,4],5],
 ['Shipping containers','safe risky',[4],5],['Paper reels','safe',[2,4],5],['Heating oil','risky rush',[5],4],['Aviation fuel','risky',[5],5],['Vegetables','safe rush',[0,1,2,3],4],['Paving slabs','safe rush',[0,1],1]];
// miles by road, one way, from Wiltshire, rounded
export const PLACES=['Glasgow','Leeds','Hull','Norwich','Dover','Plymouth','Holyhead','Carlisle','Derby','Preston','Lincoln','Cardiff'];
export const MILES={Glasgow:380,Leeds:210,Hull:220,Norwich:220,Dover:180,Plymouth:140,Holyhead:230,Carlisle:290,Derby:130,Preston:200,Lincoln:180,Cardiff:60};
export const TONNES=[3,14,15,24,26,28];   // what each bay's lorry can carry
// secs = how many seconds of the whole yard's earnings it pays. gap = seconds until the next jobs. st = [where a stop can happen, how likely]
export const KIND={
 safe:{n:'Safe',d:'Steady money, double trust, and more work sooner.',D:90,secs:90,gap:40,st:[[.5,.2]]},
 risky:{n:'Risky',d:'Heavy load on a busy road. DVSA will be interested.',D:135,secs:228,gap:110,st:[[.3,.8],[.65,.7]]},
 rush:{n:'Rush',d:'Late means less than half the money.',D:95,lim:98,secs:132,gap:75,st:[[.5,.5]]}};
