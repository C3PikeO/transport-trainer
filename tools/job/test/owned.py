# the real 3D yard only ever shows the lorries the firm owns, however you leave and come back. owned.py W H tag [shots]
import sys
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];pics=len(sys.argv)>4;bad=[]
GL=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
with sync_playwright() as p:
    b=p.chromium.launch(args=GL);g=b.new_page(viewport={'width':W,'height':H});er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]));J=g.evaluate
    g.add_init_script("localStorage.setItem('tt_job_snd','0')");g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_function("()=>window.__tj&&__tj.Y3&&__tj.Y3()",timeout=60000)
    J("()=>{const F=__tj.FD;Object.assign(F,{nm:'Hussey Inc',qn:40,ng:9,stg:1,own:['03'],dr:['ron'],run:[]});F.n.up=1;__tj.TJ.ui.over='';__tj.fm.fmSave()}");g.reload();g.wait_for_function("()=>window.__tj&&__tj.Y3&&__tj.Y3()",timeout=60000)
    YN=['02','03','04','05','07','08','09','11','12']
    def chk(where,own):
        g.wait_for_timeout(2500);J("()=>{if(__tj.TJ.ui.over==='faway')__tj.fmClick('fover','',document.body)}")
        r=J("()=>{const Y=__tj.Y3();return Y.v.map((v,i)=>v?i:-1).filter(i=>i>=0)}");n=len(r);ok=n==own if isinstance(own,int) else n==len(own)
        if pics:g.screenshot(path=f'/tmp/rv/s/{tag}_{where.replace(" ","_")}.png')
        print(('ok  ' if ok else 'FAIL'),where,'lorries in the yard',n,'should be',own if isinstance(own,int) else len(own))
        if not ok:bad.append(where)
    go=lambda h:(J("h=>{location.hash=h}",h),g.wait_for_timeout(500))
    act=lambda a:J("a=>{const[x,...v]=a.split(':');__tj.fmClick(x,v.join(':'),document.body)}",a)
    chk('start',1)
    for i in range(3):go('learn/tm');go('job');chk(f'training and back {i+1}',1)
    go('lesson/ved');go('job');chk('lesson and back',1)
    act('fkstart');chk('in a shift',1);go('today');go('job');chk('left in a shift',1)
    act('fkstart');act('fkquit');chk('quit a shift',1);act('fround');chk('questions',1);act('fkquit');chk('after questions',1)
    J("()=>{__tj.story&&__tj.story()}");g.wait_for_timeout(1500);J("()=>{const u=__tj.TJ;u.s=null;u.ui={scr:'title'};__tj.tjPaint()}");chk('back from the story week',1);go('learn');go('job');chk('story, training and back',1)
    J("()=>{const F=__tj.FD;F.stg=2;F.own=['03','09'];F.dr=['ron','shaz'];__tj.FX.st=null;__tj.tjPaint()}");chk('two lorries',2);go('practise');go('job');chk('two lorries, training and back',2)
    J("()=>{const F=__tj.FD;F.stg=4;F.dep=['brm'];__tj.tjPaint()}");go('learn');go('job');chk('stage 4 and back',2);act('fgrow:map');J("()=>{const e=document.querySelector('#tj [data-tj^=fv]');window._d=[...document.querySelectorAll('#tj [data-tj]')].map(e=>e.dataset.tj).join(' ')}");J("()=>{__tj.TJ.ui.over='';__tj.tjPaint()}")
    print(W,H,'ALL PASS' if not bad and not er else 'PROBLEMS',bad,'errors',er[:3]);b.close()
