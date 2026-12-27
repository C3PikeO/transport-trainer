# opens every step of every first-Monday conversation and its three letters, and checks nothing spills off the screen. tour4.py W H tag [shots]
import sys
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];SH=len(sys.argv)>4
AUD=open('tools/job/test/tour.py').read().split('AUD="""')[1].split('"""')[0]
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':W,'height':H});er=[];n=c=0;first=0;tot=0
    g.on('pageerror',lambda e:er.append(str(e)+str(e.stack)[:300]))
    g.add_init_script("localStorage.setItem('tt_job_tut','1');localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1');localStorage.setItem('tt_job_relax','1')")
    g.goto('http://localhost:8811/index.html#job');g.wait_for_timeout(500);g.evaluate("(document.querySelector('[data-tj=new]')||document.querySelector('[data-tj=newweek]')).click()");g.wait_for_timeout(300);g.evaluate("__tj.TJ.ui.scr='play';__tj.TJ.ui.over='';for(const e of ['cm','h12','pmi07','fake'])__tj.tjEv(e,1)")
    for id in g.evaluate("Object.keys(__tj.TJT).filter(i=>!/^tut|voicemail/.test(i))"):
        for a in g.evaluate("id=>Object.keys(__tj.TJT[id].n)",id):
            g.evaluate("([id,a])=>{const J=__tj;window.__k=JSON.stringify(J.TJ.s);J.TJ.ui.pan='';J.TJ.ui.doc=null;J.TJ.ui.over='';J.TJ.ui.ins=[];J.tjTalk(id,a)}",[id,a])
            for _ in range(8):
                if g.evaluate("!__tj.TJ.ui.talk||!!__tj.TJ.ui.talk.done"):break
                g.evaluate("(document.querySelector('#tjtalk .tjcap')||{click(){}}).click()");g.wait_for_timeout(5)
            g.wait_for_timeout(30);x=g.evaluate(AUD);c+=1
            if x:print(tag,id,a,x)
            o=g.evaluate("[...document.querySelectorAll('#tjtalk .tjopt')].map(e=>+e.dataset.tj.split(':')[1])")
            if len(o)>1:tot+=1;first+=o[0]==0
            if SH and len(o)>1:n+=1;g.wait_for_timeout(200);g.screenshot(path=f'/tmp/rv/s/{tag}_{n:02d}_{id}_{a}.png')
            g.evaluate("()=>{const J=__tj;J.TJ.ui.talk=null;J.TJ.ui.ring=null;const s=J.TJ.s;for(const x in s)delete s[x];Object.assign(s,JSON.parse(window.__k));J.tjPaint()}")
    for m in ('nipdoc','kennet','dvsadoc'):
        g.evaluate("m=>{const J=__tj;J.TJ.ui.pan='tray';J.TJ.ui.doc={id:m};J.tjPaint()}",m);g.wait_for_timeout(260);x=g.evaluate(AUD);c+=1
        if x:print(tag,m,x)
        if SH:n+=1;g.screenshot(path=f'/tmp/rv/s/{tag}_{n:02d}_{m}.png')
    print(tag,'checked',c,'first-written reply on top',first,'of',tot,'ERR',er[:3]);b.close()
