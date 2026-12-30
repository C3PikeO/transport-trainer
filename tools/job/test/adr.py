# The dangerous goods chapter: works every kind of round out again from what's on the screen, plays the chapter from the contract to the four papers, checks lessons, fit and the way back. adr.py W H tag [N] [shots]
import sys,re,json
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];N=int(sys.argv[4]) if len(sys.argv)>4 else 60;pics=len(sys.argv)>5;bad={};U='http://localhost:8811/index.html?nw#job'
def ok(m,c,x=''):
    if not c:
        bad[m]=bad.get(m,0)+1
        if bad[m]<4:print('FAIL',m,json.dumps(x,ensure_ascii=False)[:420] if not isinstance(x,str) else x[:420])
UN={'1203':('3','II','D/E',2),'1202':('3','III','D/E',3),'1223':('3','III','D/E',3),'1263':('3','II','D/E',2),'1090':('3','II','D/E',2),'1789':('8','II','E',2),'1824':('8','II','E',2),'1830':('8','II','E',2),'1791':('8','III','E',3),'2014':('5.1','II','E',2),'2067':('5.1','III','E',3),'1978':('2.1','','B/D',2),'1001':('2.1','','B/D',2),'1017':('2.3','','C/D',1),'2588':('6.1','II','D/E',2),'3480':('9','','E',2),'1428':('4.3','I','B/E',1),'1944':('4.1','III','E',4)}
TUN={'Dartford':'C','Tyne':'C','Mersey':'D','Clyde':'D','Blackwall':'E','Silvertown':'E','Rotherhithe':'E','Limehouse':'E','East India Dock Road':'E'}
MONTH={m:i for i,m in enumerate('January February March April May June July August September October November December'.split())}
def fact_ok(k,t,un,tank,who,yr):
    cl,pg,code,cat=UN[un];top=cl.split('.')[0]
    if k=='zcard':
        if 'ran out' in t:return False
        if tank:return t.startswith('Tanks') and re.search(r'class (\d)',t).group(1)==top
        return top in re.findall(r'\b\d\b',t.split(',')[0])
    if k=='zplate':return t.startswith({'1203':'33 over 1203','1202':'30 over 1202','1789':'80 over 1789'}[un]) if tank else bool(re.search('front and back',t,re.I))
    if k=='zext':return sum(int(x) for x in re.findall(r'(\d+) kg',t))>=12 and 'broken' not in t and 'overdue' not in t
    if k=='zdoc':return bool(re.match(rf'UN {un} [A-Z,. ]+, {re.escape(cl)}( \([\d., ]+\))?{", "+pg if pg else ""}, \({code}\)$',t))
    if k=='zid':return 'home' not in t and 'knows' not in t
    if k=='zpack':return not re.search(r'wet|no label|6 years',t)
    if k=='zppe':return all(re.search(x,t,re.I) for x in('vest','torch','gloves','goggles'))
    if k=='zkit':return '2 chocks' in t and '2 warning signs' in t
    if k=='zseal':
        n=re.findall(r'\d{4}',t);return len(n)==2 and n[0]==n[1]
    if k=='ziiw':return 'cab' in t+('cab' if 'door pocket' in t else '') and (('Polish' in t or 'English' in t) if who=='marek' else 'English' in t) and 'trailer' not in t
    if k=='zlab':
        m='mask' in t and 'no escape' not in t;e='rinse' in t.lower();s=all(x in t.lower() for x in('shovel','drain seal','container')) or 'shovel set' in t
        return {'2.3':m and e,'6.1':m and e,'5.1':e and (s or un!='2014')}.get(cl,e and s)
    if k=='zcab':return 'nephew' not in t and 'vap' not in t
    if k=='zload':return not re.search('rocks|dog food|on top',t)
    if k=='ztun':
        if 'no tunnels' in t:return True
        c=re.search(r'\(([^)]*)\)',t).group(1).split('/');c=c[0] if tank else c[-1];n=re.search(r', (.+) tunnel \((\w)\)',t);assert TUN[n.group(1)]==n.group(2);return n.group(2)<c
    if k=='zfill':
        L=int(re.search(r'([\d,]+)-litre',t).group(1).replace(',',''));p=50 if 'half' in t else int(re.search(r'(\d+)%',t).group(1));return L<=7500 or p>=80 or p<=20
    if k=='ztest':return not re.search(r'4 years|3 and a half',t)
    if k=='zcert':return (t.startswith('FL') if un=='1203' else t.startswith('AT')) and int(re.search(r'(\d+) months',t).group(1))<=12
    if k=='zvalv':return not re.search('open|still on',t)
    raise Exception(k)
