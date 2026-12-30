# Plan the run. python3 tools/job/test/route.py W H tag [N] [shots]. PORT=8811
# 1. N deals a level: the day the game says can be done is worked out again here, from the minutes alone, by a second set of rules. Then N spoilt plans, where both must agree on what's wrong.
# 2. Every question on the road: the marked answer is worked out again from the figures in the words. 3. Real taps: plan, send, answer, stars, leaving half way
import sys,json,os,re,random,time
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];N=int(sys.argv[4]) if len(sys.argv)>4 else 12;SH=len(sys.argv)>5;U=f"http://localhost:{os.environ.get('PORT','8811')}/index.html?nw#job";bad=[]
def ok(t,c,x=''):
    if not c:bad.append((t,str(x)[:300]));print('FAIL',t,str(x)[:300])
FD=dict(gv=3,bd=dict(ws=1,load=1,tac=1,back=1,lot=1,sign=1,safe=1,route=1),v=2,b=52000,tot=90000,stg=3,own=['04','03','09','02'],dr=['shaz','ron','imran','kyle'],l={'03':6},tier=2,qn=12,ng=9,nm='Test Haulage',co=1)
def rules(G,C,S,cap,fuel):
    """the rules again, from the list of minutes only"""
    R=set();since=0;half=0;drv=0;wk=0;brk=0;run=0;start=G[0]['a'];seen=set();load=sum(c['n'] for c in C if c['k']=='d');f=fuel;t=G[0]['a']
    def close(end):
        if end-start>780:R.add('day')
        if (wk>540 and brk<45) or (wk>360 and brk<30):R.add('wtb')
    # breaks that run on from one another aren't joined up: each one stands on its own
    for s in G:
        assert abs(s['a']-t)<1e-6,'gap';t=s['b'];m=round(s['b']-s['a'],6);k=s['ty']
        if k=='drive':
            since+=m;drv+=m;wk+=m;run+=m;f-=s['mi']
            if since>270+1e-6:R.add('brk')
            if drv>540+1e-6:R.add('nine')
            if f<0:R.add('dry')
        elif k in('chk','fuel','unl','ld','wk'):
            wk+=m;run+=m
            if k=='fuel':f=max(f,60)+0 if False else s['f1']
        elif k=='brk':
            brk+=m
            if m>=15:run=0
            if m>=45 or (half and m>=30):since=0;half=0
            elif m>=15:half=1
        elif k=='night':
            close(s['a']);since=drv=wk=brk=run=half=0;start=s['b']
        if run>360+1e-6:R.add('six')
        if s.get('c') is not None:
            c=C[s['c']]
            if c['k']=='x2' and c['pr'] not in seen:R.add('pair')
            load+=c['n'] if c['k'] in('c','x1') else -c['n']
            if load>cap:R.add('full')
            seen.add(s['c'])
    close(G[-1]['b'])
    if len(seen)<len(C):R.add('left')
    return R
