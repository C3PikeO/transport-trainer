# Refresher loop: python3 tools/test/refix.py W H tag [theme]  (server on 8811). Misses in a quiz and a lesson, the Home card, a round with rights and wrongs, days passing, weak spots, old progress moved over.
import sys,io
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];TH=sys.argv[4] if len(sys.argv)>4 else 'light';U='http://localhost:8811/index.html?nw';bad=[]
def ok(n,c,x=''):print('PASS' if c else 'FAIL',n,x if not c else '');c or bad.append(n)
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':W,'height':H});g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]))
    g.goto(U);g.evaluate(f"localStorage.setItem('tt_theme','{TH}')");g.reload();g.wait_for_timeout(500);ok('no card with no misses',g.locator('.hfix').count()==0)
    ov=lambda w:(lambda x:ok('fits '+w,not x,x))(g.evaluate("(()=>{const o=[...document.querySelectorAll('main *,.sheet *')].filter(e=>e.clientWidth>0&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline'&&!/auto|scroll/.test(getComputedStyle(e).overflowX)&&!e.closest('svg')&&!e.closest('.hstat')&&!e.matches('.stop')).map(e=>e.tagName+'.'+e.className+':'+e.innerText.slice(0,30)).slice(0,3);return document.documentElement.scrollWidth>innerWidth?['PAGE'].concat(o):o})()"))
    shot=lambda n:g.screenshot(path=f'/tmp/rv/s/{tag}_{n}.png',full_page=True)
    day=lambda n:g.evaluate("n=>{const M=__fx.fxS();for(const k in M){M[k].nx-=n;M[k].d-=n}}",n)
    def play(rights,again=0):
        i=0;forms=[]
        while g.locator('#v-session .opt').count() and i<60:
            r=rights(i);t=g.inner_text('#v-session .qmeta');forms.append(t.replace('\n',' '));q=g.inner_text('#v-session .qtext')
            if 'undefined' in q or 'NaN' in q:bad.append('text')
            if i in(0,1,2):ov('question');shot(f'q{i}')
            sel="#v-session .opt[data-i='0']" if r else "#v-session .opt:not([data-i='0'])"
            g.locator(sel).first.click();g.wait_for_timeout(60)
            if i==0:shot('answer')
            g.click("#sheet [data-c='knew']" if r else "#sheet [data-c='wrong']");g.wait_for_timeout(50);i+=1
        return i,forms
    g.goto(U+'#practise');g.wait_for_timeout(200);g.click('.mode[data-mode=quick],.mode[data-m=quick]') if g.locator('.mode[data-mode=quick],.mode[data-m=quick]').count() else g.evaluate("[...document.querySelectorAll('.mode')].find(x=>/Quick test/.test(x.innerText)).click()")
    g.wait_for_timeout(200);n,_=play(lambda i:i%3!=0);m=g.evaluate("__fx.fxAll().length");ok('quiz misses listed',n==20 and m==7,(n,m));g.click('#endgo');g.wait_for_timeout(200)
    g.goto(U+'#lesson/hours');g.wait_for_timeout(300)
    for i in range(12):
        o=g.locator('#v-session .opt:not([disabled])')
        if o.count():g.locator("#v-session .opt:not([data-j='0'])").first.click();break
        g.click('#lnext');g.wait_for_timeout(80)
    ok('lesson check miss listed',g.evaluate("__fx.fxAll().filter(x=>x.startsWith('l:')).length")==1)
    g.goto(U+'#today');g.wait_for_timeout(300);t=g.inner_text('.hfix');ok('card: nothing due today','Nothing to fix today' in t and 'tomorrow' in t,t);ov('home');shot('home0')
    day(1);g.goto(U+'#learn');g.goto(U+'#today');g.wait_for_timeout(300);t=g.inner_text('.hfix');ok('card: 8 due next day','8 questions to fix' in t,t);ov('home due');shot('home1')
    f0=g.evaluate("JSON.stringify(Object.keys(__fx.st().q).sort())");g.click('#fxgo');g.wait_for_timeout(200);n,f=play(lambda i:i not in(1,4));ok('2 wrong come back at the end',n==10,n);ok('shown as asked differently',sum('Asked differently' in x for x in f)==8,f);ok('retry tag',sum('One more go' in x or 'ONE MORE GO' in x for x in f)==2,f)
    ov('end');shot('end');t=g.inner_text('.fxend');ok('end says what happened','6' in t and '2' in t and '3 days' in t and 'tomorrow' in t,t);ok('no made-up ids saved',not g.evaluate("Object.keys(__fx.st().q).some(x=>x.startsWith('rx')||x.startsWith('l:'))"))
    g.click('#endgo');g.wait_for_timeout(250);ok('back on Home',g.evaluate('location.hash')=='#today');ok('none due now',g.evaluate('__fx.fxDue().length')==0)
    day(3);g.reload();g.wait_for_timeout(500);
    ok('list survives closing the app',g.evaluate('__fx.fxAll().length')==8)
    g.evaluate("()=>{const M=__fx.fxS();for(const k in M)M[k].nx=__fx.today()}");F1=g.evaluate("Object.fromEntries(Object.entries(__fx.fxS()).map(([k,v])=>[k,v.f]))")
    g.goto(U+'#learn');g.goto(U+'#today');g.wait_for_timeout(250);g.click('#fxgo');g.wait_for_timeout(200);n,f=play(lambda i:True);ok('second time right: fixed',g.evaluate('__fx.fxAll().length')==2,g.evaluate('__fx.fxAll().length'));shot('end2');g.click('#endgo')
    g.evaluate("()=>{const M=__fx.fxS();for(const k in M)M[k].nx=__fx.today()}");g.goto(U+'#learn');g.goto(U+'#today');g.wait_for_timeout(200);g.click('#fxgo');g.wait_for_timeout(200);play(lambda i:True);g.click('#endgo');g.wait_for_timeout(250);ok('all fixed: card gone',g.locator('.hfix').count()==0)
    # old progress: somebody who missed things before this existed
    g.evaluate("()=>{const s=__fx.st();delete s.ms;const K=Object.keys(localStorage).find(k=>{try{return JSON.parse(localStorage[k]).q}catch(e){}});const d=__fx.today();s.q={};__fx.Q.filter((q,i)=>i%60===0).forEach((q,i)=>s.q[q.id]=[i%4,d,3,i%2,Date.now(),d]);localStorage.setItem(K,JSON.stringify(s))}")
    g.goto('about:blank');g.goto(U);g.wait_for_timeout(600);ok('old misses moved over',g.locator('.hfix').count()==1 and g.evaluate('__fx.fxDue().length')>5,g.evaluate('__fx.fxAll().length'))
    # every course
    r=g.evaluate("(()=>{let n=0,b=[];for(const q of __fx.Q){__fx.fxS()[q.id]={n:1,k:0,f:'',w:1+n%3,nx:0,d:0};for(const f of ['','S','SA','SAB','A','AB']){__fx.fxS()[q.id].f=f;const x=__fx.fxMake(q.id);if(!x||!x.q||x.o.length!==4||x.o.some(o=>!o)||new Set(x.o).size<4||/undefined|NaN/.test(x.q+x.o.join()+(x.w||[]).join()+x.e))b.push(q.id+f)}n++;delete __fx.fxS()[q.id]}return [n,b.length,b.slice(0,5)]})()");ok('every question can be re-asked 6 ways',r[1]==0,r)
    print(W,H,TH,'FAILED' if bad else 'ALL PASS',bad,'errors',er[:3]);b.close()