KN=set();NAME={'3':'Flammable liquid','4.1':'Flammable solid','4.2':'Spontaneously combustible','4.3':'Flammable gas when wet','5.1':'Oxidiser','6.1':'Toxic','8':'Corrosive'};ADJ={'3':'flammable','5.1':'an oxidiser','6.1':'toxic','8':'corrosive'}
TA={'1230':('3','6.1','II'),'2014':('5.1','8','II'),'1203':('3','','II'),'1202':('3','','III'),'1428':('4.3','','I'),'1830':('8','','II'),'1831':('8','6.1','I'),'1092':('6.1','3','I'),'1296':('3','8','II'),'2790':('8','','III'),'1944':('4.1','','III'),'1381':('4.2','6.1','I'),'2067':('5.1','','III')}
VEH={'paint, well over':'Plain plates, no placards','fireworks':'Plain plates, placards on the sides and back','class 7 packages':'Plain plates, placards on the sides and back','petrol tanker':'Numbered plates, placards on the sides and back','freight container of packaged':'Plain plates, placards on all 4 sides','600 points':'Nothing at all','emptied, cleaned':'Nothing at all','not cleaned':'Numbered plates, placards on the sides and back','bulk tipper':'Numbered plates, placards on the sides and back','tank container':'Numbered plates, placards on all 4 sides'}
DUTY=[('Consignor','classified|never told|own choice of drum|address was missing'),('Packer or filler','react together were packed|no hazard labels|to the brim|no UN number'),('Loader','leaking drum was put|animal feed|no straps|travel together'),('Carrier','no instructions in writing|inspection date|over its maximum|sent out with no orange'),('Driver','vaped|opened in the lay-by|lift in the cab|engine was left'),('Unloader','stayed on the container|turned away|residue|before taking them off')]
def check(c,yr,mon):
    if c.get('ty') is None:
        un=c['ld']['un'];tank=c['v']=='10';r=[fact_ok(f['k'],f['t'],un,tank,c['k'],yr) for f in c['f']];nb=[i for i,x in enumerate(r) if not x]
        ok('gate: marked fault is the only fault',nb==([c['b']] if c['b']>=0 else []),[c['ld'],c['k'],[(f['k'],f['t'],f.get('bad')) for f in c['f']],nb]);ok('gate: 3 or 4 facts',3<=len(c['f'])<=4,len(c['f']));
        if not tank:
            m=re.match(r'(\d+) (.*)',c['ld']['t']);s=int(re.match(r'(\d+) (litres|kg) each',c['ld']['z']).group(1));ok('gate: over 1,000 points',int(m.group(1))*s*{1:50,2:3,3:1}[UN[un][3]]>1000,c['ld'])
        return
    t=c['ty'];g=c['g']
    if t=='pts':
        tot=sum(l['q']*{1:50,2:3,3:1,4:0}[UN[l['x'][0]][3]] for l in c['L']);say=f"{tot:,} points: {'full ADR' if tot>1000 else 'small load'}"
        ok('points',c['O'][g][0]==say and [o[0] for o in c['O']].count(say)==1 and len(set(o[0] for o in c['O']))==4,[say,c['O']]);ok('points: category shown',all(l['x'][5]==UN[l['x'][0]][3] for l in c['L']));ok('points: size',all(l['q']==l['c']*l['x'][9] for l in c['L']))
    elif t=='tun':
        code=c['x'][1].strip('()').split('/');b=code[0] if c['x'][2] else code[-1];best=None
        for i,r in enumerate(c['O']):
            if r[1]:ok('tunnel letter',TUN[r[0].replace(' tunnel','')]==r[1],r)
            if c['small'] or not r[1] or r[1]<b:
                if best is None or r[2]<c['O'][best][2]:best=i
        ok('tunnels',best==g,[c['x'],c['O'],g,c['small']]);ok('small load under 1,000',c['small']<1000)
    elif t=='pap':
        P={x[2]:x[1] for p in c['P'] for x in p[1]};un=re.search(r'\d{4}',P['u1']).group(0);cl,pg,code,cat=UN[un];top=cl.split('.')[0];F=[]
        m=re.match(r'UN (\d{4}) (WASTE )?([A-Z ]+), ([\d.]+), (I+), \(([A-E/]+)\)$',P['ln'])
        if not m:F.append('ord')
        else:
            if m.group(1)!=un:F.append('un')
            if m.group(4)!=cl:F.append('cls')
            if bool(m.group(2))!=('waste' in P['u1']):F.append('was')
            ok('paper: group and code',m.group(5)==pg and m.group(6)==code,P)
        if P['n1']!=P['n2']:F.append('num')
        if 'No address' in P['to']:F.append('to')
        if top not in re.findall(r'\d',P['cov']):F.append('cov')
        mo,y=P['exp'].split();
        if int(y)*12+MONTH[mo]<yr*12+mon:F.append('exp')
        if P['lang'] not in('English',) and not(P['lang']=='Polish' and c['k']=='marek'):F.append('lang')
        if 'trailer' in P['kept']:F.append('kept')
        ok('papers',F==([c['f']] if c['f'] else []),[c['f'],F,P])
    elif t=='azc':
        I=dict((a,b) for a,b in c.get('I') or []);O=[o[0] for o in c['O']];R=O[g] if c.get('gr')!='pic' else c['O'][g][2];z=c['zl'];h=c['hd']
        ok('azc: one right answer',[o[1] for o in c['O']].count(1)==1 and c['O'][g][1]==1 and len(set(O))==len(O) and len(O)>=3,O);KN.add((z,R if z!='grp' else c['l']))
        if z=='lq' and 'Mark' in I:
            kg=int(re.search(r'\d+',list(I.values())[0]).group(0));lim=20 if 'tray' in h else 30;ok('LQ pack',R.startswith('No, it needs' if I['Mark']=='None' else 'Yes' if kg<=lim else 'No, it\'s too heavy') and not(I['Mark']=='None' and kg>lim),[I,R])
        elif z=='lq':
            m=float(I["The lorry's limit"].split()[0]);l=float(I['LQ boxes on board'].split()[0]);ok('LQ lorry',R==('The LQ mark, front and back' if m>12 and l>8 else 'Nothing at all'),[I,R]);ok('LQ load fits',l<m*.65,I)
        elif z=='eq':
            ml=int(I['Bottles'].split()[0]);e0=I['Code in the list']=='E0';ok('EQ',R.startswith("No, the list" if e0 else 'Yes' if ml<=30 else 'No, the bottles') and not(e0 and ml>30),[I,R])
        elif z=='grp' and c.get('gr'):ok('groups',R=='Packing group '+('I' if 'most' in c['tx'] else 'III'),[c['tx'],R])
        elif z=='grp':
            m=re.match(r'UN (\d{4}) .*, ([\d.]+)(?: \(([\d.]+)\))?, (I+)$',I['The line reads']);cl,sb,pg=m.group(2),m.group(3),m.group(4);ok('line in the list',TA[m.group(1)]==(cl,sb or '',pg),I)
            w=NAME[cl]+(', and '+ADJ[sb] if sb else '')+'. '+{'I':'High','II':'Medium','III':'Low'}[pg]+' danger';ok('line read right',R.lower()==w.lower(),[I,R,w])
        elif z=='xyz':
            pg=I["What's going in"].split()[-1];ok('drum letter',R=='Marked '+{'I':'X','II':'Y','III':'Z'}[pg],[I,R])
        elif z=='bulk':
            code=I['Bulk code'];lo=I['Lorry'];w='Not loose at all' if code=='None' else 'Load it' if lo in('Tipper, sheeted over','Closed lorry') else 'Not in that lorry';u=[k for k in I if k.startswith('UN')][0][3:];ok('loose',R==w and (u in('3077','2794','2067','1350'))==(code!='None'),[I,R])
        elif z=='ibc':
            mo=lambda x:sum(int(n)*(12 if y.startswith('year') else 1) for n,y in re.findall(r'(\d+) (years?|months?)',x));md,ins=mo(I['How old']),mo(I['Since its inspection']);F=(['It\'s too old'] if I['Type']=='Plastic' and md>60 else [])+(['Its inspection is late'] if ins>30 else [])+(["It's damaged"] if I['Condition']!='Good' else [])
            ok('container',F==([] if R=='Fill it' else [R]),[I,R]);ok('container: made before it was inspected',ins<md,I)
        elif z=='mrk':
            q=c['tx'].lower();ok('marks known',any(k in q for k in VEH),q);w=[v for k,v in VEH.items() if k in q];ok('marks',w and R==w[0],[q,R])
        elif z=='who':
            if c.get('gr'):ok('whose job',[r for r,x in DUTY if re.search(x,c['tx'])]==[R],[c['tx'],R])
        else:ok('azc type known',0,z)
    elif t in('sit','ord','lab','mix'):
        if t!='mix':ok(t+': one right answer',[o[1] for o in c['O']].count(1)==1 and c['O'][g][1]==1 and len(set(str(o[0]) for o in c['O']))==len(c['O']),c['O'])
