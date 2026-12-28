# the 2-minute shift: every dealt card is worked out again from its own words, then shifts are played and checked for fit. shift.py W H tag
import sys,re
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];bad=[]
def ok(n,c,x=''):
    if not c:bad.append(n);print('FAIL',n,x)
def mins(t):
    m=re.match(r'(\d+) h(?: (\d+) min)?',t);return int(m[1])*60+int(m[2] or 0)
def inch(t):
    m=re.match(r'(\d+) ft(?: (\d+) in)?',t);return int(m[1])*12+int(m[2] or 0)
def wrong(k,t,a):  # is this fact a reason to stop? worked out from the words alone
    if k=='walk':return not re.search('good|fine|No faults',t)
    if k=='rest':
        m=mins(t);s=re.search(r'no\. (\d)',t);return m<540 or (m<660 and (not s or int(s[1])>3))
    if k=='wt':
        w,l=re.match(r'([\d.]+) t\. Limit (\d+) t',t).groups();assert int(l)==(44 if a else 26);return float(w)>int(l)
    if k=='insp':return int(re.match(r'(\d+) week',t)[1])>6
    if k=='lic':
        assert ('artic' in t)==a,t;return not t.startswith('C+E') if a else not re.match(r'C(\+E)?,',t)
    if k=='ht':
        h,b=t.split('. Lowest bridge ');return inch(h)>=inch(b)
    if k=='drv':
        m=mins(t);s=re.search(r'no\. (\d)',t);return m>600 or (m>540 and (not s or int(s[1])>2))
    if k=='brk':return mins(t)>270
    if k in('mot','cpc'):return 'an out' in t
    if k=='strap':return not t.startswith(('Strapped','2 straps a row','Twist locks all','Bricks strapped'))
    if k=='adr':return t.endswith('no')
FIT="""()=>{document.getAnimations().forEach(a=>{try{a.finish()}catch(e){}});const r=[];document.querySelectorAll('.qkc,.qkc *,#tjhud *,.qkh').forEach(e=>{const b=e.getBoundingClientRect();if(!b.width||e.closest('.yhand,svg')||e.matches('.yhand'))return;if(b.left<-1||b.right>innerWidth+1||b.bottom>innerHeight+1)r.push('off '+(e.className||e.tagName)+' '+e.textContent.slice(0,30));if(!e.children.length&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline')r.push('clip '+e.textContent.slice(0,30))});const c=document.querySelector('.qkc');if(c&&c.getBoundingClientRect().top<(innerHeight<500?0:58))r.push('card too tall '+Math.round(c.getBoundingClientRect().top));return [...new Set(r)].slice(0,4)}"""
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':W,'height':H});er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1')");g.goto('http://localhost:8811/index.html#job');g.wait_for_timeout(900);J=g.evaluate
    D=J("()=>{const o=[];for(let n=1;n<=18;n++)for(let r=0;r<150;r++)o.push([n,__tj.qk.deal(n).map(c=>[c.v,c.b,c.f.map(f=>[f.k,f.t,f.bad||0]),c.k])]);return o}");n=0;cnt={}
    ART={v:J("v=>['02','04','05','07','08','11'].includes(v)",v) for v in['02','03','04','05','07','08','09','11','12']}
    for sh,L in D:
        ok('a mix',0<sum(c[1]>=0 for c in L)<len(L));ok('drivers once',len({c[3] for c in L[:8]})==len(L[:8]))
        for v,bi,F,k in L:
            n+=1;w=[wrong(f[0],f[1],ART[v]) for f in F];ok('one wrong at most',sum(w)==(bi>=0),(sh,F));ok('the right one',bi<0 or w[bi],(sh,F))
            fk={f[0]:f[1] for f in F}
            # every fact has to suit the lorry you can see in the yard
            KD={'02':'curt','04':'curt','08':'curt','05':'cont','07':'fridge','11':'fridge','03':'box','09':'box','12':'flat'}[v]
            for t in fk.values():
                ok('suits the lorry',not('urtain' in t and KD!='curt' or 'wist lock' in t and KD!='cont' or 'rick' in t and KD!='flat' or 'ridge unit' in t and KD!='fridge' or 'ack door' in t and KD=='flat' or 'ide board' in t and KD!='flat' or 'acid' in t and KD not in('curt','cont') or 'trap' in t and KD=='cont'),(v,KD,t))
            if 'ht' in fk:
                hh=inch(fk['ht'].split('.')[0]);ok('height suits it',(156<=hh<=170) if KD in('curt','cont','fridge') else (150<=hh<=158) if KD=='box' else hh<=130,(KD,fk['ht']))
            if 'drv' in fk and 'brk' in fk:ok('drives add up',mins(fk['brk'])<=mins(fk['drv']),fk)
            if bi>=0:cnt[F[bi][0]]=cnt.get(F[bi][0],0)+1
            if len(bad)>6:break
    print('cards',n,'faults',cnt)
    # play 13 shifts, right two times in three
    J("()=>{document.querySelector('[data-tj=fkstart]').click()}");x=0
    for s in range(13):
        if J("__tj.TJ.ui.q.st")=='new':
            f=J(FIT);ok('new check fits',not f,f);J("document.querySelector('[data-tj=fknext]').click()")
        while J("__tj.TJ.ui.q.st")=='go':
            x+=1;f=J(FIT);ok('card fits',not f,(s,f));bi=J("()=>{const q=__tj.TJ.ui.q;return q.L[q.i].b}");i=J("__tj.TJ.ui.q.i");good=x%3
            a='fkgo' if (bi<0)==bool(good) else f'fkbad:{max(bi,0)}'
            J("a=>document.querySelector('[data-tj=\"'+a+'\"]').click()",a);f=J(FIT);ok('answer fits',not f,(s,f))
            if x in(3,40,90):g.screenshot(path=f'/tmp/rv/s/{tag}_{x}.png')
            J("()=>{const b=document.querySelector('[data-tj=fknext]');b&&b.click()}");ok('moves on',J("__tj.TJ.ui.q.st")=='end' or J("__tj.TJ.ui.q.i")==i+1)
        f=J(FIT);ok('end fits',not f,f);ok('counted',J("__tj.FD.qn")==s+1)
        if s==12:g.screenshot(path=f'/tmp/rv/s/{tag}_end.png')
        J("document.querySelector('[data-tj=fkstart]').click()")
    J("()=>document.querySelector('[data-tj=fkquit]').click()");ok('back to the yard',J("!__tj.TJ.ui.q&&!!document.querySelector('.ynav')"))
    ok('no way into a tutorial',J("!/tutorial/i.test(document.querySelector('#tj').innerText)"))
    print(W,H,'played',x,'ALL PASS' if not bad and not er else 'PROBLEMS',sorted(set(bad)),'errors',er[:3]);b.close()
