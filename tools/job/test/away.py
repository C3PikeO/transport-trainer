# Leaves the app and comes back at every step of the tutorial and of the first morning: python3 tools/job/test/away.py W H. Nothing may be left stuck.
import sys
from playwright.sync_api import sync_playwright
W,H=int(sys.argv[1]),int(sys.argv[2]);U='http://localhost:8811/index.html?nw#job'
AWAY="""()=>{for(const h of [true,false]){Object.defineProperty(document,'hidden',{value:h,configurable:true});Object.defineProperty(document,'visibilityState',{value:h?'hidden':'visible',configurable:true});document.dispatchEvent(new Event('visibilitychange'))}}"""
ST="()=>[...document.querySelectorAll('#tjover,#tjtalk,#tjtut,#tjpan,#tjdoc,#tjring')].map(e=>e.innerText.replace(/\\s+/g,' ').slice(0,60)).join('|')"
def tapall(g):
    # what a person would tap next: the thing on top
    return g.evaluate("""()=>{const v=e=>{const r=e.getBoundingClientRect();if(r.width<4||r.height<4)return 0;const x=Math.min(innerWidth-2,Math.max(2,r.left+r.width/2)),y=Math.min(innerHeight-2,Math.max(2,r.top+r.height/2)),t=document.elementFromPoint(x,y);return t&&(e===t||e.contains(t))&&t.closest('[data-tj]')===e};
 const q=s=>[...document.querySelectorAll('#tj '+s)].find(v);const go=e=>{const d=e.dataset.tj;e.click();return d};
 const p=q('.tjpz');if(p)return go(p);
 const h=document.querySelector('#tjtut .tjhole');let e=q('[data-tj=insok],[data-tj=passok],[data-tj=daygo],[data-tj=endtalk],[data-tj^="pick:"],[data-tj=tutnext],[data-tj=capsnext],[data-tj=lights]');if(e)return go(e);
 e=q('#tjtalk [data-tj=next]')||document.querySelector('#tjtalk [data-tj=next]');if(e)return go(e);
 const mk=[...document.querySelectorAll('#tjdoc .tjl')].find(x=>/round the yard at 05|Gearbox/.test(x.innerText)&&!x.classList.contains('mkd')&&v(x));if(mk&&!h)return go(mk);
 if(h){const r=h.getBoundingClientRect(),t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2),x=t&&t.closest('[data-tj]');if(x)return go(x)}
 return ''}""")
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':W,'height':H});er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]))
    g.goto(U);g.wait_for_timeout(700);g.evaluate('__tj.story()');g.wait_for_timeout(300);last='';same=0;n=0;ok=0;seen=[]
    for i in range(400):
        g.evaluate(AWAY);g.wait_for_timeout(60);d=tapall(g);n+=1;g.wait_for_timeout(1500 if d=='lights' else 170);s=g.evaluate(ST)
        if d and (not seen or seen[-1]!=d):seen.append(d)
        if d=='daygo':ok=1;break
        same=same+1 if s==last else 0;last=s
        if same>25:print('STUCK after',d,'|',s[:300]);g.screenshot(path='/tmp/rv/s/stuck.png');break
    print(W,H,'steps',n,'finished tutorial',ok,'errors',er[:3]);print(' '.join(seen)[:700])
    if ok:
        for i in range(8):
            g.evaluate(AWAY);g.wait_for_timeout(120);d=tapall(g);g.wait_for_timeout(250)
        g.evaluate(AWAY);g.wait_for_timeout(150);print('day: paused shown',g.locator('.tjpz').count(),end=' ');
        if g.locator('.tjpz').count():g.click('.tjpz');g.wait_for_timeout(400)
        print('still paused',g.locator('.tjpz:not(.tjbye)').count())
    b.close()
