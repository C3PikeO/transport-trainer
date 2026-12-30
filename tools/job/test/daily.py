# Today's shift with the other courses open: what's dealt, then played by tapping. daily.py W H tag [shots]
import sys
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];bad=[]
def ok(n,c,x=''):
    if not c: bad.append(n);print('FAIL',n,str(x)[:300])
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':W,'height':H});er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1');localStorage.setItem('tt_job_sep','1')");g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(1200);J=g.evaluate
    J("()=>{const F=__tj.FD;Object.assign(F,{nm:'Kestrel',opn:{all:1},qn:9,ng:8,stg:4,b:5e5,own:['03','09','02','04','07','08'],dr:['ron','shaz','marek','dean','kyle','bev']});F.n.up=1;__tj.TJ.ui.over='';__tj.tjPaint()}")
    OW="k=>{for(const c of ['adr','neb','dgsa']){const L=c==='adr'?[1,2,3,4,5,6].flatMap(i=>__az.AZS[i].tk):__gd.cp.all(c);if(L.includes(k))return c}return 'tm'}"
    def deal():return J("()=>{const own="+OW+";const L=__tj.day.deal();return L.map(c=>[c.ty||'gate',own(c.q?c.q.t:c.l||''),c.tx||c.t||(c.q&&c.q.q)||''])}")
    for i in range(20):
        L=deal();ok('8 before any chapter',len(L)==8 and all(x[1]=='tm' for x in L),L)
    ok('no dots seen yet',J("document.querySelectorAll('.cpsw i').length")==3)
    for c in ['adr','neb','dgsa']:
        if c=='adr':J("()=>{__tj.fmClick('fazm','1',document.body);__tj.fmClick('fazo','',document.body)}")
        else:J("c=>{__tj.fmClick('fzm',c,document.body);__tj.fmClick('fzo',c,document.body)}",c)
        g.wait_for_timeout(200);J("()=>{__tj.FD.dy={h:{}};__tj.TJ.ui.over='';__tj.tjPaint()}")
        ok(c+' has the button',J("!!document.querySelector('[data-tj=fkday]')"),J("document.querySelector('.qk2')&&document.querySelector('.qk2').innerText"))
        J("c=>{const F=__tj.FD;F.dy={h:{}};localStorage.setItem('tt_exd',JSON.stringify({tm:'2027-04-13',[c]:new Date(Date.now()+20*864e5).toISOString().slice(0,10)}))}",c)
        for i in range(25):
            L=deal();n=sum(x[1]==c for x in L);ok(c+' rounds in it',len(L)==8 and n>=2 and sum(x[0]=='gate' for x in L)>=2 and all(L_ for L_ in L),[n,L])
        # play one by tapping
        J("()=>{__tj.FD.dy={h:{}};__tj.TJ.ui.over='';__tj.tjPaint()}");g.click('[data-tj=fkday]');g.wait_for_timeout(150);ok(c+' named on the first card',J("document.querySelector('.qkr').innerText").find('mixed in')>0)
        if len(sys.argv)>4:g.screenshot(path=f'/tmp/rv/s/dy_{tag}_{c}_0.png')
        for s in range(60):
            st=J("()=>{const q=__tj.qk.Q();return q?[q.st,q.i]:null}")
            if not st or st[0]=='end':break
            fit=J("()=>{const e=document.querySelector('.qkc');if(!e)return 0;const r=[...e.querySelectorAll('button,p,b,span')].filter(x=>x.offsetParent&&x.scrollWidth>x.clientWidth+2&&getComputedStyle(x).display!=='inline');return r.length+(e.scrollWidth>e.clientWidth+1?100:0)}");ok('fits',not fit,[c,st,fit])
            B=g.query_selector_all('#tjpan .qkc [data-tj^="fk"], #tjpan .qkc [data-tj^="fz"]');B=[x for x in B if x.is_visible() and x.get_attribute('data-tj') not in('fkquit','fkrules')]
            nx=[x for x in B if x.get_attribute('data-tj') in('fknext','fkcok')]
            if nx:g.wait_for_timeout(430);nx[0].click();g.wait_for_timeout(60);continue
            pad=g.query_selector_all('#tjpan [data-tj^="fkt:"]')
            if not B:print('stuck',c,st);bad.append('stuck');break
            if J("()=>{const x=__tj.qk.Q();const c=x.L[x.i];return c.ty==='cpn'}"):
                for ch in ('1','ok'):
                    e=g.query_selector(f'#tjpan [data-tj="fkt:{ch}"]') or g.query_selector('#tjpan [data-tj="fkt:go"]')
                    if e:e.click();g.wait_for_timeout(50)
                continue
            B[s%len(B)].click();g.wait_for_timeout(60)
        e=J("()=>{const q=__tj.qk.Q();return q&&q.st}");ok(c+' finished',e=='end',e)
        if len(sys.argv)>4:g.screenshot(path=f'/tmp/rv/s/dy_{tag}_{c}_1.png')
        J("()=>__tj.fmClick('fkquit','',document.body)");g.wait_for_timeout(100);ok(c+' button gone for today',J("!document.querySelector('[data-tj=fkday]')"))
    ok('dots gone once opened',J("document.querySelectorAll('.cpsw i').length")==0);print(W,H,'ALL PASS' if not bad and not er else sorted(set(bad)),'errors',er[:4]);b.close()
