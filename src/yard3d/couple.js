// Couple up: a trailer standing on its legs and a unit backing under it. +x is the front. The trailer's back is at x = 0, its nose at 7.4 and its pin at 5.8.
import * as T from 'three';
import {Kit,BRAND,WOPT,lorry,cab,chassis,wheel,label,man,tree} from '../idle/models.js';
import {floor,blob,cone,ease,glow,sign} from './hand.js';
import {Foot} from './foot.js';
import {yard,inCab,dusk,lamp} from './place.js';
const PI=Math.PI,V3=(x,y,z)=>new T.Vector3(x,y,z),PIN=5.8,FW=-1.9;
const tube=(P,c,r=.032)=>{const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P.map(p=>V3(...p))),40,r,8),new T.MeshStandardMaterial({color:c,roughness:.45}));m.castShadow=true;return m};
export class Couple{
  constructor(S,o){this.S=S;this.o=o;const G=S.w;S.light('out');S.shr=12;S.shc={x:6,z:0};
    const k=new Kit(),bar=(x,z,w,d,c='#ffffff')=>k.box(x,.012,z,w,.02,d,c,{r:0,flat:1});
    for(const z of[-8.75,-5.25,-1.75,1.75,5.25])bar(3.2,z,12,.12);bar(-2.8,-1.75,.12,14);for(const[x,z]of[[-3.2,2.6],[-3.2,-2.6],[20,-7.4],[20,7]])cone(k,x,z,1.05);const m=k.build();m.children.forEach(x=>x.receiveShadow=true);G.add(m);
    yard(S,{z0:-9.8,zw:19,name:o.name||'',col:o.col,park:[['tr',0,-7,0,'#8b98a8'],['tr',0,7,0,'#c46a3a'],['fridge',36,-6,PI,'#3f6fa8'],['box',34,3,PI,'#8b98a8'],['curt',38,8,PI,'#b5413a'],['curt',-22,13,.02,'#4b7f52']]});
    // ours
    const B={...BRAND};BRAND.col=o.col;BRAND.name=o.name||' ';WOPT.legs=1;let L;try{L=lorry('curt',3)}finally{WOPT.legs=0;Object.assign(BRAND,B)}this.t=new T.Group();this.t.add(L.body);G.add(this.t);const tb=blob(9.6,3.7,.5);tb.position.set(3.7,.02,0);this.t.add(tb);
    const q=new Kit();q.cyl(PIN,.93,0,.055,.16,'#c3cbd5',{n:16,m:'c'});q.box(PIN,1.0,0,1.5,.05,1.3,'#8d99a8',{m:'c',r:.01});q.box(7.44,1.62,0,.06,.34,1.15,'#23272e',{r:.02});for(const[z,c]of[[-.38,'#ffcc00'],[0,'#16181c'],[.38,'#e2362b']])q.cyl(7.5,1.62,z,.075,.12,c,{rz:PI/2,n:16,m:'g'});
    // the trailer's own brake, in a box on the side
    q.box(2.75,.84,1.12,.62,.42,.16,'#2b3038',{r:.03});q.box(2.75,.84,1.21,.52,.32,.02,'#dfe5ec',{r:.02});this.t.add(q.build());this.kn=[-.12,.12].map((x,i)=>{const n=new Kit();n.cyl(0,0,0,.062,.07,i?'#1f5fd0':'#e2362b',{rx:PI/2,n:18,m:'g',flat:1});n.cyl(0,0,-.06,.022,.09,'#c3cbd5',{rx:PI/2,n:10,m:'c'});const g=n.build();g.position.set(2.75+x,.84,1.29);this.t.add(g);return g});
    // legs: outer tube stays, inner one slides
    this.lg=new T.Group();{const n=new Kit();for(const s of[-1,1]){n.box(4.35,.86,s*.62,.17,.5,.17,'#3a4452',{r:.02})}n.box(4.35,.92,0,.08,.08,1.24,'#3a4452',{r:.02});this.t.add(n.build());const i=new Kit();for(const s of[-1,1]){i.box(4.35,.36,s*.62,.11,.7,.11,'#aab4bf',{m:'c',r:.01});i.box(4.35,.03,s*.62,.36,.05,.34,'#3a4452',{r:.01})}this.lg.add(i.build());this.t.add(this.lg)}
    this.hd=new T.Group();{const n=new Kit();n.cyl(0,0,-.02,.022,.6,'#c3cbd5',{rx:PI/2,n:10,m:'c'});n.box(0,-.13,.26,.035,.28,.035,'#c3cbd5',{m:'c',r:.01});n.cyl(0,-.26,.35,.024,.18,'#e2362b',{rx:PI/2,n:10,m:'g'});this.hd.add(n.build());this.hd.position.set(4.35,.92,1.15);this.t.add(this.hd)}
    // the number plate for the back
    this.np=label(o.reg||'KP71 HXR',{c:'#111',bg:'#ffd21f',h:.24,w:800,pad:.5});this.np.position.set(-.13,.62,0);this.np.rotation.y=-PI/2;this.t.add(this.np);this.tl=[-1,1].map(s=>{const g=glow('#ff3b30',1.1);g.position.set(-.2,.8,s*.88);this.t.add(g);g.visible=false;return g});
    // the unit
    this.u=new T.Group();{const n=new Kit(),c=o.col,X={cab:c,body:c,tr:c,txt:'#fff',bar:1};chassis(n,-3.05,1.6);cab(n,.45,X,1);for(const s of[-1,1]){wheel(n,-2.35,s*.95,.46,.46);wheel(n,-1.4,s*.95,.46,.46);n.box(-.35,.62,s*.98,.9,.46,.3,'#dfe3e8',{m:'c',r:.08});n.box(-1.88,1.0,s*.95,1.9,.05,.5,'#23272e',{r:.02});n.box(-3.08,.8,s*.8,.06,.16,.4,'#ff3b30',{m:'e',r:.02,flat:1})}
      n.box(.3,1.7,0,.12,1.0,1.7,'#2b3038',{r:.03});for(const[z,k2]of[[-.38,'#ffcc00'],[0,'#16181c'],[.38,'#e2362b']])n.cyl(.2,1.95,z,.06,.12,k2,{rz:PI/2,n:14,m:'g'});n.box(-.35,.93,0,1.1,.04,1.0,'#9aa5b1',{m:'c',r:.01});this.ub=new T.Group();this.ub.add(n.build());this.u.add(this.ub);
      // fifth wheel: a plate with a slot, tilted back a little
      const f=new Kit();f.cyl(FW,.955,0,.5,.07,'#2b3038',{n:30});f.box(FW-.45,.95,-.24,.62,.06,.3,'#2b3038',{r:.02,rz:.12});f.box(FW-.45,.95,.24,.62,.06,.3,'#2b3038',{r:.02,rz:.12});f.cyl(FW,.995,0,.42,.012,'#59626d',{n:30,m:'c'});f.box(FW-.1,.97,.62,.5,.04,.04,'#e2362b',{r:.01});this.ub.add(f.build())}
    this.fw=[-1,1].map(s=>{const q=new Kit();wheel(q,0,s*.001);const w=q.build();w.position.set(1.5,0,s*1.015);this.ub.add(w);return w});for(const[x,r]of[[2.66,PI/2],[-3.13,-PI/2]]){const n=label(o.reg||'KP71 HXR',{c:'#111',bg:x>0?'#ffffff':'#ffd21f',h:.17,w:800,pad:.5});n.position.set(x,x>0?.62:.62,0);n.rotation.y=r;this.ub.add(n)}this.ub.add(inCab(3.67));
    const ubl=blob(6.4,3.6,.5);ubl.position.set(-.6,.021,0);this.u.add(ubl);for(const s of[-1,1]){const n=label(o.name||' ',{c:'#fff',h:.24});const W=n.geometry.parameters.width;if(W>1)n.scale.setScalar(1/W);n.position.set(1.74,1.36,s*1.18);if(s<0)n.rotation.y=PI;this.ub.add(n)}G.add(this.u);
    this.rv=[-1,1].map(s=>{const g=glow('#ffffff',1.2);g.position.set(-3.2,.82,s*.55);this.u.add(g);return g});
    this.man=new T.Group();
    // where to stop: a frame on the ground
    this.zn=new T.Mesh(new T.PlaneGeometry(1.0,3.3).rotateX(-PI/2),new T.MeshBasicMaterial({color:'#1fd065',transparent:true,opacity:.45,depthWrite:false,toneMapped:false}));this.zn.position.y=.03;this.zn.visible=false;G.add(this.zn);
    // the middle of the trailer, marked on its nose, and the line the fifth wheel camera draws
    {const q=new Kit();q.box(7.475,1.16,0,.02,.3,.1,'#ffffff',{r:0,flat:1});q.cyl(7.475,1.02,0,.09,.02,'#ffffff',{r2:.0,n:3,rz:PI/2,flat:1});this.t.add(q.build())}
    const gl=new T.Group();for(const[d0,d1,c]of[[.6,1.5,'#ff4a3d'],[1.5,3,'#ffcc00'],[3,7,'#35d073']]){const q=new T.Mesh(new T.BoxGeometry(d1-d0-.06,.01,.06),new T.MeshBasicMaterial({color:c,toneMapped:false,depthTest:false,transparent:true}));q.position.set(FW-(d0+d1)/2,.99,0);q.renderOrder=5;gl.add(q)}this.ub.add(gl);gl.traverse(m=>m.layers.set(1));
    this.ln={};this.under();this.hl=[];if(o.night){dusk(S,.16);this.nt=1;lamp(G,-4,7,-9,3,-1,120);lamp(G,14,7,-9,12,0,120);for(const s of[-1,1]){const q=new T.SpotLight('#fff3d6',60,40,.5,.6,1.2);q.position.set(2.5,.95,s*.8);q.target.position.set(14,.2,s*1.2);this.ub.add(q,q.target);this.hl.push(q)}}
    this.ft=new Foot(this,{x:10,z:3.4,a:PI-.5,hf:64,vf:60,R:[-4.6,26,-9.2,14],torch:o.night?26:0});this.ft.L&&(this.ft.L.visible=true);
    this.cv={cab:{p:V3(0,0,0),at:V3(0,0,0),hf:64,vf:58,see:[2],near:.1}};this.pip={p:V3(0,0,0),at:V3(0,0,0),hf:84,flip:1,see:[1],on:0,x:0,y:0,w:0,h:0};this.mr=[-1,1].map(e=>({e,p:V3(0,0,0),at:V3(0,0,0),hf:27,flip:1,on:0,x:0,y:0,w:0,h:0}));
    this.pz=0;this.ph=0;this.tx=0;this.set({d:5.2,h:0,tb:o.tb!==false,legs:1,plate:0});this.look('wide',1)}
  // in the cab, on foot, or (v = 0) the camera on a crane for the last shot
  view(v){const P=[this.pip,...this.mr];this.vw3=v;this.pips=v==='cab'?P:[];P.forEach(p=>p.on=0);if(v==='cab'){this.eye=this.cv.cab;this.rig()}else if(v==='foot')this.ft.on();else this.eye=v==='end'?this.ev={p:V3(15.5,1.9,6.4),at:V3(6,1.7,0),hf:66,vf:40}:null}
  // the eyes and the cameras ride on the unit
  rig(){const u=this.u,c=Math.cos(u.rotation.y),q=Math.sin(u.rotation.y),pt=(x,y,z,o)=>o.set(u.position.x+x*c+z*q,y+this.ub.position.y,u.position.z-x*q+z*c),F=2.35,C=this.cv.cab;pt(F+.17,2.5,.42,C.p);pt(F+7,1.35+(this.nod||0),.3,C.at);pt(.1,3.25,0,this.pip.p);pt(-4.6,.9,0,this.pip.at);for(const m of this.mr){pt(F-.45,2.45,m.e*1.5,m.p);pt(F-9,.95,m.e*2.15,m.at)}}
  // what you can't walk through
  boxes(){const X=this.tx||0,u=this.u,a=u.rotation.y,c=Math.cos(a),q=Math.sin(a),bx=(x0,x1,w,y0,y1)=>{const m=(x0+x1)/2,l=(x1-x0)/2;return[u.position.x+m*c,u.position.z-m*q,l*Math.abs(c)+w*Math.abs(q),l*Math.abs(q)+w*Math.abs(c),y0,y1,'un']};this.ft.B=[[3.7+X,0,3.75,1.22,.96,3.9,'tr'],[1.95+X,0,1.55,1.2,0,.96,'tr'],[4.35+X,0,.2,.8,0,.96,'tr'],bx(-3.1,.2,1.16,0,.95),bx(.2,2.66,1.2,0,3.6),[3.7,-7,3.9,1.25,0,3.9,'nb'],[3.7,7,3.9,1.25,0,3.9,'nb'],[-3.2,2.6,.25,.25,0,.7],[-3.2,-2.6,.25,.25,0,.7]]}
  // where something on the unit is, in the yard's own metres
  at(x,y,z){const u=this.u,c=Math.cos(u.rotation.y),q=Math.sin(u.rotation.y);return[u.position.x+x*c+z*q,y+this.ub.position.y,u.position.z-x*q+z*c]}
  // the jaws, much bigger than life, somewhere else entirely: the camera cuts there and back
  under(){const g=this.uv=new T.Group();g.position.set(0,0,-160);const S=this.S,k=new Kit();k.box(0,-.62,-.2,9,.1,7,'#3a4350',{r:0,flat:1});for(const s of[-1,1])k.box(0,-.32,s*2.25,8.4,.5,.34,'#2b3038',{r:.04});
    const sh=new T.Shape();sh.absarc(0,0,1.7,PI+.24,PI-.24+0,false);sh.lineTo(-.55,.36);sh.absarc(0,0,.5,PI-.7,-PI+.7,true);sh.closePath();const pg=new T.ExtrudeGeometry(sh,{depth:.2,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,curveSegments:40}).rotateX(-PI/2);const pl=new T.Mesh(pg,new T.MeshStandardMaterial({color:'#4a5564',roughness:.42,metalness:.55}));pl.position.y=-.2;pl.castShadow=pl.receiveShadow=true;g.add(pl);
    for(let i=0;i<14;i++){const a=i*.449;k.add(new T.TorusGeometry(.8+((i*7)%5)*.14,.012,5,12,.9),0,.035,0,'#20262e',{rx:PI/2,rz:a})}
    /* the trailer's own plate is cut away at the front, so you can see the pin */k.box(0,.92,-2.35,8.4,.34,2.2,'#5d6a7a',{r:.03});for(let i=0;i<7;i++)k.box(-3.3+i*1.1,.72,-2.35,.12,.1,2.2,'#48525f',{r:.02});k.box(0,1.5,-3.6,30,12,.2,'#1a2029',{r:0,flat:1});k.box(0,-.75,4,30,.1,16,'#242c37',{r:0,flat:1});g.add(k.build());
    this.pn=new T.Group();{const p=new Kit();p.cyl(0,.32,0,.3,.7,'#d7dde4',{n:34,m:'c'});p.cyl(0,.0,0,.22,.2,'#c3cbd5',{n:34,m:'c'});p.cyl(0,-.14,0,.3,.14,'#d7dde4',{n:34,m:'c'});p.cyl(0,.7,0,.62,.1,'#5d6a7a',{n:34});this.pn.add(p.build())}g.add(this.pn);
    this.jw=[-1,1].map(s=>{const j=new T.Group(),p=new Kit();p.add(new T.TorusGeometry(.36,.12,12,22,PI),0,0,0,'#ff8a1f',{rx:PI/2,m:'g'});p.box(.42,0,.0,.24,.2,.2,'#ff8a1f',{m:'g',r:.05});const m=p.build();if(s<0)m.rotation.x=PI;j.add(m);j.position.set(0,.02,0);g.add(j);return j});
    this.rh=new T.Group();{const p=new Kit();p.box(0,0,.9,.16,.12,2.0,'#e2362b',{m:'g',r:.04});p.cyl(0,0,1.95,.13,.3,'#e2362b',{n:18,m:'g'});this.rh.add(p.build())}this.rh.position.set(.7,-.16,1.2);g.add(this.rh);
    this.cl=new T.Group();{const p=new Kit();p.add(new T.TorusGeometry(.2,.045,10,24),0,0,0,'#ffcc00',{m:'g',ry:PI/2});p.box(0,-.26,0,.07,.2,.12,'#ffcc00',{m:'g',r:.02});this.cl.add(p.build())}this.cl.position.set(.7,-.12,2.42);g.add(this.cl);S.w.add(g)}
  // down on your haunches with a torch: only what the beam falls on can be seen
  peek(on){const S=this.S;if(!this.tc){const L=this.tc=new T.SpotLight('#fff4d8',0,0,.24,.6,0);L.position.set(1.1,1.15,-154.6);S.w.add(L,L.target);this.ta=V3(.9,-.1,-157.6);this.pe={p:V3(.55,1.35,-154.2),at:V3(.15,.0,-159.6),hf:46,vf:46,near:.1}}if(on){this.bg0=S.s.background;S.s.background=new T.Color('#04070d');this.am0=S.ambT;S.ambT=S.amb=.13;this.tc.intensity=22;this.eye=this.pe;S.shc={x:0,z:-160};this.tk=1;this.ta.set(1.6,-.3,-157.8)}else{S.ambT=S.amb=this.am0??1;this.tc.intensity=0;if(this.bg0)S.s.background=this.bg0;S.shc={x:6,z:0};this.tk=0;this.ft.on()}}
  beam(px,py){const p=this.S.ground(px,py,.05);if(p&&isFinite(p.x)){this.ta.set(Math.max(-3.4,Math.min(3.4,p.x)),0,Math.max(-162.6,Math.min(-156.4,p.z)))}}
  // jaws round the pin or not. gap = the pin is sitting high
  jaws(shut,clip,high){this.jw.forEach((j,i)=>{const s=i?1:-1;j.position.z=shut?0:s*.42;j.rotation.y=shut?0:s*-.35});this.pn.position.y=high?.3:0;this.rh.position.z=shut?1.2:1.75;this.cl.visible=!!clip;if(clip&&!this.S.calm)this.S.tween(.3,k=>{this.cl.position.y=-.12+(1-k)*.7},ease.out)}
  // d how far the unit is in front of where it couples, h its height (0 = right), legs 1 down 0 up
  set(p){Object.assign(this,p);{const a=this.ph||0;this.u.rotation.y=a;this.u.position.x=PIN+(this.tx||0)+this.d-FW*Math.cos(a);this.u.position.z=(this.pz||0)+FW*Math.sin(a)}this.ub.position.y=(this.h||0)*.16;this.t.position.x=this.tx||0;this.lg.position.y=(1-this.legs)*.42;this.kn[0].position.z=this.tb?1.29:1.235;this.np.visible=!!this.plate;this.drape()}
  drape(){for(const k in this.ln)this.S.drop(this.ln[k]);this.ln={};const X=this.u.position.x,on=this.lin||{},Zu=this.u.position.z,A=this.u.rotation.y;for(const[k,z,c]of[['yel',-.38,'#ffcc00'],['elec',0,'#16181c'],['red',.38,'#e2362b']]){const a=[X+.12,1.95+(this.h||0)*.16,z],b=[7.55+(this.tx||0),1.62,z];if(!on[k]){/* hung up on the back of the cab: it goes wherever the unit goes */const L=tube([[.32,1.95,z],[.22,1.55,z],[.26,1.25,z*1.02],[.3,1.55,z*1.04],[.4,1.72,z*1.06]],c);this.ub.add(L);this.ln[k]=L;continue}const a0=this.at(.32,1.95,z);a[0]=a0[0];a[1]=a0[1];a[2]=a0[2];const L=on[k]?tube([a,[a[0]-.08,1.62-.06*Math.abs(z),z],[(a[0]+b[0])/2,1.33,z*1.1],[b[0]+.06,1.5,z],b],c):tube([a,[a[0]-.1,1.55,z],[a[0]-.06,1.25,z*1.02],[a[0]-.02,1.55,z*1.04],[a[0]+.08,1.72,z*1.06]],c);this.S.w.add(L);this.ln[k]=L}}
  line(k,on){this.lin=this.lin||{};this.lin[k]=on?1:0;this.drape();const S=this.S;if(on&&!S.calm){const x=7.55+(this.tx||0);S.puff(x,1.62,k==='red'?.38:k==='yel'?-.38:0,6,{s:.1,c:'#ffffff',up:.3,sp:.9,l:.35})}}
  look(w,snap){const S=this.S,wide=(S.Y.W-S.pads.l-S.pads.r)>(S.Y.H-S.pads.t-S.pads.b)*1.15,X=this.tx||0,V={wide:{x:6.4+X,y:1.4,z:0,yaw:wide?.42:.86,pitch:wide?.26:.34,w:wide?17:11.2,h:7},near:{x:7.6+X,y:1.2,z:0,yaw:wide?.3:.74,pitch:wide?.2:.3,w:wide?10:7,h:4.6},side:{x:6.6+X,y:1.0,z:.4,yaw:.06,pitch:.07,w:wide?7.4:5.6,h:3},gap:{x:7.7+X,y:1.62,z:0,yaw:-.16,pitch:.2,w:wide?4.4:2.9,h:2.2},brake:{x:2.75+X,y:.86,z:1.2,yaw:.22,pitch:.12,w:1.9,h:1.25},legs:{x:4.4+X,y:.62,z:.7,yaw:.34,pitch:.1,w:wide?4.2:3,h:1.9},rear:{x:.2+X,y:1.4,z:0,yaw:-1.05,pitch:.14,w:wide?6.4:4.6,h:3.8},out:{x:5+X,y:1.6,z:0,yaw:wide?.62:.95,pitch:wide?.22:.3,w:wide?18:11.5,h:7},under:{x:.1,y:.05,z:-159.5,yaw:.32,pitch:.6,w:wide?6.4:4.7,h:4.0}}[w];const cut=(w==='under')!==(this.vw==='under');this.vw=w;S.shc=w==='under'?{x:0,z:-160}:{x:6,z:0};S.to({...V,snap:snap||cut,sp:3.4})}
  zone(d,c){this.zn.visible=d!==undefined;if(d!==undefined)this.zn.position.x=PIN+d-FW-3.3;if(c)this.zn.material.color.set(c)}
  crank(up,done){const S=this.S,a=this.legs;S.tween(1.5,k=>{this.hd.rotation.z=k*PI*8*(up?1:-1);this.legs=a+((up?0:1)-a)*k;this.lg.position.y=(1-this.legs)*.42},ease.io,()=>{this.hd.rotation.z=0;done&&done()})}
  // a thin line at the height the plate has to come to
  gauge(on){if(!this.gg){const m=new T.Mesh(new T.BoxGeometry(7,.012,.012),new T.MeshBasicMaterial({color:'#1fd065',toneMapped:false}));m.position.set(8.6,.975,.62);this.S.w.add(m);this.gg=m}this.gg.visible=!!on}
  turnH(n,lg){this.hd.rotation.z=-n*PI*2;this.legs=lg;this.lg.position.y=(1-lg)*.42}
  lights(on){this.tl.forEach(g=>g.visible=on)}
  tug(d,done){const S=this.S,a=this.d,x0=this.u.position.x;S.tween(.9,k=>{this.d=a+Math.sin(k*PI)*d;this.u.position.x=x0+Math.sin(k*PI)*d;this.ub.rotation.z=Math.sin(k*PI)*.022;this.t.position.x=(this.tx||0)+Math.sin(k*PI)*d*.4},ease.lin,()=>{this.d=a;this.ub.rotation.z=0;this.set({});done&&done()})}
  click(){this.S.shake(.5);this.S.puff(PIN+(this.tx||0),.9,1,5,{s:.18,c:'#cfd6de',up:.4,sp:1,l:.4})}
  go(done){const S=this.S,x0=this.tx||0;this.look('out');S.tween(2.2,k=>{this.set({tx:x0+k*30});if(Math.random()<.25)S.puff(this.t.position.x+.5,.25,0,1,{s:.7,c:'#dfe3e7',up:.8,l:.9})},ease.in,done)}
  step(){for(const g of this.rv)g.material.opacity=this.rev?.95:0;if(this.fw)this.fw.forEach(w=>w.rotation.y=-(this.st||0)*.55);if(this.vw3==='cab')this.rig();if(this.vw3==='end')this.ev.at.x+=(6+(this.tx||0)-this.ev.at.x)*.2;if(this.tk){this.tc.target.position.lerp(this.ta,.3);this.tc.target.updateMatrixWorld()}}
}
