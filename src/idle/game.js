// The money and the rules. No drawing here, so it can be tested on its own.
import {RUNS,DRV,STEPS,LOOK,YARDS,CREW,CARDS,GOALS,DR,CUST,LOADS,PLACES,KIND} from './data.js';
import {TRB,KIT} from './trouble.js';
export const FIT=170,AWAYFIT=15,BOOST=60;            // seconds of work between inspections; inspections last 15x longer while you're away
export const fresh=()=>({v:1,cash:0,life:0,all:0,r:RUNS.map((x,i)=>({l:i?0:1,d:0,p:0,on:0,fit:FIT,due:0,w:i,T:x.t,con:0,h:0,bk:0,off:0})),tier:0,mick:0,priya:0,stars:0,boost:0,goal:0,site:0,mult:1,n:{sent:0,insp:0,right:0,wrong:0,con:0,swap:0,tb:0},con:null,night:null,bd:null,bdT:0,bdDay:'',tr:{},bench:[],gv:3,oc:0,ol:[],kit:{},tb:null,trT:150,tbc:{},slow:null,vis:0,pi:0,c:{},ev:0,evT:55,buy:1,t:0,last:0,days:[],snd:1,seen:{}});
export const milest=l=>STEPS.filter(x=>l>=x).length;
export const look=l=>LOOK.filter(x=>l>=x).length;
export const nextStep=l=>STEPS.find(x=>x>l);
export const glob=s=>1.16*s.mult*Math.pow(2,s.tier)*(1+s.stars*.03);
export const rev=(s,i)=>RUNS[i].rev*s.r[i].l*Math.pow(2,milest(s.r[i].l))*glob(s);
export const costN=(s,i,n)=>{const R=RUNS[i],l=s.r[i].l;return R.c0*Math.pow(R.cf,l)*(Math.pow(R.cf,n)-1)/(R.cf-1)};
export const maxN=(s,i)=>{const R=RUNS[i],l=s.r[i].l;return Math.max(0,Math.floor(Math.log(1+s.cash*(R.cf-1)/(R.c0*Math.pow(R.cf,l)))/Math.log(R.cf)+1e-9))};
export const buyN=(s,i)=>{if(s.buy==='next'){const n=nextStep(s.r[i].l);return n?n-s.r[i].l:1}if(s.buy==='max')return Math.max(1,maxN(s,i));return s.buy};
const SPD=[1.16,1.08,1,.93,.87],CDUR=[1.24,1.12,1,.9,.8],CARE=[.6,.8,1,1.35,1.8],ODDS=[1.25,1.1,1,.65,.3];
export const drv=(s,i)=>DR[s.r[i].w];
export const runT=(s,i)=>RUNS[i].t*(s.r[i].d?SPD[drv(s,i).sp-1]:1);
// drivers' hours, squeezed: 100 seconds of driving stands for 4 h 30, and the 45-minute break is the same share of that as in real life
export const DRIVE=100,BREAK=100*45/270;
export const slowM=s=>s.slow?s.slow.m:1;
// what lorry i really makes a second, breaks included
export const rate=(s,i)=>{const T=runT(s,i),n=Math.max(1,Math.floor(DRIVE/T));return n*rev(s,i)/(n*T+BREAK)};
export const perSec=s=>s.r.reduce((a,r,i)=>a+(r.l&&r.d&&!r.due&&!r.con&&!r.off?rate(s,i)/slowM(s):0),0)*(s.boost>0?2:1);
export const income=s=>s.r.reduce((a,r,i)=>a+(r.l?rev(s,i)/RUNS[i].t*(r.d?1:.5):0),0);
export const earn=(s,v)=>{s.cash+=v;s.life+=v;s.all+=v};
export function tick(s,dt,cb=()=>{}){s.t+=dt;if(s.boost>0)s.boost=Math.max(0,s.boost-dt);
  const c=s.con,N=s.night;
  if(s.oc>0)s.oc=Math.max(0,s.oc*Math.pow(.5,dt/OCHALF)-dt*.004);
  if(s.slow){s.slow.t-=dt;if(s.slow.t<=0){const k=s.slow.k;s.slow=null;cb('clear',-1,k)}}
  if(!s.tb&&s.trT>0)s.trT-=dt;
  s.r.forEach((r,i)=>{if(!r.l||r.con)return;if(!r.on){if(r.bk>0){r.bk=Math.max(0,r.bk-dt);if(!r.bk)cb('bkend',i)}if(r.off){if(r.off>0){r.off=Math.max(0,r.off-dt);if(!r.off)cb('fixed',i)}return}if(r.bk>0)return;if(!r.due&&c&&c.wait&&c.i===i){c.wait=0;r.con=1;cb('cgo',i);return}if(!r.due&&N&&N.wait&&N.i===i){N.wait=0;r.con=2;N.end=Date.now()+NIGHT*1000;cb('ngo',i);return}if(r.d&&!r.due){r.on=1;r.p=0;r.T=runT(s,i)*slowM(s);cb('go',i)}else return}
    r.p+=dt;if(!s.mick)r.fit-=dt/(r.d?CARE[drv(s,i).ca-1]:1);const T=r.T;
    if(r.p>=T){const v=rev(s,i)*(s.boost>0?2:1);earn(s,v);r.p=0;r.on=0;cb('paid',i,v);if(r.d){r.h=(r.h||0)+runT(s,i);if(r.h+runT(s,i)>DRIVE){r.h=0;r.bk=BREAK;cb('break',i)}}if(!s.mick&&r.fit<=0){r.due=1;cb('due',i)}else if(!r.bk&&!r.off&&r.d&&!(c&&c.wait&&c.i===i)&&!(N&&N.wait&&N.i===i)){r.on=1;r.T=runT(s,i)*slowM(s);cb('go',i)}}});
  if(c&&!c.wait)conTick(s,dt,cb);if(s.bdT>0)s.bdT-=dt;
  s.evT-=dt}
