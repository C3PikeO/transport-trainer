// On foot: walk round a scene and look about, at eye height. Used by Couple up, Border check, Tanker delivery and Spill.
// x, z = where he's standing, a = the way he's facing (0 = +x, turning left is positive), t = looking up or down, h = eye height (crouch by setting H).
// B = things he can't walk through: [x, z, half length, half width, bottom, top, name]. R = the edge of where he can go [x0, x1, z0, z1]
import * as T from 'three';
const V3=(x,y,z)=>new T.Vector3(x,y,z),nA=a=>Math.atan2(Math.sin(a),Math.cos(a));
export class Foot{
  constructor(set,o){this.set=set;this.S=set.S;Object.assign(this,{x:0,z:0,a:0,t:-.06,h:1.68,H:1.68,r:.3,B:[],R:[-20,20,-10,10],v:0,bob:0,way:null,lk:null},o);this.E={p:V3(0,0,0),at:V3(1,0,0),hf:o.hf||62,vf:o.vf||58,near:.06};
    if(o.torch){const L=this.L=new T.SpotLight('#fff4d8',o.torch,0,o.ta||.3,.6,0);this.S.w.add(L,L.target);this.tp=V3(0,1,0);this.ax=0;this.ay=0}this.eye()}
  on(){this.set.eye=this.E;this.eye()}
  hit(x,z,r=this.r){const R=this.R;if(x<R[0]+r||x>R[1]-r||z<R[2]+r||z>R[3]-r)return 1;for(const b of this.B)if((b[4]||0)<1.5&&Math.abs(x-b[0])<b[2]+r&&Math.abs(z-b[1])<b[3]+r)return 1;return 0}
  clear(x0,z0,x1,z1,r){const n=Math.ceil(Math.hypot(x1-x0,z1-z0)/.12)||1;for(let i=1;i<=n;i++)if(this.hit(x0+(x1-x0)*i/n,z0+(z1-z0)*i/n,r))return 0;return 1}
  // the way round whatever's between here and there
  find(x,z){const r=this.r-.02;if(this.clear(this.x,this.z,x,z,r))return[[x,z]];const C=.3,R=this.R,W=Math.ceil((R[1]-R[0])/C)+1,H=Math.ceil((R[3]-R[2])/C)+1,id=(i,j)=>j*W+i,px=i=>R[0]+i*C,pz=j=>R[2]+j*C,ci=v=>Math.max(0,Math.min(W-1,Math.round((v-R[0])/C))),cj=v=>Math.max(0,Math.min(H-1,Math.round((v-R[2])/C))),bl=new Int8Array(W*H).fill(-1),B=(i,j)=>{const k=id(i,j);if(bl[k]<0)bl[k]=this.hit(px(i),pz(j),r)?1:0;return bl[k]};
    const D=new Float32Array(W*H).fill(1e9),F=new Int32Array(W*H).fill(-1),s=id(ci(this.x),cj(this.z)),t=id(ci(x),cj(z)),Q=[[0,s]];D[s]=0;let best=s,bd=1e9;const push=(d,k)=>{Q.push([d,k]);let i=Q.length-1;while(i){const p=(i-1)>>1;if(Q[p][0]<=Q[i][0])break;[Q[p],Q[i]]=[Q[i],Q[p]];i=p}},pop=()=>{const a=Q[0],b=Q.pop();if(Q.length){Q[0]=b;let i=0;for(;;){let m=i,l=2*i+1;if(l<Q.length&&Q[l][0]<Q[m][0])m=l;if(l+1<Q.length&&Q[l+1][0]<Q[m][0])m=l+1;if(m===i)break;[Q[m],Q[i]]=[Q[i],Q[m]];i=m}}return a};
    const h=(i,j)=>Math.hypot(px(i)-x,pz(j)-z)/C,G=new Uint8Array(W*H);while(Q.length){const[,k]=pop();if(G[k])continue;G[k]=1;const i=k%W,j=(k-i)/W,e=h(i,j);if(e<bd){bd=e;best=k}if(k===t)break;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){if(!a&&!b)continue;const u=i+a,w=j+b;if(u<0||w<0||u>=W||w>=H||B(u,w)||a&&b&&(B(i+a,j)||B(i,j+b)))continue;const q=id(u,w),d=D[k]+(a&&b?1.414:1);if(d<D[q]){D[q]=d;F[q]=k;push(d+h(u,w),q)}}}
    const P=[];for(let k=best;k>=0&&k!==s;k=F[k])P.push([px(k%W),pz((k-k%W)/W)]);P.reverse();if(best===t&&!this.hit(x,z,r))P.push([x,z]);/* pull the string tight */const O=[];let cx=this.x,cz=this.z,i=0;while(i<P.length){let j=P.length-1;while(j>i&&!this.clear(cx,cz,P[j][0],P[j][1],r))j--;O.push(P[j]);cx=P[j][0];cz=P[j][1];i=j+1}return O}
  // walk somewhere. at = what to look at when he's there, h = eye height there
  go(x,z,o,done){if(this.hit(x,z,this.r-.02)){/* it's taken: as near as he can get */let m=1e9,b=null;for(let r=.15;r<1.6&&!b;r+=.15)for(let q=0;q<16;q++){const X=x+Math.cos(q*.3927)*r,Z=z+Math.sin(q*.3927)*r;if(!this.hit(X,Z,this.r-.02)){const d=Math.hypot(X-this.x,Z-this.z);if(d<m){m=d;b=[X,Z]}}}if(b)[x,z]=b}this.way={P:this.find(x,z),o:o||{},done};this.lk=null;this.H=1.68;if(this.S.calm&&!this.way.o.slow){const P=this.way.P,e=P[P.length-1];if(e)[this.x,this.z]=e;this.way.P=[]}}
  stop(){this.way=null}
  // turn to look at something
  see(p,h){if(h)this.H=h;const d=Math.hypot(p[0]-this.x,p[2]-this.z);this.lk={a:Math.atan2(-(p[2]-this.z),p[0]-this.x),t:Math.max(-1.25,Math.min(1.1,Math.atan2(p[1]-this.H,d)))}}
  turn(dx,dy){this.lk=null;if(this.way)this.way.free=1;this.a+=dx;this.t=Math.max(-1.3,Math.min(1.15,this.t+dy))}
  // f = forward or back, w = turning, s = sideways
  step(dt,f=0,w=0,s=0){if(f||s||w){this.way=null;this.lk=null;if(f||s)this.H=this.stay||1.68}if(w)this.a+=w*dt;let sp=0;const W=this.way;if(W){const q=W.P[0];if(!q){this.way=null;if(W.o.at)this.see(W.o.at,W.o.h);else if(W.o.h)this.H=W.o.h;if(W.done)W.done()}else{const dx=q[0]-this.x,dz=q[1]-this.z,d=Math.hypot(dx,dz),m=Math.min(d,dt*(W.o.sp||2.3));if(d<.04)W.P.shift();else{this.x+=dx/d*m;this.z+=dz/d*m;sp=m/dt;if(!W.free){const L=W.P.length===1&&d<1.3&&W.o.at,g=L?Math.atan2(-(W.o.at[2]-this.z),W.o.at[0]-this.x):Math.atan2(-dz,dx);this.a+=nA((W.o.keep??g)-this.a)*Math.min(1,dt*4.5);this.t+=((W.o.tilt??(L?-.15:-.07))-this.t)*Math.min(1,dt*3)}}}}
    else if(f||s){const c=Math.cos(this.a),n=Math.sin(this.a),k=Math.min(1,Math.hypot(f,s)),X=(c*f+n*s),Z=(-n*f+c*s),l=Math.hypot(X,Z)||1,m=dt*(f<0?1.3:2)*k,nx=this.x+X/l*m,nz=this.z+Z/l*m;/* slide along whatever's in the way */if(!this.hit(nx,nz)){this.x=nx;this.z=nz;sp=m/dt}else if(!this.hit(nx,this.z)){this.x=nx;sp=.7}else if(!this.hit(this.x,nz)){this.z=nz;sp=.7}}
    if(this.lk){const k=Math.min(1,dt*5.5),e=nA(this.lk.a-this.a),g=this.lk.t-this.t;this.a+=e*k;this.t+=g*k;if(Math.abs(e)+Math.abs(g)<.006)this.lk=null}
    this.h+=(this.H-this.h)*Math.min(1,dt*6);this.v+=(sp-this.v)*Math.min(1,dt*9);const b0=this.bob;this.bob+=this.v*dt*1.75;if(this.foot&&Math.floor(this.bob)>Math.floor(b0)&&this.v>.5)this.foot();this.eye()}
  eye(){const E=this.E,c=Math.cos(this.t),y=this.h+(this.S.calm?0:Math.sin(this.bob*Math.PI*2)*.018*Math.min(1,this.v));E.p.set(this.x,y,this.z);E.at.set(this.x+Math.cos(this.a)*c*5,y+Math.sin(this.t)*5,this.z-Math.sin(this.a)*c*5);
    if(this.L){/* the torch is in his hand, a bit below and to the right, and points where he points it */const a=this.a-this.ax,t=this.t+this.ay,k=Math.cos(t);this.L.position.set(this.x+Math.sin(this.a)*.16,y-.14,this.z+Math.cos(this.a)*.16);this.tp.lerp(V3(E.p.x+Math.cos(a)*k*6,y+Math.sin(t)*6,E.p.z-Math.sin(a)*k*6),this.S.calm?1:.35);this.L.target.position.copy(this.tp);this.L.target.updateMatrixWorld()}}
  // can he see that spot from here? skip = the thing it's on
  open(p,skip){const o=this.E.p;for(const b of this.B){if(skip&&b[6]&&skip.includes(b[6]))continue;const lo=[b[0]-b[2],b[4]||0,b[1]-b[3]],hi=[b[0]+b[2],b[5]||4,b[1]+b[3]],O=[o.x,o.y,o.z];let a=.02,z=.97,m=0;for(let i=0;i<3&&!m;i++){const d=p[i]-O[i];if(Math.abs(d)<1e-6){if(O[i]<lo[i]||O[i]>hi[i])m=1;continue}let u=(lo[i]-O[i])/d,w=(hi[i]-O[i])/d;if(u>w)[u,w]=[w,u];a=Math.max(a,u);z=Math.min(z,w);if(a>z)m=1}if(!m)return 0}return 1}
  dist(p){return Math.hypot(p[0]-this.x,p[2]-this.z)}
  // is it in front of him, and where on the screen?
  scr(p){const E=this.E,d=(p[0]-E.p.x)*(E.at.x-E.p.x)+(p[1]-E.p.y)*(E.at.y-E.p.y)+(p[2]-E.p.z)*(E.at.z-E.p.z);return d<=.05?null:this.S.scr(p[0],p[1],p[2])}
}
