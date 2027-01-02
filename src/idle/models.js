// Low-poly models for the idle yard. Everything is merged into one mesh per material, with vertex colours, so a phone draws very little.
// Vehicles face +x. x=0 is the rear bumper. y is up.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const MATS={
  m:new T.MeshStandardMaterial({vertexColors:true,roughness:.82,metalness:0}),
  g:new T.MeshStandardMaterial({vertexColors:true,roughness:.24,metalness:.05,envMapIntensity:1.1}),
  c:new T.MeshStandardMaterial({vertexColors:true,roughness:.28,metalness:.85}),
  e:new T.MeshBasicMaterial({vertexColors:true,toneMapped:false})
};
const col=new T.Color(),M4=new T.Matrix4(),Q=new T.Quaternion(),EU=new T.Euler(),V=new T.Vector3(),ONE=new T.Vector3(1,1,1);
export class Kit{
  constructor(){this.p={m:[],g:[],c:[],e:[]}}
  add(g,x,y,z,color,o={}){
    if(g.index)g=g.toNonIndexed();
    for(const k of Object.keys(g.attributes))if(k!=='position'&&k!=='normal')g.deleteAttribute(k);
    EU.set(o.rx||0,o.ry||0,o.rz||0);M4.compose(V.set(x,y,z),Q.setFromEuler(EU),ONE);g.applyMatrix4(M4);
    col.set(color);const n=g.attributes.position.count,a=new Float32Array(n*3),P=g.attributes.position;
    for(let i=0;i<n;i++){const k=o.flat?1:.80+.20*Math.min(1,Math.max(0,P.getY(i)/1.6));a[i*3]=col.r*k;a[i*3+1]=col.g*k;a[i*3+2]=col.b*k}
    g.setAttribute('color',new T.BufferAttribute(a,3));this.p[o.m||'m'].push(g);return this}
  box(x,y,z,w,h,d,color,o={}){const r=o.r===undefined?Math.min(.08,Math.min(w,h,d)*.3):o.r;return this.add(r?new RoundedBoxGeometry(w,h,d,o.s||(r<=.06?1:2),r):new T.BoxGeometry(w,h,d),x,y,z,color,o)}
  cyl(x,y,z,r,h,color,o={}){return this.add(new T.CylinderGeometry(o.r2===undefined?r:o.r2,r,h,o.n||20),x,y,z,color,o)}
  sph(x,y,z,r,color,o={}){const g=new T.IcosahedronGeometry(r,o.d===undefined?1:o.d);if(o.sy)g.scale(1,o.sy,1);return this.add(g,x,y,z,color,o)}
  build(o={}){const G=new T.Group();for(const k in this.p){if(!this.p[k].length)continue;const m=new T.Mesh(mergeGeometries(this.p[k],false),MATS[k]);m.castShadow=o.cast!==false&&k!=='e';m.receiveShadow=o.recv!==false&&k!=='e';G.add(m);this.p[k].forEach(g=>g.dispose())}return G}
}
const TX={};
export function label(txt,o={}){
  const key=txt+JSON.stringify(o);let t=TX[key];const px=o.px||128;
  if(!t){const c=document.createElement('canvas'),x=c.getContext('2d');const F=`${o.w||900} ${px*.78}px Rubik, sans-serif`;x.font=F;c.width=Math.ceil(x.measureText(txt).width+px*(o.pad??.3));c.height=px;x.font=F;if(o.bg){x.fillStyle=o.bg;x.beginPath();x.roundRect(0,0,c.width,px,px*.16);x.fill()}x.fillStyle=o.c||'#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,c.width/2,px*.54);t=TX[key]=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.as=c.width/px}
  const h=o.h||.5,m=new T.Mesh(new T.PlaneGeometry(h*t.as,h),new T.MeshStandardMaterial({map:t,transparent:true,roughness:.7,polygonOffset:true,polygonOffsetFactor:-2}));return m}
/* the hands-on scenes leave some wheels out and add better ones that turn */export const WOPT={skip:null,/* no orange plates or placards: the plates job puts them on */bare:0,/* no landing legs: Couple up winds its own */legs:0};
export function wheel(k,x,z,r=.46,w=.34){if(WOPT.skip&&WOPT.skip(x,z,r))return;const s=Math.sign(z);k.cyl(x,r,z,r,w,'#1b1d21',{rx:Math.PI/2,n:22,flat:1});k.cyl(x,r,z+s*w*.42,r*.6,.08,'#d7dbe0',{rx:Math.PI/2,n:18,m:'c',flat:1});k.cyl(x,r,z+s*w*.52,r*.2,.1,'#8d949c',{rx:Math.PI/2,n:10,m:'c',flat:1})}
const LIV=[ // the look of a lorry goes up with its level
  {cab:'#7f93a8',body:'#a9b3b9',tr:'#5d6b78',txt:'#4d5b68',old:1},
  {cab:'#1f5fd0',body:'#1f5fd0',tr:'#16469b',txt:'#ffffff'},
  {cab:'#0f9d7a',body:'#0f9d7a',tr:'#0a7058',txt:'#ffffff',bar:1},
  {cab:'#e2362b',body:'#e2362b',tr:'#a81f17',txt:'#ffffff',bar:1,ch:1},
  {cab:'#1a1d25',body:'#1a1d25',tr:'#e7b10a',txt:'#ffcc00',bar:1,ch:1,gold:1}];
export const TIERS=LIV.length;
// your own firm: name, sign and colour. col null = Marlpit, with the colours above
export const BRAND={name:'MARLPIT',sign:'MARLPIT HAULAGE',col:null};
const mix=(a,b,k)=>'#'+new T.Color(a).lerp(new T.Color(b),k).getHexString(),lum=c=>{const x=new T.Color(c).getHSL({});const y=new T.Color(c).convertLinearToSRGB();return .3*y.r+.59*y.g+.11*y.b};
function livery(tier){const L=LIV[Math.min(tier,LIV.length-1)],c=BRAND.col;if(!c)return L;const t=lum(c)>.62?'#0d1b38':'#ffffff';
  if(tier<=0)return{cab:mix(c,'#8b959c',.55),body:mix(c,'#a9b0b3',.62),tr:mix(c,'#5d666b',.6),txt:mix(c,'#3f474c',.55),old:1,col:c};
  if(tier>=4)return{...L,cab:mix(c,'#0b0d12',.35),body:mix(c,'#0b0d12',.35),tr:'#e7b10a',txt:'#ffcc00',col:c};
  return{...L,cab:c,body:c,tr:mix(c,'#000000',.28),txt:t,col:c}}
export function cab(k,x,L,hi){ // x = back of cab
  const c=L.cab,w=2.3,H=hi?2.75:2.15,b=.62,len=1.85;
  k.box(x+len/2,b+H/2,0,len,H,w,c,{m:'g',r:.2,s:4});
  k.box(x+len/2,.52,0,len*.95,.42,w*.84,'#20242b',{r:.06});
  k.box(x+len-.02,b+H*(hi?.6:.62),0,.12,H*.34,w*.88,'#16202e',{m:'g',r:.05});              // windscreen
  k.box(x+len+.02,b+H*(hi?.6:.62)+.12,.45,.02,H*.16,w*.2,'#5d7590',{m:'g',r:.01,rx:.35});    // reflection
  for(const s of[-1,1]){k.box(x+len*.62,b+H*(hi?.6:.62),s*w*.495,len*.46,H*.3,.06,'#16202e',{m:'g',r:.03});
    k.box(x+len*.98,b+H*.56,s*(w*.5+.2),.12,.62,.2,'#20242b',{r:.05});
    k.box(x+len+.06,.86,s*.82,.1,.26,.42,'#20242b',{r:.04});k.box(x+len+.11,.88,s*.84,.05,.17,.3,'#fff6da',{m:'e',r:.02,flat:1});
    k.box(x+len+.08,.86,s*1.1,.09,.18,.1,'#ff9d1c',{m:'e',r:.02,flat:1})}
  k.box(x+len+.02,b+H*.24,0,.1,H*.24,w*.7,'#262b33',{r:.04});for(let i=0;i<3;i++)k.box(x+len+.08,b+H*(.16+i*.075),0,.04,.05,w*.64,L.ch?'#e6e9ee':'#4a525d',{m:'c',r:.01});
  k.box(x+len+.02,.62,0,.24,.42,w*1.0,L.old?'#5f7082':c,{m:'g',r:.08});
  k.box(x+len+.15,.6,0,.03,.16,.62,'#f3f1e4',{r:.01});
  if(hi)k.box(x+len*.45,b+H+.16,0,len*.8,.42,w*.86,c,{m:'g',r:.16,s:3,rz:.12});
  if(L.bar){const y=b+H+(hi?.42:.12);k.box(x+len*.62,y,0,.16,.12,w*.7,'#2a2f38',{r:.03});for(let i=-2;i<=2;i++)k.box(x+len*.62+.07,y,i*.32,.08,.12,.2,'#fff1b8',{m:'e',r:.03,flat:1})}
  if(L.old){k.box(x+len*.35,b+.4,w*.503,.5,.34,.02,'#8a5a3a',{r:.01});k.box(x+len*.7,b+.22,w*.503,.3,.2,.02,'#96633f',{r:.01})}
  if(L.ch)for(const s of[-1,1])k.cyl(x-.12,b+1.7,s*.95,.09,2.5,'#eef1f5',{m:'c',n:12,flat:1})
}
export function chassis(k,x0,x1){k.box((x0+x1)/2,.78,0,x1-x0,.24,1.0,'#23272e',{r:.03})}
export function tail(k,z=2.3){for(const s of[-1,1])k.box(-.04,.8,s*.88,.08,.16,.42,'#ff3b30',{m:'e',r:.02,flat:1});k.box(.02,.62,0,.1,.12,z*.95,'#c8cdd4',{r:.02})}
function body(k,L,x0,x1,y0,h,color,o={}){const w=2.34,xm=(x0+x1)/2,l=x1-x0;
  k.box(xm,y0+h/2,0,l,h,w,color,{m:o.gloss?'g':'m',r:.07});
  k.box(xm,y0+h+.02,0,l+.04,.1,w+.04,o.trim||'#e4e8ec',{r:.03});k.box(xm,y0,0,l+.04,.14,w+.05,o.trim||'#e4e8ec',{r:.03});
  if(o.ribs){const n=Math.round(l/.62);for(let i=1;i<n;i++)for(const s of[-1,1])k.box(x0+i*l/n,y0+h*.5,s*(w/2+.012),.05,h*.86,.03,L.tr,{r:0})}
  if(o.straps){const n=Math.round(l/.7);for(let i=0;i<=n;i++)for(const s of[-1,1])k.box(x0+.15+i*(l-.3)/n,y0+.2,s*(w/2+.02),.05,.32,.03,'#23272e',{r:0})}
  for(const s of[-1,1])k.box(x0-.03,y0+h*.5,s*.56,.05,h*.86,1.02,'#eef0f2',{r:.02});k.box(x0-.06,y0+h*.5,0,.04,h*.8,.05,'#7b838c',{r:.01});
  if(L.gold)for(const s of[-1,1])k.box(xm,y0+h*.16,s*(w/2+.02),l*.98,.14,.03,'#ffcc00',{r:0});
}
// kind -> {tractor,trailer,king,ax:[rear reference points]}; a rigid has one part
export function lorry(kind,tier){
  const haz=kind==='haz';if(haz)kind='curt'; // a curtainsider for dangerous goods: orange plates front and back
  const L=livery(tier),out={kind},N=BRAND.name;
  const sign=(g,x,y,t,h,w=2.36,c=L.txt,mx=6.6)=>{for(const s of[-1,1]){let m=label(t,{c,h});const W=m.geometry.parameters.width;if(W>mx)m.scale.setScalar(mx/W);m.position.set(x,y,s*(w/2+.035));if(s<0)m.rotation.y=Math.PI;g.add(m)}};
  if(['parcel','flat','box'].includes(kind)){
    const k=new Kit(),len={parcel:3.5,flat:5.1,box:4.9}[kind];chassis(k,0,len+1.6);cab(k,len+.12,L,0);tail(k);
    if(kind==='flat'){ // builders' merchant: open flatbed with bricks and a crane
      k.box(len/2,1.02,0,len,.2,2.34,'#a9774a',{r:.03});for(const s of[-1,1])k.box(len/2,1.2,s*1.15,len,.3,.07,L.body,{m:'g',r:.02});k.box(len-.04,1.6,0,.1,1.1,2.3,L.body,{m:'g',r:.04});
      for(let i=0;i<3;i++)for(const s of[-1,1]){k.box(.72+i*1.18,1.52,s*.55,.98,.78,.92,i%2?'#c4603c':'#d8743f',{r:.03});k.box(.72+i*1.18,1.16,s*.55,1.02,.1,.98,'#b98a56',{r:0});k.box(.72+i*1.18,1.93,s*.55,.2,.03,.95,'#2f3540',{r:0})}
      k.box(len-.55,1.7,0,.42,1.4,.5,'#ffcc00',{m:'g',r:.06});k.box(len-1.5,2.45,0,2.3,.24,.26,'#ffcc00',{m:'g',r:.05,rz:-.08});
    }else body(k,L,0,len,1.0,kind==='box'?2.35:1.95,kind==='box'?'#f4f6f8':L.body,{gloss:kind==='box',trim:kind==='box'?L.body:undefined,ribs:kind==='parcel'&&!L.old});
    const r=kind==='parcel'?.42:.46;for(const s of[-1,1]){wheel(k,len*.27,s*.95,r,.46);if(kind!=='parcel')wheel(k,len*.27+1.0,s*.95,r,.46);wheel(k,len+1.05,s*1.015,r)}
    const g=k.build();if(kind==='parcel')sign(g,len/2,2.02,'PARCELS',.62);if(kind==='box'){const bc=L.old?L.txt:lum(L.body)>.72?'#0d1b38':L.body;if(BRAND.col){sign(g,len/2,2.72,N,.74,2.36,bc,4.3);sign(g,len/2,2.12,'FRESH FOOD',.42,2.36,bc,4.3)}else sign(g,len/2,2.42,'FRESH FOOD',.72,2.36,bc);if(!L.old){const c=new Kit();for(const s of[-1,1])c.box(len/2,1.5,s*1.19,len*.96,.28,.02,L.body,{m:'g',r:0});g.add(c.build())}}
    out.body=g;out.len=len+2;out.f=len+1.05;out.r=len*.27+(kind==='parcel'?0:.5);return out}
  // artics: tractor pivots on the kingpin
  const a=new Kit();chassis(a,-1.4,1.6);cab(a,.45,L,1);for(const s of[-1,1]){wheel(a,-.86,s*.95,.44,.46);wheel(a,.08,s*.95,.44,.4);wheel(a,1.5,s*1.015);a.box(.82,.62,s*.98,.42,.44,.3,'#dfe3e8',{m:'c',r:.08})}a.cyl(-.4,.98,0,.5,.12,'#23272e',{n:18});
  if((haz||kind==='tank')&&!WOPT.bare){a.box(2.49,1.12,-.5,.04,.38,.5,'#111',{r:0,flat:1});a.box(2.515,1.12,-.5,.03,.33,.45,'#ff7a00',{r:0,flat:1})}
  const g=a.build();for(const s of[-1,1]){const m=label(N,{c:L.txt,h:.26});if(m.geometry.parameters.width>1.05)m.scale.setScalar(1.05/m.geometry.parameters.width);m.position.set(1.74,1.36,s*1.18);if(s<0)m.rotation.y=Math.PI;g.add(m)}
  const b=new Kit(),len=7.4;tail(b);
  if(kind==='tank'){
    const c=L.old?'#b9c0c6':'#eef1f4';b.cyl(len/2,2.18,0,1.12,len-.5,c,{rz:Math.PI/2,n:28,m:L.old?'m':'c'});for(const x of[.27,len-.27])b.sph(x,2.18,0,1.1,c,{d:3,m:L.old?'m':'c'});
    for(let i=0;i<4;i++)b.cyl(1.2+i*1.65,2.18,0,1.15,.1,L.body,{rz:Math.PI/2,n:28,m:'g'});b.box(len/2,3.36,0,len-1.4,.08,.7,'#8b939c',{r:.02});for(let i=0;i<4;i++)b.cyl(1.4+i*1.5,3.45,0,.26,.16,'#ffcc00',{n:14});b.box(len/2,1.02,0,len-.6,.22,1.4,L.body,{m:'g',r:.05});
    if(!WOPT.bare)for(const s of[-1,1]){b.box(.95,1.42,s*1.2,.74,.5,.05,'#ff7a00',{r:.02});b.box(.95,1.42,s*1.235,.66,.03,.02,'#111',{r:0})}
  }else if(kind==='cont'){
    b.box(len/2,1.02,0,len,.24,.9,'#c0392b',{r:.03});for(const x of[.3,len-.4])b.box(x,1.1,0,.24,.18,2.3,'#c0392b',{r:.03});
    const C=L.old?['#8a6f56','#6f7f73']:['#ff8a1f','#1e9bd7'];[[.1,3.62,C[0]],[3.74,3.62,C[1]]].forEach(([x,l,c])=>{b.box(x+l/2,2.42,0,l,2.45,2.3,c,{r:.04});for(let i=0;i<9;i++)for(const s of[-1,1])b.box(x+.28+i*(l-.56)/8,2.42,s*1.16,.13,2.1,.05,c,{r:.01});for(const e of[x+.05,x+l-.05])for(const s of[-1,1])b.box(e,2.42,s*1.1,.12,2.48,.14,'#2b3038',{r:.01})})
  }else if(kind==='curt'){ // curtainsider in the firm's colours
    body(b,L,0,len,1.06,2.62,L.body,{trim:'#e4e8ec',straps:1,ribs:!L.old});b.box(len+.02,2.4,0,.06,2.4,2.2,'#eef0f2',{r:.02})
  }else{ // fridge
    body(b,L,0,len,1.06,2.62,'#f6f8fa',{gloss:1,trim:L.body});for(const s of[-1,1])b.box(len/2,1.62,s*1.19,len*.98,.34,.02,L.body,{m:'g',r:0});
    b.box(len+.16,3.0,0,.4,1.0,1.7,'#e9edf1',{r:.08});b.box(len+.38,2.95,0,.03,.6,1.2,'#59626d',{r:.02});b.cyl(len+.38,2.95,0,.27,.05,'#8f99a4',{rz:Math.PI/2,n:16})}
  for(let i=0;i<3;i++)for(const s of[-1,1])wheel(b,.95+i*1.02,s*.95,.44,.42);for(const s of[-1,1]){b.box(4.0,.78,s*1.1,1.0,.34,.05,'#c9ced4',{r:.02});if(!WOPT.legs)b.box(4.72,.5,s*.62,.14,.9,.14,'#2b3038',{r:.02})}
  if((haz||kind==='tank')&&!WOPT.bare){b.box(-.1,1.42,.7,.04,.42,.55,'#111',{r:0,flat:1});b.box(-.13,1.42,.7,.03,.36,.49,'#ff7a00',{r:0,flat:1})}
  if(kind==='tank'&&!WOPT.bare)for(const s of[-1,1]){b.box(len*.8,2.18,s*1.19,.62,.62,.05,'#ffffff',{r:0,flat:1,rz:Math.PI/4});b.box(len*.8,2.18,s*1.215,.54,.54,.03,'#d7261e',{r:0,flat:1,rz:Math.PI/4})} // placards
  const h=b.build();if(kind==='curt')sign(h,len/2,2.5,N,1.0);if(kind==='fridge')sign(h,len/2,2.68,N+' CHILLED',.74,2.36,L.old?L.txt:lum(L.body)>.72?'#0d1b38':L.body);
  if(kind==='tank'&&!L.old)sign(h,len/2+.2,2.2,N,.5,2.32,L.body);
  out.body=h;out.tract=g;out.king=6.35;out.r=1.97;out.f=out.king+1.5;out.len=9;return out}
export function man(vest,hat){const k=new Kit();k.box(0,.32,.12,.2,.62,.2,'#26334d',{r:.06});k.box(0,.32,-.12,.2,.62,.2,'#26334d',{r:.06});k.box(0,.9,0,.34,.62,.54,vest,{r:.12,s:3});k.box(0,.86,0,.36,.09,.56,'#f2f4f6',{r:.03});k.sph(0,1.42,0,.24,'#e6b08a',{d:2});k.sph(0,1.5,0,.25,hat,{d:2,sy:.8});for(const s of[-1,1])k.box(.02,.92,s*.34,.16,.5,.14,vest,{r:.05});return k.build()}
// o.empty: nobody in it. o.up: how high the forks are. o.load 0: nothing on them
export function forklift(o={}){const k=new Kit(),u=o.up||0;k.box(0,.62,0,1.3,.6,.95,'#ffb800',{m:'g',r:.1});k.box(-.5,.75,0,.4,.8,.95,'#3a404a',{r:.1});for(const x of[-.35,.4])for(const s of[-1,1])k.box(x,1.45,s*.4,.07,1.2,.07,'#2a2f38',{r:.02});k.box(.02,2.06,0,.95,.08,.95,'#2a2f38',{r:.03});for(const s of[-1,1]){k.box(.74,1.1,s*.28,.08,2.0,.09,'#3a404a',{r:.02});k.box(1.15,(o.load===0&&!u?.07:.18)+u,s*.26,.8,.06,.13,'#6b737d',{r:.01});wheel(k,.38,s*.45,.26,.2);wheel(k,-.42,s*.45,.22,.2)}if(u)k.box(.8,.45+u,0,.06,.5,.7,'#3a404a',{r:.02});k.box(-.02,1.02,0,.5,.14,.5,'#1b1d21',{r:.04});k.box(-.27,1.25,0,.1,.5,.48,'#1b1d21',{r:.04});if(!o.empty){k.sph(-.02,1.75,0,.18,'#e6b08a',{d:1});k.box(-.05,1.3,0,.3,.5,.4,'#ff7a1a',{r:.08})}if(o.load!==0)k.box(1.2,.55+u,0,.8,.66,.8,'#c99a62',{r:.04});return k.build()}
export function tree(h,c){const k=new Kit();k.cyl(0,h*.18,0,.14,h*.4,'#7a5637',{n:7});k.sph(0,h*.55,0,h*.3,c,{sy:1.05,flat:0});k.sph(h*.15,h*.76,h*.06,h*.22,c,{});k.sph(-h*.14,h*.72,-h*.08,h*.2,c,{});return k}

// a car facing +x: police, or DVSA. Lights flash from the scene
export function car(k){const c=new Kit(),pol=k==='police';c.box(2,.72,0,4.1,.62,1.75,'#f7f9fb',{m:'g',r:.16,s:3});c.box(1.75,1.22,0,2.3,.6,1.5,'#1b2735',{m:'g',r:.2,s:3});c.box(1.75,1.5,0,1.75,.1,1.36,'#f7f9fb',{m:'g',r:.04});
  for(let i=0;i<7;i++)for(const s of[-1,1]){c.box(.35+i*.55,.86,s*.885,.275,.17,.02,i%2?(pol?'#1d4fc4':'#0d7a4a'):'#ffd21f',{r:0});c.box(.625+i*.55,.69,s*.885,.275,.17,.02,i%2?(pol?'#1d4fc4':'#0d7a4a'):'#ffd21f',{r:0})}
  for(const x of[.75,3.2])for(const s of[-1,1]){c.cyl(x,.34,s*.8,.34,.24,'#1b1d21',{rx:Math.PI/2,n:20,flat:1});c.cyl(x,.34,s*.93,.19,.03,'#d7dbe0',{rx:Math.PI/2,n:14,m:'c',flat:1})}
  for(const s of[-1,1]){c.box(4.04,.78,s*.62,.06,.16,.36,'#fff6da',{m:'e',r:.02,flat:1});c.box(-.04,.78,s*.62,.06,.16,.36,'#ff3b30',{m:'e',r:.02,flat:1})}
  const g=c.build(),L=[];for(const s of[-1,1]){const b=new Kit();b.box(1.75,1.62,s*.36,.24,.16,.6,pol?'#2f7dff':'#ffab1c',{m:'e',r:.04,flat:1});const m=b.build();g.add(m);L.push(m)}g.userData.fl=L;const t=label(pol?'POLICE':'DVSA',{c:'#0d1b38',h:.42});t.rotation.x=-Math.PI/2;t.rotation.z=Math.PI/2;t.rotation.order='YXZ';t.rotation.set(-Math.PI/2,-Math.PI/2,0);t.position.set(3.35,1.05,0);g.add(t);return g}
export function carton(){const k=new Kit();k.box(0,.5,0,1.15,1,1.0,'#d9a25f',{r:.05});k.box(0,.5,0,1.17,.2,1.02,'#f3e3c4',{r:.02});k.box(0,1.0,0,1.1,.03,.2,'#f3e3c4',{r:0});return k.build()}

// a cargo plane in the firm's colours, nose towards +x
export function plane(){const k=new Kit(),c=BRAND.col||'#1f5fd0',w='#f7f9fb';k.cyl(0,0,0,1.15,11,w,{rz:Math.PI/2,n:20,m:'g',flat:1});k.sph(5.5,0,0,1.15,w,{d:3,m:'g',flat:1});k.add(new T.CylinderGeometry(1.15,.25,3,20),-7,.35,0,w,{rz:-Math.PI/2+.12,m:'g',flat:1});
  k.box(5.9,.45,0,.7,.35,1.3,'#16202e',{m:'g',r:.1});for(const s of[-1,1]){k.box(-.6,-.45,s*4.6,2.1,.16,8,c,{m:'g',r:.06,ry:s*.42});k.cyl(1.0,-1.1,s*3.1,.46,1.7,'#dfe4ea',{rz:Math.PI/2,n:16,m:'g',flat:1});k.cyl(1.88,-1.1,s*3.1,.36,.06,'#20242b',{rz:Math.PI/2,n:16,flat:1});k.box(-7.6,.6,s*1.6,1.1,.12,2.8,c,{m:'g',r:.04,ry:s*.4})}k.box(-7.7,1.9,0,1.5,2.8,.16,c,{m:'g',r:.05,rz:.35});k.box(0,-.62,0,10.6,.5,2.0,c,{m:'g',r:.2});
  const g=k.build();for(const s of[-1,1]){const m=label(BRAND.name,{c:lum(c)>.72?'#0d1b38':c,h:.95});const W=m.geometry.parameters.width;if(W>7.5)m.scale.setScalar(7.5/W);m.position.set(.3,.28,s*1.17);if(s<0)m.rotation.y=Math.PI;g.add(m)}
  const t=label(BRAND.name,{c:lum(c)>.72?'#0d1b38':c,h:1.05}),W=t.geometry.parameters.width;if(W>8)t.scale.setScalar(8/W);t.rotation.x=-Math.PI/2;t.position.set(.2,1.17,0);g.add(t);return g}