export const send=(s,i)=>{const r=s.r[i];if(!r.l||r.on||r.due||r.con||r.off||r.bk>0)return false;r.on=1;r.p=0;r.T=runT(s,i)*slowM(s);s.n.sent++;return true};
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
export const stage=s=>s.r[5].l?3:s.tier>=1?2:s.n.right+s.n.wrong>=5||s.tier?1:0;
export function card(s,stop,not=[]){const sg=stage(s),o=CARDS.map((c,i)=>({i,c:s.c[i]||{n:0,at:0,w:0}})).filter(x=>(CARDS[x.i][6]||0)<=sg&&!not.includes(x.i)&&(!stop||CARDS[x.i][0]===(stop==='tc'?'tc':'officer')));const w=o.filter(x=>x.c.w&&s.ev-x.c.at>=3);const u=o.filter(x=>!x.c.n);
  if(w.length&&s.ev%2)return w[0].i;if(u.length){const f=s.ev===0&&!stop?u.filter(x=>x.i===12):u;return(f[Math.floor(Math.random()*f.length)]||u[0]).i}return o.sort((a,b)=>b.c.w-a.c.w||a.c.at-b.c.at)[0].i}
export function answer(s,i,ok){const c=s.c[i]=s.c[i]||{n:0,at:0,w:0};s.ev++;c.n++;c.at=s.ev;c.w=ok?0:1;if(ok){s.stars++;s.n.right++;s.boost=BOOST}else s.n.wrong++}
export const QUIET=.2;                              // they get through less with nobody there
export const awayCap=s=>s.priya?36000:7200;
export function away(s,sec){const cap=awayCap(s),n=Math.min(sec,cap);let v=0,park=0;s.r.forEach((r,i)=>{if(!r.l||!r.d||r.due||r.con)return;let m=n;const cf=AWAYFIT*CARE[drv(s,i).ca-1];if(r.off<0)m=0;else if(r.off>0){m=Math.max(0,n-r.off);r.off=Math.max(0,r.off-n)}r.bk=0;if(!s.mick){m=Math.min(m,r.fit*cf);r.fit-=n/cf;if(r.fit<=0){r.fit=0;r.due=1;r.on=0;r.p=0;park++}}v+=m*rate(s,i)});if(s.slow){s.slow.t-=sec;if(s.slow.t<=0)s.slow=null}s.oc=Math.max(0,s.oc*Math.pow(.5,sec/OCHALF/4));if(s.con&&!s.con.wait&&!s.con.hold)conTick(s,sec,()=>{},1);if(s.bdT>0)s.bdT-=sec;s.boost=0;v*=QUIET;return{v,sec:n,full:sec>=cap,park}}
export const canSell=s=>s.tier===2&&s.r[5].l>0;
export const sellMult=s=>Math.max(2,Math.floor(2+Math.log10(Math.max(1,s.life/2e7))));
export function sell(s){if(!canSell(s))return false;if(s.con)conEnd(s);const o=fresh(),m=sellMult(s);['all','stars','n','c','ev','snd','days','t','seen','last','tr','score','bdDay','bdT','bench','oc','ol','tbc'].forEach(k=>o[k]=s[k]);o.site=s.site+1;o.mult=s.mult*m;o.goal=GOALS.length-1;o.cash=60*o.mult;o.r[0].d=1;if(s.night&&!s.night.wait)o.night=Object.assign({},s.night,{i:-1,v:s.night.v*m});o.bench=s.bench.filter(d=>d>5);s.r.forEach(r=>{if(r.d&&r.w>5)o.bench.push(r.w)});Object.assign(s,o);return m}
const U=['','k','m','bn','tn','aa','bb','cc','dd','ee'];
export const price=v=>money(v<1000?Math.ceil(v-1e-6):v);
export const money=v=>{if(v<1000)return'£'+(v<10&&v%1>.04&&v%1<.96?v.toFixed(1):Math.floor(v+.04));let i=0;while(v>=999.5&&i<U.length-1){v/=1000;i++}return'£'+(v>=100?Math.round(v):v>=10?v.toFixed(1).replace(/\.0$/,''):v.toFixed(2).replace(/\.?0+$/,''))+U[i]};

