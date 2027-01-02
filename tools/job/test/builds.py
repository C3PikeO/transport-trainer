# every building has its own page: each opens, every button leads somewhere, the upgrade works, and it fits at five sizes (server on 8811)
import sys
from playwright.sync_api import sync_playwright
bad=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for W,H in((393,820),(320,568),(844,390),(1190,670),(1440,900)):
        g=b.new_page(viewport={'width':W,'height':H});g.on('pageerror',lambda e:bad.append(str(e)[:200]));g.add_init_script("localStorage.tt_job_no3d='1';localStorage.tt_job_snd='0';localStorage.tt_wb='1'")
        g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(1500);J=g.evaluate
        L=J("()=>{const F=__tj.FD;F.nm='Test';F.stg=6;F.hf=1;F.opn={all:1};F.qn=20;F.ng=12;F.n.sh=20;F.b=1e13;F.bd={};for(const k in __tj.kit.GBD)F.bd[k]=3;F.own=['03','09','04'];F.dr=['ron','shaz','dean'];__tj.TJ.ui.q=null;__tj.TJ.ui.over='';__tj.tjPaint();return Object.keys(F.bd)}");T=set();n=0
        for k in L:
            J("()=>__tj.fmClick('fsheet','yard',document.body)");g.locator(f'#tjover [data-tj="fbl:{k}"]').click();g.wait_for_timeout(330)
            T.add(g.inner_text('#tjover .yfh b'));x=J("()=>{const e=document.querySelector('#tjover .tjsh2'),r=e.getBoundingClientRect();return [r.top,innerHeight-r.bottom,e.scrollWidth-e.clientWidth]}")
            if x[0]<0 or x[1]<-1 or x[2]>0:bad.append((W,k,x))
            for a in J("()=>[...document.querySelectorAll('#tjover .bdg')].map(e=>e.dataset.tj)"):
                J("k=>__tj.fmClick('fbl',k,document.body)",k);g.locator(f'#tjover [data-tj="{a}"]').click();g.wait_for_timeout(120);o=J("()=>[__tj.TJ.ui.over,!!__tj.hg.cur()]");n+=1
                if o==['fbl',False]:bad.append((W,k,a,o))
                J("()=>{if(__tj.hg.cur())__tj.hg.shut();__tj.fmClick('sx','',document.body);__tj.TJ.ui.over='';__tj.tjPaint()}")
            J("k=>{__tj.FD.b=1e13;__tj.fmClick('fbl',k,document.body)}",k);l=J("k=>__tj.FD.bd[k]",k);g.locator(f'#tjover [data-tj="kxbd:{k}"]').click()
            if J("k=>__tj.FD.bd[k]",k)!=l+1 or J("()=>__tj.TJ.ui.over")!='fbl':bad.append((W,k,'up'))
        print(W,H,'pages',len(T),'of',len(L),'buttons',n,flush=True);J("()=>{__tj.fmClick('fbl','load',document.body)}");g.wait_for_timeout(400);J("()=>__tj.fmClick('fsheet','yard',document.body)");g.wait_for_timeout(400);g.close()
    b.close()
print('BAD',len(bad),*bad[:10],sep='\n')
