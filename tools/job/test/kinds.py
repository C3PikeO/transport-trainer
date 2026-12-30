# the other kinds of shift, the calls, today's shift and the site visits. Every round is worked out again from what's on the screen, then played: right, wrong, left halfway, and checked for fit. kinds.py W H tag [times]
import sys,re,itertools,json,datetime
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];N=int(sys.argv[4]) if len(sys.argv)>4 else 30;bad=[]
def ok(n,c,x=''):
    if not c:
        if bad.count(n)<2:print('FAIL',n,str(x)[:600])
        bad.append(n)
FIT="""()=>{document.getAnimations().forEach(a=>{try{a.effect.getTiming().iterations===Infinity||a.finish()}catch(e){}});const r=[];document.querySelectorAll('.qkc,.qkc *,#tjhud *,.zdc *,.ydk>*').forEach(e=>{const b=e.getBoundingClientRect();if(!b.width||e.closest('svg'))return;if(b.left<-1||b.right>innerWidth+1)r.push('off '+(e.className||e.tagName)+' '+e.textContent.slice(0,30));if(!e.children.length&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline')r.push('clip '+e.textContent.slice(0,30))});const c=document.querySelector('.qkc');if(c){const b=c.getBoundingClientRect();if(b.top<(innerHeight<500&&!c.matches('.ty,.end')||document.querySelector('#tj.dk')?0:56)||b.bottom>innerHeight+1)r.push('card '+Math.round(b.top)+' '+Math.round(b.bottom));if(c.scrollHeight>c.clientHeight+3)window._sc=(window._sc||0)+1}document.querySelectorAll('.qpt b,.qpd em,.qdp b,.qsd b').forEach(e=>{const w=e.textContent.split(/[ -]/);const R=document.createRange(),t=e.firstChild;let i=0;for(const x of w){if(x.length>3&&t&&t.length>=i+x.length){R.setStart(t,i);R.setEnd(t,i+x.length);if(new Set([...R.getClientRects()].map(q=>Math.round(q.top))).size>1)r.push('split word '+x)}i+=x.length+1}});return [...new Set(r)].slice(0,4)}"""
def mins(t):
    t=t.replace('\u00a0',' ');m=re.match(r'(?:(\d+) h)? ?(?:(\d+) min)?',t);return int(m[1] or 0)*60+int(m[2] or 0)
LOR={'02':('curt',28),'04':('curt',28),'08':('curt',28),'05':('cont',27),'07':('fridge',25),'11':('fridge',25),'03':('box',13),'09':('box',13),'12':('flat',15)}
def legal(j,d,on):  # the rules again, on their own
    kd,mx=LOR[d['v']];g=j['g']
    if (g=='box')!=(kd=='cont'):return 0
    if g=='cold' and kd not in('fridge','box'):return 0
    if g=='brk' and kd not in('flat','curt'):return 0
    if kd=='flat' and g!='brk':return 0
    if j['w']>mx:return 0
    if on.get('adr') and g=='adr' and not d['adr']:return 0
    if on.get('wkd') and d['wk']*60+j['m']>56*60:return 0
    if on.get('long') and j['m']>540 and d['lg']>=2:return 0
    if j['m']>600:return 0
    if on.get('rest'):
        r=j['at']+1440-d['fin']
        if r<540 or r<660 and d['sr']<1:return 0
    return 1
MON=['January','February','March','April','May','June','July','August','September','October','November','December']
def my(t):
    m,y=t.split();return int(y)*12+MON.index(m)
