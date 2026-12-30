# Plate it up by dragging, with real touches: onto its space, back to the tray, off the lorry, over a tab to turn it; and the lesson button. drag.py W H tag (GL=1 for 3D)
import sys,os
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];GL=os.environ.get('GL')
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] if GL else []);c=b.new_context(viewport={'width':W,'height':H},device_scale_factor=2 if GL and W<900 else 1,has_touch=W<900);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.add_init_script("localStorage.setItem('tt_job_snd','0');"+("" if GL else "localStorage.setItem('tt_job_no3d','1')"))
    g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(2500 if GL else 900)
    J=g.evaluate;J("()=>{const F=__tj.FD;Object.assign(F,{nm:'Hussey Inc',co:3,b:5e4,qn:9,ng:9});F.n.sh=9;F.n.up=1;F.opn={all:1};for(const k in __tj.kit.GBD)F.bd[k]=1;__tj.TJ.ui.over='';__tj.tjPaint()}")
    J("()=>__tj.hg.open('sign',1)");g.wait_for_timeout(5000 if GL else 400);bad=[]
    def ok(n,x,i=''):
        if not x:bad.append(n);print('BAD',n,i)
    mid=lambda s:J("s=>{const r=document.querySelector(s).getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,r.width]}",s)
    cdp=c.new_cdp_session(g) if W<900 else None
    def drag(a,z,shot='',dy=0,hold=None):
        n=14
        def at(t,x,y):
            if cdp:cdp.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[] if t=='touchEnd' else [{'x':x,'y':y}]})
            else:{'touchStart':lambda:(g.mouse.move(x,y),g.mouse.down()),'touchMove':lambda:g.mouse.move(x,y),'touchEnd':lambda:g.mouse.up()}[t]()
        at('touchStart',*a)
        for i in range(1,n+1):at('touchMove',a[0]+(z[0]-a[0])*i/n,a[1]+(z[1]-a[1])*i/n+dy*i/n);g.wait_for_timeout(16)
        if hold:g.wait_for_timeout(hold)
        if shot:g.screenshot(path=f'/tmp/rv/s/{tag}_{shot}.png')
        return lambda x=z[0],y=z[1]+dy:(at('touchMove',x,y),at('touchEnd',x,y),g.wait_for_timeout(350))
    up=34 if cdp else 0;g.screenshot(path=f'/tmp/rv/s/{tag}_0.png')
    on=lambda:J("()=>{const x=__tj.hg.cur().x;return [x.w,Object.fromEntries(Object.entries(x.on).map(e=>[e[0],e[1].t==='plate'?'P'+e[1].n:e[1].c]))]}")
    drag(mid('#tjhg .hpt button')[:2],mid('#tjhg .hps.pl')[:2],'1',up)();ok('plate on the front',on()==['f',{'fp':'P'}],on())
    # a diamond on a plate space goes to the diamond space; dropped on the tray it goes back
    d='#tjhg .hpt button:nth-child(3)';drag(mid(d)[:2],mid('#tjhg .hpt')[:2],'',0)();ok('dropped in the tray: nothing',len(on()[1])==1,on())
    drag(mid(d)[:2],mid('#tjhg .hps.pl')[:2],'',up)();ok('diamond to its own space','fa' in on()[1] and on()[1]['fp']=='P',on())
    # off again
    drag(mid('#tjhg .hps[data-s=fa]')[:2],mid('#tjhg .hpt')[:2])();ok('dragged off',on()[1]=={'fp':'P'},on())
    # over a tab turns the lorry, then on
    z=mid('#tjhg .hpb .tjseg button:nth-child(3)');f=drag(mid('#tjhg .hpt button')[:2],z[:2],hold=1600 if GL else 500);g.wait_for_timeout(300);t=mid('#tjhg .hps.pl');f(t[0],t[1]+up);ok('turned and dropped on the back',on()==['b',{'fp':'P','bp':'P'}],on())
    g.screenshot(path=f'/tmp/rv/s/{tag}_2.png');g.wait_for_timeout(500);g.click('#tjhg .hpt button:nth-child(1)');ok('tapping still works',on()[1]=={'fp':'P'},on());g.click('#tjhg .hpt button:nth-child(1)')
    vis=J("()=>[...document.querySelectorAll('#tjhg [data-tj=hgl]')].filter(e=>e.offsetWidth).map(e=>e.innerText)");print(vis)
    J("()=>[...document.querySelectorAll('#tjhg [data-tj=hgl]')].filter(e=>e.offsetWidth).pop().click()");g.wait_for_timeout(400);g.screenshot(path=f'/tmp/rv/s/{tag}_3.png');ok('lesson',J("()=>!!document.querySelector('#tjlrn h2')"));print(J("()=>document.querySelector('#tjlrn').innerText.slice(0,300)"))
    print(W,H,'BAD' if bad else 'OK',bad,er[:3]);b.close()
