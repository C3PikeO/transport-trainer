# the yard between shifts: every question, every trouble card and answer, upgrades, goals, away money, then a sweep for text that spills. firm.py W H tag [gl]
import sys
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];gl=len(sys.argv)>4
GL=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] if gl else []
bad=[]
def ok(n,c,x=''):
    if not c:bad.append(n);print('FAIL',n,x)
FIT="""()=>{const r=[];document.querySelectorAll('#tj button,#tj p,#tj b,#tj span,#tj small,#tj h2').forEach(e=>{const b=e.getBoundingClientRect();if(!b.width||e.closest('.yvis,.ytags,#tjfx,.tjsp'))return;if(b.left<-1||b.right>innerWidth+1)r.push('off '+e.className+' '+e.textContent.slice(0,40));if(!e.children.length&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline')r.push('clip '+e.className+' '+e.textContent.slice(0,40))});const s=document.querySelector('#tjover .tjsh2');if(s){const b=s.getBoundingClientRect();if(b.top<0)r.push('sheet too tall')}return [...new Set(r)].slice(0,5)}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=GL);g=b.new_page(viewport={'width':W,'height':H});er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.add_init_script("if(!localStorage.tt_job_tut){localStorage.setItem('tt_job_tut','1');localStorage.setItem('tt_job_firm',JSON.stringify({v:1,b:0,tot:0,l:{},tier:0,kit:{},mul:1,stars:0,t:Date.now(),fin:{},seen:{},tbc:{},g:0,qn:1,n:{sh:1}}))}localStorage.setItem('tt_job_snd','0')")
    U='http://localhost:8811/index.html#job';g.goto(U);g.wait_for_function("window.TJ3D&&document.querySelector('.ytt')");g.wait_for_timeout(3500 if gl else 500)
    J=g.evaluate;shot=lambda n:(g.wait_for_timeout(700 if gl else 250),g.screenshot(path=f'/tmp/rv/s/{tag}_{n}.png'))
    tap=lambda a:J("a=>{const e=document.querySelector('#tj [data-tj=\"'+a+'\"]');if(!e)return 0;e.click();return 1}",a)
    ok('front fits',not J(FIT),J(FIT));shot('front')
    J("()=>{const f=__tj.FD;f.b=400}");g.wait_for_timeout(400);l=J("__tj.fm.fmLv('02')");ok('upgrade',tap('fup:02'));ok('level up',J("__tj.fm.fmLv('02')")==l+1);ok('paid for it',J("__tj.FD.b")<400)
    ok('goal ready',tap('fgoal'));ok('goal moves on',J("__tj.FD.g")==1)
    for i in range(6):J("()=>{__tj.FD.b=1e5}");tap('fup:03')
    ok('new look',J("__tj.fm.fmLv('03')")==7);shot('look')
    # every question
    N=J("TJ3D.CARDS.length");q=0
    for i in range(N):
        J("i=>{const C=TJ3D.CARDS[i];__tj.FX.vis={i,f:document.querySelector('x')||C[0],n:C[1]};__tj.TJ.ui.over='';__tj.tjPaint()}",i)
        J("()=>{if(!['priya','clive','mick','marek','ron','kyle','gary','dean','shaz','bev','imran','tyler','officer','tc','colin'].includes(__tj.FX.vis.f))__tj.FX.vis.f='priya'}")
        if not tap('fq'):ok(f'question {i} opens',0);continue
        r=J("()=>{const q=__tj.FX.q;return q.o.findIndex(x=>x[1])}");f=J(FIT);s0=J("__tj.FD.stars")
        tap(f'fqa:{r if i%2 else (r+1)%3}');f+=J(FIT);ok(f'question {i} marked',(J("__tj.FD.stars")>s0)==bool(i%2));ok(f'question {i} fits',not f,f);q+=1
        if i in(3,30):shot(f'q{i}')
        im=J("()=>[...document.querySelectorAll('#tjover img')].filter(x=>x.complete&&!x.naturalWidth).map(x=>x.src)");ok(f'question {i} face',not im,im)
        tap('over')
    # every trouble card, every answer
    n=0
    for k in J("Object.keys(TJ3D.TRB).filter(k=>!TJ3D.TRB[k].tap)"):
        for v in range(J("k=>TJ3D.TRB[k].v.length",k)):
            for a in range(3):
                J("([k,v])=>{for(const x in TJ3D.TRB)__tj.FD.tbc[x]=x===k?v:9999;__tj.FD.kit={};__tj.FD.b=5000;__tj.FX.tb=null;__tj.TJ.ui.over='';__tj.fm.fmTrouble();__tj.tjPaint()}",[k,v])
                ok(f'{k}{v} shows',J("__tj.FX.tb&&__tj.FX.tb.k")==k)
                if a==0 and gl:g.wait_for_timeout(1500);shot(f't_{k}{v}')
                if not tap('ftb'):ok(f'{k}{v} opens',0);continue
                f=J(FIT);t=J("document.querySelector('#tjover').innerText")
                if a==0 and v==0:shot(f'c_{k}')
                tap(f'ftba:{a}');f+=J(FIT);t+=J("document.querySelector('#tjover').innerText");ok(f'{k}{v}{a} fits',not f,f);ok(f'{k}{v}{a} words','{' not in t and 'undefined' not in t and 'NaN' not in t,t[:200]);ok(f'{k}{v}{a} closes',tap('ftbok') and not J("__tj.FX.tb"));n+=1
    # sheets
    for s in('fsheet:lor','fsheet:yard'):
        J("()=>{__tj.TJ.ui.over='';__tj.tjPaint()}")
        if not tap(s):J("s=>{const b=document.createElement('button');b.dataset.tj=s;document.querySelector('#tj').append(b);b.click();b.remove()}",s)
        f=J(FIT);ok(s+' fits',not f,f);shot(s.replace(':','_'))
    J("()=>{__tj.FD.b=1e7}");[J("k=>{const b=document.createElement('button');b.dataset.tj='fkit:'+k;document.querySelector('#tj').append(b);b.click();b.remove()}",k) for k in J("Object.keys(__tj.fm.FMT)")];ok('all kit bought',J("Object.keys(__tj.FD.kit).length")==8)
    for t in(1,2):
        J("()=>{__tj.TJ.ui.over='fsheet';__tj.TJ.ui.fs='yard';__tj.tjPaint()}");tap('ftier');g.wait_for_timeout(1800 if gl else 200);ok(f'yard {t}',J("__tj.FD.tier")==t);shot(f'tier{t}')
    J("()=>{document.querySelector('#tj [data-tj=fmore]').click()}");f=J(FIT);ok('more fits',not f,f);shot('more');tap('over')
    # away money, and nothing lost if the app closes before collecting
    g.add_init_script("if(!sessionStorage.aw){sessionStorage.aw=1;const f=JSON.parse(localStorage.getItem('tt_job_firm')||'null');if(f){f.t=Date.now()-3*36e5;localStorage.setItem('tt_job_firm',JSON.stringify(f))}}")
    g.reload();g.wait_for_function("window.TJ3D&&document.querySelector('.ytt')");g.wait_for_timeout(600)
    ok('away sheet',J("__tj.TJ.ui.over")=='faway');shot('away');b0=J("__tj.FD.b");tap('faw');ok('away money',J("__tj.FD.b")>b0)
    r=J("()=>{let b=__tj.FD.b;return b}");print(W,H,'questions',q,'trouble answers',n,'ALL PASS' if not bad and not er else 'PROBLEMS',bad[:8],'errors',er[:3]);b.close()
