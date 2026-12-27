// What each kind of contract is worth, in seconds of the yard's income per minute, for players who get different shares of questions right.
// node tools/idle/balance.mjs     best driver picked each time, a yard with 5 bays open, 60 jobs in a row of the same kind
import * as G from '../../src/idle/game.js';import {KIND} from '../../src/idle/data.js';
const play=(k,sk,best)=>{const s=G.fresh();s.tier=1;s.mick=1;s.r.forEach((r,i)=>{if(i<5){r.l=[80,55,40,30,15][i];r.d=1}});s.n.con=50;let val=0,t=0,wt=0;const inc=G.perSec(s);
 for(let j=0;j<60;j++){s.con=null;s.bd=null;s.bdT=0;s.bdDay='x'+j;G.board(s,'x'+j);s.bd.forEach(o=>o.g=0);const c=[];s.bd.forEach((o,n)=>{if(k&&o.k!==k)return;G.conRuns(s,o).forEach(i=>{const e=G.est(s,o,i),bad=o.k==='risky'?.5:o.k==='rush'?.2:.25,x=e.v*(e.late?.4:1)*(1-e.stop*(1-sk)*bad)-e.lose;c.push([x,n,i,o])})});if(!c.length)continue;c.sort((a,b)=>b[0]-a[0]);const p=best?c[0]:c[Math.floor(Math.random()*c.length)];const o=p[3];const lose=G.rate(s,p[2]);G.take(s,p[1],p[2]);s.con.wait=0;s.r[p[2]].con=1;let el=0,g=0;while(s.con&&g++<9e3){G.tick(s,.2,(k,i,v)=>{if(k==='cdone')wt=v.v});el+=.2;if(s.con&&s.con.hold)G.conAns(s,Math.random()<sk);}
  val+=wt-lose*el;const gap=KIND[o.k].gap;t+=el+gap;s.oc=s.oc*Math.pow(.5,gap/G.OCHALF);if(s.pi||s.vis){val-=inc*60*(1-sk);s.oc*=.4;s.vis=0}}
 return val/inc/t*60};
const N=30,av=(...a)=>{let x=0;for(let i=0;i<N;i++)x+=play(...a);return(x/N).toFixed(1)};
console.log('right    safe  risky  rush');for(const sk of[.35,.5,.65,.8,.95])console.log((sk*100+'%').padEnd(7),['safe','risky','rush'].map(k=>av(k,sk,1).padStart(6)).join(' '),'   any driver:',['safe','risky','rush'].map(k=>av(k,sk,0).padStart(6)).join(' '));
