// The town on the welcome screen, drawn from the same building kit as the yard. Built and run by town.py.
// Local x runs along the road, z across it (+z = towards you), y up. The camera is the one in welcome.py: straight-on, 30 degrees up, the road at 45 degrees.
import * as T from 'three';import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {Bld,person,treeIn,puff,mat,tex,seed,HOUSE,GREEN} from '../../src/yard3d/bld.js';import {terrace,shed,office,kiln,hedge,fence,man} from '../../src/yard3d/look.js';import {lorry,BRAND} from '../../src/idle/models.js';
const PI=Math.PI,EL=PI/6,cv=document.createElement('canvas'),r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:true});r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.08;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
const s=new T.Scene(),pm=new T.PMREMGenerator(r);s.environment=pm.fromScene(new RoomEnvironment(),.04).texture;s.environmentIntensity=.38;
const hemi=new T.HemisphereLight('#cfdcf2','#a09a86',1.15),sun=new T.DirectionalLight('#ffdcb4',3.5);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;s.add(hemi,sun,sun.target);
const SUN=new T.Vector3(-.75,1.15,.85).normalize();
// w, h = the picture in metres, cx, cz = what it's centred on (as in welcome.py)
function shot(G,w,h,cx,cz,px,o={}){while(s.children.length>3)s.remove(s.children[3]);const g=new T.Group();g.add(G);g.rotation.y=-PI/4;s.add(g);
  if(!o.flat){const f=new T.Mesh(new T.PlaneGeometry(160,160).rotateX(-PI/2),new T.ShadowMaterial({opacity:.40,color:'#1b2440'}));f.receiveShadow=true;f.position.y=.005;s.add(f)}
  const c=new T.OrthographicCamera(-w/2,w/2,h/2,-h/2,1,300);c.position.set(cx,cz+120*Math.sin(EL),120*Math.cos(EL));c.lookAt(cx,cz,0);c.updateProjectionMatrix();
  sun.target.position.set(cx,0,0);sun.position.copy(SUN).multiplyScalar(90).add(sun.target.position);sun.target.updateMatrixWorld();const k=sun.shadow.camera,R=Math.max(w,h)*.72;k.left=k.bottom=-R;k.right=k.top=R;k.near=1;k.far=200;k.updateProjectionMatrix();
  r.setPixelRatio(1);r.setSize(Math.round(w*px),Math.round(h*px),false);r.setClearColor(0,0);r.render(s,c);return cv.toDataURL('image/png')}
// the ground repeats every 12 metres, so the patterns are stretched to fit 12 as well
function lay(k,x0,x1,z0,z1,y,c,per){const g=new T.PlaneGeometry(x1-x0,z1-z0).rotateX(-PI/2).translate((x0+x1)/2,0,(z0+z1)/2).toNonIndexed(),P=g.attributes.position,U=g.attributes.uv,m=1/tex(k==='dirt'?'con':k).repeat.x,C=new T.Color(c),A=new Float32Array(P.count*3),n=per||1;
  for(let i=0;i<P.count;i++){U.setXY(i,P.getX(i)/12*m*n,P.getZ(i)/12*m*n);A[i*3]=C.r;A[i*3+1]=C.g;A[i*3+2]=C.b}g.setAttribute('color',new T.BufferAttribute(A,3));const q=new T.Mesh(g,mat(k));q.position.y=y;return q}
