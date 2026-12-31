// Small scenes used only to take the pictures of the three games played on a board: Fill the week, Price the job, The wall planner. tools/job/hand/tiles.py opens them
import {Kit} from '../idle/models.js';
import {floor,sign} from './hand.js';
const PI=Math.PI;
export class Tile{
  constructor(S,o){this.S=S;const G=S.w,k=new Kit(),b=(x,y,z,w,h,d,c,p)=>k.box(x,y,z,w,h,d,c,Object.assign({r:.02},p||{}));S.light('in');S.shr=8;S.shc={x:0,z:0};G.add(floor('epo',-30,30,-4,30,-3,{m:4}));b(0,1,-.6,40,14,.3,'#cfdeec');
    const C=['#2f6fc6','#1fae5b','#ff8a1f','#e2362b','#7a3fc4','#0e9493','#ffcc00'];
    if(o.k==='price'){b(0,-1.2,2,16,.3,6,'#e6d3b3',{r:.05});// a calculator, a quote and a tower of what it costs
      const q=new Kit();q.box(0,.18,0,2.5,.36,3.5,'#1f3a63',{r:.12,s:3});q.box(0,.38,-1.15,2.1,.05,.75,'#cfe8d4',{r:.04});for(let i=0;i<16;i++)q.box(-.81+(i%4)*.54,.42,-.35+Math.floor(i/4)*.5,.44,.14,.38,i%4===3?'#ffcc00':i===12?'#e2362b':'#f4f6f9',{r:.07});const g=q.build();g.position.set(-2.3,-1.05,1.6);g.rotation.y=.3;g.add(sign('£640',.25,.42,-1.13,{h:.55,c:'#16202e',flat:1}));G.add(g);
      const L=[['FUEL','#e2362b',.75],['DRIVER','#2f6fc6',.95],['LORRY','#7a3fc4',.7],['PROFIT','#1fae5b',.45]];let y=-1.05;L.forEach(([n,c,h])=>{b(1.7,y+h/2,.9,2.5,h-.05,1.5,c,{r:.06,m:'g'});G.add(sign(n,1.7,y+h/2,1.67,{h:.36,c:'#ffffff'}));y+=h});for(let i=0;i<5;i++)k.cyl(4.1+(i%2)*.04,-1.0+i*.11,1.7,.42,.1,'#e8b93a',{n:30,m:'c'});for(let i=0;i<3;i++)k.cyl(4.95,-1.0+i*.11,1.2,.42,.1,'#dfe5ec',{n:30,m:'c'})}
    else{const wk=o.k==='week',W=9.4,H=5.2;b(0,1.1,-.36,W+.3,H+.3,.16,wk?'#8d9aaa':'#1f3a63',{r:.05});b(0,1.1,-.27,W,H,.06,'#ffffff');
      if(wk){for(let i=0;i<5;i++)b(-2.5+i*1.62,3.35,-.22,1.5,.42,.03,'#0d1b38',{r:.03});['MON','TUE','WED','THU','FRI'].forEach((d,i)=>G.add(sign(d,-2.5+i*1.62,3.35,-.19,{h:.24,c:'#ffcc00'})));for(let r=0;r<4;r++){const y=2.45-r*1.12;k.cyl(-4.0,y,-.18,.34,.12,['#f0c4a4','#8a5a3c','#e6b08a','#c98d64'][r],{rx:PI/2,n:28});k.sph(-4.0,y+.16,-.1,.3,['#33404f','#ffcc00','#7a5637','#e2362b'][r],{d:2,sy:.55});b(0,y-.56,-.23,9.0,.02,.02,'#cfd7e2',{r:0});for(let i=0;i<5;i++){const n=(r*3+i*2)%7;if(n===4)continue;const w=[1.35,.95,1.35,1.15,1.2][(r+i)%5];b(-2.5+i*1.62-(1.4-w)/2,y,-.17,w,.62,.12,C[n],{r:.08,m:'g'});b(-2.5+i*1.62-(1.4-w)/2,y+.08,-.1,w*.6,.07,.02,'#ffffff',{r:0})}}}
      else{for(let i=0;i<=13;i++)b(-3.35+i*.6,1.0,-.23,.02,4.9,.02,'#cfd7e2',{r:0});b(.55,3.4,-.22,7.8,.36,.03,'#0d1b38',{r:.03});['JAN','FEB','MAR'].forEach((d,i)=>G.add(sign(d,-2.1+i*2.6,3.4,-.19,{h:.22,c:'#ffcc00'})));for(let r=0;r<6;r++){const y=2.75-r*.74;b(-4.0,y,-.2,.95,.44,.06,'#ffcc00',{r:.06});G.add(sign('0'+(r+2),-4.0,y,-.16,{h:.28,c:'#0d1b38'}));b(0,y-.37,-.23,9.0,.02,.02,'#cfd7e2',{r:0});for(let i=0;i<13;i++){const p=[6,5,6,4,6,5][r],h=(i+r*2)%p===0;if(h)k.cyl(-3.05+i*.6,y,-.15,.22,.12,'#1fae5b',{rx:PI/2,n:26,m:'g'});else if((i*5+r*7)%23===4)b(-3.05+i*.6,y,-.16,.4,.4,.1,'#2f6fc6',{r:.05,m:'g'});else if(r===3&&i===9)k.cyl(-3.05+i*.6,y,-.13,.24,.14,'#e2362b',{rx:PI/2,n:26,m:'g'})}}}
      b(3.2,-1.75,-.1,2.2,.1,.3,'#8d9aaa');k.cyl(2.8,-1.64,-.05,.06,.9,'#e2362b',{rz:PI/2,n:12});k.cyl(3.7,-1.64,-.02,.06,.8,'#2f6fc6',{rz:PI/2,n:12})}
    const m=k.build();m.children.forEach(x=>x.receiveShadow=true);G.add(m);this.look('',1)}
  look(){const S=this.S;S.to({x:0,y:1,z:0,yaw:-.3,pitch:.12,w:10,h:6,snap:1})}
  step(){}
}
