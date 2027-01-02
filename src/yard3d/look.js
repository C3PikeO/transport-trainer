// How the scenes inside the games look: the same world as the yard. Sky, trees, people, streets and sheds for the sets in hand.js and its friends.
import * as T from 'three';
import {Kit} from '../idle/models.js';
import {Bld,person,treeIn,puff,mixc,HOUSE,GREEN,tex,mat} from './bld.js';
const PI=Math.PI;
// ---------- the sky all the way round: bright at the edge, with soft clouds low down
const SK={day:['#7fb0dc','#b9d3e6','#f4e4cd','#ffffff',.85],eve:['#6f82bd','#dfae9f','#ffd3a0','#fff0dc',.5],dusk:['#16223f','#2c3a62','#5d5c7a','#6b7196',.35],night:['#0a1226','#131f3d','#2a3a63','#2b3a60',.28],dull:['#9aa8b6','#c0c9d1','#dde1e2','#ffffff',.5]},SKT={};
export function sky(k){if(SKT[k])return SKT[k];const S=SK[k]||SK.day,c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,262);g.addColorStop(0,S[0]);g.addColorStop(.62,S[1]);g.addColorStop(1,S[2]);x.fillStyle=g;x.fillRect(0,0,1024,262);x.fillStyle=S[2];x.fillRect(0,260,1024,252);let s=9;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=0;i<15;i++){const cx=r()*1024,cy=150+r()*72,w=50+r()*90;for(let j=0;j<16;j++){const u=(r()-.5)*2,a=cx+u*w,b=cy-r()*13*(1-Math.abs(u)),q=(9+r()*17)*(1-.55*Math.abs(u));for(const o of[-1024,0,1024]){const e=x.createRadialGradient(a+o,b,0,a+o,b,q);e.addColorStop(0,`rgba(${parseInt(S[3].slice(1,3),16)},${parseInt(S[3].slice(3,5),16)},${parseInt(S[3].slice(5,7),16)},${.34*S[4]})`);e.addColorStop(1,`rgba(${parseInt(S[3].slice(1,3),16)},${parseInt(S[3].slice(3,5),16)},${parseInt(S[3].slice(5,7),16)},0)`);x.fillStyle=e;x.save();x.translate(0,b);x.scale(1,.55);x.translate(0,-b);x.fillRect(a+o-q,b-q,q*2,q*2);x.restore()}}}
  if(k==='night')for(let i=0;i<170;i++){x.fillStyle=`rgba(255,255,255,${.15+r()*.5})`;x.fillRect(r()*1024,r()*200,1.2,1.2)}
  const t=new T.CanvasTexture(c);t.mapping=T.EquirectangularReflectionMapping;t.colorSpace=T.SRGBColorSpace;return SKT[k]=t}