// plain tarmac: the cracks would come round again every 12 metres
const sk=CanvasRenderingContext2D.prototype.stroke;CanvasRenderingContext2D.prototype.stroke=function(){};tex('tar');CanvasRenderingContext2D.prototype.stroke=sk;
const GR='#7f9552',B=f=>{const b=new Bld();f(b);return b.build()};
const S={
 /* the road and its pavements, 12 m of it */road(){const G=new T.Group(),e=.06;G.add(lay('grass',-e,12+e,-9,9.6,0,GR));G.add(lay('con',-e,12+e,-4.3,-2.25,.02,'#b9ae9c',2));G.add(lay('tar',-e,12+e,-2.1,5.9,.02,'#565a62'));G.add(lay('con',-e,12+e,6.05,7.7,.02,'#b9ae9c',2));
  const b=new Bld();b.flat('con',6,-2.17,12+e*2,.17,.03,'#d6cdbd');b.flat('con',6,5.97,12+e*2,.17,.03,'#d6cdbd');b.flat('con',6,-1.72,12+e*2,.12,.035,'#eceae4');b.flat('con',6,5.52,12+e*2,.12,.035,'#eceae4');for(const x of[1.5,7.5])b.flat('con',x+1.5,1.9,3,.14,.035,'#f4f2ec');G.add(b.build({cast:false}));return[G,1]},
 field(){return[lay('grass',-.08,12.08,-.08,12.08,0,GR),1]},
 /* hedges along the back of the pavement, 12 m that joins up with itself */hedge(){seed(5);const b=new Bld(),w=.62;for(let i=0;i<20;i++){const x=i*.6+.3;b.add('leaf',puff(w*.8,1,i*1.7).scale(1,1.2,1),x,.62,0,GREEN[i%5],{ao:.3})}return[b.build()]},
 wall(){const b=new Bld();b.on('brick',6,0,0,12,.95,.24,'#a8532f');b.on('con',6,.95,0,12,.1,.36,'#d8cfbd');for(let i=0;i<4;i++){b.on('brick',i*3+.2,0,0,.4,1.15,.4,'#9c4a30');b.on('con',i*3+.2,1.15,0,.52,.12,.52,'#d8cfbd')}return[b.build()]},
 rowa(){seed(11);const b=new Bld();terrace(b,3,{c:HOUSE[0],s:0,rc:'#565d68'});b.at(0,0,0,0,()=>{for(const x of[-5.2,0,5.2])b.flat('con',x+.9,1.3,1.1,2.6,.03,'#c2b8a6')});return[b.build()]},
 rowb(){seed(23);return[B(b=>terrace(b,2,{c:HOUSE[2],s:2,rc:'#4f5864',lit:1}))]},
 oak(){return[B(b=>treeIn(b,0,0,7.2,'#6a8c40'))]},
 oak2(){return[B(b=>treeIn(b,0,0,5.4,'#7a9448'))]},
 wood(){return[B(b=>{treeIn(b,-3.2,-1,8,'#4d7338');treeIn(b,.2,1.4,6.6,'#6a8c40');treeIn(b,3,-1.6,8.6,'#557a43');treeIn(b,3.6,2.2,5.4,'#7a9448')})]},
 bush(){return[B(b=>{for(const[x,z,q,c]of[[-.8,0,.62,0],[.1,.2,.8,1],[1,-.1,.55,3]])b.add('leaf',puff(q,2,x+3),x,q*.6,z,GREEN[c],{ao:.3})})]},
 lamp(){return[B(b=>{b.cyl('met',0,0,0,.14,.9,'#4b535c');b.cyl('met',0,.9,0,.075,5.6,'#4b535c',{r2:.05});b.box('met',0,6.5,.75,.07,.07,1.6,'#4b535c');b.box('gloss',0,6.5,1.6,.26,.1,.62,'#4b535c');b.box('lit',0,6.44,1.6,.2,.03,.5,'#ffe9b8')})]},
 sign(){const G=B(b=>{for(const z of[-1.35,1.35])b.cyl('met',-.12,0,z,.07,3.9,'#8d959c');}),c=document.createElement('canvas');c.width=820;c.height=360;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,820,360);x.fillStyle='#1b5cb8';x.beginPath();x.roundRect(12,12,796,336,22);x.fill();x.fillStyle='#fff';x.font='800 150px Rubik';x.fillText('Yard',56,170);x.font='700 104px Rubik';x.fillText('1 mile',56,300);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(new T.BoxGeometry(.12,1.8,4.1),[new T.MeshStandardMaterial({map:t,roughness:.5}),...Array(5).fill(new T.MeshStandardMaterial({color:'#8d959c',roughness:.5}))]);m.position.y=3.1;m.castShadow=true;G.add(m);return[G]},
 kiln(){seed(3);return[B(b=>{kiln(b,-4.5,0,.92);b.at(4.6,0,1,0,()=>{office(b,7,6,{c:'#9c4a30'})});treeIn(b,9.6,2.4,5.6,'#6a8c40',0,1)})]},
 shed(){seed(8);return[B(b=>{b.flat('con',0,3.4,21,7,.02,'#a9a69d');shed(b,18,11,6,{col:'#2f6fc6',D:[[-5.4,3.8,4.3],[0,3.8,4.3,1],[5.4,3.8,4.3]]})})]},
 van(){const G=new T.Group(),P=(pts,w,c,o={})=>{const q=new T.Shape();pts.forEach((v,i)=>i?q.lineTo(v[0],v[1]):q.moveTo(v[0],v[1]));const bv=o.b??.1,g=new T.ExtrudeGeometry(q,{depth:w-bv*2,bevelThickness:bv,bevelSize:bv*.9,bevelSegments:5}).translate(0,0,-w/2+bv);const m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:o.r??.32,metalness:o.m||0,envMapIntensity:1.2}));m.castShadow=m.receiveShadow=true;G.add(m);return m};
  // a panel van going the other way: its nose is at -x
  P([[-2.72,.42],[2.66,.42],[2.66,2.26],[2.58,2.36],[-1.02,2.36],[-1.95,1.42],[-2.62,1.16],[-2.74,.95]],1.98,'#f1f3f5',{b:.12});
  P([[-1.90,1.46],[-.92,2.20],[-.30,2.20],[-.30,1.46]],2.0,'#1a2430',{b:.02,r:.15});P([[-2.04,1.44],[-1.06,2.38],[-1.00,2.33],[-1.95,1.40]],1.62,'#1a2430',{b:.02,r:.15});
  P([[-2.80,.36],[2.72,.36],[2.72,.56],[-2.80,.56]],1.96,'#2b3036',{b:.05,r:.7});
  const b=new Bld(),A={ao:0};for(const s of[-1,1]){b.box('gloss',2.77,1.25,s*.86,.05,.62,.15,'#d02a22',A);b.box('gloss',2.74,1.66,s*.42,.05,.5,.62,'#1a2430',A);b.box('v',2.775,1.2,s*.06,.04,.3,.05,'#2b3036',A);for(const x of[-1.72,1.62]){b.add('v',new T.CylinderGeometry(.36,.36,.26,28).rotateX(PI/2),x,.36,s*.87,'#191b1f',A);b.add('met',new T.CylinderGeometry(.21,.21,.05,20).rotateX(PI/2),x,.36,s*1.0,'#c3c8ce',A);b.add('v',new T.CylinderGeometry(.45,.45,.04,28,1,false).rotateX(PI/2),x,.44,s*.985,'#22262b',A)}b.box('v',-1.62,1.62,s*1.14,.16,.3,.18,'#22262b',A)}
  b.box('v',2.79,.78,0,.03,.13,.52,'#ffd23a',A);b.box('v',.15,1.5,1.0,.025,1.5,.015,'#c9ced4',A);b.box('v',-.25,1.2,1.0,.2,.05,.03,'#2b3036',A);b.box('v',1.2,1.42,1.0,2.5,.05,.02,'#d5d9de',A);G.add(b.build());return[G]},
 man(){const G=new T.Group(),m=person('#ff8a1e','#3a2a1c',1);G.add(m);return[G]}
};
window.TW={shot,S};
