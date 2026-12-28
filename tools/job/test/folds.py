# every fold-out section and link in the game's sheets really opens when it's tapped, stays open while the game carries on, and is in view. folds.py W H tag [shots]
import sys
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];pics=len(sys.argv)>4;bad=[];n=0
def ok(m,c,x=''):
    if not c and m not in bad:bad.append(m);print('FAIL',m,str(x)[:300])
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':W,'height':H},has_touch=True,is_mobile=W<800);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]));J=g.evaluate
    g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1')")
    def fresh():
        g.goto('http://localhost:8811/index.html#job');g.reload();g.wait_for_timeout(900);J("()=>{const F=__tj.FD;Object.assign(F,{nm:'Kestrel',qn:40,stg:6,own:['03','09'],dr:['ron','shaz'],pa:null,cs:null});F.n.up=1;__tj.TJ.ui.over='';__tj.tjPaint()}")
    def act(a):J("a=>{const[x,...v]=a.split(':');__tj.fmClick(x,v.join(':'),document.body)}",a)
    def folds(where):
        global n
        L=g.locator('#tjlrn details, #tjover details' if not J("!!document.querySelector('#tjlrn .lrn')") else '#tjlrn details')
        for i in range(L.count()):
            d=L.nth(i);s=d.locator('summary').first;was=d.evaluate('d=>d.open');name=where+' / '+s.inner_text();s.tap();g.wait_for_timeout(450);n+=1
            ok('opens '+name,d.evaluate('d=>d.open')!=was)
            if was:s.tap();g.wait_for_timeout(350);ok('opens again '+name,d.evaluate('d=>d.open'))
            v=d.evaluate("d=>{const s=d.closest('.tjsh2').getBoundingClientRect(),m=d.children[1],r=m.getBoundingClientRect(),f=d.closest('.tjsh2').querySelector('.lrnf'),y=Math.min(s.bottom,innerHeight)-(f?f.offsetHeight:0);return [r.height,Math.min(r.bottom,y)-Math.max(r.top,s.top)]}")
            ok('something to read '+name,v[0]>20,v);ok('in view '+name,v[1]>=min(v[0],60)-4,v)
            g.wait_for_timeout(1500 if i==0 else 50);ok('stays open '+name,d.evaluate('d=>d.open'))
            if pics and i==0:g.screenshot(path=f'/tmp/rv/s/{tag}_{n}.png')
            s.tap();g.wait_for_timeout(200);ok('closes '+name,not d.evaluate('d=>d.open'))
    fresh()
    # the one he found: a course question with a lesson page behind it
    for k in range(6):
        act('fkquit');J("()=>{__tj.TJ.ui.over=''}");act('fround');g.wait_for_timeout(300);
        if not J("!!document.querySelector('[data-tj^=lrn]')"):J("()=>{const b=document.querySelector('[data-tj=fgo],[data-tj=fqgo]');b&&b.click()}")
        act('lrn');g.wait_for_timeout(300);folds('quick lesson '+str(k));act('lrnx');g.wait_for_timeout(300)
    # Paper 2: the list to the marks
    fresh();act('fpl');act('fpo:r2');folds('paper intro');act('fps:0');folds('paper home');act('fpq:0');folds('question');act('fpj:1');g.wait_for_timeout(200);folds('part')
    act('lrn');g.wait_for_timeout(300);folds('part lesson');act('lrnx');g.wait_for_timeout(300)
    J("()=>{const e=document.querySelector('#tjover #fpw');e.value='04:00 to 04:15 check\\n04:15 to 08:45 drive\\n08:45 to 09:30 break\\n09:30 to 11:00 drive';e.dispatchEvent(new Event('input',{bubbles:true}))}");g.tap('#fpw');g.keyboard.type(' x');ok('can type in the box',' x' in J("document.querySelector('#fpw').value"))
    act('fphand');act('fphand');act('fpj:1');g.wait_for_timeout(200);folds('marking')
    J("()=>{const c=__tj.FD.pa;c.q.forEach(q=>{q.d=1;q.m=1});c.qi=-1;c.j=-1;__tj.tjPaint()}");folds('result')
    # case files, every stage
    for s in range(1,7):
        fresh();J("s=>{__tj.FD.stg=s;__tj.TJ.ui.gt='st';__tj.TJ.ui.over='fgrow';__tj.tjPaint()}",s);r=J("()=>{const e=[...document.querySelectorAll('#tjover [data-tj^=gc]')][0];if(!e)return'';e.click();return e.dataset.tj}")
        if r:
            g.wait_for_timeout(300);folds('case '+str(s)+' start');J("()=>{const e=document.querySelector('#tjover .tjb.pri,#tjover button.pri');e&&e.click()}");g.wait_for_timeout(300);folds('case '+str(s))
    # "Open the whole lesson" goes there, and closing the lesson comes back to the same question
    fresh();ok('customer question',J("()=>{for(let i=0;i<60&&!(__tj.FX.vis&&__tj.FX.vis.q);i++)__tj.fm.fmVisit();return !!__tj.FX.vis}"));act('fq');g.wait_for_timeout(400);was=J("document.querySelector('#tjover').innerText");ok('question open',len(was)>30,was)
    act('lrn');g.wait_for_timeout(400);A=g.locator('#tjlrn a.fmles');ok('link in the quick lesson',A.count()==1)
    if A.count():
        h=A.get_attribute('href');A.tap();g.wait_for_timeout(700);ok('whole lesson opens',J('location.hash')==h and J("!document.querySelector('#v-session').hidden") and J("document.querySelector('#tj').hidden"),J('location.hash'))
        if pics:g.screenshot(path=f'/tmp/rv/s/{tag}_lesson.png')
        J("()=>lCloseT()") if False else J("()=>{const b=document.querySelector('#v-session #lx,#v-session [aria-label*=lose],#v-session .lclose');b?b.click():location.hash='job'}");g.wait_for_timeout(900);ok('back in the game',J('location.hash')=='#job',J('location.hash'));ok('same question',J("document.querySelector('#tjover').innerText")==was,J("document.querySelector('#tjover').innerText")[:200])
        act('lrn');g.wait_for_timeout(300);g.locator('#tjlrn a.fmles').tap();g.wait_for_timeout(500);J("location.hash='learn'");g.wait_for_timeout(300);J("location.hash='job'");g.wait_for_timeout(700);ok('forgotten after going elsewhere',J("!__tj.TJ.ui.over"),J("__tj.TJ.ui.over"))
    fresh();J("()=>{__tj.TJ.ui.gt='tp';__tj.TJ.ui.over='fgrow';__tj.tjPaint()}");A=g.locator('#tjover a[href^="#"]');ok('links in Topics',A.count()>0)
    if A.count():h=A.first.get_attribute('href');A.first.tap();g.wait_for_timeout(700);ok('a topic opens its page',J('location.hash')==h,(h,J('location.hash')))
    # every red number on the menu can be found inside the sheet it's on
    fresh();J("()=>{const F=__tj.FD,n=Date.now();F.stg=3;F.b=0;F.own=['03','09','02'];F.dr=['ron','shaz','kyle'];F.run=[{id:1,k:'crs',d:'ron',c:0,t0:n-9e4,end:n-1e3},{id:2,k:'crs',d:'shaz',c:0,t0:n,end:n+9e4},{id:3,k:'run',v:'09',n:'Norwich',p:500,t0:n-9e5,end:n-1e3}];F.rid=9;__tj.TJ.ui.over='';__tj.tjPaint()}");C=J("()=>{const c=__tj.GCR;return c[0][0]}")
    J("c=>{__tj.FD.run.forEach(r=>{if(r.k==='crs')r.c=c});__tj.tjPaint()}",C);ok('Set going says 2',J("document.querySelector('[data-tj=fgo] em').textContent")=='2')
    for t in('run','ws','owe'):
        act('fgo:'+t);g.wait_for_timeout(300);ok('2 things to collect on '+t,g.locator('#tjover [data-tj^=fcol]').count()==2);x=J("()=>{const s=document.querySelector('#tjover .tjsh2');return s.scrollWidth-s.clientWidth}");ok('fits',x<=1,x)
        if pics:g.screenshot(path=f'/tmp/rv/s/{tag}_go_{t}.png')
    g.locator('#tjover [data-tj="fcol:3"]').tap();g.wait_for_timeout(200);g.locator('#tjover [data-tj="fcol:1"]').tap();g.wait_for_timeout(300);ok('the exam opens','exam' in J("document.querySelector('#tjover').innerText").lower());J("()=>{const F=__tj.FD;F.run=F.run.filter(r=>r.id===2);__tj.TJ.ui.over='';__tj.tjPaint()}");ok('no number left',J("!document.querySelector('[data-tj=fgo] em')"))
    J("()=>{const F=__tj.FD;F.b=1e12;F.stg=5;__tj.tjPaint()}")
    for a in('fsheet','fgrow'):
        ok('number on '+a,J("a=>!!document.querySelector(`[data-tj=${a}] em`)",a));act(a);ok('a dot shows where, '+a,J("!!document.querySelector('#tjover .tjseg .nt')"));act('over') if False else J("()=>{__tj.TJ.ui.over='';__tj.tjPaint()}")
    print(W,H,'sections tapped',n,'ALL PASS' if not bad and not er else 'PROBLEMS',bad,'errors',er[:3]);b.close()
