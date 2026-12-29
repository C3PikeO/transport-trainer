# Two-part lessons: python3 tools/test/lessons2.py W H tag. Walks every split lesson, stops at the half-way screen, comes back, answers the recall and finishes.
import sys
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];only=sys.argv[4].split(',') if len(sys.argv)>4 else None
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':W,'height':H});er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]))
    U='http://localhost:8811/index.html?nw';g.goto(U);g.wait_for_timeout(400)
    ks=only or g.evaluate("__les2()");print(len(ks),ks)
    ov=lambda w:(lambda x:x and print('OVERFLOW',w,x))(g.evaluate("(()=>{const o=[...document.querySelectorAll('#v-session *')].filter(e=>e.clientWidth>0&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline'&&!/auto|scroll/.test(getComputedStyle(e).overflowX)&&!e.closest('svg')&&!e.matches('.stop,.wrap,.lbody')).map(e=>e.tagName+'.'+e.className+':'+e.innerText.slice(0,40)).slice(0,3);if(document.documentElement.scrollWidth>innerWidth)o.push('PAGE');return o.length?o:null})()"))
    def step():
        # answer a question on screen if there is one, then go on
        o=g.locator('#v-session .opt:not([disabled])')
        if o.count():o.first.click();g.wait_for_timeout(40)
        n=g.locator('#lnext');
        if n.count() and n.first.is_enabled():n.first.click()
        g.wait_for_timeout(40)
    for k in ks:
        g.goto(U+'#lesson/'+k);g.wait_for_timeout(200);half=0;rq=0;seen=0;last='';same=0
        for i in range(80):
            t=g.inner_text('#v-session') if g.locator('#v-session').is_visible() else ''
            if not t:break
            ov(k)
            if not half and g.locator('#lstop').count():
                half=i+1
                if k==ks[0]:g.screenshot(path=f'/tmp/rv/s/{tag}_half.png',full_page=True)
                g.click('#lstop');g.wait_for_timeout(150);h=g.evaluate('location.hash')
                if k==ks[0]:g.wait_for_timeout(200);g.screenshot(path=f'/tmp/rv/s/{tag}_topic.png',full_page=True)
                g.goto(U+'#today');g.wait_for_timeout(60);g.goto(U+'#lesson/'+k);g.wait_for_timeout(200)
                t=g.inner_text('#v-session')
                if k==ks[0]:print('STOP ->',h,'| BACK ->',t[:260].replace('\n',' | '));g.screenshot(path=f'/tmp/rv/s/{tag}_recall.png',full_page=True)
                continue
            if 'from part 1' in t.lower() and t!=last:rq+=1
            if t==last:
                same+=1
                if same>4:print(k,'STUCK',t[:200].replace('\n',' | '));break
            else:same=0
            last=t
            if g.evaluate("!document.querySelector('#lnext')||/lesson (done|complete|finished)|nice work|well done/i.test(document.querySelector('#v-session').innerText)"):
                if k==ks[0]:g.screenshot(path=f'/tmp/rv/s/{tag}_end.png',full_page=True)
                seen=1;break
            step()
        print(k,'half at',half,'recall',rq,'finished',seen,last[:110].replace('\n',' | ') if not seen or k==ks[0] else '')
    print('ERR',er[:3]);b.close()
