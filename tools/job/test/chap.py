# The NEBOSH, DGSA and PRINCE2 chapters: works every kind of round out again with its own rules, checks every lesson, then plays each chapter from the offer to gold with real taps. chap.py W H tag [N] [shots]
import sys,re,json,random
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];N=int(sys.argv[4]) if len(sys.argv)>4 else 60;pics=len(sys.argv)>5;bad={};U='http://localhost:8811/index.html?nw#job';cnt={}
def ok(m,c,x=''):
    cnt[m]=cnt.get(m,0)+1
    if not c:
        bad[m]=bad.get(m,0)+1
        if bad[m]<4:print('FAIL',m,json.dumps(x,ensure_ascii=False)[:500] if not isinstance(x,str) else x[:500],flush=True)
num=lambda t:float(re.sub(r'[^\d.\-]','',t))
PG=['I','II','III'];LAWK={'s':0}
EAC={'P':(1,0),'R':(1,0),'S':(0,0),'T':(0,0),'W':(1,1),'X':(1,1),'Y':(0,1),'Z':(0,1)} # chemical suit, keep in
HOC=[r'so nobody climbs|Stop using',r'Swap|in place of',r'barrier|extraction|guard',r'every 30|banksman|Train',r'defenders|gloves']
COS=[r'in place of',r'sealed',r'extraction',r'Cut how long',r'masks'];GRD=[r'spanner',r'stops the machine',r'push stick',r'Training']
WAH={'Avoid working at height':r'from the ground|Lower the light','Prevent a fall':r'guard rails|short restraint','Make the fall less bad':r'net|catches you|airbags'}
NAME={'Flammable, and nothing else':'UN 1993 FLAMMABLE LIQUID, N.O.S.','Flammable first, toxic second':'UN 1992 FLAMMABLE LIQUID, TOXIC, N.O.S.','Flammable first, corrosive second':'UN 2924 FLAMMABLE LIQUID, CORROSIVE, N.O.S.','Toxic, and nothing else':'UN 2810 TOXIC LIQUID, ORGANIC, N.O.S.','Toxic first, flammable second':'UN 2929 TOXIC LIQUID, FLAMMABLE, ORGANIC, N.O.S.','Corrosive, and nothing else':'UN 1760 CORROSIVE LIQUID, N.O.S.','Corrosive first, flammable second':'UN 2920 CORROSIVE LIQUID, FLAMMABLE, N.O.S.'}
# precedence, 2.1.3.10: class 3 wins over 6.1 unless it's only group III; over 8 unless 8 is I (or II against III). The strictest group is kept
def prec(a,o,b):
    i,j=PG.index(a),PG.index(b);w=(o if i==2 and j<2 else '3') if o=='6.1' else(o if (i>0 and j==0) or (i==2 and j==1) else '3');return w,PG[min(i,j)]
