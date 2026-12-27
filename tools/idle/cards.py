# opens every question on two phone sizes and answers it: python3 tools/idle/cards.py   (server on 8811)
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for W,H in[(320,568),(393,852)]:
        g=b.new_page(viewport={'width':W,'height':H});g.goto('http://localhost:8811/idle/');g.wait_for_function('window.__yard',timeout=60000);g.evaluate('__yard.stop()')
        print(W,g.evaluate("""()=>{const y=__yard,s=y.s,bad=[];s.seen.intro=1;const N=y.CARDS.length;for(let i=0;i<N;i++){y.reset();y.ask(i);const c=document.querySelector('.cd'),e=[...c.querySelectorAll('*')].filter(e=>e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline'&&!e.matches('.pic')).length;document.querySelectorAll('.ans button')[0].click();if(e||/undefined|NaN/.test(c.innerText)||c.scrollWidth>c.clientWidth)bad.push(y.CARDS[i][2]);y.A.cardok()}return[N+' questions','problems:',bad]}"""))
    b.close()