// ---------- drivers: who's in which lorry
export const can=(d,i)=>(i<3||DR[d].lic==='CE')&&(i<5||!!DR[d].adr);
export const bayOf=(s,d)=>s.r.findIndex(r=>r.d&&r.w===d);
export const team=s=>[...s.r.map((r,i)=>r.d?r.w:-1).filter(x=>x>=0),...s.bench];
export function swapOk(s,a,b){const i=bayOf(s,a),j=bayOf(s,b);if(a===b||(i<0&&j<0))return'';if((i>=0&&(s.r[i].con||busy(s,i)))||(j>=0&&(s.r[j].con||busy(s,j))))return'Out on a job';if(j>=0&&!can(a,j))return why(a,j);if(i>=0&&!can(b,i))return why(b,i);return'ok'}
const busy=(s,i)=>(s.con&&s.con.wait&&s.con.i===i)||(s.night&&s.night.wait&&s.night.i===i);
const why=(d,i)=>i===5&&!DR[d].adr?`${DR[d].n} has no ADR card for fuel`:`${DR[d].n} can't drive artics`;
export function swap(s,a,b){if(swapOk(s,a,b)!=='ok')return false;const i=bayOf(s,a),j=bayOf(s,b);if(i>=0&&j>=0){s.r[i].w=b;s.r[j].w=a}else if(i>=0){s.r[i].w=b;s.bench=s.bench.filter(x=>x!==b).concat(a)}else{s.r[j].w=a;s.bench=s.bench.filter(x=>x!==a).concat(b)}s.n.swap++;return true}
// ---------- contracts: one at a time, plus one overnight
export const NIGHT=6*3600;
export const trust=(s,c)=>{const p=s.tr[c]||0;return p>=12?3:p>=6?2:p>=2?1:0};
export const conOpen=s=>s.r.filter(r=>r.d).length>=2;
const rnd=a=>a[Math.floor(Math.random()*a.length)];
export function board(s,day){if(!conOpen(s)||s.con)return false;const nd=day!==s.bdDay;if(!nd&&(s.bd||s.bdT>0))return false;const used=[],ok=l=>l[2].some(i=>s.r[i].l&&s.r[i].d);
  const o=['safe','risky','rush'].map((k,n)=>{let L=LOADS.map((l,i)=>[l,i]).filter(([l,i])=>l[1].includes(k)&&ok(l)&&!used.includes(i));if(!L.length)L=LOADS.map((l,i)=>[l,i]).filter(([l])=>l[1].includes(k)&&ok(l));if(!L.length)return null;const[l,i]=rnd(L);used.push(i);return{k,l:i,cu:l[3],to:rnd(PLACES.filter(p=>!used.includes(p))),g:0}}).filter(Boolean);
  o.forEach(x=>used.push(x.to));if(!o.length)return false;if(nd&&o.length)rnd(o).g=1;s.bd=o;s.bdDay=day;s.bdT=0;return true}
