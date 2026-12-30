// Brake test: a 26-tonne lorry on the rollers in the workshop, one axle at a time. x = 0 is the rollers, the lorry faces +x and +z is its offside. The brake itself, with the drum cut open, is a set of its own at z = -160
import * as T from 'three';
import {Kit,label} from '../idle/models.js';
import {veh,floor,blob,cone,ease,glow,sign} from './hand.js';
const PI=Math.PI,V3=(x,y,z)=>new T.Vector3(x,y,z),AX=[5.95,2.323,1.323];
const std=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.6},o||{}));
export class Rollers{
  constructor(S,o){this.S=S;this.o=o;const G=S.w;S.light('in');S.L={...S.L,b:'#c3cdd9',si:2.0,hi:.7,ex:.84};S.s.background=new T.Color('#c3cdd9');S.shr=10;S.shc={x:0,z:0};this.sp=0;this.br=0;
    G.add(floor('con',-40,40,-9,30,0,{m:5.4,r:.7}));const k=new Kit(),bar=(x,z,w,d,c)=>k.box(x,.012,z,w,.02,d,c,{r:0,flat:1});for(const z of[-1.9,1.9])bar(0,z,40,.12,'#ffcc00');
    // the back wall: panels, windows, tools, a big screen
    k.box(0,3.2,-6.2,60,6.4,.3,'#e6ebf1',{r:0});k.box(0,.7,-6.0,60,1.4,.1,'#1f3a63',{r:0});k.box(0,1.45,-5.98,60,.1,.12,'#ffcc00',{r:0});for(let i=0;i<9;i++){k.box(-16+i*4,4.7,-6.02,2.6,1.1,.06,'#bfe0fb',{r:.02});k.box(-16+i*4,4.7,-5.99,.06,1.1,.04,'#ffffff',{r:0})}
    for(const[x,c]of[[-7.4,'#d7261e'],[-5.9,'#d7261e'],[6.6,'#2f6fc6']]){k.box(x,.95,-5.5,1.35,1.9,.8,c,{m:'g',r:.04});for(let i=0;i<6;i++){k.box(x,.3+i*.28,-5.08,1.22,.22,.04,'#ffffff',{r:.01});k.box(x,.32+i*.28,-5.05,.5,.05,.03,'#8d99a8',{m:'c',r:.01})}}
    k.box(9.6,.55,-5.3,3.2,.12,1.1,'#a9774a',{r:.02});for(const x of[8.2,11])k.box(x,.28,-5.3,.12,.56,1,'#3a4452',{r:.01});k.cyl(9.2,.85,-5.3,.2,.5,'#2b3038',{n:16});k.box(10.2,.75,-5.3,.6,.3,.4,'#d7261e',{r:.03});
    k.box(1.2,3.35,-5.85,4.4,2.2,.16,'#141b26',{r:.05});k.box(1.2,3.35,-5.76,4.2,2.0,.02,'#0c2036',{r:.02,flat:1});for(let i=0;i<4;i++)k.cyl(-10.4+i*.62,.5,-5.2,.46,.3,'#1b1d21',{n:26});for(let i=0;i<4;i++)k.cyl(-10.0,.16+i*.31,-4.4,.46,.3,'#1b1d21',{n:26});
    // the pit the rollers sit in
    for(const s of[-1,1]){k.box(0,.013,s*1.0,1.24,.02,1.16,'#ffcc00',{r:0,flat:1});k.box(0,.017,s*1.0,1.1,.02,1.04,'#10151d',{r:0,flat:1})}k.box(0,.02,0,1.0,.05,.7,'#3a4452',{r:.02});
    for(const[x,z]of[[-3,2.7],[3,2.7]])cone(k,x,z,.95);const w=k.build();w.children.forEach(m=>m.receiveShadow=true);G.add(w);
    const t=sign('BRAKE TEST',1.2,4.1,-5.74,{h:.34,c:'#ffcc00'});G.add(t);this.sc=document.createElement('canvas');this.sc.width=1024;this.sc.height=384;this.stx=new T.CanvasTexture(this.sc);this.stx.colorSpace=T.SRGBColorSpace;const sm=new T.Mesh(new T.PlaneGeometry(4.0,1.5),new T.MeshBasicMaterial({map:this.stx,toneMapped:false}));sm.position.set(1.2,3.1,-5.74);G.add(sm);this.screen(0,0);
    // rollers, with a stripe so you can see them turn
    this.R=[];for(const s of[-1,1])for(const x of[-.27,.27]){const q=new Kit();q.cyl(0,0,0,.13,.98,'#8d99a8',{rx:PI/2,n:26,m:'c'});for(let i=0;i<12;i++)q.box(Math.cos(i*PI/6)*.13,Math.sin(i*PI/6)*.13,0,.02,.02,.96,i%6?'#525c69':'#ffcc00',{r:0});const m=q.build();m.position.set(x,-.02,s*1.0);G.add(m);this.R.push([m,s])}
    // the lorry, with its own wheels on
    const v=veh('box',o.col,o.name,{all:1}),L=this.L=new T.Group();L.add(v.g);G.add(L);this.b=blob(9,4.2,.6);L.add(this.b);this.b.position.set(3.4,.016,0);this.W=[];
    AX.forEach((x,i)=>{for(const s of[-1,1]){const q=new Kit(),d=i===1?.5:.36;q.cyl(0,0,0,.46,d,'#1b1d21',{rx:PI/2,n:34,flat:1});q.cyl(0,0,s*(d/2-.03),.285,.09,'#d7dbe0',{rx:PI/2,n:26,m:'c'});q.cyl(0,0,s*(d/2+.02),.1,.1,'#8d949c',{rx:PI/2,n:14,m:'c'});for(let j=0;j<8;j++)q.cyl(Math.cos(j*PI/4)*.2,Math.sin(j*PI/4)*.2,s*(d/2+.02),.022,.05,j?'#59626d':'#ffcc00',{rx:PI/2,n:8});for(let j=0;j<6;j++)q.box(Math.cos(j*PI/3)*.38,Math.sin(j*PI/3)*.38,s*(d/2+.002),.1,.03,.01,'#4b525c',{r:0,rz:j*PI/3});const m=q.build();m.position.set(x,.46,s*(i?.95:1.015));L.add(m);this.W.push({m,i,s,a:0})}});
    this.ax=-1;L.position.x=-22;this.cut(o);this.look('all',1)}
  screen(a,b){const x=this.sc.getContext('2d');x.fillStyle='#0c2036';x.fillRect(0,0,1024,384);x.textAlign='center';[[256,a,'NEARSIDE'],[768,b,'OFFSIDE']].forEach(([X,v,t])=>{x.fillStyle='#8fb6e6';x.font='700 54px Rubik,Arial,sans-serif';x.fillText(t,X,76);x.fillStyle='#fff';x.font='800 150px Rubik,Arial,sans-serif';x.fillText(v.toFixed(1),X,240);x.fillStyle='#8fb6e6';x.font='600 48px Rubik,Arial,sans-serif';x.fillText('kN',X,318)});this.stx.needsUpdate=true}
  // drive the next axle on
  axle(i,done){const S=this.S,x0=this.L.position.x,x1=-AX[i];this.sp=0;this.look(this.ax<0?'all':'axle');this.ax=i;S.tween(x0<-15?2.1:1.4,k=>{const x=x0+(x1-x0)*k,d=x-this.L.position.x;this.L.position.x=x;this.W.forEach(w=>w.a-=d/.46);if(k>.86)this.L.position.y=-.035*Math.sin((k-.86)/.14*PI)},ease.io||ease.out,()=>{this.L.position.y=-.02;this.spin=1;this.look('axle');if(done)done()})}
  brake(p,a,b){this.br=p;const t=Math.round(this.S.T*9);if(t!==this.lt){this.lt=t;this.screen(a,b)}}
  off2(done){const x0=this.L.position.x;this.spin=0;this.look('all');this.S.tween(2.2,k=>{const x=x0+k*26,d=x-this.L.position.x;this.L.position.x=x;this.W.forEach(w=>w.a-=d/.46);if(Math.random()<.2)this.S.puff(x,.3,.5,1,{s:.4,c:'#e3e7ec',up:.7,l:.6})},ease.in,done)}
  // the brake, opened up: back plate, shoes, cam, spring, the arm and the chamber. f: adj oil lin drag park, or '' for one that's right
  cut(){this.cg=new T.Group();this.cg.position.set(0,0,-160);this.S.w.add(this.cg);const k=new Kit();k.box(0,2,-3.4,30,14,.2,'#1b2330',{r:0,flat:1});k.box(0,-1.75,0,30,.1,9,'#2a3341',{r:0,flat:1});this.cg.add(k.build());this.cb=new T.Group();this.cg.add(this.cb);this.part('')}
  part(f){const G=this.cb;while(G.children.length)this.S.drop(G.children[0]);const k=new Kit(),R=1.18;this.f=f;const oil=f==='oil',thin=f==='lin';
    k.cyl(0,0,-.34,R+.1,.1,'#59636f',{rx:PI/2,n:60});k.cyl(0,0,-.44,.34,.5,'#3a4452',{rx:PI/2,n:30});k.cyl(0,0,.05,.4,.55,'#7d8896',{rx:PI/2,n:36,m:'c'});k.cyl(0,0,.36,.3,.1,'#aab4c0',{rx:PI/2,n:36,m:'c'});for(let i=0;i<8;i++)k.cyl(Math.cos(i*PI/4)*.3,Math.sin(i*PI/4)*.3,.34,.035,.16,'#dfe5ec',{rx:PI/2,n:8,m:'c'});
    // drum: an open ring
    const ring=(r0,r1,z,d,c,a0,a1,o)=>{const s=new T.Shape();s.absarc(0,0,r1,a0,a1,false);s.absarc(0,0,r0,a1,a0,true);s.closePath();const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:40}),std(c,o||{metalness:.25,roughness:.5}));m.position.z=z;m.castShadow=m.receiveShadow=true;return m};
    const dr=new T.Shape();dr.absarc(0,0,R+.17,0,PI*2,false);const hl=new T.Path();hl.absarc(0,0,R,0,PI*2,true);dr.holes.push(hl);const dm=new T.Mesh(new T.ExtrudeGeometry(dr,{depth:.62,bevelEnabled:false,curveSegments:60}),std('#99a3af',{metalness:.45,roughness:.42}));dm.position.z=-.3;dm.castShadow=dm.receiveShadow=true;G.add(dm);
    // two shoes and their linings. Thin ones are nearly down to the metal
    const lt=thin?.028:.13,gap=f==='drag'?0:.035,ro=R-gap,ri=ro-lt;for(const s of[0,1]){const a=s?PI:0,g=new T.Group();g.add(ring(ri-.075,ri-.002,-.24,.5,'#4d6f9e',a-.98,a+.98,{metalness:.2,roughness:.5}));g.add(ring(ri,ro,-.24,.5,thin?'#8a6a4c':oil?'#2c1d12':'#8f6a48',a-.93,a+.93,oil?{roughness:.12,metalness:.1}:{roughness:.95}));g.add(ring(ri-.32,ri-.07,-.06,.09,'#40608c',a-.9,a+.9,{metalness:.2,roughness:.5}));if(!thin)for(let i=0;i<5;i++){const b=a-.7+i*.35,m=new T.Mesh(new T.CylinderGeometry(.022,.022,.02,10).rotateX(PI/2),std('#5a4028'));m.position.set(Math.cos(b)*(ri+lt/2),Math.sin(b)*(ri+lt/2),.262);g.add(m)}G.add(g)}
    // cam at the top, pivot at the bottom
    k.cyl(0,.83,.0,.1,.62,'#dfe5ec',{rx:PI/2,n:22,m:'c'});k.box(0,.83,.12,.36,.12,.3,'#c9a23a',{r:.05,rz:f==='adj'?.95:.5});k.cyl(0,-.86,0,.1,.5,'#dfe5ec',{rx:PI/2,n:20,m:'c'});
    // the return spring that pulls the shoes back
    {const sp=(x0,x1,y,n,c)=>{const P=[];for(let i=0;i<=n*12;i++){const u=i/(n*12);P.push(V3(x0+(x1-x0)*u,y+Math.sin(i/12*PI*2)*.055,.2+Math.cos(i/12*PI*2)*.055))}const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P),n*16,.017,6),std(c,{metalness:.5,roughness:.35}));m.castShadow=true;return m};if(f==='drag'){const a=sp(-.52,-.2,.5,5,'#ff7a1a');a.rotation.z=.0;G.add(a);const b=sp(.0,.34,-.0,5,'#ff7a1a');b.position.set(.2,.18,.26);b.rotation.z=-.9;G.add(b)}else G.add(sp(-.52,.52,.55,9,'#ff7a1a'))}
    // oil: running down from the hub and pooling in the drum
    if(oil){const O=(x,y,rx,ry,z)=>{const m=new T.Mesh(new T.SphereGeometry(1,20,14),std('#1a0f06',{roughness:.05,metalness:.2,envMapIntensity:2}));m.scale.set(rx,ry,.03);m.position.set(x,y,z);G.add(m)};O(.02,-.42,.2,.16,.33);O(-.04,-.62,.09,.26,.22);O(.13,-.58,.05,.2,.24);O(0,-1.02,.5,.13,.3);O(-.2,-1.1,.16,.2,.33)}
    // out at the back, drawn to one side: chamber, push rod and the arm it turns
    const cx=2.35;k.cyl(cx,.1,-.1,.42,.62,'#2b3340',{rz:PI/2,n:36});k.cyl(cx+.5,.1,-.1,.42,.5,'#39434f',{rz:PI/2,n:36});k.cyl(cx+.22,.1,-.1,.47,.08,'#aab4c0',{rz:PI/2,n:36,m:'c'});const st=f==='adj'?.52:.2;k.cyl(cx-.31-st/2-.12,.1,-.1,.045,st+.3,'#dfe5ec',{rz:PI/2,n:14,m:'c'});const ax=cx-.31-st-.28;k.box(ax+.02,.1,-.1,.2,.18,.16,'#c9d1da',{m:'c',r:.03});
    {const top=.95,dx=ax-1.56,len=Math.hypot(dx,top-.1);k.box((ax+1.56)/2,(top+.1)/2,-.1,.17,len,.13,f==='adj'?'#ff7a1a':'#c9a23a',{r:.05,rz:-Math.atan2(dx,.1-top)*1+PI});k.cyl(1.56,top,-.1,.2,.2,'#8d99a8',{rx:PI/2,n:26,m:'c'});k.cyl(.8,top,-.3,.05,1.6,'#aab4c0',{rz:PI/2,n:14,m:'c'})}
    // the wind-off bolt: wound right out, it cages the spring
    if(f==='park'){k.cyl(cx+1.18,.1,-.1,.05,.9,'#ff7a1a',{rz:PI/2,n:14});k.cyl(cx+.86,.1,-.1,.12,.12,'#dfe5ec',{rz:PI/2,n:6,m:'c'});for(let i=0;i<9;i++)k.cyl(cx+.95+i*.075,.1,-.1,.062,.02,'#c95a0c',{rz:PI/2,n:14})}else k.cyl(cx+.78,.1,-.1,.1,.08,'#1b1d21',{rz:PI/2,n:16});
    const m=k.build();m.children.forEach(x=>{x.castShadow=x.receiveShadow=true});G.add(m)}
  mend(done){const S=this.S,g=this.cb;S.tween(.35,k=>{g.scale.setScalar(1-.06*Math.sin(k*PI))},ease.out,()=>{this.part('');S.puff(0,.3,-159.2,14,{s:.3,c:'#ffffff',up:.9,sp:2,l:.5});if(done)done()})}
  look(w,snap){const S=this.S,wide=(S.Y.W-S.pads.l-S.pads.r)>(S.Y.H-S.pads.t-S.pads.b)*1.15;this.at=w;if(w==='brake'){S.shc={x:.8,z:-160};const f=this.f,park=f==='park',arm=f==='adj'||park;S.to({x:arm?(park?2.0:1.35):.05,y:arm?.3:-.02,z:-160,yaw:-.16,pitch:.1,w:arm?(park?3.6:3.8):2.95,h:2.9,snap:1});return}S.shc={x:0,z:0};
    const V={all:{x:0,y:1.5,z:0,yaw:.62,pitch:.18,w:wide?13:9.4,h:5},axle:{x:0,y:wide?.95:.8,z:.9,yaw:.3,pitch:.2,w:wide?7.4:4.3,h:2.9}}[w];S.to({...V,snap,sp:3.4})}
  step(dt){const v=this.spin?2.6*(1-this.br*.72):0;this.sp+=(v-this.sp)*Math.min(1,dt*5);for(const[m]of this.R)m.rotation.z+=this.sp*dt*3.4;for(const w of this.W){if(w.i===this.ax&&this.spin)w.a-=this.sp*dt;w.m.rotation.z=w.a}if(this.spin&&this.br>.55&&!this.S.calm&&Math.random()<dt*this.br*14)this.S.puff((Math.random()-.5)*.5,.12,1.05*(Math.random()<.5?1:-1),1,{s:.16,c:'#dfe3e7',up:.6,sp:.5,l:.5});this.L.position.y=this.spin?-.02+Math.sin(this.S.T*46)*.0025*(1+this.br*2):this.L.position.y}
}
