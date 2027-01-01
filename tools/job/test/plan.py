# Plan the run (src/job_hplan.js): python3 tools/job/test/plan.py W H tag [N] [shots]. Needs http.server on 8811 (or PORT).
# 1 deals N days at every level and a load to every town on the firm's map, and works them all out again minute by minute with its own copy of the rules: same arrival times, same verdict, a legal way exists, the marked best is the best, no break is never enough
# 2 every town and cup on the screen, big enough to tap, and nothing on top of anything  3 plays it with real taps, well (3 stars) and badly (stops, says why, can be put right)
import sys,os,random,itertools
from playwright.sync_api import sync_playwright
W,H,TAG=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];N=int(sys.argv[4]) if len(sys.argv)>4 else 20;SH=len(sys.argv)>5;bad=[];U=f"http://localhost:{os.environ.get('PORT','8811')}/index.html?nw#job"
def ok(c,n,x=''):
    if not c:bad.append(f'{n} {x}'[:300])
def sim(G,S):
    """minute by minute. S = [('c',i) | ('b',id,min)]. returns arrivals, first problem or None, finish"""
    t=G['t0'];dr=0;wk=15;dd=0;part=False;at='yard';A=[];I=[];pos=0
    def go(m):
        nonlocal t,dr,wk,dd
        for _ in range(m):
            if dd>=540:I.append(('nine',t))
            elif dr>=270:I.append(('brk',t))
            elif wk>=360:I.append(('six',t))
            t+=1;dr+=1;wk+=1;dd+=1
    left=[s for s in S if s[0]=='c'];k=0
    for s in S:
        rest=left[k:];to=G['C'][rest[0][1]]['at'] if rest else 'yard'
        if s[0]=='b':
            q=[c for c in G['K'][at+'>'+to] if c['id']==s[1]][0];go(q['t']-pos);pos=q['t'];A.append(t);t+=s[2]
            if s[2]>=45 or (part and s[2]>=30):dr=0;part=False
            elif s[2]>=15:part=True
            wk=0
        else:
            go(G['M'][at+'>'+to]-pos);pos=0;at=to;A.append(t);k+=1
            if t>G['C'][s[1]]['by']+.01:I.append(('late',t))
            t+=30
            if not(G['end'] and k==len(left)):
                for m in range(30):
                    wk+=1
                if wk>360:I.append(('six',t))
    if not G['end']:go(G['M'][at+'>yard']-pos)
    I.sort(key=lambda e:e[1]);return A,(I[0][0] if I else None),t
def room(G,O):
    b=sum(c['n'] for c in G['C'] if c['k']=='d')
    for i in O:
        c=G['C'][i]
        if c['k']=='c':
            b+=c['n']
            if b>G['cap']:return False
        else:b-=c['n']
    return True
def plans(G,split):
    n=len(G['C'])
    for O in itertools.permutations(range(n)):
        if G['end'] and O[-1]!=G['end']-1 or not room(G,O):continue
        sl=[];at='yard';seen=set()
        for j,to in enumerate([G['C'][c]['at'] for c in O]+([] if G['end'] else ['yard'])):
            for q in G['K'][at+'>'+to]:
                if q['id'] not in seen:seen.add(q['id']);sl.append((j,q['id']))
            at=to
        B=[[]]+[[(a,45)] for a in sl]+[[(a,45),(b,45)] for a,b in itertools.combinations(sl,2)]+([[(a,15),(b,30)] for a,b in itertools.combinations(sl,2)] if split else [])
        for bs in B:
            S=[]
            for j in range(n+1):
                S+=[('b',a[1],m) for a,m in bs if a[0]==j]
                if j<n:S.append(('c',O[j]))
            yield S,len(bs)
