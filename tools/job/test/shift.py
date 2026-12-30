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
    if k=='wkd':return int(re.match(r'(\d+) h',t)[1])>56
    if k=='wrk':return int(re.match(r'(\d+) h',t)[1])>60
    if k=='frt':return int(re.match(r'(\d+) h',t)[1])>90
    if k=='wkr':return t.startswith('Day 8')
    if k=='pas':return t in('Issued 11 years ago','Runs out in 6 weeks')
    if k=='gmr':return not t.startswith(('On his','On her','Sent'))
    if k=='cln':return not t.startswith(('In the cab','Filled'))
    if k=='ninety':return int(re.match(r'\d+',t)[0])+int(re.search(r'is (\d+)',t)[1])>90
    if k=='cnote':return not t.startswith(('3 originals','Signed'))
FIT="""()=>{document.getAnimations().forEach(a=>{try{a.finish()}catch(e){}});const r=[];document.querySelectorAll('.qkc,.qkc *,#tjhud *,.qkh').forEach(e=>{const b=e.getBoundingClientRect();if(!b.width||e.closest('.yhand,svg')||e.matches('.yhand'))return;if(b.left<-1||b.right>innerWidth+1||b.bottom>innerHeight+1)r.push('off '+(e.className||e.tagName)+' '+e.textContent.slice(0,30));if(!e.children.length&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline')r.push('clip '+e.textContent.slice(0,30))});const c=document.querySelector('.qkc');if(c&&c.getBoundingClientRect().top<(innerHeight<500||document.querySelector('#tj.dk')?0:58))r.push('card too tall '+Math.round(c.getBoundingClientRect().top));return [...new Set(r)].slice(0,4)}"""
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':W,'height':H});er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1');localStorage.setItem('tt_job_sep','1')");g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(900);J=g.evaluate
    OWN=['03','09','02','04','07','05','12','08','11'];DRV=['ron','imran','kyle','shaz','bev','dean','gary','marek'];D=[]
    for stg,own,xk,ns in [(1,1,0,(1,2,3,9,14)),(2,2,0,(4,9)),(2,3,0,(5,12)),(2,4,0,(6,11)),(3,5,1,(12,13)),(3,7,2,(14,15)),(4,8,3,(16,17)),(5,9,6,(20,21)),(5,9,9,(26,27)),(6,9,9,(30,31))]:
        J("([s,o,d,x])=>{const F=__tj.FD;F.stg=s;F.own=o;F.dr=d;F.xk=x;F.run=[]}",[stg,OWN[:own],DRV[:min(8,own)],xk])
        for sh in ns:D+=[[f'{stg}/{own}/{sh}',L] for L in J("n=>{const o=[];for(let r=0;r<130;r++)o.push(__tj.qk.deal(n).map(c=>[c.v,c.b,c.f.map(f=>[f.k,f.t,f.bad||0]),c.k,c.dy,c.to,c.wd]));return o}",sh)]
    n=0;cnt={}
    J("()=>{const F=__tj.FD;F.stg=1;F.own=['03'];F.dr=['ron'];F.xk=0}")
    ART={v:v in('02','04','05','07','08','11') for v in OWN}
    for sh,L in D:
        ok('a mix',0<sum(c[1]>=0 for c in L)<len(L));ok('driver once a day',len({(c[3],c[4]) for c in L})==len(L),(sh,[c[3:5] for c in L]));ok('lorry once a day',len({(c[0],c[4]) for c in L})==len(L));mem={};wk={}
        for v,bi,F,k,dy,to,wd in L:
            # one driver's week has to add up, on the card and from day to day (worked out from the words)
            z={f[0]:f[1] for f in F};q=wk.setdefault(k,{});d=wd if wd>=0 else 5;num=lambda t:int(re.match(r'(\d+)',t)[1])
            if k in('shaz','bev'):ok('she, not he',not any(re.search(r"\b(he|him|his)\b",t,re.I) for t in z.values() if '"' not in t),(k,z))
            if 'wkd' in z:
                h=num(z['wkd']);ok('possible by that day',h<=10.4*(d+1) and (wd<0 or h>=7*(d+1)),(wd,h));
                if 'wkd' in q:ok('the week adds up',7<=(h-q['wkd'][0])/(d-q['wkd'][1])<=10.4,(k,q['wkd'],h,d))
                q['wkd']=(h,d)
            if 'wrk' in z:
                h=num(z['wrk']);ok('work possible by that day',(wd<0 or 7*(d+1)<=h) and h<=13.4*(d+1),(wd,h))
                if 'wrk' in q:ok('the work adds up',7<=(h-q['wrk'][0])/(d-q['wrk'][1])<=13.4,(k,q['wrk'],h,d))
                q['wrk']=(h,d)
            if 'frt' in z:
                h=num(z['frt']);
                if 'wkd' in z:ok('last week was legal',0<=h-num(z['wkd'])<=56,z)
                if 'frt' in q:ok('two weeks add up',7<=(h-q['frt'][0])/(d-q['frt'][1])<=10.4,(k,q['frt'],h,d))
                q['frt']=(h,d)
            for x in('drv','rest'):
                m=re.search(r'no\. (\d)',z.get(x,''))
                if m:
                    c=int(m[1]);ok('count fits the day',c<=d+(x=='drv'),(x,wd,c));ok('count goes up',c>q.get(x,0),(x,q.get(x),c));q[x]=c
            if 'wkr' in z:
                t=z['wkr'];R=1 if 'back today' in t else 8 if t.startswith('Day 8') else int(re.match(r'Day (\d)',t)[1]) if t.startswith('Day') else {'Starts tonight, day 5':5,'Starts tomorrow, day 6':5,'Starts tonight, day 6':6}[t]
                if 'wkr' in q:ok('rest days add up',R-q['wkr'][0]==d-q['wkr'][1],(k,q['wkr'],t,d))
                if R==1:ok('no rest and a full week on one card','wkd' not in z and 'wrk' not in z and 'rest' not in z,z)
                if wd>=0 and 1<R<8:ok('fits the week',R==wd+1,(wd,t))
                q['wkr']=(R,d)
            n+=1;w=[wrong(f[0],f[1],ART[v]) for f in F];ok('one wrong at most',sum(w)==(bi>=0),(sh,F));ok('the right one',bi<0 or w[bi],(sh,F))
            fk={f[0]:f[1] for f in F}
            # every fact has to suit the lorry you can see in the yard
            KD={'02':'curt','04':'curt','08':'curt','05':'cont','07':'fridge','11':'fridge','03':'box','09':'box','12':'flat'}[v]
            for t in fk.values():
                ok('suits the lorry',not('urtain' in t and KD!='curt' or 'wist lock' in t and KD!='cont' or 'rick' in t and KD!='flat' or 'ridge unit' in t and KD!='fridge' or 'ack door' in t and KD=='flat' or 'ide board' in t and KD!='flat' or 'acid' in t and KD not in('curt','cont') or 'trap' in t and KD=='cont'),(v,KD,t))
            EU={'Rotterdam','Lyon','Lille','Ghent','Cologne','Milan','Bilbao','Warsaw'}
            if set(fk)&{'pas','gmr','cln','ninety','cnote'}:ok('abroad',to in EU,(to,fk))
            ok('something to read',len(F)>=1)
            # what can't change overnight stays the same all shift
            for q in('insp','lic','mot','cpc'):
                if q in fk:ok('same all week',mem.get((v,q),fk[q])==fk[q] and mem.get((v,q))!='bad',(sh,v,q,mem.get((v,q)),fk[q]));mem[v,q]='bad' if bi>=0 and F[bi][0]==q else fk[q]
            if 'ht' in fk:
                z=fk['ht'].split('.')[0];ok('one height',mem.get((v,'ht'),z)==z);mem[v,'ht']=z
            if 'ht' in fk:
                hh=inch(fk['ht'].split('.')[0]);ok('height suits it',(156<=hh<=170) if KD in('curt','cont','fridge') else (150<=hh<=158) if KD=='box' else hh<=130,(KD,fk['ht']))
            ok('hours driven and worked not on one card',not('wkd' in fk and 'wrk' in fk),fk)
            if 'drv' in fk and 'brk' in fk:ok('drives add up',mins(fk['brk'])<=mins(fk['drv']),fk)
            if bi>=0:cnt[F[bi][0]]=cnt.get(F[bi][0],0)+1
            if len(bad)>6:break
    print('cards',n,'faults',cnt)
    # play 13 shifts, right two times in three
    J("()=>{Object.defineProperty(__tj.FD,'ls',{get:()=>-9,set(){}});__tj.FD.kd={plan:1,stop:1,night:1,dover:1};document.querySelector('[data-tj=fkstart]').click()}");x=0;calls=0
    for s in range(18):
        if J("__tj.TJ.ui.q.st")=='new':
            f=J(FIT);ok('new check fits',not f,f);J("document.querySelector('[data-tj=fknext]').click()")
        while J("__tj.TJ.ui.q.st")!='end':
            if J("__tj.TJ.ui.q.st")=='call':
                calls+=1;f=J(FIT);ok('call fits',not f,f);J("()=>{document.querySelector('[data-tj^=\"fkcall:\"]').click();document.querySelector('[data-tj=fkcok]').click()}");continue
            x+=1;f=J(FIT);ok('card fits',not f,(s,f));bi=J("()=>{const q=__tj.TJ.ui.q;return q.L[q.i].b}");i=J("__tj.TJ.ui.q.i");good=x%3
            a='fkgo' if (bi<0)==bool(good) else f'fkbad:{max(bi,0)}'
            J("a=>document.querySelector('[data-tj=\"'+a+'\"]').click()",a);f=J(FIT);ok('answer fits',not f,(s,f))
            if x in(3,40,90):g.screenshot(path=f'/tmp/rv/s/{tag}_{x}.png')
            stay=J("__tj.TJ.ui.q.i");x in(4,41) and g.wait_for_timeout(5500);ok('waits for Next',J("__tj.TJ.ui.q.i")==stay and J("!!document.querySelector('[data-tj=fknext]')"));J("()=>document.querySelector('[data-tj=fknext]').click()");x%9 or ok('a double tap does not skip it',J("__tj.TJ.ui.q.i")==stay);J("()=>{__tj.TJ.ui.q.ta=0;const b=document.querySelector('[data-tj=fknext]');b&&b.click()}");ok('moves on',J("__tj.TJ.ui.q.st")in('end','call') or J("__tj.TJ.ui.q.i")==i+1)
        f=J(FIT);ok('end fits',not f,f);ok('counted',J("__tj.FD.qn")==s+1);J("s=>{const F=__tj.FD;F.nm='Test';if(s===3){F.stg=2;F.own=['03','09','02'];F.dr=['ron','imran','kyle']}if(s===6){F.stg=5;F.xk=3;F.own=['03','09','02','04','07','05','12','08','11'];F.dr=['ron','imran','kyle','shaz','bev','dean','gary','marek']}}",s)
        if s==17:g.screenshot(path=f'/tmp/rv/s/{tag}_end.png')
        J("document.querySelector('[data-tj=fkstart]').click()")
    J("()=>document.querySelector('[data-tj=fkquit]').click()");ok('back to the yard',J("!__tj.TJ.ui.q&&!!document.querySelector('.ynav')"))
    ok('no way into a tutorial',J("!/tutorial/i.test(document.querySelector('#tj').innerText)"))
    print(W,H,'played',x,'calls',calls,'ALL PASS' if not bad and not er else 'PROBLEMS',sorted(set(bad)),'errors',er[:3]);b.close()