export const conPay=(s,o,i=-1)=>Math.max(30,income(s)*KIND[o.k].secs)*(1+.25*trust(s,o.cu))*(o.g?2:1)*(i>=0&&drv(s,i).pay||1);
export const conRuns=(s,o)=>LOADS[o.l][2].filter(i=>s.r[i].l&&s.r[i].d);
export function est(s,o,i){const K=KIND[o.k],d=drv(s,i),D=K.D*CDUR[d.sp-1];return{D,v:conPay(s,o,i),stop:1-K.st.reduce((a,x)=>a*(1-Math.min(.95,x[1]*ODDS[d.ca-1]*OCO[band(s)])),1),late:!!K.lim&&D>K.lim&&!d.ot,spare:K.lim?K.lim-D:0,lose:rate(s,i)*D}}
export function take(s,n,i){const o=s.bd&&s.bd[n],r=s.r[i];if(!o||s.con||!r||!r.d||r.con||r.off||busy(s,i))return false;const e=est(s,o,i),K=KIND[o.k],d=drv(s,i);s.con={...o,i,dr:r.w,D:e.D,p:0,v:e.v,wait:1,hold:0,bad:0,good:0,st:K.st.filter(x=>Math.random()<Math.min(.95,x[1]*ODDS[d.ca-1]*OCO[band(s)])).map(x=>x[0]*e.D)};s.bd=null;return true}
function conTick(s,dt,cb,quiet){const c=s.con;if(!c||c.hold)return;c.p+=dt;if(c.st.length&&c.p>=c.st[0]){c.p=c.st.shift();c.hold=1;cb('hold',c.i);return}if(!quiet&&c.p>=c.D){const v=conEnd(s);cb('cdone',v.i,v)}}
export const conLate=c=>c.k==='rush'&&c.D>KIND.rush.lim&&!DR[c.dr].ot;
export function conAns(s,ok){const c=s.con;if(!c||!c.hold)return'';c.hold=0;if(ok){c.good++;c.v*=1.1;score(s,-5,'Clear stop at the roadside');return'10% more for this job'}c.bad++;score(s,c.k==='risky'?14:10,'Failed a roadside check');if(c.k==='rush'){c.D+=30;return'It lost 30 seconds'}c.v*=c.k==='risky'?.5:.75;return c.k==='risky'?'This job now pays half':'This job pays a quarter less'}
export function conEnd(s){const c=s.con,late=conLate(c),v=c.v*(late?.4:1),t0=trust(s,c.cu),clean=!late&&!c.bad;s.tr[c.cu]=(s.tr[c.cu]||0)+(clean?(DR[c.dr].tr||1)*(c.k==='safe'?2:1):0);s.r[c.i].con=0;s.r[c.i].h=0;s.con=null;s.n.con++;s.bdT=KIND[c.k].gap;earn(s,v);const nw=DR.findIndex(d=>d.need===s.n.con);if(nw>=0&&!team(s).includes(nw))s.bench.push(nw);return{v,late,clean,cu:c.cu,up:trust(s,c.cu)>t0,i:c.i,dr:c.dr,nw}}
export const nightOpen=s=>s.r.filter(r=>r.d).length>=3;
export const nightPay=(s,i)=>Math.max(500,income(s)*1200)*[.55,.7,.8,1,1.1,1.2][i]*(drv(s,i).nt||1);
export function nightGo(s,i){const r=s.r[i];if(s.night||!r.d||r.con||r.off||busy(s,i)||s.r.filter(x=>x.d&&!x.con).length<2)return false;s.night={i,dr:r.w,v:nightPay(s,i),to:rnd(PLACES.slice(0,8)),wait:1,end:0};return true}
export const nightDone=s=>!!s.night&&!s.night.wait&&Date.now()>=s.night.end;
export function nightGet(s){if(!nightDone(s))return 0;const v=s.night.v;if(s.night.i>=0)s.r[s.night.i].con=0;s.night=null;earn(s,v);return v}
// ---------- the DVSA score (OCRS): points out of nowhere good. 10 or under is green, over 25 is red, the same as the real bands
export const OCHALF=480,OCO=[.75,1,1.35];
export const band=s=>s.oc>25?2:s.oc>10?1:0;
export function score(s,p,why){const a=band(s);s.oc=Math.max(0,s.oc+p);s.ol=[[p,why],...(s.ol||[])].slice(0,6);if(band(s)===2&&a<2&&!s.pi)s.vis=1;return band(s)-a}
// ---------- trouble in the yard: one thing at a time, and nothing starts while you're away
const free=(s,i)=>{const r=s.r[i];return r.l&&r.d&&!r.con&&!r.due&&!r.off&&!busy(s,i)};
export const trReady=s=>!s.tb&&s.trT<=0&&s.r.filter(r=>r.d).length>=2&&!(s.con&&s.con.hold)&&!(s.night&&nightDone(s));
export function trPick(s){if(s.vis||s.pi)return s.pi?'inq':'visit';const o=Object.keys(TRB).filter(k=>{const t=TRB[k];if(t.need&&!t.need(s))return false;return!t.bays||t.bays.some(i=>free(s,i))});if(!s.n.tb&&!s.tbc.boxes&&o.includes('boxes'))return'boxes';o.sort((a,b)=>(s.tbc[a]||0)-(s.tbc[b]||0)||Math.random()-.5);const m=s.tbc[o[0]]||0,L=o.filter(k=>(s.tbc[k]||0)<=m+1&&k!==s.tbl);return(L.length?rnd(L):o[0])}
export function trStart(s,k=trPick(s)){if(!k)return null;if(k==='visit'||k==='inq'){s.tb={k,v:0,i:-1};s.vis=0;s.pi=0;return s.tb}const t=TRB[k],n=s.tbc[k]||0;s.tbc[k]=n+1;s.tbl=k;const ix=t.bays||[0,1,2,3,4,5],c=ix.filter(i=>free(s,i)),i=c.length?rnd(c):-1;
  if(t.kit&&s.kit[t.kit]&&k!=='brk'){s.trT=gapT();return{k,saved:t.kit}}
  const v=n%t.v.length,held=i>=0&&(t.bays||t.v[v].w==='d');s.tb={k,v,i:held?i:-1};if(held){s.r[i].off=-1;s.r[i].ow=k}return s.tb}
