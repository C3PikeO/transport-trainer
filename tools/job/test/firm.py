# your own firm: every sheet at every stage, buying, hiring, tests, runs, courses, rivals, moving up, the old save, closing the app. firm.py W H tag [shots]
import sys,json,time
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];pics=len(sys.argv)>4;bad=[]
def ok(n,c,x=''):
    if not c:bad.append(n);print('FAIL',n,str(x)[:300])
FIT="""()=>{document.getAnimations().forEach(a=>{try{if(a.effect.getTiming().iterations!==Infinity)a.finish()}catch(e){}});const r=[];document.querySelectorAll('#tjover *,#tjpan *,#tjhud *').forEach(e=>{if(e.closest('svg'))return;const b=e.getBoundingClientRect();if(!b.width||e.closest('.yhand')||e.matches('.yhand'))return;const wj=e.closest('.ywjl');if(wj&&e!==wj&&b.left>=wj.getBoundingClientRect().right-2)return;/* a job that didn't fit wraps out of sight on purpose */if(b.left<-1||b.right>innerWidth+1)r.push('off '+(e.className||e.tagName)+' '+e.textContent.slice(0,30));const c=getComputedStyle(e);if(!e.children.length&&e.scrollWidth>e.clientWidth+2&&c.display!=='inline')r.push('clip '+e.textContent.slice(0,40));if(!e.children.length&&e.textContent.trim()&&parseFloat(c.fontSize)<11)r.push('tiny '+e.textContent.slice(0,20))});const t=document.querySelector('#tj').innerText;if(/undefined|NaN|\\bnull\\b(?! and void)|\\[object/.test(t))r.push('bad text '+t.match(/.{20}(undefined|NaN|null|\\[object).{10}/)?.[0]);const d=document.querySelector('#tjpan .ydock'),dk=document.querySelector('#tj.dk');if(d&&dk&&d.scrollHeight>d.clientHeight+3)r.push('panel scrolls '+(d.scrollHeight-d.clientHeight));if(d&&!dk&&!document.querySelector('#tjover').textContent&&d.getBoundingClientRect().top<(innerHeight<500?50:innerHeight*.36))r.push('dock too tall '+Math.round(d.getBoundingClientRect().top));return [...new Set(r)].slice(0,4)}"""
OWN=['03','09','02','04','07','05','12','08','11'];DRV=['ron','imran','kyle','shaz','bev','dean','gary','marek'];CAP=[0,1,4,9,9,9,9]
with sync_playwright() as p:
    b=p.chromium.launch();er=[]
    def page(save=None):
        c=b.new_context(viewport={'width':W,'height':H});g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)[:300]));g.on('dialog',lambda d:d.dismiss())
        g.add_init_script("if(!localStorage.getItem('tt_job_no3d')){localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1');localStorage.setItem('tt_job_sep','1');%s}"%(f"localStorage.setItem('tt_job_firm',{json.dumps(json.dumps(save))})" if save else ''))
        g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(900);return g
    go=lambda g,a:g.evaluate("a=>{const i=a.indexOf(':');return __tj.fmClick(i<0?a:a.slice(0,i),i<0?'':a.slice(i+1),document.body)}",a)
    fit=lambda g,n:(lambda f:ok('fit '+n,not f,f))(g.evaluate(FIT))
    shot=lambda g,n:pics and (g.wait_for_timeout(120),g.screenshot(path=f'/tmp/rv/s/{tag}_{n}.png'))
    # the old firm: keep the stars and the checks, start with one lorry
    g=page({"v":1,"b":40847,"tot":90000,"l":{"02":10,"03":6},"tier":2,"kit":{"light":1},"mul":1.8,"stars":11,"t":0,"fin":{},"seen":{"3":1},"tbc":{},"g":6,"qn":8,"n":{"up":30,"q":12,"ok":20,"tb":3,"sh":8,"ld":0}});J=g.evaluate
    ok('old save',J("[__tj.FD.stars,__tj.FD.qn,__tj.FD.own.join(),__tj.FD.b,__tj.FD.stg,__tj.TJ.ui.over]")==[11,8,'03',0,1,'fname'],J("[__tj.FD.stars,__tj.FD.qn,__tj.FD.own.join(),__tj.FD.b,__tj.FD.stg,__tj.TJ.ui.over]"));fit(g,'name');shot(g,'was')
    J("()=>{const e=document.querySelector('#fmnm');e.value='<b>Zo\"e & Co</b>x'}");go(g,'fnmC:4');go(g,'fnmOk');nm=J("__tj.FD.nm");ok('clean name','<' not in nm and len(nm)<=14 and nm,nm);ok('old save kept safe',J("!!localStorage.getItem('tt_job_firm_v1')"))
    g.reload();g.wait_for_timeout(900);ok('still there after reload',J("[__tj.FD.stars,__tj.FD.co,__tj.FD.v,__tj.TJ.ui.over||'']")==[11,4,2,''],J("[__tj.FD.stars,__tj.FD.co,__tj.FD.v,__tj.TJ.ui.over||'']"));g.context.close()
    # a brand new player: nothing but Start, then a name after the first shift
    g=page();J=g.evaluate;ok('new player',J("document.querySelectorAll('#tjpan button').length")==1);fit(g,'first');J("document.querySelector('[data-tj=fkstart]').click()");J("()=>{const q=__tj.TJ.ui.q;while(q.st==='go'){const c=q.L[q.i];c.b<0?__tj.qk.go():__tj.qk.bad(c.b);__tj.qk.next()}}");go(g,'fkquit');ok('asks for a name',J("__tj.TJ.ui.over")=='fname');go(g,'fnmS:Kestrel');go(g,'fnmOk');fit(g,'front1');shot(g,'front1')
    # stage by stage
    for s in range(1,7):
        n=CAP[s-1] if s>1 else 1
        J("([s,o,d])=>{const F=__tj.FD;Object.assign(F,{stg:s,own:o,dr:d,b:5e4*Math.pow(12,s-1),g:0,s0:Object.assign({},F.n,{cu:F.cu,rv:F.rv.length}),tier:Math.min(2,s-1),jb:[],run:[],oc:20,qn:6+s*4,ts:{}});__tj.TJ.ui.over='';__tj.TJ.ui.mv='';__tj.tjPaint()}",[s,OWN[:n],DRV[:min(8,n)]])
        fit(g,f'front {s}');shot(g,f'f{s}')
        for a in ['fsheet:lor','fsheet:yard','fsheet:team','fgo:run','fgo:ws','fgo:owe','fgrow:st','fgrow:map','fmv:home','fmv:uk','fmv:eu','fmv:w','fgrow:tp','fmore','fname']:go(g,a);fit(g,f'{a} {s}');pics and shot(g,f's{s}_{a.replace(":","")}')
        # buy up to the licence and hire each time
        J("()=>{__tj.TJ.ui.over='';__tj.FD.b=1e13}")
        for i in range(12):
            v=J("__tj.fm.fmNextV()")
            if not v:break
            go(g,'fbuy:'+v);k=J("[__tj.FD.own.length,__tj.FD.dr.length,(__tj.FD.jb[0]||{}).k||'']")
            if k[0]<=8:
                ok('hire comes first',k[2]=='hire',k);ok('no driver, no work',J("v=>!__tj.fm.fmWork().includes(v)",v));go(g,'fjob:0');J("()=>{const j=__tj.fmJob();__tj.fmClick('fjt',''+j.O.findIndex(o=>!o[2]),document.body)}");fit(g,'wrong hire');ok('they apply again',J("__tj.FD.jb[0]&&__tj.FD.jb[0].k==='hire'"));go(g,'fjn');J("()=>{const j=__tj.fmJob();__tj.fmClick('fjt',''+j.O.findIndex(o=>o[2]),document.body)}");ok('hired',J("v=>__tj.fm.fmWork().includes(v)",v));go(g,'over' if False else 'fover')
        ok(f'full for stage {s}',J("__tj.FD.own.length")==CAP[s],J("__tj.FD.own.length"));ok('drivers all different',J("new Set(__tj.FD.dr).size===__tj.FD.dr.length"))
        for v in OWN[:CAP[s]]:
            for i in range(20):go(g,'fup:'+v)
        ok(f'level cap {s}',J("Math.max(...__tj.FD.own.map(__tj.fm.fmLv))")==[0,5,8,12,15,18,20][s])
        go(g,'ftier');J("()=>Object.keys(__tj.fm.FMT).forEach(k=>__tj.fmClick('fkit',k,document.body))");ok('nothing from later stages',J("s=>Object.keys(__tj.FD.kit).every(k=>__tj.fm.FMT[k][3]<=s)&&__tj.FD.tier<=[0,0,1,2,2,2,2][s]",s))
        # one question that comes with a decision, right and wrong
        for a in (['frun:0'] if s>1 else [])+[f'fdep:{k}' for k in J("s=>__tj.GDP.filter(d=>d.s===s).map(d=>d.k)",s)]+(['friv'] if s>1 else []):
            if a=='friv':J("()=>{const F=__tj.FD;F.cu=1e7}")
            go(g,a);ok('question first '+a,J("__tj.TJ.ui.over")=='fone',J("__tj.TJ.ui.over"));fit(g,a);J("w=>{const q=__tj.FX.q;__tj.fmClick('foa',''+q.o.findIndex(o=>!!o[1]===w),document.body)}",len(a)%2==0);fit(g,a+' after');go(g,'fod');ok('goes to see it',a[:4]!='fdep' or J("__tj.TJ.ui.dp")==a[5:]);g.wait_for_timeout(30);J("()=>{if(__tj.TJ.ui.dp){__tj.fmClick('fvok','',document.body)}}");J("()=>{__tj.FD.stars=20;__tj.FD.cu=__tj.FD.s0.cu||0}")
        for k in('clerk','plan','comp','euro'):go(g,'fstf:'+k)
        if s>1:ok('rival bought',J("s=>__tj.FD.rv.includes(s)",s));ok('lorry away',J("__tj.FD.run.some(r=>r.k==='run')"));fit(g,f'runs {s}')
        ok('depots open',J("s=>__tj.GDP.filter(d=>d.s===s).every(d=>__tj.FD.dep.includes(d.k))",s));go(g,'fgrow:map');fit(g,f'map full {s}');shot(g,f'm{s}')
        # workshop, courses, chasing, coming back
        J("()=>{const F=__tj.FD;F.fr={};F.run=F.run.filter(r=>r.k==='run')}");go(g,'fws:03' if J("__tj.fm.fmHome().includes('03')") else 'fws:09');go(g,'fcrs:ron');go(g,'fgo:ws');fit(g,'ws');go(g,'fsheet:team');fit(g,'team')
        J("()=>{for(const r of __tj.FD.run)r.end=Date.now()-1;__tj.fm.fmIdle(Date.now(),1)}");ok('workshop done',J("!__tj.FD.run.some(r=>r.k==='ws')&&Object.keys(__tj.FD.fr).length>0"));go(g,'fgo:run');fit(g,'back')
        for r in J("__tj.FD.run.filter(r=>r.k==='run'||r.k==='crs').map(r=>[r.id,r.k])"):
            m=J("__tj.FD.b");go(g,f'fcol:{r[0]}')
            if r[1]=='crs':ok('exam',J("__tj.TJ.ui.over")=='fone');J("()=>{const q=__tj.FX.q;__tj.fmClick('foa',''+q.o.findIndex(o=>o[1]),document.body)}");go(g,'fod')
            else:ok('run paid',J("__tj.FD.b")>m)
        ok('nothing left running',J("!__tj.FD.run.some(r=>r.k!=='owe')"),J("__tj.FD.run"));go(g,'fover')
        # buildings, towns, loads, gear and parts
        J("()=>{__tj.TJ.ui.over='';__tj.FD.b=1e13}")
        for k in J("s=>Object.keys(__tj.kit.GBD).filter(k=>__tj.kit.GBD[k].s<=s&&!__tj.kit.bdL(k))",s):
            go(g,'hgo:'+k);ok('no building, no game',J("!__tj.hg.cur()&&__tj.TJ.ui.fs==='yard'"),k);go(g,'kxbd:'+k);ok('building opens its game',J("k=>__tj.kit.bdL(k)===1&&__tj.TJ.ui.over==='kxopen'",k),k);fit(g,'open '+k);shot(g,f'b{s}_{k}')
        go(g,'fsheet:yard');fit(g,f'yard {s}');shot(g,f'y{s}')
        for k in J("s=>__tj.mp.T.filter(t=>t.s<=s&&!__tj.mp.L(t.k)).map(t=>t.k)",s):go(g,'mpo:'+k);fit(g,'town '+k);go(g,'mpr:'+k);ok('customer won',J("k=>__tj.mp.L(k)===1",k),k);fit(g,'won '+k)
        for t in range(6):
            J("()=>{const M=__tj.mp.S();M.go=[];M.of=[];M.sh=-1;__tj.mp.sync()}");o=J("()=>{const o=__tj.mp.S().of[0];return [o.id,o.r,o.k,o.wh||'',(o.O||[]).length]}");n0=J("__tj.mp.S().of.length");go(g,'mpo:'+o[2]);fit(g,f'load {o[2]}');shot(g,f'l{s}_{t}')
            go(g,f'mpg:{o[0]}'+(f'.{o[1] if t%2 else 1-o[1]}' if o[3]=='card' else ''));g.wait_for_timeout(250);ok('a load is a drive',J("k=>{const x=__tj.hg.cur();return !!x&&x.g==='route'&&x.mp.k===k}",o[2]),o);shot(g,f'a{s}_{t}');m=J("__tj.FD.b");J("()=>__tj.hg.end([['a',1],['b',1],['c',0,'x']],'')");ok('load paid',J("__tj.FD.b")>m);ok('off the map',J("__tj.mp.S().of.length")==n0-1);J("()=>__tj.hg.shut()");J("()=>__tj.mp.sync()");ok('no more until another shift',J("__tj.mp.S().of.length")==n0-1)
        J("()=>{const F=__tj.FD;(F.hd||(F.hd={})).load=Object.assign({lv:1,s:{},n:0},F.hd.load,{n:1})}")
        go(g,'fsheet:kx');go(g,'kxn:max')
        for k in J("s=>Object.keys(__tj.kit.GKX).filter(k=>__tj.kit.GKX[k].s<=s)",s):go(g,'kxb:'+k)
        ok('gear up to the stage',J("s=>Object.keys(__tj.kit.GKX).every(k=>__tj.kit.GKX[k].s>s||__tj.kit.kxL(k)===s*10)",s),J("__tj.FD.kx"));fit(g,f'gear {s}');shot(g,f'g{s}');go(g,'fparts:03')
        for p1 in ['eng','tyr','brk','cab','bod']:
            for _ in range(14):go(g,f'kxpt:03.{p1}')
        ok('parts up to the stage',J("s=>Object.keys(__tj.kit.GPT).every(p=>__tj.kit.ptL('03',p)===2+2*s)",s));fit(g,f'parts {s}');shot(g,f'p{s}');go(g,'fover')
        ok('every goal has a reason',J("s=>__tj.GOL[s].every(x=>__tj.kit.GWY[x[0]]&&__tj.kit.GWY[x[0]][0])",s),J("s=>__tj.GOL[s].map(x=>x[0]).filter(t=>!__tj.kit.GWY[t])",s))
        # goals can all be collected, the test failed and then passed, and on to the next stage
        J("s=>{const F=__tj.FD;for(const k in F.n)F.n[k]+=60;F.kd={plan:1,stop:1,night:1,dover:1};F.cu+=5;F.oc=5}",s);k=0
        while J("__tj.fmStep().k")=='goal' and k<20:
            x=J("(()=>{const s=__tj.fmStep();return [s.t,s.ok]})()")
            if not x[1]:ok('goal can be done',False,(s,x));J("__tj.FD.g++")
            else:go(g,'fgoal')
            k+=1
        ok('then the topics',J("__tj.fmStep().k")=='know');fit(g,'topics next');J("()=>{__tj.know.teach(__tj.know.fmStTk())}")
        ok('then the test',J("__tj.fmStep().k")=='test');fit(g,'test next')
        for good in(0,1):
            go(g,'ftest');N=J("__tj.FX.ts.L.length");ok('test size',N==(20 if s==6 else 10));ok('only taught questions',J("__tj.FX.ts.L.every(x=>__tj.know.taught(x.q._ref||x.q))"));ok('no question twice',J("new Set(__tj.FX.ts.L.map(x=>x.q.id)).size")==N);ok('right topics',s==6 or J("s=>__tj.FX.ts.L.every(x=>__tj.GST[s].tk.includes(x.q.t))",s))
            for i in range(N):
                if i<3 or s==6:fit(g,'test q')
                go(g,'fta:'+('0' if good or i%3==0 else '1'))
                if i<3 or s==6:fit(g,'test a')
                if i==1:shot(g,f't{s}')
                go(g,'ftn')
            if not good:ok('back to the topics',J("__tj.fmStep().k")=='know' and 'Practise what you missed' in g.inner_text('#tjover'))
            J("()=>{__tj.know.teach(__tj.know.fmStTk())}")
            fit(g,'test end');shot(g,f'te{s}{good}');ok('pass or fail',J("s=>!!__tj.FD.ts[s]",s)==bool(good));go(g,'fover')
        if s<6:
            J("()=>{__tj.FD.b=0}");go(g,'fup2');ok('needs the money',J("__tj.FD.stg")==s);J("()=>{__tj.FD.b=1e13}");go(g,'fup2');ok('moved up',J("__tj.FD.stg")==s+1);fit(g,f'up {s+1}');shot(g,f'up{s+1}')
        else:ok('gold comes after the last test',J("__tj.fmStep().k")=='gold');J("()=>{__gd.TOP.forEach(k=>__gd.gdItems(k).forEach(x=>__gd.GD().d[x.id]=99999))}");ok('then paper 2',J("__tj.fmStep().k")=='paper');J("()=>{__tj.paper.st().p2={a0:10,a1:10,a2:10}}");ok('finished',J("__tj.fmStep().k")=='end');go(g,'fover');fit(g,'finished');go(g,'fgrow:st');fit(g,'finished sheet');shot(g,'done')
    ok('all 53 topics shared out',J("(()=>{const L=__tj.GST.slice(1).flatMap(s=>s.tk);return L.length===__tj.TOP.length&&new Set(L).size===L.length&&__tj.TOP.every(k=>L.includes(k))})()"))
    # questions from people: the longest ones have to fit too
    L=J("__tj.Q.filter(q=>__tj.TOP.includes(q.t)&&q.o.length===4).sort((a,b)=>(b.q+b.o.join('')).length-(a.q+a.o.join('')).length).slice(0,25).concat(__tj.Q.filter(q=>__tj.TOP.includes(q.t)).slice(0,15)).map(q=>q.id)")
    for i,q in enumerate(L):
        J("id=>{__tj.TJ.ui.over='';__tj.FX.vis={q:__tj.Q.find(q=>q.id===id),f:'bev',n:'Bev'}}",q);go(g,'fq');fit(g,'q '+q);m=J("__tj.FD.stars");J("w=>{const q=__tj.FX.q;__tj.fmClick('fqa',''+q.o.findIndex(o=>!!o[1]===w),document.body)}",i%2==0);fit(g,'q after '+q);ok('star for a right one',J("__tj.FD.stars")-m==(i%2==0));go(g,'fover')
    # the yard questions and every bit of trouble, if the 3D file is there
    J("()=>new Promise(r=>{if(window.TJ3D)return r();const s=document.createElement('script');s.src='job/yard3d.js';s.onload=()=>r();s.onerror=()=>r();document.head.appendChild(s)})");nc=J("TJ3D.CARDS.length");T=J("Object.keys(TJ3D.TRB).filter(k=>!TJ3D.TRB[k].tap).flatMap(k=>TJ3D.TRB[k].v.map((v,i)=>[k,i,v.o.length,!!(TJ3D.TRB[k].all||TJ3D.TRB[k].yard)]))");na=0
    for i in range(0,nc,3):J("i=>{const c=TJ3D.CARDS[i];__tj.TJ.ui.over='';__tj.FX.vis={i,f:c[0]==='officer'?'officer':c[0],n:c[1]}}",i);go(g,'fq');go(g,'fqa:0');fit(g,f'card {i}');go(g,'fover')
    for k,i,n,al in T:
        for a in range(n):
            na+=1;J("([k,i,al])=>{__tj.TJ.ui.over='';__tj.FX.tb={k,i,v:al?'':'04'}}",[k,i,al]);go(g,'ftb');go(g,f'ftba:{a}');fit(g,f'trouble {k}{i}');go(g,'ftbok')
    # closing the app: runs carry on, and away money is paid once
    J("()=>{const F=__tj.FD;F.stg=3;F.run=[];F.b=1000;F.stars=20;__tj.fm.fmSave();const x=JSON.parse(localStorage.getItem('tt_job_firm'));x.t=Date.now()-3*3600e3;x.kit={};x.run=[{id:99,k:'run',v:'09',n:'Norwich',p:500,t0:Date.now()-9e6,end:Date.now()-5e6}];localStorage.setItem('tt_job_firm',JSON.stringify(x));Storage.prototype.setItem=()=>{}}");g.reload();g.wait_for_timeout(900);J=g.evaluate
    ok('welcome back',J("__tj.TJ.ui.over")=='fpot');fit(g,'away');go(g,'fpotc');ok('paid while away',J("__tj.FD.b")>1000);ok('run waiting',J("__tj.fm.fmDone()")==1);go(g,'fcol:99');ok('run collected',J("__tj.FD.run.length")==0)
    # the story is untouched
    J("__tj.story()");g.wait_for_timeout(300);ok('story opens',J("__tj.TJ.ui.scr")=='play')
    print(W,H,'stages 6, trouble answers',na,'ALL PASS' if not bad and not er else 'PROBLEMS',sorted(set(bad)),'errors',er[:3]);b.close()
