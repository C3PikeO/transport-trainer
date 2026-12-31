# The whole game in a big window, clicked with a real mouse: python3 tools/job/test/desk.py W H tag SAVE [gl]   (SAVE = a file of localStorage; ONLY=front,menus,jobs,rare; server on 8811)
# Every menu with every tab, every hands-on job, every rare lorry's run. Looks for things outside the window, text that's cut, controls under something else, and sideways scrolling. Pictures go in /tmp/rv/dk.
import json,sys,os
from playwright.sync_api import sync_playwright
W,H,T,SAVE=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3],sys.argv[4];GL=len(sys.argv)>5;ONLY=os.environ.get('ONLY','front,menus,jobs,rare').split(',');KS=os.environ.get('KINDS','');os.makedirs('/tmp/rv/dk',exist_ok=True)
S=json.load(open(SAVE));bad=[]
FIT=r"""(sel)=>{const o=[],up=q=>{const e=document.querySelector(q);return e&&e.getBoundingClientRect().width>10&&e.childElementCount&&getComputedStyle(e).display!=='none'?e:null},R=sel==='#tj'?up('#tj'):up('#tjlrn')||up('#tjhg')||up('#tjsch')||up('#tjover')||up('#tj');if(!R)return['nothing on screen'];const vis=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>1&&r.height>1&&s.visibility!=='hidden'&&+s.opacity>.05&&r};const clip=e=>{let p=e.parentElement,r=e.getBoundingClientRect(),b=[r.left,r.top,r.right,r.bottom];while(p&&p!==document.body){const s=getComputedStyle(p);if(/auto|scroll|hidden/.test(s.overflowX+s.overflowY)){const q=p.getBoundingClientRect();b=[Math.max(b[0],q.left),Math.max(b[1],q.top),Math.min(b[2],q.right),Math.min(b[3],q.bottom)]}p=p.parentElement}return b};
for(const e of R.querySelectorAll('*')){if(e.closest('svg')||e.closest('canvas')||e.closest('.rtpn')||e.closest('[aria-hidden=true]'))continue;const r=vis(e);if(!r)continue;const c=clip(e);if(c[2]-c[0]<2||c[3]-c[1]<2)continue;const nm=(e.className&&e.className.baseVal===undefined?String(e.className).split(' ').slice(0,2).join('.'):e.tagName)+' "'+(e.textContent||'').trim().slice(0,28)+'"';
 if(c[0]<-1||c[2]>innerWidth+1||c[3]>innerHeight+1||c[1]<-1){if(e.matches('button,b,span,p,h2,h3,i,a'))o.push('outside '+nm+' '+c.map(Math.round))}
 const t=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());if(t&&e.scrollWidth>e.clientWidth+2&&e.clientWidth>0&&getComputedStyle(e).display!=='inline'&&!/auto|scroll/.test(getComputedStyle(e).overflowX))o.push('cut '+nm+' '+e.scrollWidth+'>'+e.clientWidth);
 if(/auto|scroll/.test(getComputedStyle(e).overflowX)&&e.scrollWidth>e.clientWidth+3&&!e.matches('.mpz,.tjsc,[data-x]'))o.push('scrolls sideways '+nm+' '+e.scrollWidth+'>'+e.clientWidth);
 if(e.matches('button:not([disabled]),a[href]')&&getComputedStyle(e).pointerEvents!=='none'){const x=(c[0]+c[2])/2,y=(c[1]+c[3])/2;if(c[3]-c[1]>r.height*.6&&x>0&&y>0&&x<innerWidth&&y<innerHeight){const h=document.elementFromPoint(x,y);if(h&&h!==e&&!e.contains(h)&&!h.contains(e))o.push('covered '+nm+' by '+(String(h.className.baseVal===undefined?h.className:'svg')||h.tagName).slice(0,30))}}}
return [...new Set(o)].slice(0,8)}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] if GL else []);g=b.new_context(viewport={'width':W,'height':H}).new_page();g.on('pageerror',lambda e:(bad.append('ERROR '+str(e)[:300]),print(bad[-1])))
    S.update({'tt_job_snd':'0'});S.pop('tt_job_no3d',None)
    if not GL:S['tt_job_no3d']='1'
    g.add_init_script("if(!sessionStorage.z){sessionStorage.z=1;const S="+json.dumps(S)+";for(const k in S)localStorage[k]=S[k]}")
    g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(7000 if GL else 2000);J=g.evaluate;n=0
    def look(nm,sel='#tj',w=350):
        global n
        g.wait_for_timeout(w*(3 if GL else 1));f=J(FIT,sel);g.screenshot(path=f'/tmp/rv/dk/{T}_{nm}.png');n+=1
        if f:bad.append((nm,f));print('BAD',nm,f)
    home=lambda:(J("()=>{if(__tj.hg.cur())__tj.hg.shut();__tj.TJ.ui.over='';__tj.tjPaint()}"),g.wait_for_timeout(250))
    J("()=>{__tj.FD.opn={all:1};__tj.TJ.ui.over='';__tj.tjPaint()}")
    if 'front' in ONLY:look('front')
    if 'menus' in ONLY:
        D=[d for d in ['fgrow:st','mpo','fhands:j','fsheet','sch','fmore','fstars','fkrules'] if J("d=>!!document.querySelector(`#tj [data-tj='${d}']`)",d)];print('menu',D)
        for d in D:
            home();L=g.locator(f'#tj [data-tj="{d}"]:visible')
            if not L.count():print('no button',d);continue
            L.first.click();nm=d.replace(':','_');look(nm,'body');seen=set()
            # every tab, and the tabs inside those
            for depth in range(40):
                q=J("(seen)=>{const L=[...document.querySelectorAll('#tjover .tjseg button,#tjover [role=tab],#tjsch .tjseg button,#tjsch [role=tab],#tjover .tjtabs button')].filter(e=>e.offsetParent&&e.dataset.tj&&!seen.includes(e.dataset.tj));return L.length?L[0].dataset.tj:null}",list(seen))
                if not q:break
                seen.add(q);g.locator(f'[data-tj="{q}"]:visible').first.click();look(nm+'_'+q.replace(':','_').replace('.','_'),'body')
            J("()=>{const L=[...document.querySelectorAll('#tjsch .tjx,#tjsch [data-tj=\"sx\"]')];if(L[0])L[0].click()}");g.wait_for_timeout(200)
    if 'jobs' in ONLY:
        for k in J("()=>Object.keys(__tj.hg.G)"):
            if KS and k not in KS.split(','):continue
            if J("k=>!!(__tj.rx&&__tj.rx.X&&__tj.rx.X[k]&&!__tj.hg.D[k])",k):continue
            home()
            try:J("k=>__tj.hg.open(k,k==='route'?4:3)",k);look('job_'+k,'body',900)
            except Exception as e:bad.append((k,str(e)[:200]));print('BAD job',k,str(e)[:200])
    b.close()
print('desk',W,H,'pictures',n,'FAILED '+str(len(bad)) if bad else 'ALL PASS')
