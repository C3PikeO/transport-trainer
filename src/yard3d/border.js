// Border check: the last stop before the ferry, at night, with a torch. Back of the trailer at x = -4.35, +z is the offside. The inside of the trailer is a set of its own at z = -160
import * as T from 'three';
import {Kit,label,man,tree} from '../idle/models.js';
import {veh,floor,blob,cone,ease,glow,sign,pallet} from './hand.js';
const PI=Math.PI,V3=(x,y,z)=>new T.Vector3(x,y,z),X0=-4.35;
const std=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.6},o||{}));
const tube=(P,c,r)=>{const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P.map(p=>V3(...p)),false,'catmullrom',.1),P.length*8,r||.022,7),std(c,{roughness:.4}));m.castShadow=true;return m};
// each part: where to stand, and the things you can put a finger on: id -> [x, y, z]
export const PART={back:{x:X0,y:1.5,z:0,yaw:-PI/2+.22,pitch:.06,w:3.9,h:3.6,p:{seal:[X0-.16,1.22,.12],hinge:[X0-.1,2.6,-1.1],lamp:[X0-.05,.8,.88]}},
left:{x:X0+3.6,y:1.9,z:1.2,yaw:.16,pitch:.05,w:8.6,h:3.5,p:{cutl:[X0+2.5,2.0,1.22],cordl:[X0+4.75,1.16,1.24],patch:[X0+5.9,2.55,1.22]}},
right:{x:X0+3.6,y:1.9,z:-1.2,yaw:PI-.16,pitch:.05,w:8.6,h:3.5,p:{cutr:[X0+4.7,2.2,-1.22],cordr:[X0+2.2,1.16,-1.24],strap:[X0+6.2,1.3,-1.22]}},
under:{x:X0+.4,y:.52,z:0,yaw:-PI/2+.14,pitch:.03,w:2.7,h:1.5,p:{legs:[X0+1.5,.6,0],axle:[X0+.95,.44,-.5]}},
cab:{x:X0+7.2,y:2.3,z:.2,yaw:.72,pitch:.42,w:5.0,h:4.4,p:{gap:[X0+7.5,3.62,.25],lock:[X0+5.0,.78,1.16],step:[X0+8.1,.8,1.1]}},
roof:{x:X0+3.7,y:3.7,z:0,yaw:.5,pitch:1.02,w:9.2,h:5.4,p:{slit:[X0+4.6,3.74,.3],roofs:[X0+1.6,3.74,-.4]}}};
export class Border{
  constructor(S,o){this.S=S;this.o=o;const G=S.w;S.light('out');S.L={...S.L,b:'#0e1830',sun:'#9db8ff',si:.75,sky:'#5c78b8',gr:'#1a2233',hi:.62,env:.16,ex:1.12,p:[8,15,10]};S.s.background=new T.Color('#0e1830');S.sun.color.set('#9db8ff');S.hemi.color.set('#5c78b8');S.hemi.groundColor.set('#1a2233');S.shr=11;S.shc={x:0,z:0};
    G.add(floor('tar',-70,70,-60,40,0,{m:7}));const k=new Kit(),bar=(x,z,w,d,c='#ffffff')=>k.box(x,.012,z,w,.02,d,c,{r:0,flat:1});for(let i=-3;i<4;i++)if(i)bar(0,i*4.2,13,.12);
    // the port behind: fence, lights, a ferry
    for(let i=0;i<44;i++)k.box(-52+i*2.4,1.3,-15,.07,2.6,.07,'#5d6670',{r:0});for(const y of[.8,1.7,2.5])k.box(0,y,-15,106,.05,.05,'#5d6670',{r:0});
    k.box(10,3.4,-34,46,5.2,9,'#e9edf2',{r:.5});k.box(10,1.0,-34,48,2.6,9.6,'#1f3a63',{r:.6});k.box(16,7.4,-34,24,3.0,7,'#f4f6f8',{r:.4});k.box(20,10.4,-34,5,3.6,4,'#e2362b',{r:.3});for(let i=0;i<19;i++)k.box(-10+i*2.2,4.4,-29.45,.9,.55,.05,'#ffe7a8',{m:'e',r:.05,flat:1});for(let i=0;i<10;i++)k.box(6+i*2.2,7.7,-30.45,1.1,.7,.05,'#ffe7a8',{m:'e',r:.05,flat:1});
    for(const x of[-17,-3,13,27]){k.cyl(x,4.2,-12.4,.1,8.4,'#5d6670',{n:10});k.box(x,8.4,-12.0,.5,.14,1.4,'#5d6670',{r:.04});k.box(x,8.3,-11.6,.4,.05,.7,'#fff1c0',{m:'e',r:.02,flat:1})}
    const m=k.build();m.children.forEach(x=>x.receiveShadow=true);const bk=this.bk=new T.Group();G.add(bk);bk.add(m);for(const x of[-17,-3,13,27]){const g=glow('#ffdf95',5);g.position.set(x,8.1,-11.4);bk.add(g)}
    {const t=sign('PORT CONTROL 2 km',-9,3.2,-11.9,{h:.62,bg:'#1f5fd0'});bk.add(t)}
    // another lorry over there
    const n=veh('fridge','#5d6b78',' ');n.g.position.set(X0-1.5,0,-7);G.add(n.g);const nb=blob(12,4,.5);nb.position.set(-1,.02,-7);G.add(nb);this.nb=[n.g,nb];
    // ours
    const v=veh('curt',o.col,o.name);v.g.position.x=X0;G.add(v.g);const b=blob(12,4.4,.65);b.position.set(0,.016,0);G.add(b);const q=new Kit(),F=o.F;
    for(let i=0;i<3;i++)q.cyl(X0+.95+i*1.02,.44,0,.075,1.9,'#4a525d',{rx:PI/2,n:12});q.box(X0+2,.62,0,3.6,.1,.5,'#2b3038',{r:.02});
    // eyelets and the cord down both sides
    const E=13;for(const s of[-1,1])for(let i=0;i<E;i++)q.add(new T.TorusGeometry(.055,.018,7,14),X0+.3+i*.565,1.2,s*1.225,'#dfe5ec',{m:'c'});
    for(const s of[1,-1]){const id=s>0?'cordl':'cordr',cx=PART[s>0?'left':'right'].p[id][0],f=F.includes(id),mk=(a,b,end)=>{const P=[];for(let i=a;i<=b;i++)P.push([X0+.3+i*.565,1.2+(i%2?.012:-.012),s*1.245]);if(end)P.push(end);return tube(P,'#f2f5f8')};const at=Math.round((cx-X0-.3)/.565);if(!f)G.add(mk(0,E-1));else{G.add(mk(0,at-1,[X0+.3+(at-.65)*.565,.86,s*1.3]));const P=[[X0+.3+(at+.6)*.565,.8,s*1.32]];for(let i=at+1;i<E;i++)P.push([X0+.3+i*.565,1.2,s*1.245]);G.add(tube(P,'#f2f5f8'))}G.add(tube([[X0+.3,1.2,s*1.245],[X0+.0,1.2,s*1.2],[X0-.12,1.21,s*.7],[X0-.14,1.22,.15]],'#f2f5f8'))}
    // cuts in the curtain: a dark L with the cloth hanging away from it
    const cut=(x,y,s)=>{const g=new T.Group(),h=new T.Shape();h.moveTo(0,0);h.lineTo(.75,.03);h.lineTo(.78,.86);h.lineTo(.7,.84);h.lineTo(.06,.09);h.closePath();const a=new T.Mesh(new T.ShapeGeometry(h),new T.MeshBasicMaterial({color:'#04060a',side:2}));g.add(a);const w=new T.Shape();w.moveTo(.08,.1);w.lineTo(.7,.82);w.lineTo(.42,.2);w.closePath();const c=new T.Mesh(new T.ShapeGeometry(w),std(o.col,{side:2,roughness:.7}));c.position.z=.05;c.rotation.y=-.35;g.add(c);g.position.set(x,y,s*1.215);if(s<0)g.rotation.y=PI;return g};
    if(F.includes('cutl')){const p=PART.left.p.cutl;G.add(cut(p[0]-.4,p[1]-.45,1))}if(F.includes('cutr')){const p=PART.right.p.cutr;G.add(cut(p[0]+.4,p[1]-.45,-1))}
    {const p=PART.left.p.patch,t=new T.Mesh(new T.PlaneGeometry(.55,.4),std(o.col,{roughness:.35}));t.material.color.offsetHSL(0,-.05,-.07);t.position.set(p[0],p[1],1.235);G.add(t)}
    // the roof, and the slit in it
    q.box(X0+3.7,3.7,0,7.3,.03,2.26,'#cfd6de',{r:.01});if(F.includes('slit')){const p=PART.roof.p.slit,h=new T.Shape();h.moveTo(-.95,0);h.quadraticCurveTo(0,.26,.95,.04);h.quadraticCurveTo(0,-.24,-.95,0);const a=new T.Mesh(new T.ShapeGeometry(h).rotateX(-PI/2),new T.MeshBasicMaterial({color:'#04060a'}));a.position.set(p[0],3.725,p[2]);G.add(a);q.box(p[0]+.1,3.76,p[2]+.27,1.5,.03,.2,'#aab4bf',{r:.01,rx:.7})}
    // the back: door bars and the seal
    for(const z of[-.55,-.2,.2,.55])q.cyl(X0-.11,2.3,z,.026,2.3,'#c3cbd5',{n:10,m:'c'});q.box(X0-.13,1.3,.2,.05,.07,.5,'#c3cbd5',{m:'c',r:.01});q.box(X0-.13,1.3,-.2,.05,.07,.5,'#c3cbd5',{m:'c',r:.01});q.cyl(X0-.17,1.3,.02,.02,.12,'#e2362b',{rz:PI/2,n:8});
    if(F.includes('off'))q.box(X0-.2,1.02,.3,.02,.22,.09,'#ffcc00',{r:.01,rx:.9});else{const c=document.createElement('canvas');c.width=512;c.height=224;const x=c.getContext('2d');x.fillStyle='#ffcc00';x.beginPath();x.roundRect(4,4,504,216,30);x.fill();x.fillStyle='#111';x.font='800 128px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(o.seal,256,118);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const pl=new T.Mesh(new T.PlaneGeometry(.62,.27),new T.MeshStandardMaterial({map:t,roughness:.5,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:.22}));pl.position.set(X0-.21,1.1,.06);pl.rotation.y=-PI/2;G.add(pl)}
    // the pallet locker under the side
    {const p=PART.cab.p.lock,op=F.includes('lock');q.box(p[0],.74,.92,1.5,.5,.42,'#3a4452',{r:.03});if(op){q.box(p[0],.74,1.14,1.34,.4,.03,'#07090d',{r:.01});q.box(p[0],.42,1.36,1.44,.03,.46,'#8d99a8',{r:.01,rx:.32});q.box(p[0]+.3,.68,1.13,.36,.22,.1,'#a5642a',{r:.05})}else{q.box(p[0],.74,1.15,1.44,.46,.04,'#8d99a8',{r:.02});q.box(p[0],.74,1.19,.12,.16,.05,'#ffcc00',{r:.02})}}
    // somebody. Never a face: a shoe and a trouser leg is all you'd see
    const leg=(P,x,y,z,ry,c)=>{P.cyl(x,y,z,.085,.62,c||'#2c3a55',{rx:PI/2,n:14});P.box(x-.02,y-.02,z+.4,.13,.14,.3,'#d8dde4',{r:.05});P.box(x-.02,y-.085,z+.4,.14,.04,.31,'#b5251b',{r:.02})};
    if(F.includes('legs')){const p=PART.under.p.legs;leg(q,p[0]-.1,.64,.02);leg(q,p[0]+.16,.62,-.06);q.box(p[0]+.05,.68,-.5,.5,.26,.52,'#4a5a3a',{r:.1})}
    if(F.includes('gap')){const p=PART.cab.p.gap;q.cyl(p[0]-.25,3.86,.1,.2,1.1,'#7a2f2a',{rx:PI/2,n:18});leg(q,p[0]-.32,3.9,.55)}
    const d=q.build();d.children.forEach(x=>x.receiveShadow=true);G.add(d);
    this.man=man('#d7f23a','#ffffff');this.man.scale.setScalar(1.12);this.man.position.set(X0-1.6,0,2.6);this.man.rotation.y=-.7;G.add(this.man);this.inside(o);
    // the torch
    const L=this.L=new T.SpotLight('#fff4d8',7.5,0,.2,.55,0);L.castShadow=false;G.add(L,L.target);this.aimP=V3(X0+2,1.6,1.2);L.target.position.copy(this.aimP);this.gl=new T.Mesh(new T.RingGeometry(.94,1,40),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0}));this.go('back',1)}
  inside(o){const g=new T.Group(),k=new Kit(),Z=-160;g.position.z=Z;k.box(0,-.1,-4,2.6,.2,12,'#a77b4c',{r:0,flat:1});for(let i=0;i<12;i++)k.box(0,.005,1.5-i,2.5,.01,.03,'#6d4d2c',{r:0,flat:1});for(const s of[-1,1]){k.box(s*1.32,1.3,-4,.06,2.7,12,o.col,{r:0,flat:1});for(let i=0;i<8;i++)k.box(s*1.27,1.3,1-i*1.4,.05,2.6,.07,'#8d99a8',{r:0})}k.box(0,2.68,-4,2.6,.06,12,'#5d6b7a',{r:0,flat:1});k.box(0,1.3,-10,2.6,2.7,.1,'#6d7a88',{r:0,flat:1});
    if(o.in){k.cyl(.62,.12,-1.25,.09,.66,'#2c3a55',{rx:PI/2-.1,n:14});k.box(.62,.1,-.8,.14,.15,.32,'#d8dde4',{r:.05});k.box(.62,.04,-.8,.15,.04,.33,'#b5251b',{r:.02});k.cyl(.36,.12,-1.2,.09,.62,'#2c3a55',{rx:PI/2-.1,n:14});k.box(.36,.1,-.76,.14,.15,.32,'#d8dde4',{r:.05});k.box(.36,.04,-.76,.15,.04,.33,'#b5251b',{r:.02});k.box(-.02,.16,-1.2,.42,.3,.34,'#a5642a',{r:.1})}
    g.add(k.build());for(let r=0;r<5;r++)for(const c of[-.62,.62]){if(o.in&&r===0&&c>0)continue;const p=pallet(['box','wrap','box','sack','box'][r],0);p.position.set(c,0,-1.6-r*1.25);p.scale.setScalar(1.06);g.add(p);if(r>0){const u=pallet('box',0);u.position.set(c,1.3,-1.6-r*1.25);g.add(u)}}this.S.w.add(g)}
  go(w,snap){const S=this.S,wide=(S.Y.W-S.pads.l-S.pads.r)>(S.Y.H-S.pads.t-S.pads.b)*1.15;this.at=w;if(w==='in'){S.shc={x:0,z:-160};S.to({x:0,y:1.05,z:-161,yaw:.02,pitch:.12,w:2.5,h:2.6,snap:1});this.aimP.set(.2,.9,-161.2);return}const v=PART[w];S.shc={x:0,z:0};if(w==='all'||!v){S.to({x:0,y:1.6,z:0,yaw:-.62,pitch:.24,w:wide?15:10.6,h:6,snap,sp:2.6});this.aimP.set(X0+1,1.6,1.2);return}
    const f=wide?1:w==='left'||w==='right'?.82:.92;S.to({x:v.x,y:v.y,z:v.z,yaw:v.yaw,pitch:v.pitch,w:v.w*(wide?1.12:f),h:v.h,snap,sp:3});const P=Object.values(v.p);this.aimP.set(v.x,P[0][1]+.3,v.z);this.sw=S.T}
  aim(px,py){const h=this.S.cast(px,py,this.S.w.children);if(h)this.aimP.copy(h.point);else{const g=this.S.ground(px,py,1);this.aimP.copy(g)}this.sw=0}
  scr(id){for(const w in PART)if(PART[w].p[id])return this.S.scr(...PART[w].p[id]);return[0,0]}
  near(px,py){const P=PART[this.at].p;let b='',m=1e9;for(const id in P){const[x,y]=this.S.scr(...P[id]),d=Math.hypot(x-px,y-py);if(d<m){m=d;b=id}}return[b,m]}
  mark(id){for(const w in PART)if(PART[w].p[id]){const p=PART[w].p[id];this.S.puff(p[0],p[1],p[2],10,{s:.16,c:'#ffcc00',up:.5,sp:1,l:.5})}}
  step(dt){const S=this.S,L=this.L,c=S.cam.position;/* looked at from the other side, the port has to be behind the lorry there as well, or the camera ends up inside the ferry */this.bk.rotation.y=c.z<-9?PI:0;this.nb.forEach(m=>m.visible=c.z>-3);let t=this.aimP;if(this.sw&&!S.calm){const u=S.T-this.sw;if(u<2.6){const v=PART[this.at];if(v){const e=Math.sin(u*2.2)*v.w*.3;t=V3(this.aimP.x+Math.cos(v.yaw)*e,this.aimP.y,this.aimP.z-Math.sin(v.yaw)*e)}}else this.sw=0}L.target.position.lerp(t,1-Math.exp(-dt*11));const d=c.distanceTo(L.target.position),dir=c.clone().sub(L.target.position).normalize(),k=Math.min(d,14);L.position.copy(L.target.position).addScaledVector(dir,k).add(V3(0,.5,0));const r=Math.max(.75,(S.upp||.01)*92);L.angle=Math.min(.7,Math.atan(r/k));L.target.updateMatrixWorld()}
}