export const HAZE={day:'#f0e2cd',eve:'#f3c9a2',dusk:'#4b4f6c',night:'#22305a',dull:'#d3d8da'};
// ---------- trees and bushes. treeAt puts them in one pile that's built when the set is finished, so a wood is two meshes
const TG={'#4f9a3d':'#5b7f3b','#5fab46':'#6a8c40','#458a3a':'#4d7338','#6fb24a':'#7a9448'};
export const green=c=>TG[c]||c;
const pile=G=>G.tb||(G.tb=new Bld());
export function treeAt(G,x,z,h,c,o={}){treeIn(pile(G),x,z,h,green(c),0,o.near?0:1)}
export function bushAt(G,x,z,r,c,y=0){pile(G).add('leaf',puff(r,1,x+z),x,y+r*.55,z,green(c||'#5b7f3b'),{ao:.15})}
export const flush=G=>{if(G.tb){const b=G.tb;G.tb=null;G.add(b.build())}};
// the same calls as in models.js, so a set only has to change where it gets them from
export const tree=(h,c)=>({build(){const b=new Bld();treeIn(b,0,0,h,green(c),0,1);return b.build()}});
export const man=(v,h)=>person(v,h,1);
// a Kit can carry pieces with a surface as well: k.B.on('brick',...). They come out with the rest when it's built
if(!Kit.prototype.bl0){Kit.prototype.bl0=Kit.prototype.build;Object.defineProperty(Kit.prototype,'B',{get(){return this._b||(this._b=new Bld())}});Kit.prototype.build=function(o={}){const G=this.bl0(o);if(this._b){const g=this._b.build({cast:o.cast});this._b=null;while(g.children.length)G.add(g.children[0])}return G}}
export const oak=(k,x,y,z,h,c)=>k.B.at(0,y,0,0,()=>treeIn(k.B,x,z,h,green(c),0,1));
// ---------- buildings. They all stand on z = 0 and face +z; put them where you want them with b.at(x,y,z,turn,()=>...)
// a row of brick terraced houses, n doors long
export function terrace(b,n,o={}){const w=5.2,d=8.4,h=5.6,L=n*w,c=o.c||HOUSE[0],lit=i=>o.lit&&(i*7+3)%5<2;b.on('brick',0,0,-d/2,L,h,d,c);b.roof(0,h,-d/2,L,d,2.9,o.rc||'#565d68',{g:c});for(let i=0;i<n;i++){const x=-L/2+w*(i+.5),D=['#b23a2e','#2f6a4f','#26405c','#d9a83a','#6d3b52','#3c7686'][(i*5+(o.s||0))%6];b.door(x-1.55,0,.04,.95,2.1,D);b.on('con',x-1.55,0,.5,1.4,.16,.9,'#cfc8ba');b.win(x+.75,1.5,.04,1.7,1.5,{s:1,lit:lit(i)});b.win(x-1.5,4.1,.04,1.05,1.3,{s:1,lit:lit(i+2)});b.win(x+1.05,4.1,.04,1.05,1.3,{s:1,lit:lit(i+3)});if(i%2===0){b.on('brick',x+w/2,h+1.4,-d/2,1.1,2.4,.8,c);for(const u of[-.28,.28])b.cyl('v',x+w/2+u,h+3.8,-d/2,.13,.5,'#b5694a',{n:8})}}return b}
// a steel shed with a brick foot, rooflights and roller doors. D = where the doors are and how wide
export function shed(b,L,d,h,o={}){const col=o.col||'#2f6fc6';b.on('brick',0,0,-d/2,L,1.2,d,'#9c4a30');b.on('corr',0,1.2,-d/2,L-.1,h-1.2,d-.1,o.c||'#aab1b6',{ao:0});b.box('gloss',0,h-.55,.08,L+.2,1,.2,col,{ao:0});b.roof(0,h,-d/2,L+.3,d+.3,Math.min(2.6,d*.16),'#7d868e',{k:'roof',gk:'corr',g:o.c||'#aab1b6'});for(const[x,w,hh,op]of o.D||[])b.at(x,0,.06,0,()=>b.roll(0,0,w,hh,op?'#8a929a':'#c3c8cc',op));for(const x of o.W||[])b.win(x,h-2.2,.06,2.4,1.1,{s:1});return b}
export function shedAt(G,x,z,ry,L,d,h,o={}){const b=new Bld();b.at(x,o.y||0,z,ry,()=>shed(b,L,d,h,o));const m=b.build();G.add(m);return m}
// a small brick office
export function office(b,w,d,o={}){const c=o.c||'#a8532f';b.on('brick',0,0,-d/2,w,2.9,d,c);b.roof(0,2.9,-d/2,w,d,1.4,'#565d68',{g:c});b.win(-w*.2,1.6,.04,Math.min(1.8,w*.34),1.2,{s:1});b.door(w*.28,0,.04,1,2.1,o.door||'#26405c');return b}
// a bottle kiln, from the town at home
export function kiln(b,x,z,s=1){const P=[[0,0],[4.6,0],[4.7,2.4],[4.3,5],[3.3,8],[2.1,10.6],[1.55,12.4],[1.75,13.2],[1.75,13.6],[0,13.6]].map(p=>new T.Vector2(p[0]*s,p[1]*s));b.add('brick',new T.LatheGeometry(P,22),x,0,z,'#a8532f')}
// a street in the distance: houses, kilns behind them, a few trees. x0 to x1 along z, looking +z; flip = looking the other way
export function street(G,x0,x1,z,o={}){const b=new Bld(),n=5,w=26,A=o.flip?PI:0,s=o.flip?-1:1;let i=0;for(let x=x0+w/2;x<x1-w/2+1;x+=w+5.5,i++){b.at(x,0,z+(i%2)*-.8*s,A,()=>terrace(b,n,{c:HOUSE[i%5],s:i,lit:o.lit,rc:['#565d68','#636066','#4f5864'][i%3]}));if(o.kiln!==0&&i%2===0){kiln(b,x+6,z-22*s,1.05);kiln(b,x+17,z-27*s,.9)}treeIn(b,x+w/2+2.7,z-3*s,5.5+i%3,GREEN[i%5],0,1)}const m=b.build(o.far?{cast:false}:{});G.add(m);return m}
// soft green hills round the edge of everything
export function hills(G,o={}){const b=new Bld();const C=o.c||['#8ba05c','#93a765','#7f9755'];for(let i=0;i<12;i++){const a=i/12*PI*2+.2,r=(o.r||138)+i%3*9;if(o.gap&&Math.sin(a)<-.6)continue;const g=new T.SphereGeometry(1,20,10,0,PI*2,0,PI/2).scale(44+i%4*9,7+(i*5%7)*1.6,26);b.add('grass',g,Math.cos(a)*r,-.6,Math.sin(a)*r,C[i%3],{ry:-a+PI/2,ao:0})}const m=b.build({cast:false});G.add(m);return m}
// a timber fence or a steel one between two points, and a hedge
export function fence(b,ax,az,bx,bz,o={}){const l=Math.hypot(bx-ax,bz-az),n=Math.max(1,Math.round(l/(o.p||2.6))),a=-Math.atan2(bz-az,bx-ax),W=o.wood;for(let i=0;i<=n;i++)W?b.on('wood',ax+(bx-ax)*i/n,0,az+(bz-az)*i/n,.14,1.2,.14,'#9a7a54'):b.on('met',ax+(bx-ax)*i/n,0,az+(bz-az)*i/n,.08,2.2,.08,'#77818a');for(const y of W?[.5,.95]:[.15,.8,1.45,2.1])b.box(W?'wood':'met',(ax+bx)/2,y,(az+bz)/2,l,W?.13:.045,W?.06:.035,W?'#a98a62':'#98a1a9',{ry:a})}
export function hedge(b,ax,az,bx,bz,h=1.3,w=.9,o={}){const l=Math.hypot(bx-ax,bz-az),n=Math.max(1,Math.round(l/(w*1.05)));for(let i=0;i<=n;i++){const x=ax+(bx-ax)*i/n,z=az+(bz-az)*i/n;b.add('leaf',puff(w*.78,1,i*1.7+ax).scale(1,h/w*.62,1),x,(o.y||0)+h*.44,z,GREEN[(i*3+(i>>2))%5],{ao:.25})}}
export {Bld,person,puff,mixc,HOUSE,GREEN,tex,mat};
