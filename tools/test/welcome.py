# the welcome screen: opens on every launch, tap goes to the game, links and reloads keep their place. welcome.py W H tag [shots]. Server on 8811
import sys,json
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];pics=len(sys.argv)>4;bad=[];U='http://localhost:8811/'
FIRM={"v":2,"b":5000,"tot":5000,"stg":2,"dep":[],"nm":"Hussey Inc","own":["03","02","04"],"dr":["ron","bev","dean"],"l":{},"tier":0,"kit":{},"mul":1,"stars":3,"fin":{},"seen":{},"tbc":{},"g":0,"qn":12,"ng":5,"co":0,"n":{"up":3,"q":0,"ok":0,"tb":0,"sh":4,"ld":0}}
def ok(n,c,x=''):
    print(('ok   ' if c else 'FAIL ')+n,x);c or bad.append(n)
FIT="""()=>{const o=[],q=s=>[...document.querySelectorAll('#wel '+s)],R=e=>e.getBoundingClientRect();for(const e of q('.wl-t0,.wl-t1,.wl-t2,.wl-go,.wl-hi,.wl-st')){const r=R(e);if(r.left<-1||r.right>innerWidth+1||r.top<-1||r.bottom>innerHeight+1)o.push('off '+(e.className)+' '+[r.left,r.top,r.right,r.bottom].map(Math.round))}
const L=R(q('.wl-bo > img')[0]),T=R(q('.wl-t2')[0]),Z=R(q('.wl-t0')[0]),B=R(q('.wl-hi')[0]);if(L.right<innerWidth*.5||L.left<-innerWidth*.25)o.push('lorry '+Math.round(L.left)+' '+Math.round(L.right));const hit=(a,b,m)=>a.left<b.right-m&&b.left<a.right-m&&a.top<b.bottom-m&&b.top<a.bottom-m;if(hit(T,B,1))o.push('text on the logo');if(hit(L,T,L.height*.16))o.push('logo on the lorry');if(hit(L,B,L.height*.22))o.push('text on the lorry');const n=q('.wl-nm')[0],s=n.firstChild;if(s.scrollWidth>n.clientWidth+1)o.push('name too wide');q('img').forEach(i=>{if(!i.complete||!i.naturalWidth)o.push('missing '+i.src)});return o}"""
with sync_playwright() as p:
    b=p.chromium.launch()
    def page(firm=1,dev=2,ex=''):
        c=b.new_context(viewport={'width':W,'height':H},device_scale_factor=dev,has_touch=W<700);g=c.new_page();g.er=[];g.on('pageerror',lambda e:g.er.append(str(e)[:200]))
        g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1');"+ex);
        if firm:g.add_init_script("if(!localStorage.getItem('tt_job_firm'))localStorage.setItem('tt_job_firm',JSON.stringify(Object.assign(%s,{t:Date.now()})))"%json.dumps(FIRM))
        return g
    tap=lambda g,x,y:g.touchscreen.tap(x,y) if W<700 else g.mouse.click(x,y)
    on=lambda g:g.evaluate("!!document.getElementById('wel')")
    g=page()
    g.goto(U);g.wait_for_timeout(2600);ok('shows on opening',on(g));f=g.evaluate(FIT);ok('everything fits',not f,f);ok('says who you are','Hussey Inc' in g.inner_text('.wl-hi'))
    if pics:g.screenshot(path=f'/tmp/rv/s/wel_{tag}.png')
    tap(g,W*.5,H*.45);
    if pics:
        for i in range(5):g.wait_for_timeout(110);g.screenshot(path=f'/tmp/rv/s/wel_{tag}_o{i}.png')
    g.wait_for_timeout(1500);ok('tap anywhere opens the game',not on(g) and g.evaluate("location.hash")=='#job' and g.locator('.ydock').count()>0)
    ok('page can scroll again',g.evaluate("document.documentElement.style.overflow")=='')
    g.reload();g.wait_for_timeout(900);ok('a reload keeps your place, no welcome',not on(g) and g.evaluate("location.hash")=='#job')
    g.evaluate("location.hash='today'");g.wait_for_timeout(300);g.reload();g.wait_for_timeout(700);ok('reload on Home stays on Home',not on(g) and g.evaluate("location.hash")=='#today');ok('no errors',not g.er,g.er);g.close()
    for h in('#today','#job'):
        g=page();g.goto(U+h);g.wait_for_timeout(900);ok('opens the game from '+h,on(g) and g.evaluate("location.hash")=='#job');g.close()
    for h in('#learn/tm','#lesson/hours','#progress/data'):
        g=page();g.goto(U+h);g.wait_for_timeout(700);ok('a link goes straight to '+h,not on(g) and g.evaluate("location.hash")==h);g.close()
    g=page();g.goto(U);g.wait_for_timeout(1500);g.click('.wl-st');g.wait_for_timeout(700);ok('study app link',not on(g) and g.evaluate("location.hash")=='#today' and g.evaluate("document.querySelector('#tj')===null||document.querySelector('#tj').hidden"));ok('no errors',not g.er,g.er);g.close()
    g=page();g.goto(U);g.wait_for_timeout(1500);g.keyboard.press('Enter');g.wait_for_timeout(1500);ok('Enter plays',not on(g));g.close()
    g=page(0);g.goto(U);g.wait_for_timeout(2300);f=g.evaluate(FIT);ok('new player: fits',not f,f)
    if pics:g.screenshot(path=f'/tmp/rv/s/wel_{tag}_new.png')
    tap(g,W*.5,H*.45);g.wait_for_timeout(2000);ok('new player: straight into the first shift',g.locator('.qkc').count()>0);ok('no errors',not g.er,g.er);g.close()
    # tapped before the app has loaded
    g=page(1,1,"new MutationObserver((m,o)=>{const b=document.querySelector('.wl-go');if(b&&window.__wel){o.disconnect();window.__early=!window.__trt;b.click();window.__cls=document.getElementById('wel').className}}).observe(document,{childList:true,subtree:true});");g.goto(U);g.wait_for_timeout(3500);e=g.evaluate("[window.__early,window.__cls]");ok('a tap while it loads is remembered',e[0] and 'wait' in e[1] and not on(g) and g.evaluate("location.hash")=='#job',e);g.close()
    for nm in('A1','Mitchell Hussey Transport','Wolverhampton','X'*22):
        g=page(1,1,"localStorage.setItem('tt_job_firm',JSON.stringify(Object.assign(%s,{nm:%s,t:Date.now()})));"%(json.dumps(FIRM),json.dumps(nm)));g.goto(U);g.wait_for_timeout(1700);f=g.evaluate(FIT);ok('name fits: '+nm,not f,f)
        if pics:g.screenshot(path=f'/tmp/rv/s/wel_{tag}_n{len(nm)}.png')
        g.close()
    b.close()
print(W,H,'ALL PASS' if not bad else 'FAIL '+str(bad))