const gapT=()=>120+Math.random()*70;
export const trScene=s=>s.tb&&TRB[s.tb.k]?TRB[s.tb.k].v[s.tb.v]:null;
export const trWho=s=>{const t=s.tb,v=trScene(s);return v&&v.w!=='d'?v.w:t&&t.i>=0?DR[s.r[t.i].w].k:'priya'};
export const trName=s=>s.tb&&s.tb.i>=0?DR[s.r[s.tb.i].w].n:'Your driver';
export const cost=(s,o)=>{const c=o[2].c||0,k=s.tb&&TRB[s.tb.k]&&TRB[s.tb.k].kit;return k==='cover'&&s.kit.cover?0:income(s)*c};
export const offT=(s,o)=>(o[2].off||0)*(s.tb&&s.tb.k==='brk'&&s.kit.cover?.5:1);
export function trDo(s,n){const t=s.tb,v=trScene(s);if(!v||!v.o)return null;const o=v.o[n],e=o[2],g=o[1],lucky=g==='b'&&e.luck&&Math.random()<e.luck,r=t.i>=0?s.r[t.i]:null,c=lucky?0:Math.min(s.cash,cost(s,o));s.cash-=c;let j=t.i;const off=lucky?0:offT(s,o);
  const put=(x,v)=>{x.off=v;x.ow=t.k};if(r)put(r,off||0);else if(off){const L=s.r.map((x,i)=>i).filter(i=>free(s,i)&&(t.k!=='wind'||(i>1&&i<5)));if(L.length)put(s.r[j=rnd(L)],off)}
  if(!lucky){if(e.sl)s.slow={k:t.k,m:e.sl[0],t:e.sl[1],T:e.sl[1]};if(e.hi)[2,3,4].forEach(i=>{const x=s.r[i];if(x.l&&!x.con)put(x,Math.max(x.off||0,e.hi))})}
  if(g==='g'){s.stars++;s.boost=BOOST/2;score(s,-3,TRB[t.k].n+', dealt with properly')}else if(e.oc&&!lucky)score(s,e.oc,TRB[t.k].n+', dealt with badly');
  s.n.tb=(s.n.tb||0)+1;s.tb=null;s.trT=gapT();return{g,lucky,c,off,text:lucky?'You got away with it. This time.':o[3],why:v.why,k:t.k,i:j}}
