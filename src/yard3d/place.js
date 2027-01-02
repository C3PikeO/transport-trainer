// What's round about when you're standing in a yard or sitting in a cab: the first-person jobs look in every direction, so there has to be something there.
import * as T from 'three';
import {Kit,BRAND,lorry,label} from '../idle/models.js';
import {Bld,shed,terrace,street,fence,hedge,hills,treeAt,bushAt,kiln,HOUSE,GREEN} from './look.js';
import {floor,blob,veh,glow} from './hand.js';
const PI=Math.PI;
// a yard: a warehouse down one side (+z), a fence and trees down the other, more lorries at the far end. o = {z0 the fence, zw the front of the warehouse, x0, x1, skip: [no lorries at these], night}
export function yard(S,o={}){const G=S.w,z0=o.z0??-9.6,zw=o.zw??20,x0=o.x0??-34,x1=o.x1??48;G.add(floor('grass',-150,170,-120,150,-.12,{m:9}));G.add(floor(o.f||'con',x0-4,x1+4,z0,zw+1,0,{m:5.4,r:.9}));
  const L=x1-x0-6,xm=(x0+x1)/2,b=new Bld();fence(b,x0-4,z0,x1+4,z0,{p:3});fence(b,x0-4,z0,x0-4,zw,{p:3});fence(b,x1+4,z0,x1+4,zw,{p:3});b.box('con',xm,.06,z0+.3,x1-x0+8,.22,.3,'#d8d4ca',{ao:0});
  for(const x of[-22,-4,14,32]){b.cyl('met',x,0,z0+.7,.11,7.4,'#4c565f',{n:8,r2:.07});b.box('met',x,7.3,z0+1.4,.14,.12,1.5,'#4c565f');b.box('met',x,7.24,z0+2,.34,.14,.9,'#4c565f');b.box('lit',x,7.15,z0+2,.26,.05,.7,'#fff0c9')}
  // the warehouse: a brick foot, steel sides, a dock door every six metres
  b.at(xm,0,zw,PI,()=>{shed(b,L,16,8.6,{col:o.col,c:'#b4babf'});for(let i=0;i<Math.floor(L/6);i++){const x=L/2-3-i*6;b.at(x,1.12,.1,0,()=>{b.roll(0,0,3,3.4,i%4===2?'#8a929a':'#c3c8cc',i%4===2);b.box('met',0,3.9,.5,3.8,.14,1,'#56616f',{ao:0});for(const s of[-1,1])b.box('v',s*1.2,-.45,.16,.28,.7,.3,'#16181c',{ao:0})})}for(let i=0;i<Math.floor(L/9);i++)b.win(L/2-6-i*9,6.3,.06,2.8,.9,{s:1})});
  const m=b.build();G.add(m);if(o.name){const n=label(o.name,{c:'#fff',h:.8});n.position.set(xm,8.05,zw-.2);n.rotation.y=PI;G.add(n)}
  // trees round the edge, and the town over the fence
  for(let i=0;i<12;i++)treeAt(G,x0-2+i*8,z0-3-(i%3)*1.6,4.6+(i*7%6)*.5,GREEN[i%5]);for(let i=0;i<5;i++){treeAt(G,x0-8-(i%2)*2.4,z0+2+i*6.6,5+i%3,GREEN[i%5]);treeAt(G,x1+8+(i%2)*2.4,z0+1+i*6.6,5+i%2,GREEN[(i+2)%5])}
  street(G,x0-28,x1+28,z0-15);/* nothing at the far end: that's where Couple up keeps its close-up of the jaws */hills(G,{r:140,gap:1});
  // what else is parked. [kind, x, z, angle, colour]
  for(const[kd,x,z,a,c]of o.park||[]){let g;if(kd==='tr'){const B={...BRAND};BRAND.col=c;BRAND.name=' ';const q=lorry(['curt','fridge'][Math.abs(Math.round(z))%2],3);Object.assign(BRAND,B);g=new T.Group();g.add(q.body)}else g=veh(kd,c,'').g;const w=new T.Group();w.add(g);w.position.set(x,0,z);w.rotation.y=a;const b=blob(kd==='tr'?9.4:9.8,3.7,.5);b.position.set(kd==='tr'?3.6:4,.02,0);w.add(b);G.add(w)}}
// the inside of a cab, drawn just for the driver (layer 2). fx = where his eyes are, less .1 or so; the lorry's own front is a solid block, so his eyes sit just ahead of its glass
export function inCab(fx){const k=new Kit();k.box(fx-.4,1.5,0,.6,.34,2.3,'#39424f',{r:.08});k.box(fx-.62,1.62,.42,.34,.3,.72,'#28303b',{r:.09});k.box(fx-.45,1.69,-.5,.2,.02,.34,'#55606e',{r:.01});k.box(fx-.66,1.72,.42,.04,.16,.5,'#0f141b',{r:.02,rz:-.35});for(const[z,c]of[[.27,'#35d073'],[.42,'#ffffff'],[.57,'#ffffff']])k.cyl(fx-.685,1.725,z,.052,.01,c,{rz:PI/2-.35,n:20,m:'e',flat:1});for(const e of[-1,1])k.box(fx-.32,2.45,e*1.16,.14,1.7,.12,'#262d37',{r:.03,rz:.16});k.box(fx-.5,3.2,0,.5,.22,2.4,'#262d37',{r:.05});for(const e of[-.35,.5])k.box(fx-.22,1.78,e,.02,.03,.9,'#16181c',{r:0,rx:.06});const g=k.build();g.traverse(m=>{m.layers.set(2);m.castShadow=false});return g}
// first light or last light: the sun goes down, the lamps come on
export function dusk(S,k=.2){S.ambT=S.amb=k;S.sky('dusk')}
// two soft pools of light on the ground, for lamps
export function lamp(G,x,y,z,tx,tz,i=90,a=.8){const l=new T.SpotLight('#ffe3ad',i,40,a,.7,1.6);l.position.set(x,y,z);l.target.position.set(tx,0,tz);G.add(l,l.target);const g=glow('#ffe9bd',1.6);g.position.set(x,y-.1,z);G.add(g);return l}
