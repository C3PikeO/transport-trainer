# plays the tutorial by tapping only what a player can see. tut.py W H tag
import sys
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':W,'height':H});er=[];n=[0]
    g.on('pageerror',lambda e:er.append(str(e)+(e.stack or '')[:300]));g.on('response',lambda r:er.append(f'{r.status} {r.url}') if r.status>=400 else None)
    g.add_init_script("localStorage.setItem('tt_job_snd','0')")
    g.goto('http://localhost:8811/index.html#job');g.wait_for_timeout(600)
    def shot(x,ms=700):g.wait_for_timeout(ms);n[0]+=1;g.screenshot(path=f'/tmp/rv/s/{tag}_{n[0]:02d}_{x}.png')
    def tap(s,**k):g.locator(s).first.click(timeout=5000,**k)
    def talk(pk):
        for _ in range(40):
            if g.locator('#tjtalk .tjopt').count():
                if not pk:return
                g.locator('#tjtalk .tjopt',has_text=pk.pop(0)).first.click();g.wait_for_timeout(500);continue
            if g.locator('#tjtalk [data-tj=endtalk]').count():tap('#tjtalk [data-tj=endtalk]');g.wait_for_timeout(100);return
            if g.locator('#tjtalk .tjtk').count():g.evaluate("document.querySelector('#tjtalk .tjcap,#tjtalk .tjfon').click()");g.wait_for_timeout(50)
            else:return
    tap('[data-tj=newweek],[data-tj=newask]');g.wait_for_timeout(300);print(er[:2],g.evaluate('__tj.TJ.ui.scr'));shot('caps',5200);tap('[data-tj=capsnext]');shot('text',900);[tap('#tjtalk .tjfon') for _ in range(5)];shot('text2',500);tap('[data-tj=endtalk]')
    shot('dark',900);tap('[data-tj=lights]');shot('flick',420);shot('hello',1200);talk(['pitch' if 0 else 'sit in the dark','Where do I start','Go on, then'])
    shot('hatch1');tap('[data-tj="go:hatch"]');shot('dave',900);tap('[data-tj="doc:tutA"]');shot('sheet');tap('#tjdoc .tjl');shot('wrong',500);tap('#tjdoc .tjl >> nth=3');shot('right');tap('#tjdoc .tjx');shot('back');tap('#tjpan .tjbk');shot('files');tap('[data-tj="go:cab"]');shot('file');tap('[data-tj="doc:tutB"]');g.wait_for_timeout(500);tap('#tjdoc .tjl >> nth=2');shot('insight',900);tap('[data-tj=insok]');shot('tell')
    if W<800:g.mouse.click(W/2,H*.3);g.wait_for_timeout(200);shot('nope',150)
    tap('[data-tj="go:hatch"]');g.wait_for_timeout(300);g.evaluate("document.querySelector('#tjtalk .tjcap').click()");shot('talk',400);talk(['sunglasses','About those keys','no gearbox']);shot('ah',300);talk(['Who are you']);shot('pass',1500);tap('[data-tj=passok]')
    for k in range(6):shot(f'r{k}',750);tap('[data-tj=tutnext]')
    shot('day',900);tap('[data-tj=daygo]');shot('start',900);print(g.evaluate("[__tj.TJ.ui.talk&&__tj.TJ.ui.talk.id+':'+__tj.TJ.ui.talk.nd,__tj.TJ.s.t,__tj.TJ.s.tut,JSON.stringify(__tj.TJ.s.open)]"));talk(['get started']);shot('desk');print(tag,'ERR',er[:4]);b.close()
