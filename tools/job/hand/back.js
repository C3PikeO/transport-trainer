// proves every "Back it in" level can be done, and in how many shunts: a search over the same functions the game uses. node tools/job/hand/back.js
const fs=require("fs"),src=fs.readFileSync(__dirname+"/../../../src/job_hback.js","utf8").split("\nHGG.back=")[0];eval(src.replace(/^const /gm,"var "));
for(let lv=1;lv<=24;lv++){const L=hbLv(lv),art=L.k==="art",st=[-1,-.5,0,.5,1];if(hbHit(L.s,L.k,L.O)){console.log(lv,"STARTS IN A HIT");continue}
const key=(s,d)=>[Math.round(s.x*2),Math.round(s.y*2),Math.round(hbAng(s.h)*(art?10:12)),art?Math.round(hbAng(s.t)*12):0,d].join();
let F=[[L.s,-1,0]],seen=new Set([key(L.s,-1)]),ok=-1;// bands by number of shunts
for(let sh=0;sh<=6&&ok<0;sh++){let Q=F;const nx=[];while(Q.length&&ok<0){const N=[];for(const[s,d]of Q){for(const a of st){let z=s,bad=0;for(let i=0;i<4&&!bad;i++){const n=hbStep(z,.09,d*1.7,a,L.k);if(hbHit(n,L.k,L.O)||art&&Math.abs(hbAng(n.h-n.t))>1.1)bad=1;else z=n;if(!bad&&d<0&&hbIn(z,L.k,L.x))ok=sh}if(bad)continue;const k=key(z,d);if(!seen.has(k)){seen.add(k);N.push([z,d]);const e=key(z,-d);if(!seen.has(e)){seen.add(e);nx.push([z,-d])}}}if(ok>=0)break}Q=N}F=nx}
/* a shunt = going forward after reversing, so two changes of direction */console.log(lv,L.k,"done with",Math.ceil(ok/2),"shunts (par",L.par+")",seen.size)}
