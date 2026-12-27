import sys
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
AUD="""()=>{const r=[];const T=document.querySelector('#tj');const vis=e=>{const b=e.getBoundingClientRect();return b.width>1&&b.height>1};T.querySelectorAll('button,p,b,span,h1,h2,small,td,dd,dt,select,label').forEach(e=>{if(!vis(e))return;const b=e.getBoundingClientRect();if(e.matches('.ycall'))return;if(e.closest('.tjqu,.tjyd,.tjtw,.tjmap,.tjrm>img'))return;if(e.children.length===0&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline'&&e.tagName!=='SELECT')r.push('clip '+e.tagName+'.'+e.className+' '+e.textContent.slice(0,30));if((b.left<-1||b.right>innerWidth+1)&&!e.closest('.tjhs'))r.push('off '+e.tagName+'.'+e.className+' '+e.textContent.slice(0,30)+' '+Math.round(b.left)+','+Math.round(b.right))});return r.slice(0,8)}"""
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':W,'height':H});er=[];n=[0]
    g.on('pageerror',lambda e:er.append(str(e)));g.on('response',lambda r:er.append(f'{r.status} {r.url}') if r.status>=400 else None)
    g.add_init_script("localStorage.setItem('tt_job_tut','1');localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_relax','1')")
    g.goto('http://localhost:8811/index.html#job');g.wait_for_timeout(600)
    def shot(x,ms=420):
        g.wait_for_timeout(ms);n[0]+=1;g.screenshot(path=f'/tmp/rv/s/{tag}_{n[0]:02d}_{x}.png');a=g.evaluate(AUD)
        if a:print(tag,x,a)
    def J(s):return g.evaluate(s)
    def tap(d):J("d=>{const e=document.querySelector('#tj [data-tj=\"'+d+'\"]');if(!e)console.error('no '+d);else e.click()}") if 0 else g.evaluate("d=>{const e=document.querySelector('#tj [data-tj=\"'+d+'\"]');if(e)e.click();else if(d.startsWith('go:')){const b=document.createElement('button');b.dataset.tj=d;document.querySelector('#tj').appendChild(b);b.click();b.remove()}else throw new Error('no '+d)}",d)
    def pas(m):J(f"for(let i=0;i<{m};i++){{__tj.tjPass(1);const u=__tj.TJ.ui;u.ring=null;u.talk=null;u.ins=[]}}__tj.TJ.s.f.marek='0850';__tj.TJ.ui.radio=null;__tj.TJ.s.missed=[];document.querySelector('#tjtoast').innerHTML='';__tj.tjPaint()")
    shot('title');tap('new' if g.query_selector('#tj [data-tj=new]') else 'newweek');g.wait_for_timeout(200);tap('daygo');g.wait_for_timeout(100);J("__tj.TJ.ui.talk=null;__tj.TJ.ui.scr='play';__tj.tjPaint()")
    J("__tj.TJ.s.fired.hello=1;__tj.TJ.s.fired.mk1=1;__tj.TJ.s.f.marek='0850';__tj.TJ.s.c.marek.arr=530");pas(39);shot('desk')
    tap('go:hatch');shot('hatch');tap('who:kyle');shot('kyle');tap('swap:kyle');J("document.querySelector('.tjhat').scrollTop=9999;document.querySelector('.tjhc').scrollTop=9999");shot('swap')
    tap('give:kyle');shot('keys');tap('back');tap('back');tap('go:cab');tap('sub:d');shot('drivers');tap('doc:drv:kyle');shot('drv');tap('docx');tap('sub:g');tap('doc:gate');shot('gate');tap('docx');tap('back')
    tap('go:window');shot('yard');tap('walkto:12');tap('tab:h');shot('cab');tap('spot:h:12');shot('cab2');tap('tab:b');shot('load');tap('docx');tap('back')
    tap('go:phone');shot('phone');tap('sub:mick');tap('mv:12');shot('mick');tap('sub:');tap('back')
    J("__tj.tjGive('imran','08');__tj.tjGive('shaz','09');__tj.tjGive('gary','11')");pas(125);tap('go:mon');tap('sub:tac');shot('tacho');tap('sub:map');shot('map');tap('back');tap('go:tray');shot('tray')
    for d in ['nipdoc','kennet','dvsadoc','card','junk']:tap('doc:'+d);shot(d);tap('docx')
    tap('back');J("__tj.tjEv('harte');__tj.tjEv('stop')");J("__tj.tjPaint()");shot('insight');tap('insok');shot('letter');J("__tj.TJ.ui.talk.done=1;__tj.TJ.ui.talk.i=0;__tj.tjPaint()");shot('letter2');J("__tj.TJ.ui.talk=null;__tj.tjPaint()")
    J("__tj.tjRing('bridge')");shot('ring');tap('answer');shot('bridge');J("__tj.TJ.ui.talk.done=1;__tj.tjPaint()");shot('bridge2');J("__tj.TJ.ui.talk=null;__tj.tjTalk('ronStopBad')");shot('stop');J("__tj.TJ.ui.talk=null;__tj.tjPaint()")
    pas(330);tap('go:board');tap('sub:tom');shot('tom');tap('tomok');shot('tom2');tap('back');tap('go:note');shot('note');tap('back')
    J("['nip','lic10','marek'].forEach(k=>__tj.tjEv(k));__tj.TJ.ui.ins=[];__tj.tjTalk('clive2');__tj.TJ.ui.talk.done=1;__tj.tjPaint()");shot('clive');J("__tj.TJ.ui.talk=null;__tj.TJ.s.fired.clive2=1;__tj.tjPaint()");shot('desk2');tap('coat');shot('coat');tap('home');g.wait_for_timeout(200)
    J("__tj.TJ.ui.talk.done=1;__tj.tjPaint()");tap('pick:0') ;shot('env');tap('openbook');shot('book');tap('closebook');J("for(let i=0;i<4;i++){__tj.TJ.ui.talk&&(__tj.TJ.ui.talk.done=1)}__tj.tjPaint()");tap('endtalk');shot('debrief',1700);J("document.querySelector('.tjdb .tjscr').scrollTop=700");shot('debrief2');J("document.querySelector('.tjdb .tjscr').scrollTop=99999");shot('debrief3')
    print(tag,'ERR',er[:6]);b.close()