SIM="(a)=>{const[G,L]=a;return L.map(S=>{const z=__tj.hg.rt.sim(G,S.map(s=>s[0]==='c'?{c:s[1]}:{s:s[1],b:s[2]}));return[z.A,z.I.length?z.I[0].k:null,z.t1]})}"
def check(G,J,what,split):
    P=list(plans(G,split));R=[sim(G,S) for S,_ in P];good=[(r[2],i) for i,r in enumerate(R) if r[1] is None];ok(good,what,'no legal way');
    if not good:return
    ok(abs(min(good)[0]-G['best'])<.01,what,f"best {G['best']} mine {min(good)[0]}");ok(all(P[i][1]>0 for _,i in good),what,'can be done without a break')
    pick=random.sample(range(len(P)),min(40,len(P)));X=J(SIM,[G['raw'],[P[i][0] for i in pick]])
    for i,x in zip(pick,X):
        a=R[i];ok(all(abs(u-v)<.6 for u,v in zip(a[0],x[0])) and abs(a[2]-x[2])<.6,what,f'times {a[0]} {x[0]}');ok((a[1] is None)==(x[1] is None),what,f'verdict {a[1]} {x[1]} {P[i][0]}')
GET="G=>({raw:{t0:G.t0,C:G.C,M:G.M,K:G.K,cap:G.cap,end:G.end,lv:G.lv,sp:G.sp},t0:G.t0,C:G.C,M:G.M,K:G.K,cap:G.cap,end:G.end,sp:G.sp,lv:G.lv,hp:G.hp,best:G.best.z.t1,tr:G.tr})"
LAY="""()=>{const o=[],R=e=>{const r=e.getBoundingClientRect();return[r.left,r.top,r.right,r.bottom]},hit=(a,b)=>a[0]<b[2]-1&&a[2]>b[0]+1&&a[1]<b[3]-1&&a[3]>b[1]+1,L=[...document.querySelectorAll('.rtpn .rpn')],say=R(document.querySelector('.hgsay p')),pan=R(document.querySelector('.rtp'));L.forEach((e,i)=>{const n=e.dataset.id,I=R(e.querySelector('i')),B=[...e.children].map(R);B.forEach(b=>{if(b[0]<-1||b[2]>innerWidth+1)o.push('edge '+n);if(hit(b,pan))o.push('panel '+n)});if(hit(I,say))o.push('under the message '+n);const q=document.elementFromPoint((I[0]+I[2])/2,(I[1]+I[3])/2);if(!q||q.closest('.rpn')!==e)o.push('cannot tap '+n+' '+(q&&q.className));L.slice(0,i).forEach(f=>{if([...f.children].map(R).some(b=>hit(b,I))||hit(R(f.querySelector('i')),B[1]))o.push('covers '+f.dataset.id+' '+n)})});return o}"""
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':W,'height':H},has_touch=True);J=g.evaluate;g.on('pageerror',lambda e:bad.append('script error '+str(e)[:250]))
    g.add_init_script("if(!localStorage.getItem('tt_job_no3d')){localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1')}");g.goto(U);g.wait_for_timeout(1500);random.seed(int(os.environ.get('SEED','7')))
    J("()=>{const F=__tj.FD;F.nm='Test';F.qn=20;F.n.sh=20;F.b=1e6;F.opn={all:1}}");shot=lambda n:g.screenshot(path=f'/tmp/rv/s/{TAG}_{n}.png') if SH else None;n=0
    for lv in range(1,11):
        L=J(f"()=>{{const g={GET},o=[];for(let i=0;i<{N};i++)o.push(g(__tj.hg.rt.deal({lv},i%3===0)));return o}}")
        for G in L:check(G,J,f'level {lv}',bool(G['sp']) or lv>6);n+=1
        if lv==6:print('  two-part days at level 6:',sum(G['sp'] for G in L),'of',len(L))
    # ---- a load to every town, whatever lorry and whatever question it brings
    T=J(f"""()=>{{const g={GET},M=__tj.mp,o=[];for(const t of M.T)for(let i=0;i<3;i++){{const l=M.make(t),v=M.veh(l)||'03',d=M.day(l,v);o.push([t.k,d&&g(d),d&&d.C.find(c=>c.tx)&&d.C.find(c=>c.tx).tx,l.wh||'']);}}return o}}""")
    for k,G,tx,wh in T:
        ok(G and tx,'load to '+k,tx)
        if G:check(G,J,'load to '+k,bool(G['sp']) or G['lv']>6);n+=1
    print('  days worked out again:',n,'questions with loads:',sorted({x[3] for x in T}))
    # ---- on the screen
    tap=lambda s:(g.locator(s).first.tap(),g.wait_for_timeout(60));lay=0
    def put(S,clean=False):
        if J("()=>!!__tj.hg.cur().x.O.length"):tap('[data-tj="hga:re"]')
        for s in S:
            if 'c' in s:tap(f'.rpn.cu[data-tj="hga:c.{s["c"]}"] i')
        for s in S:
            if 's' in s:
                tap(f'.rpn.cf[data-id="{s["s"]}"] i')
                if J("()=>!!__tj.hg.cur().x.cu"):tap(f'.wyb [data-tj="hga:b.{s["b"]}"]')
    for lv in list(range(1,10)):
        for i in range(3 if H>=640 else 1):
            J(f"()=>__tj.hg.open('route',{lv})");g.wait_for_timeout(250)
            B=J("()=>__tj.hg.cur().x.G.best.S");put(B);o=J(LAY);lay+=1;ok(not o,f'layout level {lv}',o);z=J("()=>__tj.hg.cur().x.z.ok");ok(z,f'level {lv}: the best plan by tapping')
            if i==0:shot(f'p{lv}')
            J("()=>__tj.hg.shut()")
    # ---- well, and badly
    for lv in(1,2,4,7):
        J(f"()=>__tj.hg.open('route',{lv})");g.wait_for_timeout(200);B=J("()=>__tj.hg.cur().x.G.best.S");wrong=lv in(4,7)
        put([s for s in B if 'c' in s] if wrong else B);tap('#tjhg footer .pri') if wrong or J("()=>__tj.hg.cur().x.z.ok") else ok(0,'not ready')
        if wrong:
            g.wait_for_selector('.rtp.bad',timeout=20000);shot(f'bad{lv}');ok(len(g.inner_text('.rtp.bad p'))>40,'says why');tap('[data-tj="hga:fx"]');put(B);tap('#tjhg footer .pri')
        g.wait_for_timeout(1500);shot(f'run{lv}');g.wait_for_selector('.hgec',timeout=25000);g.wait_for_timeout(300);s=J("()=>__tj.hg.cur().done");ok(s==(2 if wrong else 3),f'stars level {lv}',s);shot(f'end{lv}');J("()=>__tj.hg.shut()")
    # ---- a tap too many: no order, a town off again, no room, the last town on a night out, closing and coming back
    J("()=>__tj.hg.open('route',2)");J("()=>__tj.hg.G.route.act(__tj.hg.cur(),'go')");ok(not J("()=>__tj.hg.cur().x.ph"),'went without a plan');tap('.rpn.cu[data-tj="hga:c.0"] i');tap('.rpn.cu[data-tj="hga:c.0"] i');ok(J("()=>__tj.hg.cur().x.O.length")==0,'off again');J("()=>__tj.hg.shut()")
    # ---- off the map, with its question
    for t in('pre','door','card'):
        r=J("""wh=>{const M=__tj.mp;for(const T of M.T)for(let i=0;i<30;i++){const l=M.make(T);if((l.wh||'')===wh){const v=M.veh(l)||'03',d=M.day(l,v);__tj.hg.open('route',0,{mp:l,v,day:d,pk:l.r});return T.k}}return null}""",t)
        ok(r,'no load with '+t)
        if not r:continue
        g.wait_for_timeout(200);shot('q_'+t)
        if t=='card':tap('[data-tj="hga:cn"]')
        B=J("()=>__tj.hg.cur().x.G.best.S");put(B);o=J(LAY);ok(not o,'layout load '+str(r),o);tap('#tjhg footer .pri')
        if t!='card':
            a=J("()=>__tj.hg.cur().x.q1.ok");tap(f'.rto [data-tj="hga:a.{a}"]');g.wait_for_timeout(450);shot('q2_'+t);tap('[data-tj="hga:cn"]')
        g.wait_for_selector('.hgec',timeout=25000);ok(J("()=>__tj.hg.cur().done")==3,'load stars '+t);J("()=>__tj.hg.shut()")
    b.close()
print(TAG,W,H,'layouts',lay,'FAILED %d'%len(bad) if bad else 'ALL PASS');print('\n'.join(dict.fromkeys(bad).keys()) if len(set(bad))<40 else '\n'.join(list(dict.fromkeys(bad))[:40]))
