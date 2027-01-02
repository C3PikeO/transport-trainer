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
           'ppr':lambda n,t:(n=='Vehicle tax' and not t.startswith('Taxed by you') or n=='Annual test' and 'Never' in t and int(re.search(r'(\d+) months',t)[1])>12 or n=='Ministry plate' and (lambda a:int(a[1].replace(',',''))>int(a[0].replace(',','')))(re.findall(r'[\d,]{5,}',t)) or n=='Changes' and 'told' in t or n.startswith('Keeper') and t!='Your firm' or n=='Number plates' and 'Trade' in t),
           'slip':lambda n,t:(n=='Pay' and float(re.search(r'£([\d.]+)',t)[1])<12.71 or n=='Holiday' and int(t.split()[0])<28 or n=='Pension' and 'Only' in t or n=='Weekly hours' and 'opt out' in t or n=='Right to work' and 'first week' in t or n=='Insurance for staff' and not t.startswith('£5') or n=='Payslip' and t.startswith('A text')),
           'agd':lambda n,t:(t.startswith('"') or t.startswith('After his') or t.startswith('Nobody') or n=='His pay' and int(re.search(r'Week (\d+)',t)[1])>12 and 'less' in t),
           'trm':lambda n,t:(n=='Price' and 'fixed' in t or n=='Waiting' and 'as long' in t or n=='Damage' and 'full value' in t or n=='The run' and 'Aberdeen' in t or n in('Payment','Service') and t.startswith('"') or n=='Weight' and '30' in t),
           'coy':lambda n,t:(t=='None yet' or "hasn't" in t or "Nobody's told" in t or 'sole trader' in t or 'after 3 months' in t or 'anybody' in t),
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
    # could it really happen? (2 Jan 2027: a driver with 15 points still at work, a tile firm sending cheese)
    if j.get('L'):
        L=j['L'];T={r[0]:r[1] for r in L if len(r)>1}
        if k=='cmr':
            town={'Weir Timber':'Bristol','Coombe Dairy':'Exeter','Harbour Tiles':'Swansea','Orchard Paper':'Gloucester'};gd={'Weir Timber':'timber','Coombe Dairy':'cheese','Harbour Tiles':'tiles','Orchard Paper':'paper'}
            f=next((n for n in town if T.get('Sender','').startswith(n)),None)
            if f and 'Picked up' in T and not T['Picked up'].startswith(town[f]):no(k,'another town',T)
            if f and 'Goods' in T and 'Various' not in T['Goods'] and gd[f] not in T['Goods']:no(k,'another firm\'s goods',T)
        if k=='file' and re.match('(Bev|Shaz)',j['t']) and re.search(r'\b(he|his|him)\b',str(L)):no(k,'he for she',L)
    if k=='route':
        mi=[int(re.search(r'(\d+) miles',o[0])[1]) for o in O]
        if len(set(mi))<3 or 'short' in str(O).lower():no(k,'miles',O)
    if k=='spd' and 'dual' in q and re.search('Oban|Dumfries|Hereford',q):no(k,'no dual carriageway there',q)
    if k=='rota':
        for o in O:
            if hm(re.search(r'week (.*), last',o[1])[1])>47*60:no(k,'more than 5 legal days',o)
        d=hm(re.search(r'with (.*) of',j['t'])[1])
        for o in O:
            a,b=[hm(x) for x in re.search(r'week (.*), last week (.*)$',o[1]).groups()];ok=a+d<=3360 and a+b+d<=5400
            if ok!=bool(o[2]):no(k,'rota',(o,d))
    if k=='clm':
        if 'CMR' in q:
            kg=m(re.match(r'([\d,]+) kg',q)[1]);v=8.33*kg*1.05
        else:v=float(re.match(r'([\d.]+) tonnes',q)[1])*1300
        if abs(m(r[0])-v)>1:no(k,'claim',(v,j))
    if k=='pts':
        new=re.search(r'test (\d+) months ago',q);L=[(int(a),int(b)) for a,b in re.findall(r'(\d+) from (\d+) months ago',q)];n=sum(a for a,b in L if b<=36)+int(re.search(r': (\d) points',j['s'])[1]);w='loses' if new and int(new[1])<24 and n>=6 else 'facing' if n>=12 else 'can still'
        if w not in r[0]:no(k,'points',(w,j))
        if any(sum(x for x,y in L if y<=d and d-y<=36)>=12 for _,d in L):no(k,'already at 12 before today',q)
    if k=='spd':
        v=int(j['t'].split()[0]);small='7.5' in j['t'];S='Scotland' in q;D='dual' in q;import datetime;l=(60 if D else 50) if small or not S or datetime.date.today()>=datetime.date(2027,4,1) else (50 if D else 40)
        if r[0]!=f"{'Over' if v>l else 'Inside'} the limit of {l}":no(k,'speed',(l,j))
    if k=='late':
        a,d=re.search(r'bill was £([\d,.]+), and it.s (\d+) days',q).groups();a=m(a);v=a*.12*int(d)/365+(40 if a<1000 else 70 if a<10000 else 100)
        if abs(m(r[0])-v)>.51:no(k,'interest',(v,j))
    if k=='room':
        A,S=[int(x) for x in re.findall(r'\d+',j['s'])];n=S+int(re.search(r'buying (\d+)',q)[1]);h=re.search(r'hiring (\d+)',q);s=re.search(r'month\. (\d+) lorr|buying \d+ lorr\w+\. (\d+) lorr',q);n+=int(h[1]) if h else 0;n-=int(s[1] or s[2]) if s else 0
        if ('bigger' in r[0])!=(n>A) or f'is {n}.' not in r[3]:no(k,'room',(A,n,j))
    if k=='wide':
        if 'metre-wide' in j['t']:
            D=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];i=D.index(j['t'].split()[-1])+7;c=0
            while c<2:
                i-=1;c+=i%7<5
            i-=1
            while i%7>4:i-=1
            if D[i%7]!=r[0]:no(k,'notice',(D[i%7],j))
        else:
            w,l=[float(x) for x in re.search(r'([\d.]+) m wide and ([\d.]+) m long',q).groups()];x='special' if w>6.1 else 'VR1' if w>5 else 'clear' if w>3 or l>18.75 else 'No police'
            if x not in r[0]:no(k,'wide',(x,j))
    if k=='gbh':
        d,D=[hm(x) for x in re.search(r'^(.*?) of driving, (.*?) on duty',q).groups()];x='driving' if d>600 else 'duty' if D>660 and 'never drives' not in q.lower() else 'legal'
        if D<d or x not in r[0]:no(k,'gb',(x,j))
    if k=='bid':
        lv={'Bronze':1,'Silver':2,'Gold':3}[re.search(r'FORS (\w+)',q)[1]];st=int(re.search(r'(\d) star',q)[1]);kit='full safety kit' in q
        for o in O:
            t=o[0];ok=lv>=3 if 'Gold' in t else lv>=2 if 'Silver' in t or 'CLOCS' in t else True if 'Bronze' in t else st>=3 or kit
            if ok!=bool(o[2]):no(k,'bid',(o,j))
    if k=='ban':
        F=any(x in j['t'] for x in('Lyon','Lille','Reims'));t=re.match(r'(\d\d):(\d\d) on (\w+)',j['t']);s=int(t[1])+int(t[2])/60+(24 if t[3]=='Sunday' else 0);h=hm(re.search(r'There.s (.*) of driving',q)[1])/60;b=22 if F else 24;x='wait' if b<=s<46 else 'all the way' if s>=46 or s+h<=b else 'only until'
        if x not in r[0] or 'only' in r[0] and ('22:00' in r[0])!=F:no(k,'ban',(x,j))
    if k=='dat':
        D=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
        if 'laptop' in j['t']:
            d,h=re.search(r'on (\w+) at (\S+)\. ',q).groups()
            if r[0]!=f'{D[(D.index(d)+3)%7]}, {h}':no(k,'72 h',j)
        else:
            M='January February March April May June July August September October November December'.split();d,mo=re.search(r'came on (\d+) (\w+)',q).groups()
            if r[0]!=f'{d} {M[(M.index(mo)+1)%12]}':no(k,'month',j)
    if k=='hire':
        for o in O:
            t=' '.join(z[1] for z in o[1]);a='artic' in j['s'];b='C only' in t or 'C1' in t or "Won't" in t or 'Ran out' in t or 'Never' in t or 'Lost' in t or "bring it" in t or (a and 'C+E' not in t)
            if b==bool(o[2]):no(k,'hire',o)
