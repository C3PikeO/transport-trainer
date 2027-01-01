// What's round about when you're standing in a yard or sitting in a cab: the first-person jobs look in every direction, so there has to be something there.
import * as T from 'three';
import {Kit,BRAND,lorry,tree,man,label} from '../idle/models.js';
import {floor,blob,veh,glow} from './hand.js';
const PI=Math.PI;
// a yard: a warehouse down one side (+z), a fence and trees down the other, more lorries at the far end. o = {z0 the fence, zw the front of the warehouse, x0, x1, skip: [no lorries at these], night}
export function yard(S,o={}){const G=S.w,z0=o.z0??-9.6,zw=o.zw??20,x0=o.x0??-34,x1=o.x1??48,k=new Kit();G.add(floor('grass',-150,170,-120,150,-.12,{m:9}));G.add(floor(o.f||'con',x0-4,x1+4,z0,zw+1,0,{m:5.4,r:.9}));
  // fence: posts, rails and a kerb
  const run=(x,z,len,dir)=>{const n=Math.round(len/3);for(let i=0;i<=n;i++)k.box(x+(dir?0:i*3),1.1,z+(dir?i*3:0),.09,2.2,.09,'#8d99a8',{r:0});for(const y of[.5,1.1,1.7,2.15])k.box(x+(dir?0:len/2),y,z+(dir?len/2:0),dir?.05:len,.05,dir?len:.05,'#9aa5b1',{r:0});k.box(x+(dir?0:len/2),.08,z+(dir?len/2:0)+(dir?0:.3),dir?.3:len,.22,dir?len:.3,'#d5dade',{r:.02})};run(x0-4,z0,x1-x0+8);run(x0-4,z0,zw-z0,1);run(x1+4,z0,zw-z0,1);
  for(const x of[-22,-4,14,32]){k.cyl(x,3.6,z0+.7,.1,7.2,'#5d6670',{n:10});k.box(x,7.15,z0+1.3,.3,.14,1.5,'#5d6670',{r:.04});k.box(x,7.05,z0+1.7,.26,.05,.8,'#fff3c4',{m:'e',r:.02,flat:1})}
  // the warehouse
  const L=x1-x0-6,xm=(x0+x1)/2;k.box(xm,4.4,zw+7,L,8.8,14,'#dfe5ec',{r:.05});k.box(xm,8.3,zw-.06,L+.4,1.3,.3,o.col||'#2f6fc6',{r:.03});k.box(xm,.55,zw-.06,L,1.1,.16,'#8b95a1',{r:0});for(let i=0;i<Math.floor(L/6);i++){const x=x0+6+i*6;k.box(x,2.9,zw-.1,3,3.5,.14,'#b8c2cd',{r:.02});for(let j=0;j<4;j++)k.box(x,1.6+j*.85,zw-.19,2.9,.04,.02,'#98a4b1',{r:0});k.box(x,4.85,zw-.5,3.4,.16,.9,'#56616f',{r:.03});for(const s of[-1,1])k.box(x+s*1.2,.6,zw-.3,.26,.7,.3,'#16181c',{r:.04})}for(let i=0;i<9;i++)k.box(x0+8+i*9,6.6,zw-.08,3,.7,.1,'#7fa0c4',{m:'g',r:.02});
  const m=k.build();m.children.forEach(x=>x.receiveShadow=true);G.add(m);if(o.name){const n=label(o.name,{c:'#fff',h:.9});n.position.set(xm,8.3,zw-.24);n.rotation.y=PI;G.add(n)}
  // trees all round
  const t=(x,z,i)=>{const q=tree(4.6+(i*7%6)*.5,['#4f9a3d','#5fab46','#458a3a'][i%3]).build();q.position.set(x,0,z);q.traverse(c=>c.castShadow=false);G.add(q)};for(let i=0;i<20;i++)t(x0-2+i*4.7,z0-3-(i%3)*1.8,i);for(let i=0;i<7;i++){t(x0-7-(i%2)*2.4,z0+2+i*4.6,i+1);t(x1+7+(i%2)*2.4,z0+1+i*4.6,i+2)}
  // what else is parked. [kind, x, z, angle, colour]
  for(const[kd,x,z,a,c]of o.park||[]){let g;if(kd==='tr'){const B={...BRAND};BRAND.col=c;BRAND.name=' ';const q=lorry(['curt','fridge'][Math.abs(Math.round(z))%2],3);Object.assign(BRAND,B);g=new T.Group();g.add(q.body)}else g=veh(kd,c,'').g;const w=new T.Group();w.add(g);w.position.set(x,0,z);w.rotation.y=a;const b=blob(kd==='tr'?9.4:9.8,3.7,.5);b.position.set(kd==='tr'?3.6:4,.02,0);w.add(b);G.add(w)}}
// the inside of a cab, drawn just for the driver (layer 2). fx = where his eyes are, less .1 or so; the lorry's own front is a solid block, so his eyes sit just ahead of its glass
export function inCab(fx){const k=new Kit();k.box(fx-.4,1.5,0,.6,.34,2.3,'#39424f',{r:.08});k.box(fx-.62,1.62,.42,.34,.3,.72,'#28303b',{r:.09});k.box(fx-.45,1.69,-.5,.2,.02,.34,'#55606e',{r:.01});k.box(fx-.66,1.72,.42,.04,.16,.5,'#0f141b',{r:.02,rz:-.35});for(const[z,c]of[[.27,'#35d073'],[.42,'#ffffff'],[.57,'#ffffff']])k.cyl(fx-.685,1.725,z,.052,.01,c,{rz:PI/2-.35,n:20,m:'e',flat:1});for(const e of[-1,1])k.box(fx-.32,2.45,e*1.16,.14,1.7,.12,'#262d37',{r:.03,rz:.16});k.box(fx-.5,3.2,0,.5,.22,2.4,'#262d37',{r:.05});for(const e of[-.35,.5])k.box(fx-.22,1.78,e,.02,.03,.9,'#16181c',{r:0,rx:.06});const g=k.build();g.traverse(m=>{m.layers.set(2);m.castShadow=false});return g}
// first light or last light: the sun goes down, the lamps come on
export function dusk(S,k=.2){S.ambT=S.amb=k;S.s.background=new T.Color('#1d2b4a')}
// two soft pools of light on the ground, for lamps
export function lamp(G,x,y,z,tx,tz,i=90,a=.8){const l=new T.SpotLight('#ffe3ad',i,40,a,.7,1.6);l.position.set(x,y,z);l.target.position.set(tx,0,tz);G.add(l,l.target);const g=glow('#ffe9bd',1.6);g.position.set(x,y-.1,z);G.add(g);return l}
