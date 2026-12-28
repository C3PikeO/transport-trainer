# how long each stage takes: a simulated player plays the real game with a pretend clock. pace.py skill(0-1) [seed] [log]
import sys,json
from playwright.sync_api import sync_playwright
JS="""([sk,log])=>{const G=__tj,FD=G.FD,fm=G.fm;let clk=Date.now(),act=0;Date.now=()=>clk;const go=a=>G.fmClick(a.split(':')[0],a.includes(':')?a.slice(a.indexOf(':')+1):'',document.body),R=()=>Math.random();
const rows=[],out=[],kd={},know={};let idle=0;const adv=(s,on=1)=>{for(let i=0;i<s;i+=5){clk+=5000;FD.b+=fm.fmRate()*5;fm.fmIdle(clk,5)}if(on)act+=s};
const say=t=>out.push([Math.round(act/60),FD.stg,t]);let st=FD.stg,t0=0,sh0=0,jb0=0;FD.nm='Test';delete FD.was;G.TJ.ui.over='';
const one=()=>{/* answers any single question that came up */if(G.TJ.ui.over==='fone'){const q=G.FX.q,i=q.o.findIndex(o=>o[1]),w=q.o.findIndex(o=>!o[1]);go('foa:'+(R()<sk?i:w));go('fod');adv(12)}};
const test=()=>{for(let k=0;k<6;k++){go('ftest');const t=G.FX.ts;while(!t.done){const x=t.L[t.i];go('fta:'+(R()<sk?0:1));go('ftn');adv(11)}go('fover');if(FD.ts[FD.stg])return 1}return 0};
const buy=()=>{let any=0;for(let g=0;g<60;g++){const s=G.fmStep(),L=[];const want=s.k==='up'?1:0;if(want&&s.ok){go('fup2');G.TJ.ui.over='';return 2}if(want&&fm.fmRate()*900>s.of)return any;
 for(const v of FD.own)if(fm.fmLv(v)<G.GST[FD.stg].lv)L.push([fm.fmCost(v),'fup:'+v]);const nv=fm.fmNextV();if(nv&&FD.dr.length>=Math.min(8,FD.own.length))L.push([G.FBC[nv]*.8,'fbuy:'+nv,G.FBC[nv]]);const Y=fm.FMY[FD.tier+1];if(Y&&Y[3]<=FD.stg)L.push([Y[1]*.7,'ftier',Y[1]]);for(const k in fm.FMT)if(!FD.kit[k]&&fm.FMT[k][3]<=FD.stg)L.push([fm.FMT[k][2]*(k==='light'?1:2.2),'fkit:'+k,fm.FMT[k][2]]);for(const d of G.GDP)if(d.s<=FD.stg&&!FD.dep.includes(d.k))L.push([d.c*.8,'fdep:'+d.k,d.c]);const r=G.GRV[FD.stg];if(r&&!FD.rv.includes(FD.stg)&&fm.fmRate()*60>=r.r)L.push([r.c*.8,'friv',r.c]);
 L.sort((a,b)=>a[0]-b[0]);const c=L[0];if(!c||(c[2]||c[0])>FD.b)return any;const b=FD.b;go(c[1]);one();if(FD.b===b)return any;any=1}return any};
let playS;const SEC0={plan:42,stop:14,night:14,call2:12,dover:18,ask:11};playS=()=>{while(G.TJ.ui.q&&G.TJ.ui.q.st!=='end'){const u=G.TJ.ui.q,c=u.L[u.i];if(u.st!=='go'){G.qk.next();continue}G.fmClick('fkt',''+(R()<sk?0:1),document.body);u.tok++;G.qk.next();adv(SEC0[c.ty])}};const playK=playS;for(let n=0;n<900&&act<3600*40;n++){let s=G.fmStep(),k=0;while(s.k==='goal'&&s.ok&&k++<12){go('fgoal');s=G.fmStep()}if(s.k==='end'){say('FINISHED');break}if(s.k==='know'){know[FD.stg]=(know[FD.stg]||0)+1;go('fround');playK();go('fkquit');adv(6);s=G.fmStep();if(s.k==='know')continue}if(s.k==='test')if(!test()){}
 const b=buy();if(FD.stg!==st){rows.push({stage:st,min:Math.round((act-t0)/60),shifts:FD.n.sh-sh0,jobs:FD.n.jb-jb0,rate:Math.round(fm.fmRate()*60)});st=FD.stg;t0=act;sh0=FD.n.sh;jb0=FD.n.jb;say('stage '+st)}
 for(const v of fm.fmHome())if(fm.fmDue(v)<=0)go('fws:'+v);G.GLR.forEach((g,i)=>{if(g[4]<=FD.stg&&fm.fmHome().length>1){go('frun:'+i);one()}});for(const r of FD.run.slice())if(r.end<=clk&&(r.k==='run'||r.k==='crs')){go('fcol:'+r.id);one()}for(const d of FD.dr)if((FD.crs[d]||0)<3&&!FD.run.some(r=>r.k==='crs'&&r.d===d)&&R()<.4)go('fcrs:'+d);if(FD.stg>=3)go('fstf:clerk');if(FD.stg>=4){go('fstf:plan');go('fstf:comp')}if(FD.stg>=5)go('fstf:euro');G.TJ.ui.over='';
 let j=0;while(FD.jb.length&&j++<3){go('fjob:0');const J=G.fmJob();if(J.fm==='sort'){const y=R()<sk;J.S.forEach((x,i)=>go('fjs:'+i+'.'+(y||i?x[1]:(x[1]+1)%J.B.length)));go('fjt:go');adv(22)}else{const right=J.fm==='rows'?(J.bad<0?'ok':J.bad):J.O.findIndex(o=>o[2]),wrong=J.fm==='rows'?(J.bad<0?0:'ok'):J.O.findIndex(o=>!o[2]);go('fjt:'+(R()<sk?right:wrong));adv(15)};G.TJ.ui.over=''}
 if(s.k==='goal'&&/case file/.test(s.t)){FD.n.cf++;FD.b+=fm.fmRate()*170;adv(420)}
 if(R()<.8){const q=fm.fmPickQ(G.GST[FD.stg].tk);if(q){FD.n.q++;if(R()<sk){FD.stars++;FD.n.ok++;FD.b+=fm.fmRate()*60}adv(14)}}
 const SEC={plan:42,stop:14,night:14,call2:12,dover:18,ask:11};playS=()=>{while(G.TJ.ui.q&&G.TJ.ui.q.st!=='end'){const u=G.TJ.ui.q;if(u.st==='new'){G.qk.next();adv(3);continue}if(u.st==='call'){const i=u.call.O.findIndex(o=>o[1]===2);go('fkcall:'+(R()<sk?i:(i+1)%3));G.qk.next();adv(12);continue}const c=u.L[u.i],y=R()<sk;if(c.ty){if(c.ty==='plan'){c.sol.forEach((d,i)=>c.m0[i]=d);c.bad=c.J.map(()=>y?null:['wt','x'])}G.qk.mark(c,0,y,{share:.3,ms:0});if(c.ty==='ask'){FD.n.q++;if(y)FD.stars++}}else if(y)c.b<0?G.qk.go():G.qk.bad(c.b);else c.b<0?G.qk.bad(0):G.qk.go();u.tok++;G.qk.next();adv(c.ty?SEC[c.ty]:9)}};
 for(const k of FD.dep){const L=FD.dl[k]||{s:0,n:0};if(L.s<3&&L.n<=FD.qn&&R()<.5){go('fvis:'+k);go('fvgo');playS();go('fkquit');go('fvok')}}
 G.qk.start();kd[G.TJ.ui.q.kind]=(kd[G.TJ.ui.q.kind]||0)+1;playS();go('fkquit');G.TJ.ui.over='';adv(20);
 if(log&&n%8===0)say(JSON.stringify([Math.round(FD.b),Math.round(fm.fmRate()*60),G.fmStep().t,FD.own.length,FD.dep.length,FD.oc]))}
return{rows,out,end:[FD.stg,Math.round(act/60),G.fmStep().t,Math.round(FD.b),Math.round(fm.fmRate()*60)],tp:Object.keys(FD.tp).length,best:FD.jok,kd,know,met:G.know.fmMet(),all:G.know.fmQs().length,todo:G.know.fmToDo()}}"""
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':393,'height':852});er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1')")
    g.goto('http://localhost:8811/index.html#job');g.wait_for_timeout(1200);g.set_default_timeout(600000)
    r=g.evaluate(JS,[float(sys.argv[1]),len(sys.argv)>3])
    for x in r['rows']:print(x)
    for x in r['out']:print(*x)
    print('question rounds by stage',r['know'],'questions met',r['met'],'of',r['all'],'topics not known',r['todo']);print(r['end'],'topics met',r['tp'],r['best'],r['kd'],'errors',er[:3]);b.close()
