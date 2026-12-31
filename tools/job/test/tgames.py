# The hands-on jobs inside Training: python3 tools/job/test/tgames.py W H tag [shots]
# every course's Games list opens every game, it comes back to where it was, pays nothing, and leaves the firm alone. Also: 3 desk jobs a shift, 1 question a shift, and a sound for right and wrong
import sys,os,json
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];SH=len(sys.argv)>4;bad=[]
FD=dict(gv=5,v=2,b=52000,tot=90000,stg=1,own=['03'],dr=['ron'],l={'03':5},tier=0,qn=3,ng=3,nm='Redgate',co=6,g=3,stars=4,oc=14,n=dict(up=5,q=3,ok=3,sh=3,ld=20,jb=2,ws=1),bd=dict(ws=1))
def no(c,t):
    if not c:bad.append(t);print('  BAD',t)
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_context(viewport={'width':W,'height':H},has_touch=W<900).new_page();g.on('pageerror',lambda e:no(0,'page error '+str(e)))
    g.add_init_script("if(!localStorage.tt_job_firm){localStorage.tt_job_no3d='1';localStorage.tt_job_firm=JSON.stringify(Object.assign(%s,{t:Date.now()}))}"%json.dumps(FD));g.goto(f"http://localhost:{os.environ.get('PORT','8811')}/index.html?nw#job");g.wait_for_timeout(1600);J=g.evaluate
    shot=lambda k:SH and (g.wait_for_timeout(300),g.screenshot(path=f'/tmp/rv/s/{tag}_{k}.png'))
    def fit(k):
        for t in J('''()=>{const R=document.querySelector('#tjsch .tjsh2');if(!R)return['no sheet'];const B=R.getBoundingClientRect(),o=[];if(B.right>innerWidth+1||B.left<-1)o.push('sheet too wide');R.querySelectorAll('button').forEach(e=>{if(e.closest('.tggl')&&innerWidth<1000)return;const r=e.getBoundingClientRect();if(r.right>B.right+1||e.scrollWidth>e.clientWidth+3)o.push('cut '+e.textContent.slice(0,40))});return o.slice(0,4)}'''):no(0,f'{k}: {t}')
    CL=lambda s:J("s=>{const e=document.querySelector(s);if(!e)return false;e.click();return true}",s)
    st0=J("()=>JSON.stringify([__tj.FD.hd||{},__tj.FD.bd,__tj.FD.n.hd||0])");seen={}
    for c in('tm','neb','adr','dgsa'):
        J("c=>__tj.fmClick('sch','')",c);CL(f'[data-tj="sc:{c}"]');g.wait_for_timeout(120);fit('home '+c);shot('home_'+c);n=J("()=>[...document.querySelectorAll('#tjsch .tggl button')].filter(e=>e.offsetWidth&&/m_\\w+\\.webp/.test(e.querySelector('i').style.backgroundImage)).length");no(n>=3,f'{c}: {n} games on the first page');x=CL('#tjsch .tggl button');g.wait_for_timeout(150);no(x and J('()=>!!__tj.hg.cur()'),c+': the picture does not open its game');CL('[data-tj="hgx"]');g.wait_for_timeout(100);no(J("()=>!!document.querySelector('#tjsch .sclhm')"),c+': did not come back to Training');J("()=>__tj.fmClick('slist','games')");g.wait_for_timeout(120);fit('list '+c);shot('list_'+c)
        L=J("()=>[...document.querySelectorAll('#tjsch .gylk button b')].map(e=>e.textContent)");no(len(L)>=2,f'{c}: only {L}');seen[c]=L
        for i in range(len(L)):
            m=J('()=>__tj.FD.b');CL(f'#tjsch [data-tj="sli:{i}"]');g.wait_for_timeout(150);k=J('()=>{const g=__tj.hg.cur();return g&&g.g}');no(k,f'{c}: {L[i]} did not open');no(not J("()=>!!document.querySelector('#tjsch .tjsh2')"),'Training still on top')
            if not k:continue
            if i==0:shot('play_'+c)
            J("()=>__tj.hg.end([['A',1],['B',1],['C',1]],'x')");g.wait_for_timeout(80);t=J("()=>document.querySelector('#tjhg').innerText");no('Back to Training' in t and '£' not in t.split('Worth')[0],f'{k}: end card {t[:80]!r}')
            if i==0:shot('end_'+c)
            no(J('()=>__tj.FD.tl[__tj.hg.cur().g]')>=2,k+': no level');CL('[data-tj="hgn"]');g.wait_for_timeout(80);no(J('()=>{const g=__tj.hg.cur();return g&&g.done===undefined&&!!g.tr}'),k+': another one')
            CL('[data-tj="hgx"]');g.wait_for_timeout(100);no(J("()=>!!document.querySelector('#tjsch .gylk')"),k+': did not come back to the list');no(abs(J('()=>__tj.FD.b')-m)<60,k+': it paid')
        CL('#tjsch [data-tj="sback"]');CL('#tjsch [data-tj="sx"]')
    a,z=json.loads(st0),json.loads(J("()=>JSON.stringify([__tj.FD.hd||{},__tj.FD.bd,__tj.FD.n.hd||0])"));no(a[1]==z[1] and a[2]==z[2] and all(not v.get('n') for v in z[0].values()),f'the firm changed {z}')
    # on the topic itself
    for t in('adplt','nblift','dgload','load','border'):
        J("t=>__tj.fmClick('sopen',t)",t);g.wait_for_timeout(120);no(J("()=>!!document.querySelector('#tjsch .tgr')"),t+': no game on the topic');fit('topic '+t);shot('topic_'+t);CL('#tjsch .tgr');g.wait_for_timeout(120);no(J('()=>!!__tj.hg.cur()'),t+' game');CL('[data-tj="hgx"]');g.wait_for_timeout(100);no(J("t=>!!document.querySelector('#tjsch [data-tj=\"sread:'+t+'\"]')",t),t+': did not come back to the topic');CL('#tjsch [data-tj="sx"]')
    # three jobs at the desk after a shift, and no more until the next
    J("()=>{const F=__tj.FD;F.jb=[];delete F.jq;F.opn=Object.assign(F.opn||{},{desk:2,ask:2,all:1});__tj.fmClick('fhands','j')}");g.wait_for_timeout(150);n=J('()=>__tj.FD.jb.length');no(n==3,f'{n} desk jobs, wanted 3');fit2=J("()=>document.querySelector('#tjover').innerText");shot('jobs')
    for i in range(3):J("()=>{__tj.FD.jb.shift();__tj.FD.jt=0}")
    J("()=>{for(let i=0;i<5;i++)__tj.fm.fmTick()}");J("()=>__tj.fmClick('fhands','j')");g.wait_for_timeout(120);no(J('()=>__tj.FD.jb.length')==0,'more desk jobs without a shift');no('3 more' in J("()=>document.querySelector('#tjover').innerText"),'does not say when the next ones come');shot('jobs0')
    J("()=>{__tj.TJ.ui.over='';__tj.fmClick('fdesk','')}");no('Jobs' in J("()=>document.querySelector('#tjover').innerText"),'an empty desk does nothing');J("()=>{__tj.TJ.ui.over='';__tj.FD.qn++;__tj.FD.jt=0;__tj.FX.last=Date.now()-300;__tj.fm.fmTick()}");no(J('()=>__tj.FD.jb.length')==3,'no new ones after a shift')
    # one question between shifts
    ask="()=>{const T=__tj;T.TJ.ui.over='';T.FX.nv=0;T.FX.last=Date.now()-300;T.fm.fmTick();return !!T.FX.vis}"
    no(J(ask),'nobody came');J("()=>{__tj.fmClick('fq','');__tj.fmClick('fqa','0')}");no(not any(J(ask) for _ in range(4)),'a second question before the next shift');J('()=>{__tj.FD.qn++}');no(J(ask),'nobody came after the next shift')
    b.close()
print('tgames',W,H,tag,seen);print('ALL PASS' if not bad else f'{len(bad)} BAD');sys.exit(1 if bad else 0)
