# The five pictures on the Hands-on menu, taken from the live 3D jobs themselves. python3 tools/job/hand/tiles.py [name...]; needs http.server on 8811 and Pillow. Bump TJVV after.
import sys,io
from PIL import Image
from playwright.sync_api import sync_playwright
OUT=__file__.split('tools/')[0]+'job/h/';want=sys.argv[1:] or ['ws','load','back','lot','tac','sign','safe']
FD="{v:2,b:52000,tot:90000,stg:2,own:['03','09','02'],dr:['ron','imran','kyle'],l:{'03':6,'09':4,'02':2},tier:1,qn:12,ng:12,nm:'Your firm',co:0,g:3,stars:31,oc:14,n:{up:9,q:4,ok:4,tb:1,sh:12,ld:40,jb:6,ws:2,crs:1},t:Date.now()}"
SET={'ws':(1,"g=>{g.s.view('sign')}"),
 'load':(4,"g=>{const H=__tj.hg,q=s=>document.querySelector('#tjhg [data-tj=\"hga:'+s+'\"]');H.solve(g.x.P).forEach(p=>{g.x.P[p.id].r=p.r;g.x.P[p.id].c=p.c});H.G.load.place(g);H.G.load.foot(g);q('weigh').click();g.x.R.forEach(z=>{for(let i=H.need(z.w,g.x);i--;)q('r'+z.r).click()})}"),
 'back':(3,"g=>{const x=g.x;x.s={...x.s,x:x.x-1.2,y:x.s.y-1.2,h:x.s.h+.2,t:(x.s.t||0)+.2};x.st=.6}"),'lot':(14,"g=>{}"),'tac':(2,"g=>{}"),'sign':(4,"g=>{const f=__tj.hg.sg,x=g.x;x.L[0]={kd:'tank',P:['',''],need:{tk:'33/1203',s:['3','env'],b:['3','env']},w:['']};g.s.car('tank');for(const[k,s]of Object.entries(f.fix(x.L[0])))__tj.hg.G.sign.put(g,k,s);x.go=1}"),'safe':(6,"g=>{['rev','forks','lead','cyl','spill'].forEach(k=>g.s.make(k,false))}")}
CAM={'ws':'G.w*=.86;G.h*=.6','load':'G.x=0;G.z=-1.6;G.w=7;G.h=5.2;G.yaw=-.5;G.pitch=.62','back':'G.z-=1;G.w=17;G.h=11;G.yaw=.28;G.pitch=.75','lot':'G.w*=.82;G.h*=.72;G.pitch=.8;G.yaw=.25','tac':'G.w=4.7;G.h=2.2;G.y=.35','sign':'G.x=-1.6;G.y=1.75;G.z=0;G.yaw=-.72;G.pitch=.16;G.w=8.6;G.h=4.6','safe':'G.x=1.4;G.z=-.6;G.y=1;G.yaw=.12;G.pitch=.46;G.w=13;G.h=7'}
with sync_playwright() as p:
    b=p.chromium.launch(args='--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist'.split());g=b.new_context(viewport={'width':780,'height':468},device_scale_factor=2).new_page();g.on('pageerror',lambda e:print('ERR',e))
    g.add_init_script("if(!localStorage.tt_job_firm){localStorage.tt_job_snd='0';localStorage.tt_job_firm=JSON.stringify(%s)}"%FD)
    g.goto('http://localhost:'+__import__('os').environ.get('PORT','8811')+'/index.html?nw#job');g.wait_for_timeout(6500)
    for k in want:
        lv,js=SET[k];g.evaluate(f"()=>__tj.hg.open('{k}',{lv})");g.wait_for_timeout(1200);g.evaluate(f"()=>({js})(__tj.hg.cur())")
        g.add_style_tag(content='#tjhg main{position:fixed!important;inset:0!important;opacity:0!important;max-width:none!important}#tj .ydock,#tj .ytop,#tjhg::before,#tj::before,#tj::after{opacity:0!important}#tjhg [data-pad]{display:none!important}#tjhg header,#tjhg footer,#tjhg .hgsay,#tjhg .htk,#tjhg .ht1{display:none!important}#tjfx,.hbcam{display:none!important}');g.evaluate("()=>{window.dispatchEvent(new Event('resize'));}");g.wait_for_timeout(900);g.evaluate(f"()=>{{const G=__tj.hg.cur().s.S.g;{CAM[k]}}}");g.wait_for_timeout(4500)
        i=Image.open(io.BytesIO(g.screenshot())).convert('RGB').resize((520,312),Image.LANCZOS);i.save(OUT+f'm_{k}.webp',quality=84,method=6);print(k)
    b.close()