export function boxPay(s,n,of){const t=s.tb;if(!t||t.k!=='boxes')return 0;if(t.i>=0&&s.r[t.i].off<0)s.r[t.i].off=0;s.tb=null;s.trT=gapT();s.n.tb=(s.n.tb||0)+1;const v=Math.max(20,income(s)*25)*n/of;earn(s,v);return v}
// three questions: a DVSA visit, or a public inquiry
export function quizEnd(s,right){const k=s.tb&&s.tb.k;s.tb=null;s.trT=gapT();s.n.tb=(s.n.tb||0)+1;if(k==='visit'){if(right>=2){s.oc*=.3;s.ol=[[0,'DVSA visit: satisfied'],...s.ol].slice(0,6);return{k,ok:1}}s.pi=1;s.trT=40;return{k,ok:0}}
  const cut=right>=3?0:right===2?1:2,L=s.r.map((r,i)=>i).filter(i=>free(s,i)).reverse().slice(0,cut);L.forEach(i=>{s.r[i].off=cut===1?90:180;s.r[i].ow='inq'});s.oc=Math.min(s.oc,right>=2?8:14);s.ol=[[0,'Public inquiry'],...s.ol].slice(0,6);return{k,ok:right>=3?1:0,cut:L.length,secs:cut===1?90:180}}
export const kitCost=(s,k)=>KIT[k].c*s.mult;
export function buyKit(s,k){const c=kitCost(s,k);if(s.kit[k]||s.cash<c)return false;s.cash-=c;s.kit[k]=1;return true}
// saves from earlier versions
export function mend(s,gv){s.r.forEach((r,i)=>{if(r.w===undefined)r.w=i;if(!r.T)r.T=RUNS[i].t;['con','h','bk','off'].forEach(k=>r[k]=r[k]||0);if(r.off<0&&!s.tb)r.off=0});['con','swap','tb'].forEach(k=>s.n[k]=s.n[k]||0);
  if(gv===undefined||gv<2){const g=s.goal;s.goal=g+(g>6?1:0)+(g>16?1:0)+(g>18?1:0)}if(gv!==3){const g=s.goal;s.goal=g+(g>12?1:0)+(g>21?1:0);s.gv=3}return s}
