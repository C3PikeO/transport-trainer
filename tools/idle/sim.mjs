import * as G from '../../src/idle/game.js';import {RUNS,DRV,YARDS,CREW,GOALS} from '../../src/idle/data.js';import {KIT} from '../../src/idle/trouble.js';
// a decent but human player: acts every 1.2 s, answers SKILL (default .7) right
const R=+(process.argv[2]||1);let seed=R*99;Math.random=()=>(seed=(seed*16807+7)%2147483647)/2147483647;
const SK=+(process.env.SKILL||.7),KS=process.env.KIND;let tbn={},oct=[0,0,0];const s=G.fresh(),log=[],fmt=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');let na=0,gap=0,last=0,mx=0;const L=x=>{log.push(fmt(s.t)+' '+x);const g=s.t-last;if(g>mx)mx=g;last=s.t};let ups=0,lastUp=0,upgap=0;
const end=+(process.argv[3]||1800);
while(s.t<end){G.tick(s,.1);oct[G.band(s)]+=.1;if(G.trReady(s)){const x=G.trStart(s);if(x)tbn[x.k]=(tbn[x.k]||0)+1}if(s.tb&&(s.tb.i<0||!s.r[s.tb.i].on)&&(s.tb.w=(s.tb.w||0)+.1)>6){const k=s.tb.k;if(k==='boxes')G.boxPay(s,5,6);else if(k==='visit'||k==='inq'){let n=0;for(let i=0;i<3;i++)n+=Math.random()<SK?1:0;const r=G.quizEnd(s,n);L(k+' '+n+' of 3 '+JSON.stringify(r))}else{const ok=Math.random()<SK,o=G.trScene(s).o;G.trDo(s,ok?(Math.random()<.7?0:o.findIndex(x=>x[1]!=='b')):o.findIndex(x=>x[1]==='b'))}}if(s.evT<=0){const i=G.card(s);G.answer(s,i,Math.random()<SK);s.evT=70+Math.random()*30}
 if(s.t<na)continue;na=s.t+1.1+Math.random()*.6;let did=0;
 for(let i=0;i<6;i++)if(s.r[i].due){G.inspect(s,i);did=1;break}if(did)continue;
 for(let i=0;i<6;i++)if(!s.r[i].on&&!s.r[i].d&&G.send(s,i)){did=1;break}if(did)continue;
 // contracts: takes the best offer it can, answers 70% of stops right
 if(!process.env.NOCON){if(s.con&&s.con.hold){G.answer(s,G.card(s,1),0);const ok=Math.random()<SK;if(ok){s.stars++;s.n.right++;s.boost=60}G.conAns(s,ok);continue}
 if(!s.con&&G.board(s,'d'))continue;if(!s.con&&s.bd){let b=null;s.bd.forEach((o,n)=>(!KS||o.k===KS)&&G.conRuns(s,o).forEach(i=>{if(s.r[i].con||s.r[i].due)return;const e=G.est(s,o,i),x=e.v*(e.late?.4:1)-e.lose;if(!b||x>b.x)b={n,i,x,k:o.k}}));if(b&&G.take(s,b.n,b.i)){L('CONTRACT '+b.k+' '+G.money(b.x));continue}}}
 const v=G.claim(s);if(v){L('goal '+GOALS[s.goal-1].t);continue}
 if(G.pave(s)){L('YARD '+YARDS[s.tier].n);continue}
 for(let i=0;i<6;i++)if(G.hire(s,i)){L('hire '+RUNS[i].dn);did=1;break}if(did)continue;
 for(const k of Object.keys(KIT))if(!s.kit[k]&&s.cash>G.kitCost(s,k)*2&&G.buyKit(s,k)){L('kit '+k);did=1;break}if(did)continue;
 for(const k of['mick','priya'])if(G.crew(s,k)){L('crew '+k);did=1;break}if(did)continue;
 for(let i=5;i>0;i--)if(!s.r[i].l&&G.canOpen(s,i)&&s.cash>=RUNS[i].c0){G.upgrade(s,i);L('OPEN '+RUNS[i].n);did=1;break}if(did)continue;
 // best payback, but save if a big thing is close
 const big=[];if(YARDS[s.tier+1])big.push(YARDS[s.tier+1].c);RUNS.forEach((x,i)=>{if(!s.r[i].l&&G.canOpen(s,i))big.push(x.c0);if(s.r[i].l&&!s.r[i].d)big.push(DRV[i])});const nb=Math.min(...big,1e99),ps=G.perSec(s);if(nb<1e99&&(nb-s.cash)/Math.max(ps,.1)<14)continue;
 let b=-1,bv=0;for(let i=0;i<6;i++)if(s.r[i].l){s.buy=s.t>240?'next':1;let n=G.buyN(s,i),c=G.costN(s,i,n);if(c>s.cash){s.buy=1;n=1;c=G.costN(s,i,1);if(c>s.cash)continue}const x=G.rev(s,i);s.r[i].l+=n;const g=(G.rev(s,i)-x)/RUNS[i].t/c;s.r[i].l-=n;if(g>bv){bv=g;b=i;var bb=s.buy}}
 if(b>=0){s.buy=bb;const o=G.upgrade(s,b);ups++;upgap=Math.max(upgap,s.t-lastUp);lastUp=s.t}
 if(G.canSell(s)&&s.goal>=GOALS.length-1&&!process.argv[4]){L('can sell x'+G.sellMult(s));break}}
console.log(log.join('\n'));console.log('levels',s.r.map(r=>r.l).join(),'cash',G.money(s.cash),'/s',G.money(G.perSec(s)),'stars',s.stars,'upgrades',ups,'longest wait between upgrades',upgap.toFixed(0),'s; between moments',mx.toFixed(0),'s');
console.log('trouble',JSON.stringify(tbn),'score green/amber/red',oct.map(x=>Math.round(x/s.t*100)+'%').join(' '),'contracts',s.n.con,'earned',G.money(s.all));