JS='''([lv,sp,rig])=>{const R=__tj.hg.rt,g=R.gen(lv,rig);if(!g)return null;let pl=JSON.parse(JSON.stringify(g.bp));for(let n=0;n<sp;n++){const r=Math.random(),S=pl.S,i=Math.floor(Math.random()*S.length);if(r<.25&&S.length>1)S.splice(i,1);else if(r<.5){const x=S.splice(i,1)[0];S.splice(Math.floor(Math.random()*(S.length+1)),0,x)}else if(r<.7){const s=S.find(s=>s.s);if(s)s.brk=[0,15,30,45][Math.floor(Math.random()*4)]}else if(r<.85){const s=S.find(s=>s.s);if(s)s.fuel=s.fuel?0:1}else pl.t0+=[-60,-30,30,60,120][Math.floor(Math.random()*5)]}
if(!pl.S.length)return null;const z=R.sim(g,pl),ids=['yard',...pl.S.map(s=>s.s||g.C[s.c].at),'yard'];let f=g.fuel;const G=z.G.map(s=>{const o={a:s.a,b:s.b,ty:s.ty,c:s.c};if(s.ty==='drive'){o.mi=s.p.mi;f-=s.p.mi}if(s.ty==='fuel'){let r=0;for(let j=s.i+1;j<ids.length-0;j++)if(ids[j+1])r+=R.leg(ids[j],ids[j+1]).mi;f=Math.max(f+60,r+60);o.f1=f}return o});return{C:g.C,S:pl.S,G,I:z.I.map(q=>q.k),A:pl.S.map((s,i)=>z.A[i]),cap:g.cap,fuel:g.fuel,best:g.best,cost:z.cost,cnt:g.cnt,leg:z.legs.map(l=>[l.mi,l.min])}}'''
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':W,'height':H},has_touch=W<800);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.add_init_script("if(!localStorage.tt_job_firm){localStorage.setItem('tt_job_firm',%s);localStorage.setItem('tt_job_no3d','1');localStorage.setItem('tt_job_snd','0')}"%json.dumps(json.dumps(FD)))
    g.goto(U);g.wait_for_timeout(900);J=g.evaluate;pic=lambda n:SH and g.screenshot(path=f'/tmp/rv/s/ro_{tag}_{n}.png')
    # ---------- 1. the sums
    for lv in range(1,14):
        for i in range(N):
            for rig in (0,1):
                d=J(JS,[lv,0,rig]);ok(f'level {lv} deals',d,rig)
                if not d:continue
                r=rules(d['G'],d['C'],d['S'],d['cap'],d['fuel']);ok(f'level {lv} best plan is legal',not r and not d['I'],(r,d['I'],d['S']));ok('best cost',abs(d['cost']-d['best'])<1,(d['cost'],d['best']))
                for j,s in enumerate(d['S']):
                    if 'c' in s:ok('in its slot',d['A'][j]<=d['C'][s['c']]['z'] and d['C'][s['c']]['z']-d['C'][s['c']]['o'] in(75,90,120,150),s)
                ok('one yard, pallets fit',sum(c['n'] for c in d['C'] if c['k']=='d')<=d['cap'])
                e=J(JS,[lv,1+i%3,rig])
                if e:
                    r=rules(e['G'],e['C'],e['S'],e['cap'],e['fuel']);late=any('c' in s and e['A'][j]>e['C'][s['c']]['z']+1e-6 for j,s in enumerate(e['S']));r|={'late'} if late else set();ok('agree on what is wrong',r==set(e['I']),(r,set(e['I']),e['S'],e['fuel']))
    # ---------- 2. what happens on the way
    mins=lambda t:sum(int(a)*k for a,k in re.findall(r'(\d+) (h|min)',t.replace('min','min')) for k in [60 if k=='h' else 1]) if t else 0
    def du(t):
        m=re.fullmatch(r'(?:(\d+) h)? ?(?:(\d+)(?: min)?)?',t.strip());return int(m[1] or 0)*60+int(m[2] or 0)
    cnt={}
    for lv in (3,4,5,7,8,6,9,10):
        for i in range(N*2):
            E=J('''([lv,rig])=>{const R=__tj.hg.rt,G=R.gen(lv,rig),o=[];if(!G)return o;for(const k in R.Q){const x={G,pl:JSON.parse(JSON.stringify(G.bp)),z:R.sim(G,G.bp),T:G.bp.t0,ex:{}},e=R.Q[k]({x,lv});if(!e)continue;const O=e.O.slice(),same=JSON.stringify(x.pl)===JSON.stringify(G.bp);e.fx(e.ok);const z=R.sim(x.G,x.pl,x.ex);o.push({same,k,q:e.q,O,ok:e.ok,w:e.w,t:e.t,t0:G.bp.t0,t1:z.t1,I:z.I.map(q=>q.k),rs:G.C.some(c=>c.rs)})}return o}''',[lv,i%2])
            for e in E:
                k,q=e['k'],e['q'];cnt[k,e['ok']]=cnt.get((k,e['ok']),0)+1;ok(k+' right answer keeps the day legal',not e['I'],e);ok(k+' leaves the plan alone',e['same']);ok(k+' in the day',e['t0']<e['t']<e['t1'],e);ok(k+' answer offered once',[o[0] for o in e['O']].count(e['ok'])==1 and len({o[1] for o in e['O']})==len(e['O']),e)
                D=r'(\d+ h \d+|\d+ h|\d+ min)'
                if k=='jam':
                    a=re.search(D+r' since the last break.*?there\'s '+D,q);v='go' if du(a[1])+du(a[2])<=270 else 'st';ok('jam',v==e['ok'],e)
                if k=='low':
                    s,h=[float(x) for x in re.findall(r'(\d\.\d+) m',q)];ok('low',('u' if s>h else 'r')==e['ok'] and abs(s-h)>.04,e)
                if k=='wt7':ok('wt7',('in' if "customer's on is signed" in q else 'r')==e['ok'],e)
                if k=='wait':ok('wait',{'brk':'nobody needs','wait':'stay by the lorry','wk':'sort the pallets'}[e['ok']] in q,e)
                if k=='extra':
                    a=[du(x) for x in re.search(r"comes to "+D+r".*?break is "+D+r".*?day is "+D,q).groups()];w=[n for n,f in(('nine',a[0]>540),('brk',a[1]>270),('day',a[2]>780)) if f];ok('extra',(e['ok']=='yes' and not w) or e['ok'] in w,(a,w,e));ok('extra one reason',all(o[0] not in w or o[0]==e['ok'] for o in e['O']),e)
    print('questions',cnt)
    # ---------- 3. played with real taps
    def tap(l,t=120):
        l=g.locator(l) if isinstance(l,str) else l;b=l.first.bounding_box();x,y=b['x']+b['width']/2,b['y']+b['height']/2;(g.touchscreen.tap if W<800 else g.mouse.click)(x,y);g.wait_for_timeout(t)
    X=lambda e:J("()=>{const g=__tj.hg.cur(),x=g&&g.x;return "+e+"}")
    def fits(n):
        o=J('''()=>{const o=[],V=innerWidth,H=innerHeight;document.querySelectorAll('.hg-route .rtp *,.hg-route header *,.hg-route footer *,.hg-route .hgsay p,.hgend *').forEach(e=>{if(e.closest('.rtl')&&!e.matches('.rtl')||e.closest('svg'))return;const r=e.getBoundingClientRect();if(!r.width||getComputedStyle(e).visibility==='hidden')return;if(r.left<-1||r.right>V+1||r.bottom>H+1&&!e.closest('.hgend'))o.push('off '+e.className+' '+(e.textContent||'').slice(0,30));if(e.scrollWidth>e.clientWidth+2&&!e.matches('.rtl')&&e.clientWidth&&!e.closest('.hgst')&&getComputedStyle(e).display!=='inline')o.push('spill '+e.className+' '+(e.textContent||'').slice(0,40))});const p=document.querySelector('.hg-route .rtp'),s=document.querySelector('.hg-route .hgsay p');if(p&&s&&s.textContent&&s.offsetParent){const a=p.getBoundingClientRect(),b=s.getBoundingClientRect();if(b.bottom>a.top&&a.right>b.left&&b.right>a.left)o.push('panel over the message')}return o.slice(0,6)}''');ok('fits '+n,not o,o)
    for lv in ((1,2,3,5,6,8,9) if N>3 else (3,)):
        J("lv=>{const s=__tj.FD.hd=__tj.FD.hd||{};s.route={lv,s:{},n:0,d:''};delete __tj.FD.rpd;__tj.fmClick('hgo','route')}",lv);g.wait_for_timeout(500);fits(f'{lv} start');pic(f'{lv}a')
        B=json.loads(X('JSON.stringify(x.G.bp)'));C=json.loads(X('JSON.stringify(x.G.C)'))
        for s in B['S']:
            if 'c' in s:
                q=g.locator(f'.rpn[data-tj="hga:p.{s["c"]}"] i');top=J("e=>{const r=document.querySelector(e).getBoundingClientRect(),t=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return !!t&&!!t.closest(e.replace(' i',''))}",f'.rpn[data-tj="hga:p.{s["c"]}"] i')
                if lv<6:ok(f'{lv} pin can be tapped',top,s)
                n=X('x.pl.S.length')
                if top:tap(q)
                if X('x.pl.S.length')==n:J("c=>__tj.fmClick('hga','p.'+c)",s['c']);g.wait_for_timeout(80)
        ok(f'{lv} all on',[s.get('c') for s in json.loads(X('JSON.stringify(x.pl.S)'))]==[s['c'] for s in B['S'] if 'c' in s],X('JSON.stringify(x.pl.S)'));g.wait_for_timeout(350);fits(f'{lv} all on');pic(f'{lv}b')
        if X('x.z.I.length'):
            tap('.hg-route footer .tjb',250);ok(f'{lv} says what is wrong',X('x.ph')==0 and g.locator('.hgsay.no').count()==1);fits(f'{lv} wrong');pic(f'{lv}c')
        # leave half way: the plan is still there
        S0=X('JSON.stringify(x.pl)');tap('[data-tj="hgx"]',250);g.reload();g.wait_for_timeout(900);J("()=>__tj.fmClick('hgo','route')");g.wait_for_timeout(500);ok(f'{lv} plan kept',X('JSON.stringify(x.pl)')==S0,X('JSON.stringify(x.pl)'))
        # stops: on the map where they can be reached, then set by hand
        J("()=>{const x=__tj.hg.cur().x;x.er=''}")
        for i,s in enumerate(B['S']):
            if 's' not in s:continue
            sel=f'.rpn[data-tj="hga:q.{s["s"]}"] i';hit=J("e=>{const n=document.querySelector(e);if(!n||n.closest('.rpn').style.visibility==='hidden')return 0;const r=n.getBoundingClientRect(),t=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return t&&t.closest('.rpn')===n.closest('.rpn')?1:0}",sel)
            if hit:tap(sel)
            else:J("c=>__tj.fmClick('hga','q.'+c)",s['s'])
            g.wait_for_timeout(120);ok(f'{lv} stop is in',X(f"x.pl.S.some(s=>s.s==='{s['s']}')"),s);fits(f'{lv} stop');pic(f'{lv}d')
            tap(f'.rta .tjseg [data-tj="hga:b.{-1 if s.get("nt") else s.get("brk",0)}"]')
            if bool(X('x.pl.S[x.sel].fuel'))!=bool(s.get('fuel')):tap('.rta [data-tj="hga:f"]')
            for _ in range(8):
                j=[q.get('s') for q in json.loads(X('JSON.stringify(x.pl.S)'))].index(s['s'])
                want=i-sum(1 for q in B['S'][:i] if 's' in q and not X(f"x.pl.S.some(s=>s.s==='{q['s']}')"))
                if j==want:break
                J(f"()=>{{const x=__tj.hg.cur().x;x.sel={j};__tj.fmClick('hga','m.{1 if want>j else -1}')}}")
        for _ in range(40):
            d=X('x.pl.t0')-B['t0']
            if not d:break
            if X('x.sel')>=0:J("()=>{const x=__tj.hg.cur().x;__tj.fmClick('hga','s.'+x.sel)}");g.wait_for_timeout(60)
            tap(f'.rts [data-tj="hga:t.{-15 if d>0 else 15}"]',50)
        ok(f'{lv} same plan',X('x.z.I.length')==0 and abs(X('x.z.cost')-X('x.G.best'))<1,X('JSON.stringify([x.pl,x.z.I])'));g.wait_for_timeout(200);fits(f'{lv} ready');pic(f'{lv}e')
        J("()=>{__tj.hg.cur().slip=0}");tap('.hg-route footer .tjb',300);ok(f'{lv} off it goes',X('x.ph')==1);g.wait_for_timeout(900);fits(f'{lv} drive');pic(f'{lv}f');tap('.hg-route footer .tjb');wr=lv==8;t=time.time();nq=0
        while time.time()-t<70 and X('g.done')is None:
            if X('!!x.ev&&x.ev.v===undefined'):
                fits(f'{lv} question');pic(f'{lv}g{nq}');k=X('x.ev.ok');k=[o for o in X('x.ev.O.map(o=>o[0])') if (o==k)!=wr][0];tap(f'.rto [data-tj="hga:o.{k}"]',450);fits(f'{lv} answer');pic(f'{lv}h{nq}');nq+=1;tap('.hg-route footer .tjb',200);ok('carries on',not X('x.ev'))
            g.wait_for_timeout(150)
        ok(f'{lv} gets home',X('g.done'),X('[x.T,x.z.t1]'));ok(f'{lv} stars',X('g.done')==(3 if not(wr and nq) else X('g.done')) and not(wr and nq and X('g.done')==3),(X('g.done'),nq));g.wait_for_timeout(500);fits(f'{lv} end');pic(f'{lv}i');print('level',lv,'stars',X('g.done'),'questions',nq);tap('.hg-route [data-tj="hgx"]',200);ok('shut',J("!__tj.hg.cur()"))
    print('BAD',len(bad),'ERR',er[:4]);b.close()
