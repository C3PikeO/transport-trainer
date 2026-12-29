// The yard behind The Job. Made from the idle sample's scene, for 11 numbered bays, with the office at the front.
// The yard. Bays step away from the camera in a straight line up the screen; every bay is the same shape, moved.
import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {Kit,MATS,BRAND,label,lorry,man,forklift,tree,car,carton,plane} from '../idle/models.js';
import {PLACES,dress,palm,aca} from './places.js';
export const BAYS=['02','03','04','05','06','07','08','09','10','11','12'],N=BAYS.length;
const TH=28*Math.PI/180,PITCH=44*Math.PI/180,D=5.5,STEP=D/Math.cos(TH);
const SIDE=34*Math.PI/180;/* how far round from the road the big-window view stands */
const dv=new T.Vector3(Math.sin(TH),0,Math.cos(TH)),rv=new T.Vector3(Math.cos(TH),0,-Math.sin(TH));   // towards the camera, and right
// The road has two lanes. Lorries leave down the far one. Bays 1 to 3 come home up the near lane from the bottom gate, bays 4 to 6 down it from the top gate.
const LW=2.9,lane=(XR,R,sg)=>{const P=sg>0?Math.PI/2-TH:Math.PI/2+TH,A0=XR-R*Math.tan(P/2);return{A0,A1:A0+R*P,R,sg,x:A0+R*Math.sin(P),z:sg*(R-R*Math.cos(P)),dx:sg*dv.x,dz:sg*dv.z}};
const LI=lane(12.2,4.4,1),LU=lane(12.2,3.7,-1),LO=lane(12.2+LW/Math.cos(TH),4.4,1),ROADU=LI.x*rv.x+LI.z*rv.z+LW/2,SPL=6,home=i=>i<SPL?LU:LI;
export const bayPos=i=>new T.Vector3().addScaledVector(dv,-i*STEP);
const uv=(u,v,y=0)=>new T.Vector3().addScaledVector(rv,u).addScaledVector(dv,v).setY(y);
// where a point s metres along the way out is. road=1: coming down the road instead of out of the bay
function pt(s,road,o,L){if(s>=L.A1||road){const k=s-L.A1;o.x=L.x+L.dx*k;o.z=L.z+L.dz*k}else if(s<=L.A0){o.x=s;o.z=0}else{const a=(s-L.A0)/L.R;o.x=L.A0+L.R*Math.sin(a);o.z=L.sg*(L.R-L.R*Math.cos(a))}return o}
const SITE={
 day:{sun:'#ffedcc',si:2.7,sky:'#bcd9ff',gr:'#8fa56f',hi:.7,pos:[-14,26,16],grass:'#74ad3c',g2:'#67a034',bg:'#74ad3c',tr:['#4f9a3d','#5fab46','#458a3a'],exp:.92},
 eve:{sun:'#ffb35c',si:3.1,sky:'#c9b2c4',gr:'#a07a48',hi:.6,pos:[-24,15,12],grass:'#a3a64b',g2:'#959a42',bg:'#a3a64b',tr:['#c9822f','#b5662c','#8f9a3c'],exp:1.0},
 night:{sun:'#a9c0ff',si:1.7,sky:'#86a0e6',gr:'#3b4a6b',hi:1.15,pos:[-12,26,8],grass:'#3d7068',g2:'#376760',bg:'#3d7068',tr:['#2f6258','#387063','#2a574e'],exp:1.12,lit:1}};
