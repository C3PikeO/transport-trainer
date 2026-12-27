// The money and the rules. No drawing here, so it can be tested on its own.
import {RUNS,DRV,STEPS,LOOK,YARDS,CREW,CARDS,GOALS,DR,CUST,LOADS,PLACES,KIND} from './data.js';
export const FIT=170,AWAYFIT=15,BOOST=60;            // seconds of work between inspections; inspections last 15x longer while you're away
export const fresh=()=>({v:1,cash:0,life:0,all:0,r:RUNS.map((x,i)=>({l:i?0:1,d:0,p:0,on:0,fit:FIT,due:0,w:i,T:x.t,con:0})),tier:0,mick:0,priya:0,stars:0,boost:0,goal:0,site:0,mult:1,n:{sent:0,insp:0,right:0,wrong:0,con:0,swap:0},con:null,night:null,bd:null,bdT:0,bdDay:'',tr:{},bench:[],gv:2,c:{},ev:0,evT:55,buy:1,t:0,last:0,days:[],snd:1,seen:{}});
export const milest=l=>STEPS.filter(x=>l>=x).length;
export const look=l=>LOOK.filter(x=>l>=x).length;
export const nextStep=l=>STEPS.find(x=>x>l);
export const glob=s=>s.mult*Math.pow(2,s.tier)*(1+s.stars*.03);
export const rev=(s,i)=>RUNS[i].rev*s.r[i].l*Math.pow(2,milest(s.r[i].l))*glob(s);
export const costN=(s,i,n)=>{const R=RUNS[i],l=s.r[i].l;return R.c0*Math.pow(R.cf,l)*(Math.pow(R.cf,n)-1)/(R.cf-1)};
export const maxN=(s,i)=>{const R=RUNS[i],l=s.r[i].l;return Math.max(0,Math.floor(Math.log(1+s.cash*(R.cf-1)/(R.c0*Math.pow(R.cf,l)))/Math.log(R.cf)+1e-9))};
export const buyN=(s,i)=>{if(s.buy==='next'){const n=nextStep(s.r[i].l);return n?n-s.r[i].l:1}if(s.buy==='max')return Math.max(1,maxN(s,i));return s.buy};
const SPD=[1.16,1.08,1,.93,.87],CDUR=[1.24,1.12,1,.9,.8],CARE=[.6,.8,1,1.35,1.8],ODDS=[1.25,1.1,1,.65,.3];
export const drv=(s,i)=>DR[s.r[i].w];
export const runT=(s,i)=>RUNS[i].t*(s.r[i].d?SPD[drv(s,i).sp-1]:1);
export const perSec=s=>s.r.reduce((a,r,i)=>a+(r.l&&r.d&&!r.due&&!r.con?rev(s,i)/runT(s,i):0),0)*(s.boost>0?2:1);
export const income=s=>s.r.reduce((a,r,i)=>a+(r.l?rev(s,i)/RUNS[i].t*(r.d?1:.5):0),0);
export const earn=(s,v)=>{s.cash+=v;s.life+=v;s.all+=v};
export function tick(s,dt,cb=()=>{}){s.t+=dt;if(s.boost>0)s.boost=Math.max(0,s.boost-dt);
  const c=s.con,N=s.night;
  s.r.forEach((r,i)=>{if(!r.l||r.con)return;if(!r.on){if(!r.due&&c&&c.wait&&c.i===i){c.wait=0;r.con=1;cb('cgo',i);return}if(!r.due&&N&&N.wait&&N.i===i){N.wait=0;r.con=2;N.end=Date.now()+NIGHT*1000;cb('ngo',i);return}if(r.d&&!r.due){r.on=1;r.p=0;r.T=runT(s,i);cb('go',i)}else return}
    r.p+=dt;if(!s.mick)r.fit-=dt/(r.d?CARE[drv(s,i).ca-1]:1);const T=r.T;
    if(r.p>=T){const v=rev(s,i)*(s.boost>0?2:1);earn(s,v);r.p=0;r.on=0;cb('paid',i,v);if(!s.mick&&r.fit<=0){r.due=1;cb('due',i)}else if(r.d&&!(c&&c.wait&&c.i===i)&&!(N&&N.wait&&N.i===i)){r.on=1;r.T=runT(s,i);cb('go',i)}}});
  if(c&&!c.wait)conTick(s,dt,cb);if(s.bdT>0)s.bdT-=dt;
  s.evT-=dt}
export const send=(s,i)=>{const r=s.r[i];if(!r.l||r.on||r.due||r.con)return false;r.on=1;r.p=0;r.T=runT(s,i);s.n.sent++;return true};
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
export function card(s,stop){const o=CARDS.map((c,i)=>({i,c:s.c[i]||{n:0,at:0,w:0}})).filter(x=>!stop||CARDS[x.i][0]==='officer');const w=o.filter(x=>x.c.w&&s.ev-x.c.at>=3);const u=o.filter(x=>!x.c.n);
  if(w.length&&s.ev%2)return w[0].i;if(u.length){const f=s.ev===0&&!stop?u.filter(x=>x.i===12):u;return(f[Math.floor(Math.random()*f.length)]||u[0]).i}return o.sort((a,b)=>b.c.w-a.c.w||a.c.at-b.c.at)[0].i}
