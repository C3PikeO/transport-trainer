# Every buy button in every sheet has to do something: python3 tools/job/test/buys.py W H. PORT env, else 8811.
# (30 Dec 2026: buildings from a later stage that he already owned showed a green price, and nothing happened when he tapped it.)
import sys,os
from playwright.sync_api import sync_playwright
W,H=int(sys.argv[1]),int(sys.argv[2]);P=os.environ.get('PORT','8811');bad=[];n=0
SH=['fsheet:lor','fsheet:yard','fsheet:team','fsheet:gear','fgo:run','fgo:ws','fgrow:st','fgrow:map','fgrow:tp','fgrow:crs','fparts:03','fparts:04','fhands:j','fhands:r','fmv:uk','fmv:eu','fmv:w']
ST='()=>{const F=Object.assign({},__tj.FD);delete F.t;delete F.tot;delete F.pot;delete F.mp;const u=__tj.TJ.ui;return JSON.stringify([F,u.over,u.scr,u.gt,u.fs,!!__tj.hg.cur(),document.querySelector("#tjtoast").textContent])}'
with sync_playwright() as p:
    b=p.chromium.launch();m=W<900
    for own in(0,1):
        for stg,hf in [(1,0),(1,1),(2,0),(3,0),(3,1),(4,1),(5,0),(6,0),(6,1)]:
            for money in(1e13,0):
                g=b.new_context(viewport={'width':W,'height':H},has_touch=m,is_mobile=m).new_page();g.on('pageerror',lambda e:bad.append('error '+str(e)[:200]))
                g.add_init_script("localStorage.tt_job_no3d='1';localStorage.tt_job_snd='0'");g.goto(f'http://localhost:{P}/index.html?nw#job');g.wait_for_timeout(1500);J=g.evaluate
                J("([s,hf,own,m])=>{const F=__tj.FD;F.nm='Test';F.stg=s;F.hf=hf;F.opn={all:1};F.qn=20;F.ng=12;F.n.sh=20;F.gv=4;F.bd=F.bd||{};if(own)for(const k in __tj.kit.GBD)F.bd[k]=1;F.own=['03','09','04'];F.dr=['ron','shaz','dean'];__tj.TJ.ui.over='';__tj.TJ.ui.q=null;F.b=m;__tj.tjPaint()}",[stg,hf,own,money])
                for sh in SH:
                    a=sh.split(':');seen=set()
                    for _ in range(60):
                        J("([a,v,m])=>{__tj.FD.b=m;__tj.TJ.ui.over='';__tj.fmClick(a,v,document.body);const t=document.querySelector('#tjtoast');if(t)t.textContent=''}",[a[0],a[1],money])
                        k=J("s=>{const e=[...document.querySelectorAll('#tjover button[data-tj]')].find(e=>/£/.test(e.textContent)&&!e.disabled&&!s.includes(e.dataset.tj)&&e.dataset.tj!=='stay');return e?e.dataset.tj:''}",list(seen))
                        if not k:break
                        seen.add(k);x=J(ST);J("k=>{const e=[...document.querySelectorAll('#tjover button[data-tj]')].find(e=>e.dataset.tj===k);if(e)e.click();return !!e}",k);n+=1
                        if J(ST)==x:bad.append(f'stage {stg}{"b" if hf else ""} own {own} money {money:.0f} {sh}: {k} does nothing')
                        J("()=>{if(__tj.hg.cur())__tj.hg.shut()}")
                g.context.close()
    b.close()
print(W,H,'buttons tapped',n,'BAD',len(bad),*sorted(set(bad))[:40],sep='\n')
