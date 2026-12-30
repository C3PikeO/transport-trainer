// Couple up: a trailer standing on its legs and a unit backing under it. +x is the front. The trailer's back is at x = 0, its nose at 7.4 and its pin at 5.8.
import * as T from 'three';
import {Kit,BRAND,WOPT,lorry,cab,chassis,wheel,label,man,tree} from '../idle/models.js';
import {floor,blob,cone,ease,glow,sign} from './hand.js';
const PI=Math.PI,V3=(x,y,z)=>new T.Vector3(x,y,z),PIN=5.8,FW=-1.9;
const tube=(P,c,r=.032)=>{const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P.map(p=>V3(...p))),40,r,8),new T.MeshStandardMaterial({color:c,roughness:.45}));m.castShadow=true;return m};
export class Couple{
  constructor(S,o){this.S=S;this.o=o;const G=S.w;S.light('out');S.shr=12;S.shc={x:6,z:0};
    G.add(floor('grass',-60,70,-60,-8,-.1,{m:9}));G.add(floor('con',-60,70,-8,40,0,{m:5.4,r:.9}));const k=new Kit(),bar=(x,z,w,d,c='#ffffff')=>k.box(x,.012,z,w,.02,d,c,{r:0,flat:1});
    for(const z of[-1.75,1.75,5.25,-5.25])bar(3.2,z,12,.12);bar(-2.8,0,.12,3.6);
    for(let i=0;i<40;i++)k.box(-38+i*2.4,1,-8.3,.08,2,.08,'#8d99a8',{r:.01});for(const y of[.6,1.3,1.95])k.box(9,y,-8.3,96,.05,.05,'#8d99a8',{r:0});for(const[x,z]of[[-3.2,2.6],[-3.2,-2.6],[18,-3.4]])cone(k,x,z,1.05);
    for(const x of[-9,16]){k.cyl(x,3.4,-7.6,.09,6.8,'#5d6670',{n:10});k.box(x+.6,6.75,-7.6,1.5,.14,.36,'#5d6670',{r:.04});k.box(x+.9,6.65,-7.6,.7,.05,.28,'#fff3c4',{m:'e',r:.02,flat:1})}
    const m=k.build();m.children.forEach(x=>x.receiveShadow=true);G.add(m);for(let i=0;i<13;i++){const t=tree(4.4+(i*7%5)*.5,['#4f9a3d','#5fab46','#458a3a'][i%3]).build();t.position.set(-26+i*5.2,0,-11.5-(i%3)*1.6);G.add(t)}
    // another trailer in the next bay, so it looks like a yard that works
    {const B={...BRAND};BRAND.col='#8b98a8';BRAND.name=' ';const L=lorry('fridge',3);Object.assign(BRAND,B);L.body.position.set(0,0,-3.5);G.add(L.body);const b=blob(9.4,3.6,.5);b.position.set(3.6,.02,-3.5);G.add(b)}
    // ours
    const B={...BRAND};BRAND.col=o.col;BRAND.name=o.name||' ';WOPT.legs=1;let L;try{L=lorry('curt',3)}finally{WOPT.legs=0;Object.assign(BRAND,B)}this.t=new T.Group();this.t.add(L.body);G.add(this.t);const tb=blob(9.6,3.7,.5);tb.position.set(3.7,.02,0);this.t.add(tb);
    const q=new Kit();q.cyl(PIN,.93,0,.055,.16,'#c3cbd5',{n:16,m:'c'});q.box(PIN,1.0,0,1.5,.05,1.3,'#8d99a8',{m:'c',r:.01});q.box(7.44,1.62,0,.06,.34,1.15,'#23272e',{r:.02});for(const[z,c]of[[-.38,'#ffcc00'],[0,'#16181c'],[.38,'#e2362b']])q.cyl(7.5,1.62,z,.075,.12,c,{rz:PI/2,n:16,m:'g'});
    // the trailer's own brake, in a box on the side
    q.box(2.75,.84,1.12,.62,.42,.16,'#2b3038',{r:.03});q.box(2.75,.84,1.21,.52,.32,.02,'#dfe5ec',{r:.02});this.t.add(q.build());this.kn=[-.12,.12].map((x,i)=>{const n=new Kit();n.cyl(0,0,0,.062,.07,i?'#1f5fd0':'#e2362b',{rx:PI/2,n:18,m:'g',flat:1});n.cyl(0,0,-.06,.022,.09,'#c3cbd5',{rx:PI/2,n:10,m:'c'});const g=n.build();g.position.set(2.75+x,.84,1.29);this.t.add(g);return g});
    // legs: outer tube stays, inner one slides
    this.lg=new T.Group();{const n=new Kit();for(const s of[-1,1]){n.box(4.35,.86,s*.62,.17,.5,.17,'#3a4452',{r:.02})}n.box(4.35,.92,0,.08,.08,1.24,'#3a4452',{r:.02});this.t.add(n.build());const i=new Kit();for(const s of[-1,1]){i.box(4.35,.36,s*.62,.11,.7,.11,'#aab4bf',{m:'c',r:.01});i.box(4.35,.03,s*.62,.36,.05,.34,'#3a4452',{r:.01})}this.lg.add(i.build());this.t.add(this.lg)}
    this.hd=new T.Group();{const n=new Kit();n.cyl(0,0,.12,.022,.3,'#c3cbd5',{rx:PI/2,n:10,m:'c'});n.box(0,-.13,.26,.035,.28,.035,'#c3cbd5',{m:'c',r:.01});n.cyl(0,-.26,.35,.024,.18,'#e2362b',{rx:PI/2,n:10,m:'g'});this.hd.add(n.build());this.hd.position.set(4.35,.92,.72);this.t.add(this.hd)}
    // the number plate for the back
    this.np=label(o.reg||'KP71 HXR',{c:'#111',bg:'#ffd21f',h:.24,w:800,pad:.5});this.np.position.set(-.13,.62,0);this.np.rotation.y=-PI/2;this.t.add(this.np);this.tl=[-1,1].map(s=>{const g=glow('#ff3b30',1.1);g.position.set(-.2,.8,s*.88);this.t.add(g);g.visible=false;return g});
    // the unit
    this.u=new T.Group();{const n=new Kit(),c=o.col,X={cab:c,body:c,tr:c,txt:'#fff',bar:1};chassis(n,-3.05,1.6);cab(n,.45,X,1);for(const s of[-1,1]){wheel(n,-2.35,s*.95,.46,.46);wheel(n,-1.4,s*.95,.46,.46);wheel(n,1.5,s*1.015);n.box(-.35,.62,s*.98,.9,.46,.3,'#dfe3e8',{m:'c',r:.08});n.box(-1.88,1.0,s*.95,1.9,.05,.5,'#23272e',{r:.02});n.box(-3.08,.8,s*.8,.06,.16,.4,'#ff3b30',{m:'e',r:.02,flat:1})}
      n.box(.3,1.7,0,.12,1.0,1.7,'#2b3038',{r:.03});for(const[z,k2]of[[-.38,'#ffcc00'],[0,'#16181c'],[.38,'#e2362b']])n.cyl(.2,1.95,z,.06,.12,k2,{rz:PI/2,n:14,m:'g'});n.box(-.35,.93,0,1.1,.04,1.0,'#9aa5b1',{m:'c',r:.01});this.ub=new T.Group();this.ub.add(n.build());this.u.add(this.ub);
      // fifth wheel: a plate with a slot, tilted back a little
      const f=new Kit();f.cyl(FW,.955,0,.5,.07,'#2b3038',{n:30});f.box(FW-.45,.95,-.24,.62,.06,.3,'#2b3038',{r:.02,rz:.12});f.box(FW-.45,.95,.24,.62,.06,.3,'#2b3038',{r:.02,rz:.12});f.cyl(FW,.995,0,.42,.012,'#59626d',{n:30,m:'c'});f.box(FW-.1,.97,.62,.5,.04,.04,'#e2362b',{r:.01});this.ub.add(f.build())}
    const ubl=blob(6.4,3.6,.5);ubl.position.set(-.6,.021,0);this.u.add(ubl);for(const s of[-1,1]){const n=label(o.name||' ',{c:'#fff',h:.24});const W=n.geometry.parameters.width;if(W>1)n.scale.setScalar(1/W);n.position.set(1.74,1.36,s*1.18);if(s<0)n.rotation.y=PI;this.ub.add(n)}G.add(this.u);
    this.rv=[-1,1].map(s=>{const g=glow('#ffffff',1.2);g.position.set(-3.2,.82,s*.55);this.u.add(g);return g});
    this.man=man('#d7f23a','#ffffff');this.man.scale.setScalar(1.12);this.man.position.set(9.4,0,2.9);this.man.rotation.y=PI/2+.4;this.man.visible=false;G.add(this.man);
    // where to stop: a frame on the ground
    this.zn=new T.Mesh(new T.PlaneGeometry(1.0,3.3).rotateX(-PI/2),new T.MeshBasicMaterial({color:'#1fd065',transparent:true,opacity:.45,depthWrite:false,toneMapped:false}));this.zn.position.y=.03;this.zn.visible=false;G.add(this.zn);
    this.ln={};this.under();this.set({d:5.2,h:0,tb:o.tb!==false,legs:1,plate:0});this.look('wide',1)}
  // the jaws, much bigger than life, somewhere else entirely: the camera cuts there and back
  under(){const g=this.uv=new T.Group();g.position.set(0,0,-160);const S=this.S,k=new Kit();k.box(0,-.62,-.2,9,.1,7,'#3a4350',{r:0,flat:1});for(const s of[-1,1])k.box(0,-.32,s*2.25,8.4,.5,.34,'#2b3038',{r:.04});
    const sh=new T.Shape();sh.absarc(0,0,1.7,PI+.24,PI-.24+0,false);sh.lineTo(-.55,.36);sh.absarc(0,0,.5,PI-.7,-PI+.7,true);sh.closePath();const pg=new T.ExtrudeGeometry(sh,{depth:.2,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,curveSegments:40}).rotateX(-PI/2);const pl=new T.Mesh(pg,new T.MeshStandardMaterial({color:'#4a5564',roughness:.42,metalness:.55}));pl.position.y=-.2;pl.castShadow=pl.receiveShadow=true;g.add(pl);
    for(let i=0;i<14;i++){const a=i*.449;k.add(new T.TorusGeometry(.8+((i*7)%5)*.14,.012,5,12,.9),0,.035,0,'#20262e',{rx:PI/2,rz:a})}
    /* the trailer's own plate is cut away at the front, so you can see the pin */k.box(0,.92,-2.35,8.4,.34,2.2,'#5d6a7a',{r:.03});for(let i=0;i<7;i++)k.box(-3.3+i*1.1,.72,-2.35,.12,.1,2.2,'#48525f',{r:.02});k.box(0,1.5,-3.6,30,12,.2,'#1a2029',{r:0,flat:1});k.box(0,-.75,4,30,.1,16,'#242c37',{r:0,flat:1});g.add(k.build());
    this.pn=new T.Group();{const p=new Kit();p.cyl(0,.32,0,.3,.7,'#d7dde4',{n:34,m:'c'});p.cyl(0,.0,0,.22,.2,'#c3cbd5',{n:34,m:'c'});p.cyl(0,-.14,0,.3,.14,'#d7dde4',{n:34,m:'c'});p.cyl(0,.7,0,.62,.1,'#5d6a7a',{n:34});this.pn.add(p.build())}g.add(this.pn);
    this.jw=[-1,1].map(s=>{const j=new T.Group(),p=new Kit();p.add(new T.TorusGeometry(.36,.12,12,22,PI),0,0,0,'#ff8a1f',{rx:PI/2,m:'g'});p.box(.42,0,.0,.24,.2,.2,'#ff8a1f',{m:'g',r:.05});const m=p.build();if(s<0)m.rotation.x=PI;j.add(m);j.position.set(0,.02,0);g.add(j);return j});
    this.rh=new T.Group();{const p=new Kit();p.box(0,0,.9,.16,.12,2.0,'#e2362b',{m:'g',r:.04});p.cyl(0,0,1.95,.13,.3,'#e2362b',{n:18,m:'g'});this.rh.add(p.build())}this.rh.position.set(.7,-.16,1.2);g.add(this.rh);
    this.cl=new T.Group();{const p=new Kit();p.add(new T.TorusGeometry(.2,.045,10,24),0,0,0,'#ffcc00',{m:'g',ry:PI/2});p.box(0,-.26,0,.07,.2,.12,'#ffcc00',{m:'g',r:.02});this.cl.add(p.build())}this.cl.position.set(.7,-.12,2.42);g.add(this.cl);S.w.add(g)}
  // jaws round the pin or not. gap = the pin is sitting high
  jaws(shut,clip,high){this.jw.forEach((j,i)=>{const s=i?1:-1;j.position.z=shut?0:s*.42;j.rotation.y=shut?0:s*-.35});this.pn.position.y=high?.3:0;this.rh.position.z=shut?1.2:1.75;this.cl.visible=!!clip;if(clip&&!this.S.calm)this.S.tween(.3,k=>{this.cl.position.y=-.12+(1-k)*.7},ease.out)}
  // d how far the unit is in front of where it couples, h its height (0 = right), legs 1 down 0 up
  set(p){Object.assign(this,p);this.u.position.x=PIN-FW+(this.tx||0)+this.d;this.ub.position.y=(this.h||0)*.16;this.t.position.x=this.tx||0;this.lg.position.y=(1-this.legs)*.42;this.kn[0].position.z=this.tb?1.29:1.235;this.np.visible=!!this.plate;this.drape()}
  drape(){for(const k in this.ln)this.S.drop(this.ln[k]);this.ln={};const X=this.u.position.x,on=this.lin||{};for(const[k,z,c]of[['yel',-.38,'#ffcc00'],['elec',0,'#16181c'],['red',.38,'#e2362b']]){const a=[X+.12,1.95+(this.h||0)*.16,z],b=[7.55+(this.tx||0),1.62,z];const L=on[k]?tube([a,[a[0]-.08,1.62-.06*Math.abs(z),z],[(a[0]+b[0])/2,1.33,z*1.1],[b[0]+.06,1.5,z],b],c):tube([a,[a[0]-.1,1.55,z],[a[0]-.06,1.25,z*1.02],[a[0]-.02,1.55,z*1.04],[a[0]+.08,1.72,z*1.06]],c);this.S.w.add(L);this.ln[k]=L}}
  line(k,on){this.lin=this.lin||{};this.lin[k]=on?1:0;this.drape();const S=this.S;if(on&&!S.calm){const x=7.55+(this.tx||0);S.puff(x,1.62,k==='red'?.38:k==='yel'?-.38:0,6,{s:.1,c:'#ffffff',up:.3,sp:.9,l:.35})}}
  look(w,snap){const S=this.S,wide=(S.Y.W-S.pads.l-S.pads.r)>(S.Y.H-S.pads.t-S.pads.b)*1.15,X=this.tx||0,V={wide:{x:6.4+X,y:1.4,z:0,yaw:wide?.42:.86,pitch:wide?.26:.34,w:wide?17:11.2,h:7},near:{x:7.6+X,y:1.2,z:0,yaw:wide?.3:.74,pitch:wide?.2:.3,w:wide?10:7,h:4.6},side:{x:6.6+X,y:1.0,z:.4,yaw:.06,pitch:.07,w:wide?7.4:5.6,h:3},gap:{x:7.7+X,y:1.62,z:0,yaw:-.16,pitch:.2,w:wide?4.4:2.9,h:2.2},brake:{x:2.75+X,y:.86,z:1.2,yaw:.22,pitch:.12,w:1.9,h:1.25},legs:{x:4.4+X,y:.62,z:.7,yaw:.34,pitch:.1,w:wide?4.2:3,h:1.9},rear:{x:.2+X,y:1.4,z:0,yaw:-1.05,pitch:.14,w:wide?6.4:4.6,h:3.8},out:{x:5+X,y:1.6,z:0,yaw:wide?.62:.95,pitch:wide?.22:.3,w:wide?18:11.5,h:7},under:{x:.1,y:.05,z:-159.5,yaw:.32,pitch:.6,w:wide?6.4:4.7,h:4.0}}[w];const cut=(w==='under')!==(this.vw==='under');this.vw=w;S.shc=w==='under'?{x:0,z:-160}:{x:6,z:0};S.to({...V,snap:snap||cut,sp:3.4})}
  zone(d){this.zn.visible=d!==undefined;if(d!==undefined)this.zn.position.x=PIN-FW+d-3.3}
  crank(up,done){const S=this.S,a=this.legs;S.tween(1.5,k=>{this.hd.rotation.z=k*PI*8*(up?1:-1);this.legs=a+((up?0:1)-a)*k;this.lg.position.y=(1-this.legs)*.42},ease.io,()=>{this.hd.rotation.z=0;done&&done()})}
  lights(on){this.tl.forEach(g=>g.visible=on)}
  tug(d,done){const S=this.S,a=this.d;S.tween(.9,k=>{this.d=a+Math.sin(k*PI)*d;this.u.position.x=PIN-FW+(this.tx||0)+this.d;this.ub.rotation.z=Math.sin(k*PI)*.022;this.t.position.x=(this.tx||0)+Math.sin(k*PI)*d*.4},ease.lin,()=>{this.d=a;this.ub.rotation.z=0;this.set({});done&&done()})}
  click(){this.S.shake(.5);this.S.puff(PIN+(this.tx||0),.9,1,5,{s:.18,c:'#cfd6de',up:.4,sp:1,l:.4})}
  go(done){const S=this.S,x0=this.tx||0;this.look('out');S.tween(2.2,k=>{this.set({tx:x0+k*30});if(Math.random()<.25)S.puff(this.t.position.x+.5,.25,0,1,{s:.7,c:'#dfe3e7',up:.8,l:.9})},ease.in,done)}
  step(){for(const g of this.rv)g.material.opacity=this.rev?.95:0}
}
