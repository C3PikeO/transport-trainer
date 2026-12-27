# Can the tutorial always be found? Every kind of saved game, from Home's round button. tutfind.py W H tag
import sys,json
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];U='http://localhost:8811/index.html#today'
src=open('tools/job/test/away.py').read();exec(src[src.index('def tapall'):src.index('with sync')])
bad=[]
def ok(n,c,x=''):
    print('ok  ' if c else 'FAIL',n,'' if c else x)
    if not c:bad.append(n)
with sync_playwright() as p:
    b=p.chromium.launch();er=[]
    def open_(c):
        g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)[:200]));g.goto(U);g.wait_for_timeout(400);g.click('.tgame:visible');g.wait_for_timeout(350);return g
    def btns(g):return g.evaluate("[...document.querySelectorAll('.tjti .tjb')].map(x=>[x.dataset.tj,x.classList.contains('pri'),x.innerText.replace(/\\n/g,' | ')])")
    def fit(g,n):
        r=g.evaluate("()=>{const o=[...document.querySelectorAll('.tjti .tjb,.tjlogo h1,.tjlogo p,.tjsh2 .tjb')].map(e=>e.getBoundingClientRect());const l=document.querySelector('.tjlogo'),m=document.querySelector('.tjtm');return [o.every(r=>r.left>=0&&r.right<=innerWidth+1&&r.top>=0),l&&m&&getComputedStyle(l).display!=='none'?m.getBoundingClientRect().top>=l.getBoundingClientRect().bottom-1||m.getBoundingClientRect().left>=l.getBoundingClientRect().right-1:true,document.querySelector('.tjti')?document.querySelector('.tjti').scrollHeight<=document.querySelector('.tjti').clientHeight+1||getComputedStyle(document.querySelector('.tjti')).overflowY:true]}")
        ok(n+' fits',r[0] and r[1] and r[2],r);g.screenshot(path=f'/tmp/rv/s/{tag}_{n}.png')
    def more(g):
        g.click('[data-tj=fmore]');g.wait_for_timeout(300);return g.locator('.tjsheet [data-tj=tutor]').count()==1
    def play(g):
        for i in range(140):
            d=tapall(g);g.wait_for_timeout(1700 if d=='lights' else 200)
            if g.locator('.tjti').count():return 'title'
            if g.evaluate("!!__tj.TJ.s&&!__tj.TJ.s.tut&&__tj.TJ.ui.over==='day'"):return 'day'
        return 'stuck'
    c=b.new_context(viewport={'width':W,'height':H});g=open_(c);B=btns(g);ok('new player: one clear start',B[0][0]=='newweek' and 'tutorial' in B[0][2],B);fit(g,'new')
    g.click('[data-tj=newweek]');g.wait_for_timeout(300);ok('new player starts in the tutorial',g.evaluate("__tj.TJ.ui.scr")=='caps')
    c.close()
    # Mitchell's phone: the tutorial never finished, Monday saved at 05:31
    c=b.new_context(viewport={'width':W,'height':H});g=open_(c);g.evaluate("localStorage.setItem('tt_job_tut','1')");g.close();g=open_(c);B=btns(g);ok('skipped before, no week: tutorial first',B[0][0]=='tutor' and B[0][1],B);fit(g,'noweek')
    g.click('[data-tj=newweek]');g.wait_for_timeout(300);g.click('[data-tj=daygo]');g.wait_for_timeout(300);g.evaluate("()=>{__tj.TJ.s.t=331}");
    for _ in range(12):
        if not tapall(g):break
        g.wait_for_timeout(120)
        if not g.locator('#tjtalk .tjtk,.tjopt').count():break
    g.close();g=open_(c);B=btns(g);ok('Monday 05:31: tutorial first and yellow',B[0][0]=='tutor' and B[0][1] and B[1][0]=='cont' and not B[1][1],B);fit(g,'monday')
    ok('only one tutorial button',sum(x[0]=='tutor' for x in B)==1,B)
    g.click('[data-tj=cont]');g.wait_for_timeout(400);ok('offered in the office too',g.evaluate("__tj.TJ.ui.over")=='tutq');fit(g,'offer');g.evaluate("()=>{__tj.TJ.ui.talk=null;__tj.TJ.ui.ring=null;__tj.TJ.ui.over=''}");g.evaluate("document.querySelector('[data-tj=menu]').click()");g.wait_for_timeout(350);ok('in the office menu',g.locator('.tjsheet [data-tj=tutor]').count()==1);fit(g,'menu');g.click('.tjsheet [data-tj=over]:not(.tjsheet)')
    g.wait_for_timeout(200);g.click('[data-tj=help]');g.wait_for_timeout(350);ok('under Ask Priya',g.locator('.tjsheet [data-tj=tutor]').count()==1);fit(g,'priya');g.click('.tjsheet [data-tj=tutor]');g.wait_for_timeout(300);ok('starts from there',g.evaluate("__tj.TJ.ui.scr")=='caps')
    r=play(g);ok('finishes',r in('title','day'),r);wk=g.evaluate("localStorage.getItem('tt_job')");g.close();g=open_(c);B=btns(g);ok('after finishing: carry on first, tutorial still there',B[0][0]=='cont' and B[0][1] and more(g),B);fit(g,'done')
    # a week well under way must come back exactly
    g.evaluate("()=>{const s=JSON.parse(localStorage.getItem('tt_job'));s.t=560;localStorage.setItem('tt_job',JSON.stringify(s))}");g.close();g=open_(c);wk=g.evaluate("localStorage.getItem('tt_job')");more(g);g.click('.tjsheet [data-tj=tutor]');g.wait_for_timeout(300);r=play(g);ok('week under way: back to the title',r=='title',r);ok('week under way untouched',g.evaluate("localStorage.getItem('tt_job')")==wk)
    g.close();c.close()
    # an untouched Monday runs straight on
    c=b.new_context(viewport={'width':W,'height':H});g=open_(c);g.evaluate("localStorage.setItem('tt_job_tut','1')");g.close();g=open_(c);g.click('[data-tj=newweek]');g.wait_for_timeout(300);g.close();g=open_(c);g.click('[data-tj=tutor]');g.wait_for_timeout(300);r=play(g);ok('untouched Monday: tutorial leads into the day',r=='day',r)
    # skipping is remembered
    g.close();c.close();c=b.new_context(viewport={'width':W,'height':H});g=open_(c);g.click('[data-tj=newweek]');g.wait_for_timeout(5200);g.click('[data-tj=skiptut]');g.wait_for_timeout(300);g.close();g=open_(c);B=btns(g);ok('skipped: not pushed again, still there',B[0][0]=='cont' and any(x[0]=='tutor' for x in B),B)
    b.close();print(W,H,'ALL PASS' if not bad and not er else 'PROBLEMS',bad,'errors',er[:3])
