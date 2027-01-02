// The big move: the Heavyweight on the open road. The road, the traffic and the driving are worked out in src/job_hheavy.js; this only draws them.
// R = {n metres long, X, Z, A one sample a metre, eL(s), eR(s) the edges, dual(s) 0 to 1, ev events, E where the load has to stop, W width of the load, H height, kd what it is}
import * as T from 'three';
import {Kit,label,wheel,MATS} from '../idle/models.js';
import {HAZE,man,oak,terrace,HOUSE,puff,GREEN} from './look.js';
import {heavyT,trafo,rare} from '../idle/rare.js';
import {floor,blob,plainCar,cone,surf,veh} from './hand.js';
import {wayGround,waySide,wayEnd,wayThings,wayPose,wayLoad,TH} from './ways.js';
const PI=Math.PI,V3=(x,y,z)=>new T.Vector3(x,y,z);
const CARS=['#d8dde3','#2f6fc6','#c8362c','#2b3038','#e9b949','#4f8f5b','#8a93a0','#f4f6f8'];
export class Heavy{
  constructor(S,o){this.S=S;this.o=o;const G=S.w,R=this.R=o.R;S.light('out');S.shr=30;S.shc={x:0,z:0};S.sky('day');S.s.fog=new T.Fog(HAZE.day,95,196);S.ex0=S.ex0;
    let a=1e9,b=-1e9,c=1e9,d=-1e9;for(let i=0;i<=R.n;i+=5){a=Math.min(a,R.X[i]);b=Math.max(b,R.X[i]);c=Math.min(c,R.Z[i]);d=Math.max(d,R.Z[i])}
    const W=TH[o.th]||TH.country,ON=!!o.th;G.add(floor(W.base[0],a-200,b+200,c-200,d+200,W.land?-.3:-.12,{m:11,c:W.base[1]}));if(ON)wayGround(this,o.th);
    // ---------- the road, its verges and the paint
    /* the road carries on behind the start: a wide window can see it */G.add(this.strip(-64,R.E-28,s=>R.eL(s)-1.5,s=>R.eR(s)+1.5,-.05,'grass',{c:W.verge,m:7}));G.add(this.strip(-64,R.E+4,R.eL,R.eR,0,'tar',{m:7}));
    const Q=[],Y=[],qd=(L,s0,s1,c0,c1)=>L.push([s0,s1,c0,c1]);
    for(let s=-60;s<R.E-26;s+=6){if(!R.dual(s)&&R.rw>2.5)qd(Q,s,s+3,-.07,.07);else if(R.dual(s)>.82)qd(Q,s,s+2,-.07,.07)}
    for(let s=-60;s<R.E-26;s+=2){const w=R.rw;if(R.dual(s)||R.dual(s+2))/* he has his own right-hand edge there */;else if(R.eR(s)<w+.15)qd(Q,s,s+2.02,w-.28,w-.16);else if(s%4===0)qd(Q,s,s+1.4,w-.28,w-.16);if(R.eL(s)>-w-.15)qd(Q,s,s+2.02,-w+.16,-w+.28);else if(s%4===0)qd(Q,s,s+1.4,-w+.16,-w+.28)}
    if(!o.plain)G.add(this.paint(Q,'#ffffff'));
    // fields either side, each its own colour, with a hedge between one and the next
    const FC=['#ffffff','#fff0b4','#e6f0c8','#f5dfa0','#dfe9c4','#ffe9a6'],fld=!W.land&&!W.night&&o.th!=='fens'&&o.rare!=='gold';
    // how far out a field can go before it runs into the same road further round a bend
    const fw={},out=(q,d)=>{const i=Math.max(0,Math.min(R.n,Math.round(q/6)*6)),k=i*d;if(fw[k+'']!==undefined&&i)return fw[k+''];let w=12;for(const c of[20,30,42,56,78]){const p=R.pt(i,c*d);let ok=1;for(let j=0;j<=R.n;j+=6)if(Math.hypot(R.X[j]-p[0],R.Z[j]-p[1])<c-3){ok=0;break}if(!ok)break;w=c}return fw[k+'']=w};
    if(fld)for(let s=-60,i=0;s<R.E+10;s+=46,i++)for(const d of[-1,1])G.add(this.strip(s,Math.min(R.n+30,s+46.5),q=>d<0?R.eL(q)-Math.max(11.5,out(q,-1)):Math.max(R.eR(q),R.dual(q)?R.oR(q):-99)+11,q=>d<0?R.eL(q)-11:Math.max(R.eR(q),R.dual(q)?R.oR(q):-99)+Math.max(11.5,out(q,1)),-.105+(i%4)*.004,'grass',{c:W.base[1]==='#ffffff'?FC[(i*5+(d>0?2:0))%6]:W.base[1],m:[9,6,13][i%3]}));
    // the other half of a dual carriageway
    // It peels off his right-hand lane: first a wedge of hatching, then a kerbed nose, then grass and a barrier. At the far end it all closes up again
    for(const e of R.ev)if(e.k==='dual'){const q=[],ln=(s,t,f)=>{const a=f(s),b=f(t);q.push([s,t,a-.06,a+.06,b-.06,b+.06])},iL=s=>R.oL(s)+.22,iR=s=>R.hR(s)-.22*Math.min(1,R.dual(s)*4);
      G.add(this.strip(e.s0-2,e.s1+2,()=>R.rw-1,s=>R.oR(s)+1.5,-.045,'grass',{c:W.verge,m:7}));G.add(this.strip(e.s0,e.s1,s=>Math.max(R.rw-.03,R.oL(s)),R.oR,0,'tar',{m:7}));
      for(let s=e.s0-2;s<e.s1+2;s+=2){const t=s+2.02;ln(s,t,s=>R.oR(s)-.22);if(R.dual(s)>.004){ln(s,t,iL);ln(s,t,iR)}if(R.dual(s)>.82&&s%6<2)ln(s,t,s=>(R.oL(s)+R.oR(s))/2);
        /* hatching, while there's still tarmac between the two */if(s%4<2){const a=iR(s)+.1,b=iL(s)-.1;if(b-a>.18&&R.oL(s)<R.rw+.5){const up=s<(e.s0+e.s1)/2?1:-1,w=(b-a)*.75;q.push({p:[[s,a],[s+w*up,b],[s+.45,a],[s+w*up+.45,b]]})}}}
      G.add(this.paint(q,'#ffffff'));
      // the noses: a kerb round the end of the grass, and a keep left bollard for whoever is coming
      for(const d of[1,-1]){let s=d>0?e.s0:e.s1;while(R.oL(s)<R.rw+.5)s+=d*.25;const k=new Kit(),p=R.pt(s+d*.6,(R.rw+R.oL(s+d*.6))/2),A=p[2]+(d>0?0:PI),dx=Math.cos(A),dz=-Math.sin(A);k.cyl(p[0],.09,p[1],.36,.2,'#c8cdd2',{n:20});k.box(p[0]+dx*.3,.62,p[1]+dz*.3,.34,1.0,.5,'#ffffff',{ry:A,r:.1});k.box(p[0]+dx*.3,1.28,p[1]+dz*.3,.3,.35,.46,'#ffcc00',{ry:A,r:.1});G.add(k.build());const a=this.keep();a.position.set(p[0]+dx*.11,.78,p[1]+dz*.11);a.rotation.y=A-PI/2;G.add(a);
        const K=new Kit();for(let i=0;i<120;i++){const u=s+d*(1+i*1.5);if(d>0?u>(e.s0+e.s1)/2:u<(e.s0+e.s1)/2)break;for(const c of[R.rw+.02,R.oL(u)-.02]){const p=R.pt(u,c),r=R.pt(u+1.5,c===R.rw+.02?c:R.oL(u+1.5)-.02);K.box((p[0]+r[0])/2,.03,(p[1]+r[1])/2,1.56,.16,.16,'#c8cdd2',{r:0,ry:Math.atan2(-(r[1]-p[1]),r[0]-p[0])})}}G.add(K.build())}}
    // ---------- everything beside it, in pieces, so only what's in view gets drawn
    const P=(s,c)=>R.pt(s,c),rn=(i,k)=>{const v=Math.sin(i*12.9898+k*78.233+(o.seed||1))*43758.5453;return v-Math.floor(v)};
    const free=(s,c)=>{/* nothing on the road, not even further round the bend */for(let i=Math.max(0,s-90);i<Math.min(R.n,s+90);i+=4){const p=P(s,c);if(Math.hypot(R.X[i]-p[0],R.Z[i]-p[1])<Math.min(Math.abs(c),9)-.2)return false}return true};
    const ty=s=>{for(const e of R.ev)if(s>=e.s0-4&&s<=e.s1+4)return e.k;return ''};
    for(let q=0;q<R.n+30;q+=50){const k=new Kit(),bx=(s,c,y,l,h,w,col,z={})=>{const p=P(s,c);k.box(p[0],y,p[1],l,h,w,col,{...z,ry:p[2]+(z.ry||0)})};
      for(let s=q;s<q+50&&s<R.n+24;s+=1){const t=ty(s),i=s;if(s>R.E-35)break;
        // hedges and fences
        if(ON)waySide(this,k,s,t,bx,P,free,rn);
        if(s%5===0&&W.side==='hedge')for(const sd of[-1,1]){const e=sd<0?R.eL(s)-2.3:R.dual(s)?R.oR(s)+1.7+(1-R.dual(s))*.6:R.eR(s)+2.3;if(/bridge|rail|sheep/.test(t)||t==='park'&&sd<0||o.gap&&o.gap(t,sd,s))continue;if(!free(s,e))continue;const e2=sd>0&&R.dual(s+5)?R.oR(s+5)+1.7+(1-R.dual(s+5))*.6:e,w=sd>0&&(e2-e||0),tw={ry:-Math.atan2(w||0,5),r:0},hm=e+(w||0)/2;if(rn(Math.floor(s/45),sd)<.62){const p0=P(s,e),p1=P(s+5,e+(w||0));for(let j=0;j<4;j++){const u=j/4;k.B.add('leaf',puff(.84,1,s+j*1.7+sd).scale(1,1.02,1),p0[0]+(p1[0]-p0[0])*u,.5,p0[1]+(p1[1]-p0[1])*u,GREEN[(s/5*3+j+(j>>1))%5|0],{ao:.25})}}else{bx(s+2.5,hm,.75,5.15,.08,.07,'#b98a58',tw);bx(s+2.5,hm,.4,5.15,.08,.07,'#b98a58',tw);bx(s,e,.45,.13,1.1,.13,'#8f6a42',{r:0})}}
        if(fld&&(s+60)%46===0)for(const d of[-1,1]){const e=d<0?R.eL(s):R.dual(s)?R.oR(s):R.eR(s);for(let u=12;u<58;u+=1.8){const c=e+d*u;if(u%9<1.8?!free(s,c):0)break;const p=P(s,c);k.B.add('leaf',puff(1.1,u<20?1:0,s+u),p[0],.55,p[1],GREEN[(u/1.8|0)%5],{ao:.25})}}
        // trees
        if(s%7===0&&rn(s,3)<W.tree&&!/bridge|rail/.test(t)){const sd=rn(s,5)<.5||W.land?-1:1,c=sd<0?R.eL(s)-(5+rn(s,7)*22):(R.dual(s+6)||R.dual(s-6)?18:R.eR(s)+5)+rn(s,8)*22;if(free(s,c)&&!(t==='park'&&Math.abs(c)<17)){const p=P(s,c),h=3.6+rn(s,9)*3.6,g=W.tc[Math.floor(rn(s,2)*W.tc.length)];oak(k,p[0],-.1,p[1],h*1.12,g)}}
        // the village: houses each side of the parked cars
        if(t==='park'&&s%13===0)for(const sd of[-1,1]){const c=sd<0?R.eL(s)-9.5:R.eR(s)+9.5;if(!free(s,c))continue;const C=['#e9d9c0','#c9775a','#f2efe8','#d9b48a','#b8c3cc'][Math.floor(rn(s,sd+4)*5)],w=9.4,h=5+rn(s,6)*1.2;const f=c-sd*3.7,q0=P(s,f);k.B.at(q0[0],0,q0[1],q0[2]+(sd<0?0:PI),()=>terrace(k.B,2,{c:W.night?'#7d6a72':HOUSE[Math.floor(rn(s,sd+4)*5)],s:s%6,lit:W.night,rc:['#565d68','#7a5548','#4f5864'][Math.floor(rn(s,11)*3)]}));bx(s,(c+f)/2-sd*4.2,.35,11,.7,.25,'#c7b199',{r:0})}
        // the central reservation
        if(R.dual(s)>.985&&R.dual(s+4)>.985&&s%4===0){bx(s+2,5.1,.62,4.05,.3,.1,'#cfd6dd',{r:0,m:'c'});bx(s,5.1,.35,.1,.7,.1,'#9aa4b0',{r:0})}
        // power lines out to where it's going
        if(s%48===24&&W.pyl){const c=s%96===24?34:36;if(free(s,c)){const p=P(s,c);for(const u of[-1,1])for(const v of[-1,1])k.box(p[0]+u*.8,6.5,p[1]+v*.8,.16,13.4,.16,'#8d99a6',{r:0,rz:u*.06,rx:-v*.06});for(const[y,l]of[[8.6,7],[10.8,5.6],[12.8,4]])k.box(p[0],y,p[1],.16,.16,l,'#8d99a6',{r:0,ry:p[2]});for(const y of[3,5.6])k.box(p[0],y,p[1],1.5,.1,1.5,'#8d99a6',{r:0})}}
      }
      if(k._b||Object.values(k.p).some(x=>x.length))G.add(k.build())}
    // ---------- the things that matter
    const K=new Kit(),bx=(s,c,y,l,h,w,col,z={})=>{const p=P(s,c);K.box(p[0],y,p[1],l,h,w,col,{...z,ry:p[2]+(z.ry||0)})};
    for(const e of R.ev){
      if(e.k==='bridge'){const m=(e.s0+e.s1)/2,p=P(m,0),w=new T.Mesh(new T.PlaneGeometry(13,150).rotateX(-PI/2),new T.MeshStandardMaterial({color:'#3f8fc4',roughness:.55,metalness:0,envMapIntensity:.5}));w.position.set(p[0],-.075,p[1]);w.rotation.y=p[2];G.add(w);for(const s of[-7.2,7.2])for(const c of[-1,1])bx(m+s,c*42,-.02,1.6,.5,74,'#b6a98a',{r:0});
        for(const c of[-1,1]){const x=c*4.15;bx(m,x,.55,e.s1-e.s0+3,1.2,.42,'#c7b79c',{r:.04});bx(m,x,1.2,e.s1-e.s0+3.3,.16,.6,'#ddd0b8',{r:.03});for(const s of[e.s0-1.5,e.s1+1.5])bx(s,x,.85,.9,1.75,.85,'#ddd0b8',{r:.04})}
        this.post(G,K,e.s0-30,-R.rw-1.25,label('WEAK BRIDGE',{c:'#14203a',bg:'#ffffff',h:.62,pad:.4}))}
      if(e.k==='bay'){for(const s of[e.s0+3,e.s1-3])bx(s,-9.6,.6,.12,1.3,.12,'#8d99a6',{r:0});this.post(G,K,e.s0-26,-4.9,label('P',{c:'#ffffff',bg:'#1f5fd0',h:1.05,pad:.5}));const q=[];for(let s=e.s0+12;s<e.s1-10;s+=2)q.push([s,s+2.02,-8.35,-8.23]);G.add(this.paint(q,'#ffffff'))}
      if(e.k==='dual'){this.disc(G,K,e.s0-2,-4.9);this.post(G,K,e.s1-R.ht-22,-4.9,label('DUAL ENDS',{c:'#ffffff',bg:'#0f7a3d',h:.6,pad:.4}))}
      if(e.k==='bend')for(let s=e.s0+4;s<e.s1-3;s+=5){/* arrows round the outside */const c=e.t>0?R.eR(s)+1.7:R.eL(s)-1.7,p=P(s,c);K.box(p[0],.9,p[1],.1,1.8,.1,'#59626d',{r:0});const l=label(e.t>0?'‹‹':'››',{c:'#ffffff',bg:'#14203a',h:.95,pad:.5});l.position.set(p[0],1.7,p[1]);l.rotation.y=p[2]-PI/2;G.add(l)}
    }
    for(const b of R.obj)if(b.k==='post'){const p=P(b.s,b.c);K.cyl(p[0],.55,p[1],.13,1.1,'#ffffff',{n:12});K.cyl(p[0],.86,p[1],.14,.2,'#e2362b',{n:12,flat:1})}
    if(ON)wayThings(this,K,bx);if(!o.plain)this.disc(G,K,50,-R.rw-1.25);if(o.dress)o.dress(this,K,bx,G);
    // ---------- the substation: a yard of concrete, a fence, and a plinth with a yellow box
    if(o.fin)o.fin(this,K,bx,G);else{const E=R.E;G.add(this.strip(E-30,E+26,()=>-15,()=>15,.004,'con',{m:6}));for(let c=-15;c<=15;c+=2.5)for(const s of c>-5&&c<5?[E+26]:[E-30,E+26])bx(s,c+(c<0?-.0:0),1.2,.08,2.4,2.5,'#9fb0bf',{r:0});for(let s=E-29;s<E+26;s+=2.5)for(const c of[-15,15])bx(s+1.2,c,1.2,2.5,2.4,.08,'#9fb0bf',{r:0});for(const c of[-5,5])bx(E-30,c,1.6,.4,3.2,.4,'#1f3a63',{r:.03});
      const q=[[E-4.2,E+4.2,-3.1,-2.85],[E-4.2,E+4.2,2.85,3.1],[E-4.2,E-3.95,-3.1,3.1],[E+3.95,E+4.2,-3.1,3.1]];this.pad=this.paint(q,'#ffcc00',.03);G.add(this.pad);
      if(R.kd!=='trafo'&&ON)for(const[s,c,l,h,col]of[[E+3,-10,6,2.5,'#1f5fd0'],[E+12,-10.4,6,2.5,'#c9502c'],[E+3,10.4,6,2.5,'#17975a'],[E+3,10.4,6,5,'#e9b949'],[E+13,10,4,1.6,'#b98a58']])bx(s,c,h>3?3.75:h/2,l,Math.min(h,2.5),2.4,col,{r:.04,m:'g'});else for(const[s,c]of[[E+2,-10],[E+12,-10],[E+2,10.4],[E+13,10.4]]){const p=P(s,c),k=new Kit();trafo(k,0,.3,3.6,2.2,2.5);k.box(0,.15,0,4.6,.3,3.2,'#c8cdd2',{r:.03});const g=k.build();g.position.set(p[0],0,p[1]);g.rotation.y=p[2];G.add(g)}
      for(const c of[-12.8,12.8])for(const s of[E-18,E-8]){bx(s,c,3.2,.3,6.4,.3,'#8d99a6',{r:0});bx(s,c,6.2,.24,.24,4,'#8d99a6',{r:0});for(const u of[-1.4,0,1.4])bx(s,c+u,5.8,.2,.7,.2,'#a8543c',{r:.05})}}
    G.add(K.build());
    // ---------- parked cars, and a pool for the ones that move
    this.pk=R.obj.filter(b=>b.k==='car').map((b,i)=>{const g=this.car(CARS[(b.i||i)%CARS.length]),p=P(b.s,b.c);g.position.set(p[0],0,p[1]);g.rotation.y=p[2]+(b.f?PI:0);G.add(g);b.g=g;return g});
    this.cars=[...Array(R.rw<2.5?4:14)].map((_,i)=>{const g=this.car(CARS[(i*3+1)%CARS.length]);if(R.rw<2.5)g.add(this.tractor());g.visible=false;G.add(g);return g});
    // ---------- the escort
    if(!o.rare){const k=new Kit();k.box(2.3,1.05,0,4.6,1.25,1.95,'#ffffff',{m:'g',r:.18,s:3});k.box(1.9,1.85,0,3.7,.75,1.8,'#ffffff',{m:'g',r:.16,s:3});k.box(3.72,1.72,0,.4,.6,1.6,'#1b2735',{m:'g',r:.08});for(const s of[-1,1]){k.box(2.0,1.8,s*.9,2.7,.45,.05,'#1b2735',{m:'g',r:.03});k.box(2.3,.95,s*.985,4.3,.26,.02,'#ffcc00',{r:0,flat:1});for(let i=0;i<8;i++)k.box(.45+i*.53,.95,s*.99,.2,.26,.02,'#e2362b',{r:0,flat:1});for(const x of[.95,3.7]){k.cyl(x,.36,s*.88,.36,.26,'#1b1d21',{rx:PI/2,n:20,flat:1});k.cyl(x,.36,s*1.01,.2,.03,'#d7dbe0',{rx:PI/2,n:14,m:'c',flat:1})}k.box(-.02,1.0,s*.75,.05,.3,.2,'#ff3b30',{m:'e',r:.02,flat:1})}k.box(1.9,2.28,0,.4,.1,1.5,'#2b3038',{r:.02});const g=k.build();this.bc=[-1,1].map(s=>{const b=new Kit();b.box(1.9,2.42,s*.45,.36,.22,.5,'#ff9d1c',{m:'e',r:.06,flat:1});const m=b.build();g.add(m);return m});const l=label('ESCORT',{c:'#14203a',bg:'#ffcc00',h:.5,pad:.3});l.position.set(-.07,1.72,0);l.rotation.y=-PI/2;g.add(l);const bl=blob(5.4,2.7,.5);bl.position.set(2.3,.02,0);g.add(bl);this.van=g;G.add(g)}
    // ---------- the lorry. The tractor turns about where it couples up, the trailer hangs off the same point
    if(o.rare){const r=rare(o.rare,o.parts||0),g=this.tr=new T.Group(),b=blob(r.len+1.6,3.4,.6);r.g.position.x=-o.rx;b.position.set(r.len/2-o.rx,.02,0);this.md=new T.Group();this.md.add(r.g);g.add(this.md,b);G.add(g)}else{const k=new Kit();heavyT(k,0,1,o.parts||0);const g=this.tr=k.build();const bl=blob(6.4,3.5,.55);bl.position.set(1.4,.02,0);g.add(bl);G.add(g);
      const t=new Kit(),w=R.W,h=R.H,y=1.0;t.box(-7.0,.8,0,10.4,.32,2.5,'#ffcc00',{m:'g',r:.05});t.box(-1.55,1.25,0,1.7,.4,1.3,'#ffcc00',{m:'g',r:.06,rz:.42});t.box(-.5,1.55,0,1.4,.34,1.2,'#ffcc00',{m:'g',r:.05});for(let i=0;i<5;i++)for(const s of[-1,1])wheel(t,-11.3+i*1.15,s*1.02,.4,.46);t.box(-12.25,.85,0,.12,.4,2.5,'#2b3038',{r:.02});for(const s of[-1,1])t.box(-12.33,.85,s*1.0,.05,.22,.4,'#ff3b30',{m:'e',r:.02,flat:1});
      if(R.kd==='trafo')trafo(t,-6.6,y,6,w-.48,h);else if(R.kd==='boiler'){t.cyl(-6.6,y+h/2+.12,0,Math.min(h,w)/2,5.4,'#c9502c',{rz:PI/2,n:36,m:'g',flat:1});for(const x of[-9.1,-7.7,-5.5,-4.1])t.cyl(x,y+h/2+.12,0,Math.min(h,w)/2+.05,.16,'#8f3218',{rz:PI/2,n:36});for(const s of[-9.4,-3.8])t.cyl(s,y+h/2+.12,0,Math.min(h,w)/2*.62,.5,'#a93d20',{rz:PI/2,n:30});t.cyl(-6.2,y+h+.2,0,.42,.6,'#59626d',{n:20});for(const x of[-8.4,-4.9])for(const s of[-1,1])t.box(x,y+.3,s*(w/2-.4),.7,.7,.75,'#59626d',{r:.04})}
      else if(!wayLoad(t,R.kd,w,y)){/* a press, sheeted */t.box(-6.6,y+h*.32,0,6,h*.64,w,'#2f6fc6',{m:'g',r:.12});t.box(-7.4,y+h*.8,0,3.4,h*.42,w*.72,'#2a62b0',{m:'g',r:.12});for(const s of[-1,1])for(let i=0;i<5;i++)t.box(-9.0+i*1.2,y+h*.3,s*(w/2+.01),.12,h*.5,.04,'#1d4a8a',{r:0});t.cyl(-4.6,y+h*.8,0,.5,h*.4,'#dfe5ec',{n:22,m:'c'})}
      // chains, and striped boards at the four corners
      for(const x of[-9.0,-4.2])for(const s of[-1,1]){t.box(x,y+.42,s*(w/2-.32),.07,1.35,.07,'#2b3038',{r:0,rx:s*.5});t.box(x,y+.05,s*1.2,.2,.14,.14,'#e2362b',{r:.02})}
      for(const x of[-9.75,-3.45])for(const s of[-1,1]){for(let i=0;i<4;i++)t.box(x,1.02+i*.2,s*(w/2-.16),.07,.2,.42,i%2?'#ffffff':'#e2362b',{r:0,flat:1});t.box(x,1.95,s*(w/2-.16),.16,.18,.18,'#ff9d1c',{m:'e',r:.04,flat:1})}
      const q=this.tl=t.build(),b2=blob(13.5,w+1.2,.6);b2.position.set(-6.8,.02,0);q.add(b2);const l=label('WIDE LOAD',{c:'#14203a',bg:'#ffcc00',h:.56,pad:.35});l.position.set(-12.34,1.42,0);l.rotation.y=-PI/2;q.add(l);G.add(q)}
    // the width of the load, laid out on the road ahead
    this.gd=[-1,1].map(()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(22*2*3),3));const I=[];for(let i=0;i<21;i++){const a=i*2;I.push(a,a+2,a+1,a+1,a+2,a+3)}g.setIndex(I);const m=new T.Mesh(g,new T.MeshBasicMaterial({color:'#ffcc00',transparent:true,opacity:.75,depthWrite:false,toneMapped:false,side:T.DoubleSide,fog:false}));m.frustumCulled=false;m.renderOrder=3;G.add(m);return m});
    if(ON)wayEnd(this);this.eye={p:V3(0,10,0),at:V3(0,0,0),hf:50,vf:44,near:.5};this.cy=null;this.far0=S.cam.far}
  car(c){const g=plainCar(c),b=blob(4.9,2.5,.5);b.position.set(2,.02,0);g.add(b);const G=new T.Group();g.position.x=-2;G.add(g);return G}
  // a tractor, for the lanes. It's the second thing in each car's group
  tractor(){const k=new Kit();k.box(1.0,1.25,0,1.6,.6,.8,'#2f8f3f',{m:'g',r:.1});k.box(.1,1.2,0,1.1,.7,1.3,'#2f8f3f',{m:'g',r:.1});k.box(.1,2.0,0,1.15,1.15,1.35,'#1b2735',{m:'g',r:.08});k.box(.1,2.62,0,1.3,.12,1.5,'#2f8f3f',{m:'g',r:.05});for(const s of[-1,1]){k.cyl(-.2,.85,s*.85,.85,.45,'#1b1d21',{rx:PI/2,n:24,flat:1});k.cyl(-.2,.85,s*1.09,.45,.05,'#ffcc00',{rx:PI/2,n:18,flat:1});k.cyl(1.55,.5,s*.72,.5,.3,'#1b1d21',{rx:PI/2,n:20,flat:1});k.cyl(1.55,.5,s*.88,.24,.05,'#ffcc00',{rx:PI/2,n:14,flat:1});k.cyl(1.83,1.25,s*.28,.09,.04,'#fff6da',{rz:PI/2,m:'e',n:12,flat:1})}k.cyl(1.3,1.9,.3,.05,.9,'#2b3038',{n:8});const g=k.build(),b=blob(4.4,3,.5);b.position.set(.6,.02,0);g.add(b);g.position.x=-.7;return g}
  roof(k,p,h,l,w,c){const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,w*.36);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:l,bevelEnabled:false});g.translate(0,0,-l/2);g.rotateY(PI/2);k.add(g,p[0],h,p[1],c,{ry:p[2]})}
  post(G,K,s,c,l){const p=this.R.pt(s,c);for(const u of[-.45,.45]){const q=this.R.pt(s,c+u);K.box(q[0],1.15,q[1],.09,2.3,.09,'#8d99a6',{r:0})}l.position.set(p[0]-Math.cos(p[2])*.07,2.25,p[1]+Math.sin(p[2])*.07);l.rotation.y=p[2]-PI/2;G.add(l)}
  // the blue disc with an arrow: keep left
  keep(){if(!this.kt){const m=document.createElement('canvas');m.width=m.height=128;const x=m.getContext('2d');x.fillStyle='#ffffff';x.beginPath();x.arc(64,64,63,0,7);x.fill();x.fillStyle='#1f5fd0';x.beginPath();x.arc(64,64,57,0,7);x.fill();x.translate(64,64);x.rotate(PI*.75);x.fillStyle='#ffffff';x.fillRect(-36,-8,40,16);x.beginPath();x.moveTo(40,0);x.lineTo(0,-28);x.lineTo(0,28);x.closePath();x.fill();this.kt=new T.CanvasTexture(m);this.kt.colorSpace=T.SRGBColorSpace}return new T.Mesh(new T.PlaneGeometry(.46,.46),new T.MeshStandardMaterial({map:this.kt,transparent:true,roughness:.6}))}
  // the white disc with a black bar: the national limit for that road
  disc(G,K,s,c){const p=this.R.pt(s,c);K.box(p[0],1.2,p[1],.1,2.4,.1,'#8d99a6',{r:0});if(!this.dt){const m=document.createElement('canvas');m.width=m.height=128;const x=m.getContext('2d');x.fillStyle='#ffffff';x.beginPath();x.arc(64,64,62,0,7);x.fill();x.lineWidth=3;x.strokeStyle='#8d99a6';x.stroke();x.save();x.beginPath();x.arc(64,64,60,0,7);x.clip();x.strokeStyle='#14203a';x.lineWidth=22;x.beginPath();x.moveTo(14,114);x.lineTo(114,14);x.stroke();x.restore();this.dt=new T.CanvasTexture(m);this.dt.colorSpace=T.SRGBColorSpace}const d=new T.Mesh(new T.PlaneGeometry(1.15,1.15),new T.MeshStandardMaterial({map:this.dt,transparent:true,roughness:.7}));d.position.set(p[0]-Math.cos(p[2])*.08,2.4,p[1]+Math.sin(p[2])*.08);d.rotation.y=p[2]-PI/2;G.add(d)}
  strip(s0,s1,cL,cR,y,tx,o={}){const R=this.R,st=2,n=Math.ceil((s1-s0)/st),P=[],U=[],I=[],N=[],m=o.m||7;for(let i=0;i<=n;i++){const s=Math.min(s1,s0+i*st),a=cL(s),b=cR(s),p=R.pt(s,a),q=R.pt(s,b);P.push(p[0],y,p[1],q[0],y,q[1]);U.push(s/m,a/m,s/m,b/m);N.push(0,1,0,0,1,0);if(i<n){const j=i*2;I.push(j,j+1,j+2,j+1,j+3,j+2)}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setIndex(I);const me=new T.Mesh(g,new T.MeshStandardMaterial({map:surf(tx),color:o.c||'#ffffff',roughness:.95,envMapIntensity:.6,side:T.DoubleSide}));me.receiveShadow=true;return me}
  paint(L,c,y=.014){const P=[],N=[],I=[];let v=0;for(const o of L){const[s0,s1,c0,c1,d0=c0,d1=c1]=o.p?[]:o;for(const[s,k]of o.p||[[s0,c0],[s0,c1],[s1,d0],[s1,d1]]){const p=this.R.pt(s,k);P.push(p[0],y,p[1]);N.push(0,1,0)}I.push(v,v+1,v+2,v+1,v+3,v+2);v+=4}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setIndex(I);const m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.8,envMapIntensity:.6,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2}));m.receiveShadow=true;return m}
  // everything where the game says it is. q = {x,z,a1,a2 the coupling and the two headings, s, ct where he's aiming, v, van [s,c], cars [[s,c,flip]], bz a bump}
  pose(q,dt){const S=this.S,R=this.R;this.tr.position.set(q.x,0,q.z);this.tr.rotation.y=q.a1;if(this.tl){this.tl.position.set(q.x,0,q.z);this.tl.rotation.y=q.a2}if(!S.calm&&q.v>.5){this.tr.position.y=Math.sin(S.T*13)*.008;if(this.tl)this.tl.position.y=Math.sin(S.T*9)*.006}if(this.md)this.md.rotation.x=q.roll||0;
    if(this.van){const v=R.pt(q.van[0],q.van[1]);this.van.position.set(v[0]-Math.cos(v[2])*2.3,0,v[1]+Math.sin(v[2])*2.3);this.van.rotation.y=v[2];this.bc.forEach((b,i)=>b.visible=Math.sin(S.T*9+i*PI)>-.1)}
    this.cars.forEach((g,i)=>{const c=q.cars[i];g.visible=!!c;if(!c)return;g.children.forEach((h,k)=>h.visible=k===(c[5]||0));const p=R.pt(c[0],c[1]);g.position.set(p[0],c[3]?.12:0,p[1]);g.rotation.y=p[2]+(c[2]?PI:0)+(c[4]||0);g.rotation.z=c[3]?.05:0});
    this.gd.forEach((m,j)=>{const a=m.geometry.attributes.position,sd=j?1:-1;m.visible=!this.md&&q.s<R.E-14;if(!m.visible)return;for(let i=0;i<22;i++){const s=q.s+1.4+i*1.7,k=Math.min(1,i/5),c=q.c+(q.ct-q.c)*k*k*(3-2*k)+sd*R.W/2,p=R.pt(s,c-.09),r=R.pt(s,c+.09);a.setXYZ(i*2,p[0],.05,p[1]);a.setXYZ(i*2+1,r[0],.05,r[1])}a.needsUpdate=true});
    if(this.o.th)wayPose(this,q,dt);if(this.pad)this.pad.material.emissive.set(q.s>R.E-60?'#8a6a00':'#000000');
    this.look(q,dt)}
  // a chase camera, up behind the load. A tall narrow screen looks from a bit higher
  look(q,dt){const S=this.S,R=this.R,W=S.Y.W-S.pads.l-S.pads.r,H=S.Y.H-S.pads.t-S.pads.b,tall=W<H*1.1,E=this.eye,k=this.cy===null||S.calm?1:1-Math.exp(-dt*2.6);let a=q.a2+Math.atan2(Math.sin(q.a1-q.a2),Math.cos(q.a1-q.a2))*.55;if(this.cy!==null)a=this.cy+Math.atan2(Math.sin(a-this.cy),Math.cos(a-this.cy))*k;this.cy=a;const dx=Math.cos(a),dz=-Math.sin(a),far=q.end?1:0;this.ce=(this.ce||0)+(far-(this.ce||0))*Math.min(1,dt*1.4);const e=this.ce,cs=this.md?.72:1,bk=((tall?25:21)-e*3)*cs,up=((tall?16.5:12)+e*2)*cs,sd=e*9;E.p.set(q.x-dx*bk-dz*sd,up,q.z-dz*bk+dx*sd);E.at.set(q.x+dx*(tall?9:12)*(1-e)-dx*7*e,.6,q.z+dz*(tall?9:12)*(1-e)-dz*7*e);E.hf=tall?37:64;E.vf=tall?40:34;S.shc={x:q.x+dx*8,z:q.z+dz*8}}
  bump(s,c){const p=this.R.pt(s,c);this.S.shake(1);this.S.puff(p[0],.6,p[1],14,{c:['#cfd6dd','#ffcc00'],s:.35,sp:3,up:2,l:.6})}
  // a parked car gets shoved over
  shove(b){const g=b.g;if(!g)return;const p=this.R.pt(b.s+.5,b.c-.9),x0=g.position.x,z0=g.position.z,r=g.rotation.y;this.S.tween(.35,k=>{g.position.x=x0+(p[0]-x0)*k;g.position.z=z0+(p[1]-z0)*k;g.rotation.y=r+.16*k})}
  drop(b){this.bump(b.s,b.c)}
  scr(s,c,y){const p=this.R.pt(s,c);return this.S.scr(p[0],y||0,p[1])}
  step(){}
  off(){this.S.s.fog=null;this.eye=null}
}
