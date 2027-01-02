// The building kit behind the town look: textures drawn in code (brick, slate, corrugated steel, tarmac, grass), a builder that merges everything with the same surface into one mesh, people and trees.
// Used by the yard (home.js, worlds.js) and by the scenes inside the games (hand.js and its sets). Nothing in here knows about either.
import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const PI=Math.PI;
let sd=7;export const seed=n=>{sd=n};export const R=()=>(sd=(sd*16807)%2147483647)/2147483647;export const rr=(a,b)=>a+(b-a)*R();export const pick=a=>a[Math.floor(R()*a.length)];
/* v = 1 while it's snowing: snow lies on the ground, the trees and the roofs */export const SN={v:0};
const TX={};
export function tex(k){if(TX[k])return TX[k];const[n,m]={brick:[256,1.8],slate:[256,2.4],corr:[128,1.6],roof:[128,2],tar:[512,9],con:[512,7],grass:[512,14],wood:[256,1.6],field:[256,9],water:[512,16],cob:[256,2],leaf:[256,2.6],ofc:[256,9],apt:[256,9],cw:[256,9],lit2w:[256,9]}[k],c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');x.fillStyle=k==='tar'||k==='con'||k==='grass'?'#eee':'#fff';x.fillRect(0,0,n,n);const q=(v,a)=>`rgba(${v},${v},${v},${a})`;let s=5;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  if(k==='brick'){const h=n/24,w=n/8;for(let j=0;j<24;j++)for(let i=-1;i<8;i++){const X=i*w+(j%2?w/2:0);x.fillStyle=q(Math.floor(150+r()*95),.55);x.fillRect(X,j*h,w,h)}x.fillStyle='rgba(255,246,230,.75)';for(let j=0;j<24;j++){x.fillRect(0,j*h,n,1.2);for(let i=0;i<8;i++)x.fillRect(i*w+(j%2?w/2:0),j*h,1.2,h)}}
  if(k==='slate'){const h=n/10,w=n/9;for(let j=0;j<10;j++)for(let i=-1;i<9;i++){const X=i*w+(j%2?w/2:0);x.fillStyle=q(Math.floor(165+r()*85),.7);x.fillRect(X,j*h,w-1,h-1);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(X,j*h+h-2,w,2)}}
  if(k==='corr'||k==='roof'){for(let i=0;i<8;i++){const g=x.createLinearGradient(i*16,0,i*16+16,0);g.addColorStop(0,q(200,1));g.addColorStop(.35,q(255,1));g.addColorStop(.7,q(215,1));g.addColorStop(1,q(178,1));x.fillStyle=g;x.fillRect(i*16,0,16,n)}if(k==='roof'){x.fillStyle='rgba(0,0,0,.16)';x.fillRect(0,0,n,2)}}
  if(k==='wood'){for(let i=0;i<8;i++){x.fillStyle=q(Math.floor(185+r()*65),1);x.fillRect(i*32,0,31,n);for(let j=0;j<12;j++){x.fillStyle='rgba(0,0,0,.09)';x.fillRect(i*32+r()*30,r()*n,1,40+r()*80)}}}
  if(k==='tar'||k==='con'||k==='grass'){for(let i=0;i<36;i++){const a=r()*n,b=r()*n,R_=30+r()*130,d=r()<.5;for(const ox of[-n,0,n])for(const oy of[-n,0,n]){const g=x.createRadialGradient(a+ox,b+oy,0,a+ox,b+oy,R_);g.addColorStop(0,d?k==='grass'?'rgba(0,0,0,.055)':'rgba(0,0,0,.025)':'rgba(255,255,255,.16)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(a+ox-R_,b+oy-R_,R_*2,R_*2)}}for(let i=0;i<16000;i++){x.fillStyle=q(r()<.5?0:255,(k==='grass'?.13:.1)*r());x.fillRect(r()*n,r()*n,1.3,k==='grass'?4:1.3)}
    if(k==='con'){x.fillStyle='rgba(40,44,50,.4)';x.fillRect(0,0,n,2);x.fillRect(0,0,2,n);x.fillRect(0,n/2,n,1.5);x.fillRect(n/2,0,1.5,n)}
    if(k==='tar')for(let i=0;i<7;i++){x.strokeStyle='rgba(0,0,0,.28)';x.lineWidth=1.2;x.beginPath();let a=r()*n,b=r()*n;x.moveTo(a,b);for(let j=0;j<7;j++){a+=(r()-.5)*70;b+=(r()-.5)*70;x.lineTo(a,b)}x.stroke()}}
  if(k==='field'){for(let i=0;i<8;i++){x.fillStyle=q(i%2?225:255,1);x.fillRect(i*32,0,32,n)}}
  if(k==='water'){x.fillStyle=q(225,1);x.fillRect(0,0,n,n);for(let i=0;i<300;i++){x.fillStyle=`rgba(255,255,255,${.1+r()*.35})`;x.fillRect(r()*n,r()*n,30+r()*100,1+r()*1.6)}}
  if(k==='leaf')for(let i=0;i<2600;i++){x.fillStyle=q(r()<.55?Math.floor(120+r()*60):255,.28+.3*r());x.beginPath();x.ellipse(r()*n,r()*n,2+r()*4,1.5+r()*2.5,r()*3,0,7);x.fill()}
  // the fronts of big buildings, nine metres at a time: three floors of ribbon windows, flats, or all glass
  if(k==='ofc'||k==='apt'||k==='cw'||k==='lit2w'){const f=n/3,w=n/6;if(k==='lit2w')x.clearRect(0,0,n,n);for(let j=0;j<3;j++)for(let i=0;i<6;i++){const X=i*w,Y=j*f,v=r();if(k==='lit2w'){if(v<.2){x.fillStyle='#fff';x.fillRect(X+w*.2,Y+f*.26,w*.6,f*.5)}continue}if(k==='ofc'){x.fillStyle=['#5d7486','#6a8294','#536a7c'][Math.floor(v*3)];x.fillRect(X+w*.05,Y+f*.24,w*.9,f*.54)}if(k==='apt'){x.fillStyle=['#566c7c','#64798a','#4c6070'][Math.floor(v*3)];x.fillRect(X+w*.2,Y+f*.26,w*.6,f*.5);x.fillStyle='rgba(0,0,0,.16)';x.fillRect(X+w*.14,Y+f*.77,w*.72,f*.05)}if(k==='cw'){x.fillStyle=`rgba(${60+v*50},${92+v*50},${122+v*50},${.5+v*.2})`;x.fillRect(X+1,Y+f*.1,w-2,f*.86);x.fillStyle='rgba(30,44,58,.35)';x.fillRect(X,Y+f*.96,w,f*.04)}}}
  if(k==='cob'){for(let i=0;i<16;i++)for(let j=0;j<16;j++){x.fillStyle=q(Math.floor(170+r()*80),1);x.fillRect(i*16+(j%2?8:0),j*16,15,15)}}
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.repeat.set(1/m,1/m);return TX[k]=t}
const TXK={brick:'brick',slate:'slate',corr:'corr',roof:'roof',tar:'tar',con:'con',grass:'grass',wood:'wood',field:'field',water:'water',cob:'cob',leaf:'leaf',dirt:'con',ofc:'ofc',apt:'apt',cw:'cw',lit2w:'lit2w'};
export const mixc=(a,b,k)=>'#'+new T.Color(a).lerp(new T.Color(b),k).getHexString();
// snow lies on the ground, the trees and the roofs
const colour=(c,k)=>!SN.v?c:k==='grass'||k==='field'?'#eef3f8':k==='leaf'?mixc(c,'#f6fafc',.72):k==='slate'||k==='roof'?mixc(c,'#f6fafc',.86):k==='tar'?mixc(c,'#dfe6ec',.5):k==='con'||k==='cob'||k==='dirt'?mixc(c,'#eef3f8',.5):c;
export const MT={};
export function mat(k){if(MT[k])return MT[k];const o={vertexColors:true};if(TXK[k])o.map=tex(TXK[k]);if(k.slice(0,3)==='lit')return MT[k]=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false,fog:true,...(k==='lit2w'?{map:o.map,alphaTest:.5}:{})});
  return MT[k]=new T.MeshStandardMaterial({...o,roughness:{cw:.2,glass:.12,gloss:.28,water:.16,tar:.82,met:.4,slate:.6}[k]??.92,metalness:{met:.6}[k]||0,envMapIntensity:{cw:1.5,glass:1.6,water:1.5}[k]??1})}
// ---------- a builder: geometry goes in with a surface and a colour, one mesh a surface comes out
const M4=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),V=new T.Vector3(),O1=new T.Vector3(1,1,1),CO=new T.Color();
export class Bld{
  constructor(){this.p={};this.st=[new T.Matrix4()]}
  at(x,y,z,ry,f){const m=this.st[this.st.length-1].clone().multiply(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(0,ry||0,0)),O1));this.st.push(m);f();this.st.pop();return this}
  add(k,g,x,y,z,c,o={}){if(g.index)g=g.toNonIndexed();if(!g.attributes.uv)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));
    M4.compose(V.set(x,y,z),Q.setFromEuler(E.set(o.rx||0,o.ry||0,o.rz||0)),O1);const P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,n=P.count;
    if(TXK[k])for(let i=0;i<n;i++){/* the pattern follows the longest two sides */const a=Math.abs(N.getX(i)),b=Math.abs(N.getY(i)),d=Math.abs(N.getZ(i)),px=P.getX(i)+(o.u||0),py=P.getY(i)+(o.v||0),pz=P.getZ(i);if(b>a&&b>d)U.setXY(i,px,pz);else if(a>d)U.setXY(i,pz,py);else U.setXY(i,px,py)}
    g.applyMatrix4(M4);CO.set(colour(c,k));const A=new Float32Array(n*3),f=o.ao===undefined?.22:o.ao;for(let i=0;i<n;i++){const s=k[0]==='l'&&k[1]==='i'?1:1-f+f*Math.min(1,Math.max(0,P.getY(i)/2.6));A[i*3]=CO.r*s;A[i*3+1]=CO.g*s;A[i*3+2]=CO.b*s}g.setAttribute('color',new T.BufferAttribute(A,3));g.applyMatrix4(this.st[this.st.length-1]);(this.p[k]=this.p[k]||[]).push(g);return this}
  box(k,x,y,z,w,h,d,c,o){return this.add(k,new T.BoxGeometry(w,h,d),x,y,z,c,o)}
  /* y = where it stands */on(k,x,y,z,w,h,d,c,o){return this.box(k,x,y+h/2,z,w,h,d,c,o)}
  cyl(k,x,y,z,r,h,c,o={}){return this.add(k,new T.CylinderGeometry(o.r2??r,r,h,o.n||14),x,y+h/2,z,c,o)}
  flat(k,x,z,w,d,y,c,o){const g=new T.PlaneGeometry(w,d).rotateX(-PI/2);return this.add(k,g,x,y,z,c,{ao:0,u:x,...(o||{})})}
  // a pitched roof with its gables. Ridge along x unless rz
  roof(x,y,z,w,d,h,c,o={}){const f=()=>{const e=o.e??.35,a=Math.atan2(h,d/2),l=Math.hypot(h,d/2)+e;for(const s of[-1,1])this.add(o.k||'slate',new T.BoxGeometry(w+e*2,.16,l).translate(0,0,0),0,h/2+.06-Math.sin(a)*e/2,s*(d/4+Math.cos(a)*e/2),c,{rx:s*a,ao:0});if(o.g!==0){const t=new T.Shape();t.moveTo(-d/2,0);t.lineTo(d/2,0);t.lineTo(0,h);for(const s of[-1,1])this.add(o.gk||'brick',new T.ExtrudeGeometry(t,{depth:.2,bevelEnabled:false}).rotateY(PI/2),s*(w/2-.12)-.1,0,0,o.g||'#a8532f',{ao:0})}this.box(o.k||'slate',0,h+.12,0,w+e*2,.18,.3,o.rc||c,{ao:0})};return this.at(x,y,z,o.ry||0,f)}
  win(x,y,z,w,h,o={}){const fr=o.f||'#f2efe6';this.box('con',x,y,z,w+.24,h+.24,.1,fr,{ao:0});this.box(o.lit?'lit':'glass',x,y,z+.05,w,h,.06,o.lit?pick(['#ffd98c','#ffcf74','#ffe2a6']):'#5d7c92',{ao:0});if(!o.lit&&R()<.42)this.box('lit2',x,y,z+.066,w,h,.05,pick(['#ffd98c','#ffcf74','#ffe2a6']),{ao:0});if(o.b!==0){this.box('con',x,y,z+.085,w,.07,.03,fr,{ao:0});this.box('con',x,y,z+.085,.07,h,.03,fr,{ao:0})}if(o.s)this.box('con',x,y-h/2-.16,z+.09,w+.4,.14,.24,'#d8cfbd',{ao:0});return this}
  door(x,y,z,w,h,c){this.box('con',x,y+h/2,z,w+.26,h+.14,.1,'#f2efe6',{ao:0});return this.box('gloss',x,y+h/2,z+.05,w,h,.08,c,{ao:0})}
  // a steel roller door, open or shut
  roll(x,z,w,h,c,op){this.box('met',x,h/2+.1,z,w+.4,h+.4,.12,'#8d959c',{ao:0});if(op){this.box('tar',x,h/2,z+.02,w,h,.14,'#1a1f27',{ao:0});this.box('corr',x,h-.3,z+.08,w,.7,.1,c,{ao:0})}else{this.box('roof',x,h/2,z+.06,w,h,.1,c,{ao:0,rz:0});for(let i=1;i<h/.5;i++)this.box('con',x,i*.5,z+.12,w,.04,.02,'#7b848d',{ao:0})}return this}
  build(o={}){const G=new T.Group();for(const k in this.p){const m=new T.Mesh(mergeGeometries(this.p[k],false),mat(k));m.castShadow=o.cast!==false&&!['lit','lit2','lit2w','water','grass','field'].includes(k);m.receiveShadow=k.slice(0,3)!=='lit';m.userData.k=k;G.add(m);this.p[k].forEach(g=>g.dispose())}this.p={};return G}
}
export const HOUSE=['#a8532f','#9c4a30','#b0623a','#8f4630','#b5694a'];
// ---------- a person the right size and shape, facing +x. hi = seen from close to: rounder, with boots, hands and a peak on the helmet. h can be a helmet, or hair if it's brown or black
const lumo=c=>{const q=new T.Color(c).convertLinearToSRGB();return .3*q.r+.59*q.g+.11*q.b};
export function person(v,h,hi){const b=new Bld(),t='#2b3547',sk='#d9a583';if(!hi){b.on('v',0,0,.11,.17,.82,.17,t);b.on('v',0,0,-.11,.17,.82,.17,t);b.on('v',0,.8,0,.26,.62,.46,v);b.box('v',0,1.08,0,.275,.07,.47,'#f2f4f6');for(const s of[-1,1])b.box('v',.02,1.1,s*.29,.14,.58,.12,v);b.add('v',new T.SphereGeometry(.125,12,10),0,1.57,0,sk);b.add('v',new T.SphereGeometry(.145,12,6,0,6.3,0,1.6),0,1.6,0,h);return b.build()}
  const A={ao:.1},cap=(x,y,z,r,l,c,o)=>b.add('v',new T.CapsuleGeometry(r,l,4,12),x,y,z,c,{...A,...o}),tub=(y0,y1,r0,r1,sx,c,o={})=>b.add('v',new T.CylinderGeometry(r1,r0,y1-y0,20,1,!!o.open).scale(sx,1,1),0,(y0+y1)/2,0,c,A),vis=lumo(v)>.52,hair=lumo(h)<.42&&!/^#(0|1[0-9a-f][0-9a-f])/i.test(h)||['#3a2a1c','#7a5637','#5a4038','#14203a'].includes(h);
  for(const s of[-1,1]){b.add('v',new T.SphereGeometry(.085,12,8).scale(1.6,.75,.85),.045,.06,s*.105,'#23262b',A);cap(0,.45,s*.1,.082,.62,t);cap(-.005,1.2,s*.265,.058,.26,v,{rx:s*-.13});cap(.07,.93,s*.3,.05,.2,v,{rz:.45});b.add('v',new T.SphereGeometry(.05,10,8),.135,.8,s*.305,sk,A)}
  tub(.8,.96,.165,.175,.74,t);tub(.94,1.36,.178,.215,.68,v);b.add('v',new T.SphereGeometry(.215,20,10,0,6.3,0,1.57).scale(.68,.5,1),0,1.36,0,v,A);if(vis){for(const y of[1.0,1.14])tub(y,y+.05,.19,.198,.69,'#eef1f3');for(const s of[-1,1])b.box('v',.0,1.28,s*.11,.3,.2,.045,'#eef1f3',A)}
  b.cyl('v',0,1.42,0,.05,.12,sk,{n:12,ao:0});b.add('v',new T.SphereGeometry(.108,18,14).scale(1.02,1.2,.9),.01,1.62,0,sk,A);
  if(hair)b.add('v',new T.SphereGeometry(.118,18,10,0,6.3,0,1.75).scale(1.04,1.15,.97),-.012,1.635,0,h,{...A,rz:.28});else{b.add('gloss',new T.SphereGeometry(.14,20,10,0,6.3,0,1.57).scale(1.1,1.02,.98),0,1.665,0,h,A);b.add('gloss',new T.CylinderGeometry(.15,.155,.018,22).scale(1.12,1,1),.022,1.668,0,h,A);b.box('gloss',0,1.8,0,.2,.018,.035,h,A)}return b.build()}
