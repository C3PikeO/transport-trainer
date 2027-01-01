# The yard you lay out yourself (job_site.js): python3 tools/job/test/site.py W H tag [shots]   (server on 8811, or PORT; GL=1 for the 3D version)
# Its own copy of the five rules works thousands of layouts out again, proves every stage can be laid out right, then plays it with real taps and drags.
import sys,json,os,random
from playwright.sync_api import sync_playwright
W,H,T=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];SH='shots' in sys.argv;GL=os.environ.get('GL')=='1';PORT=os.environ.get('PORT','8811');os.makedirs('/tmp/rv/site',exist_ok=True)
bad=[];errs=[]
def ok(t,c,x=''):
    if not c and len(bad)<60:bad.append((t,str(x)[:400]))
ROOM='tac route safe week price inv wall'.split();LOUD='ws load back lot couple lift brake'.split();REV='load back lift couple lot'.split();DG='sign mix tank'.split()
NEW={1:['ws','load','route'],2:['tac','safe'],3:['back','couple','week'],4:['lot','lift','inv'],5:['brake','price'],6:['sign','wall'],7:['spill'],8:['mix'],9:['border'],10:['drum'],12:['tank']}
def have(n):return [k for i in range(1,n+1) for k in NEW.get(i,[])]
def chk(p,x,R):
    at={k:(s%4,s//4) for k,s in p.items()};lap=lambda k:R-1-at[k][1] if at[k][0]<2 else R+at[k][1];out={}
    near=lambda a,b:max(abs(a[0]-b[0]),abs(a[1]-b[1]));home=[(0,0),(1,0),(0,1)]
    r=[k for k in ROOM if k in p];out['walk']=None if not r else all(at[k][0]==0 or at[k]==(1,x) for k in r)
    out['flow']=None if not('ws' in p and 'load' in p) else all(lap('ws')<lap(k) for k in('load','lift') if k in p) and ('brake' not in p or lap('brake')>lap('load'))
    v=[k for k in REV if k in p];touch=lambda a,b:(a[0]==b[0] and abs(a[1]-b[1])==1) or (a[1]==b[1] and {a[0],b[0]}=={1,2})
    out['rev']=None if not v else not any(touch(at[k],at[q]) for k in v for q in r) and not any(at[k][0]<2 and at[k][1]==x for k in v)
    out['near']=not any(at[k] in home for k in LOUD if k in p)
    d=[k for k in DG if k in p];out['dg']=None if not d else not any(at[k] in home for k in d) and all(near(at[k],at[q])>1 for k in d for q in r+(['ws'] if 'ws' in p else [])) and ('spill' not in p or any(near(at[k],at['spill'])==1 for k in d))
    return out
def solve(O,R):
    while 1:
        s=random.sample(range(R*4),len(O));p=dict(zip(O,s));x=random.randrange(R);c=5
        for i in range(9000):
            q=dict(p);k=random.choice(O);to=random.randrange(R*4);w=next((z for z in O if q[z]==to),None)
            if w:q[w]=q[k]
            q[k]=to;nx=random.randrange(R) if random.random()<.1 else x;d=sum(v is False for v in chk(q,nx,R).values())
            if d<=c or random.random()<.03:p,x,c=q,nx,d
            if c==0:return p,x
def save(n):
    stg=(n+1)//2;A=["03","09","02","04","07","05","12","08","11"];own=A[:min(9,1+n)]
    return dict(v=2,b=9000*10**stg,tot=9e5,stg=stg,hf=0 if n%2 else 1,own=own,dr=['ron','imran','kyle','shaz','bev','dean','gary','marek','ron'][:len(own)],l={v:4 for v in own},tier=min(2,stg-1),qn=22,ng=12,nm='Hussey Haulage',co=0,g=1,gv=5,oc=8,n=dict(sh=22),t2={str(i):8 for i in range(1,n)},ts={str(i):8 for i in range(1,stg)},jq=22,vq=22,bd={k:1 for k in have(n)},ct=dict(w=1,s0=22,c={},of=[],id=1,lt={},h=[],lw=None,pd=1))
with sync_playwright() as p:
    b=p.chromium.launch(args='--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist'.split() if GL else [])
    def page(sv):
        pg=b.new_context(viewport={'width':W,'height':H},has_touch=W<900).new_page();pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' and 'ERR_' not in m.text else None)
        pg.add_init_script("localStorage.setItem('tt_job_snd','0');%sif(!localStorage.tt_job_firm)localStorage.setItem('tt_job_firm',JSON.stringify(Object.assign(%s,{t:Date.now()})))"%('' if GL else "localStorage.setItem('tt_job_no3d','1');",json.dumps(sv)))
        pg.goto(f'http://localhost:{PORT}/index.html?nw#job');pg.wait_for_function("window.__tj&&__tj.si");pg.wait_for_timeout(5500 if GL else 800);return pg
    S="__tj.si"
    FIT="""()=>{const P=document.querySelector('#tjhg .sip'),L=[];const r=P.getBoundingClientRect(),f=document.querySelector('#tjhg .sifo').getBoundingClientRect(),h=document.querySelector('#tjhg .hgsay').getBoundingClientRect();if(r.left<-1||r.right>innerWidth+1||r.bottom>innerHeight+1||f.bottom>innerHeight+1)L.push('off screen');if(r.top<h.bottom-1&&r.left<h.right&&r.right>h.left)L.push('panel over the top line');for(const e of P.querySelectorAll('*'))if(e.scrollWidth>e.clientWidth+2&&e.clientWidth&&getComputedStyle(e).display!=='inline')L.push('cut '+e.textContent.slice(0,30));const t=document.querySelector('#tjhg').innerText;if(/undefined|NaN|null|\\[object/.test(t))L.push('words '+t.slice(0,200));return L}"""
    k=[0]
    def look(pg,t):
        pg.wait_for_timeout(900 if GL else 120);f=pg.evaluate(FIT);ok('fits '+t,not f,f)
        if SH:pg.screenshot(path=f'/tmp/rv/site/{T}_{k[0]:02d}_{t}.png');k[0]+=1
    for n in([2,4,7,12] if GL else range(1,13)):
        sv=save(n);pg=page(sv);before=pg.evaluate("__tj.fmRate()");R=pg.evaluate(S+".siR()");O=have(n);ok('every building has a game and a place',set(pg.evaluate(S+".siOwn()"))==set(O),(n,O))
        # the rules, worked out twice
        for lay in pg.evaluate("""([O,R,N])=>{const o=[];for(let i=0;i<N;i++){const s=[...Array(R*4).keys()].sort(()=>Math.random()-.5),p={};O.forEach((k,j)=>p[k]=s[j]);const x=Math.floor(Math.random()*R);o.push([p,x,__tj.si.siChk(p,x,R)])}return o}""",[O,R,60 if GL else 900]):
            w=chk(lay[0],lay[1],R);g={q:None if v is None else not v for q,v in lay[2].items()};ok('same answer',w==g,(n,lay,w))
            for q,v in lay[2].items():
                if v:
                    t=pg.evaluate("([q,v,p,x])=>__tj.si.SIW[q].no(v,p,x)",[q,v,lay[0],lay[1]]);ok('words',t and 'undefined' not in t and len(t)<270 and 'null' not in t,t)
        ok('nothing changes until he opens it',before==pg.evaluate("__tj.fmRate()") and not pg.evaluate("!!__tj.FD.site"))
        # the way in, from Upgrade
        pg.evaluate("TJ=0,__tj.fmClick('fsheet','yard')" if 0 else "__tj.fmClick('fsheet','yard')");pg.wait_for_timeout(200);e=pg.query_selector('[data-tj="fsite"]')
        if n==1 and not e:ok('card',0,n)
        if not e:pg.close();continue
        e.scroll_into_view_if_needed();e.click();pg.wait_for_timeout(2200 if GL else 200);look(pg,f's{n}_open')
        p2,x2=solve(O,R)
        def at():return pg.evaluate("JSON.parse(JSON.stringify(__tj.FD.site))")
        def tap(s):
            if GL:
                q=pg.evaluate("s=>{const h=__tj.hg.cur().s,[x,z]=typeof s==='string'?[-9.7,h.zOf(+s)]:h.at(s);return h.S.scr(x,.4,z)}",s);M=pg.evaluate("()=>{const r=document.querySelector('#tjhg .siw').getBoundingClientRect();return[r.left,r.top]}");pg.mouse.click(q[0],q[1])
            else:pg.click(f'[data-tj="hga:x.{s}"]' if isinstance(s,str) else f'[data-tj="hga:s.{s}"]')
            pg.wait_for_timeout(140)
        q=at();ok('everything placed once',len(set(q['p'].values()))==len(O) and all(0<=v<R*4 for v in q['p'].values()),q)
        if q['x']!=x2:tap(str(q['x']));tap(str(x2));ok('crossing moved',at()['x']==x2,(at()['x'],x2))
        for key in O:
            q=at()
            if q['p'][key]==p2[key]:continue
            if GL and random.random()<.5:
                f=lambda s:pg.evaluate("s=>{const h=__tj.hg.cur().s,[x,z]=h.at(s);return h.S.scr(x,.4,z)}",s)
                a,c=f(q['p'][key]),f(p2[key]);pg.mouse.move(*a);pg.mouse.down();pg.mouse.move((a[0]+c[0])/2,(a[1]+c[1])/2,steps=4);pg.mouse.move(*c,steps=4);pg.mouse.up();pg.wait_for_timeout(400)
            else:tap(q['p'][key]);tap(p2[key])
            ok('moved',at()['p'][key]==p2[key],(key,q['p'],at()['p'],p2))
        c=chk(at()['p'],at()['x'],R);ok('all right',all(v is not False for v in c.values()),c);tx=pg.inner_text('#tjhg .sifo');m=sum(v is not None for v in c.values());ok('says so',f'{m} of {m} right' in tx and f'{m*3}%' in tx,tx);look(pg,f's{n}_right')
        for q in range(5):pg.query_selector_all('#tjhg .sick button')[q].click();pg.wait_for_timeout(60);ok('each check says something',len(pg.inner_text('#tjhg .sip p'))>12)
        look(pg,f's{n}_check');pg.click('#tjhg .sifo [data-tj="hgx"]');pg.wait_for_timeout(600);r=pg.evaluate("__tj.fmRate()");ok('earns more',abs(r/before-(1+.03*m))<1e-6,(r/before,m))
        pg.reload();pg.wait_for_function("window.__tj&&__tj.si");pg.wait_for_timeout(600);ok('kept',pg.evaluate("__tj.FD.site.p")==p2)
        pg.close()
    # doing only what the top line says gets everything right, at every stage, and after that there's a button for it
    for n in([2,12] if GL else range(1,13)):
        pg=page(save(n));R=pg.evaluate(S+".siR()");pg.evaluate("__tj.fmClick('fsite','')");pg.wait_for_timeout(2200 if GL else 250);c=0
        def tp(s):
            if GL:q=pg.evaluate("s=>{const h=__tj.hg.cur().s,[x,z]=typeof s==='string'?[-9.7,h.zOf(+s)]:h.at(s);return h.S.scr(x,.4,z)}",s);pg.mouse.click(q[0],q[1])
            else:pg.click(f'[data-tj="hga:x.{s}"]' if isinstance(s,str) else f'[data-tj="hga:s.{s}"]')
            pg.wait_for_timeout(500 if GL else 60)
        names=pg.evaluate("Object.fromEntries(Object.entries(__tj.hg.gbd||{}).map(([k,v])=>[k,v.n.toLowerCase()]))")
        while c<40:
            q=pg.evaluate("JSON.parse(JSON.stringify(__tj.FD.site))")
            if all(v is not False for v in chk(q['p'],q['x'],R).values()):break
            m=pg.evaluate("__tj.hg.cur().x.mv");t=pg.inner_text('#tjhg .hgsay').lower();ok('there is a next move',m,(n,q))
            if not m:break
            ok('line says it',('tap the crossing' in t) if 'r' in m else names.get(m['k'],'?') in t,(m,t))
            if GL:ok('name is readable',pg.evaluate("[...document.querySelectorAll('#tjhg .silb span.on')].some(e=>e.style.opacity==='1')") or 'r' in m,m)
            if 'r' in m:tp(str(q['x']));tp(str(m['r']))
            else:
                tp(q['p'][m['k']]);t=pg.inner_text('#tjhg .hgsay').lower();ok('then says where',(names[m['w']] in t and 'swap' in t) if m.get('w') else 'green plot' in t,(m,t));tp(m['s'])
            c+=1
        ok('gets there',c<=len(have(n))+2,(n,c));q=pg.evaluate("JSON.parse(JSON.stringify(__tj.FD.site))");ok('all right by following it',all(v is not False for v in chk(q['p'],q['x'],R).values()),q)
        k0,k1=list(q['p'])[:2];tp(q['p']['ws']);tp(next(s for s in range(R*4) if s%4==0));pg.wait_for_timeout(100)
        if not all(v is not False for v in chk(pg.evaluate("__tj.FD.site.p"),q['x'],R).values()):
            ok('no more prompting',not pg.evaluate("__tj.hg.cur().x.gd"));e=pg.query_selector('[data-tj="hga:g"]');ok('show me a move',e)
            if e:e.click();pg.wait_for_timeout(200);ok('shows one','tap' in pg.inner_text('#tjhg .hgsay').lower());look(pg,f's{n}_show')
        pg.close()
    # building something, then choosing where it goes; and moving up gives more land
    sv=save(3);del sv['bd']['couple'];sv['b']=1e9;pg=page(sv);pg.evaluate("__tj.fmClick('fsheet','yard')");pg.wait_for_timeout(200);e=pg.query_selector('[data-tj="kxbd:couple"]');e.scroll_into_view_if_needed();e.click();pg.wait_for_timeout(500);e=pg.query_selector('[data-tj="fsite:couple"]');ok('choose where it goes',e)
    if e:e.click();pg.wait_for_timeout(2200 if GL else 300);ok('it is picked up',"trailer park" in pg.inner_text('#tjhg .hgsay'),pg.inner_text('#tjhg .hgsay'));look(pg,'new');pg.click('#tjhg [data-tj="hgl"]');pg.wait_for_timeout(300);ok('lesson','A yard that works' in pg.inner_text('#tj'));pg.keyboard.press('Escape');pg.wait_for_timeout(200)
    pg.close()
    b.close()
print('PROBLEMS' if bad or errs else 'ALL PASS',T,W,H);[print(' ',x) for x in bad+errs[:8]]
