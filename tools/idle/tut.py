# plays the start by only following the hand
import sys
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':W,'height':H},has_touch=True);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.goto('http://localhost:8811/idle/');g.wait_for_function('window.__yard',timeout=60000);g.evaluate('__yard.stop()');g.wait_for_timeout(700);g.click('[data-a=start]')
    n=0;seen=[];last='';t=0
    while t<240:
        g.evaluate("()=>{for(let i=0;i<8;i++)__yard.step(.1);__yard.Y.look(9);__yard.tock(0)}");t+=.8
        r=g.evaluate("()=>{const c=document.querySelector('.cb');if(!c)return null;const b=c.getBoundingClientRect(),h=document.querySelector('.hand');return{t:c.innerText.replace(/\\n/g,' '),off:b.left<0||b.top<0||b.right>innerWidth||b.bottom>innerHeight,h:!!h,step:__yard.s.tut}}")
        if r and r['t']!=last:
            last=r['t'];n+=1;g.wait_for_timeout(330);g.evaluate('__yard.tock(0)');g.screenshot(path=f'/tmp/idle/{tag}_{n:02d}.png');seen.append((round(t),r))
        if r and r['h']:
            # tap what the hand points at
            g.evaluate("""()=>{const y=__yard,s=y.s;if(s.tut<4){const e=y.TU[s.tut].at();const x=e&&(e.closest('button'));if(x)x.click()}else{const h=document.querySelector('.cb button');h&&s._w>6?(h.click(),s._w=0):s._w=(s._w||0)+1}}""")
        elif g.evaluate("__yard.s.tut")>=4:
            g.evaluate("()=>{const x=document.querySelector('.goal.ok')||document.querySelector('.cd [data-a=cardok]')||document.querySelector('.ans button:not(:disabled)')||[...document.querySelectorAll('.up.ok')].pop();x&&x.click();if(document.querySelector('#sheet .sh'))document.querySelector('#sheet .x').click()}")
        elif g.evaluate("!!document.querySelector('#sheet .sh')&&__yard.s.r[0].d>0"):g.click('#sheet .x')
    for x in seen:print(x)
    print('tut',g.evaluate('__yard.s.tut'),er);b.close()
