# pictures of every new screen in a dealt week, with an overflow check. tour2.py W H tag [seed]
import sys
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];SD=sys.argv[4] if len(sys.argv)>4 else '1'
AUD=open('tools/job/test/tour.py').read().split('AUD="""')[1].split('"""')[0]
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':W,'height':H},device_scale_factor=1);er=[];n=[0]
    g.on('pageerror',lambda e:er.append(str(e)+str(e.stack)[:300]));g.on('response',lambda r:er.append(f'{r.status} {r.url}') if r.status>=400 else None)
    g.add_init_script("localStorage.setItem('tt_job_tut','1');localStorage.setItem('tt_job_done1','1');localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_relax','1');{let a=%s*7919+13;Math.random=()=>{a=(a*16807)%%2147483647;return a/2147483647}}"%SD)
    g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(700)
    def shot(x,ms=450):
        g.wait_for_timeout(ms);n[0]+=1;g.screenshot(path=f'/tmp/rv/s/{tag}_{n[0]:02d}_{x}.png');a=g.evaluate(AUD)
        if a:print(tag,x,a)
    def t(a):
        r=g.evaluate("a=>{const e=document.querySelector(`#tj [data-tj=\"${a}\"]`);if(!e){if(!a.startsWith('go:'))return 0;const b=document.createElement('button');b.dataset.tj=a;document.querySelector('#tj').appendChild(b);b.click();b.remove();return 1}e.click();return 1}",a)
        if not r:print('MISSING',a)
    def J(x):return g.evaluate(x)
    def skip():
        J("(async()=>{for(let i=0;i<60&&(__tj.TJ.ui.talk||__tj.TJ.ui.ring);i++){const u=__tj.TJ.ui;if(u.ring){document.querySelector('#tj [data-tj=answer]').click();continue}const o=document.querySelector('#tjtalk .tjopt'),e=document.querySelector('#tj [data-tj=endtalk]');if(o)o.click();else if(e)e.click();else document.querySelector('#tjtalk .tjcap').click();await new Promise(r=>setTimeout(r,3))}})()");g.wait_for_timeout(260)
    def line():
        for _ in range(4):
            if J("!!(__tj.TJ.ui.talk&&!__tj.TJ.ui.talk.done)"):J("document.querySelector('#tjtalk .tjcap').click()");g.wait_for_timeout(30)
    shot('title');g.evaluate('__tj.story()');shot('day1');t('daygo');skip();J("for(let i=0;i<40;i++)__tj.tjPass(1);__tj.tjPaint()");skip();J("__tj.TJ.ui.pan='';__tj.tjPaint()");shot('desk');t('go:hatch');skip();shot('hatch',900)
    v=J("(()=>{const s=__tj.TJ.s,p=s.pb.find(p=>p.kd==='wk');return p.v})()");J("v=>{__tj.TJ.ui.pan='yard';__tj.tjPaint()}") if 0 else None
    g.evaluate("v=>{__tj.TJ.ui.pan='yard';__tj.TJ.ui.doc=null;__tj.tjPaint()}",v);shot('yard');t('walkto:'+v);shot('walk_n',600)
    for a in 'rofbh':t('tab:'+a);shot('walk_'+a,350)
    J("__tj.TJ.ui.doc=null;__tj.TJ.ui.pan='';__tj.tjPaint()");J("for(const p of __tj.TJ.s.pb)if(p.k)__tj.tjEv('pb'+p.i,1);0")
    t('go:board');shot('board');t('sub:money');shot('money');t('sub:tom');shot('tom');t('back');t('go:cab');t('sub:d');t('doc:drv:'+J("(__tj.TJ.s.pb.find(p=>p.k)||{k:'ron'}).k"));shot('driver');t('docx');t('back');t('go:mon');t('sub:tac');shot('tacho');t('back');t('go:phone');t('sub:mick');t('mv:'+v);shot('mick')
    J("__tj.TJ.ui.pan='';__tj.TJ.s.t=1000;__tj.TJ.s.fired.clive2=1;__tj.TJ.ui.over='coat';__tj.tjPaint()");t('home');skip();J("0")
    for _ in range(3):
        if J("!!(__tj.TJ.ui.doc&&__tj.TJ.ui.doc.ret)"):J("(document.querySelector('#tj [data-tj=openbook]')||document.querySelector('#tj [data-tj=closebook]')).click()");g.wait_for_timeout(100)
        skip()
    shot('debrief',900);J("document.querySelector('#tjpan .tjscr').scrollTop=700");shot('debrief2');J("document.querySelector('#tjpan .tjscr').scrollTop=99999");shot('debrief3')
    t('nextday');shot('day2');t('daygo');g.wait_for_timeout(200);skip();t('go:board');t('sub:ins');shot('ins');t('back');t('go:tray');shot('post');J("document.querySelector('#tj .tjenv').click()");shot('letter');J("document.querySelector('#tjdoc .tjx').click()");t('back')
    J("for(let i=0;i<70;i++){__tj.tjPass(1);if(__tj.TJ.ui.ring||__tj.TJ.ui.talk)break}__tj.tjPaint()");skip();sp=J("Object.keys(__tj.TJ.s.c).find(k=>__tj.tjRun(k).spare&&__tj.TJ.s.c[k].st==='hold')");t('go:hatch')
    if sp:t('who:'+sp);skip();shot('spare',900);t('swap:'+sp);shot('swap')
    for e in ['cl2:0','bev2:0','col:0','tyl:0','cl4:0','mk5:0']:g.evaluate("e=>{__tj.TJ.ui.pan='';__tj.tjTalk(e)}",e);line();shot('talk_'+e[:-2]);J("__tj.TJ.ui.talk=null;__tj.tjPaint()")
    J("__tj.tjSpecial(6)");shot('packin');t('spgo');shot('pack');J("document.querySelectorAll('.tjpk').forEach((x,i)=>0);for(let i=0;i<12;i++){const x=document.querySelectorAll('.tjpk')[i];if(x)x.querySelectorAll('button')[i%3].click()}");t('pkgo');shot('packdone');t('spnext');shot('visitin');t('spgo');line();shot('visit',700)
    for _ in range(12):
        if J("!!__tj.TJ.s.wv"):break
        J("(()=>{const o=document.querySelector('#tjtalk .tjopt')||document.querySelector('#tjtalk .tjcap');o&&o.click()})()");g.wait_for_timeout(40)
    shot('vwalk',700)
    for i in range(4):t('wnext');g.wait_for_timeout(80)
    line();shot('visit2',500);skip();shot('report');t('spnext');shot('piin');t('spgo');line();shot('pi',700)
    for _ in range(4):
        J("(()=>{const o=document.querySelector('#tjtalk .tjopt');o&&o.click()})()");line()
    shot('pi2');skip();shot('end',1200);J("document.querySelector('#tjpan .tjscr').scrollTop=600");shot('end2');J("document.querySelector('#tjpan .tjscr').scrollTop=99999");shot('end3')
    print('shots',n[0],'ERR',er[:5]);b.close()