export function answer(s,i,ok){const c=s.c[i]=s.c[i]||{n:0,at:0,w:0};s.ev++;c.n++;c.at=s.ev;c.w=ok?0:1;if(ok){s.stars++;s.n.right++;s.boost=BOOST}else s.n.wrong++}
export const QUIET=.2;                              // they get through less with nobody there
export const awayCap=s=>s.priya?36000:7200;
export function away(s,sec){const cap=awayCap(s),n=Math.min(sec,cap);let v=0,park=0;s.r.forEach((r,i)=>{if(!r.l||!r.d||r.due||r.con)return;let m=n;const cf=AWAYFIT*CARE[drv(s,i).ca-1];if(!s.mick){m=Math.min(n,r.fit*cf);r.fit-=n/cf;if(r.fit<=0){r.fit=0;r.due=1;r.on=0;r.p=0;park++}}v+=m/runT(s,i)*rev(s,i)});if(s.con&&!s.con.wait&&!s.con.hold)conTick(s,sec,()=>{},1);if(s.bdT>0)s.bdT-=sec;s.boost=0;v*=QUIET;return{v,sec:n,full:sec>=cap,park}}
export const canSell=s=>s.tier===2&&s.r[5].l>0;
export const sellMult=s=>Math.max(2,Math.floor(2+Math.log10(Math.max(1,s.life/2e7))));
export function sell(s){if(!canSell(s))return false;if(s.con)conEnd(s);const o=fresh(),m=sellMult(s);['all','stars','n','c','ev','snd','days','t','seen','last','tr','score','bdDay','bdT','bench'].forEach(k=>o[k]=s[k]);o.site=s.site+1;o.mult=s.mult*m;o.goal=GOALS.length-1;o.cash=60*o.mult;o.r[0].d=1;if(s.night&&!s.night.wait)o.night=Object.assign({},s.night,{i:-1,v:s.night.v*m});o.bench=s.bench.filter(d=>d>5);s.r.forEach(r=>{if(r.d&&r.w>5)o.bench.push(r.w)});Object.assign(s,o);return m}
const U=['','k','m','bn','tn','aa','bb','cc','dd','ee'];
export const price=v=>money(v<1000?Math.ceil(v-1e-6):v);
export const money=v=>{if(v<1000)return'£'+(v<10&&v%1?v.toFixed(1):Math.floor(v+1e-6));let i=0;while(v>=999.5&&i<U.length-1){v/=1000;i++}return'£'+(v>=100?Math.round(v):v>=10?v.toFixed(1).replace(/\.0$/,''):v.toFixed(2).replace(/\.?0+$/,''))+U[i]};

// ---------- drivers: who's in which lorry
export const can=(d,i)=>(i<3||DR[d].lic==='CE')&&(i<5||!!DR[d].adr);
export const bayOf=(s,d)=>s.r.findIndex(r=>r.d&&r.w===d);
export const team=s=>[...s.r.map((r,i)=>r.d?r.w:-1).filter(x=>x>=0),...s.bench];
export function swapOk(s,a,b){const i=bayOf(s,a),j=bayOf(s,b);if(a===b||(i<0&&j<0))return'';if((i>=0&&(s.r[i].con||busy(s,i)))||(j>=0&&(s.r[j].con||busy(s,j))))return'Out on a job';if(j>=0&&!can(a,j))return why(a,j);if(i>=0&&!can(b,i))return why(b,i);return'ok'}
const busy=(s,i)=>(s.con&&s.con.wait&&s.con.i===i)||(s.night&&s.night.wait&&s.night.i===i);
const why=(d,i)=>i===5&&!DR[d].adr?`${DR[d].n} has no ADR card for fuel`:`${DR[d].n} can't drive artics`;
export function swap(s,a,b){if(swapOk(s,a,b)!=='ok')return false;const i=bayOf(s,a),j=bayOf(s,b);if(i>=0&&j>=0){s.r[i].w=b;s.r[j].w=a}else if(i>=0){s.r[i].w=b;s.bench=s.bench.filter(x=>x!==b).concat(a)}else{s.r[j].w=a;s.bench=s.bench.filter(x=>x!==a).concat(b)}s.n.swap++;return true}
// ---------- contracts: one at a time, plus one overnight
export const NIGHT=6*3600,GAP=120;
export const trust=(s,c)=>{const p=s.tr[c]||0;return p>=12?3:p>=6?2:p>=2?1:0};
export const conOpen=s=>s.r.filter(r=>r.d).length>=2;
const rnd=a=>a[Math.floor(Math.random()*a.length)];
export function board(s,day){if(!conOpen(s)||s.con)return false;const nd=day!==s.bdDay;if(!nd&&(s.bd||s.bdT>0))return false;const used=[],ok=l=>l[2].some(i=>s.r[i].l&&s.r[i].d);
  const o=['safe','risky','rush'].map((k,n)=>{let L=LOADS.map((l,i)=>[l,i]).filter(([l,i])=>l[1].includes(k)&&ok(l)&&!used.includes(i));if(!L.length)L=LOADS.map((l,i)=>[l,i]).filter(([l])=>l[1].includes(k)&&ok(l));if(!L.length)return null;const[l,i]=rnd(L);used.push(i);return{k,l:i,cu:l[3],to:rnd(PLACES.filter(p=>!used.includes(p))),g:0}}).filter(Boolean);
  o.forEach(x=>used.push(x.to));if(!o.length)return false;if(nd&&o.length)rnd(o).g=1;s.bd=o;s.bdDay=day;s.bdT=0;return true}
