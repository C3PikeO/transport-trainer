// ===== Load it, the sums (Mitchell, 31 Dec 2026: "does the loading have a bit of variety?" -> "yes build all 5"). No drawing in here, so tools/job/test/loads.py can work every deal out again =====
// A deal = a lorry (HLT) + what goes on it (HLG) + the job (full, fix, late, over, after) + the grip (HLU) + where it happens. HLSC lists the ones that make sense together.
// DVSA, Securing loads on HGVs and goods vehicles: all the weight forwards, half of it sideways and backwards (part 2); 0.2 unless the grip's been tested or certified (part 2); certified mats 0.6, never on their own (part 4);
// against the headboard or within 30 cm (part 4); gaps blocked when a load gets smaller (part 5); roll cages: brakes on, a strap or bar every 3 rows and one at the very back (part 6); metal: chains first, straps kept off sharp edges (part 6);
// long timber: usually 3 straps rather than 2 (part 6); a load that isn't stable can't be made safe with straps alone, so it needs a frame (part 6).
// ---------- the lorries. e = what each end weighs empty, m = the plate: front, back, all of it. wb = front axle to the middle of the back axles, h = front axle to headboard, L = length of the bed (all in metres), s = how far it may lean, in kg
// The artic is worked out about the kingpin: the front figure is what the trailer puts on the tractor, and 8,500 kg of tractor counts towards the 44 tonnes. Every overhang is inside the legal 60% of the wheelbase
const HLT={
r7:{n:"7.5-tonner",A:"Front axle",B:"Back axle",e:[2500,1800],m:[3200,5500,7500],wb:4.3,h:.75,L:6.1,s:400,min:.25,tr:0},
r18:{n:"18-tonner",A:"Front axle",B:"Back axle",e:[4300,3200],m:[7100,11500,18000],wb:5.8,h:1.1,L:7.2,s:800,min:.25,tr:0},
r26:{n:"26-tonner",A:"Front axle",B:"Back axles",e:[5400,5600],m:[8000,19000,26000],wb:6.4,h:1.38,L:8.4,s:1000,min:.25,tr:0},
art:{n:"Artic",A:"On the tractor",B:"Trailer axles",e:[1600,5400],m:[12000,24000,44000],wb:7.7,h:-1.6,L:13.6,s:1500,min:.2,tr:8500}};
// ---------- what goes on: p = how much bed one row takes. how = what holds it (strap, chain or bar). mn = fewest per row
const HLG={pal:{p:1.2,how:"strap",mn:1,u:"pallet"},cage:{p:.88,how:"bar",mn:0,u:"pair of cages",us:"pairs of cages"},dbl:{p:2.4,how:"strap",mn:1,u:"block"},timb:{p:2.4,how:"strap",mn:3,u:"pack"},steel:{p:2.4,how:"chain",mn:2,u:"bundle"}};
// name, lightest, heaviest, how high it stands on the bed
const HLK={box:["Boxes",300,650,1.12],wrap:["Drinks",600,1000,1.28],drum:["Drums",800,1000,1.08],sack:["Sacks",900,1200,.98],brick:["Bricks",1200,1500,1.18],mach:["Machine",1600,1900,1.3],
light:["Boxes",150,400,1.12],bag:["Big bags",900,1100,1.15],tall:["Tall crate",700,1100,1.75],cage:["Roll cages",300,800,1.7],
dbox:["Boxes",600,1300,1.12],dwrap:["Drinks",1200,2000,1.28],dsack:["Sacks",1800,2400,.98],dbrick:["Bricks",2400,3000,1.18],
timb:["Timber",900,1600,.95],ply:["Boards",1200,2000,.8],beam:["Steel beams",1800,2600,.6],bars:["Steel bars",1100,2200,.5],tube:["Steel tube",600,1100,.62]},HLH=Object.fromEntries(Object.entries(HLK).map(([k,x])=>[k,x[3]]));
// ---------- the grip. A strap over the top adds 2 x grip x its tension (STF). Sideways and backwards half the weight has to be held; the bed holds the grip's share of it and the straps hold the rest
const hlHold=(mu,stf)=>Math.floor(2*mu*stf/(.5-mu)/10+1e-6)*10,HLS=[[350,1050],[400,1200],[500,1500]];
const HLU={dry:{mu:.3,stf:[350,400,500]},wet:{mu:.3,stf:[400,500]},unt:{mu:.2,stf:[400,500]},timb:{mu:.2,stf:[400,500]},chain:{mu:.2,stf:[1000,1500]},prot:{mu:.2,stf:[500]},bar:{mu:0,stf:[0]}};
const /* the figure on the screen is rounded down to 10 kg. The real one decides what's enough; one more, because of the rounding, isn't counted as too many (sh) */hlNeed=(w,x,sh)=>x.mat?Math.max(1,x.mn||1):Math.max(x.mn||1,Math.ceil(w/(sh||!x.mu?x.st[1]:2*x.mu*x.st[0]/(.5-x.mu))-1e-6));
// bars: never more than 3 rows between one and the next, and one behind the last row
const hlBars=n=>Math.ceil(n/3),hlBarBad=(R,S)=>{let c=0;for(let i=0;i<R.length;i++){c++;if(S[R[i].r])c=0;else if(c>=3)return i}return c?R.length-1:-1};
// ---------- the axles
const HL0={T:HLT.r26,G:HLG.pal},HLX=(r,c=HL0)=>c.T.h+.02+c.G.p*(r+.5),hlRows=c=>Math.floor(c.T.L/c.G.p+.001);
const hlAx=(P,c=HL0)=>{const T=c.T;let f=T.e[0],t=T.e[0]+T.e[1],l=0;for(const p of P)if(p.r>=0){f+=p.w*(T.wb-HLX(p.r,c))/T.wb;t+=p.w;l+=p.c?p.w:-p.w}return{f:Math.round(f/10)*10,b:Math.round((t-f)/10)*10,t,l,g:t+T.tr}};
const hlKg=n=>n.toLocaleString("en-GB"),hlOn=P=>P.filter(p=>p.r>=0);
// what's wrong with this layout, worst first. null = right. bk = the row a timber block is fitted in front of
// If the headboard position would overload an axle, further back is fine with the gap blocked, which moves the headboard back (Mitchell, 30 Dec 2026: "I would have done it in the middle of the bed on the axle")
function hlBad(P0,bk,c=HL0){const P=hlOn(P0),T=c.T,art=T===HLT.art,A=hlAx(P,c),k=Math.min(...P.map(p=>p.r)),fw=T===HLT.art?"the tractor":"the front axle";if(!P.length)return["gap","There's nothing on it."];
for(const s of[0,1]){const C=P.filter(p=>p.c===s).sort((a,b)=>a.r-b.r);for(let i=0;i<C.length;i++)if(C[i].r!==i+k)return["gap",i||k?"There's a gap in the load. Under braking, everything behind it slides forward.":"Get it tight against the headboard, at the front. A gap there lets the whole load slide."];for(let i=1;i<C.length;i++)if(C[i].d>C[i-1].d)return["drop",`Drop ${C[i-1].d} is stuck behind drop ${C[i].d}. The first drop has to be nearest the doors.`]}
if(A.g>T.m[2])return["gross",`It's ${hlKg(A.g-T.m[2])} kg over ${T.m[2]/1000} tonnes altogether.`];
if(Math.abs(A.l)>T.s)return["side",`It leans to the ${A.l>0?"right":"left"}: ${hlKg(Math.abs(A.l))} kg more on that side. This yard allows ${hlKg(T.s)} kg.`];
if(A.f>T.m[0])return["front",art?`It's ${hlKg(A.f-T.m[0])} kg too heavy on the tractor. Move some weight back.`:`The front axle is ${hlKg(A.f-T.m[0])} kg over. Move some weight back.`];
if(A.b>T.m[1])return["back",`${T.B==="Back axle"?"The back axle is":`The ${T.B.toLowerCase()} are`} ${hlKg(A.b-T.m[1])} kg over. Move some weight forward.`];
/* taking a drop off the back lets the front down: it has to be legal all the way round */for(let j=1,m=Math.max(...P.map(p=>p.d));j<m;j++){const Q=P.filter(p=>p.d>j);if(Q.length===P.length)continue;const Z=hlAx(Q,c);if(Z.f>T.m[0])return["later",`It's legal now, but once drop ${j} comes off, ${fw} is ${hlKg(Z.f-T.m[0])} kg over. Keep the heavy ones further back.`]}
if(A.f<A.t*T.min)return["light",art?"There's not enough weight on the tractor, so its wheels lose their grip. Move some forward.":"There's not enough weight on the front wheels to steer. Move some weight forward."];
if(k&&bk!==k)return hlBad(P.map(p=>({...p,r:p.r-k})),0,c)?["block","Good for the axles, but there's a gap at the front. Strap timbers across the bed to block it, so it can't slide forward."]:["slide","The axles would be fine with it right against the headboard, so that's where it goes. Nothing stops it sliding forward better."];return null}
// ---------- finding a right answer
const hlTry=(P,c=HL0,k=0,z=0)=>{/* z: 0 any order, 1 light ones first, -1 heavy ones first */const N=hlRows(c)-k,Q=P.map(p=>({...p,z:Math.random()*(z?700:1)+z*p.w})).sort((a,b)=>b.d-a.d||a.z-b.z),n=[0,0],W=[0,0];for(const[i,p]of Q.entries()){const q=Q[i+1],lt=W[0]<W[1]?0:1;p.c=n[0]===n[1]?z&&Math.random()<.8?(!q||p.w>=q.w?lt:1-lt):+(Math.random()<.5):n[0]<n[1]?0:1;if(n[p.c]>=N)p.c=1-p.c;p.r=k+n[p.c]++;W[p.c]+=p.w}return Q},
hlFits=(P,c)=>P.length<=2*hlRows(c),hlEasy=(P,c=HL0)=>{let k=0;for(let i=0;i<500&&k<6&&(k||i<170);i++)if(!hlBad(hlTry(P,c),0,c))k++;return k};
function hlSolve(P,c=HL0,n=4000){if(!hlFits(P,c))return null;for(let z=0;z<n;z++){const Q=hlTry(P,c,0,z%3-1);if(!hlBad(Q,0,c))return Q}return null}
// the same, but standing back from the headboard with the gap blocked
function hlSolveBk(P,c,n=3000){const m=hlRows(c)-Math.ceil(P.length/2);for(let z=0;z<n&&m>0;z++){const k=1+z%m,Q=hlTry(P,c,k,(z>>1)%3-1);if(!hlBad(Q,k,c))return Q}return null}
const hlAny=(P,c)=>hlSolve(P,c)||hlSolveBk(P,c);
const hlW=(P,c)=>P.reduce((a,p)=>a+p.w,c.T.e[0]+c.T.e[1]+c.T.tr);
// nudge the weights, inside what each thing can weigh, until the whole lorry weighs this much
function hlTune(P,c,to){for(let i=0;i<900&&hlW(P,c)!==to;i++){const p=hgP(P),d=Math.sign(to-hlW(P,c))*50,k=HLK[p.k];if(p.w+d>=k[1]&&p.w+d<=k[2])p.w+=d}return hlW(P,c)===to}
// ---------- the deals. l = from which level, u = grip, pl = place, ks = what's on it, n = how many (low, high), dr = drops, q = a decision before you start
const HLSC=[
{id:"full26",l:1,t:"r26",g:"pal",j:"full",u:"dry",pl:"dock"},
{id:"small",l:1,t:"r7",g:"pal",j:"full",u:"dry",pl:"yard",ks:["light","box","wrap"],n:[4,6],dr:2},
{id:"farm18",l:1,t:"r18",g:"pal",j:"full",u:"dry",pl:"farm",ks:["bag","sack","box"],n:[4,8],dr:2},
{id:"cages",l:2,t:"r18",g:"cage",j:"full",u:"bar",pl:"dock",ks:["cage"],n:[8,12],dr:2},
{id:"fix26",l:2,t:"r26",g:"pal",j:"fix",u:"dry",pl:"yard",n:[6,8],dr:2},
{id:"late26",l:2,t:"r26",g:"pal",j:"late",u:"dry",pl:"dock",ks:["wrap","sack","drum","brick"],n:[8,12],dr:2},
{id:"wet26",l:3,t:"r26",g:"pal",j:"full",u:"wet",pl:"night",ks:["box","wrap","drum","sack"],n:[6,8],dr:2,q:"wet"},
{id:"tall18",l:3,t:"r18",g:"pal",j:"full",u:"dry",pl:"yard",ks:["box","wrap","sack"],n:[6,8],dr:2,q:"tall"},
{id:"timb26",l:3,t:"r26",g:"timb",j:"full",u:"timb",pl:"works",ks:["timb","ply"],n:[4,6],dr:2},
{id:"after26",l:3,t:"r26",g:"pal",j:"after",u:"dry",pl:"farm",ks:["brick","mach","sack","bag"],n:[4,6]},
{id:"half26",l:4,t:"r26",g:"pal",j:"half",u:"dry",pl:"works",ks:["brick","mach","brick"],n:[4,6]},
{id:"art",l:4,t:"art",g:"dbl",j:"full",u:"dry",pl:"dock",ks:["dbox","dwrap","dsack"],n:[6,10],dr:3},
{id:"over18",l:4,t:"r18",g:"pal",j:"over",u:"dry",pl:"yard",ks:["sack","bag","wrap","brick"],n:[9,12],dr:2},
{id:"steel",l:4,t:"r26",g:"steel",j:"full",u:"chain",pl:"works",ks:["beam","bars"],n:[4,5],dr:2,q:"steel"},
{id:"late7",l:4,t:"r7",g:"pal",j:"late",u:"dry",pl:"farm",ks:["light","box","wrap"],n:[5,7],dr:2},
{id:"unt26",l:5,t:"r26",g:"pal",j:"full",u:"unt",pl:"works",ks:["box","wrap","drum","sack"],n:[6,8],dr:2},
{id:"cage26",l:5,t:"r26",g:"cage",j:"fix",u:"bar",pl:"night",ks:["cage"],n:[10,14],dr:3},
{id:"fixart",l:5,t:"art",g:"dbl",j:"fix",u:"dry",pl:"night",ks:["dbox","dwrap","dsack","dbrick"],n:[8,10],dr:3},
{id:"tube18",l:5,t:"r18",g:"steel",j:"full",u:"prot",pl:"works",ks:["tube"],n:[4,6],dr:2,q:"prot"},
{id:"artst",l:6,t:"art",g:"steel",j:"full",u:"chain",pl:"works",ks:["beam","bars"],n:[7,10],dr:2,q:"steel"},
{id:"over26",l:6,t:"r26",g:"pal",j:"over",u:"dry",pl:"night",ks:["sack","brick","drum"],n:[14,14],dr:1},
{id:"aftart",l:6,t:"art",g:"dbl",j:"after",u:"dry",pl:"night",ks:["dbrick","dsack","dwrap"],n:[6,8]},
{id:"arttimb",l:7,t:"art",g:"timb",j:"full",u:"timb",pl:"works",ks:["timb","ply"],n:[8,10],dr:3}];
const hlSc=id=>HLSC.find(s=>s.id===id),hlCx=s=>({T:HLT[s.t],G:HLG[s.g]});
// the one he's had least, from the ones this level has (FD.hls counts them)
function hlPick(lv,f){const n=FD.hls||{},L=HLSC.filter(s=>s.l<=Math.max(1,lv)&&(!f||f(s))),m=Math.min(...L.map(s=>n[s.id]||0));return hgP(L.filter(s=>(n[s.id]||0)===m))||HLSC[0]}
// one load. Without a list of its own it's the 26-tonner's: 4 pallets and 1 drop at first, 10 and 3 later
function hlCargo(s,lv,n0){const K=s.ks||(lv<2?["box","wrap","sack"]:lv<4?["box","wrap","sack","drum"]:["box","wrap","drum","sack","brick","mach"]),n=n0||(s.n?Math.min(s.n[1],hgR(s.n[0],s.n[0]+Math.max(0,Math.floor((lv-s.l)/2)+1))):lv<2?4:lv<4?6:lv<7?8:10),dr=lv<2?1:Math.min(s.dr||3,lv<5?2:3);
return Array.from({length:n},(_,i)=>{const k=hgP(K);return{id:i,k,w:hgR(HLK[k][1]/50,HLK[k][2]/50)*50,d:dr===1?1:1+Math.floor(i*dr/n),r:-1,c:0}})}
const hlMix=P=>P.map(p=>[p,Math.random()]).sort((a,b)=>a[1]-b[1]).map((x,i)=>Object.assign(x[0],{id:i})),hlMost=(P,c,st)=>{/* the most straps a row would need, with the heaviest two side by side */const W=P.map(p=>p.w).sort((a,b)=>b-a);return Math.ceil(((W[0]||0)+(W[1]||0))/st)};
const HLJ={
full(s,lv,c){const P=hlCargo(s,lv);if(hlEasy(P,c)<6)return null;/* from level 3 the obvious way (heaviest at the front, in drop order) has to be wrong */if(lv>2&&s.g!=="cage"&&Math.random()<.92){const Q=P.map(p=>({...p})).sort((a,b)=>b.d-a.d||b.w-a.w);Q.forEach((p,i)=>{p.r=i>>1;p.c=i%2});if(!hlBad(Q,0,c))return null}return{P:hlMix(P)}},
// a few heavy ones: against the headboard it's too much for the front, so they stand back and the gap's blocked
half(s,lv,c){const P=hlCargo(s,lv);if(hlSolve(P,c,900)||!hlSolveBk(P,c,500))return null;return{P:hlMix(P)}},
// somebody else has loaded it, and got one thing wrong
fix(s,lv,c){const P=hlMix(hlCargo(s,lv));if(hlEasy(P,c)<6)return null;const Q=hlSolve(P,c);if(!Q)return null;const w=hgP(["drop","front","side","gap","drop"]);
if(w==="drop"){const a=hgP(Q),L=Q.filter(p=>p.d!==a.d);if(!L.length)return null;const b=hgP(L);[a.r,b.r]=[b.r,a.r];[a.c,b.c]=[b.c,a.c]}
if(w==="front"){const Z=Q.map(p=>[p.r,p.c]).sort((a,b)=>a[0]-b[0]);Q.sort((a,b)=>b.d-a.d||b.w-a.w).forEach((p,i)=>[p.r,p.c]=Z[i])}
if(w==="side"){for(let r=0;r<9;r++){const L=Q.filter(p=>p.r===r);if(L.length===2){const[a,b]=L.sort((x,y)=>y.w-x.w);a.c=1;b.c=0}}}
if(w==="gap"){const r=hgR(0,2),s1=Math.random()<.5,L=Q.filter(p=>p.r>=r&&(s1||p.c===0));if(L.some(p=>p.r+1>=hlRows(c)))return null;L.forEach(p=>p.r++)}
const b=hlBad(Q,0,c);if(!b||["block","slide"].includes(b[0])||w!=="drop"&&b[0]==="drop")return null;/* wrong by enough to see: 5 kg over on an axle isn't something anybody would spot */const kg=/([\d,]+) kg (over|more|too heavy)/.exec(b[1]),A=hlAx(hlOn(Q),c);if(kg&&+kg[1].replace(/,/g,"")<60||b[0]==="light"&&A.t*c.T.min-A.f<60)return null;return{P:Q.sort((a,b)=>a.id-b.id),w:b[0]}},
// it's loaded and right, and then one more turns up. Half the time it can't legally go
late(s,lv,c,o){const go=o.go,P=hlMix(hlCargo(s,lv,go?0:2*hlRows(c)-hgR(1,2))),e=hlCargo({...s,n:[1,1],dr:1},lv,1)[0];if(P.length>=2*hlRows(c)||!go&&!hlTune(P,c,Math.floor((c.T.m[2]-hgR(50,Math.max(50,e.w-150)))/50)*50))return null;e.id=P.length;e.d=Math.max(...P.map(p=>p.d))>1&&Math.random()<.7?2:1;e.x=1;const Q=hlSolve(P,c,300);if(!Q)return null;const All=[...P,e],over=hlW(All,c)-c.T.m[2];
if(go){if(over>0||hlEasy(All,c)<6)return null;/* not just into the next free place */for(let r=0;r<hlRows(c);r++)for(const k of[0,1])if(!Q.some(q=>q.r===r&&q.c===k)&&!hlBad([...Q,{...e,r,c:k}],0,c)&&Math.random()<.8)return null}else if(over<100||over>e.w-50)return null;
return{P:[...Q.sort((a,b)=>a.id-b.id),{...e,r:-1,c:0}],go}},
// the weighbridge says it's too heavy. tg = what the lorry has to weigh to the kilo, when a card at the gate has already said so
over(s,lv,c,o){/* built backwards: a load that's right, then one or two more on top of it */const M=c.T.m[2],ov=o.tg?o.tg-M:Math.random()<.75?hgR(2,24)*50:hgR(31,40)*50,k=ov>1450?2:1,N=2*hlRows(c),n=Math.min(N-k,s.n?hgR(s.n[0],s.n[1])-k:N-k),P=hlCargo(s,lv,n),E=hlCargo({...s,dr:1},lv,k);E.forEach(e=>{e.d=hgP(P).d;if(k===1&&e.w<ov+50){const L=s.ks.filter(z=>HLK[z][2]>=ov+50);if(L.length){e.k=hgP(L);e.w=Math.max(Math.ceil((ov+50)/50)*50,hgR(HLK[e.k][1]/50,HLK[e.k][2]/50)*50)}}});const e=E.reduce((a,x)=>a+x.w,0);if(e<ov||!hlTune(P,c,M+ov-e)||k>1&&Math.max(...P.map(p=>p.w),...E.map(p=>p.w))>=ov||!hlSolve(P,c,900))return null;return{P:hlTry(hlMix([...P,...E]),c).sort((a,b)=>a.id-b.id),k}},
// the first drop's off. Either that has let the front axle down, or it came out of the middle and left a hole
after(s,lv,c,o){const hole=o.hole,P=hlMix(hlCargo({...s,dr:1},Math.max(2,lv)));P.forEach(p=>p.d=2);const N=hlRows(c);if(P.length>2*N-2)return null;
if(hole){const Q=hlSolve(P,c,600);if(!Q||hlEasy(P,c)<6)return null;const top=Math.max(...Q.map(p=>p.r));if(top<1||top+1>=N)return null;const r=hgR(1,top);Q.forEach(p=>{if(p.r>=r)p.r++});const b=hlBad(Q,0,c);if(!b||b[0]!=="gap")return null;return{P:Q.sort((a,b)=>a.id-b.id),w:"gap",off:2}}
const Q=hlTry(P,c),b=hlBad(Q,0,c);if(!b||b[0]!=="front"||!hlAny(P,c))return null;/* and it was legal when it left, with drop 1 behind it */const r0=Math.ceil(P.length/2),D=[];for(let r=r0;r<N;r++)for(const k of[0,1])D.push({w:hgR(12,24)*50*(s.g==="dbl"?1.6:1),d:1,r,c:k});const A=hlAx([...Q,...D],c);if(A.f>c.T.m[0]||A.b>c.T.m[1]||A.g>c.T.m[2])return null;return{P:Q.sort((a,b)=>a.id-b.id),w:"front",off:D.length}}};
// a whole deal: {s, T, G, P, st [STF, kg one holds], mn, ...}. Every one has been solved before you see it
function hlDeal(s,lv,o={}){o={go:Math.random()<.5,hole:Math.random()<.4,...o};const c=hlCx(s),U=HLU[s.u];lv=Math.max(lv,s.l);const t0=Date.now();/* never more than about a second, whatever the phone */for(let z=0;z<(o.sure?9000:900)&&(o.sure||Date.now()-t0<1100);z++){if(!o.go&&!o.tg&&(z>250||Date.now()-t0>350))o.go=true;const d=(HLJ[s.j]||HLJ.full)(s,lv,c,o);if(!d)continue;if(s.q==="tall"){const p=hgP(d.P);p.k="tall";p.w=hgR(14,22)*50;if(hlEasy(d.P,c)<6)continue}
const F=U.stf.map(v=>[v,s.u==="bar"?0:hlHold(U.mu,v)]).filter(x=>s.u==="bar"||hlMost(d.P,c,s.u==="wet"?hlHold(.2,x[0]):x[1])<=5);if(!F.length)continue;return{...d,s,T:c.T,G:c.G,st:lv<2?F.find(x=>x[0]===400)||F[0]:hgP(F),mu:U.mu,mn:c.G.mn,how:s.u==="prot"?"strap":c.G.how,mat:false}}
/* a slow phone can run out of time, but there's always a load: a plain one */return o.sure?null:s.id==="full26"?hlDeal(s,1,{sure:1,go:true}):hlDeal(HLSC[0],lv)}
// the old names, still used by the tests
const hlGen=lv=>hlDeal(HLSC[0],lv).P;
