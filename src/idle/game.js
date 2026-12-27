// The money and the rules. No drawing here, so it can be tested on its own.
import {RUNS,DRV,STEPS,LOOK,YARDS,CREW,CARDS,GOALS} from './data.js';
export const FIT=170,AWAYFIT=15,BOOST=60;            // seconds of work between inspections; inspections last 15x longer while you're away
export const fresh=()=>({v:1,cash:0,life:0,all:0,r:RUNS.map((x,i)=>({l:i?0:1,d:0,p:0,on:0,fit:FIT,due:0})),tier:0,mick:0,priya:0,stars:0,boost:0,goal:0,site:0,mult:1,n:{sent:0,insp:0,right:0,wrong:0},c:{},ev:0,evT:55,buy:1,t:0,last:0,days:[],snd:1,seen:{}});
export const milest=l=>STEPS.filter(x=>l>=x).length;
export const look=l=>LOOK.filter(x=>l>=x).length;
export const nextStep=l=>STEPS.find(x=>x>l);
export const glob=s=>s.mult*Math.pow(2,s.tier)*(1+s.stars*.03);
export const rev=(s,i)=>RUNS[i].rev*s.r[i].l*Math.pow(2,milest(s.r[i].l))*glob(s);
export const costN=(s,i,n)=>{const R=RUNS[i],l=s.r[i].l;return R.c0*Math.pow(R.cf,l)*(Math.pow(R.cf,n)-1)/(R.cf-1)};
export const maxN=(s,i)=>{const R=RUNS[i],l=s.r[i].l;return Math.max(0,Math.floor(Math.log(1+s.cash*(R.cf-1)/(R.c0*Math.pow(R.cf,l)))/Math.log(R.cf)+1e-9))};
export const buyN=(s,i)=>{if(s.buy==='next'){const n=nextStep(s.r[i].l);return n?n-s.r[i].l:1}if(s.buy==='max')return Math.max(1,maxN(s,i));return s.buy};
export const perSec=s=>s.r.reduce((a,r,i)=>a+(r.l&&r.d&&!r.due?rev(s,i)/RUNS[i].t:0),0)*(s.boost>0?2:1);
export const income=s=>s.r.reduce((a,r,i)=>a+(r.l?rev(s,i)/RUNS[i].t*(r.d?1:.5):0),0);
export const earn=(s,v)=>{s.cash+=v;s.life+=v;s.all+=v};
export function tick(s,dt,cb=()=>{}){s.t+=dt;if(s.boost>0)s.boost=Math.max(0,s.boost-dt);
  s.r.forEach((r,i)=>{if(!r.l)return;if(!r.on){if(r.d&&!r.due){r.on=1;r.p=0;cb('go',i)}else return}
    r.p+=dt;if(!s.mick)r.fit-=dt;const T=RUNS[i].t;
    if(r.p>=T){const v=rev(s,i)*(s.boost>0?2:1);earn(s,v);r.p=0;r.on=0;cb('paid',i,v);if(!s.mick&&r.fit<=0){r.due=1;cb('due',i)}else if(r.d){r.on=1;cb('go',i)}}});
  s.evT-=dt}
export const send=(s,i)=>{const r=s.r[i];if(!r.l||r.on||r.due)return false;r.on=1;r.p=0;s.n.sent++;return true};
export const inspect=(s,i)=>{const r=s.r[i];if(!r.due)return false;r.due=0;r.fit=FIT;s.n.insp++;return true};
export const canOpen=(s,i)=>s.tier>=RUNS[i].tier;
export function upgrade(s,i){const r=s.r[i],n=r.l?buyN(s,i):1,c=costN(s,i,n);if(!canOpen(s,i)||s.cash<c)return 0;const a=milest(r.l),b=look(r.l);s.cash-=c;r.l+=n;return{n,step:milest(r.l)-a,look:look(r.l)-b,open:r.l===n&&i>0&&n===1&&a===0&&r.l===1}}
export const hire=(s,i)=>{if(s.r[i].d||!s.r[i].l||s.cash<DRV[i])return false;s.cash-=DRV[i];s.r[i].d=1;return true};
export const crew=(s,k)=>{if(s[k]||s.cash<CREW[k].c)return false;s.cash-=CREW[k].c;s[k]=1;if(k==='mick')s.r.forEach(r=>{r.due=0;r.fit=FIT});return true};
export const pave=s=>{const y=YARDS[s.tier+1];if(!y||s.cash<y.c)return false;s.cash-=y.c;s.tier++;return true};
export const goalOf=s=>GOALS[s.goal];
export const goalPay=s=>Math.max(10,income(s)*20);
export const goalAt=s=>{const g=goalOf(s);return g?Math.min(g.g,g.f(s)):0};
export function claim(s){const g=goalOf(s);if(!g||g.f(s)<g.g)return 0;const v=goalPay(s);s.goal++;earn(s,v);return v}
// cards: wrong ones first when they're due, then unseen, then the longest unseen
export function card(s){const o=CARDS.map((c,i)=>({i,c:s.c[i]||{n:0,at:0,w:0}}));const w=o.filter(x=>x.c.w&&s.ev-x.c.at>=3);const u=o.filter(x=>!x.c.n);
  if(w.length&&s.ev%2)return w[0].i;if(u.length){const f=s.ev===0?u.filter(x=>x.i===12):u;return(f[Math.floor(Math.random()*f.length)]||u[0]).i}return o.sort((a,b)=>b.c.w-a.c.w||a.c.at-b.c.at)[0].i}
export function answer(s,i,ok){const c=s.c[i]=s.c[i]||{n:0,at:0,w:0};s.ev++;c.n++;c.at=s.ev;c.w=ok?0:1;if(ok){s.stars++;s.n.right++;s.boost=BOOST}else s.n.wrong++}
export const QUIET=.2;                              // they get through less with nobody there
export const awayCap=s=>s.priya?36000:7200;
export function away(s,sec){const cap=awayCap(s),n=Math.min(sec,cap);let v=0,park=0;s.r.forEach((r,i)=>{if(!r.l||!r.d||r.due)return;let m=n;if(!s.mick){m=Math.min(n,r.fit*AWAYFIT);r.fit-=n/AWAYFIT;if(r.fit<=0){r.fit=0;r.due=1;r.on=0;r.p=0;park++}}v+=m/RUNS[i].t*rev(s,i)});s.boost=0;v*=QUIET;return{v,sec:n,full:sec>=cap,park}}
export const canSell=s=>s.tier===2&&s.r[5].l>0;
export const sellMult=s=>Math.max(2,Math.floor(2+Math.log10(Math.max(1,s.life/2e7))));
export function sell(s){if(!canSell(s))return false;const o=fresh(),m=sellMult(s);['all','stars','n','c','ev','snd','days','t','seen','last'].forEach(k=>o[k]=s[k]);o.site=s.site+1;o.mult=s.mult*m;o.goal=GOALS.length-1;o.cash=60*o.mult;o.r[0].d=1;Object.assign(s,o);return m}
const U=['','k','m','bn','tn','aa','bb','cc','dd','ee'];
export const price=v=>money(v<1000?Math.ceil(v-1e-6):v);
export const money=v=>{if(v<1000)return'£'+(v<10&&v%1?v.toFixed(1):Math.floor(v+1e-6));let i=0;while(v>=999.5&&i<U.length-1){v/=1000;i++}return'£'+(v>=100?Math.round(v):v>=10?v.toFixed(1).replace(/\.0$/,''):v.toFixed(2).replace(/\.?0+$/,''))+U[i]};