// ---------- trees: a trunk and a few rough balls. On the card model they're a ball on a pin
export function treeIn(b,x,z,h,c,lo,fa){b.cyl('wood',x,0,z,h*.032,h*.45,'#6b5642',{n:6,r2:h*.02});const n=lo?2:fa?5:7;for(let i=0;i<n;i++){const a=i*2.4+x,r=h*(lo?.3:.215)*(1-.09*(i%4)),g=puff(r,lo||fa?1:2,i+x);const d=i?h*(.13+.03*(i%3)):0;const q=new T.Color(c).offsetHSL(0,0,(i%3-1)*.022);b.add('leaf',g,x+Math.cos(a)*d,h*(.56+.085*(i%4)),z+Math.sin(a)*d,'#'+q.getHexString(),{ao:0})}}
// a leafy ball: lumpy, but shaded as if it were round
/* eight shapes of each size, worked out once: a hedge has hundreds of them */const PF={};
export function puff(r,d,s){s=((Math.floor(s*3)%8)+8)%8*1.7;const q=r.toFixed(2)+'|'+d+'|'+s;if(PF[q])return PF[q].clone();r=+r.toFixed(2);const g=new T.IcosahedronGeometry(r,d),P=g.attributes.position,N=g.attributes.normal,v=new T.Vector3();for(let j=0;j<P.count;j++){v.fromBufferAttribute(P,j).divideScalar(r);N.setXYZ(j,v.x,v.y,v.z);const m=1,k=r*(1+m*.1*Math.sin(v.x*7+s)+m*.08*Math.sin(v.y*9+s*2)+m*.07*Math.sin(v.z*8+s*3));P.setXYZ(j,v.x*k,v.y*k*.92,v.z*k)}PF[q]=g;return g.clone()}
export const GREEN=['#5b7f3b','#6a8c40','#4d7338','#7a9448','#557a43'];