EXO=['1.1','1.2','1.5','1.3','1.6','1.4'];EXM={'1.1':1000,'1.2':3000,'1.3':5000,'1.5':5000,'1.6':5000,'1.4':15000}
FIRE=[(r'live|plugged in','CO2'),(r'[Cc]hip pan','Wet chem'),(r'Petrol|Diesel','Foam'),(r'Cardboard|pallets','Water')]
seenz={}
def check(c):
    t=c['ty'];g=c.get('g');I=c.get('I') or [];D=dict(I);z=c.get('zl') or '';h=c.get('hd','');tx=c.get('tx','');seenz[z or t]=seenz.get(z or t,0)+1
    ok('no broken words',not re.search(r'undefined|NaN|\[object',json.dumps(c)),c)
    if t in('azc','sit','cpo'):
        O=[o[0] if c.get('gr')!='pic' else o[2] for o in c['O']];ok('one right answer',[int(bool(o[1])) for o in c['O']].count(1)==1 and c['O'][g][1] and len(set(O))==len(O) and len(O)>=2,[tx,O]);R=O[g]
    if t=='cpd':ok('at most one wrong line',sum(1 for x in c['P'] if len(x)>2 and x[2])==(0 if g=='go' else 1) and len(c['P'])>=3 and (g=='go' or c['P'][g][2]) and len(set(x[0] for x in c['P']))==len(c['P']),c['P'])
    if t=='cph':
        ok('picture: one hazard',sum(1 for a in c['A'] if a[4])==1 and c['A'][g][4] and len(c['A'])>=3,c['A']);x,y,w,k=c['vb'];ok('picture: spots inside and apart',all(x+14<a[1]<x+w-14 and y+9<a[2]<y+k-9 for a in c['A']) and all((a[1]-b[1])**2+(a[2]-b[2])**2>=880 for i,a in enumerate(c['A']) for b in c['A'][i+1:]),c['A'])
    if t=='cpn':
        n=c['n']
        if z=='nrisk':ok('risk score',n==num(D['Likelihood'].split(':')[0])*num(D['Severity'].split(':')[0]) and ('high' in c['why'])==(n>=15) and ('low' in c['why'])==(n<=4),[I,n,c['why']])
        elif z=='nbill':v=[num(x[1]) for x in I];ins=[num(x[1]) for x in I if re.search(r'^Compensation|^Repairs|^Damage|Rebuild|^Legal costs of|injury claim|damaged|vehicle',x[0],re.I)];ok('bill',n in[sum(v)-a for a in v],[I,n]);ok('bill: the insured one left out',len(ins)!=1 or n==sum(v)-ins[0],[I,n])
        elif z=='naid':p=num(D['People']);q=50 if D['Workplace']=='Warehouse' else 100;ok('first-aiders',p>50 and n==p/q,[I,n])
        elif z=='nnoi':ok('noise dose',abs(n-8/2**((num(D['This machine'].split(' ')[0])-85)/3))<1e-6,[I,n])
        elif z=='nfil':b=25 if D['Who']=='A man' else 16;tw=num(D['Twisting']);ok('filter',abs(n-round(b*(.8 if tw>90 else .9 if tw>45 else 1),1))<.051,[I,n])
        elif z=='gsadt':s=num(D['It breaks down by itself at'].split('°')[0]);a=(20,10) if s<=20 else(15,10) if s<=35 else(10,5);ok('SADT',n==s-a[0 if 'control' in tx else 1],[I,tx,n])
        elif z=='gex':ds=re.findall(r'1\.\d',D['On board']);top=min(ds,key=EXO.index);ok('EX/II limit',n==EXM[top],[I,n])
        elif z=='gpts':ok('points',n==sum(num(v.split(' ')[0])*{'2':3,'3':1}[k[-1]] for k,v in I),[I,n])
        elif z=='pcpt':ok('net benefit',n==(num(D['Saves each year'])-num(D['Costs to run each year']))*int(D['Over'][0])-num(D['Cost to build']) and n>0,[I,n])
        elif z=='ptol':b=num(D['Stage budget']);p=num(D['Cost tolerance'].split('minus ')[1]);ok('tolerance top',abs(n-b*(1+p/100))<.01,[I,n])
        else:ok('figure known',0,[z,tx])
    if t=='azc':
        if h=='Three risks, one afternoon':s={k:eval(v.replace('x','*')) for k,v in I};ok('biggest risk',max(s,key=s.get)==R and len(set(s.values()))==3,[I,R])
        elif z=='nhoc':r=lambda s:next(i for i,p in enumerate(HOC) if re.search(p,s));ok('best control',R==min(O,key=r),[O,R])
        elif z=='ncos':r=lambda s:next(i for i,p in enumerate(COS) if re.search(p,s));ok('COSHH order',R==min(O,key=r),[O,R])
        elif z=='ngrd':r=lambda s:next(i for i,p in enumerate(GRD) if re.search(p,s));ok('guard order',R==min(O,key=r),[O,R])
        elif z=='nwah':ok('height step',re.search(WAH[R],tx),[tx,R])
        elif z=='nfir':ok('extinguisher',R.startswith(next(a for p,a in FIRE if re.search(p,tx))) and not any(o.startswith('Dry') for o in O),[tx,R])
        elif z=='nlol':ok('LOLER',('14' if 'extraction' in D['What'] else '6' if re.search(r'picker|rides|slings',D['What']) else '12')+' months' in R,[I,R])
        elif z=='naid':
            p=num(D['People']);hi=D['Workplace']=='Warehouse';w='appointed' if p<5 or(p<25 and not hi) else '1-day or 3-day' if hi else '1-day course';ok('first aid minimum',w in R and p<=50,[I,R])
        elif z=='nrid':
            m=re.search(r'(\d+) days',tx);w=('15' if int(m.group(1))>7 else 'record') if m else 'record' if re.search('misses everybody|little toe',tx) else '10';ok('RIDDOR',w in R,[tx,R])
        elif h=='The noise meter':
            v=num(D['Level'].split(' ')[0]);w='over the limit' if 'defenders' in D['Measured'] else 'Nothing' if v<80 else 'Offer' if v<85 else 'compulsory';ok('noise',w in R and (w!='over the limit' or v>87),[I,R])
        elif z=='nvib' and I:v=num(D['Vibration over the day'].split(' ')[0]);ok('vibration',('Under' if v<2.5 else 'Over the action' if v<=5 else 'Over the limit') in R,[I,R])
        elif z=='gfp':
            f,b=num(D['Flash point'].split('°')[0]),num(D['Starts to boil at'].split('°')[0]);w=0 if b<=35 else 1 if f<23 else 2 if f<=60 else 3;ok('class 3 group',O.index(R)==w and not(b<=35 and f>60),[I,R])
        elif z=='gtox':k,v=I[0];v=num(v.split(' ')[0]);L=(5,50,300) if 'Sw' in k else(50,200,1000);ok('6.1 group',O.index(R)==sum(v>x for x in L),[I,R])
        elif z=='gcor':v=D['Destroys skin after'];m=num(v)*(60 if 'hour' in v else 1);ok('8 group',O.index(R)==(0 if m<=3 else 1 if m<=60 else 2 if m<=240 else 3),[I,R])
        elif z=='gprec':
            oc=I[1][0].split(' ')[1];a=I[0][1].split(' ')[1];b=I[1][1].split(' ')[1];w=prec(a,oc,b);ok('precedence',R==f'Class {w[0]}, group {w[1]}',[I,R])
        elif z=='gname':ok('entry',R==NAME[D['The liquid is']],[I,R])
        elif z=='gmark':
            m=re.match(r'1H1/([XYZ])([\d.]+)/150/(\d\d)$',D['On the drum']);q=re.match(r'Group (I+), density ([\d.]+)',D['The liquid']);age=YR%100-int(m.group(3));F=[]
            if q.group(1) not in{'X':['I','II','III'],'Y':['II','III'],'Z':['III']}[m.group(1)]:F.append('letter')
            if float(q.group(2))>float(m.group(2)):F.append('heavy')
            if age>5:F.append('old')
            ok('drum mark',(not F and R.startswith('Yes')) or(len(F)==1 and F[0] in R),[I,R,F])
        elif z=='gtank':
            P=lambda s:re.match(r'([LS])(G|[\d.]+)([ABCD])([VFNH])$',s).groups();a,b=P(D['The list asks for']),P(D['Your tank']);pr=lambda x:0 if x=='G' else float(x);F=[]
            if a[0]=='L' and b[0]=='S':F.append('kind')
            if pr(b[1])<pr(a[1]):F.append('pressure')
            if b[2]<a[2]:F.append('openings')
            if 'VFNH'.index(b[3])<'VFNH'.index(a[3]):F.append('breather')
            ok('tank code',(not F and R.startswith('Yes')) or(len(F)==1 and F[0] in R),[I,R,F])
        elif z=='gline':
            s=D['The line reads'];m=re.match(r'UN \d{4} .*, [\d.]+( \([\d., +]+\))?, I+, \([\w/]+\)$',s);w="It's right" if m else 'UN number' if not s.startswith('UN') else 'tunnel' if not re.search(r'\([A-E][\w/]*\)$',s) else 'group' if not re.search(r', I+,|, I+$',s) else 'labels';ok('document line',w in R,[s,R])
        elif z=='glang':ok('language',(re.search('and English, French or German',R) is None)==(re.match('English|French|German',R) is not None),[I,R])
        elif z=='geac':
            e=re.match(r'([1-4])([PRSTWXYZ])(E?)$',D['The plate says']);w={'1':'Coarse','2':'Fine','3':'Foam','4':'Dry'}[e.group(1)] if 'fight' in tx else ('chemical' if EAC[e.group(2)][0] else 'Normal') if 'wear' in tx else ('Keep it' if EAC[e.group(2)][1] else 'washed') if 'spill' in tx else 'moving people';ok('EAC',w in R and (w!='moving people' or e.group(3)),[I,tx,R])
        elif z=='gext':v=num(D['The vehicle'].split(' ')[0]);ok('extinguishers',R==('4 kg' if v<=3500 else '8 kg' if v<=7500 else '12 kg'),[I,R])
        elif z=='gsup':m=re.match(r'(\d+) kg of (1\.\d)(\w)',D['On board']);w=m.group(2) in('1.1','1.2','1.5') or m.group(2)+m.group(3)=='1.3C' or int(m.group(1))>50;ok('watched',R.startswith('Yes')==w,[I,R])
        elif z=='ptol':
            b,f,p=num(D['Planned']),num(D['Forecast']),num(D['Tolerance'].split('minus ')[1]);ok('inside the limits',R.startswith('Carry')==(b*(1-p/100)<=f<=b*(1+p/100)),[I,R])
        elif z=='prk':s=D['In the register'].rstrip('.').split('. ');q=re.match(r'"(.*)"\. Which',tx).group(1);ok('cause, event, effect',R=='The '+['cause','event','effect'][s.index(q)],[I,tx,R])
