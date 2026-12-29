# Does an app left open in the background pick up a new version? Does it leave you alone in the middle of something? (server on 8811)
import json,sys
from playwright.sync_api import sync_playwright
U='http://localhost:8811/';bad=[]
def ok(n,c,x=''):
    print('ok  ' if c else 'FAIL',n,'' if c else x)
    if not c:bad.append(n)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def go(path,new,pre=''):
        c=b.new_context(viewport={'width':393,'height':852});g=c.new_page();L=[];er=[];g.on('load',lambda *_:L.append(1));g.on('pageerror',lambda e:er.append(str(e)[:200]))
        st={'v':None}
        def rt(r):
            if st['v']:r.fulfill(status=200,content_type='application/json',body=json.dumps({'v':st['v']}))
            else:r.continue_()
        c.route('**/version.json*',rt);g.goto(U+('' if path.startswith('idle') else '?nw')+path);g.wait_for_timeout(2600)
        if pre:g.evaluate(pre);g.wait_for_timeout(500)
        n=len(L);st['v']=new
        for i in range(3):
            try:g.evaluate("()=>{const r=Date.now;Date.now=()=>r()+4e4*(window.__k=(window.__k||0)+1);document.dispatchEvent(new Event('visibilitychange'))}")
            except Exception as e:pass  # it reloaded while being asked
            g.wait_for_timeout(2500)
        r=(len(L)-n,g.locator('.verb').count(),er);c.close();return r
    r=go('index.html?nw#today',None);ok('same version: left alone',r==(0,0,[]),r)
    r=go('index.html?nw#today','newone');ok('Home: updates itself, once',r==(1,0,[]),r)
    r=go('index.html?nw#job','newone');ok('The Job title: updates itself',r==(1,0,[]),r)
    r=go('index.html?nw#job','newone',"()=>{localStorage.tt_job_tut='1';localStorage.tt_job_tutd='1';__tj.story()}");ok('in the yard, on shift: asks first',r==(0,1,[]),r)
    r=go('index.html#lesson/hours','newone');ok('in a lesson: asks first',r==(0,1,[]),r)
    r=go('index.html#game','newone');ok('in Transport Boss: asks first',r==(0,1,[]),r)
    r=go('idle/','newone',"()=>{document.querySelector('[data-a=start]').click()}");ok('The Yard: updates itself, once',r==(1,0,[]),r)
    b.close();print('ALL PASS' if not bad else bad)
