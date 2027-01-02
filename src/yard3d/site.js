// Your own yard: every building on a plot round a one-way loop, lorries going round it and staff walking in. Logic and rules are in job_site.js. x to the right, -z is the far end.
// It's the same place as the front page (home.js), seen from higher up: 4 columns (A B C D) x up to 6 rows, the lorry park and the gates at the bottom.
import * as T from 'three';
import {Town,DIM,LIGHT} from './home.js';
import {Bld,person} from './bld.js';
import {veh,ease} from './hand.js';
const PI=Math.PI;
export class Site{
  constructor(S,o){const{PW,PD,LN,CX,LA,LB,EX}=DIM;Object.assign(this,{PW,PD,LN,CX,LA,LB,EX});const q=LIGHT.day;S.L={b:'#8ea65c',si:4.2,sky:q.sky,gr:q.gr,hi:1,env:.36,ex:1.04,p:[-52,62,34],far:330,r:70};S.s.background=new T.Color('#8ea65c');S.sun.color.set(q.sun);S.hemi.color.set(q.sky);S.hemi.groundColor.set(q.gr);S.amb=S.ambT=1;S.sun.shadow.normalBias=.07;
    this.S=S;this.o=o;this.b={};this.R=0;this.fr=0;this.set(o,1)}
  off(){this.S.sun.shadow.normalBias=.04}
  zOf(r){return(r-(this.R-1)/2)*this.PD}
  at(s){return[this.CX[s&3],this.zOf(s>>2)]}
  // o = {R rows, p {building: plot}, x crossing row, bad [plots], tier}
  set(o,snap){const S=this.S,G=S.w;this.o=Object.assign(this.o,o);if(o.R!==this.R){this.R=o.R;this.ground();for(const k in this.b){S.drop(this.b[k].g);delete this.b[k]}}
    for(const k in this.b)if(this.o.p[k]===undefined){S.drop(this.b[k].g);delete this.b[k]}
    for(const k in this.o.p){const[x,z]=this.at(this.o.p[k]);let q=this.b[k];if(!q){const g=new T.Group(),b=new Bld();this.t.o.p=this.o.p;this.t.make(k,b,g);g.add(b.build());q=this.b[k]={g,x,z,y:0};g.position.set(x,0,z);G.add(g);if(!snap&&!S.calm)S.tween(.45,e=>g.scale.setScalar(.2+.8*e),ease.back)}else if(q.x!==x||q.z!==z){const x0=q.g.position.x,z0=q.g.position.z;q.x=x;q.z=z;if(snap||this.held===k)q.g.position.set(x,0,z);else S.tween(.42,e=>{q.g.position.x=x0+(x-x0)*e;q.g.position.z=z0+(z-z0)*e;q.hop=Math.sin(e*PI)*2.8},ease.io,()=>{q.hop=0;S.puff(x,.3,z+3.6,8,{s:.9,c:'#e8edf2',up:.9,sp:2.9})})}}
    this.plots();this.cross();this.walkers();if(snap)this.look(1);else this.look()}
  // the ground, the town and the gates are the front page's own
  ground(){const S=this.S,G=S.w;if(this.gr)S.drop(this.gr);const g=this.gr=new T.Group(),t=this.t=Object.create(Town.prototype);Object.assign(t,{R:this.R,H:this.R*this.PD/2,G:g,gl:[],ms:[],wx:'',o:{tier:this.o.tier??1,kit:{},p:{},x:-1,site:1,n:3,R:this.R,sign:this.o.sign||this.o.name,name:this.o.name,col:this.o.col}});t.zt=-t.H-this.LN/2;Town.own(this.o.col);t.place();t.town();t.noland=1;t.yard();for(const m of[...t.gl,...t.ms])m.visible=false;g.traverse(m=>{if(m.userData.k==='lit2')m.visible=false});G.add(g);this.H=t.H;this.zt=t.zt;
    if(!this.L){this.L=['box','flat'].map(kd=>{const v=veh(kd,this.o.col,this.o.name);G.add(v.g);return v})}this.leg()}
  // the loop as points, with round corners
  leg(){const H=this.H,zl=H+DIM.ZL,P=[[this.LA,zl],[this.LA,this.zt],[this.LB,this.zt],[this.LB,zl]],Q=[],rad=5;P.forEach((p,i)=>{const a=P[(i+3)%4],c=P[(i+1)%4],u=Math.hypot(a[0]-p[0],a[1]-p[1]),v=Math.hypot(c[0]-p[0],c[1]-p[1]),s=[p[0]+(a[0]-p[0])/u*rad,p[1]+(a[1]-p[1])/u*rad],e=[p[0]+(c[0]-p[0])/v*rad,p[1]+(c[1]-p[1])/v*rad];for(let j=0;j<=10;j++){const t=j/10,w=1-t;Q.push([w*w*s[0]+2*w*t*p[0]+t*t*e[0],w*w*s[1]+2*w*t*p[1]+t*t*e[1]])}});
    const D=[0];for(let i=1;i<=Q.length;i++)D.push(D[i-1]+Math.hypot(Q[i%Q.length][0]-Q[i-1][0],Q[i%Q.length][1]-Q[i-1][1]));this.Q=Q;this.D=D;this.len=D[Q.length]}
  on(s){s=(s%this.len+this.len)%this.len;let i=0;while(this.D[i+1]<s)i++;const a=this.Q[i],b=this.Q[(i+1)%this.Q.length],t=(s-this.D[i])/Math.max(.001,this.D[i+1]-this.D[i]);return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}
  // empty plots, and red or yellow round a building
  plots(){const S=this.S,G=S.w,{PW,PD}=this;if(this.pg)S.drop(this.pg);const g=this.pg=new T.Group(),k=new Bld(),used=Object.values(this.o.p),bad=this.o.bad||[],f=(x,z,w,d,y,c)=>k.flat('lit',x,z,w,d,y,c);const ring=(s,c,w,y)=>{const[x,z]=this.at(s),a=PW-.7,d=PD-.7;for(const e of[-1,1]){f(x,z+e*d/2,a+w,w,y,c);f(x+e*a/2,z,w,d,y,c)}};
    for(let s=0;s<this.R*4;s++){const[x,z]=this.at(s),sel=this.o.sel===s;if(!used.includes(s)){k.flat('grass',x,z,PW-1.2,PD-1.2,.05,'#b3ad7e');ring(s,'#f4f2ea',.24,.07);const c=this.o.sel!==undefined&&this.o.sel!==null&&this.o.sel!=='x'?'#ffcc00':'#f4f2ea';f(x,z,3.2,.62,.1,c);f(x,z,.62,3.2,.1,c)}if(bad.includes(s))ring(s,'#e0281c',.8,.11);if(sel||this.o.tap===s)ring(s,'#ffcc00',.8,.13);if(this.o.good===s){f(x,z,PW-1.6,PD-1.6,.1,'#3aa763');ring(s,'#0f8a3f',.95,.15)}}
    g.add(k.build());/* an arrow bobbing over the plot to tap */this.arr=null;if(typeof this.o.good==='number'){const[x,z]=this.at(this.o.good),a=new Bld();a.add('lit',new T.CylinderGeometry(1.9,.04,2.7,4),0,1.35,0,'#23b45b',{ao:0});a.on('lit',0,2.7,0,1.5,2.7,1.5,'#23b45b',{ao:0});const m=a.build();m.position.set(x,6.5,z-.7);g.add(m);this.arr=m}G.add(g)}
  cross(){const S=this.S,G=S.w,{LA,LN,PD}=this;if(this.cg)S.drop(this.cg);const g=this.cg=new T.Group(),k=new Bld(),z=this.zOf(this.o.x),on=this.o.sel==='x'||this.o.tap==='x',gr=typeof this.o.good==='string'?+this.o.good.slice(1):-1,bar=(zz,c,y,d)=>{for(let i=0;i<8;i++)k.flat('lit',LA-LN/2+.55+i,zz,.58,d,y,c)};if(gr>=0)k.flat('lit',LA,this.zOf(gr),LN-.4,4.6,.1,'#3aa763');bar(z,on?'#ffcc00':'#f4f2ea',.12,3.7);if(on)for(let r=0;r<this.R;r++)if(r!==this.o.x)bar(this.zOf(r),'#b8a24a',.09,3.4);
    for(const e of[-1,1])for(const s of[-1,1]){k.cyl('gloss',LA+e*(LN/2+.2),0,z+s*2.6,.13,2,'#f4f2ea',{n:10});k.add('lit',new T.SphereGeometry(.34,14,10),LA+e*(LN/2+.2),2.2,z+s*2.6,'#ff9a1a',{ao:0})}g.add(k.build());G.add(g)}
  // staff: from their cars, up the walkway, and into the room they work in. Anybody who has to cross where there's no crossing is in a red circle
  walkers(){const S=this.S,G=S.w,{PW,PD,LN,LA,LB,EX,CX}=this;(this.W||[]).forEach(w=>S.drop(w.g));this.W=[];const H=this.H,Rm=(this.o.rooms||[]).filter(k=>this.o.p[k]!==undefined);Rm.slice(0,7).forEach((k,i)=>{const s=this.o.p[k],c=s&3,r=s>>2,[x,z]=this.at(s),zr=z+PD/2-.7,P=[[-EX-8-i%3*4,H+12.2],[-EX-2.4,H+12.2]];let bad=0;if(c===0)P.push([-EX-2.4,zr],[x-1,zr]);else{const okx=c===1&&r===this.o.x,zc=okx?this.zOf(this.o.x):zr;P.push([-EX-2.4,zr],[CX[0]+PW/2-.4,zr]);if(okx)P.push([LA-LN/2+.1,zc],[LA+LN/2,zc]);if(c>2)P.push([LB+LN/2,zr]);P.push([x-1,zr]);bad=okx?0:1}
      const g=person(['#ffcc00','#ff8a1f','#9be15d'][i%3],'#ffffff');g.scale.setScalar(1.35);G.add(g);let L=0;const D=[0];for(let j=1;j<P.length;j++){L+=Math.hypot(P[j][0]-P[j-1][0],P[j][1]-P[j-1][1]);D.push(L)}let rg=null;if(bad){rg=new T.Mesh(new T.TorusGeometry(1.5,.2,8,30).rotateX(PI/2),new T.MeshBasicMaterial({color:'#e0281c'}));g.add(rg);rg.position.y=.16;rg.visible=false}this.W.push({g,P,D,L,t:(i*.37%1)*(L/3.4+3),rg,x0:c===1?[LA-LN/2,LA+LN/2]:[LA-LN/2,99]})})}
  step(dt){const t=this.S.T;if(this.arr)this.arr.position.y=6.8+Math.sin(t*4.5)*.9;this.fr+=dt;if(this.L&&this.Q)this.L.forEach((v,i)=>{const s=this.fr*5.6+i*this.len/2,a=this.on(s),b=this.on(s+4.4),n=Math.atan2(b[1]-a[1],b[0]-a[0]);v.g.position.set(a[0]-Math.cos(n)*1.4,.04,a[1]-Math.sin(n)*1.4);v.g.rotation.y=-n});
    for(const w of this.W||[]){w.t+=dt;const T_=w.L/3.4+3.4,q=w.t%T_,d=Math.min(w.L,q*3.4);let i=1;while(i<w.D.length-1&&w.D[i]<d)i++;const a=w.P[i-1],b=w.P[i],u=(d-w.D[i-1])/Math.max(.01,w.D[i]-w.D[i-1]),x=a[0]+(b[0]-a[0])*u,z=a[1]+(b[1]-a[1])*u;w.g.position.set(x,.05+Math.abs(Math.sin(w.t*7))*.07,z);w.g.rotation.y=Math.atan2(-(b[1]-a[1]),b[0]-a[0]);w.g.visible=d<w.L;if(w.rg)w.rg.visible=x>w.x0[0]&&x<w.x0[1]}
    for(const k in this.b){const q=this.b[k],up=this.held===k?2.7:this.o.sel===this.o.p[k]||this.o.tap===this.o.p[k]?.9+.5*Math.sin(t*4):0;q.y+=(up-q.y)*Math.min(1,dt*12);q.g.position.y=q.y+(q.hop||0)}}
  // the plot under a finger, 'x' for the crossing, or -1
  hit(px,py){const{PW,PD,LN,LA,CX}=this,g=this.S.ground(px,py,.7),r=Math.round(g.z/PD+(this.R-1)/2);if(r<0||r>=this.R)return -1;if(Math.abs(g.x-LA)<LN/2)return'x'+r;for(let c=0;c<4;c++)if(Math.abs(g.x-CX[c])<PW/2+(c%3?.1:2.2))return r*4+c;return -1}
  drag(k,px,py){const g=this.S.ground(px,py,.7);this.held=k;const q=this.b[k];if(q){q.g.position.x=g.x;q.g.position.z=g.z}}
  free(k){this.held=null;const q=this.b[k];if(q){const x0=q.g.position.x,z0=q.g.position.z;if(Math.hypot(x0-q.x,z0-q.z)>.1)this.S.tween(.25,e=>{q.g.position.x=x0+(q.x-x0)*e;q.g.position.z=z0+(q.z-z0)*e},ease.out)}}
  scr(s){const[x,z]=this.at(s);return this.S.scr(x,.3,z+this.PD/2-1.5)}
  xscr(){return this.S.scr(this.LA,.3,this.zOf(this.o.x))}
  look(snap){const S=this.S,P=S.pads,wide=S.Y.W>=640&&(S.Y.W-P.l-P.r)>(S.Y.H-P.t-P.b)*1.15;/* a phone is always square on and as close as 4 columns allow, or the names don't fit */S.shr=Math.max(58,this.H+44);S.shc={x:-2,z:4};S.to({x:wide?-4:-2,y:0,z:wide?3:5,yaw:wide?.1:0,pitch:wide?.84:.93,w:wide?96:2*this.EX+9,h:(2*this.H+this.LN+27)*(wide?.84:.8)+5,snap})}
  won(){this.S.puff(0,5,0,40,{c:['#ffcc00','#1fd065','#ffffff'],s:1.1,up:12,sp:16,g:12,l:1.6,r:14})}
}