with sync_playwright() as p:
    b=p.chromium.launch();cx=b.new_context(viewport={'width':W,'height':H},has_touch=True,is_mobile=W<800);g=cx.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]));J=g.evaluate
    g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1');localStorage.setItem('tt_job_sep','1')");g.goto(U);g.wait_for_timeout(900)
    yr,mon=J("[new Date().getFullYear(),new Date().getMonth()]")
    J("()=>{const F=__tj.FD;Object.assign(F,{nm:'Kestrel',opn:{all:1},qn:4,b:500,own:['03'],dr:['ron']});F.n.up=1;F.n.sh=3;__tj.TJ.ui.over='';__tj.tjPaint()}")
    def shot(n):
        if pics:g.wait_for_timeout(250);g.screenshot(path=f'/tmp/rv/s/{tag}_{n}.png')
    FIT="""()=>{const o=[],V=[...document.querySelectorAll('#tjpan .ydk,#tjover .tjsh2,#tjlrn .tjsh2')].filter(e=>e.getBoundingClientRect().width);for(const v of V){const R=v.getBoundingClientRect();if(R.right>innerWidth+1||R.left<-1)o.push('box '+v.className);v.querySelectorAll('button,b,p,span,h2,h3,small,em').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width||e.closest('svg,.fmdk'))return;if(r.right>R.right+1||r.left<R.left-1)o.push('out '+e.textContent.slice(0,40));if(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline')o.push('wide '+e.textContent.slice(0,40))})}const q=document.querySelector('#tjpan .qkc');if(q){const r=q.getBoundingClientRect();if(r.top<(document.querySelector('#tj.dk')?0:48))o.push('under the top bar '+Math.round(r.top));if(r.bottom>innerHeight+1)o.push('off the bottom')}return[...new Set(o)].slice(0,5)}"""
    def fit(n):
        r=J(FIT)
        if r:g.wait_for_timeout(500);r=J(FIT)  # not while it slides in
        ok('fits '+n.split(' ')[0],not r,[n,r]);ok('no broken words',not J("()=>/undefined|NaN|\\[object|null/.test(document.querySelector('#tj').innerText)"),n)
    def tap(s,w=120):g.locator(s).first.tap();g.wait_for_timeout(w)
    # not opened yet: the switch, the offer, the contract
    ok('haulage first',J("!__az.AZ().st&&!!document.querySelector('.azsw .on[data-tj=\"fazm:0\"]')"));fit('front');shot('front0');tap('[data-tj="fazm:1"]',400);fit('offer');shot('offer');tap('#tjover [data-tj=fazo]',500);ok('contract signed',J("__az.AZ().st===1&&__az.AZ().on===1"));fit('front adr');shot('front1')
    # deal every kind many times, with one lorry and with many, and work them out again
    for own,dr in((['03'],['ron']),(['03','09','02','04','07','05','12','08'],['ron','imran','kyle','shaz','bev','dean','gary','marek'])):
        J("a=>{const F=__tj.FD;F.own=a[0];F.dr=a[1];F.ad.st=6;F.ad.tk=1;F.ad.gn=12}",[own,dr])
        for k in J("Object.keys(__az.AZK)"):
            L=J("a=>{const o=[];for(let i=0;i<a[1];i++)o.push(__az.azDeal(a[0]).map(c=>{const z=Object.assign({},c);delete z.q;if(c.q)z.q0=c.q.id;return z}));return JSON.parse(JSON.stringify(o))}",[k,N])
            for S in L:
                ok(k+' has 8 rounds',len(S) in(7,8),len(S));[check(c,yr,mon) for c in S if c.get('ty')!='ask']
                if k in('gate','tnk'):n=sum(c.get('b',-1)>=0 for c in S if c.get('ty') is None);ok(k+' some right, some wrong',1<=n<=4,n)
                if k=='tun':ok('5 tunnels',sum(c.get('ty')=='tun' for c in S)==5,len(S))
            if k in('gate','tnk'):
                C=[c for S in L for c in S if c.get('ty') is None];seen={f['k'] for c in C for f in c['f'] if f.get('bad')};want=J("k=>__az.AZC.filter(x=>k==='tnk'?x.tk!==0:x.tk!==1).map(x=>x.k)",k);ok(k+' every fault turns up',N<40 or set(want)<=seen,[x for x in want if x not in seen])
    # a lesson for every round, and nothing gives itself away by length
    J("()=>{const F=__tj.FD;F.ad={st:1,on:1,g:0,n:{sh:0},s0:{},kd:{},gn:0,ts:{},ex:{},pr:{}};__tj.tjPaint()}")
    r=J("""()=>{let n=0,lo=0,sh=0;const o=[];for(const t in __az.AZSIT)__az.AZSIT[t].forEach((x,i)=>{const L=x[2].map(z=>z.length);n++;if(x[1].length>Math.max(...L))lo++;const l=__az.lrnRound({ty:'sit',l:t,t:x[0],O:[[x[1],1]],g:0,why:x[3]});if(!l||!l.p)o.push(t+i)});const q=[];for(const k in __az.AZCAL){const x=__az.AZCAL[k],a=x[2][0].length,b=x[3].map(z=>z.length);q.push(a>Math.max(...b)?1:a<Math.min(...b)?-1:0)}return[n,lo,o,q.filter(x=>x===1).length,q.filter(x=>x===-1).length,q.length]}""")
    print('situations',r[0],'right one longest',r[1],'calls: longest',r[3],'shortest',r[4],'of',r[5]);ok('every situation has a lesson',not r[2],r[2]);ok('calls even by length',r[3]<=r[5]*.5 and r[4]<=r[5]*.5,r[3:])
    # play it: right most of the time, all the way to the end
    seen=set();kinds={}
    def play(right=.9,name=''):
        import random
        for _ in range(60):
            s=J("()=>{const q=__tj.qk.Q();if(!q)return null;const c=q.L[q.i];return{st:q.st,ty:c.ty||'gate',a:c.a===null||c.a===undefined?null:1,b:c.b,g:c.g,n:(c.f||c.O||[]).length,m:c.lm,z:(c.zl||'')+(c.gr||''),call:q.st==='call'?[q.call.a,q.call.O.findIndex(o=>o[1]===2)]:0,kind:q.az||q.kind}}")
            if not s:return
            if s['st']=='end':fit('end');(shot('end') if 'end' not in seen else 0);seen.add('end');return True
            key=s['st']+(s['ty']+str(s['m'] or '')+s['z'] if s['st']=='go' else '')+('a' if s['a'] else '');new=key not in seen;seen.add(key)
            if s['st']=='new':fit('new '+s['kind']);(shot('new_'+s['kind']));tap('#tjpan [data-tj=fknext]');continue
            if s['st']=='call':
                if s['call'][0] is None:
                    fit('call');new and shot('call');tap('#tjpan [data-tj=lrn]',150);ok('lesson with a call',J("!!document.querySelector('#tjlrn .lrn')"),name);tap('#tjlrn .lrnf button',150);J("i=>__tj.fmClick('fkcall',String(i),document.body)",s['call'][1]);g.wait_for_timeout(60);continue
                g.wait_for_timeout(420);tap('#tjpan [data-tj=fkcok]');continue
            if s['a'] is None:
                fit(s['ty']);new and shot(s['ty']+str(s['m'] or '')+s['z']);
                if new and s['ty']!='ask':
                    tap('#tjpan [data-tj=lrn]',200);ok('lesson with '+s['ty'],J("!!document.querySelector('#tjlrn .lrn')"));fit('lesson '+s['ty']);shot('les_'+s['ty']);tap('#tjlrn .lrnf button',200)
                good=random.random()<right
                if s['ty']=='gate':
                    if s['b']>=0:tap(f'#tjpan [data-tj="fkbad:{s["b"]}"]') if good else tap('#tjpan [data-tj=fkgo]')
                    else:tap('#tjpan [data-tj=fkgo]') if good else tap('#tjpan [data-tj="fkbad:0"]')
                elif s['ty']=='pap':tap(f'#tjpan [data-tj="fkt:{"go" if s["g"]=="go" else J("()=>__az.AZPF[__tj.qk.Q().L[__tj.qk.Q().i].f][0][0]")}"]') if good else tap('#tjpan [data-tj="fkt:lang"]')
                else:
                    a=0 if s['ty']=='ask' else s['g'];a=a if good else (a+1)%3;tap(f'#tjpan [data-tj="fkt:{a}"]')
                fit(s['ty']+' answered');new and shot(s['ty']+str(s['m'] or '')+s['z']+'_a');continue
            g.wait_for_timeout(420);tap('#tjpan [data-tj=fknext]')
    steps=0
    for turn in range(260):
        if not J("!!document.querySelector('#tjover .tjsheet')") and J("!!__tj.qk.Q()"):play();
        a=J("()=>({st:__az.AZ().st,g:__az.AZ().g,s:__az.azStep(),n:__az.azNext(),q:!!__tj.qk.Q()})");s=a['s']
        if a['q']:tap('#tjpan [data-tj=fkquit]',200);continue
        if a['st']!=steps:steps=a['st'];fit(f'front step{steps}');J("()=>{__tj.TJ.ui.gt='ad';__tj.TJ.ui.over='fgrow';__tj.tjPaint()}");g.wait_for_timeout(200);fit(f'sheet step{steps}');shot(f'sheet{steps}');J("()=>{__tj.TJ.ui.over='';__tj.tjPaint()}")
        if a['st']==8:break
        if s['k']=='goal':
            if s['ok']:tap('#tjpan [data-tj=fazg]',150);continue
            if s.get('buy'):J("()=>{__tj.FD.b=1e6;__tj.tjPaint()}");tap(f'#tjpan [data-tj="fazb:{s["buy"]}"]',200);ok('bought '+s['buy'],J("k=>!!__az.AZ()[k]",s['buy']));continue
            kinds[a['n']]=kinds.get(a['n'],0)+1;tap('#tjpan [data-tj=fazs]',250);play(.9 if turn%7 else .5,a['n']);continue
        if s['k']=='know':
            if turn%2 or True:
                # finish the topics off quickly after two real rounds
                if J("()=>(window.__r=(window.__r||0)+1)")%6<2:tap('#tjpan [data-tj=fazq]',250);play(1)
                else:J("()=>{__tj.know.teach(__az.AZS[__az.AZ().st].tk);__tj.tjPaint()}")
            continue
        if s['k']=='test' or a['st']==7:
            if a['st']==7:J("()=>{const m=['core','pkg','tnk','cls'].find(k=>!((__az.AZ().ex[k]||0)>=11));__tj.fmClick('fazx',m,document.body)}")
            else:tap('#tjpan [data-tj=fazt]',250)
            fail=a['st']==2 and not J("window.__f")
            if fail:J("window.__f=1")
            for i in range(60):
                t=J("()=>{const t=__tj.FX.ts;return t?{d:!!t.done,o:t.L[t.i].o,a:t.L[t.i].a,i:t.i}:null}")
                if not t or t['d']:break
                if t['i']==0:fit('test');shot(f'test{a["st"]}')
                J("v=>__tj.fmClick('fta',String(v),document.body)",1 if fail else 0);J("()=>__tj.fmClick('ftn','',document.body)")
            g.wait_for_timeout(200);fit('test end');shot(f'testend{a["st"]}');now=J("__az.AZ().st")
            if fail:ok('a failed test stays put',now==2);tap('#tjover [data-tj=fover]',200);J("()=>{__tj.know.teach(__az.AZS[2].tk);__tj.tjPaint()}");continue
            if a['st']<7:ok('test opens the next step',now==a['st']+1,now);tap('#tjover [data-tj=fazup]',250);fit('step up');shot(f'up{now}')
            tap('#tjover .tjb',250);continue
    ok('finished',J("__az.AZ().st")==8,J("JSON.stringify(__az.AZ())"));ok('every kind played',len(kinds)==12,kinds);print('shifts',kinds,'earns',J("__az.azMul()"))
    ok('papers count in the training too',J("()=>__tj.know.st().ex.filter(x=>/^ADR .* practice test/.test(x.m)).length>=4"))
    ok('CPC shifts not touched',J("__tj.FD.qn===4&&__tj.FD.n.sh===3"),J("[__tj.FD.qn,__tj.FD.n.sh]"))
    # back to haulage and a normal shift, then a reload
    tap('[data-tj="fazm:0"]',200);ok('haulage button',J("!!document.querySelector('#tjpan [data-tj=fkstart]')"));tap('#tjpan [data-tj=fkstart]',300);ok('a normal shift still works',J("()=>{const q=__tj.qk.Q();return q&&!q.az&&q.L.every(c=>!c.az)}"));tap('#tjpan [data-tj=fkquit]' if J("!!document.querySelector('#tjpan [data-tj=fkquit]')") else '[data-tj=fkquit]',300)
    J("()=>__tj.fm.fmSave()");g.reload();g.wait_for_timeout(900);ok('kept after a reload',J("__az.AZ().st")==8);ok('no script errors',not er,er);b.close()
print(W,H,'ALL PASS' if not bad else 'PROBLEMS',bad)
