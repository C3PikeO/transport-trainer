# On the road: python3 tools/job/test/road.py W H tag [N] [shots]. PORT env, else 8811.
# Then every town on the map: its load is dealt, driven and paid for (N=0 leaves both out; TOWNS=glo,car for only some).
# Plays N days at each level inside the page (no waiting for the clock): one player follows the cheapest legal plan, one never stops, one stops everywhere, one taps at random.
# Every finished day is added up again here from its own list of driving, work and breaks, by a second set of rules. Then plays by real taps.
import sys,json,os
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];N=int(sys.argv[4]) if len(sys.argv)>4 else 12;SH=len(sys.argv)>5;P=os.environ.get('PORT','8811');bad=[]
def ok(t,c,x=''):
    if not c:bad.append(f'{t} {x}'[:300]);print('BAD',bad[-1])
FD=dict(gv=4,bd=dict(ws=1,route=1),v=2,b=52000,tot=90000,stg=1,own=['04','02'],dr=['ron','shaz'],l={},tier=2,qn=12,ng=9,nm='Test Haulage',co=0)
PLAY="""([lv,how,rig,town])=>{const T=__tj,G=T.hg.G.route,D0=T.rd;if(T.hg.cur())T.hg.shut();let o=null;if(town){T.FD.hd=T.FD.hd||{};T.FD.hd.route={lv,s:{},n:1};o=T.mp.make(T.mp.X(town));T.mp.S().of=[o];T.fmClick('mpg',o.id+(o.wh==='card'?'.'+(how==='good'?o.r:1-o.r):''),document.body)}else T.hg.open('route',lv,{v:rig?'04':'02'});const g=T.hg.cur();if(!g)return{err:'did not open'};const x=g.x,D=x.G,R=Math.random,log=[],Q=[],asks={},pick=L=>L[Math.floor(R()*L.length)];let n=0,line=null,grown=0,vw=null,vk='',zoom=[];
while(g.done===undefined&&n++<30000&&!x.dn){const a=x.ask;
 if(x.ph&&!line)line=x.S.map(s=>s.s||'c'+s.c).join();else if(x.ph){const l=x.S.map(s=>s.s||'c'+s.c).join();if(l!==line){grown++;line=l}}
 if(x.ph&&x.vC&&!x.jb){const k=x.vw;if(k===vk&&vw&&(Math.abs(x.vC.k-vw[0])>1e-9||Math.abs(x.vC.x-vw[1])>1e-9||Math.abs(x.vC.ox-vw[2])>1e-9))log.push('the map moved');vk=k;vw=[x.vC.k,x.vC.x,x.vC.ox]}
 if(a){x.ta=0;const key=a.k+(a.id&&a.k==='q'?'.'+a.id:'');asks[key]=1;const good=how==='good';
  if(a.v!==undefined||a.k==='note'){G.act(g,'cn');continue}
  if(a.k==='order'){const L=a.L.filter(o=>!o.no);if(!L.length)return{err:'nothing to pick '+JSON.stringify(a.L)};const w=good?D.bp.S.filter(s=>s.c!==undefined)[x.O.length].c:pick(L).c;if(!L.some(o=>o.c===w))return{err:'order '+JSON.stringify(a.L)};G.act(g,'o.'+w)}
  else if(a.k==='leave'){Q.push({k:'leave',L:a.L});const w=good?a.L.slice().sort((p,q)=>p.bad-q.bad||p.end-p.t-(q.end-q.t))[0]:pick(a.L);G.act(g,'t.'+w.t)}
  else if(a.k==='stop'){let m=0,f=0;if(good){const B=D0.best(x).S[x.n];m=B.nt?660:B.brk||0;f=B.fuel}else{m=how==='none'?0:how==='all'?45:pick([0,0,15,30,45]);f=D.fuel<500&&!x.S.some(s=>s.fuel)&&R()<.5}if(f)G.act(g,'fu');G.act(g,'b.'+m)}
  else if(a.k==='arr'){if(a.O)G.act(g,'a.'+(good?a.O[0][0]:pick(a.O)[0]));else G.act(g,'un')}
  else{Q.push({k:a.id||'pre',q:a.q,O:a.O.map(o=>o.slice(0,3)),ok:a.ok,ok2:a.ok2,note:a.note,rig:D.rig,cap:D.cap,t0:x.t0});G.act(g,'a.'+(good?a.ok:pick(a.O)[0]))}
  continue}
 if(!x.ph){G.act(g,'go');continue}
 const T0=x.T;x.sp=2;G.drive(g,.1);if(x.T<T0-.001)return{err:'the clock went back'};if(x.at&&x.pa&&!x.ask&&Math.hypot(x.at[0]-x.pa[0],x.at[1]-x.pa[1])>9&&x.sg&&x.sg.ty==='drive')log.push(['jump',x.pa,x.at,x.T]);x.pa=x.at}
const z=x.z,B=x.bz.t1-D.bp.t0+x.t0+x.nj+x.dx+(x.dr||0);/* every stop has to be on the road he takes */const off=x.S.map((s,i)=>{if(!s.s)return 0;const p=T.rd.X(s.s).p,L=z.legs[i].L,P=L[L.length-1].P,q=P[P.length-1];return Math.hypot(p[0]-q[0],p[1]-q[1])}).filter(d=>d>.6);
return{o:o&&{n:o.n,w:o.w,wh:o.wh,rig:D.rig,cn:D.C[0].n},rig:D.rig,st:g.done,left:T.mp.S().of.length,mp:T.FD.n.mp,n,asks:Object.keys(asks),Q,log:log.slice(0,3),off,grown,stops:x.S.length,done:x.dn,t0:x.t0,t1:z.t1,G:z.G.map(s=>[s.ty,s.a,s.b,s.i]),I:z.I.map(q=>q.k),C:D.C,late:x.late,best:B,nt:D.nt,bad:x.bad,S:x.S.map(s=>[s.s||s.c,s.brk||0,s.fuel||0,s.nt||0,s.jm||0]),lb:Q.filter(q=>q.k==='leave').map(q=>q.L.map(o=>o.bad)),ex:x.ex,by:z.I.map(q=>[q.k,q.by])}}"""
import re
num=lambda t:[float(q.replace(',','')) for q in re.findall(r'\d[\d,]*(?:\.\d+)?',t)]
hm=lambda t:int(t[:2])*60+int(t[3:])
def du(t):
    m=re.search(r'(\d+) h(?: (\d\d))?',t)
    return int(m[1])*60+int(m[2] or 0) if m else int(re.search(r'(\d+) min',t)[1])