export const conPay=(s,o,i=-1)=>Math.max(30,income(s)*KIND[o.k].secs)*(1+.25*trust(s,o.cu))*(o.g?2:1)*(i>=0&&drv(s,i).pay||1);
export const conRuns=(s,o)=>LOADS[o.l][2].filter(i=>s.r[i].l&&s.r[i].d);
export function est(s,o,i){const K=KIND[o.k],d=drv(s,i),D=K.D*CDUR[d.sp-1];return{D,v:conPay(s,o,i),stop:1-K.st.reduce((a,x)=>a*(1-Math.min(.95,x[1]*ODDS[d.ca-1])),1),late:!!K.lim&&D>K.lim&&!d.ot,spare:K.lim?K.lim-D:0,lose:rev(s,i)/runT(s,i)*D}}
export function take(s,n,i){const o=s.bd&&s.bd[n],r=s.r[i];if(!o||s.con||!r||!r.d||r.con||busy(s,i))return false;const e=est(s,o,i),K=KIND[o.k],d=drv(s,i);s.con={...o,i,dr:r.w,D:e.D,p:0,v:e.v,wait:1,hold:0,bad:0,good:0,st:K.st.filter(x=>Math.random()<Math.min(.95,x[1]*ODDS[d.ca-1])).map(x=>x[0]*e.D)};s.bd=null;return true}
function conTick(s,dt,cb,quiet){const c=s.con;if(!c||c.hold)return;c.p+=dt;if(c.st.length&&c.p>=c.st[0]){c.p=c.st.shift();c.hold=1;cb('hold',c.i);return}if(!quiet&&c.p>=c.D){const v=conEnd(s);cb('cdone',v.i,v)}}
export const conLate=c=>c.k==='rush'&&c.D>KIND.rush.lim&&!DR[c.dr].ot;
export function conAns(s,ok){const c=s.con;if(!c||!c.hold)return'';c.hold=0;if(ok){c.good++;c.v*=1.1;return'10% more for this job'}c.bad++;if(c.k==='rush'){c.D+=30;return'It lost 30 seconds'}c.v*=c.k==='risky'?.5:.75;return c.k==='risky'?'This job now pays half':'This job pays a quarter less'}
export function conEnd(s){const c=s.con,late=conLate(c),v=c.v*(late?.4:1),t0=trust(s,c.cu),clean=!late&&!c.bad;s.tr[c.cu]=(s.tr[c.cu]||0)+(clean?(DR[c.dr].tr||1)*(c.k==='safe'?2:1):0);s.r[c.i].con=0;s.con=null;s.n.con++;s.bdT=GAP;earn(s,v);const nw=DR.findIndex(d=>d.need===s.n.con);if(nw>=0&&!team(s).includes(nw))s.bench.push(nw);return{v,late,clean,cu:c.cu,up:trust(s,c.cu)>t0,i:c.i,dr:c.dr,nw}}
export const nightOpen=s=>s.r.filter(r=>r.d).length>=3;
export const nightPay=(s,i)=>Math.max(500,income(s)*1200)*[.55,.7,.8,1,1.1,1.2][i]*(drv(s,i).nt||1);
export function nightGo(s,i){const r=s.r[i];if(s.night||!r.d||r.con||busy(s,i)||s.r.filter(x=>x.d&&!x.con).length<2)return false;s.night={i,dr:r.w,v:nightPay(s,i),to:rnd(PLACES.slice(0,8)),wait:1,end:0};return true}
export const nightDone=s=>!!s.night&&!s.night.wait&&Date.now()>=s.night.end;
export function nightGet(s){if(!nightDone(s))return 0;const v=s.night.v;if(s.night.i>=0)s.r[s.night.i].con=0;s.night=null;earn(s,v);return v}
// saves from before contracts
export function mend(s,gv){s.r.forEach((r,i)=>{if(r.w===undefined)r.w=i;if(!r.T)r.T=RUNS[i].t;r.con=r.con||0});['con','swap'].forEach(k=>s.n[k]=s.n[k]||0);if(gv!==2){const g=s.goal;s.goal=g+(g>6?1:0)+(g>16?1:0)+(g>18?1:0);s.gv=2}return s}