now=datetime.date.today();NOW=now.year*12+now.month-1
def proof(kk,v,q,doc):  # does this paper prove it? from its words
    h,L=doc[:2];t=' | '.join(L);same=lambda:f'Lorry {v}' in t;n=re.search(r'(\d+) (day|week|month)',t);dd=int(n[1])*{'day':1,'week':7,'month':30.4}[n[2]] if n else None
    if kk=='insp':return h=='Inspection sheet' and same() and dd<=42 and 'tested, signed' in t
    if kk=='fix':return h=='Defect report' and same() and 'Signed: Mick' in t
    if kk=='lic':return h=='DVLA check' and dd<=92 and 'no bans' in t
    if kk=='card':return h=='Card download' and L[0] in q and dd<=28
    if kk=='unit':return h=='Lorry download' and same() and dd<=90
    if kk=='deb':return h=='Debrief' and 'Signed by you both' in t
    if kk=='nil':return h=='Check sheet' and same() and 'Today' in t and 'signed' in t
    if kk=='cal':return h=='Calibration certificate' and same() and '2 years' not in t and dd<=730
    if kk=='lift':return h=='LOLER report' and same() and dd<=183 and 'examiner' in t
    if kk=='cpc':return h=='Driver CPC card' and 'Runs out' in t
    if kk=='wt':return h=='Working time' and 'January to December' in t
    if kk=='olic':return h=='Licence record online' and same()
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':W,'height':H});er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]+(e.stack or '')[:300]))
    g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1');localStorage.setItem('tt_job_sep','1')");g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(900);J=g.evaluate
    J("""()=>{const F=__tj.FD;Object.assign(F,{nm:'Kestrel',opn:{all:1},stg:5,qn:30,ng:30,xk:9,own:['03','09','02','04','07','05','12','08','11'],dr:['ron','imran','kyle','shaz','bev','dean','gary','marek'],dep:['brm','man','rtm','dub']});F.n.up=1;__tj.TJ.ui.over='';__tj.tjPaint()}""")
    cnt={};best={'len':0,'n':0,'short':0}
    # plan
    for own,dr in((9,8),(4,3),(3,3)):
        J("([o,d])=>{const F=__tj.FD;F.own=['03','09','02','04','07','05','12','08','11'].slice(0,o);F.dr=['ron','imran','kyle','shaz','bev','dean','gary','marek'].slice(0,d)}",[own,dr])
        for r in range(N):
            L=J("__tj.qk.QKK.plan.deal()");ok('3 boards',len(L)==3,(own,dr,len(L)))
            for c in L:
                S=[s for s in itertools.permutations(range(len(c['D'])),len(c['J'])) if all(legal(c['J'][i],c['D'][s[i]],c['on']) for i in range(len(s)))]
                ok('exactly one answer',len(S)==1 and list(S[0])==c['sol'],(S,c['sol'],c));cnt['plan']=cnt.get('plan',0)+1
                for k in c['on']:cnt['rule '+k]=cnt.get('rule '+k,0)+1
                ok('a long day only when it can be checked','long' in c['on'] or all(j['m']<=540 for j in c['J']),c['J'])
    J("()=>{const F=__tj.FD;F.own=['03','09','02','04','07','05','12','08','11'];F.dr=['ron','imran','kyle','shaz','bev','dean','gary','marek']}")
    for r in range(N*4):
        for c in J("__tj.qk.QKK.stop.deal()"):
            P=[proof(c['kk'],c['v'],c['q'],x[0]) for x in c['D']];ok('proof',sum(P)==(0 if c['g']=='no' else 1) and (c['g']=='no' or P[c['g']]),(c['kk'],c['v'],c['q'],c['D'],c['g']));cnt['stop '+c['kk']]=cnt.get('stop '+c['kk'],0)+1;ok('3 papers',len(c['D'])==3)
            ok('lift only on lorries that have one',c['kk']!='lift' or c['v'] in('03','09'))
        for c in J("__tj.qk.QKK.night.deal()"):
            if c['ty']=='night':
                lim=600 if c['lg']<2 else 540;w=2 if c['day']+c['leg']>lim else 1 if c['since']+c['leg']>270 else 0;ok('night',w==c['g'] and c['since']<=c['day'] and c['since']<=270 and c['day']<=lim,c);cnt['night%d'%w]=cnt.get('night%d'%w,0)+1
            else:ok('call has an answer',c['O'][c['g']][1]==1 and len(c['O'])==3)
        for c in J("__tj.qk.QKK.dover.deal()"):
            D={l[2]:l[1] for x in c['P'] for l in x[1]};f=set()
            if D['reg']!=c['reg']:f.add('reg')
            if 'Yesterday' in D['sail']:f.add('sail')
            if D['g1']!=D['g2']:f|={'g1','g2'}
            if D['kg1']!=D['kg2']:f|={'kg1','kg2'}
            if D['to']!=c['to']:f.add('to')
            if D['sg']=='Not signed':f.add('sg')
            if NOW-my(D['iss'])>120:f.add('iss')
            if my(D['exp'])-NOW<4:f.add('exp')
            ok('passport is possible',119<=my(D['exp'])-my(D['iss'])<=129,(D['iss'],D['exp']))
            from_js=J("f=>f?({reg:['reg'],sail:['sail'],kg:['kg1','kg2'],gds:['g1','g2'],dest:['to'],sign:['sg'],old:['iss'],exp:['exp']})[f]:[]",c['f']);ok('dover',f==set(from_js),(c['f'],f,D));cnt['dover '+(c['f'] or 'fine')]=cnt.get('dover '+(c['f'] or 'fine'),0)+1
    # the calls: right answer mustn't stand out by its length
    QC=J("()=>{const o=[];for(const k in __tj.qk.QCAL)for(const x of __tj.qk.QCAL[k])o.push([k,x[2][0],x[3],x[5],x[1],x[4]]);return o}");LES=J("Object.keys(__tj.LES)")
    for k,a,wr,l,s,why in QC:
        ok('call lesson',l in LES,(k,l));best['n']+=1;best['len']+=len(a)>max(map(len,wr));best['short']+=len(a)<min(map(len,wr))
    allk=J("__tj.qk.QKC.concat(__tj.qk.QKX).map(x=>x.k)");
    for k in allk:ok('every check has a call',k=='walk' or any(q[0]==k for q in QC),k)
    ok('calls: length gives nothing away',best['len']<best['n']*.45 and best['short']<best['n']*.45,best);print({k:cnt[k] for k in sorted(cnt)},'calls',best)
    tap=lambda a:J("a=>{const e=[...document.querySelectorAll('#tjpan [data-tj]')].find(e=>e.dataset.tj===a);if(!e)throw 'no '+a;e.click()}",a)
    fit=lambda n:(lambda f:ok('fit '+n,not f,(n,f)))(J(FIT))
    Qs="__tj.TJ.ui.q"
    def answer(good):
        c=J(Qs+".L["+Qs+".i]")
        if not c.get('ty'):
            tap(('fkgo' if c['b']<0 else f"fkbad:{c['b']}") if good else ('fkbad:0' if c['b']<0 else 'fkgo'))
        elif c['ty']=='plan':
            s=c['sol'][:]
            if not good:s[0],s[1]=s[1],s[0]
            for i,d in enumerate(s):tap(f'fkt:j{i}');tap(f'fkt:d{d}')
            fit('plan full');tap('fkt:go')
        elif c['ty']=='dover':
            K={'reg':'reg','sail':'sail','kg':'kg2','gds':'g1','dest':'to','sign':'sg','old':'iss','exp':'exp','':'go'};tap('fkt:'+(K[c['f']] if good else ('go' if c['f'] else 'reg')))
        elif c['ty']=='ask':tap(f"fkt:{0 if good else 1}")
        else:tap('fkt:'+(str(c['g']) if good else ('0' if c['g']=='no' else str((c['g']+1)%3))))
        return c
    def play(name,skill,shot=0):
        n=0;seen=set()
        if J(Qs+".st")=='new':fit(name+' new');g.screenshot(path=f'/tmp/rv/s/{tag}_{name}_new.png') if shot else 0;tap('fknext')
        while J(Qs+".st")!='end' and n<60:
            n+=1
            if J(Qs+".st")=='job':fit(name+' job between drivers');J(Qs+".ta=0");tap('fknext');continue
            if J(Qs+".st")=='call':
                fit(name+' call');r=J(Qs+".call.O");gi=[i for i,o in enumerate(r) if o[1]==2][0];b0=J("__tj.FD.b");tap(f'fkcall:{gi if n%2 else (gi+1)%3}');fit(name+' call answered');ok('call money',(J("__tj.FD.b")>b0)==bool(n%2),(b0,J("__tj.FD.b")));cnt['calls']=cnt.get('calls',0)+1;tap('fkcok');continue
            i=J(Qs+".i");fit(name+' card');good=(n*7%10)/10<skill;c=answer(good);w=J(Qs+".L["+Qs+".i]");ok('marked '+name,J("__tj.qk.ok("+Qs+".L["+Qs+".i])")==good,(c.get('ty'),good));fit(name+' answered')
            if shot and c.get('ty') not in seen:seen.add(c.get('ty'));g.screenshot(path=f'/tmp/rv/s/{tag}_{name}_{c.get("ty") or "gate"}.png')
            if i==1:g.wait_for_timeout(4000)
            ok('waits for Next',J(Qs+".i")==i and J(Qs+".st")=='go');J(Qs+".ta=0");tap('fknext');ok('moves on',J(Qs+".st")!='go' or J(Qs+".i")==i+1,(name,i,J(Qs+".st")))
        fit(name+' end');g.screenshot(path=f'/tmp/rv/s/{tag}_{name}_end.png') if shot else 0
    for r in range(3):
        for k in('plan','stop','night','dover'):
            a=J("k=>{const F=__tj.FD;const o=[F.qn,F.kd[k]||0,F.ng];__tj.qk.open({kind:k,L:__tj.qk.QKK[k].deal(),nk:1,st:r=1?'new':'go'});return o}".replace("r=1?'new':'go'","'new'"),k);play(k,[1,.6,0][r],r==1);ok('counted',J("k=>{const F=__tj.FD;return[F.qn,F.kd[k],F.ng]}",k)==[a[0]+1,a[1]+1,a[2]],k);tap('fkquit')
    # which one comes next: new ones first, then turn about
    J("()=>{__tj.FD.kd={};__tj.FD.ls=0}");O=[]
    for i in range(12):
        O.append(J("__tj.qk.nextK()"));J("()=>{document.querySelector('[data-tj=fkstart]').click()}");play(O[-1],.8);tap('fkquit')
    ok('new kinds straight away',O[:4]==['plan','stop','night','dover'],O);ok('then turn about',O[4::2]==['gate']*4 and len(set(O[5::2]))==4,O);print('order',O)
    # weak checks come back
    r=J("()=>{const F=__tj.FD,n=k=>{let c=0;for(let i=0;i<150;i++)for(const x of __tj.qk.deal(30))if(x.b>=0&&x.f[x.b].k===k)c++;return c};F.ck={};const a=n('ht');F.ck={ht:[3,2,3]};const b=n('ht');F.ck={};return[a,b]}");ok('a missed check comes back more',r[1]>r[0]*1.9,r);print('height fault, before and after missing it',r)
    # today's shift: once a day, runs of days, the countdown
    J("()=>{const F=__tj.FD,d=new Date();d.setDate(d.getDate()-1);const k=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;F.dy={d:k,run:4,best:4,h:{[k]:88}};F.tp={road:[1,3,0]};__tj.tjPaint()}");ok('there',J("!!document.querySelector('[data-tj=fkday]')"));fit('front');g.screenshot(path=f'/tmp/rv/s/{tag}_front.png')
    J("()=>document.querySelector('[data-tj=fkday]').click()");L=J(Qs+".L.map(c=>c.ty||'gate')");ok('8 of them, mixed',len(L)==8 and L.count('ask')>=3 and L.count('gate')==3,L);ok('weak topic asked',J(Qs+".L.some(c=>c.q&&c.q.t==='road')"));qi=J(Qs+".L.filter(c=>c.q).map(c=>c.q.id)");ok('no question twice',len(set(qi))==len(qi));play('daily',.7,1);ok('days to the exam',J("/days to your exam/.test(document.querySelector('.qknt').innerText)"));ok('5 in a row',J("__tj.FD.dy.run")==5);tap('fkquit');ok('once a day',J("!document.querySelector('[data-tj=fkday]')"))
    J("()=>{const F=__tj.FD;F.dy.d='2026-01-02';__tj.tjPaint()}");ok('run ends after a missed day',J("(()=>{document.querySelector('[data-tj=fkday]').click();return 1})()"));play('daily',.9);ok('back to 1',J("__tj.FD.dy.run")==1 and J("__tj.FD.dy.best")==5);tap('fkquit')
    # depots
    for k in('brm','rtm','dub'):
        J("s=>{__tj.FD.stg=s}",{'brm':4,'rtm':5,'dub':6}[k]);J("k=>__tj.fmClick('fvis',k,document.body)",k);g.wait_for_timeout(300);fit('depot '+k);ok('at the depot',J("__tj.TJ.ui.dp")==k);q0=J("__tj.FD.qn");r0=J("__tj.fm.fmRate()")
        for v in range(3):
            tap('fvgo');ok('3 checks',J(Qs+".L.length")==3);play('visit',1,v==0);tap('fkquit');ok('back at the depot',J("__tj.TJ.ui.dp")==k);fit('depot after');ok('a star',J("k=>__tj.FD.dl[k].s",k)==v+1);ok('has to wait',v==2 or J("!document.querySelector('[data-tj=fvgo]')"));J("()=>{__tj.FD.qn+=2;__tj.tjPaint()}")
        ok('earns more',J("__tj.fm.fmRate()")>r0*1.01);tap('fvn:1');ok('next depot',J("__tj.TJ.ui.dp")!=k);J("()=>{if(__tj.FD.pot)__tj.FD.pot.b=0,__tj.FD.pot.t=Date.now()}");J("()=>{__tj.FD.b=100}");b0=J("__tj.FD.b");g.wait_for_timeout(1300);ok('still earning',J("__tj.FD.b")>b0);tap('fvok');ok('home',J("!__tj.TJ.ui.dp&&!!document.querySelector('.ynav')"))
    ok('site visit: driven and worked not on one card',J("(()=>{for(let i=0;i<400;i++)for(const c of __tj.qk.deal(40,['02'])){const k=c.f.map(f=>f.k);if(k.includes('wkd')&&k.includes('wrk'))return 0}return 1})()"))
    # leave in the middle of each kind, then carry on
    for k in('plan','night','dover','stop'):
        J("k=>__tj.qk.open({kind:k,L:__tj.qk.QKK[k].deal(),st:'go'})",k);n0=J("__tj.FD.qn");J("()=>document.querySelector('[data-tj=fkquit]').click()");ok('leaves',J("!__tj.TJ.ui.q")and J("__tj.FD.qn")==n0)
    print(W,H,'calls answered',cnt.get('calls'),'cards that scroll',J("window._sc||0"),'ALL PASS' if not bad and not er else 'PROBLEMS',sorted(set(bad)),'errors',er[:2]);b.close()
