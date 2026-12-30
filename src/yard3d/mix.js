// Mixed load: two open trailers seen from behind and above, and pallets on the ground to share between them. -z is the front of the trailers
import * as T from 'three';
import {Kit,forklift,man,tree} from '../idle/models.js';
import {floor,blob,cone,ease,pallet,veh} from './hand.js';
const PI=Math.PI,V3=(x,y,z)=>new T.Vector3(x,y,z),TX=[-1.95,1.95],Z0=-4.6,RZ=1.28;
export class Mix{
  constructor(S,o){this.S=S;this.o=o;const G=S.w;S.light('out');S.shr=11;S.shc={x:0,z:0};
    G.add(floor('con',-60,60,-40,40,0,{m:5.4,r:.9}));const k=new Kit(),bar=(x,z,w,d,c='#ffcc00')=>k.box(x,.012,z,w,.02,d,c,{r:0,flat:1});
    this.fz=2.35;const nr=Math.ceil(o.L.length/4);for(let i=0;i<nr*4;i++){const p=this.slot(i);for(const[a,b,w,d]of[[0,-.66,1.32,.05],[0,.66,1.32,.05],[-.66,0,.05,1.32],[.66,0,.05,1.32]])bar(p.x+a,p.z+b,w,d,'#f4f7fa')}
    bar(0,1.15,9.6,.12);for(const x of[-5.2,5.2])for(const z of[-5,2.6])cone(k,x,z,1.05);for(const s of[-1,1]){k.box(s*8,2.2,-2,3,4.4,22,'#e6eaee',{r:.05});k.box(s*6.45,.5,-2,.14,1,22,'#1f3a63',{r:0});for(let i=0;i<4;i++)k.box(s*6.44,1.9,-10+i*5.2,.12,3.4,3.1,'#9aa7b5',{r:.02})}
    const m=k.build();m.children.forEach(x=>x.receiveShadow=true);G.add(m);
    // the trailers: floor, low side rails, headboard and cab, no roof or curtains so you can see in
    this.tr=TX.map((x,n)=>{const g=new T.Group(),q=new Kit(),rows=o.rows,len=rows*RZ+.2,z1=Z0+len;q.box(0,.92,(Z0+z1)/2,2.72,.16,len,'#23272e',{r:.02});for(const s of[-1,1]){q.box(s*1.36,1.04,(Z0+z1)/2,.09,.2,len+.1,o.col,{m:'g',r:.02});for(let i=0;i<=rows;i++)q.box(s*1.36,1.5,Z0+.1+i*(len-.2)/rows,.07,.9,.07,'#dfe3e8',{m:'c',r:.01});for(let i=0;i<3;i++)q.cyl(s*1.12,.44,z1-.7-i*.95,.44,.4,'#1b1d21',{rz:PI/2,n:22,flat:1});q.box(s*1.0,.8,z1+.08,.42,.16,.06,'#ff3b30',{m:'e',r:.02,flat:1})}q.box(0,1.75,Z0-.06,2.78,1.5,.12,o.col,{m:'g',r:.03});g.add(q.build());const dk=floor('wood',-1.3,1.3,Z0,z1,1.01,{m:3.4,r:.8});g.add(dk);
      const v=veh('curt',o.col,' ');v.body.traverse(e=>e.geometry&&e.geometry.dispose());v.tract.position.set(0,0,0);const c=new T.Group();c.add(v.tract);c.rotation.y=PI/2;c.position.set(0,0,Z0-1.0);g.add(c);const b=blob(4,len+5,.55);b.position.set(0,.016,Z0+len/2-1);g.add(b);g.position.x=x;G.add(g);
      const L=[];for(let r=0;r<rows;r++)for(const c2 of[0,1]){const f=new T.Mesh(new T.PlaneGeometry(1.14,1.14).rotateX(-PI/2),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.0,depthWrite:false,toneMapped:false}));f.position.copy(this.cell(0,r,c2)).setY(1.03);g.add(f);L.push(f)}if(o.shut)for(const[t,r]of o.shut)if(t===n){const w=new Kit();for(const c2 of[0,1]){const p=this.cell(0,r,c2);w.box(p.x,1.55,p.z,1.1,.98,1.1,'#cfd6de',{r:.05});w.box(p.x,1.09,p.z,1.14,.12,1.14,'#b98a56',{r:.01});w.box(p.x,1.56,p.z,.14,1.0,1.12,'#e6ebf1',{r:0})}g.add(w.build())}g.userData.cells=L;return g});
    const f=forklift();f.position.set(-4.9,0,-1.0);f.rotation.y=.9;G.add(f);
    this.P=o.L.map((p,i)=>{const w=new T.Group();w.add(pallet(p.pk,0));const s=blob(1.8,1.8,.42);w.add(s);const t=this.tag(p),sp=new T.Sprite(new T.SpriteMaterial({map:t,depthTest:false,toneMapped:false,transparent:true}));sp.scale.set(1.56,1.95,1);sp.position.set(0,1.62,-.42);sp.renderOrder=6;w.add(sp);if(p.leak){const sh=new T.Shape();for(let j=0;j<=30;j++){const a=j/30*6.283,q=.74*(1+.16*Math.sin(a*3)+.1*Math.sin(a*5+1));sh[j?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}const m2=new T.Mesh(new T.ShapeGeometry(sh).rotateX(-PI/2),new T.MeshStandardMaterial({color:'#6fae2f',roughness:.08,transparent:true,opacity:.85}));m2.position.set(.25,.02,.42);w.add(m2)}w.position.copy(this.slot(i));w.userData.c=s;G.add(w);return{w,sp,s,at:null}});this.fit(1)}
  // the diamond and the name, drawn once onto a card that always faces you
  tag(p){const c=document.createElement('canvas');c.width=256;c.height=320;const x=c.getContext('2d'),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const pill=()=>{x.font='800 46px Rubik,sans-serif';let f=46;while(x.measureText(p.n).width>226&&f>22){f--;x.font=`800 ${f}px Rubik,sans-serif`}const w=Math.min(252,x.measureText(p.n).width+28),y=p.u?246:196;x.fillStyle=p.leak?'#b5251b':'#0d1b38';x.beginPath();x.roundRect(128-w/2,y,w,58,17);x.fill();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(p.n,128,y+31);t.needsUpdate=true};pill();if(p.u){const i=new Image();i.onload=()=>{x.drawImage(i,14,6,228,228);pill()};i.src=p.u}return t}
  slot(i){const n=this.o.L.length,row=Math.floor(i/4),m=Math.min(4,n-row*4);return V3(((i%4)-(m-1)/2)*1.62,0,this.fz+row*1.95)}
  cell(t,r,c){return V3(c?.6:-.6,1.0,Z0+.1+RZ/2+r*RZ)}
  world(t,r,c){const p=this.cell(t,r,c);p.x+=TX[t];return p}
  fit(snap){const S=this.S,wide=(S.Y.W-S.pads.l-S.pads.r)>(S.Y.H-S.pads.t-S.pads.b)*1.15,nr=Math.ceil(this.o.L.length/4),top=-7.4,bot=this.fz+nr*1.95-.5;S.to({x:0,y:.5,z:(top+bot)/2,yaw:0,pitch:.98,w:wide?13:7.2,h:(bot-top)*Math.sin(.98)+1.3,snap,sp:5})}
  // put pallet i at a = [trailer, row, col] or back on the ground
  put(i,a,now){const q=this.P[i],t=a?this.world(...a):this.slot(i),b=q.w.position.clone();q.at=a;q.tk=(q.tk||0)+1;const k0=q.tk;q.s.visible=!a;q.held=0;if(now||this.S.calm){q.w.position.copy(t);return}const d=b.distanceTo(t);this.S.tween(Math.min(.45,.16+d*.04),k=>{if(q.tk!==k0)return;q.w.position.lerpVectors(b,t,k);q.w.position.y+=Math.sin(k*PI)*Math.min(1,d*.25)},ease.out,()=>{if(q.tk===k0&&a)this.S.puff(t.x,1.05,t.z,3,{s:.2,c:'#d9c3a2',up:.4,sp:.9,l:.4})})}
  hold(i,px,py){const q=this.P[i],g=this.S.ground(px,py,1.5);q.tk=(q.tk||0)+1;q.held=1;q.s.visible=false;q.w.position.lerp(V3(g.x,1.5,g.z+.3),.5)}
  // the pallet under a finger, by where it is on the screen
  pick(px,py){let b=-1,m=1e9;this.P.forEach((q,i)=>{const p=q.w.position,a=this.S.scr(p.x,p.y+.9,p.z-.1),d=Math.hypot(a[0]-px,a[1]-py);if(d<m){m=d;b=i}});return m*this.S.upp<1.05?b:-1}
  near(px,py){const g=this.S.ground(px,py,1.3);let b=null,m=1.15;for(const t of[0,1])for(let r=0;r<this.o.rows;r++)for(const c of[0,1]){const p=this.world(t,r,c),d=Math.hypot(p.x-g.x,p.z-g.z);if(d<m){m=d;b=[t,r,c]}}return b}
  glow(a){this.tr.forEach((g,t)=>g.userData.cells.forEach((f,i)=>{const on=a&&a[0]===t&&a[1]===Math.floor(i/2)&&a[2]===i%2;f.material.color.set(on?'#1fd065':'#ffffff');f.material.opacity=on?.75:this.show?.28:0}))}
  bad(L){this.P.forEach((q,i)=>{const on=L.includes(i);q.bad=on;q.sp.material.color.set(on?'#ffb3aa':'#ffffff')});if(L.length)this.S.shake(.35)}
  scrP(i){const p=this.P[i].w.position;return this.S.scr(p.x,p.y+.8,p.z)}
  scrC(a){const p=this.world(...a);return this.S.scr(p.x,1.2,p.z)}
  go(done){const S=this.S;this.P.forEach((q)=>{if(q.at)this.tr[q.at[0]].attach(q.w)});S.tween(2.3,k=>{this.tr.forEach((g,i)=>{const u=Math.max(0,k*1.25-i*.22);g.position.z=-u*u*30;if(u>0&&Math.random()<.2)S.puff(TX[i],.25,2+g.position.z,1,{s:.7,c:'#dfe3e7',up:.8,l:.9})})},ease.lin,done)}
  step(){const t=this.S.T;this.P.forEach((q,i)=>{q.sp.position.y=1.62+(q.at||q.held?0:Math.sin(t*2+i)*.03);if(q.bad&&!this.S.calm)q.w.rotation.z=Math.sin(t*22)*.012;else q.w.rotation.z*=.8})}
}