with sync_playwright() as p:
    b=p.chromium.launch();cx=b.new_context(viewport={'width':W,'height':H},has_touch=True,is_mobile=W<800);g=cx.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]));J=g.evaluate
    g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1')");g.goto(U);g.wait_for_timeout(900);YR=J("new Date().getFullYear()")
    J("()=>{const F=__tj.FD;Object.assign(F,{nm:'Kestrel',qn:4,b:500,own:['03'],dr:['ron']});F.n.up=1;F.n.sh=3;__tj.TJ.ui.over='';__tj.tjPaint()}")
    def shot(n):
        if pics:g.wait_for_timeout(250);g.screenshot(path=f'/tmp/rv/s/{tag}_{n}.png')
    FIT="""()=>{const o=[],V=[...document.querySelectorAll('#tjpan .ydk,#tjover .tjsh2,#tjlrn .tjsh2')].filter(e=>e.getBoundingClientRect().width);for(const v of V){const R=v.getBoundingClientRect();if(R.right>innerWidth+1||R.left<-1)o.push('box '+v.className);if(v.className.includes('ydk')&&R.top<-1&&innerHeight>640)o.push('tall '+Math.round(R.top));v.querySelectorAll('button,b,p,small,h2,span').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width)return;if(r.right>innerWidth+1||r.left<-1)o.push('off '+e.className+' '+e.textContent.slice(0,30));if(e.tagName==='BUTTON'&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflowX!=='visible')o.push('cut '+e.textContent.slice(0,30))})}return o.slice(0,4)}"""
    def fit(n):
        r=J(FIT)
        if r:g.wait_for_timeout(500);r=J(FIT)
        ok('fits '+n.split(' ')[0],not r,[n,r]);ok('words',not J("()=>/undefined|NaN|\\[object|null/.test(document.querySelector('#tj').innerText)"),n)
    def tap(s,w=120):g.locator(s).first.tap();g.wait_for_timeout(w)
    # ---- lessons: every page they point at exists, every question and situation has one
    r=J("""()=>{const L=__tj.lrn,o=[];for(const k in L.QL)if(/^z_/.test(k)){const x=L.QL[k];if(!__tj.LES[x.k])o.push(k+' no lesson '+x.k);else if(!L.step(x.k,x.s))o.push(k+': no page "'+x.s+'" in '+x.k)}
     const S=new Set(['neb','dgsa','p2'].flatMap(c=>__gd.cp.all(c)));let n=0;__tj.Q.filter(q=>S.has(q.t)).forEach(q=>{n++;const z=L.q(q);if(!z||!z.p)o.push('question '+q.id)});
     let s=0,lo=0;for(const c of['neb','dgsa','p2']){const T=__gd.CPD[c].SIT;for(const t in T){if(!S.has(t))o.push('situations for '+t);T[t].forEach((x,i)=>{s++;if(x[1].length>Math.max(...x[2].map(z=>z.length)))lo++;const l=__gd.lrnRound({ty:'sit',l:t,t:x[0],O:[[x[1],1]],g:0,why:x[3]});if(!l||!l.p)o.push('sit '+t+i)})}}return{o,n,s,lo}}""")
    print('questions',r['n'],'situations',r['s'],'right one longest',r['lo']);ok('every page exists',not r['o'],r['o'][:12])
    # ---- deal every kind many times
    J("()=>{const F=__tj.FD;F.own=['03','09','02','04'];F.dr=['ron','shaz','dean','bev'];F.cx={on:'neb'};for(const c of['neb','dgsa','p2'])F.cx[c]={st:6,g:0,n:{sh:0},s0:{},kd:{},ts:{},b:{},pr:{}}}")
    for c in('neb','dgsa','p2'):
        ks=J("c=>Object.keys(__gd.CPD[c].K)",c);tk=set()
        for k in ks:
            L=J("""a=>{const o=[];for(let i=0;i<a[2];i++)o.push(__gd.cp.deal(a[0],a[1]).map(c=>{const l=c.ty==='ask'||__gd.lrnRound(c);const z=Object.assign({},c);delete z.q;delete z.re;z.ls=l&&(l===true||l.h||l.p||l.b||l.r)?1:0;return z}));return JSON.parse(JSON.stringify(o))}""",[c,k,N])
            for S in L:
                ok('8 rounds',len(S)==8,[c,k,len(S)])
                for z in S:
                    if z.get('l'):tk.add(z['l'])
                    ok('a lesson with every round',z['ls'],[c,k,z.get('tx')])
                    if z['ty']!='ask':check(z)
        al=J("c=>__gd.cp.all(c)",c);print(c,'topics with a hands-on round or situation',len(tk&set(al)),'of',len(al),'| only questions:',sorted(set(al)-tk))
    print('rounds worked out again:',{k:v for k,v in cnt.items() if v>50})
    # ---- play each chapter, right most of the time
    J("()=>{const F=__tj.FD;F.own=['03'];F.dr=['ron'];delete F.cx;__tj.TJ.ui.over='';__tj.tjPaint()}");fit('front');shot('front0');seen=set()
    def key(txt):
        for ch in txt:tap(f'#tjpan [data-tj="fkt:{ch}"]',15)
    def play(right=.9):
        for _ in range(70):
            s=J("()=>{const q=__tj.qk.Q();if(!q)return null;const c=q.L[q.i];return{st:q.st,ty:c.ty||'gate',z:c.zl||'',h:c.hd||'',a:c.a===null||c.a===undefined?null:1,g:c.g,n:c.n,no:(c.O||c.P||c.A||[]).length}}")
            if not s:return
            if s['st']=='end':fit('end');('end' not in seen) and shot('end');seen.add('end');return True
            if s['st']=='new':fit('new');tap('#tjpan [data-tj=fknext]');continue
            if s['a'] is None:
                k=s['ty']+s['z']+s['h'];new=k not in seen;seen.add(k);fit(s['ty']+' '+k)
                if new and s['ty']!='ask':
                    tap('#tjpan [data-tj=lrn]',200);ok('lesson opens',J("!!document.querySelector('#tjlrn .lrn')"),k);fit('lesson '+k);tap('#tjlrn .lrnf button',180)
                good=random.random()<right
                if s['ty']=='cpn':
                    v=s['n'] if good else s['n']+1;key(('%g'%round(v,2) if v<1e5 else str(int(v))));tap('#tjpan [data-tj="fkt:go"]')
                elif s['ty']=='cpd':tap(f'#tjpan [data-tj="fkt:{s["g"]}"]' if good else '#tjpan [data-tj="fkt:go"]')
                else:
                    a=0 if s['ty']=='ask' else s['g'];a=a if good else (a+1)%max(2,s['no'] or 3);tap(f'#tjpan [data-tj="fkt:{a}"]')
                ok('answer taken',J("()=>{const q=__tj.qk.Q(),c=q&&q.L[q.i];return !!c&&c.a!==null&&c.a!==undefined&&(c.won!==undefined)}"),[k,s]);fit(s['ty']+' answered '+k);new and shot('a_'+re.sub(r'\W','',k)[:24]);continue
            g.wait_for_timeout(420);tap('#tjpan [data-tj=fknext]')
    for c in('neb','dgsa','p2'):
        ns=J("c=>__gd.CPD[c].S.length-1",c);tap(f'#tjpan [data-tj="fzm:{c}"]',350);fit('offer '+c);shot('offer_'+c);tap(f'#tjover [data-tj="fzo:{c}"]',500);ok('opened',J("c=>__gd.cp.A(c).st===1&&__gd.cp.on()===c",c),c);shot('front_'+c);last=0;kinds={};mul=J("__gd.cp.mul()");fails=0
        for turn in range(200):
            if J("!!__tj.qk.Q()"):play();
            if J("!!__tj.qk.Q()"):tap('[data-tj=fkquit]',200);continue
            a=J("c=>({a:__gd.cp.A(c),s:__gd.cp.st(c),n:__gd.cp.next(c)})",c);s=a['s'];st=a['a']['st']
            if st!=last:last=st;fit('step front');J("()=>{__tj.TJ.ui.gt='ad';__tj.TJ.ui.over='fgrow';__tj.tjPaint()}");g.wait_for_timeout(150);fit('sheet '+c+str(st));shot(f'sheet_{c}{st}');J("()=>{__tj.TJ.ui.over='';__tj.tjPaint()}")
            if st>ns:break
            if s['k']=='goal':
                if s['ok']:
                    m=J("__tj.FD.b");tap('#tjpan [data-tj=fzg]',150);ok('paid for a goal',J("__tj.FD.b")>m);continue
                if s.get('buy'):
                    J("()=>{__tj.FD.b=0;__tj.tjPaint()}");tap(f'#tjpan [data-tj="fzb:{s["buy"]}"]',150);ok("can't buy with nothing",not J("a=>__gd.cp.A(a[0]).b[a[1]]",[c,s['buy']]));J("()=>{__tj.FD.b=1e7;__tj.tjPaint()}");tap(f'#tjpan [data-tj="fzb:{s["buy"]}"]',150);ok('bought',J("a=>!!__gd.cp.A(a[0]).b[a[1]]&&__tj.FD.b<1e7",[c,s['buy']]),s['buy']);continue
                kinds[a['n']]=kinds.get(a['n'],0)+1;tap('#tjpan [data-tj=fzs]',250);play(.9 if turn%5 else .4);continue
            if s['k']=='know':
                if J("()=>(window.__r=(window.__r||0)+1)")%7<2:tap('#tjpan [data-tj=fzq]',250);play(1)
                else:J("c=>{for(const k of __gd.CPD[c].S[__gd.cp.A(c).st].tk)__tj.FD.tp[k]=[3,0,1];__tj.tjPaint()}",c)
                continue
            if s['k']=='test':
                tap('#tjpan [data-tj=fzt]',250);fail=st==2 and not fails
                for i in range(40):
                    t=J("()=>{const t=__tj.FX.ts;return t?{d:!!t.done,o:t.L[t.i].o,a:t.L[t.i].a,i:t.i,n:t.L.length,k:t.L.map(x=>x.q.t)}:null}")
                    if not t or t['d']:break
                    if t['i']==0:fit('test');ok('10 questions on this step',t['n']==10 and set(t['k'])<=set(J("c=>__gd.CPD[c].S[__gd.cp.A(c).st].tk",c)),t['k'])
                    J("v=>__tj.fmClick('fta',String(v),document.body)",1 if fail else 0);J("()=>__tj.fmClick('ftn','',document.body)")
                g.wait_for_timeout(200);fit('testend');now=J("c=>__gd.cp.A(c).st",c)
                if fail:fails=1;ok('a failed test stays put',now==st,now);shot('fail_'+c);tap('#tjover [data-tj=fover]',200);J("c=>{for(const k of __gd.CPD[c].S[2].tk)__tj.FD.tp[k]=[3,0,1];__tj.tjPaint()}",c);continue
                ok('test opens the next step',now==st+1,now);tap('#tjover [data-tj=fzup]',250);fit('stepup');shot(f'up_{c}{now}');tap('#tjover .tjb',250)
        ok('through the steps',J("c=>__gd.cp.A(c).st",c)==ns+1,c);ok('every kind played',len(kinds)==J("c=>Object.keys(__gd.CPD[c].K).length",c),kinds);ok('earns more',J("__gd.cp.mul()")>mul*1.6,[mul,J("__gd.cp.mul()")]);print(c,'shifts',kinds)
        # ---- gold opens, and each practice paper opens and comes back
        ok('gold is open',J("c=>__gd.gdOpen(c)",c));tap(f'#tjpan [data-tj="fgold:{c}"]',300);ok('gold round',J("c=>{const q=__tj.qk.Q(),S=__gd.cp.all(c);return q&&q.kind==='gold'&&q.L.every(x=>S.includes(x.l||(x.q&&x.q.t)||''))}",c),J("()=>{const q=__tj.qk.Q();return q&&q.L.map(x=>[x.ty,x.l,x.q&&x.q.t])}"));fit('gold');shot('gold_'+c);tap('[data-tj=fkquit]',200)
        for i in range(J("c=>__gd.CPD[c].P.length",c)):
            J("c=>__tj.fmClick('fgrow',c,document.body)",c);g.wait_for_timeout(250);e=g.locator(f'#tjover [data-tj="fzp:{c}.{i}"]');ok('paper button',e.count()==1,[c,i]);e.scroll_into_view_if_needed();e.tap();g.wait_for_timeout(700);ok('paper opens',J("a=>location.hash===__gd.CPD[a[0]].P[a[1]].go",[c,i]),[c,i,g.url]);i==0 and shot('paper_'+c)
            J("()=>window.scrollTo(0,0)");g.locator('#glb button').tap();g.wait_for_timeout(800)
            ok('back in the game',J("!!document.querySelector('#tj')&&location.hash==='#job'"));ok('back at the course',J("c=>!document.querySelector('#tjsch .tjsh2')&&!!document.querySelector('#tjover .cpsg .on[data-tj=\"fgrow:'+c+'\"]')",c),c);J("()=>{__tj.TJ.ui.over='';__tj.tjPaint()}")
        J("c=>{const D=__gd.CPD[c];D.P.forEach(p=>p.__o=p.ok);D.P.forEach(p=>p.ok=()=>true);__tj.tjPaint()}",c);g.wait_for_timeout(500);ok('papers passed: finished',J("c=>__gd.cp.A(c).st",c)==ns+2);fit('finished');J("c=>__tj.fmClick('fgrow',c,document.body)",c);g.wait_for_timeout(300);fit('sheet finished');shot('done_'+c);J("()=>{__tj.TJ.ui.over='';__tj.tjPaint()}")
    ok('CPC shifts not touched',J("__tj.FD.qn===4&&__tj.FD.n.sh===3"),J("[__tj.FD.qn,__tj.FD.n.sh]"))
    tap('#tjpan [data-tj="fazm:0"]',250);tap('#tjpan [data-tj=fkstart]',300);ok('a normal shift still works',J("()=>{const q=__tj.qk.Q();return !!q&&!q.cp&&!q.az}"));tap('[data-tj=fkquit]',300)
    r=J("""()=>{const f=__gd.MVK().tt_job_firm,A=__tj.FD,B=JSON.parse(JSON.stringify(A));A.cx.neb.st=2;B.cx.neb.st=4;B.cx.dgsa.st=1;delete B.cx.p2;const z=JSON.parse(JSON.stringify(f(JSON.parse(JSON.stringify(A)),B)));A.cx.neb.st=7;return[z.cx.neb.st,z.cx.dgsa.st,z.cx.p2.st,A.cx.dgsa.st,A.cx.p2.st]}""");ok('save code keeps the further chapter',r[0]==4 and r[1]==r[3] and r[2]==r[4],r)
    J("()=>__tj.fm.fmSave()");w=J("JSON.stringify(__tj.FD.cx)");g.reload();g.wait_for_timeout(900);ok('kept after a reload',J("JSON.stringify(__tj.FD.cx)")==w);ok('no script errors',not er,er);b.close()
print(W,H,'ALL PASS' if not bad else 'PROBLEMS',bad)
