// Plate it up: a bare lorry, and the plates and diamonds go on it one place at a time. x runs from the back of the lorry (0) to the front, +z is towards you.
import * as T from 'three';
import {Kit} from '../idle/models.js';
import {veh,floor,blob,cone,ease} from './hand.js';
const PI=Math.PI,V3=(x,y,z)=>new T.Vector3(x,y,z);
// where things go: [x, y, z, which way it faces]. p plate, a and b diamonds
const AT={curt:{fp:[8.87,1.1,-.52,1],fa:[8.87,1.1,.52,1],sp:[1.6,1.62,1.235,0],sa:[6.0,1.78,1.235,0],sb:[4.9,1.78,1.235,0],bp:[-.14,1.5,.62,-1],ba:[-.14,1.5,-.3,-1],bb:[-.14,1.5,-1.0,-1]},
tank:{fp:[8.87,1.1,-.52,1],fa:[8.87,1.1,.52,1],sp:[1.75,1.52,1.27,0],sa:[6.1,2.18,1.2,0],sb:[5.15,2.18,1.2,0],bp:[-.98,1.5,.62,-1],ba:[-.98,1.5,-.24,-1],bb:[-.98,1.5,-.98,-1]}};
export class Plate{
  constructor(S,o){this.S=S;this.o=o;const G=S.w;S.light('out');S.shr=11;S.shc={x:0,z:0};
    G.add(floor('grass',-60,60,-60,-9,-.1,{m:9}));G.add(floor('con',-60,60,-9,40,0,{m:5.4,r:.9}));const k=new Kit(),bar=(x,z,w,d,c='#ffcc00')=>k.box(x,.012,z,w,.02,d,c,{r:0,flat:1});
    for(const z of[-1.9,1.9])bar(0,z,15,.12);for(const x of[-7.5,7.5])bar(x,0,.12,3.9);
    // the chemical store and a bund, with a fence and trees behind
    k.box(-4,2.0,-8,9,4,3.4,'#e9edf2',{r:.05});k.box(-4,4.05,-8,9.3,.2,3.7,'#1f3a63',{r:.03});for(const x of[-6.4,-1.8]){k.box(x,1.5,-6.28,2.6,3,.08,'#c3ccd6',{r:.02});for(let j=0;j<6;j++)k.box(x,.35+j*.46,-6.22,2.5,.05,.03,'#a9b4c1',{r:0})}k.box(-4,3.45,-6.27,2.2,.5,.05,'#ffcc00',{r:.02});
    for(let i=0;i<4;i++){k.cyl(3.2+i*.72,.72,-6.9,.32,1.0,['#2f6fc6','#e2362b','#2f6fc6','#0f9d7a'][i],{n:22,m:'g'});for(const y of[.5,.9])k.cyl(3.2+i*.72,y,-6.9,.335,.05,'#dfe5ec',{n:22})}k.box(4.3,.14,-6.9,3.5,.2,1.2,'#ffb800',{r:.03});
    for(let i=0;i<34;i++)k.box(-33+i*2,1,-9.4,.08,2,.08,'#8d99a8',{r:.01});for(const y of[.6,1.3,1.95])k.box(0,y,-9.4,66,.05,.05,'#8d99a8',{r:0});for(const[x,z]of[[-7.2,3.2],[7.3,3.1],[8.6,-3.6]])cone(k,x,z,1.05);
    const m=k.build();m.children.forEach(x=>x.receiveShadow=true);G.add(m);this.L=null;this.car(o.kind);this.at('all',1)}
  car(kind){const G=this.S.w,old=this.L,L=this.L=new T.Group(),v=veh(kind,this.o.col,this.o.name,{bare:1});this.kind=kind;this.sg={};L.add(v.g);const b=blob(12,4.4,.6);b.position.set(4.3,.016,0);L.add(b);const x=k=>AT[kind][k];
    // something for the signs to sit on
    const q=new Kit();q.box(x('bp')[0]+.03,1.5,-.18,.05,.86,2.36,'#eef1f4',{r:.02});if(kind==='tank'){for(const s of[-1,1]){q.box(1.75,1.52,s*1.2,1.0,.66,.05,'#eef1f4',{r:.02});q.box(1.75,1.12,s*1.16,.08,.3,.08,'#8d99a8',{r:.01})}for(const z of[-.8,.6])q.box(x('bp')[0]+.45,1.5,z,.9,.07,.07,'#8d99a8',{r:.01})}L.add(q.build());
    const g=new T.Group();g.add(L);L.position.x=-4.35;G.add(g);this.g=g;if(old){const og=old.parent;this.S.drop(og);g.position.x=-26;this.S.tween(1.1,k=>{g.position.x=-26*(1-k)},ease.out,()=>this.S.puff(-4,.2,0,6,{s:.5,c:'#dfe3e7',up:.6,l:.6}))}}
  // the camera: front, side, back or the whole lorry
  at(w,snap){const S=this.S,wide=(S.Y.W-S.pads.l-S.pads.r)>(S.Y.H-S.pads.t-S.pads.b)*1.15,V={all:{x:0,y:1.6,z:0,yaw:.62,pitch:.24,w:wide?13:10.4,h:5.4},f:{x:4.6,y:1.62,z:0,yaw:PI/2-.34,pitch:.1,w:3.7,h:3.6},s:{x:0,y:1.7,z:1.2,yaw:.02,pitch:.1,w:wide?11:7.6,h:4.2},b:{x:this.kind==='tank'?-5.3:-4.4,y:1.7,z:0,yaw:-PI/2+.3,pitch:.1,w:3.6,h:3.5}}[w];S.to({...V,snap,sp:4});this.w=w}
  tex(url){this.tx=this.tx||{};if(this.tx[url])return this.tx[url];const c=document.createElement('canvas');c.width=c.height=384;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const i=new Image();i.onload=()=>{const x=c.getContext('2d');x.drawImage(i,0,0,384,384);t.needsUpdate=true};i.src=url;return this.tx[url]=t}
  plate(n){const id='p'+n;this.tx=this.tx||{};if(this.tx[id])return this.tx[id];const c=document.createElement('canvas');c.width=512;c.height=384;const x=c.getContext('2d');x.fillStyle='#111';x.fillRect(0,0,512,384);x.fillStyle='#ff7a00';x.fillRect(18,18,476,348);if(n){const[h,u]=n.split('/');x.fillStyle='#111';x.fillRect(18,184,476,16);x.font='800 138px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(h,256,106);x.fillText(u,256,288)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return this.tx[id]=t}
  // s = {t:'plate', n:'33/1203' or ''} or {t:'dia', url}. null takes it off. The sides are done together
  put(slot,s){const o=this.sg[slot];if(o){o.forEach(g=>this.S.drop(g));delete this.sg[slot]}if(!s)return;const[x,y,z,d]=AT[this.kind][slot],mk=side=>{const pl=s.t==='plate',w=pl?.62:.74,h=pl?.465:.74,g=new T.Group(),m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:pl?this.plate(s.n):this.tex(s.url),transparent:!pl,alphaTest:pl?0:.5,roughness:.45,emissive:'#ffffff',emissiveMap:pl?this.plate(s.n):this.tex(s.url),emissiveIntensity:.3}));m.position.z=.022;g.add(m);if(pl){const k=new Kit();k.box(0,0,0,w,h,.035,'#1b1d21',{r:.008});g.add(k.build())}g.position.set(x,y,z*side);g.rotation.y=d===1?PI/2:d===-1?-PI/2:side<0?PI:0;this.L.add(g);return g},L=d===0?[mk(1),mk(-1)]:[mk(1)];this.sg[slot]=L;if(!this.S.calm)L.forEach(g=>this.S.tween(.24,k=>g.scale.setScalar(1+.6*(1-k)),ease.out))}
  scr(slot){const[x,y,z,d]=AT[this.kind][slot],p=this.L.localToWorld(V3(x,y,z)),h=slot[1]==='p'?[.31,.235]:[.37,.37],a=this.S.scr(p.x,p.y,p.z),t=this.S.scr(p.x,p.y+h[1],p.z),e=d===0?this.S.scr(p.x+h[0],p.y,p.z):this.S.scr(p.x,p.y,p.z+h[0]);return[a[0],a[1],Math.max(30,Math.abs(e[0]-a[0])*2),Math.max(26,Math.abs(t[1]-a[1])*2)]}
  go(done){const g=this.g,S=this.S;this.at('all');S.tween(1.5,k=>{g.position.x=k*30;if(Math.random()<.3)S.puff(-4.4+g.position.x,.3,.4,1,{s:.6,c:'#dfe3e7',up:.7,l:.8})},ease.in,done)}
  step(){}
}
