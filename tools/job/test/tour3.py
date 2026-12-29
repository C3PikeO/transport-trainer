# opens every step of every conversation and every letter the later weeks can deal, and checks nothing spills off the screen. tour3.py W H tag [shots]
import sys
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];SH=len(sys.argv)>4
AUD=open('tools/job/test/tour.py').read().split('AUD="""')[1].split('"""')[0]
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':W,'height':H});er=[];n=0;c=0
    g.on('pageerror',lambda e:er.append(str(e)+str(e.stack)[:300]));g.on('response',lambda r:er.append(f'{r.status} {r.url}') if r.status>=400 else None)
    g.add_init_script("localStorage.setItem('tt_job_tut','1');localStorage.setItem('tt_job_done1','1');localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1');localStorage.setItem('tt_job_relax','1')")
    g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(500);g.evaluate('__tj.story()');g.wait_for_timeout(100)
    ids=g.evaluate(r"""()=>{const J=__tj;J.tjNewDay();const s=J.TJ.s,L=[],k='dean',v=Object.keys(J.TJV).find(v=>J.TJV[v].t==='r');s.c[k].v=v;s.c[k].eta=500;for(const c of ['eye','drink','baby','kid'])L.push({kd:'con',c,k,v});for(const kd of ['hrs','tfl','a12','qbk','fol','cld','hrt','cyc','adb','fcd','wnd'])L.push({kd,k,v,dn:250,hm:300});L.push({kd:'prc',p0:420,c0:365,q0:380},{kd:'prc',p0:420,c0:365,q0:350});s.evq=L;for(const kd of ['eye','drink','baby','kid'])s.pb.push({i:s.pb.length,kd,k,v:''});s.g.f.sueW=s.g.f.bevstat=s.g.f.asked=s.g.f.colinW=1;s.g.f.askK='test';s.g.f.witT='cam';s.wv={v,f:[{w:'tyre',sd:'n',x:'A tyre.'}]};return L.map((x,i)=>'ev:'+i).concat(s.pb.filter(p=>J.TJKD[p.kd].hp).map(p=>'pb:'+p.i),['hi2:0','cl2b:0','cl2c:0','bev2b:0','bev2c:0','colb:0','colc:0','tylb:0','tylc:0','cl4b:0','cl4c:0','mk5b:0','mk5c:0','cl5b:0','cl5c:0','pr5:0','v2:0','p1:0'])}""")
    for id in ids:
        for a in g.evaluate("id=>Object.keys(__tj.tjTx(id).n)",id):
            g.evaluate("([id,a])=>{const J=__tj,k=JSON.stringify(J.TJ.s);window.__k=k;J.TJ.ui.pan='';J.TJ.ui.doc=null;J.TJ.ui.over='';J.tjTalk(id,a)}",[id,a])
            for _ in range(8):
                if g.evaluate("!__tj.TJ.ui.talk||!!__tj.TJ.ui.talk.done"):break
                g.evaluate("document.querySelector('#tjtalk .tjcap').click()");g.wait_for_timeout(5)
            g.wait_for_timeout(30);x=g.evaluate(AUD);c+=1
            if x:print(tag,id,a,x)
            if SH and a=='a':n+=1;g.wait_for_timeout(260);g.screenshot(path=f'/tmp/rv/s/{tag}_{n:02d}_{id.replace(":","")}.png')
            g.evaluate("()=>{const J=__tj;J.TJ.ui.talk=null;const s=J.TJ.s;for(const x in s)delete s[x];Object.assign(s,JSON.parse(window.__k));J.reload();J.tjPaint()}")
    g.evaluate("__tj.TJ.ui.talk=null;__tj.TJ.ui.ring=null;__tj.TJ.ui.over=''")
    for m in g.evaluate("Object.keys(__tj.TJML)"):
        g.evaluate("m=>{const J=__tj;J.TJ.s.mail=[m];J.TJ.ui.pan='tray';J.TJ.ui.doc=null;J.tjPaint();document.querySelector('#tj .tjenv').click()}",m);g.wait_for_timeout(260);x=g.evaluate(AUD);c+=1
        if x:print(tag,m,x)
        if SH:n+=1;g.screenshot(path=f'/tmp/rv/s/{tag}_{n:02d}_{m}.png')
        g.evaluate("__tj.TJ.ui.doc=null;__tj.tjPaint()")
    print(tag,'checked',c,'shots',n,'ERR',er[:4]);b.close()