FIT="""()=>{document.getAnimations().forEach(a=>{try{a.finish()}catch(e){}});const r=[],s=document.querySelector('.tjsh2');s.querySelectorAll('*').forEach(e=>{const b=e.getBoundingClientRect();if(!b.width||e.closest('svg'))return;if(b.left<-1||b.right>innerWidth+1)r.push('off '+e.textContent.slice(0,30));if(!e.children.length&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline')r.push('clip '+e.textContent.slice(0,40))});if(document.querySelector('#tjover').textContent.match(/undefined|NaN|null/))r.push('bad text');return [...new Set(r)].slice(0,3)}"""
with sync_playwright() as p:
    b=p.chromium.launch();W,H=(int(sys.argv[2]),int(sys.argv[3])) if len(sys.argv)>3 else (393,852);g=b.new_page(viewport={'width':W,'height':H});er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1')");g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(1200);J=g.evaluate
    J("()=>{const F=__tj.FD;F.nm='Test';F.qn=20;F.n.up=1;F.stg=6;F.own=['03','09','02','04','07','05','12','08','11'];F.dr=['ron','imran','kyle','shaz','bev','dean','gary','marek'];__tj.TJ.ui.over=''}")
    ks=J("Object.keys(__tj.GJB)");tot=0;lens=[0,0,0];odds={};sorts={}
    for k in ks:
        if k=='hire':J("__tj.FD.dr=['ron','imran','kyle']")
        D=J("([k,n])=>{const o=[];for(let i=0;i<n;i++)o.push(__tj.GJB[k].gen());return o}",[k,N])
        for j in D:
            tot+=1
            if j['fm']=='rows':
                rows(j);odds.setdefault(k,[0,0]);odds[k][0 if j['bad']<0 else 1]+=1
                if j['bad']>=0 and not j['why']:no(k,'no reason',j)
            elif j['fm']=='sort':
                S=j['S'];sorts[k]=sorts.get(k,set())|{x[0] for x in S}
                if len(S)!=4 or len({x[0] for x in S})!=4 or len({x[1] for x in S})<2 or any(not x[2] or not 0<=x[1]<len(j['B']) for x in S):no(k,'sort',j)
            else:
                pick(j)
                if k not in('hire','price','load','fs','clm','rota','route','pts','spd','late','room','wide','gbh','bid','ban'):
                    L=sorted(len(o[0]) for o in j['O']);r=[len(o[0]) for o in j['O'] if o[2]][0];lens[0]+=1;lens[1]+=r==L[-1];lens[2]+=r==L[0]
        if k=='hire':J("__tj.FD.dr=['ron','imran','kyle','shaz','bev','dean','gary','marek']")
        if len(sys.argv)>3:  # on screen, before and after
            for t in range(6):
                J("([k,n])=>{const F=__tj.FD;if(k==='hire')F.dr=['ron','imran','kyle'];F.jb=[__tj.GJB[k].gen()];__tj.fmClick('fjob','0',document.body)}",[k,t]);f=J(FIT)
                if f:no(k,'fit',f)
                if t<1:g.wait_for_timeout(80);g.screenshot(path=f'/tmp/rv/s/{sys.argv[4]}_{k}.png')
                J("t=>{const j=__tj.fmJob(),r=j.fm==='rows'?(j.bad<0?'ok':j.bad):j.fm==='sort'?0:j.O.findIndex(o=>o[2]),w=j.fm==='rows'?(j.bad<0?0:'ok'):j.fm==='sort'?0:j.O.findIndex(o=>!o[2]);if(j.fm==='sort'){j.S.forEach((x,i)=>__tj.fmClick('fjs',i+'.'+(t%2&&i<2?(x[1]+1)%j.B.length:x[1]),document.body));__tj.fmClick('fjt','go',document.body);return}__tj.fmClick('fjt',''+(t%2?w:r),document.body)}",t);f=J(FIT)
                if f:no(k,'fit after',f)
                if t==1:g.wait_for_timeout(80);g.screenshot(path=f'/tmp/rv/s/{sys.argv[4]}_{k}x.png')
    print('sorts, lines each:',{k:len(v) for k,v in sorts.items()})
    print('dealt',tot,'nothing wrong with it:',{k:round(v[0]/sum(v),2) for k,v in odds.items()},'right one longest %d%% shortest %d%%'%(100*lens[1]/lens[0],100*lens[2]/lens[0]))
    for k,v in list(bad.items())[:12]:print('FAIL',k,str(v)[:420])
    print('ALL PASS' if not bad and not er else 'PROBLEMS','errors',er[:3]);b.close()
