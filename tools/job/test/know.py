# Every topic has to be known before a stage's test counts, and question rounds get through the whole bank. python3 know.py W H tag [shots]
import sys
from playwright.sync_api import sync_playwright
W,H,TAG=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];SH=len(sys.argv)>4;bad=[]
def ck(ok,m,x=''):
    if not ok:bad.append(f'{m} {x}')
FIT="""()=>{document.getAnimations().forEach(a=>{try{a.effect.getTiming().iterations===Infinity||a.finish()}catch(e){}});const r=[];document.querySelectorAll('.qkc *,.tjsh2 *,#tjhud *,.ygoal *').forEach(e=>{const b=e.getBoundingClientRect();if(!b.width||e.closest('svg'))return;if(b.left<-1||b.right>innerWidth+1)r.push('off '+e.textContent.slice(0,30));if(!e.children.length&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline')r.push('clip '+e.textContent.slice(0,40))});if((document.querySelector('#tjover').textContent+document.querySelector('#tjpan').textContent).match(/undefined|NaN|null/))r.push('bad text');return [...new Set(r)].slice(0,3)}"""
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':W,'height':H});er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1');localStorage.setItem('tt_job_sep','1')");U='http://localhost:8811/index.html?nw#job';g.goto(U);g.wait_for_timeout(1000);J=g.evaluate
    def shot(n):
        g.wait_for_timeout(350);f=J(FIT);ck(not f,n,f)
        if SH:g.screenshot(path=f'/tmp/rv/s/{TAG}_{n}.png')
    J("""()=>{const F=__tj.FD;F.nm='Test';F.qn=9;F.ng=9;F.n.sh=3;F.n.up=2;F.b=50000;F.g=__tj.GOL[1].length;__tj.TJ.ui.over='';__tj.tjPaint()}""")
    S=J("()=>__tj.fmStep()");ck(S['k']=='know' and S['of']==8 and S['n']==0,'step',S);shot('front')
    J("()=>__tj.fmClick('fup2','',document.body)");ck(J("()=>__tj.FD.stg")==1,'moved up without the topics')
    J("()=>__tj.fmClick('ftest','',document.body)");ck(J("()=>!__tj.FX.ts"),'a test before anything was taught');J("()=>{__tj.TJ.ui.over='';__tj.tjPaint()}")
    J("()=>__tj.fmClick('fgrow','st',document.body)");shot('stage');J("()=>__tj.fmClick('fgrow','tp',document.body)");shot('topics')
    g.click('#tjover [data-tj=fround]') if g.query_selector('#tjover [data-tj=fround]') else bad.append('no button on Topics')
    PLAY="""miss=>{const Q=__tj.qk.Q(),ids=[],n0=__tj.FD.n.sh;while(Q.st==='go'){const c=Q.L[Q.i];if(c.ty!=='ask')throw 'not a question';ids.push([c.q.id,c.q.t]);__tj.fmClick('fkt',String(Math.random()<miss?1:0),document.body);__tj.qk.next()}return{ids,sh:__tj.FD.n.sh-n0,st:Q.st}}"""
    sh=J("()=>[__tj.FD.qn,__tj.FD.n.sh]");shot('round');n=0
    r=J(PLAY,.3);shot('end');ck(len(r['ids'])==8 and len({x[0] for x in r['ids']})==8,'round',r);ck(all(x[1] in J("()=>__tj.GST[1].tk") for x in r['ids']),'other topics',r)
    while J("()=>__tj.fmStep().k")=='know' and n<40:
        J("()=>__tj.fmClick('fround','',document.body)");J(PLAY,.1);n+=1
    ck(n<12,'too many rounds',n);ck(J("()=>[__tj.FD.qn,__tj.FD.n.sh]")==sh,'a round counted as a shift');shot('done')
    J("()=>__tj.fmClick('fkquit','',document.body)");ck(J("()=>__tj.fmStep().k")=='test','not the test next');J("()=>__tj.fmClick('ftest','',document.body)");ck(J("()=>__tj.FX.ts.real&&__tj.FX.ts.L.length===10"),'test should count');ck(J("()=>__tj.FX.ts.L.every(x=>__tj.know.taught(x.q)&&__tj.GST[1].tk.includes(x.q.t))"),'untaught question in the test')
    J("()=>{__tj.TJ.ui.over='';__tj.FX.ts=null;__tj.tjPaint()}")
    # a topic that goes wrong drops back, and comes back with one right answer
    r=J("()=>{const K=__tj.know,k='olic',t=__tj.FD.tp[k];t[0]=5;t[2]=0;const a=K.fmKnow(k),b=K.fmGot(k);t[0]++;t[2]=1;return[a,b,K.fmKnow(k)]}");ck(r==[False,2,True],'a miss',r)
    # half-sorted job survives a reload
    J("()=>{const F=__tj.FD;F.jb=[__tj.GJB.acc.gen()];__tj.fmClick('fjob','0',document.body);__tj.fmClick('fjs','0.1',document.body);__tj.fmClick('fjs','2.2',document.body);__tj.fm.fmSave()}");g.reload();g.wait_for_timeout(900)
    J("()=>{__tj.TJ.ui.over='';__tj.fmClick('fjob','0',document.body)}");ck(J("()=>__tj.fmJob().A")=={'0':1,'2':2},'sort after a reload',J("()=>__tj.fmJob().A"));ck('2 to go' in g.inner_text('#tjover'),'2 to go');J("()=>{__tj.TJ.ui.over='';__tj.tjPaint()}")
    # the end of the game: rounds until every question has been met, nothing twice before that
    J("()=>{const F=__tj.FD;F.stg=6;F.g=__tj.GOL[6].length;for(let i=1;i<7;i++)F.ts[i]=16;__tj.paper.st().p2={a0:10,a1:10,a2:10};__tj.tjPaint()}");S=J("()=>__tj.fmStep()");ck(S['k']=='gold' and S["of"]==J("()=>__gd.TOP.reduce((a,k)=>a+__gd.gdT(k),0)"),'end step',S);shot('endgoal')
    m0=J("()=>__tj.know.fmMet()");n=0;seen=set();rep=0
    while J("()=>__tj.know.fmMet()")<J("()=>__trt.Q.filter(q=>__trt.TOP.includes(q.t)).length") and n<140:
        old=set(J("()=>Object.keys(__tj.know.st().q)"));J("()=>__tj.fmClick('fround','',document.body)");r=J(PLAY,.12);n+=1;rep+=sum(x[0] in old for x in r['ids'])
    print('met',m0,'then',n,'rounds to meet every question; answered before:',rep);ck(J("()=>__tj.know.fmMet()")==J("()=>__trt.Q.filter(q=>__trt.TOP.includes(q.t)).length"),'never got through them');ck(rep<n*2.2,'too many repeats',rep);shot('all')
    J("()=>__tj.fmClick('fkquit','',document.body)");shot('finished');J("()=>__tj.paper.P2.forEach(p=>[0,1,2].forEach(i=>__tj.paper.st().p2[p.id+i]=10))");J("()=>__gd.TOP.forEach(k=>__gd.gdItems(k).forEach(x=>__gd.GD().d[x.id]=99999))");ck('global brand' in J("()=>__tj.fmStep().t"),'last step',J("()=>__tj.fmStep()"))
    print(W,H,'ALL PASS' if not bad and not er else 'PROBLEMS',bad[:12],'errors',er[:3]);b.close()
