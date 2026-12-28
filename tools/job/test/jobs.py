# every kind of desk job, dealt many times and worked out again from its own words. jobs.py [times] [W H tag = also check the fit]
import sys,re
from playwright.sync_api import sync_playwright
N=int(sys.argv[1]) if len(sys.argv)>1 else 400;bad={}
def no(k,why,x=''):
    bad.setdefault((k,why),x) 
def m(t):return float(t.replace('£','').replace(',',''))
def hm(t):
    r=re.search(r'(?:(\d+) h)?\s*(?:(\d+) min)?$',t.strip());return int(r[1] or 0)*60+int(r[2] or 0)
def inch(t):
    r=re.search(r'(\d+) ft(?: (\d+) in)?',t);return int(r[1])*12+int(r[2] or 0)
def rows(j):
    k,L,b=j['k'],j['L'],j['bad'];w=[]
    if k=='inv':
        D={r[0]:r for r in L};q=m(D['Price'][2])+(0 if D['Waiting time'][2]=='None' else m(D['Waiting time'][2]))
        for i,r in enumerate(L):
            n,a,c=r[:3]
            if n in('Order number','Pallets','Price') and a!=c:w.append(i)
            if n=='Waiting time':
                wt=0 if a=='None' else int(a.split()[0])*35
                if (0 if c=='None' else m(c))!=wt:w.append(i)
            if n=='VAT at 20%' and abs(m(c)-q*.2)>.011:w.append(i)
            if n=='Total to pay' and abs(m(c)-q-m(D['VAT at 20%'][2]))>.011:w.append(i)
            if n=='Signed for by' and a=='Nobody':w.append(i)
    elif k=='tac':
        since=0;tot=0;half=0
        for i,r in enumerate(L):
            t=r[1]
            if t.startswith('Rest') and hm(t.split(', ')[1])<540:w.append(i)
            if t.startswith('Drive'):
                d=hm(t.split(', ')[1]);tot+=d;since+=d
                if d>270:w.append(i);since=270
                elif since>270:w.append(('over',i))
            if t.startswith('Break'):
                d=hm(t.split(', ')[1])
                if d>=45 or half and d>=30:since=0;half=0
                elif since>=235 and (d<30 or not half) :w.append(i);since=0;half=0
                elif d>=15:half=1
            if r[0]=='With no card in' and t!='0 km':w.append(i)
            if r[0]=='Total driving':
                if hm(t)!=tot:w.append(('sum',i))
                if tot>600:w.append(i)
    else:
        B={'file':lambda n,t:('ran out' in t.lower() or n=='Points' and t.startswith('12') or n=='Last DVLA check' and t in('8 months ago','Never') or n=='Medical' and ((lambda a,l:l is not None and (a>=65 and a-l>=1 and a-l!=0 and a>65 or a<65 and a-l>=5))(int(re.search(r'Age (\d+)',t)[1]),(lambda z:int(z[1]) if z else None)(re.search(r'one at (\d+)',t)))) or n=='Right to work' and 'second week' in t),
           'dgd':lambda n,t:(n.startswith('Driver') and not t.startswith('Runs') or n=='Transport document' and not t.startswith('UN ') or n=='Orange plates' and t=='Back only' or n=='Fire extinguishers' and int(re.match(r'\d+',t)[0])<12 or n.startswith('Labels') and 'fallen' in t),
           'rec':lambda n,t:(n=='Inspection sheets' and '6 months' in t or n=='Driver card downloads' and '6 weeks' in t or n=='Lorry unit downloads' and '6 months' in t or n=='Tachograph records' and '3 months' in t or n=='Working time records' and '6 months' in t or n=='Driver defect reports' and 'Thrown' in t or n=='Lorries on the licence' and int(t.split()[0])>int(re.search(r'(\d+) allowed',t)[1]) or n=='Safety inspections' and 'except' in t),
           'vat':lambda n,t:n in('Dinner for a customer','Company car, also used at home','Lorry insurance','Parking fine',"Drivers' wages"),
           'cmr':lambda n,t:(n in('Sender',) and ',' not in t or n=='Going to' and t.startswith('"') or n=='Picked up' and 'no date' in t or n in('Goods','Weight','Special terms') and t.startswith('"') or n=='Originals' and not t.startswith('3')),
           'gmr':lambda n,t:(n=='Passport' and ('11 years' in t or 'in 2 months' in t) or n=='Days in the EU' and int(t.split()[0])+int(re.search(r'trip is (\d+)',t)[1])>90 or n=='GMR' and t.startswith('"') or n=='Security checklist' and 'Blank' in t or n=="Operator's licence" and 'drawer' in t or n=='Trailer' and 'Never' in t)}[k]
        w=[i for i,r in enumerate(L) if B(r[0],r[1])]
    want=[] if b<0 else [b]
    if w!=want:no(k,'wrong row',(w,b,L))
