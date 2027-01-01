# The six games of 31 Dec 2026: Fill the week, Price the job, The wall planner, Tanker delivery, What happened here?, What's in the drum?
# python3 tools/job/test/new6.py W H tag [N] [shots]; needs http.server on 8811 (PORT to change it). ONLY=rules,play,badly,lesson  K=week,price,...  GL=1 for 3D
# The rules are written out again here from the regulations and the official guides, and work from what the player is shown, so a wrong answer in the game shows up.
import sys,json,re,os,random,math
from datetime import date,timedelta
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];N=int(sys.argv[4]) if len(sys.argv)>4 else 30;SH=len(sys.argv)>5;GL=os.environ.get('GL')
ONLY=(os.environ.get('ONLY') or 'rules,play,badly,lesson').split(',');KS=(os.environ.get('K') or 'week,price,wall,tank,inv,drum').split(',');bad=[];cnt={};random.seed(int(os.environ.get('SEED','7')))
def no(c,t):
    cnt['n']=cnt.get('n',0)+1
    if not c:
        bad.append(t)
        if len(bad)<40:print('  BAD',t[:420],flush=True)
FD=dict(gv=5,v=2,b=52000,tot=90000,stg=3,bd={x:1 for x in 'ws load tac back lot sign safe route week price wall tank inv drum'.split()},own=['04','03','09','02'],dr=['ron','shaz','imran','kyle'],l={'03':6},tier=2,qn=12,ng=9,nm='Hussey Haulage',co=0)
# ---------- Fill the week. Assimilated Regulation 561/2006 articles 4, 6, 8; RTWR 2005 (60 hours, 10 at night)
def week(d,L,c=None):
    if d.get('own') and c is None:
        L=sorted(L,key=lambda j:j['s']);E=[j['s'] for j in L[1:]]+[d['nx']];r=[week(d,L,i) for i,j in enumerate(L) if E[i]-j['e']-d['own']>=9]
        return '' if '' in r else (r or ['owed rest'])[0]
    L=sorted(L,key=lambda j:j['s']);dr=w=0;ten=red=0;w0=d['w0'];last=None
    for j in L:
        if d['lic']=='C' and j['need']=='C+E':return 'licence'
        if j['d'] in d['off'] or int((j['e']-.01)//24) in d['off']:return 'day off'
    for a,b in zip(L,L[1:]):
        if b['s']<a['e']:return 'overlap'
    for i,j in enumerate(L):
        nxt=L[i+1]['s'] if i+1<len(L) else d['nx'];gap=nxt-j['e']-(d['own'] if c==i else 0);inside=min(gap,j['s']+24-j['e'])
        if inside<9:return 'daily rest'
        if inside<11:
            red+=1
            if red>3:return '4th reduced rest'
        if j['e']>w0+144:return 'weekly rest late'
        if gap>=(45 if d['wl']<45 else 24):w0=nxt;red=0;last=gap
        dr+=j['dr'];w+=j['w']
        if j['dr']>10:return 'over 10'
        if j['dr']>9:
            ten+=1
            if ten>2:return 'third long day'
        if any(j['s']<24*k+4 and j['e']>24*k for k in range(8)) and j['w']>10:return 'night work'
    if dr>56:return 'over 56'
    if dr+d['prev']>90:return 'over 90'
    if w>(d.get('cap') or 60):return 'working time'
    if L and last is None:return 'no weekly rest'
    return ''
def rweek(J):
    dis=0
    for lv in range(1,10):
        for _ in range(max(2,N//4)):
            r=J("""lv=>{const x=__tj.fw.deal(lv),A=[x.sol];for(let i=0;i<14;i++){const a={};x.J.forEach(j=>a[j.id]=Math.random()<.65?x.sol[j.id]:Math.floor(Math.random()*x.D.length));A.push(a)}return{D:x.D,J:x.J,A:A.map(a=>[a,x.D.map((d,i)=>__tj.fw.iss(d,x.J.filter(j=>a[j.id]===i),1).map(o=>o[0]))])}}""",lv)
            for q,(a,iss) in enumerate(r['A']):
                for i,d in enumerate(r['D']):
                    L=[j for j in r['J'] if a[j['id']]==i]
                    if not L:continue
                    m=week(d,L);g=iss[i]
                    if q==0:no(not m and not g,f'week {lv}: planned answer breaks a rule: {m} {g}')
                    no(bool(m)==bool(g),f"week {lv}: mine {m or 'legal'}, game {g} for {d} {[(j['s'],j['e'],j['dr'],j['w']) for j in L]}")
                    dis+=1
    print('  weeks checked',dis)
# ---------- Price the job
def rprice(J):
    for lv in range(1,12):
        for _ in range(N):
            for j in J("lv=>__tj.pz.deal(lv).map(j=>({...j}))",lv):
                k=j['k'];ok=[b for b in j['B'] if b.get('ok')];c=sum(b['v'] for b in ok)
                for b in j['B']:
                    m=re.match(r'^([\d,]+) miles at (\d+)p$',b['how'])
                    if m:no(abs(b['v']-int(m[1].replace(',',''))*int(m[2])/100)<=1,f'price {k}: {b}')
                    m=re.match(r'^(\d+) × £(\d+)$',b['how'])
                    if m:no(b['v']==int(m[1])*int(m[2]),f'price {k}: {b}')
                    m=re.match(r'^£([\d,]+) ÷ (\d+) × (\d+)$',b['how'])
                    if m:no(abs(b['v']-int(m[1].replace(',',''))/int(m[2])*int(m[3]))<=1,f'price {k}: {b}')
                    m=re.match(r'^(\d+) at £(\d+) each$',b['how'])
                    if m:no(b['v']==int(m[1])*int(m[2]),f'price {k}: {b}')
                    if not b.get('ok'):no(bool(b.get('why')),f'price {k}: no reason for {b}')
                    if b.get('ok') and 'miles' in b['n'].lower() and k not in('back',):no('there and back' in b['n'],f'price {k}: only one way? {b}')
                if j['md']=='margin':
                    m=int(re.search(r'(\d+)% of the price',j['t'])[1]);no(abs(j['best']-c/(1-m/100))<=1,f"margin {c} {m} {j['best']}");continue
                low=min(r['p'] for r in j['R']);no(j['best']<=low*(1+j['pr'])+3,f"price {k}: best {j['best']} loses to {low} pr {j['pr']}")
                if k=='low':no(j['best']<c,f'price low: {j["best"]} covers {c}')
                elif k!='same':no(j['best']>c,f'price {k}: best {j["best"]} under cost {c}')
                no(abs(j['best']-c)>8,f'price {k}: too close to call')
# ---------- The wall planner. DVSA guide 4.2, 4.3; annual test date kept if it's no more than 2 months early
def mon(q,w):return date(2027,1,4)+timedelta(days=7*(q+w-1))
def wall(x,P):
    out=set();per={}
    for p in P:per.setdefault(p['w'],set()).add(p['v'])
    for w,v in per.items():
        cap=0 if x.get('shut')==w or (x['pk'] and x['pk'][0]<=w<=x['pk'][1]) else x['cap']
        if len(v)>cap:out.add('cap')
    for v,L in enumerate(x['L']):
        I=sorted(p['w'] for p in P if p['v']==v and p['k']=='I');last=L['last'];late=0
        for w in range(1,27):
            off=L.get('off') and L['off'][0]<=w<=L['off'][1]
            if w in I:last=w
            if off:continue
            if L.get('off') and w==L['off'][1]+1:
                if not any(L['off'][1]-1<=i<=L['off'][1] for i in I):out.add('return')
                last=max(last,w if not any(L['off'][1]-1<=i<=L['off'][1] for i in I) else last)
            if w-last>L['iv']:late=1
        if late:out.add('late')
        for k in 'MCT':
            if L.get(k):
                b=[p['w'] for p in P if p['v']==v and p['k']==k]
                if not b or min(b)>L[k]:out.add(k)
                elif k=='M' and min(b)<L['Me']:out.add('M')
    return out
def rwall(J):
    MN=['January','February','March','April','May','June','July','August','September','October','November','December']
    for lv in range(1,10):
        for _ in range(max(2,N//3)):
            r=J("""lv=>{const x=__tj.wl.deal(lv),o=[];const t=P=>{const y={...x,P};return[P,[...new Set(__tj.wl.all(y).map(q=>q[1]))]]};o.push(t(x.sol.P));for(let i=0;i<10;i++){const P=x.sol.P.map(p=>({...p})),z=Math.floor(Math.random()*P.length);if(Math.random()<.5)P.splice(z,1);else P[z].w=Math.max(1,Math.min(26,P[z].w+Math.floor(Math.random()*9)-4));o.push(t(P))}return{x:{L:x.L,pk:x.pk,cap:x.cap,w0:x.w0,shut:x.shut},o}}""",lv);x=r['x']
            for L in x['L']:
                lo={'10 to 13':(10,13),'6 to 10':(6,10),'4 to 6':(4,6),'4':(4,4),'6 at the most':(1,6)}[L['b'][1]];no(lo[0]<=L['iv']<=lo[1],f"wall: every {L['iv']} for {L['b']}")
                if L.get('M'):
                    d,m=L['Mt'].split();m=MN.index(m)+1;end=date(2027,m,int(d));no((end+timedelta(days=1)).day==1,f'wall: {L["Mt"]} is not a month end');no(mon(x['w0'],L['M'])+timedelta(days=6)<=end,f"wall: week {L['M']} ends after {end}");no(mon(x['w0'],L['M']+1)+timedelta(days=6)>end,'wall: a later week would do')
                    e0=date(2027 if m>2 else 2026,(m-3)%12+1,1);e2=(e0+timedelta(days=32)).replace(day=1)-timedelta(days=1);no(mon(x['w0'],L['Me'])>=e2 or L['Me']==1,f"wall: test from {mon(x['w0'],L['Me'])}, earliest {e2}")
            for i,(P,g) in enumerate(r['o']):
                m=wall(x,P);G=set('return' if q=='ret' else q for q in g)
                if i==0:no(not m and not G,f'wall {lv}: planned answer wrong {m} {G}')
                else:no(bool(m)==bool(G),f"wall {lv}: mine {m}, game {G}")
# ---------- Tanker delivery. HSE L133; ADR 4.3.2.2.4 (80/20), 6.8.2.4.3 (3 years), 9.1.1.2 (FL), 5.3.2.1 (plates)
def rtank(J):
    fl={'unl','sup','eth','ace','tol'};order=['unl','sup','ker','dsl']
    for lv in range(1,13):
        for _ in range(N):
            x=J("lv=>{const x=__tj.tk.deal(lv);if(x.kd==='term'){__tj.tk.pick(x);x.hi=__tj.tk.hi(x.C)}return x}",lv);C,K=x['C'],x['K']
            if x['kd']=='fuel':
                room=[k['safe']-k['has'] for k in K]
                for k in K:no(abs(k['safe']/k['cap']-.97)<.006 and k['has']>0,f'tank: safe level {k}')
                def best(i,R):
                    if i==len(C):return 0
                    o=[best(i+1,R)+1]
                    for j,k in enumerate(K):
                        if k['pr']==C[i]['pr'] and R[j]>=C[i]['v']:q=R[:];q[j]-=C[i]['v'];o.append(best(i+1,q))
                    return min(o)
                no(best(0,room)==x['no'],f"tank: {best(0,room)} stay on board, game says {x['no']}")
            elif x['kd']=='chem':
                k=K[C[0]['to']];no(k['pr']==x['pr'],'tank: wrong target');no(k['safe']-k['has']>=C[0]['v'],'tank: no room');no(abs(k['safe']-k['cap']*.95)<1,'tank: 95%')
            else:
                hi=min((c['pr'] for c in C),key=order.index);no(x['hi']=={'unl':'3YE/1203','sup':'3YE/1203','ker':'3Y/1223','dsl':'3Y/1202'}[hi],f"tank plates {x['hi']} {hi}");g=0
                for o in x['PO']:
                    e=0
                    if o['ap']!='FL' and any(c['pr'] in('unl','sup','ker','dsl') for c in C):e=1
                    if o['in']>36:e=1
                    m=re.match(r'One ([\d,]+)-litre tank, no baffles',o['kd'])
                    if m:f=sum(c['v'] for c in C)/int(m[1].replace(',',''));e=e or .2<f<.8
                    m=re.match(r'(\d+) compartments of ([\d,]+) litres',o['kd'])
                    if m:e=e or int(m[1])<len(C) or any(c['v']>int(m[2].replace(',',''))*.97 for c in C)
                    g+=not e;no(bool(e)==bool(o.get('why')),f'tank pick: {o} {[c["v"] for c in C]}')
                no(g==1,f'tank pick: {g} would do')
# ---------- What happened here? HSG245; RIDDOR 2013 regs 4 and 12
def rinv(J):
    D=J("()=>{const N=__tj.cs.N;return{N:JSON.parse(JSON.stringify(N)),I:__tj.cs.I,W:__tj.cs.W}}");seen=set()
    for k,P in D['N'].items():
        no(len(P['T'])==3,k)
        for t,Q in enumerate(P['T']):
            sp=[e for e in P['E'] if e not in Q.get('no',[])];w=f'inv {k}{t}'
            for e in sp:no(e in Q['bad'] or e in P['ok'],f'{w}: nothing to see at {e}')
            for e in Q['bad']:no(e in sp,f'{w}: {e} is not there')
            no(2<=len(Q['bad'])<=len(sp)-2,f'{w}: {len(Q["bad"])} of {len(sp)} matter');L=[c[1] for c in Q['c']];no(L.count('r')==1 and 'i' in L and 'u' in L and len(L)==4,f'{w}: causes {L}')
            no(any(z in Q['c'][L.index('r')][0].lower() for z in('nobody','managers','management','no plan','no rule','a lorry was cancelled','near misses were','the loading instructions','there was no')),f'{w}: root is not management: {Q["c"][L.index("r")]}')
            for q in Q['q']:no(q[1].endswith('?') or re.match(r'(Tell me|Talk me)',q[1]),f'{w}: {q[1]}');no(not re.match(r'(Did|Was|Were|Is|Are|Do|Have|Can)\b',q[1]),f'{w}: closed question {q[1]}')
            o=[Q['r'][i][0] for i in(1,2,3)];no(len(set(o))==3,f'{w}: records');no(all("That isn't it" in Q['r'][i][1] or 'knew that' in Q['r'][i][1] for i in(2,3)),f'{w}: record words');seen.add(Q['s'])
    no(len(seen)==18,'inv: 18 different answers')
    for i in D['I']:
        t=i[1]+' '+i[0];d=None
        m=re.search(r'off for (\d+) days|off for (\d+) days',t) or re.search(r'signed \{o\} off for (\d+) days',t)
        if m:d=int([z for z in m.groups() if z][0])
        m=re.search(r'on \w+ the (\d+)th, and came back on \w+ the (\d+)th',t)
        if m:d=int(m[2])-int(m[1])-1
        spec=bool(re.search(r'broken .*(wrist|ankle|arm|leg)|knocked out',t)) and 'toe' not in t
        a=0 if spec else 1 if d and d>7 else 2;no(a==i[2],f'inv RIDDOR: {t} -> {a}, game {i[2]}')
        m=re.search(r'on (\w+) the (\d+)th, and came back on (\w+) the (\d+)th',t)
        if m:DY=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];no((DY.index(m[1])+int(m[4])-int(m[2]))%7==DY.index(m[3]),f'inv: days of the week {t}')
# ---------- What's in the drum? ADR 2.2.3.1.3, 2.2.8.1.5, 2.2.61.1.7, 2.1.3.10, 4.1.1.15, 6.1.3, 5.4.1.1.1
T8=lambda m:'I' if m<=3 else 'II' if m<=60 else 'III' if m<=240 else ''
T6=lambda v:'I' if v<=5 else 'II' if v<=50 else 'III' if v<=300 else ''
R={'8':{'I':['3 I']*3,'II':['8 I','3 II','3 II'],'III':['8 I','8 II','3 III']},'6.1':{'I':['3 I']*3,'II':['3 I','3 II','3 II'],'III':['6.1 I','6.1 II','3 III']}}
def rdrum(J):
    Y=date.today().year;G=['I','II','III'];kinds=set()
    for lv in [1,2,3,4,5,6,8]:
        for _ in range(N*2):
            r=J("lv=>{const s=__tj.dr.deal(lv),A=__tj.dr.ans(s);return A?{s,A,P:__tj.dr.pack(s,A),E:__tj.dr.entry(s,A),L:__tj.dr.line(s,A)}:{s}}",lv);s=r['s'];kinds.add(s['lab'])
            if 'A' not in r:continue
            A=r['A'];f=[]
            if s.get('fl') is not None and s['fl']<=60:f.append(('3','I' if s['bp']<=35 else 'II' if s['fl']<23 else 'III'))
            if s.get('sk'):f.append(('8',T8(s['sk'])))
            if s.get('ld'):f.append(('6.1',T6(s['ld'])))
            for k,c in(('burn','4.1'),('water','4.3'),('ox','5.1')):
                v=(s.get('r') or {}).get(k)
                if not v:continue
                if k=='water':m=re.match(r'(\d+) litres an hour',v[1]);f.append((c,'I' if not m else 'II' if int(m[1])>=20 else 'III'))
                elif k=='burn':m=re.match(r'(\d+) seconds, and the wet part held it for (\d+)',v[1]);f.append((c,'III' if int(m[1])<45 and int(m[2])>=4 else 'II'))
                else:f.append((c,v[0]))
            no(sorted(f)==sorted(tuple(c) for c in s['c']),f"drum {s['lab']}: mine {f}, game {s['c']}")
            if len(f)==1:want=(f[0][0],'',f[0][1])
            else:a=dict(f)['3'];o=[q for q in f if q[0]!='3'][0];m,p=R[o[0]][a][G.index(o[1])].split();want=(m,o[0] if m=='3' else '3',p)
            no(want==(A['m'],A['s'],A['pg']),f"drum {s['lab']}: {want} not {A}")
            g=0
            for o in r['P']:
                e=0;m=re.match(r'^UN (\w+)/([XYZ])([\d.]+)/(S|\d+)/(\d\d)/GB/\d+$',o['m'])
                if not m:e=1
                else:
                    cd,l,d,p,y=m.groups();e|=not{'X':1,'Y':A['pg']!='I','Z':A['pg']=='III'}[l];liq=s['st']=='l'
                    if liq:e|=p=='S';e|=p!='S' and float(d)+1e-9<s['d']
                    else:e|=p!='S';e|=p=='S' and float(d)<140
                    if cd=='1H1':e|=Y-(2000+int(y))>5;no(o.get('y')==2000+int(y),'drum: dates disagree');no(Y-(2000+int(y))!=5,'drum: right on the 5 years')
                g+=not e;no(bool(e)!=bool(o.get('ok')),f"drum pack {s['lab']} {A['pg']} {s.get('d')}: {o}")
            no(g==1,f'drum: {g} packs would do');no(sum(1 for e in r['E'] if e[1])==1 and len(set(e[0] for e in r['E']))==len(r['E']),f"drum entries {r['E']}")
            no(re.match(r"^UN \d{4} [A-Z0-9 ,.'-]+( \(contains [a-z ,]+\))?, \d(\.\d)?( \(\d(\.\d)?\))?, (I|II|III), \([B-E]/?E?\)(, ENVIRONMENTALLY HAZARDOUS)?$",r['L']),f"drum line {r['L']}")
            no(('contains' in r['L'])==('N.O.S.' in r['L']),f"drum: technical name {r['L']}")
    print('  different drums',len(kinds))
RULE=dict(week=rweek,price=rprice,wall=rwall,tank=rtank,inv=rinv,drum=rdrum)
# ---------- playing them: what a careful player does next
PLAY={'tank':r"""()=>{const g=__tj.hg.cur(),x=g.x,S=x.st;if(g.done!==undefined)return 'END';if(x.busy||!S)return '';if(x.ph==='flow')return x.ev?'v':'';if(x.ph==='ev'||S.t==='card'||S.t==='plate')return 'a.'+x.L.findIndex(o=>o[1]);if(S.t==='put')return x.L&&x.L.length&&!g.s?'a.'+x.L.findIndex(o=>o[1]):'s.'+['c0','c1','ex'].find(i=>!x.dn.includes(i));
if(S.t==='room'){const go=(i,R)=>{if(i>=x.C.length)return [];const c=x.C[i];let best=null;x.K.forEach((k,j)=>{if(k.pr===c.pr&&R[j]>=c.v){const q=R.slice();q[j]-=c.v;const r=go(i+1,q);if(!best||r.filter(z=>z>=0).length+1>best.filter(z=>z>=0).length)best=[j,...r]}});return best||[-1,...go(i+1,R)]};return 'r.'+go(x.rc,x.R)[0]}
if(S.t==='which')return 's.p'+x.C[0].to;if(S.t==='pick')return 'k.'+x.PO.findIndex(o=>!o.why);if(S.t==='num'){const k=x.K[0],r=String(Math.round(k.cap*.95-k.has));return x.np===r?'n.k':'n.'+r[x.np.length]}if(x.q&&x.q.length)return 's.'+x.q[0];return ''}""",
'inv':r"""()=>{const g=__tj.hg.cur(),x=g.x,S=x.st;if(g.done!==undefined)return 'END';if(x.busy||!S)return '';if(document.querySelector('#tjhg .csn'))return 'g';if(S.t==='look')return x.at?'m.'+(x.Q.bad[x.at]?1:0):'s.'+x.sp.find(i=>!x.dn[i]);if(S.t==='why')return 'l.'+x.Q.c[x.C[x.ci]][1];return 'a.'+x.L.findIndex(o=>o[1])}""",
'drum':r"""()=>{const g=__tj.hg.cur(),x=g.x,S=x.st;if(g.done!==undefined)return 'END';if(x.busy||!S)return '';if(document.querySelector('#tjhg .csn'))return 'g';if(x.run)return x.run.k==='flash'&&x.run.hit&&!x.run.st?'f':'';if(S.t==='test'&&!x.at)return 's.'+x.ts.find(i=>!x.dn[i]);if(S.t==='two')return 'c.'+x.a2+'.'+x.b2;if(S.t==='pack')return 'k.'+x.PK.findIndex(o=>o.ok);if(S.t==='lab')return 't.'+x.need.find(c=>!x.st1.includes(c));return x.L?'a.'+x.L.findIndex(o=>o[1]):''}"""}
FIT=r"""()=>{const r=[],q=document.querySelector('#tjhg .hcp,#tjhg .pz,#tjhg .wlz,#tjhg .fw');if(!q||document.querySelector('#tjhg .hgend'))return r;const m=document.querySelector('#tjhg main').getBoundingClientRect(),b=q.getBoundingClientRect(),h=document.querySelector('#tjhg .hgsay p'),side=innerHeight<=480;if(b.right>innerWidth+1||b.left<-1)r.push('off the side');if(!side&&q.matches('.hcp')){if(b.top<m.top-2)r.push('too tall '+Math.round(m.top-b.top));if(h){const a=h.getBoundingClientRect();if(a.height&&a.bottom>b.top+2&&a.left<b.right&&a.right>b.left)r.push('message over the panel '+Math.round(a.bottom-b.top))}}
q.querySelectorAll('button,b,small,p,span').forEach(e=>{if(e.offsetParent&&e.clientWidth>4&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflow!=='visible')r.push('cut: '+e.textContent.slice(0,40))});q.querySelectorAll('button').forEach(e=>{const z=e.getBoundingClientRect();if(z.width&&(z.right>innerWidth+1||z.bottom>innerHeight+1)&&!side&&!e.closest('.wlz,.fw,.pzs'))r.push('button off: '+e.textContent.slice(0,30))});return[...new Set(r)]}"""
with sync_playwright() as p:
    b=p.chromium.launch(args='--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist'.split() if GL else []);g=b.new_context(viewport={'width':W,'height':H},has_touch=W<900).new_page();g.on('pageerror',lambda e:no(0,'page error '+str(e)[:200]+' '+str(getattr(e,'stack',''))[:500]));g.on('console',lambda m:no(0,'console '+m.text[:300]) if m.type=='error' and '404' not in m.text else 0)
    g.add_init_script("if(!localStorage.tt_job_firm){localStorage.tt_job_snd='0';"+("" if GL else "localStorage.tt_job_no3d='1';")+"localStorage.tt_job_firm=JSON.stringify(Object.assign(%s,{t:Date.now()}))}"%json.dumps(FD))
    g.goto('http://localhost:'+os.environ.get('PORT','8811')+'/index.html?nw#job');g.wait_for_timeout(8000 if GL else 1500);J=g.evaluate;T=250 if GL else 30
    if 'rules' in ONLY:
        for k in KS:n0=cnt.get('n',0);RULE[k](J);print(k,'rules:',cnt.get('n',0)-n0,'checks,',len(bad),'bad',flush=True)
    A=lambda k,v:J("([k,v])=>__tj.hg.G[k].act(__tj.hg.cur(),v)",[k,v])
    def open_(k,lv):J("()=>{try{__tj.hg.shut()}catch(e){}}");J("([k,lv])=>__tj.hg.open(k,lv)",[k,lv]);g.wait_for_timeout(120)
    sn=[0]
    def look(w):
        f=J(FIT)
        for t in f:no(0,f'{w}: {t}')
        if SH:sn[0]+=1;g.wait_for_timeout(1200 if GL else 60);g.screenshot(path=f'/tmp/rv/s/{tag}_{w}_{sn[0]:03d}.png')
    def step(k,lv,wrong=0):
        open_(k,lv);last='';n=0;w=0
        for z in range(6000):
            v=J(PLAY[k])
            if v=='END':break
            if not v:g.wait_for_timeout(T);continue
            s=J("()=>{const x=__tj.hg.cur().x;return [x.i,x.at||'',x.ci||0,x.rc||0,x.ph||'',(x.dn&&x.dn.length)||0,!!document.querySelector('#tjhg .csn')].join()}")
            if s!=last:last=s;n+=1;look(f'{k}{lv}')
            if wrong and w<wrong and re.match(r'^[amlkt]\.\w',v) and random.random()<.7:
                q=v.split('.');alt=({'m':['0','1'],'l':['i','u','r']}.get(q[0]) or [str(i) for i in range(4)]) if q[0]!='t' else J("()=>__tj.hg.cur().x.tr||[]");o=[z for z in alt if z!=q[1]]
                if o:A(k,q[0]+'.'+random.choice(o));w+=1;g.wait_for_timeout(20);look(f'{k}{lv}no');continue
            A(k,v);g.wait_for_timeout(5)
        g.wait_for_timeout(300 if not GL else 1500);r=J("()=>[__tj.hg.cur().done,__tj.hg.cur().slip,document.querySelector('#tjhg .hgec')?1:0]");no(r[2]==1,f'{k} {lv}: no end card');return r
    def pweek(lv,wrong=0):
        open_('week',lv);look(f'week{lv}');
        for z in range(9):
            if J("()=>__tj.hg.cur().done")is not None:break
            k=J("""()=>{const G=__tj.hg.G.week,g=__tj.hg.cur(),x=g.x;if(x.now===undefined)x.J.forEach(j=>x.a[j.id]=x.sol[j.id]);else{const F={};x.J.forEach(j=>{if(j.s<x.now)F[j.id]=x.a[j.id]});const s=__tj.fw.solve(x,F);if(!s)return 0;Object.assign(x.a,s.a)}G.draw(g);return 1}""");no(k,f'week {lv}: nothing works after {J("()=>__tj.hg.cur().x.ek")}')
            if not k:return
            look(f'week{lv}');A('week','go')
            if J("()=>__tj.hg.cur().x.ph")=='plan' and J("()=>__tj.hg.cur().done")is None:no(0,f"week {lv}: refused {J('()=>(__tj.hg.cur().x.iss||[]).map(o=>o[2])')}");return
            for i in range(200):
                g.wait_for_timeout(60)
                if J("()=>{const g=__tj.hg.cur();return g.done!==undefined||g.x.ph!=='run'}"):break
            if J("()=>__tj.hg.cur().done")is not None:break
            look(f'week{lv}');e=J("()=>{const e=__tj.hg.cur().x.e;return [e.ask?1:0,e.can?1:0]}")
            A('week',('y.1' if e[1] else 'y.0') if e[0] else 'e');g.wait_for_timeout(60)
        no(J("()=>__tj.hg.cur().done")is not None,f"week {lv}: never ended, {J('()=>[__tj.hg.cur().x.ph,__tj.hg.cur().x.ek]')}")
    def pprice(lv):
        open_('price',lv)
        for q in range(12):
            if J("()=>__tj.hg.cur().done")is not None:break
            B=J("()=>{const j=__tj.hg.cur().x.j;return [j.B.map(b=>[b.ok?1:0,b.v]),j.best,j.md]}");look(f'price{lv}')
            for i,(o,v) in enumerate(B[0]):
                if not o:continue
                A('price',f'b.{i}')
                if J("()=>__tj.hg.cur().x.ph")=='num':
                    look(f'price{lv}')
                    for ch in str(v):A('price','n.'+ch)
                    A('price','n.k')
            look(f'price{lv}');A('price','done');c=sum(v for o,v in B[0] if o)
            if B[2]=='margin':
                for ch in str(B[1]):A('price','n.'+ch)
                A('price','n.k')
            else:
                J("p=>{const g=__tj.hg.cur();g.x.p=p;__tj.hg.G.price.draw(g)}",B[1]);look(f'price{lv}');A('price','send' if B[1]>c else 'leave')
            if J("()=>__tj.hg.cur().x.ph")=='terms':look(f'price{lv}');A('price','t.1')
            for i in range(80):
                g.wait_for_timeout(60)
                if J("()=>[...document.querySelectorAll('#tjhg button')].some(e=>e.dataset.tj==='hga:next')||__tj.hg.cur().done!==undefined"):break
            look(f'price{lv}');A('price','next');g.wait_for_timeout(40)
        g.wait_for_timeout(300);no(J("()=>__tj.hg.cur().done")==3,f"price {lv}: {J('()=>__tj.hg.cur().done')} stars, slips {J('()=>__tj.hg.cur().slip')}")
    def pwall(lv):
        open_('wall',lv);look(f'wall{lv}')
        while J("()=>__tj.hg.cur().x.ph")=='ask':A('wall','q.%d'%J("()=>{const x=__tj.hg.cur().x;return x.L[x.ask[x.ai]].iv}"));look(f'wall{lv}')
        for z in range(6):
            if J("()=>__tj.hg.cur().done")is not None:break
            s=J("()=>{const g=__tj.hg.cur(),x=g.x,s=__tj.wl.solve(x,x.now,500);if(!s)return 0;x.P=s.P;__tj.hg.G.wall.draw(g);return s.n}");no(s,f'wall {lv}: nothing works after {J("()=>__tj.hg.cur().x.ek")}');look(f'wall{lv}');A('wall','go')
            for i in range(200):
                g.wait_for_timeout(60)
                if J("()=>__tj.hg.cur().done!==undefined||__tj.hg.cur().x.ph!=='run'"):break
            if J("()=>__tj.hg.cur().done!==undefined"):break
            look(f'wall{lv}')
            if J("()=>!!(__tj.hg.cur().x.e&&__tj.hg.cur().x.e.ask)"):A('wall','y.%d'%J("()=>__tj.hg.cur().x.e.O.findIndex(o=>o[1])"))
            else:A('wall','e')
        no(J("()=>__tj.hg.cur().done")==3,f"wall {lv}: {J('()=>__tj.hg.cur().done')} stars")
    if 'play' in ONLY:
        for k in KS:
            n0=len(bad)
            if k in PLAY:
                for lv in ([1,2,3,4,5,6,7] if not GL else [3,6]):r=step(k,lv);no(r[0]==3,f'{k} {lv}: {r[0]} stars when played right, {r[1]} slips')
            else:
                for lv in ([1,3,5,7] if not GL else [4]):dict(week=pweek,price=pprice,wall=pwall)[k](lv)
            print(k,'played,',len(bad)-n0,'bad',flush=True)
    if 'badly' in ONLY:
        for k in [q for q in KS if q in PLAY]:
            S=[step(k,lv,9)[0] for lv in(2,4,6)];no(min(S)<3,f'{k}: all wrong answers still gives {S}');print(k,'badly',S,flush=True)
    if 'lesson' in ONLY:
        for k in KS:
            r=J("k=>{const q=__tj.hg.Q&&__tj.hg.Q(k);return q||null}",k)
            open_(k,3);g.wait_for_timeout(200);J("()=>{const e=document.querySelector('#tjhg [data-tj^=\"lrn\"],#tjhg .hglr,#tjhg .hgx:last-child');if(e)e.click()}");g.wait_for_timeout(350);no(J("()=>!!document.querySelector('#tjlrn')"),f'{k}: the lesson does not open');f=J("()=>{const e=document.querySelector('#tjlrn .lrnc,#tjlrn>div');return e&&e.getBoundingClientRect().width>innerWidth+1}");no(not f,f'{k}: lesson too wide')
            if SH:g.screenshot(path=f'/tmp/rv/s/{tag}_{k}_lesson.png')
            g.keyboard.press('Escape');g.wait_for_timeout(150)
print(tag,'ALL PASS' if not bad else f'{len(bad)} BAD',cnt.get('n'),'checks')
