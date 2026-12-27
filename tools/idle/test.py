# The Yard, checked in a real browser: python3 tools/idle/test.py W H   (server on 8811)
import sys,json
from playwright.sync_api import sync_playwright
W,H=int(sys.argv[1]),int(sys.argv[2]);bad=[]
def ok(n,c,x=''):
    print('ok  ' if c else 'FAIL',n,'' if c else str(x)[:300])
    if not c:bad.append(n)
def tap(g,sel,last=0):
    # taps the middle of the thing, as a finger would; says so if something else is in the way
    r=g.evaluate('''([q,last])=>{document.getAnimations().forEach(a=>{if(a.effect&&a.effect.getTiming().iterations!==Infinity&&/vin|upp|fd|pp|pop/.test(a.animationName||''))a.finish()});const L=[...document.querySelectorAll(q)].filter(e=>e.getBoundingClientRect().width&&!e.closest('[hidden]'));for(const e of last?L.reverse():L){if(e.closest('.sb,.cd'))e.scrollIntoView({block:'center'});const b=(e.matches('.call')?e.firstElementChild:e).getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2,h=document.elementFromPoint(x,y);if(h&&(e===h||e.contains(h)))return[x,y]}return L.length?['covered',(document.elementFromPoint(L[0].getBoundingClientRect().left+20,L[0].getBoundingClientRect().top+20)||{}).className]:0}''',[sel,last])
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
    g=page();g.click('[data-a=start]');t=0;log=[];nb={'taps':0,'hit':0}
    cov={}
    while t<330:
        did=0
        bx=g.evaluate('__yard.vis&&__yard.vis.bx?__yard.boxAt()[0]:0')
        if bx and g.evaluate("p=>{const e=document.elementFromPoint(p[0],p[1]);return!!e&&e.id==='cv'}",bx):
            n0=g.evaluate('__yard.vis.n');g.mouse.click(bx[0],bx[1]);nb['taps']+=1;v=g.evaluate('__yard.vis?__yard.vis.n:99');nb['hit']+=v>n0;run(g,.5);t+=.5;continue
        for sel in['.ans button:not(:disabled)','[data-a=qz]','[data-a=cardok]','.vis:not(:has(img[src*=dean])),.vis.stop','.goal.ok','.call']:
            r=tap(g,sel)
            if r==1:did=1;break
            if r:cov[sel+' '+str(r[1])]=cov.get(sel+' '+str(r[1]),0)+1
        if not did and tap(g,'.nav button:has(em)')==1:
            g.wait_for_timeout(350);did=tap(g,'#sheet .btn:not(.off):not(.w)')==1;g.wait_for_timeout(80);tap(g,'#sheet [data-a^=goc]');g.wait_for_timeout(80);tap(g,'#sheet .x')
        if not did:
            r=tap(g,'.up.ok',1)
            if r and r!=1:cov['up '+str(r[1])]=cov.get('up '+str(r[1]),0)+1
        run(g,1.4);t+=1.4
    print('covered now and then:',cov,'boxes',nb);ok('boxes on the ground can be tapped',nb['hit']>=5,nb);ok('trouble turned up and got sorted',S(g,'s.n.tb')>0)
    st=S(g,"({l:s.r.map(r=>r.l),d:s.r.map(r=>r.d),goal:s.goal,tier:s.tier,star:s.stars,c:s.cash,con:s.n.con,out:!!s.con})");print('after',round(t),'s of play:',st)
    ok('has got going',st['l'][1]>0 and st['l'][2]>0 and st['goal']>=6,st)
    g.evaluate("()=>{const y=__yard,s=y.s;y.reset();s.tb=null;s.trT=1e9;s.slow=null;s.r.forEach(r=>{r.off=0;r.bk=0})}")
    # close the app and open it again
    g.evaluate("()=>{const s=__yard.s;s.boost=0;window.dispatchEvent(new Event('pagehide'))}");a=S(g,"[s.cash,s.r.map(r=>r.l).join(),s.goal,s.stars]");g.close();g=page();z=S(g,"[s.cash,s.r.map(r=>r.l).join(),s.goal,s.stars]");ok('reopening keeps everything',a[1:]==z[1:] and z[0]>=a[0],(a,z));ok('no welcome card after a few seconds',g.locator('.hero').count()==0)
    # away for 3 hours
    def aw(h):
        g.evaluate("h=>{window.dispatchEvent(new Event('pagehide'));const s=JSON.parse(localStorage.tt_yard);s.last=Date.now()-h*36e5;localStorage.tt_yard=JSON.stringify(s);window.__keep=JSON.stringify(s)}",h);k=g.evaluate('__keep');g.goto('about:blank');g.close();n=c.new_page();n.on('pageerror',lambda e:er.append(str(e)[:300]));n.goto('http://localhost:8811/manifest.webmanifest');n.evaluate("k=>{localStorage.tt_yard=k}",k);n.close();return page()
    g.evaluate("()=>{const s=__yard.s;s.mick=1;s.priya=0;s.r.forEach(r=>{r.due=0})}");g=aw(3);tx=g.locator('.hero').inner_text() if g.locator('.hero').count() else '';ok('3 hours away: paid for 2','2 h 0 min' in tx and 'Priya' in tx,tx);c0=S(g,'s.cash');pend=S(g,'s.pend');tap(g,'[data-a=home]');ok('collected in full',abs(S(g,'s.cash')-c0-pend)<1+pend*.01,(c0,pend));ok('only once',S(g,'s.pend')==0)
    g=aw(3);tot=S(g,'s.pend');g.close();g=page();ok('closing before collecting loses nothing',S(g,'s.pend')>=tot*.99 and g.locator('.hero').count()==1 or S(g,'s.cash')>=tot,(tot,S(g,'s.pend')))
    if g.locator('[data-a=home]').count():tap(g,'[data-a=home]')
    g.evaluate("()=>{const s=__yard.s;s.priya=1}");g=aw(30);tx=g.locator('.hero').inner_text();ok('30 hours away with Priya: paid for 10','10 h 0 min' in tx,tx);tap(g,'[data-a=home]')
    g.evaluate("()=>{const s=__yard.s;s.mick=0;s.r.forEach(r=>{r.fit=60})}");g=aw(1);tx=g.locator('.hero').inner_text();ok('without Mick they park up when the inspection runs out','parked up' in tx,tx);tap(g,'[data-a=home]');run(g,.1);ok('and ask to be inspected',g.locator('.call.insp:not([hidden])').count()>0);n0=S(g,'s.n.insp');tap(g,'.call.insp');ok('inspection works',S(g,'s.n.insp')==n0+1)
    # drivers
    g.evaluate("()=>{const y=__yard,s=y.s;s.mick=1;s.con=null;s.night=null;s.tier=1;s.bench=[6];s.r.forEach((r,i)=>{r.con=0;r.due=0;r.off=0;r.bk=0;r.h=0;r.fit=100;r.w=i;if(i<4){r.l=r.l||5;r.d=1}else{r.d=0}});y.world();for(let i=0;i<6;i++)y.upd(i);y.tock(.2)}")
    ok('Kyle can\'t take an artic',"artics" in g.evaluate('__yard.G.swapOk(__yard.s,0,3)'))
    tap(g,'.nav [data-a=team]');g.wait_for_timeout(350);tap(g,'[data-a="swap:0"]');g.wait_for_timeout(120);tap(g,'[data-a="swapto:2"]');ok('swapping drivers',S(g,'[s.r[0].w,s.r[2].w]')==[2,0]);g.evaluate("()=>{const G=__yard.G,s=__yard.s;G.swap(s,1,6)}");ok('spare driver comes in',S(g,'[s.r[1].w,s.bench]')==[6,[1]]);tap(g,'#sheet .x');run(g,1)
    ok('a quick driver is quicker',g.evaluate("()=>{const s=__yard.s,G=__yard.G;const a=G.runT(s,2);G.swap(s,0,1);const b=G.runT(s,2);G.swap(s,1,0);return a<b}"))
    # a contract from start to finish, closing the app in the middle and at the stop
    g.evaluate("()=>{const s=__yard.s;s.bdT=0;s.bd=null;s.bdDay='x';__yard.tock(.2);__yard.tock(.2)}");ok('three jobs on offer',S(g,'s.bd&&s.bd.length')==3);ok('one pays double on a new day',S(g,'s.bd.filter(o=>o.g).length')==1)
    g.evaluate("()=>{const s=__yard.s;s.bd=[{k:'risky',l:3,cu:1,to:'Glasgow',g:0}];const r=Math.random;Math.random=()=>.01;__yard.G.take(s,0,1);Math.random=r}");run(g,38);ok('sets off after the run it was on',S(g,'s.r[1].con')==1 and S(g,'s.con.wait')==0);c1=S(g,'s.n.con')
    g.evaluate("window.dispatchEvent(new Event('pagehide'))");p0=S(g,'s.con.p');g.close();g=page();ok('job carries on after closing',S(g,'s.con.p')>=p0,(p0,S(g,'s.con&&s.con.p')))
    run(g,40);ok('DVSA stop waits for you',S(g,'s.con.hold')==1 and g.locator('.vis.stop').count()==1);pp=S(g,'s.con.p');run(g,30);ok('and the clock stops',S(g,'s.con.p')==pp)
    g=aw(1);
    if g.locator('[data-a=home]').count():tap(g,'[data-a=home]')
    run(g,.3);ok('still stopped after an hour away',S(g,'s.con.hold')==1 and g.locator('.vis.stop').count()==1);v0=S(g,'s.con.v')
    tap(g,'.vis');g.wait_for_timeout(450);g.evaluate("()=>{const c=__yard.s,b=[...document.querySelectorAll('.ans button')];b[0].click()}");v1=S(g,'s.con.v');ok('the answer changes the pay',abs(v1/v0-1.1)<.01 or abs(v1/v0-.5)<.01,(v0,v1));tap(g,'[data-a=cardok]');g.evaluate("()=>{__yard.s.con.st=[]}");c0=S(g,'s.cash');run(g,150);ok('job finishes and pays',S(g,'s.con')==None and S(g,'s.n.con')==c1+1 and S(g,'s.r[1].con')==0 and S(g,'s.cash')>c0+v1*.9);run(g,25);ok('back on its normal run',S(g,'s.r[1].on||s.r[1].bk>0')in(1,True))
    # rush: a slow driver is late
    r=g.evaluate("()=>{const s=__yard.s,G=__yard.G,o={k:'rush',l:0,cu:2,to:'Leeds',g:0};s.r[0].w=1;s.bench=[0];const a=G.est(s,o,0).late;s.r[0].w=0;s.bench=[1];return[a,G.est(s,o,0).late]}");ok('Ron would be late, Kyle wouldn\'t',r==[True,False],r)
    # overnight
    g.evaluate("()=>{const s=__yard.s;s.night=null;__yard.G.nightGo(s,3)}");run(g,48);ok('overnight lorry has gone',S(g,'s.r[3].con')==2 and S(g,'y.Y.v[3].away'),S(g,'s.night'));nv=S(g,'s.night.v')
    g.evaluate("()=>{__yard.s.night.end-=7*36e5}");g=aw(7);
    if g.locator('[data-a=home]').count():tap(g,'[data-a=home]')
    run(g,1);tap(g,'.nav [data-a=jobs]');g.wait_for_timeout(350);c0=S(g,'s.cash');hs=g.evaluate("document.querySelector('#sheet').innerText");tr=tap(g,'[data-a=nightget]');ok('overnight money collected once',S(g,'s.cash')>=c0+nv*.99 and S(g,'s.night')==None and S(g,'s.r[3].con')==0,(tr,c0,nv,S(g,'[s.cash,s.night,s.r[3].con]'),hs));tap(g,'#sheet .x')
    # every kind of trouble, every answer
    g.evaluate("()=>{const y=__yard,s=y.s;s.trT=1e9;s.evT=1e9;s.bdT=1e9;s.bdDay=(d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate())(new Date());s.bd=null;s.con=null;s.night=null;s.tier=1;s.cash=1e6;s.r.forEach((r,i)=>{r.con=0;r.due=0;r.off=0;r.bk=0;r.on=0;r.l=i<5?Math.max(r.l,5):0;r.d=i<5?1:0;r.w=i});s.bench=[];y.world();y.tock(.2)}")
    fails=[];cut=[];n=0
    K=g.evaluate("()=>{const s=__yard.s;return ['brk','bridge','snow','wind','sick','spill','road','theft'].map(k=>[k,__yard.TRB[k].v.length])}")
    for k,vn in K:
        for v in range(vn):
            for a in range(3):
                g.evaluate("([k,v])=>{const y=__yard,s=y.s;y.reset();s.slow=null;s.r.forEach(r=>{r.off=0;r.bk=0;r.on=0;r.p=0});y.Y.sched=[];s.tbc[k]=v;const o=Math.random;Math.random=()=>.6;y.G.trStart(s,k);Math.random=o;s.tb.v=v}",[k,v]);run(g,.3)
                if g.locator('.vis.stop').count()!=1:fails.append((k,v,a,'no visitor'));continue
                if tap(g,'.vis.stop')!=1:fails.append((k,v,a,'visitor covered'));continue
                g.wait_for_timeout(60);tx=g.locator('.cd').inner_text()
                if '{' in tx or 'undefined' in tx or 'NaN' in tx:fails.append((k,v,a,tx))
                g.evaluate("a=>document.querySelectorAll('.ans button')[a].click()",a);tx=g.locator('#vd').inner_text()
                if len(tx)<30 or '{' in tx or 'undefined' in tx or 'NaN' in tx:fails.append((k,v,a,tx))
                r=g.evaluate("()=>[...document.querySelectorAll('.cd button,.cd h3,.cd p,.cd small')].some(e=>e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline')")
                if r:cut.append((k,v))
                if tap(g,'[data-a=cardok]')!=1:fails.append((k,v,a,'button covered'))
                n+=1;g.evaluate('__yard.s.trT=1e9;__yard.s.evT=1e9');run(g,180)
                if S(g,'s.tb') or S(g,'s.slow') or S(g,'s.r.some(r=>r.off)') or S(g,'s.cash<0'):fails.append((k,v,a,'not cleared',S(g,'[s.tb,s.slow,s.r.map(r=>r.off),s.cash]')))
    ok(f'every incident and answer works ({n})',not fails,fails[:4]);ok('no incident text cut off',not cut,cut)
    # closing the app in the middle of trouble
    g.evaluate("()=>{const y=__yard,s=y.s;y.reset();s.r.forEach(r=>{r.off=0;r.bk=0;r.on=0});y.Y.sched=[];y.G.trStart(s,'brk')}");run(g,.3);i=S(g,'s.tb.i');g=aw(1)
    if g.locator('[data-a=home]').count():tap(g,'[data-a=home]')
    run(g,.5);ok('trouble waits for you after an hour away',S(g,'s.tb&&s.tb.i')==i and S(g,f's.r[{i}].off')==-1 and g.locator('.vis.stop').count()==1)
    ok('yard shows it',g.evaluate(f'__yard.Y.v[{i}].mk')=='brk')
    g.evaluate("()=>{const y=__yard,s=y.s;y.reset();s.tb=null;s.trT=1e9;s.r.forEach(r=>{r.off=0})}")
    # the score, a DVSA visit and a public inquiry
    g.evaluate("()=>{const s=__yard.s;s.oc=0;__yard.G.score(s,30,'test');s.trT=0}");run(g,.5);ok('red score brings DVSA to the yard',S(g,'s.tb&&s.tb.k')=='visit' and g.evaluate('!!__yard.Y.props.dvsa'));
    def quiz(right):
        run(g,.3);g.wait_for_timeout(80);t1=tap(g,'.vis.stop');g.wait_for_timeout(80);t2=tap(g,'[data-a=qz]')
        if t1!=1 or t2!=1:print('quiz',t1,t2,g.locator('#side').inner_html()[:200],g.locator('#over').inner_text()[:200])
        for q in range(3):
            g.wait_for_timeout(40);g.evaluate("([q,r])=>{const c=__yard.card;const j=c.A.findIndex(a=>!!a[1]===(q<r));document.querySelectorAll('.ans button')[j].click()}",[q,right]);tap(g,'[data-a=cardok]')
        tx=g.locator('.cd').inner_text();tap(g,'[data-a=cardok]');run(g,.3);return tx
    tx=quiz(1);ok('failing it goes to the commissioner',S(g,'s.pi')==1 and 'Commissioner' in tx,tx);g.evaluate("()=>{const s=__yard.s;s.trT=0;__yard.reset();s.r.forEach(r=>{r.bk=0})}");run(g,.5);ok('public inquiry follows',S(g,'s.tb&&s.tb.k')=='inq')
    tx=quiz(1);ok('lorries come off the licence',S(g,"s.r.filter(r=>r.ow==='inq'&&r.off>0).length")>=1 and 'off your licence' in tx,tx);g.evaluate('__yard.s.trT=1e9');run(g,280);ok('and come back',S(g,'s.r.every(r=>!r.off)') and S(g,'__yard.G.band(s)')<2)
    g.evaluate("()=>{const s=__yard.s;__yard.reset();s.evT=1e9;s.oc=30;s.trT=0;s.vis=1;s.pi=0}");run(g,.5);tx=quiz(3);ok('passing a visit brings the score down',S(g,'s.oc')<11 and S(g,'s.pi')==0,tx)
    # kit stops it
    g.evaluate("()=>{const s=__yard.s;s.cash=1e9;s.trT=1e9;__yard.open('yard')}");nk=g.locator('[data-a^="kit:"]').count()
    for k in['cover','grit','height','spill','fence']:tap(g,f'[data-a="kit:{k}"]')
    ok('kit can be bought',S(g,'Object.keys(s.kit).length')==5,nk);tap(g,'#sheet .x');ok('grit stops snow',g.evaluate("()=>{const r=__yard.G.trStart(__yard.s,'snow');return r.saved==='grit'&&!__yard.s.tb&&!__yard.s.slow}"))
    # breaks
    g.evaluate("()=>{const s=__yard.s;s.trT=1e9;s.r.forEach(r=>{r.h=0;r.bk=0})}");mx=0
    for k in range(60):run(g,2);mx=max(mx,S(g,'Math.max(...s.r.map(r=>r.h))'))
    ok('nobody drives past 4 and a half hours',mx<=100.01,mx)
    tap(g,'.ocr');ok('score page opens','OCRS' in g.locator('#sheet').inner_text());tap(g,'#sheet .x')
    # a save from the first version
    g.evaluate("()=>{const s=JSON.parse(JSON.stringify(__yard.s));['con','night','bd','bdT','bdDay','tr','bench','gv','oc','ol','kit','tb','trT','tbc','slow','vis','pi'].forEach(k=>delete s[k]);delete s.n.con;delete s.n.swap;s.r.forEach(r=>{delete r.w;delete r.T;delete r.con;delete r.h;delete r.bk;delete r.off});delete s.n.tb;s.goal=9;s.seen.look=1;s.last=Date.now();window.__keep=JSON.stringify(s)}");k=g.evaluate('__keep');g.goto('about:blank');g.close();n=c.new_page();n.goto('http://localhost:8811/manifest.webmanifest');n.evaluate("k=>{localStorage.tt_yard=k}",k);n.close();g=page();run(g,20);ok('old saves still work',S(g,'isFinite(s.oc)&&isFinite(s.trT)&&s.r.every(r=>isFinite(r.h+r.bk+r.off))') and S(g,'s.goal')==10 and S(g,'s.r.every((r,i)=>r.w===i)') and S(g,'isFinite(s.cash)'),S(g,'[s.goal,s.r.map(r=>r.w)]'))
    # the whole way up, then sell
    g.evaluate("()=>{const y=__yard,s=y.s;s.cash=1e9;s.mick=1;s.trT=1e9;s.evT=1e9;s.r.forEach(r=>{r.due=0;r.off=0;r.fit=100});y.reset()}")
    for k in range(2):
        g.click('[data-a=yard]')
        if g.locator('[data-a=pave]').count():g.click('[data-a=pave]');run(g,1)
        else:g.click('#sheet .x')
    ok('proper depot',S(g,'s.tier')==2);
    for i in range(3,6):
        if not S(g,f's.r[{i}].l'):g.evaluate('i=>{const y=__yard;y.Y.goto(i);y.Y.look(9);y.Y.look(9);y.tock(0)}',i);g.click(f'[data-up="{i}"]');run(g,.5)
    ok('six bays open',S(g,'s.r.every(r=>r.l)'));run(g,30);m=S(g,'s.mult');g.click('[data-a=yard]');g.click('[data-a=sell]');ok('asks before selling',S(g,'s.site')==0);g.click('[data-a=sell]');run(g,1);ok('drivers and contracts reset cleanly',S(g,'s.con')==None and S(g,'s.r.every(r=>!r.con)'));ok('sold up',S(g,'s.site')==1 and S(g,'s.mult')>m and S(g,'s.tier')==0 and S(g,'s.r[0].d')==1,S(g,'[s.site,s.mult,s.tier]'))
    # settings
    g.click('[data-a=set]');g.click('[data-a="score:4"]');ok('score',S(g,'s.score')==4 and 'Played' in S(g,'y.report()'));g.click('#sheet .x')
    # nothing off the screen or cut off
    r=g.evaluate("()=>[...document.querySelectorAll('#hud *,#dock button,#dock span,.up span')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.right>innerWidth+1||r.left<-1||(!e.matches('.ocr,.hl')&&e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline'))}).map(e=>e.className+':'+e.textContent.slice(0,30))");ok('nothing cut off',not r,r)
    # random taps
    g.evaluate("""()=>{let x=77;const R=()=>(x=(x*16807)%2147483647)/2147483647;const y=__yard;for(let i=0;i<2500;i++){const L=[...document.querySelectorAll('[data-a],[data-up],[data-call],[data-ans]')].filter(e=>e.getBoundingClientRect().width&&!/^(share|wipe|in|quit)/.test(e.dataset.a||''));const e=L[Math.floor(R()*L.length)];e&&e.click();if(R()<.5)y.step(R()*3);if(i%50===0){y.Y.look(1);y.tock(.05)}if(R()<.01)y.s.cash+=y.s.life+1e4;if(R()<.004)y.back(4000);if(R()<.02)y.s.trT=0;if(R()<.01)y.s.oc+=12}}""")
    s=S(g,"({c:s.cash,l:s.r.map(r=>r.l),site:s.site,bad:!isFinite(s.cash)||s.r.some((r,i)=>!isFinite(r.p)||!isFinite(r.fit)||(r.con===1&&(!s.con||s.con.i!==i))||(r.con===2&&(!s.night||s.night.i!==i))||(r.d&&!y.G.can(r.w,i)))||new Set(y.G.team(s)).size!==y.G.team(s).length,con:s.n.con,mem:y.Y.r.info.memory})");ok('2,500 random taps',not s['bad'],s);print(s)
    # real time, untouched
    g.close();g=page(False);g.wait_for_timeout(5000);ok('runs by itself',S(g,'s.t')>0);print('errors',er[:5]);b.close()
print(W,H,'ALL PASS' if not bad and not er else 'PROBLEMS',bad)