def pick(j):
    k,O=j['k'],j['O'];r=[o for o in O if o[2]]
    if len(r)!=1:no(k,'not one right',O);return
    if len({str(o[0]) for o in O})!=len(O):no(k,'same option twice',O)
    r=r[0];q=j.get('q','')
    if k=='price':
        st,mi,pm=re.search(r'driver: £([\d,.]+)\. (\d+) miles at £([\d.]+)',q).groups();ex=re.search(r'mile\. .*?: £(\d+)',q);c=m(st)+int(mi)*float(pm)+(int(ex[1]) if ex else 0)
        if j['s'].startswith("They'll"):
            of=m(re.search(r'£([\d,]+)',j['s'])[1])
            if not (of<c and r[0]=='Turn it down'):no(k,'low offer',(c,j))
        else:
            top=m(re.search(r'£([\d,]+)',j['s'])[1]);ok=[o[0] for o in O if c<m(o[0])<top]
            if ok!=[r[0]]:no(k,'price',(c,top,O))
    if k=='load':
        lim,em,kg,sp=re.search(r'Limit (\d+) tonnes\. Empty, it weighs ([\d.]+) tonnes\. Each pallet is ([\d,]+) kg.*room for (\d+)',q).groups();n=min(int((int(lim)-float(em))*1000/m(kg)+1e-6),int(sp))
        if int(r[0].split()[0])!=n:no(k,'pallets',(n,j))
    if k=='route':
        h=inch(j['s']);ok=[o[0] for o in O if 'ft' in o[1] and inch(o[1])>h]
        if ok!=[r[0]]:no(k,'route',j)
    if k=='fs':
        a,b=re.search(r'bank: £([\d,]+)\. .*: £([\d,]+)',q).groups();t=m(a)+m(b);n=int((t-8000)//4500)+1
        if int(r[0].split()[0])!=n:no(k,'lorries',(n,j))
    if k=='rota':
        d=hm(re.search(r'with (.*) of',j['t'])[1])
        for o in O:
            a,b=[hm(x) for x in re.search(r'week (.*), last week (.*)$',o[1]).groups()];ok=a+d<=3360 and a+b+d<=5400
            if ok!=bool(o[2]):no(k,'rota',(o,d))
    if k=='clm':
        if 'CMR' in q:
            kg=m(re.match(r'([\d,]+) kg',q)[1]);v=8.33*kg*1.05
        else:v=float(re.match(r'([\d.]+) tonnes',q)[1])*1300
        if abs(m(r[0])-v)>1:no(k,'claim',(v,j))
    if k=='hire':
        for o in O:
            t=' '.join(z[1] for z in o[1]);a='artic' in j['s'];b='C only' in t or 'C1' in t or "Won't" in t or 'Ran out' in t or 'Never' in t or 'Lost' in t or "bring it" in t or (a and 'C+E' not in t)
            if b==bool(o[2]):no(k,'hire',o)
FIT="""()=>{document.getAnimations().forEach(a=>{try{a.finish()}catch(e){}});const r=[],s=document.querySelector('.tjsh2');s.querySelectorAll('*').forEach(e=>{const b=e.getBoundingClientRect();if(!b.width||e.closest('svg'))return;if(b.left<-1||b.right>innerWidth+1)r.push('off '+e.textContent.slice(0,30));if(!e.children.length&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline')r.push('clip '+e.textContent.slice(0,40))});if(document.querySelector('#tjover').textContent.match(/undefined|NaN|null/))r.push('bad text');return [...new Set(r)].slice(0,3)}"""
with sync_playwright() as p:
    b=p.chromium.launch();W,H=(int(sys.argv[2]),int(sys.argv[3])) if len(sys.argv)>3 else (393,852);g=b.new_page(viewport={'width':W,'height':H});er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1')");g.goto('http://localhost:8811/index.html#job');g.wait_for_timeout(1200);J=g.evaluate
    J("()=>{const F=__tj.FD;F.nm='Test';F.qn=20;F.n.up=1;F.stg=6;F.own=['03','09','02','04','07','05','12','08','11'];F.dr=['ron','imran','kyle','shaz','bev','dean','gary','marek'];__tj.TJ.ui.over=''}")
    ks=J("Object.keys(__tj.GJB)");tot=0;lens=[0,0,0];odds={}
    for k in ks:
        if k=='hire':J("__tj.FD.dr=['ron','imran','kyle']")
        D=J("([k,n])=>{const o=[];for(let i=0;i<n;i++)o.push(__tj.GJB[k].gen());return o}",[k,N])
        for j in D:
            tot+=1
            if j['fm']=='rows':
                rows(j);odds.setdefault(k,[0,0]);odds[k][0 if j['bad']<0 else 1]+=1
                if j['bad']>=0 and not j['why']:no(k,'no reason',j)
            else:
                pick(j)
                if k not in('hire','price','load','fs','clm','rota','route'):
                    L=sorted(len(o[0]) for o in j['O']);r=[len(o[0]) for o in j['O'] if o[2]][0];lens[0]+=1;lens[1]+=r==L[-1];lens[2]+=r==L[0]
        if k=='hire':J("__tj.FD.dr=['ron','imran','kyle','shaz','bev','dean','gary','marek']")
        if len(sys.argv)>3:  # on screen, before and after
            for t in range(6):
                J("([k,n])=>{const F=__tj.FD;if(k==='hire')F.dr=['ron','imran','kyle'];F.jb=[__tj.GJB[k].gen()];__tj.fmClick('fjob','0',document.body)}",[k,t]);f=J(FIT)
                if f:no(k,'fit',f)
                if t<1:g.wait_for_timeout(80);g.screenshot(path=f'/tmp/rv/s/{sys.argv[4]}_{k}.png')
                J("t=>{const j=__tj.fmJob(),r=j.fm==='rows'?(j.bad<0?'ok':j.bad):j.O.findIndex(o=>o[2]),w=j.fm==='rows'?(j.bad<0?0:'ok'):j.O.findIndex(o=>!o[2]);__tj.fmClick('fjt',''+(t%2?w:r),document.body)}",t);f=J(FIT)
                if f:no(k,'fit after',f)
                if t==1:g.wait_for_timeout(80);g.screenshot(path=f'/tmp/rv/s/{sys.argv[4]}_{k}x.png')
    print('dealt',tot,'nothing wrong with it:',{k:round(v[0]/sum(v),2) for k,v in odds.items()},'right one longest %d%% shortest %d%%'%(100*lens[1]/lens[0],100*lens[2]/lens[0]))
    for k,v in list(bad.items())[:12]:print('FAIL',k,str(v)[:420])
    print('ALL PASS' if not bad and not er else 'PROBLEMS','errors',er[:3]);b.close()
