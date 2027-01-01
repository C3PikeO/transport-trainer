# lessonq.py: every lesson of every course, the way the study app shows it. Each check must have 4 different answers and a reason,
# and no page may ever show "undefined", "NaN" or "[object". (Written 1 Jan 2027, after 34 checks turned out to have only 3 answers.)
from playwright.sync_api import sync_playwright
import os,sys
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (393,793)
F='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'../../index.html'))
BAD="()=>{const t=document.body.innerText;const m=t.match(/.{0,60}(undefined|\\bNaN\\b|\\[object).{0,30}/);return m?m[0]:''}"
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':W,'height':H});er=[];pg.on('pageerror',lambda e:er.append(str(e)))
    pg.goto(F+'?nw#learn/tm');pg.wait_for_timeout(900)
    ts=[]
    for c in('tm','neb','adr','dgsa'):
        pg.evaluate(f"location.hash='#learn/{c}'");pg.wait_for_timeout(150)
        us=pg.evaluate("[...new Set([...document.querySelectorAll('a[href^=\"#learn/u\"]')].map(a=>a.getAttribute('href')))]")
        for u in us:
            pg.evaluate(f"location.hash='{u}'");pg.wait_for_timeout(120);x=pg.evaluate(BAD)
            if x:er.append((u,x))
            ts+=[t for t in pg.evaluate("[...new Set([...document.querySelectorAll('a[href^=\"#learn/\"]')].map(a=>a.getAttribute('href').slice(7)).filter(x=>!/^[uvlf]\\d|\\//.test(x)))]") if t not in ts]
    n=q=0;bad=[]
    for t in ts:
        pg.evaluate(f"location.hash='#learn/{t}'");pg.wait_for_timeout(60);x=pg.evaluate(BAD)
        if x:bad.append((t,'topic page',x))
        pg.evaluate(f"location.hash='#lesson/{t}'");pg.wait_for_timeout(90)
        if not pg.locator('#lnext').count():continue
        n+=1
        for i in range(140):
            x=pg.evaluate(BAD)
            if x and (t,x) not in bad:bad.append((t,x))
            nx=pg.locator('#lnext')
            if not nx.count():break
            if nx.is_disabled():
                o=pg.evaluate("[...document.querySelectorAll('#v-session .opts button')].map(e=>e.innerText.replace(/^\\d+\\s*/,'').trim())")
                if pg.evaluate("/quick check|from part 1/i.test((document.querySelector('#v-session .leb')||{innerText:''}).innerText)"):
                    q+=1
                    if len(o)!=4 or len(set(o))!=4 or '' in o:bad.append((t,'answers',o))
                pg.evaluate("document.querySelector('#v-session .opts button:not([disabled])').click()");pg.wait_for_timeout(15)
                r=pg.evaluate("(document.querySelector('.lfb p')||{innerText:''}).innerText")
                if len(r)<12:bad.append((t,'reason',r,o[:1]))
            pg.evaluate("document.querySelector('#lnext').click()");pg.wait_for_timeout(15)
    print(W,H,'lessons',n,'checks',q,'ALL PASS' if not bad and not er else 'FAIL',bad[:12],'errors',er[:4])
