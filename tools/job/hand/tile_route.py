# The picture for Plan the run: job/h/m_route.webp, taken from the game's own map. python3 tools/job/hand/tile_route.py [PORT]
import sys,json,io
from PIL import Image
from playwright.sync_api import sync_playwright
P=sys.argv[1] if len(sys.argv)>1 else '8811'
FD=dict(gv=3,bd=dict(ws=1,route=1),v=2,b=52000,tot=90000,stg=1,own=['04'],dr=['ron'],l={},tier=2,qn=12,ng=9,nm='A',co=0)
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':720,'height':620},device_scale_factor=2)
    g.add_init_script("localStorage.setItem('tt_job_firm',%s);localStorage.setItem('tt_job_no3d','1')"%json.dumps(json.dumps(FD)))
    g.goto(f'http://localhost:{P}/index.html?nw#job');g.wait_for_timeout(900);g.evaluate("()=>__tj.fmClick('hgo','route')");g.wait_for_timeout(400)
    g.evaluate('''()=>{const h=__tj.hg.cur(),x=h.x,G={lv:1,cap:26,rig:0,fuel:700,need:0,C:[{k:'d',at:'bhm',n:8,m:45,o:480,z:600,w:'Tool shop'},{k:'d',at:'hfd',n:8,m:45,o:700,z:820,w:'Paint shop'}]};x.G=G;x.pl={t0:480,S:[{s:'s60',brk:45},{c:0},{c:1}]};G.best=300;__tj.hg.G.route.show(h);__tj.hg.G.route.start(h);x.en=0;x.nx=null;x.T=x.pl.t0+93;x.sg=null}''');g.wait_for_timeout(500)
    g.add_style_tag(content='.hg-route>*:not(canvas):not(.rtpn),#tj>*:not(#tjhg){display:none!important}.hgf::before{display:none!important}');g.wait_for_timeout(700)
    im=Image.open(io.BytesIO(g.screenshot())).convert('RGB');im.save('/tmp/rv/s/tile_route.png');W,H=im.size;w=int(W*.6);h=w*312//520;im=im.crop((int(W*.16),int(H*.33),int(W*.16)+w,int(H*.33)+h));im.resize((520,312),Image.LANCZOS).save('job/h/m_route.webp',quality=86);b.close()
