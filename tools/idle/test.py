# The Yard, checked in a real browser: python3 tools/idle/test.py W H   (server on 8811)
import sys,json
from playwright.sync_api import sync_playwright
W,H=int(sys.argv[1]),int(sys.argv[2]);bad=[]
def ok(n,c,x=''):
    print('ok  ' if c else 'FAIL',n,'' if c else str(x)[:300])
    if not c:bad.append(n)
def tap(g,sel,last=0):
    # taps the middle of the thing, as a finger would; says so if something else is in the way
    r=g.evaluate('''([q,last])=>{const L=[...document.querySelectorAll(q)].filter(e=>e.getBoundingClientRect().width&&!e.closest('[hidden]'));for(const e of last?L.reverse():L){const b=(e.matches('.call')?e.firstElementChild:e).getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2,h=document.elementFromPoint(x,y);if(h&&(e===h||e.contains(h)))return[x,y]}return L.length?['covered',(document.elementFromPoint(L[0].getBoundingClientRect().left+20,L[0].getBoundingClientRect().top+20)||{}).className]:0}''',[sel,last])
    if not r:return 0
    if r[0]=='covered':return r
    g.mouse.click(r[0],r[1]);return 1
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':W,'height':H},has_touch=True);er=[]
    def page(stop=True):
        g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)[:300]));g.on('console',lambda m:er.append(m.text[:200]) if m.type=='error' else 0);g.on('response',lambda r:er.append(f'{r.status} {r.url}') if r.status>=400 else 0)
        g.goto('http://localhost:8811/idle/');g.wait_for_function('window.__yard',timeout=60000)
        if stop:g.evaluate('__yard.stop()');g.wait_for_timeout(700)
        return g
    run=lambda g,t:g.evaluate('t=>{for(let i=0;i<t*10;i++)__yard.step(.1);__yard.Y.look(9);__yard.tock(0)}',t)
    S=lambda g,x:g.evaluate('()=>{const y=__yard,s=y.s;return '+x+'}')
    # by hand, only tapping what's on the screen, for the first few minutes
    g=page();g.click('[data-a=start]');t=0;log=[]
    cov={}
    while t<260:
        did=0
        for sel in['.ans button:not(:disabled)','[data-a=cardok]','.vis','.goal.ok','.call']:
            r=tap(g,sel)
            if r==1:did=1;break
            if r:cov[sel+' '+str(r[1])]=cov.get(sel+' '+str(r[1]),0)+1
        if not did and tap(g,'.nav button:has(em)')==1:
            g.wait_for_timeout(350);did=tap(g,'#sheet .btn:not(.off):not(.w)')==1;tap(g,'#sheet .x')
        if not did:
            r=tap(g,'.up.ok',1)
            if r and r!=1:cov['up '+str(r[1])]=cov.get('up '+str(r[1]),0)+1
        run(g,1.4);t+=1.4
    print('covered now and then:',cov)
    st=S(g,"({l:s.r.map(r=>r.l),d:s.r.map(r=>r.d),goal:s.goal,tier:s.tier,star:s.stars,c:s.cash})");print('after',round(t),'s of play:',st)
    ok('has got going',st['l'][1]>0 and st['l'][2]>0 and st['goal']>=6,st)
    # close the app and open it again
    g.evaluate("()=>{const s=__yard.s;s.boost=0;window.dispatchEvent(new Event('pagehide'))}");a=S(g,"[s.cash,s.r.map(r=>r.l).join(),s.goal,s.stars]");g.close();g=page();z=S(g,"[s.cash,s.r.map(r=>r.l).join(),s.goal,s.stars]");ok('reopening keeps everything',a[1:]==z[1:] and z[0]>=a[0],(a,z));ok('no welcome card after a few seconds',g.locator('.hero').count()==0)
    # away for 3 hours
    def aw(h):
        g.evaluate("h=>{window.dispatchEvent(new Event('pagehide'));const s=JSON.parse(localStorage.tt_yard);s.last=Date.now()-h*36e5;localStorage.tt_yard=JSON.stringify(s);window.__keep=JSON.stringify(s)}",h);k=g.evaluate('__keep');g.goto('about:blank');g.close();n=c.new_page();n.on('pageerror',lambda e:er.append(str(e)[:300]));n.goto('http://localhost:8811/manifest.webmanifest');n.evaluate("k=>{localStorage.tt_yard=k}",k);n.close();return page()
    g.evaluate("()=>{const s=__yard.s;s.mick=1;s.r.forEach(r=>{r.due=0})}");g=aw(3);tx=g.locator('.hero').inner_text() if g.locator('.hero').count() else '';ok('3 hours away: paid for 2','2 h 0 min' in tx and 'Priya' in tx,tx);c0=S(g,'s.cash');pend=S(g,'s.pend');tap(g,'[data-a=home]');ok('collected in full',abs(S(g,'s.cash')-c0-pend)<1+pend*.01,(c0,pend));ok('only once',S(g,'s.pend')==0)
    g=aw(3);tot=S(g,'s.pend');g.close();g=page();ok('closing before collecting loses nothing',S(g,'s.pend')>=tot*.99 and g.locator('.hero').count()==1 or S(g,'s.cash')>=tot,(tot,S(g,'s.pend')))
    if g.locator('[data-a=home]').count():tap(g,'[data-a=home]')
    g.evaluate("()=>{const s=__yard.s;s.priya=1}");g=aw(30);tx=g.locator('.hero').inner_text();ok('30 hours away with Priya: paid for 10','10 h 0 min' in tx,tx);tap(g,'[data-a=home]')
    g.evaluate("()=>{const s=__yard.s;s.mick=0;s.r.forEach(r=>{r.fit=60})}");g=aw(1);tx=g.locator('.hero').inner_text();ok('without Mick they park up when the inspection runs out','parked up' in tx,tx);tap(g,'[data-a=home]');run(g,.1);ok('and ask to be inspected',g.locator('.call.insp:not([hidden])').count()>0);n0=S(g,'s.n.insp');tap(g,'.call.insp');ok('inspection works',S(g,'s.n.insp')==n0+1)
    # the whole way up, then sell
    g.evaluate("()=>{const y=__yard,s=y.s;s.cash=1e9;s.mick=1;s.r.forEach(r=>{r.due=0;r.fit=100});y.A.shut()}")
    for k in range(2):
        g.click('[data-a=yard]')
        if g.locator('[data-a=pave]').count():g.click('[data-a=pave]');run(g,1)
        else:g.click('#sheet .x')
    ok('proper depot',S(g,'s.tier')==2);
    for i in range(3,6):
        if not S(g,f's.r[{i}].l'):g.evaluate('()=>__yard.tock(0)');g.click(f'[data-up="{i}"]');run(g,.5)
    ok('six bays open',S(g,'s.r.every(r=>r.l)'));run(g,30);m=S(g,'s.mult');g.click('[data-a=yard]');g.click('[data-a=sell]');ok('asks before selling',S(g,'s.site')==0);g.click('[data-a=sell]');run(g,1);ok('sold up',S(g,'s.site')==1 and S(g,'s.mult')>m and S(g,'s.tier')==0 and S(g,'s.r[0].d')==1,S(g,'[s.site,s.mult,s.tier]'))
    # settings
    g.click('[data-a=set]');g.click('[data-a="score:4"]');ok('score',S(g,'s.score')==4 and 'Played' in S(g,'y.report()'));g.click('#sheet .x')
    # nothing off the screen or cut off
    r=g.evaluate("()=>[...document.querySelectorAll('#hud *,#dock button,#dock span,.up span')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.right>innerWidth+1||r.left<-1||(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline'))}).map(e=>e.className+':'+e.textContent.slice(0,30))");ok('nothing cut off',not r,r)
    # random taps
    g.evaluate("""()=>{let x=77;const R=()=>(x=(x*16807)%2147483647)/2147483647;const y=__yard;for(let i=0;i<2500;i++){const L=[...document.querySelectorAll('[data-a],[data-up],[data-call],[data-ans]')].filter(e=>e.getBoundingClientRect().width&&!/^(share|wipe|in)/.test(e.dataset.a||''));const e=L[Math.floor(R()*L.length)];e&&e.click();if(R()<.5)y.step(R()*3);if(i%50===0){y.Y.look(1);y.tock(.05)}if(R()<.01)y.s.cash+=y.s.life+1e4;if(R()<.004)y.back(4000)}}""")
    s=S(g,"({c:s.cash,l:s.r.map(r=>r.l),site:s.site,bad:!isFinite(s.cash)||s.r.some(r=>!isFinite(r.p)||!isFinite(r.fit)),mem:y.Y.r.info.memory})");ok('2,500 random taps',not s['bad'],s);print(s)
    # real time, untouched
    g.close();g=page(False);g.wait_for_timeout(5000);ok('runs by itself',S(g,'s.t')>0);print('errors',er[:5]);b.close()
print(W,H,'ALL PASS' if not bad and not er else 'PROBLEMS',bad)