const TAR=[{y:'#9c7548',y2:'#85613a',road:'#8a673f',line:null},{y:'#a3a8a9',y2:'#959a9c',road:'#646b73',line:'#ffffff'},{y:'#4d545e',y2:'#59616b',road:'#3a414b',line:'#ffd21f'}];
// seconds to slow down and to back into the bay, the speed round the corner out of the bay, and the usual speed on the road, in metres a second
const TD=2.6,VC=4.2,VN=10,RV=[4.6,6];
// distance covered t seconds into a smooth start that reaches speed 1 after d seconds (and nothing jumps at either end)
const run=(t,d)=>{if(t<=0)return 0;if(t>=d)return t-d/2;const u=t/d;return d*(u*u*u-u*u*u*u/2)};
// pulling out: up to walking-round-the-corner speed, hold it through the bend, then on up to v. And how long that takes to cover a distance
const goes=(t,v)=>VC*run(t,1.6)+(v-VC)*run(t-3.2,4),goesT=(d,v)=>(d+VC*.8+(v-VC)*5.2)/v;
export class Yard{
  constructor(cv){
    this.r=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});this.pr=Math.min(2,window.devicePixelRatio||1);this.r.setPixelRatio(this.pr);
    this.r.shadowMap.enabled=true;this.r.shadowMap.type=T.PCFSoftShadowMap;this.r.toneMapping=T.ACESFilmicToneMapping;
    this.s=new T.Scene();const pm=new T.PMREMGenerator(this.r);this.s.environment=pm.fromScene(new RoomEnvironment(),.04).texture;this.s.environmentIntensity=.28;
    this.cam=new T.PerspectiveCamera(16,1,10,400);this.hemi=new T.HemisphereLight('#fff','#888',1);this.sun=new T.DirectionalLight('#fff',3);this.sun.castShadow=true;this.sun.shadow.mapSize.set(2048,2048);this.sun.shadow.bias=-.0006;this.sun.shadow.normalBias=.05;this.s.add(this.hemi,this.sun,this.sun.target);
    this.world=new T.Group();this.s.add(this.world);this.nb=N;this.pl0='';this.v=[];this.bays=[];this.sched=[];this.T=0;this.view={n:2,pan:0,w:0,cv:null,sw:0,sv:0};this.pads={t:110,b:150};this.poofs=[];this.ray=new T.Raycaster();this.calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pg=new T.IcosahedronGeometry(.5,1);this.poofM=new T.InstancedMesh(pg,new T.MeshStandardMaterial({color:'#fff',roughness:1,transparent:true,opacity:.9}),70);this.poofM.count=0;this.poofM.frustumCulled=false;this.s.add(this.poofM);
    this.air=new T.InstancedMesh(new T.IcosahedronGeometry(.5,0),new T.MeshBasicMaterial({color:'#fff'}),260);this.air.count=0;this.air.frustumCulled=false;this.s.add(this.air);this.airP=Array.from({length:260},()=>[Math.random(),Math.random(),Math.random(),.6+Math.random()*.8,Math.random()*6.28]);this.props={};this.wx='';this.smk=0;
  }
  site(k){this.sk=k;const B=SITE[k];const S=this.S=this.wx==='snow'?{...B,...(k==='night'?{grass:'#8fa3c4',g2:'#8297b8',bg:'#8fa3c4',tr:['#9fb2cf','#7d93b5','#6f87a8'],exp:1}:{grass:'#e6edf3',g2:'#dbe5ee',bg:'#e6edf3',tr:['#dfe9ee','#c3d6d8','#a9c4bf'],sun:'#fff3e4',si:2.1,exp:.86}),snow:1}:this.pl0?{...B,...(({grass,g2,bg,tr})=>({grass,g2,bg,tr}))(PLACES[this.pl0])}:B;this.s.background=new T.Color(S.bg);this.sun.color.set(S.sun);this.sun.intensity=S.si;this.hemi.color.set(S.sky);this.hemi.groundColor.set(S.gr);this.hemi.intensity=S.hi;this.r.toneMappingExposure=S.exp}
  // which depot this is ('' = the home yard)
  place(k){this.pl0=k&&PLACES[k]?k:''}
  clear(g){g.traverse(o=>{if(o.isMesh){o.geometry.dispose();if(o.material.map&&o.material!==this.bmM)o.material.dispose()}});g.removeFromParent()}
  // everything that doesn't move
  build(st){
    if(this.stat)this.clear(this.stat);const G=this.stat=new T.Group();this.world.add(G);const S=this.S,t=st.tier,C=S.snow?{y:t?'#cfd7de':'#ded9d2',y2:t?'#c3ccd4':'#c4b7a6',road:t?'#98a2ac':'#a8998a',line:TAR[t].line&&'#f4f7fa'}:TAR[t],k=new Kit();
    const slab=(u0,u1,v0,v1,y,c,m)=>{const p=uv((u0+u1)/2,(v0+v1)/2);k.box(p.x,y-.1,p.z,u1-u0,.2,v1-v0,c,{ry:TH,r:0,flat:1,m})};
    const Pl=st.place&&PLACES[st.place],nb=this.nb=Pl?st.nb||3:N,V0=-(nb+(Pl?.42:1.6))*STEP,V1=2.6*STEP;
    k.box(0,-.35,-20,260,.4,260,S.grass,{r:0,flat:1});
    let rnd=7;const R_=()=>(rnd=(rnd*16807)%2147483647)/2147483647;
    for(let i=0;i<34;i++){const p=uv(-46+R_()*100,-92+R_()*120);k.cyl(p.x,-.145,p.z,2+R_()*5,.02,S.g2,{n:14,flat:1})}
    slab(-6.3,ROADU+3.3,Pl?V0:V0-20,V1+16,-.01,C.y);if(Pl)slab(ROADU-3.6,ROADU+3.3,V0-70,V0,-.01,C.y);
    const VR=Pl?V0-70:V0-40;slab(ROADU-2.95,ROADU+2.95,VR,V1+40,.02,C.road);
    if(t===0){for(let i=0;i<52;i++){const p=uv(-1+R_()*15,V0+R_()*(V1-V0));k.cyl(p.x,.0,p.z,.5+R_()*1.5,.03,C.y2,{n:12,flat:1})}
      for(const[u,v,r]of[[6.4,1.2,1.1],[7.4,-.62,.8],[5.2,-1.62,.9],[7.0,-2.4,1.0],[5.8,-3.5,1],[7.6,-4.6,.8],[6.6,-5.8,1],[7.2,-7.4,.9],[5.6,-8.6,1.1],[7,-10,.8]]){const p=uv(u,v*STEP);k.add(new T.CylinderGeometry(r,r,.03,24).scale(1.5,1,.8),p.x,.03,p.z,'#7d98a8',{m:'g',flat:1,ry:TH})}
      for(const s of[-2.2,-.7,.7,2.2])for(let i=0;i<50;i++){const p=uv(ROADU+s+R_()*.2,V0-10+i*2.4);k.box(p.x,.035,p.z,.42,.02,1.9,'#836443',{ry:TH,r:0,flat:1})}
    }else{for(const s of[-3,3])slab(ROADU+s-.09,ROADU+s+.09,VR,V1+40,.05,'#e9ecee');for(let i=0;i<48;i++)slab(ROADU-.08,ROADU+.08,VR+10+i*3.4,VR+10+i*3.4+1.5,.035,'#ffffff');
      for(let i=0;i<=nb;i++){const o=bayPos(i-.5);k.box(o.x+4.7,.02,o.z,7.8,.03,.13,C.line,{r:0,flat:1})}
      for(let i=0;i<nb;i++){const o=bayPos(i);const n=label(st.no?st.no[i]:BAYS[i],{c:C.line,h:1.2});n.rotation.order='YXZ';n.rotation.y=TH;n.rotation.x=-Math.PI/2;const np=uv(ROADU-3.85,-i*STEP+1.9);n.position.set(np.x,.05,np.z);G.add(n)}}
    // fence and planting on the right, trees all round
    for(let i=0;i<(Pl?52:58);i++){const v=(Pl?-78:V0-14)+i*2.1,p=uv(ROADU+3.7,v),h=t===0?1.0:1.7;k.box(p.x,h/2,p.z,.12,h,.12,t===0?'#8a6a48':'#8d969f',{ry:TH,r:0});if(t===0){for(const y of[.45,.85]){const q=uv(ROADU+3.7,v+1.05);k.box(q.x,y,q.z,.07,.14,2.1,'#a07d55',{ry:TH,r:0})}}else for(const y of[.35,.8,1.25,1.65]){const q=uv(ROADU+3.7,v+1.05);k.box(q.x,y,q.z,.04,.05,2.1,'#aab2ba',{ry:TH,r:0})}}
    if(t===2)for(let i=0;i<40;i++){const p=uv(ROADU+4.6,V0-6+i*2.6);k.box(p.x,.4,p.z,1,.9,2.2,S.tr[1],{ry:TH,r:.3,s:3})}
    const tp=[];if(Pl)dress(k,G,Pl,uv,TH,S);for(let i=0;i<230&&tp.length<(Pl?76:112);i++){const a=R_()<.55,u=a?ROADU+6.8+R_()*34:-11-R_()*34,v=-98+R_()*128;if(tp.every(q=>Math.hypot(q[0]-u,q[1]-v)>3)){tp.push([u,v]);const p=uv(u,v);const h=2.6+R_()*2.6;if(Pl&&(v<-19&&u<0))continue;if(Pl&&Pl.tree){(Pl.tree==='palm'?palm:aca)(k,p,h+1.4);continue}const tk=tree(h,S.tr[i%3]);for(const m in tk.p)for(const g of tk.p[m]){g.translate(p.x,-.15,p.z);k.p[m].push(g)}}}
    // houses across the fields, for wide screens
    (Pl?[]:[[24,-8],[31,-22],[-24,-20],[-30,2],[27,8],[29,-44],[-26,-52],[25,-66]]).forEach(([u,v],i)=>{const p=uv(u,v),w=['#f1e6d2','#d9b49a','#e6e0d6'][i%3];k.box(p.x,1.4,p.z,4,2.8,3.4,w,{r:.05});k.add(new T.CylinderGeometry(.1,2.9,1.8,4),p.x,3.6,p.z,'#a8543c',{ry:Math.PI/4});k.box(p.x+.6,1.6,p.z+1.72,.8,.8,.05,S.lit?'#ffe9a8':'#6d8296',{r:0,m:S.lit?'e':'g',flat:S.lit})});
    this.office(k,G,t);if(!Pl)this.shop(k,G,t,st.mick);
    if(S.lit||t===2)for(const[u,v]of[[ROADU+3.7,.9],[ROADU+3.7,-1.9],[ROADU+3.7,-4.7],[ROADU+3.7,-8.4]]){const p=uv(u,v*STEP);k.cyl(p.x,3,p.z,.09,6,'#5d6670',{n:8});const q=uv(u-.7,v*STEP);k.box(q.x,6,q.z,1.7,.16,.4,'#5d6670',{ry:TH,r:.04});k.box(q.x,5.9,q.z,1.2,.06,.32,'#fff3c4',{ry:TH,r:0,m:S.lit?'e':'m',flat:1});if(S.lit){const l=new T.PointLight('#ffd99a',60,16,1.8);const w=uv(u-1.6,v*STEP);l.position.set(w.x,5,w.z);G.add(l)}}
    this.kit(k,G,st.kit||{},t);this.portG=null;if(st.port&&!Pl){const pk=new Kit(),pg=this.portG=new T.Group();this.port(pk,pg);const pm=pk.build();pm.children.forEach(x=>{x.receiveShadow=true});pg.add(pm);G.add(pg)}const ch=!Pl&&st.ch||{};this.far2=ch.p2?6.2:ch.dgsa?3.6:1.8;if(ch.neb)this.safe(k,G,ch.neb);if(ch.dgsa)this.chem(k,G,ch.dgsa);if(ch.p2)this.proj(k,G,ch.p2,slab,S);
    const m=k.build();m.children.forEach(x=>{x.receiveShadow=true});G.add(m);
  }
  // things you buy for the yard, where you can see them
  kit(k,G,K,t){const on=(u,v)=>{const p=uv(u,v*STEP);return[p.x,p.z]};
    if(K.grit){const[x,z]=on(ROADU-4.3,2.05);k.box(x,.5,z,1.7,.9,1.1,'#ffcc00',{ry:TH,r:.12});k.box(x,1.02,z,1.8,.2,1.2,'#e0a800',{ry:TH,r:.08});const s=label('GRIT',{c:'#0d1b38',h:.5});s.rotation.y=TH;const q=uv(ROADU-4.3,2.05*STEP+.57);s.position.set(q.x,.52,q.z);G.add(s)}
    if(K.spill){const[x,z]=on(6.9,-(N-.2));k.box(x,.62,z,.85,1.15,.8,'#ffcc00',{ry:TH,r:.1});k.box(x,1.24,z,.92,.14,.88,'#2b3038',{ry:TH,r:.05});const s=label('SPILL KIT',{c:'#0d1b38',h:.2});s.rotation.y=TH;const q=uv(6.9,-(N-.2)*STEP+.42);s.position.set(q.x,.8,q.z);G.add(s)}
    if(K.fence)for(const v of[1.9,-.9,-3.4,-6,-9.5]){const[x,z]=on(ROADU+3.7,v);k.cyl(x,2.6,z,.09,5.2,'#5d6670',{n:8});k.box(x-.35,5.1,z,.75,.24,.26,'#f4f6f8',{r:.05});k.box(x-.78,5.1,z,.12,.2,.2,'#16202e',{m:'g',r:.03});k.box(x,5.45,z,.5,.14,.4,'#fff3c4',{m:'e',r:.03,flat:1})}
    if(K.height){const[x,z]=on(ROADU-3.4,2.5);for(const e of[-1.5,1.5]){const p=uv(ROADU-3.4+e,2.5*STEP);k.cyl(p.x,2.2,p.z,.08,4.4,'#5d6670',{n:8})}k.box(x,4.4,z,3.3,.34,.12,'#ffcc00',{ry:TH,r:.03});const s=label('CHECK YOUR HEIGHT',{c:'#0d1b38',h:.27});s.rotation.y=TH;const q=uv(ROADU-3.4,2.5*STEP+.08);s.position.set(q.x,4.4,q.z);G.add(s)}}
  // what the other courses put in the yard. n = the step you're on (one more thing each step)
  sign(k,G,u,v,txt,o={}){const p=uv(u,v*STEP),h=o.y||1.9,s=label(txt,{c:o.c||'#fff',bg:o.bg||'#1f8a4c',h:o.h||.5,pad:.5});s.rotation.y=TH;s.position.set(p.x,h,p.z);G.add(s);const w=s.geometry.parameters.width*.4;for(const e of[-1,1]){const q=uv(u+e*w,v*STEP-.06);k.cyl(q.x,h/2,q.z,.05,h,'#5d6670',{n:8})}}
  // NEBOSH: a painted walkway, bollards, fire points, a speed limit on the ground, an assembly point
  safe(k,G,n){const bar=(u0,u1,v0,v1,y,c)=>{const p=uv((u0+u1)/2,(v0+v1)/2);k.box(p.x,y,p.z,u1-u0,.02,v1-v0,c,{ry:TH,r:0,flat:1})},a=-(N-.35)*STEP,z=.55*STEP;bar(1.62,2.74,a,z,.035,'#2f9e5a');bar(1.5,1.62,a,z,.04,'#ffffff');bar(2.74,2.86,a,z,.04,'#ffffff');
    if(n>1)for(let i=0;i<N;i++){const o=bayPos(i);for(const x of[.55,1.35]){k.cyl(o.x+x,.55,o.z-2.75,.16,1.1,'#ffcc00',{n:12});k.cyl(o.x+x,.72,o.z-2.75,.168,.22,'#16202e',{n:12})}}
    if(n>2)for(const i of[0,3,6,9]){const o=bayPos(i);k.box(o.x-.9,1.05,o.z-2.95,.9,1.6,.42,'#d8322c',{r:.05});k.box(o.x-.42,1.25,o.z-2.95,.04,.6,.28,'#ffffff',{r:.02});k.box(o.x-.9,1.9,o.z-2.95,1.05,.12,.56,'#b8241f',{r:.03})}
    if(n>3)for(const i of[1.5,5.5,9.5]){const q=label('5 MPH',{c:'#ffffff',h:1.05});q.rotation.order='YXZ';q.rotation.y=TH;q.rotation.x=-Math.PI/2;const w=uv(ROADU+1.45,-i*STEP);q.position.set(w.x,.06,w.z);G.add(q)}
    if(n>4){this.sign(k,G,6.7,-(N+1.15),'ASSEMBLY POINT',{h:.62,y:2.5});this.sign(k,G,5.2,.62,'ASSEMBLY POINT',{h:.42,y:1.9})}
    if(n>5)for(const i of[2,6]){const o=bayPos(i-.5),p=uv(ROADU+3.3,-i*STEP);k.cyl(p.x,1.5,p.z,.07,3,'#5d6670',{n:8});k.add(new T.SphereGeometry(.62,20,12).scale(.35,1,1),p.x-.1,3.1,p.z,'#cfe3ee',{m:'c',ry:TH});k.add(new T.TorusGeometry(.62,.07,8,24),p.x-.12,3.1,p.z,'#ff7a1a',{ry:TH+Math.PI/2})}}
  // DGSA: a chemical store that grows. A yellow tray underneath catches a leak
  chem(k,G,n){const m=-(N+2.55)*STEP,box=(u,w,c)=>{const p=uv(u,m);k.box(p.x,.2,p.z,w+.7,.4,3.5,'#ffcc00',{ry:TH,r:.04});k.box(p.x,1.75,p.z,w,2.7,2.7,c,{ry:TH,r:.06});k.box(p.x,3.16,p.z,w+.2,.16,2.9,'#dfe5ea',{ry:TH,r:.04});for(const e of[-1,1]){const q=uv(u+e*w*.24,m+1.37);k.box(q.x,1.65,q.z,w*.44,2.3,.05,'#2a4d7a',{ry:TH,r:.02});const s=uv(u+e*w*.24,m+1.42);k.box(s.x,1.9,s.z,.72,.72,.04,e<0?'#e0352b':'#ff8a1f',{ry:TH,rz:Math.PI/4,r:.02});k.box(s.x,1.9,s.z,.56,.56,.06,e<0?'#f0524a':'#ffa64d',{ry:TH,rz:Math.PI/4,r:.01})}};
    box(1.2,4.6,'#3f76b5');if(n>1){const p=uv(5.1,m+.3);k.box(p.x,.16,p.z,2.5,.32,2.5,'#ffcc00',{ry:TH,r:.04});for(const[a,b]of[[-.55,-.55],[.55,-.55],[-.55,.55],[.55,.55]]){const q=uv(5.1+a,m+.3+b);k.cyl(q.x,.88,q.z,.44,1.12,a*b>0?'#2f7dd1':'#d14b3a',{n:18});k.cyl(q.x,1.0,q.z,.455,.06,'#eef1f4',{n:18})}}
    if(n>2)this.sign(k,G,5.1,-(N+2.02),'SPILL KIT INSIDE',{h:.34,y:1.15,bg:'#ffcc00',c:'#0d1b38'});
    if(n>3){const p=uv(1.2,m+1.36);k.box(p.x,3.75,p.z,2.3,1.1,.1,'#16202e',{ry:TH,r:.02});const q=uv(1.2,m+1.43);for(const[y,s]of[[4.02,'33'],[3.48,'1203']]){k.box(q.x,y,q.z,2.16,.47,.04,'#ff8a1f',{ry:TH,r:0});const l=label(s,{c:'#16202e',h:.42});l.rotation.y=TH;const w=uv(1.2,m+1.48);l.position.set(w.x,y,w.z);G.add(l)}}
    if(n>4)box(8.1,3.2,'#5b7f4a');if(n>5){for(const u of[-1.6,3.95]){const p=uv(u,m+2.6);k.cyl(p.x,2.3,p.z,.08,4.6,'#5d6670',{n:8})}const p=uv(1.2,m+.9);k.box(p.x,4.7,p.z,6.4,.16,4.3,'#f4f6f8',{ry:TH,rx:.05,r:.03})}}
  // PRINCE2: the new depot goes up at the far end, one stage at a time. 1 pegs and a sign, 2 foundations, 3 frame, 4 walls, 5 roof, 6 doors and windows, 7 open
  proj(k,G,n,slab,S){const m=-(N+4.35)*STEP,W=9.6,L=7.4,at=(a,b)=>uv(2.9+a,m+b),B=(a,y,b,w,h,d,c,o)=>{const p=at(a,b);k.box(p.x,y,p.z,w,h,d,c,Object.assign({ry:TH,r:.03},o))};slab(-6.3,ROADU-2.95,m-L,m+L*.6,-.02,n>6?'#5b636c':'#a98a5f');
    if(n<7){for(const a of[-1,1])for(const b of[-1,1])B(a*W/2,.6,b*L/2,.12,1.2,.12,'#ff7a1a');for(let i=0;i<5;i++)B(-4.4+i*2.2,.55,L/2+1.5,2.05,1.05,.07,i%2?'#ffffff':'#ff7a1a')}
    if(n===1){B(0,.05,0,W,.03,L,'#8d6d47',{r:0});B(-2.2,.55,-1,2.6,1.1,2,'#7d5c3a',{r:.4,s:3})}
    if(n>1)B(0,.16,0,W+.5,.34,L+.5,'#c9ced2');const H=5;
    if(n>2&&n<5)for(let i=0;i<4;i++)for(const b of[-1,1]){B(-W/2+.2+i*(W-.4)/3,H/2+.3,b*(L/2-.2),.26,H,.26,'#b8432f');B(0,H+.3,b*(L/2-.2),W-.2,.24,.24,'#b8432f')}
    if(n>2&&n<5)for(let i=0;i<4;i++)B(-W/2+.2+i*(W-.4)/3,H+.3,0,.22,.24,L-.3,'#b8432f');
    if(n===3||n===4){const p=at(W/2+1.9,-L/2);k.box(p.x,5.5,p.z,.5,11,.5,'#ffcc00',{ry:TH,r:.03});const q=at(W/2-2.2,-L/2);k.box(q.x,10.8,q.z,9.4,.42,.42,'#ffcc00',{ry:TH,r:.03});const r=at(-.8,-L/2);k.box(r.x,9.1,r.z,.05,3.1,.05,'#2b3038',{r:0});k.box(r.x,7.4,r.z,1.8,.3,1.1,'#b8432f',{ry:TH,r:.02})}
    const wl='#eef1f4',c=BRAND.col||'#1f5fd0';if(n===4){B(0,1.7,-L/2+.15,W,2.8,.2,wl);B(-W/2+.12,1.7,0,.2,2.8,L-.2,wl);B(W/2-.12,1.2,0,.2,1.8,L-.2,wl)}
    if(n>4){B(0,H/2+.3,0,W,H,L,wl);B(0,H+.45,0,W+.3,.34,L+.3,c);for(let i=0;i<12;i++)B(-W/2+.5+i*.8,H/2+.3,L/2+.02,.05,H-.1,.05,'#dbe1e6',{r:0});if(n===5)for(const a of[-3.2,-.9,1.4,3.7])B(a,1.75,L/2+.04,1.7,2.8,.06,'#8d6d47',{r:0})}
    if(n>5){for(const a of[-3.3,-.6])B(a,1.75,L/2+.06,2.3,2.9,.08,'#2a313b');for(const a of[-3.3,-.6])for(let j=0;j<6;j++)B(a,.55+j*.45,L/2+.11,2.1,.36,.04,'#dfe5ea',{r:.01});B(3,1.45,L/2+.06,1.1,2.3,.08,'#16305a');for(const a of[1.7,3,4.2])B(a,3.9,L/2+.06,1,.9,.06,S.lit?'#ffe9a8':'#7fb4d8',{m:S.lit?'e':'g',flat:!!S.lit})}
    if(n>6){const s=label(BRAND.name,{c:'#fff',bg:c,h:1.1,pad:.6}),w=s.geometry.parameters.width;if(w>6)s.scale.setScalar(6/w);s.rotation.y=TH;const p=at(-1.8,L/2+.16);s.position.set(p.x,4.3,p.z);G.add(s);for(let i=0;i<3;i++){const q=at(W/2+1.2+i*1.1,L/2+.8);k.cyl(q.x,2.6,q.z,.05,5.2,'#dfe4e9',{n:8});k.box(q.x+.5,4.8,q.z,.95,.62,.04,[c,'#ffcc00','#fff'][i],{r:0})}}
    else this.sign(k,G,2.9,-(N+4.35)+(L/2+1.9)/STEP,'NEW DEPOT',{h:.6,y:2.2,bg:'#16305a'})}
  // snow, or a gale. Snow means the ground and the roofs have to be drawn again
  weather(w,st){if(w===this.wx)return;const re=(w==='snow')!==(this.wx==='snow');this.wx=w;if(!re)return;this.site(this.sk);this.build(st);for(let i=0;i<N;i++)this.bay(i,st);this.people(st)}
  // what's wrong with lorry i, drawn on the lorry
  mark(i,k){const V=this.v[i];if(!V||V.mk===k)return;V.mk=k;if(V.fx){this.clear(V.fx);if(V.fl)this.clear(V.fl);V.fx=V.fl=null}if(!k||k==='wind'||k==='sick'||k==='inq')return;const c=new Kit(),kind=V.kind;
    if(k==='bridge'){const F={flat:[4.4,2.5,1.2],box:[4.0,3.35,2.34],fridge:[6.3,3.68,2.34],curt:[6.3,3.68,2.34],cont:[6.3,3.66,2.3]}[kind]||[2.6,3,2.3],[x,y,w]=F,q=kind==='cont'?'#1e9bd7':kind==='flat'?'#ffcc00':'#f4f6f8';
      if(kind==='flat'){c.box(x-1.2,y+.45,.5,2.4,.24,.26,q,{m:'g',rz:.7,ry:.5});c.box(x-2.6,1.98,-.3,1.3,.22,.24,q,{m:'g',ry:1})}
      else{c.box(x,y+.03,0,1.9,.12,w*.92,'#1b2027',{r:.02});for(const[a,b,rx,rz,l]of[[-.95,-.62,.2,.9,1.0],[-.8,.1,-.15,1.15,1.15],[-1.0,.75,-.3,.75,.95],[.75,-.4,.3,-.5,.8],[.6,.6,-.2,-.8,.7]])c.box(x+a,y+.38,b,l,.07,.62,q,{rx,rz,r:.01});for(let j=0;j<5;j++)c.box(x-.6+j*.32,y+.12,-.7+(j*37%5)*.34,.5,.05,.12,'#8d969f',{ry:j,rz:.4,r:0})}}
    if(k==='theft'){const L=kind==='flat'?0:1;if(L){const w=2.36,x=V.len>8?3:2.2;for(const s of[-1,1]){c.box(x,2.1,s*(w/2+.03),1.5,1.7,.03,'#15191f',{r:0});c.box(x+.86,1.75,s*(w/2+.18),.5,1.4,.05,'#d5dbe0',{ry:.5*s,r:.01});c.box(x-.3,1.5,s*(w/2-.02),.7,.5,.12,'#c99a62',{r:.02})}}}
    V.fx=c.build();V.body.add(V.fx);const h=new Kit(),L=V.len>8?7.4:V.len;for(const s of[-1,1])h.box(-.1,1.15,s*.95,.14,.26,.34,'#ff9d1c',{m:'e',r:.03,flat:1});V.fl=h.build();V.body.add(V.fl);V.fx.traverse(x=>x.userData.v=i);V.fl.traverse(x=>x.userData.v=i)}
  // things on the ground: a spill, boxes to pick up, a visitor's car
  prop(k,on,i=0){const P=this.props;if(!!P[k]===!!on)return;if(!on){this.clear(P[k]);delete P[k];return}const g=new T.Group();
    if(k==='spill'){const o=uv(8.6,-2.05*STEP);for(const[a,b,r,c]of[[0,0,1.5,'#262b36'],[1.3,.7,.95,'#2f3547'],[-1.25,.55,1.0,'#2a2f3c'],[.4,-1.2,.8,'#33334d'],[2.3,1.5,.5,'#262b36']]){const m=new T.Mesh(new T.CircleGeometry(r,28),new T.MeshStandardMaterial({color:c,roughness:.12,metalness:.35,polygonOffset:true,polygonOffsetFactor:-3}));m.rotation.x=-Math.PI/2;m.position.set(o.x+a,.075+r*.004,o.z+b);m.receiveShadow=true;g.add(m)}for(const[a,b]of[[-2.1,1.5],[2.9,-.5],[.2,2.1]]){const c=new Kit();c.cyl(0,.4,0,.24,.75,'#ff7a1a',{r2:.05,n:12});c.box(0,.05,0,.55,.08,.55,'#ff7a1a',{r:.02});c.cyl(0,.48,0,.16,.14,'#fff',{r2:.12,n:12});const m=c.build();m.position.set(o.x+a,0,o.z+b);g.add(m)}}
    if(k==='boxes'){const o=bayPos(i);[[2.7,2.5,.4],[4.3,3.4,1.1],[5.7,2.2,.1],[7.0,3.3,.7],[8.3,2.1,.2],[8.8,3.7,.9]].forEach(([x,z,r],j)=>{const m=carton();m.position.set(o.x+x,0,o.z+z);m.rotation.y=r;m.userData.b=j;g.add(m)})}
    if(k==='police'||k==='dvsa'){const c=car(k),p=uv(ROADU-4.4,.75*STEP);c.position.copy(p);c.rotation.y=TH+Math.PI/2;g.add(c);g.userData.fl=c.userData.fl;this.poof(p.clone(),8,'#ffffff',.9)}
    this.world.add(g);P[k]=g}
  goto(i){if(this.c0===undefined)return;this.view.pan=-i*STEP+1.2-this.c0}
  boxNear(px,py){const g=this.props.boxes;if(!g)return-1;let b=-1,d=46;g.children.forEach((m,j)=>{if(!m.visible)return;const[x,y]=this.scr(m.position.x,.5,m.position.z),e=Math.hypot(x-px,y-py);if(e<d){d=e;b=j}});return b}
  boxHit(j){const m=this.props.boxes&&this.props.boxes.children[j];if(!m||!m.visible)return null;m.visible=false;this.poof(m.position.clone(),6,'#f3e3c4',.8);return this.scr(m.position.x,1,m.position.z)}
  boxSkip(n){const g=this.props.boxes;if(g)g.children.forEach((m,j)=>{if(j<n)m.visible=false})}
  drift(dt){const w=this.wx,A=this.air;if(!w||this.calm){A.count=0;return}const sn=w==='snow',rn=w==='rain',n=sn?260:rn?190:70,W=this.view.w||24,c=uv(6,this.view.cv||0),m=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),R=W*1.5;A.count=n;const col=new T.Color();
    for(let i=0;i<n;i++){const p=this.airP[i];if(sn){p[1]-=dt*.16*p[3];p[0]+=dt*.018}else if(rn){p[1]-=dt*1.5*p[3];p[0]+=dt*.03}else{p[0]+=dt*.62*p[3];p[1]-=dt*.05;p[4]+=dt*7}p[0]-=Math.floor(p[0]);p[1]-=Math.floor(p[1]);const x=c.x+(p[0]-.5)*R+Math.sin(this.T*1.3+p[4])*.3,y=p[1]*(sn||rn?13:7)+.2,z=c.z+(p[2]-.5)*R*1.5,s=sn?.16+.13*p[3]:.2;rn?e.set(0,0,.12):e.set(p[4],p[4]*.7,0);q.setFromEuler(e);m.compose(new T.Vector3(x,y,z),q,sn?new T.Vector3(s,s,s):rn?new T.Vector3(.035,1.25,.035):new T.Vector3(s*2,s*.35,s*1.2));A.setMatrixAt(i,m);A.setColorAt(i,col.set(sn?'#ffffff':rn?'#c9d8f2':['#d8892f','#8a9a3c','#c4602e'][i%3]))}A.instanceMatrix.needsUpdate=true;if(A.instanceColor)A.instanceColor.needsUpdate=true}
  // a container stack and a crane behind the road, once you trade abroad
  port(k,G){const c=BRAND.col||'#1f5fd0',C=[c,'#f4f6f8',c,'#ffcc00','#c0392b'];for(let i=0;i<4;i++)for(let j=0;j<(i%2?2:3);j++){const p=uv(ROADU+8.2,(-1.2-i*1.35)*STEP);k.box(p.x,1.15+j*2.35,p.z,2.3,2.3,6.6,C[(i*2+j)%5],{ry:TH,r:.05});if(C[(i*2+j)%5]===c){const s=label(BRAND.name,{c:'#ffffff',h:.8});const W=s.geometry.parameters.width;if(W>5.6)s.scale.setScalar(5.6/W);s.rotation.y=TH-Math.PI/2;const q=uv(ROADU+8.2-1.18,(-1.2-i*1.35)*STEP);s.position.set(q.x,1.2+j*2.35,q.z);G.add(s)}}
    for(const v of[-.2,-6.4]){for(const u of[6.4,10.4]){const p=uv(ROADU+u,v*STEP);k.box(p.x,5.2,p.z,.4,10.4,.4,'#ffb800',{ry:TH,r:.04})}const q=uv(ROADU+8.4,v*STEP);k.box(q.x,10.2,q.z,5.2,.6,.6,'#ffb800',{ry:TH,r:.05})}const a=uv(ROADU+8.4,-3.3*STEP);k.box(a.x,10.6,a.z,.9,.7,6.4*STEP,'#ffb800',{ry:TH,r:.05});const h=uv(ROADU+8.4,-2.4*STEP);k.box(h.x,9.9,h.z,2.2,.5,1.6,'#2b3038',{ry:TH,r:.05});k.box(h.x,8.6,h.z,.06,2.4,.06,'#2b3038',{r:0})}
  // the firm's own plane goes over now and then
  fly(on){this.flyOn=on;if(!on&&this.pl){this.clear(this.pl);this.pl=null}this.plT=6}
  flyStep(dt){if(!this.flyOn||this.calm)return;if(!this.pl){this.plT-=dt;if(this.plT>0)return;this.pl=plane();this.pl.scale.setScalar(.62);this.pl.traverse(o=>{o.castShadow=false});this.world.add(this.pl);this.plS=0;this.plV=this.view.cv||0}
    this.plS+=dt/9;const u=this.plS,p=uv(-16+u*46,this.plV+7-u*22,11);this.pl.position.copy(p);this.pl.rotation.set(0,TH+.46,0);this.pl.rotation.z=Math.sin(this.T*.8)*.02;if(u>=1){this.clear(this.pl);this.pl=null;this.plT=26}}
  office(k,G,t){const p=uv(1.2,1.5*STEP);const X=p.x,Z=p.z,lit=this.S.lit,win=lit?'#ffe9a8':'#7fb4d8',wm=lit?'e':'g';
    if(t===0){k.box(X,1.45,Z,6.4,2.5,3,'#d8d2c2',{r:.08});k.box(X,2.78,Z,6.7,.2,3.3,'#8b8f8c',{r:.04});for(const x of[-1.9,.2])k.box(X+x,1.75,Z+1.52,1.3,.9,.06,win,{m:wm,r:.02,flat:lit});k.box(X+2.2,1.3,Z+1.52,.95,1.9,.07,'#4f6f8f',{r:.03});k.box(X+2.2,.2,Z+2.0,1.4,.35,.9,'#8a6a48',{r:.02});for(const x of[-2.8,2.8])k.box(X+x,.15,Z,.4,.4,2.8,'#8d8d88',{r:.02})}
    else if(t===1){k.box(X,2.6,Z,8,5.2,4,'#b5654a',{r:.06});k.box(X,5.3,Z,8.4,.35,4.4,'#e8e4da',{r:.05});for(const y of[1.6,3.9])for(const x of[-2.8,-.95,.95,2.8]){if(y<2&&x===.95)continue;k.box(X+x,y,Z+2.02,1.2,1.15,.06,win,{m:wm,r:.02,flat:lit});k.box(X+x,y-.68,Z+2.06,1.4,.14,.16,'#e8e4da',{r:.02})}k.box(X+.95,1.15,Z+2.02,1.2,2.2,.08,'#1f3a5f',{r:.03});k.box(X+.95,2.45,Z+2.5,1.9,.14,1.1,'#ffcc00',{r:.03})}
    else{k.box(X,2.9,Z,9,5.8,4.4,'#27466e',{m:'g',r:.08});for(let y=0;y<2;y++)for(let x=0;x<6;x++)k.box(X-3.6+x*1.44,1.5+y*2.6,Z+2.22,1.28,2.2,.08,lit&&(x*3+y)%4?'#ffe9a8':'#9fd0ee',{m:lit&&(x*3+y)%4?'e':'g',r:.03,flat:lit});k.box(X,5.95,Z,9.4,.34,4.8,'#f4f6f8',{r:.06});k.box(X,.0+2.45,Z+2.9,3.4,.18,1.5,'#ffcc00',{r:.04});for(let i=0;i<3;i++)k.box(X-2.8+i*2.8,6.3,Z,2.2,.1,2.6,'#1c3557',{rx:.25,m:'g',r:.02})}
    /* windows in the end wall, which is the one you see from the road */{const e=X+[3.2,4,4.5][t]+.02;for(let y=0;y<(t?2:1);y++)for(const z of t>1?[-1.35,0,1.35]:[-.95,.95]){k.box(e,[1.75,1.6,1.5][t]+y*[0,2.3,2.6][t],Z+z,.06,[.95,1.15,2.2][t],[1,1.2,1.2][t],t>1&&!lit?'#9fd0ee':win,{m:wm,r:.02,flat:lit})}}
    const h=[3.3,6.0,6.9][t],s=label(BRAND.sign,{c:'#0d1b38',bg:'#ffcc00',h:[.95,1.15,1.35][t],pad:.7});{const W=s.geometry.parameters.width,mx=[7.4,9.6,11.6][t];if(W>mx)s.scale.setScalar(mx/W)}s.position.set(X-(t?0:.7),h+.1,Z+(t?2.1:1.3));G.add(s);k.box(X-(t?0:.7),h-.5,Z+(t?2.0:1.2),.1,.8,.08,'#5d6670',{r:0})}
  shop(k,G,t,mick){const p=uv(2.2,-(N+.45)*STEP),X=p.x,Z=p.z,c=['#8f7358','#8fa3b3','#f2f4f6'][t];
    k.box(X-1.6,1.9,Z,5.4,3.8,4.2,c,{r:.05});k.box(X-1.6,3.9,Z,5.8,.26,4.6,['#6f4b38','#5b7186','#1d3a63'][t],{r:.05});k.box(X+1.12,1.5,Z,.08,2.8,2.9,'#2c323a',{r:.02});k.box(X+1.15,3.05,Z,.12,.3,3.1,'#ffcc00',{r:.02});
    if(t)for(let i=0;i<8;i++)k.box(X-4+i*.68,1.9,Z+2.12,.06,3.5,.04,t===1?'#7e93a4':'#dfe4e9',{r:0});
    for(const[a,b]of[[2.0,1.75],[2.35,1.75],[2.0,-1.7]])k.cyl(X+a-.2,.35,Z+b,.3,.7,['#d14b3a','#2f7dd1','#d14b3a'][a>2.2?1:0],{n:14});for(let i=0;i<3;i++)k.cyl(X+1.9,.16+i*.3,Z+2.7,.46,.28,'#1f2227',{n:16});
    const s=label('WORKSHOP',{c:'#fff',h:.62});s.position.set(X-1.6,2.9,Z+2.14);G.add(s)}
  shed(i,st){const t=st.tier,G=new T.Group(),k=new Kit(),lit=this.S.lit,w=D-.06;
    if(!st.r[i].l){ // plot that isn't open yet
      const c=t>0?'#aeb3b6':'#937250';k.box(-2.4,.06,0,4.6,.12,w-.4,c,{r:.02});for(const[x,z]of[[-.2,-2],[-.2,2],[-4.4,2],[-4.4,-2]]){k.cyl(x,.42,z,.2,.75,'#ff7a1a',{r2:.05,n:12});k.box(x,.1,z,.5,.08,.5,'#ff7a1a',{r:.02});k.cyl(x,.5,z,.135,.14,'#fff',{r2:.1,n:12})}
      k.box(-2.4,.42,-.5,1.1,.7,1.1,'#c99a62',{r:.03});k.box(-3.2,.32,.7,1.3,.5,.9,'#d8743f',{r:.03});G.add(k.build());return G}
    if(this.S.snow){const h=[3.62,4.22,4.9][t];k.box(-2.65,h,0,t?4.7:5.0,.24,w-.3,'#f7fafc',{r:.1,rz:t?0:.05})}
    if(t===0){const a=i%2?'#a8674a':'#9a7a5c';k.box(-2.6,1.65,0,4.9,3.3,w,a,{r:.03});for(let j=0;j<9;j++)k.box(-.13,1.65,-2.4+j*.6,.07,3.2,.08,'#7d5a44',{r:0});k.box(-2.6,3.45,0,5.4,.2,w+.1,'#7b4a35',{rz:.05,r:.03});for(let j=0;j<8;j++)k.box(-4.9+j*.68,3.58-.0+(j-3.5)*.034,0,.1,.08,w,'#925b42',{r:0});k.box(-.08,1.55,0,.14,2.7,3.0,'#5b4636',{r:.03});for(let j=0;j<5;j++)k.box(0,.5+j*.5,0,.05,.4,2.8,j%2?'#8d6f55':'#9d7d60',{r:.01});k.box(-1.2,3.7,1.4,1.3,.06,1.2,'#8d9aa3',{rz:.05,r:.01})}
    else{const wl=t===1?'#8fb0cc':'#f3f5f7',tr=t===1?'#4f6f8d':'#16305a',h=t===1?3.9:4.5;k.box(-2.7,h/2,0,5.1,h,w,wl,{r:.03});for(let j=0;j<8;j++)k.box(-.13,h/2,-2.45+j*.7,.05,h-.1,.06,t===1?'#7d9fbd':'#e2e7ec',{r:0});k.box(-2.7,h+.1,0,5.3,.3,w+.02,tr,{r:.04});k.box(-2.7,h+.28,0,4.8,.06,w-.5,t===1?'#a9b9c6':'#c9d1d9',{r:0});
      if(t===2){k.box(-.1,h-.75,0,.12,.26,w,'#ffcc00',{r:0});for(const z of[-1.3,1.3]){k.box(-3.2,h+.5,z,2.6,.08,1.9,'#1c3557',{rz:.16,m:'g',r:.02});for(let q=-1;q<2;q++)k.box(-3.2+q*.8,h+.555+q*.13,z,.04,.02,1.9,'#8fb0d6',{rz:.16,r:0})}}else k.box(-3,h+.55,.9,1.2,.6,1.2,'#c9d2d9',{r:.06});
      k.box(-.06,1.65,0,.14,3.0,3.1,'#2a313b',{r:.04});for(let j=0;j<7;j++)k.box(.0,.5+j*.4,0,.05,.32,2.8,t===1?'#dfe5ea':'#ffcc00',{r:.01,m:'g'});for(const z of[-1.75,1.75])k.box(.02,.55,z,.2,.8,.3,'#1b1f26',{r:.05});for(const z of[-1.75,1.75])k.box(.0,3.0,z,.12,.24,.3,'#3ddc84',{m:'e',r:.04,flat:1})}
    G.add(k.build());return G}
  bay(i,st){if(this.bays[i]){this.clear(this.bays[i]);this.bays[i]=null}if(i>=this.nb)return;const g=this.shed(i,st);g.position.copy(bayPos(i));this.world.add(g);this.bays[i]=g}
  veh(i,tier,kind){const o=this.v[i];if(o)this.clear(o.g);const m=lorry(kind||(o&&o.kind)||'curt',tier),g=new T.Group();g.add(m.body);if(m.tract)g.add(m.tract);this.world.add(g);if(this.S.lit){const b=this.beam();(m.tract||m.body).add(b);b.position.set(m.tract?2.35:m.len,.85,0)}this.v[i]={...m,g,i,hop:0,lag:o?o.lag:0,rate:o?o.rate:1,next:o?o.next:null,fw:o?o.fw:0,fs:0,ft:o?o.ft:0};g.traverse(x=>x.userData.v=i);this.pose(i,.15+this.v[i].fw,0);if(o&&o.mk)this.mark(i,o.mk)}
  // two soft pools of light on the ground in front of the lamps
  beam(){if(!this.bmT){const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d'),d=x.createImageData(256,128);for(let v=0;v<128;v++)for(let u=0;u<256;u++){const a=u/255,y=(v/127-.5)*2;let k=0;for(const s of[-.36,.36]){const w=.16+.42*a,q=(y-s*(1-.25*a))/w;k+=Math.exp(-q*q*2.2)}k*=Math.min(1,a*7)*Math.pow(1-a,1.5);const o=(v*256+u)*4;d.data[o]=d.data[o+1]=d.data[o+2]=255;d.data[o+3]=Math.min(255,k*255)}x.putImageData(d,0,0);this.bmT=new T.CanvasTexture(c);this.bmM=new T.MeshBasicMaterial({map:this.bmT,color:'#ffe7ae',transparent:true,opacity:.5,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-4})}
    const g=new T.Group(),m=new T.Mesh(new T.PlaneGeometry(6.4,4.2).rotateX(-Math.PI/2).translate(3.15,-.74,0),this.bmM);m.raycast=()=>{};g.add(m);return g}
  drop(i){if(this.v[i]){this.clear(this.v[i].g);this.v[i]=null}}
  pose(i,s,road,go){const V=this.v[i],H=home(i),o=bayPos(i),k=go||road?0:Math.max(0,Math.min(1,(5-s)/4.8)),w=k*k*(3-2*k)/* straighten up over the last few metres of reversing */,P=d=>{const p=pt(d,road,{},go?LO:H);if(w){const q=pt(d,road,{},LO);p.x+=(q.x-p.x)*w;p.z+=(q.z-p.z)*w}return p},a=P(s+V.r),b=P(s+(V.tract?V.king:V.f));let an=Math.atan2(b.z-a.z,b.x-a.x);V.body.rotation.y=-an;V.body.position.set(o.x+a.x-Math.cos(an)*V.r,0,o.z+a.z-Math.sin(an)*V.r);
    if(V.tract){const c=P(s+V.f);const n=Math.atan2(c.z-b.z,c.x-b.x);V.tract.rotation.y=-n;V.tract.position.set(o.x+b.x,0,o.z+b.z)}V.ax=o.x+(a.x+b.x)/2;V.az=o.z+(a.z+b.z)/2;V.sx=s}
  // a trip: load, drive off, come back down the road, reverse in. Times fit inside the run's length.
  trip(i,Tt,p){const V0=this.v[i];if(p===0&&this.sched[i]&&(!V0.home||this.st(i,this.now(i)).m===-1)){/* still backing in: go once it's stopped */V0.next=[Tt,this.T];return}V0.next=null;if(p>0)V0.lag=0;const n=Math.max(this.view.n,i+1),V=this.v[i],H=home(i),top=H.A1-(i<SPL?i*STEP+20:(N-i)*STEP+15),end=LO.A1+i*STEP+18,stop=H.A1-V.r+.5;const rv_=RV[V.tract?1:0],ld=p>0?0:.05,fix=ld+rv_+.35+3.6+TD/2;let v=VN;const room=Tt-fix-.15,need=(end+stop-top)/v;if(need>room)v=Math.min(16,(end+stop-top)/room);
    const q={t0:this.T-p,Tt,ld,v,end,top,stop,rv:rv_,d:0,b:0};q.to=goesT(end,v);q.ti=(stop-top)/v+TD/2;const slack=Math.max(0,Tt-(ld+q.to+q.ti+.35+rv_));
    this.sched[i]=q;V.lag=0;const free=(f,a,b)=>{for(let t=a;t<b;t+=.17){const A=this.at(i,t);if(!A)continue;for(let j=0;j<N;j++){if(j===i||!this.v[j])continue;const B=this.at(j,t);if(!B)continue;if((A.r||B.r)&&this.close(A,B))return false}}return true};
    if(p===0){for(let k=0;k<16&&k*.3<=slack*.6;k++){q.d=k*.3;if(free(0,q.t0+ld+q.d,q.t0+ld+q.d+q.to))break}for(let k=0;k<30&&k*.3<=slack-q.d;k++){q.b=k*.3;const e=q.t0+Tt-q.b;if(free(1,e-q.ti-q.rv-.35,e))break}}}
  // off for hours, and home again
  leave(i){if(this.v[i]){const q=this.sched[i];this.trip(i,1e7,0);if(this.sched[i]&&this.sched[i]!==q)this.sched[i].d=0}}
  gone(i){if(this.v[i])this.trip(i,1e7,5e3)}
  stay(i){this.sched[i]=null;if(this.v[i]){this.v[i].lag=0;this.v[i].rate=1;this.v[i].next=null}}
  // roll the chosen lorry out in front of the others, so there's no doubt which one it is (-1 = none)
  front(i){this.fr=i}
  comeIn(i){const V=this.v[i];if(!V)return;const T_=60;this.trip(i,T_,1);const q=this.sched[i];q.v=VN;q.ti=(q.stop-q.top)/q.v+TD/2;q.b=0;q.t0=this.T-(T_-(q.ti+q.rv+.35)-.02);V.lag=0}
  // position of lorry j at time t: {s along the way, r on the road}
  st(j,t){const q=this.sched[j];if(!q)return{s:.15,r:0};const x=t-q.t0;if(x>=q.Tt)return{s:.15,r:0};const o=x-q.ld-q.d;if(o<0)return{s:.15,r:0};if(o<q.to)return{s:.15+goes(o,q.v),r:0,m:1,o:1};
    const e=q.Tt-q.b-x;if(e<=0)return{s:.15,r:0};if(e<=q.rv){const u=1-e/q.rv,w=u*u*u*(u*(u*6-15)+10);return{s:q.stop+(.15-q.stop)*w,r:0,m:-1}}const f=e-q.rv-.35;if(f<=0)return{s:q.stop,r:1};if(f<q.ti)return{s:q.stop-q.v*run(f,TD),r:1,m:1};return{s:0,off:1}}
  // where lorry j's rear, middle and front are at time t
  at(j,t){const a=this.st(j,t-(this.v[j].lag||0));if(a.off)return null;const V=this.v[j],o=bayPos(j),P=[],fw=a.r||a.m===-1?0:V.fw;for(let k=0;k<4;k++){const p=pt(a.s+fw+V.r-1+(V.f-V.r+1.4)*k/3,a.r,{},a.r||a.m===-1?home(j):LO);P.push([o.x+p.x,o.z+p.z])}return{P,r:a.s>1||a.r}}
  close(A,B,d=2.75){if(Math.hypot(A.P[1][0]-B.P[1][0],A.P[1][1]-B.P[1][1])>14)return false;for(const a of A.P)for(const b of B.P)if(Math.hypot(a[0]-b[0],a[1]-b[1])<d)return true;return false}
  people(st){if(this.ppl)this.ppl.forEach(p=>this.clear(p.g));this.ppl=[];const add=(g,path,sp,off)=>{this.world.add(g);this.ppl.push({g,path,sp,off})};
    if(this.nb===N)add(man('#ff7a1a','#ffcc00'),[uv(5.6,-(N+.6)*STEP),uv(6.6,-(N+.2)*STEP),uv(4.7,-(N+.25)*STEP)],.9,0);if(st.tier>0)add(forklift(),[uv(8.2,2.35*STEP),uv(9.1,2.3*STEP),uv(9.1,3.0*STEP),uv(7.4,2.9*STEP)],2.0,0);if(st.tier>1&&this.nb===N)add(man('#ffcc00','#2f7dd1'),[uv(9.4,-(N-1.4)*STEP),uv(9.5,-(N-.9)*STEP)],.8,1)}
  // drivers waiting at the office door: [[id,vest,hat]]
  crowd(L){const k=L.map(x=>x[0]).join();if(k===this.ck)return;this.ck=k;const old=this.cr||[];const keep={};old.forEach(p=>{if(L.some(x=>x[0]===p.id))keep[p.id]=p;else{if(p.w)this.poof(p.w.position.clone(),5,'#ffffff',.6);this.clear(p.w)}});
    this.cr=L.map(([id,vest,hat],n)=>{let p=keep[id];if(!p){p={id,w:new T.Group()};p.w.add(man(vest,hat));p.w.scale.setScalar(1.18);const s0=uv(9.6,2.6*STEP);p.w.position.copy(s0);this.world.add(p.w)}p.to=uv(6.0+(n%4)*1.15,(1.62-Math.floor(n/4)*.24)*STEP+(n%2)*.35);return p})}
  crowdAt(){const c=this.cr&&this.cr[0];if(!c)return null;const p=c.w.position;return this.scr(p.x+.6,2.6,p.z)}
  walk(dt){for(const p of this.cr||[]){const a=p.w.position,d=p.to.clone().sub(a);d.y=0;const L=d.length();if(L>.06){a.addScaledVector(d.normalize(),Math.min(L,dt*3.4));a.y=Math.abs(Math.sin(this.T*9))*.09;p.w.rotation.y=-Math.atan2(d.z,d.x)}else{a.y=0;p.w.rotation.y+=((-TH-Math.PI*.35)-p.w.rotation.y)*Math.min(1,dt*5)}}for(const p of this.ppl||[]){let L=0;const n=p.path.length,seg=p.path.map((a,i)=>a.distanceTo(p.path[(i+1)%n]));L=seg.reduce((a,b)=>a+b,0);p.off=(p.off+dt*p.sp)%L;let d=p.off,i=0;while(d>seg[i]){d-=seg[i];i++}const a=p.path[i],b=p.path[(i+1)%n];p.g.position.lerpVectors(a,b,d/seg[i]);p.g.position.y=Math.abs(Math.sin(this.T*7*p.sp))*(p.sp>2?0:.06);const w=-Math.atan2(b.z-a.z,b.x-a.x);let q=w-p.g.rotation.y;q=Math.atan2(Math.sin(q),Math.cos(q));p.g.rotation.y+=q*Math.min(1,dt*8)}}
  poof(pos,n=9,c='#ffffff',sz=1){if(this.calm)return;for(let i=0;i<n&&this.poofs.length<70;i++){const a=Math.random()*6.28;this.poofs.push({p:pos.clone().add(new T.Vector3((Math.random()-.5)*3,.3,(Math.random()-.5)*2)),v:new T.Vector3(Math.cos(a)*2.2,1.4+Math.random()*1.4,Math.sin(a)*2.2),t:0,l:.55+Math.random()*.4,s:(.6+Math.random()*.7)*sz,c:new T.Color(c)})}}
  now(i){return this.T-(this.v[i]?this.v[i].lag||0:0)}
  // lorries coming in, or about to pull out, wait for one that's in the way
  give(i,dt){const V=this.v[i],q=this.sched[i];if(!q){V.lag=0;V.rate=1;return}V.lag=V.lag||0;const a=this.st(i,this.now(i));let wait=0;
    if(!a.off&&V.lag<60){const inn=a.r&&a.m===1,same=a.o;if(inn||same)for(const h of[.1,.5,1,1.5,2]){if(wait)break;const A=this.at(i,this.T+h);if(!A)break;for(let j=0;j<N&&!wait;j++){if(j===i||!this.v[j]||!this.sched[j])continue;const W=this.v[j],b=this.st(j,this.now(j));if(b.off||(b.s<1&&!b.r&&!b.m))continue;const B=this.at(j,this.T+h*W.rate);if(!B)continue;if(this.close(A,B,2.75)){
          if(inn&&b.r&&b.m===1&&j>i&&(i<SPL)===(j<SPL)&&Math.abs(b.s-a.s)<.1)continue;
          if(same){if(b.o&&b.s-LO.A1-j*STEP>a.s-LO.A1-i*STEP)wait=1}
          else if(inn&&b.r&&b.m===1){const g=i<SPL?(b.s-LU.A1+j*STEP)-(a.s-LU.A1+i*STEP):(b.s-LI.A1-j*STEP)-(a.s-LI.A1-i*STEP);if(g>0)wait=1}
          else if(inn&&b.o){const Z=this.at(i,this.T+.4);let hit=0;for(let e=.3;e<5&&!hit;e+=.4){const F=this.at(j,this.T+e);if(F&&Z&&this.close(Z,F,3.2))hit=1}if(!hit)wait=1/* stopping here would put it in his way: keep going instead */}
          else wait=1}}}}
    // about to pull out: look at the whole way across the near lane before moving at all
    if(!a.o&&!a.off&&!a.r&&a.m!==-1&&this.st(i,this.now(i)+dt*1.5).o&&!this.clearOut(i)){V.lag+=dt;V.rate=1;return}
    // about to come in at the gate: hold back out of sight until the lane is clear
    if(a.off&&!this.st(i,this.now(i)+dt*3).off&&this.busy(i)){V.lag+=dt;return}if(a.off&&!this.st(i,this.now(i)+dt*3).off)V.ok=this.T+.2;
    const want=wait?0:1+Math.min(.22,V.lag*.25);V.rate+=Math.max(-1.7*dt,Math.min(1.1*dt,want-V.rate));if(V.rate<0)V.rate=0;V.lag=Math.max(0,V.lag+dt*(1-V.rate));
    if(V.next&&this.now(i)-q.t0>=q.Tt){const[Tt]=V.next;V.next=null;V.home=true;this.sched[i]=null;V.lag=0;V.rate=1;this.trip(i,Tt,0)}}
  // is somebody in the way of lorry i coming in? Bays 02 to 07 use the near lane from the bottom gate, the rest from the top one, so two coming towards each other must not meet
  busy(i){const up=i<SPL;for(let j=0;j<N;j++){if(j===i||!this.v[j]||!this.sched[j])continue;const b=this.st(j,this.now(j));if(this.v[j].ok>this.T)return true;if(b.o&&!b.off)for(let h=0;h<7;h+=.5){const A=this.at(i,this.T+h+.1),B=this.at(j,this.T+h);if(A&&B&&this.close(A,B,2.9))return true}if(b.off||b.o||!(b.r||b.m===-1))continue;if(up===(j<SPL)){const H=home(j),k=b.s-(H.A1-(up?j*STEP+20:(N-j)*STEP+15));if(b.r&&b.m===1&&k<13)return true}else if((up?j-i:i-j)<=4)return true}return false}
  clearOut(i){for(let h=.2;h<7.5;h+=.55){const A=this.at(i,this.T+h);if(!A)break;for(let j=0;j<N;j++){const W=this.v[j];if(j===i||!W||!this.sched[j])continue;const b=this.st(j,this.now(j));if(b.off||(b.s<=.15&&!b.r&&!b.m))continue;for(const r of b.o?[1]:[1,.7,.4,.15,0]){const B=this.at(j,this.T+h*r);if(B&&this.close(A,B,2.75))return false}}}return true}
  step(dt){this.T+=dt;for(let i=0;i<N;i++){const V=this.v[i];if(!V)continue;this.give(i,dt);const a=this.st(i,this.now(i));V.g.visible=!a.off;V.away=!!a.off;V.home=a.s<=.2&&!a.r&&!a.off;if(a.off||a.r||a.m===-1){V.fw=V.fs=0;if(a.off)V.ft=0}else{if(!a.o)V.ft=this.fr===i?10.2-V.len:0;const k=2.4,e=V.fw-V.ft,g=(V.fs+k*e)*dt,x=Math.exp(-k*dt);V.fw=V.ft+(e+g)*x;V.fs=(V.fs-k*g)*x}if(!a.off)this.pose(i,a.s+V.fw,a.r,!a.r&&a.m!==-1);
      let y=0;if(V.hop>0){V.hop=Math.max(0,V.hop-dt*2.2);y+=Math.pow(Math.sin(V.hop*Math.PI),2)*.3}V.g.position.y=y;
      if(a.m===1&&!V.was&&a.s<2){this.poof(bayPos(i).add(new T.Vector3(1,0,0)),4,this.dust||'#d9c3a2',.7)}V.was=a.m===1&&a.s<8}
    const bl=Math.floor(this.T*2.4)%2;for(const V of this.v){if(V&&V.fl)V.fl.visible=!!bl}for(const k of['police','dvsa']){const P=this.props[k];if(P)P.userData.fl.forEach((m,j)=>m.visible=(Math.floor(this.T*5)%2)===j)}
    this.smk-=dt;if(this.smk<=0){this.smk=.16;for(let i=0;i<N;i++){const V=this.v[i];if(V&&V.mk==='brk'&&V.home&&!this.calm&&this.poofs.length<60){const o=bayPos(i);this.poofs.push({p:new T.Vector3(o.x+V.len-.2,2.2,o.z+(Math.random()-.5)),v:new T.Vector3((Math.random()-.3)*.8,2.6,(Math.random()-.5)*.8),t:0,l:1.3,s:1.1+Math.random()*.7,c:new T.Color(Math.random()<.5?'#d7dce1':'#aeb6be')})}}}
    this.drift(dt);this.walk(dt);this.flyStep(dt);const m=new T.Matrix4(),q=new T.Quaternion();this.poofs=this.poofs.filter(p=>(p.t+=dt)<p.l);this.poofM.count=this.poofs.length;this.poofs.forEach((p,i)=>{p.p.addScaledVector(p.v,dt);p.v.multiplyScalar(Math.max(0,1-2.4*dt*(p.l>1.2?.3:1)));const u=p.t/p.l,s=p.s*Math.sin(Math.min(1,u*1.15+.12)*Math.PI*.95);m.compose(p.p,q,new T.Vector3(s,s,s));this.poofM.setMatrixAt(i,m);this.poofM.setColorAt(i,p.c)});this.poofM.instanceMatrix.needsUpdate=true;if(this.poofM.instanceColor)this.poofM.instanceColor.needsUpdate=true}
  size(w,h){this.W=w;this.H=h;this.r.setSize(w,h,false);this.cam.aspect=w/h;this.cam.updateProjectionMatrix();this.look(0,1)}
  // frame the open bays between the top bar and the bottom buttons; pan moves up and down the yard
  look(dt,snap){if(!!this.side!==!!this.was){this.was=this.side;snap=1}if(this.portG)/* from the road side the crane would stand in front of the lorries */this.portG.position.copy(rv).multiplyScalar(this.side?9:0);if(this.side)return this.look2(dt,snap);const W=this.W,H=this.H,wide=W>H*.9,free=H-this.pads.t-this.pads.b,n=this.view.n,far=this.view.far/* a depot, seen from further back so the place shows */;const need=far?(wide?Math.max(44,60*W/free*.72):34):wide?Math.max(20,(n+1.6)*STEP*Math.sin(PITCH)*W/free*.98):Math.max(n<3?19:21,Math.min(27,(n+.6)*STEP*Math.sin(PITCH)*W/free));
    const upp=need/W,midPx=(this.pads.t-this.pads.b)/2,span=free*upp/Math.sin(PITCH);const c0=n<3&&!wide?1.1*STEP-span*.5+ .55*STEP:-(n-1)/2*STEP+.35*STEP;this.c0=c0;const lo=far?-span*.355:-(this.nb+(this.nb<N?1.8:(this.far2||1.8)-.9))*STEP+span*.36,hi=far?-span*.1:2.3*STEP-span*.40;this.lim=[Math.min(lo,hi)-c0,Math.max(lo,hi)-c0];this.view.pan=Math.max(this.lim[0],Math.min(this.lim[1],this.view.pan));
    const v=c0+this.view.pan,Q=this.view,ease=(x,to,sp,w)=>{const e=x-to,g=(Q[sp]+w*e)*dt,k=Math.exp(-w*dt);Q[sp]=(Q[sp]-w*g)*k;return to+(e+g)*k};if(!Q.w||snap){Q.w=need;Q.sw=0}else Q.w=ease(Q.w,need,'sw',3.6);if(Q.cv===null||snap){Q.cv=v;Q.sv=0}else if(this.drag){const k=1-Math.exp(-dt*30);Q.cv+=(v-Q.cv)*k;Q.sv=0}else Q.cv=ease(Q.cv,v,'sv',4.6);
    if(Q.mid===undefined||snap){Q.mid=midPx;Q.sm=0}else Q.mid=ease(Q.mid,midPx,'sm',4.2);const u2=this.view.w/W;const tg=uv(far?wide?1.5:3.2:wide?6.4:5.75,this.view.cv+Q.mid*u2/Math.sin(PITCH)*-1);const f=this.cam.fov*Math.PI/180,dist=(H*u2/2)/Math.tan(f/2);this.cam.position.set(tg.x+dv.x*Math.cos(PITCH)*dist,Math.sin(PITCH)*dist,tg.z+dv.z*Math.cos(PITCH)*dist);this.cam.lookAt(tg);this.cam.near=dist-70;this.cam.far=dist+110;if(this.cam.near<1)this.cam.near=1;this.cam.updateProjectionMatrix();this.cam.updateMatrixWorld();
    const c=uv(6,this.view.cv),S=this.S,L=new T.Vector3(...S.pos).normalize(),X=new T.Vector3(0,1,0).cross(L).normalize(),Y=L.clone().cross(X),px=2*Math.min(46,Math.max(22,span*.62))/this.sun.shadow.mapSize.x;c.addScaledVector(X,-(c.dot(X)-Math.round(c.dot(X)/px)*px)).addScaledVector(Y,-(c.dot(Y)-Math.round(c.dot(Y)/px)*px));this.sun.target.position.copy(c);this.sun.position.set(c.x+S.pos[0]*1.4,S.pos[1]*1.4,c.z+S.pos[2]*1.4);const sh=this.sun.shadow.camera,r=Math.min(46,Math.max(22,span*.62));if(sh.right!==r){sh.left=-r;sh.right=r;sh.top=r;sh.bottom=-r;sh.near=1;sh.far=120;sh.updateProjectionMatrix()}this.upp=u2}
  // from the road side: the row of bays runs across the screen and the lorries face you. pan moves along the row
  look2(dt,snap){const W=this.W,H=this.H,free=H-this.pads.t-this.pads.b,n=this.view.n,A=SIDE,cA=Math.cos(A),sA=Math.sin(A),sP=Math.sin(PITCH),Q=this.view;const need=Math.max((n+1)*STEP*cA,(this.zoom?13:17.5)*W/free+n*STEP*sA*sP*W/free*.55),upp=need/W,span=need/cA;
    const c0=-(n-1)/2*STEP+.1*STEP;this.c0=c0;const lo=-(this.nb+(this.nb<N?1.2:(this.far2||1.8)-.9))*STEP+span*.40,hi=1.5*STEP-span*(this.zoom?.36:.27);this.lim=[Math.min(lo,hi)-c0,Math.max(lo,hi)-c0];Q.pan=Math.max(this.lim[0],Math.min(this.lim[1],Q.pan));
    const v=c0+Q.pan,ease=(x,to,sp,w)=>{const e=x-to,g=(Q[sp]+w*e)*dt,k=Math.exp(-w*dt);Q[sp]=(Q[sp]-w*g)*k;return to+(e+g)*k};if(!Q.w||snap){Q.w=need;Q.sw=0}else Q.w=ease(Q.w,need,'sw',3.6);if(Q.cv===null||snap){Q.cv=v;Q.sv=0}else if(this.drag){Q.cv+=(v-Q.cv)*(1-Math.exp(-dt*30));Q.sv=0}else Q.cv=ease(Q.cv,v,'sv',4.6);Q.mid=undefined;
    const u2=Q.w/W,tg=uv(this.zoom?8.4:4.2,Q.cv),mv=(this.pads.t-this.pads.b)/2*u2/sP,off=new T.Vector3().addScaledVector(rv,cA).addScaledVector(dv,sA);tg.addScaledVector(off,-mv);const f=this.cam.fov*Math.PI/180,dist=(H*u2/2)/Math.tan(f/2);
    this.cam.position.set(tg.x+off.x*Math.cos(PITCH)*dist,sP*dist,tg.z+off.z*Math.cos(PITCH)*dist);this.cam.lookAt(tg);this.cam.near=Math.max(1,dist-80);this.cam.far=dist+130;this.cam.updateProjectionMatrix();this.cam.updateMatrixWorld();this.shade(uv(6,Q.cv),Math.min(56,Math.max(24,span*.66)));this.upp=u2}
  shade(c,r){const S=this.S,L=new T.Vector3(...S.pos).normalize(),X=new T.Vector3(0,1,0).cross(L).normalize(),Y=L.clone().cross(X),px=2*r/this.sun.shadow.mapSize.x;c.addScaledVector(X,-(c.dot(X)-Math.round(c.dot(X)/px)*px)).addScaledVector(Y,-(c.dot(Y)-Math.round(c.dot(Y)/px)*px));this.sun.target.position.copy(c);this.sun.position.set(c.x+S.pos[0]*1.4,S.pos[1]*1.4,c.z+S.pos[2]*1.4);const sh=this.sun.shadow.camera;if(sh.right!==r){sh.left=-r;sh.right=r;sh.top=r;sh.bottom=-r;sh.near=1;sh.far=150;sh.updateProjectionMatrix()}}
  scr(x,y,z){const p=new T.Vector3(x,y,z).project(this.cam);return[(p.x+1)/2*this.W,(1-p.y)/2*this.H]}
  cabScr(i){const V=this.v[i];return this.bayScr(i,V.fw+(V.tract?7.3:V.len-1.1),V.tract?3.9:3.2)}
  bayScr(i,x,y,z=0){const o=bayPos(i);return this.scr(o.x+x,y,o.z+z)}
  hit(px,py){this.ray.setFromCamera(new T.Vector2(px/this.W*2-1,1-py/this.H*2),this.cam);const h=this.ray.intersectObjects(this.v.filter(v=>v&&v.g.visible).map(v=>v.g),true)[0];return h?h.object.userData.v:-1}
  near(px,py){let b=-1,d=70;this.v.forEach((v,i)=>{if(!v||!v.home)return;const[x,y]=this.bayScr(i,4+v.fw,1.2);const e=Math.hypot(x-px,(y-py)*1.4);if(e<d){d=e;b=i}});return b}
  draw(){this.r.render(this.s,this.cam)}
  lower(){if(this.pr>1.3){this.pr=this.pr>1.7?1.6:1.25;this.r.setPixelRatio(this.pr);this.size(this.W,this.H)}else if(this.sun.shadow.mapSize.x>1024){this.sun.shadow.mapSize.set(1024,1024);this.sun.shadow.map&&this.sun.shadow.map.dispose();this.sun.shadow.map=null}}
}
export{bayPos as pos,T};