def works(q):
    """works a question out again from its own words"""
    k=q['k'];t=q['q'];O={o[0]:o for o in q['O']};ok_=q['ok']
    if k=='low':
        s=float(re.search(r'signed ([\d.]+) m',t)[1]);h=float(re.search(r'cab says ([\d.]+) m',t)[1]);ok('low bridge',(ok_=='u')==(s>h) and abs(s-h)>.04,t)
        for m,f,i in re.findall(r"([\d.]+) m, (\d+)'(\d+)",t):ok('feet',abs(float(m)-(int(f)*12+int(i))*.0254)<.0131,t)
    elif k=='xtra':
        N,W,X,P=num(t);sp=int((P-X)//W);w={'a':N,'n':0,'s':num(O['s'][1])[0]};best=max([v for v in w.values() if v<=sp]);ok('extra pallets',w[ok_]==best and (best==N or best==sp),(t,ok_,sp))
    elif k=='weigh':
        G,L=num(t);ok('weigh',(ok_=='off')==(G>L) and L==(26000 if q['rig'] else 44000),t)
    elif k=='speed':ok('speed',ok_==('50' if 'one lane' in t else '60'),t)
    elif k=='empt':
        n,c=num(t);ok('empties',str(int(c)) in O[ok_][1],(t,O))
    elif k=='road':
        C={}
        for a in('A','B'):
            x=O[a][2].replace('<u class="am">','').replace('</u>','');mi=num(x)[0];mins=du(x);d,w=[float(v) for v in re.findall(r'£(\d+)',x)];j=re.search(r'A (\d+)-minute',x);C[a]=d+w+(int(j[1]) if j else 0)/60*18.5;ok('diesel',abs(d-mi*(.455 if q['rig'] else .568)*1.22)<1.2,x);ok('wages',abs(w-mins/60*18.5)<.8,x)
        ok('cheaper road',ok_==min(C,key=C.get) and abs(C['A']-C['B'])>2.5,(C,ok_));ok('the other one',q['ok2'] in('','B' if ok_=='A' else 'A'))
        if 'C' in O and 'bridge' in O['C'][2]:s,h=[float(v) for v in re.findall(r'([\d.]+) m,',O['C'][2])];ok('back lanes',h>s,O['C'][2])
    elif k=='who':
        d=du(t[t.index('there'):]);n=0
        for o in q['O']:
            w=du(o[2]);f=hm(re.search(r'at (\d\d:\d\d)',o[2])[1]);rest=(q['t0']-f)%1440;fit=w+d<=3360 and rest>=540 and ('C+E' in o[2] or q['rig']);n+=fit;ok('who',fit==(o[0]==ok_),(t,o,ok_,rest))
            if o[0]==ok_:ok('11 hours for the right one',rest>=660,o)
        ok('one driver fits',n==1)
    elif k=='extra':
        rm=num(q['note'][0])[0];n=num(t)[0];sh=hm(re.search(r'shuts at (\d\d:\d\d)',t)[1]);du_=du(q['note'][2][q['note'][2].index('after'):]);ok('extra: room',n<=rm or ok_=='n',(t,q['note']))
        if ok_=='y':ok('extra: day',du_<=780 and n<=rm,(t,q['note']))
def rules(G):
    ds=0;h=0;w6=0;dd=0;wd=0;br=0;d0=G[0][1];out=set();p=None
    def day(t):
        if t-d0>780.01:out.add('day')
        if wd>360.01 and br<(45 if wd>540.01 else 30)-.01:out.add('wtb')
    for ty,a,b,i in G:
        m=b-a+1e-6
        if p is not None:ok('the day has a hole in it',abs(a-p)<.01,(a,p))
        p=b
        if ty=='night':day(a);ds=h=w6=dd=wd=br=0;d0=b;ok('night',m>=660);continue
        if ty=='brk':
            br+=m
            if m>=15:w6=0
            if m>=45 or h and m>=30:ds=0;h=0
            elif m>=15:h=1
            continue
        if ty=='wait':continue
        w6+=m;wd+=m
        if ty=='drive':
            ds+=m;dd+=m
            if ds>270.01:out.add('brk')
            if dd>540.01:out.add('nine')
        if w6>360.01:out.add('six')
    day(p);return out
FIT="()=>{const o=[],B=document.querySelectorAll('#tjhg .odp *,#tjhg footer *,#tjhg .hgsay,#tjhg .hgec *');for(const e of B){if(!e.getClientRects().length||e.closest('svg'))continue;const r=e.getBoundingClientRect();if((r.left<-1||r.right>innerWidth+1||r.bottom>innerHeight+1&&!e.closest('.hgec'))&&!e.closest('.odb'))o.push([e.className||e.tagName,e.textContent.slice(0,30),Math.round(r.left),Math.round(r.right),Math.round(r.bottom)]);if(e.childElementCount===0&&e.textContent.trim()&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline')o.push(['cut',e.textContent.slice(0,40)])}const p=document.querySelector('#tjhg .odp'),s=document.querySelector('#tjhg .hgsay');if(p&&s&&innerWidth<1000&&innerHeight>600&&p.getBoundingClientRect().top<s.getBoundingClientRect().bottom+60)o.push(['no map left',Math.round(p.getBoundingClientRect().top)]);return o.slice(0,5)}"
with sync_playwright() as p:
    b=p.chromium.launch();m=W<1000;c=b.new_context(viewport={'width':W,'height':H},has_touch=m,is_mobile=m,device_scale_factor=2 if SH else 1);g=c.new_page();g.on('pageerror',lambda e:ok('error',0,str(e)))
    g.add_init_script("if(!sessionStorage.z){sessionStorage.z=1;localStorage.tt_job_firm=%s;localStorage.tt_job_no3d='1';localStorage.tt_job_snd='0'}"%json.dumps(json.dumps(FD)))
    g.goto(f'http://localhost:{P}/index.html?nw#job');g.wait_for_timeout(900);J=g.evaluate;J("()=>{__tj.FD.opn={all:1}}")
    ALL=set();n3=nn=0
    if N:
      for lv in range(1,10):
        st={};seen=set()
        for how,n in(('good',N),('none',max(2,N//3)),('all',max(2,N//3)),('rand',N)):
            t=[0,0,0];S3=0
            for k in range(n):
                r=J(PLAY,[lv,how,k%3==2])
                if r.get('err'):ok(f'{lv} {how}',0,r['err']);continue
                ok(f'{lv} {how} finishes',r['done'],r['n']);ok(f'{lv} {how} log',not r['log'],r['log']);seen|=set(r['asks']);ok(f'{lv} stops on the road',not r['off'],r['off']);ok(f'{lv} the line stays the same',r['grown']<=('q.extra' in r['asks']),r['grown']);ok(f'{lv} 13 stops at most',r['stops']<=14,r['stops'])
                for q in r['Q']:
                    if q['k'] not in('leave','pre','port'):works(q)
                mine=rules(r['G']);his={q for q in r['I'] if q in('brk','six','nine','day','wtb')};ok(f'{lv} {how} rules',mine==his,(mine,his))
                law=not mine;t[0]+=law;t[1]+=not r['late'];t[2]+=r['t1']-r['best']<=(80 if r['nt'] else 65);S3+=r['st']==3
                if how=='good':
                    nn+=1;n3+=r['st']==3
                    if r['st']!=3:print('   not 3 stars',lv,r['st'],his,'late',r['late'],'bad',r['bad'],'over',round(r['t1']-r['best']),r['lb'],r['by'],r['ex'],r['S'])
            st[how]=[f'{q}/{n}' for q in t]+[f'3 stars {S3}']
        ALL|=seen;print('level',lv,'legal, on time, quick:',st,flush=True)
      print('  asked',sorted(ALL));print(f'  a good player gets 3 stars {n3} of {nn}');ok('fair',n3>=nn*.97,(n3,nn))
    if N:
        J("()=>{const F=__tj.FD;F.own=['03','02','04','07','05','12','09','08','11'];F.dr=['ron','shaz','imran','kyle','bev','dean','marek','gary','sol'];for(const k in __tj.kit.GBD)F.bd[k]=1;for(const t of __tj.mp.T)F.rt[t.k]=1;F.t2={};for(let i=1;i<12;i++)F.t2[i]=9;F.stg=6;F.hf=1;__tj.one.join&&__tj.one.join()}")
        TW=J("()=>__tj.mp.T.map(t=>t.k)");ONLY=(os.environ.get('TOWNS') or ','.join(TW)).split(',');tot=g3=gg=0;ask=set()
        for t in ONLY:
            for lv,how in ((1,'good'),(3,'good'),(6,'good'),(8,'good'),(5,'rand')):
                m0=J("()=>__tj.FD.n.mp||0");r=J(PLAY,[lv,how,0,t])
                if r.get('err'):ok(f'{t} {lv} {how}',0,r['err']);continue
                tot+=1;ask|=set(r['asks']);o=r['o'];mine=rules(r['G']);his={q for q in r['I'] if q in('brk','six','nine','day','wtb')};ok(f'{t} {lv} finishes',r['done'],r['n']);ok(f'{t} {lv} rules',mine==his,(mine,his));ok(f'{t} log',not r['log'],r['log']);ok(f'{t} stops on the road',not r['off'],r['off'])
                ok(f'{t} the load is done',r['left']==0 and r['mp']==m0+1,(r['left'],r['mp']));ok(f'{t} the lorry can take it',not(o.get('w') or 0)>9 or not o['rig'],o);ok(f'{t} room on it',o['cn']<=(14 if o['rig'] else 26),o)
                if how=='good':
                    gg+=1;g3+=r['st']==3
                    if r['st']!=3:print('   not 3 stars',t,lv,r['st'],his,'late',r['late'],'bad',r['bad'],'over',round(r['t1']-r['best']),r['I'],r['S'],flush=True)
        print('  loads off the map driven',tot,'3 stars',g3,'of',gg,'asked',sorted(ask));ok('fair towns',g3>=gg*.95,(g3,gg))
    J("()=>{if(__tj.hg.cur())__tj.hg.shut()}")
    # real taps
    def shot(n):
        if SH:g.wait_for_timeout(500);g.screenshot(path=f'/tmp/rv/road_{tag}_{n}.png')
    for lv in((1,4) if N else (1,3,4,6)):
        J("lv=>{__tj.hg.open('route',lv,{v:'04'})}",lv);g.wait_for_timeout(700);n=0;seen={};i=0
        while J("()=>__tj.hg.cur().done")is None and n<500:
            n+=1;k=J("()=>{const x=__tj.hg.cur().x,a=x.ask;return a?a.k+(a.k==='q'?'.'+a.id:'')+(a.v!==undefined?'!':''):x.busy?'busy':x.ph?'drive':'go'}")
            if k not in seen or n%40==0:
                g.wait_for_timeout(500);seen[k]=1;f=J(FIT);ok(f'{lv} {k} fit',not f,f);shot(f'{lv}_{i}');i+=1
            v=J("""()=>{const g=__tj.hg.cur(),x=g.x,a=x.ask;if(!a||a.v!==undefined||a.k==='note')return'';if(a.k==='order')return 'o.'+x.G.bp.S.filter(s=>s.c!==undefined)[x.O.length].c;if(a.k==='leave')return 't.'+a.L.slice().sort((p,q)=>p.bad-q.bad||p.end-p.t-(q.end-q.t))[0].t;if(a.k==='stop'){const B=__tj.rd.best(x).S[x.n];return (B.fuel&&!x.fu?'F':'')+'b.'+(B.nt?660:B.brk||0)}if(a.k==='arr')return a.O?'a.'+a.O[0][0]:'';return 'a.'+a.ok}""")
            if v.startswith('F'):g.locator('#tjhg .odfu').click();g.wait_for_timeout(150);v=v[1:]
            L=g.locator(f'#tjhg [data-tj="hga:{v}"]') if v else g.locator('#tjhg footer button:not([disabled])')
            try:
                if L.count():L.first.click(timeout=1200)
            except Exception as e:
                if 'Timeout' not in str(e):raise  # it had moved on by itself
            g.wait_for_timeout(460 if k.endswith('!') else 130)
        g.wait_for_timeout(900);f=J(FIT);ok(f'{lv} end fit',not f,f);shot(f'{lv}_end');d=J("()=>[__tj.hg.cur().done]");print('  played level',lv,'stars',d,'screens',len(seen),'taps',n);J("()=>__tj.hg.shut()");g.wait_for_timeout(300)
    b.close()
print('road',W,H,'FAILED '+str(len(bad)) if bad else 'ALL PASS')
