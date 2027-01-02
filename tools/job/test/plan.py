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
    Y=G['y'] or 'yard';t=G['t0'];dr=0;wk=15;dd=0;part=False;at=Y;A=[];I=[];pos=0
    def go(m):
        nonlocal t,dr,wk,dd
        for _ in range(m):
            if dd>=540:I.append(('nine',t))
            elif dr>=270:I.append(('brk',t))
            elif wk>=360:I.append(('six',t))
            t+=1;dr+=1;wk+=1;dd+=1
    left=[s for s in S if s[0]=='c'];k=0
    for s in S:
        rest=left[k:];to=G['C'][rest[0][1]]['at'] if rest else Y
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
    if not G['end']:go(G['M'][at+'>'+Y]-pos)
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
        sl=[];at=G['y'] or 'yard';seen=set()
        for j,to in enumerate([G['C'][c]['at'] for c in O]+([] if G['end'] else [G['y'] or 'yard'])):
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
GET="G=>({raw:{t0:G.t0,C:G.C,M:G.M,K:G.K,cap:G.cap,end:G.end,lv:G.lv,sp:G.sp,y:G.y,sh:G.sh},y:G.y,sh:G.sh,wx:G.wx,tw:G.tw,pm:G.pm,t0:G.t0,C:G.C,M:G.M,K:G.K,cap:G.cap,end:G.end,sp:G.sp,lv:G.lv,hp:G.hp,best:G.best.z.t1,tr:G.tr})"
FITS="""()=>{const o=[],c=document.querySelector('.rtp');if(!c)return['no card'];const r=c.getBoundingClientRect(),f=document.querySelector('.hgf footer').getBoundingClientRect();if(r.top<0||r.left<0||r.right>innerWidth||r.bottom>f.top+2&&r.right>f.left&&r.left<f.right)o.push('card off '+[r.top,r.bottom,f.top].map(Math.round));if(f.bottom>innerHeight+1)o.push('button off');c.querySelectorAll('button,p,h3').forEach(e=>{if(e.scrollWidth>e.clientWidth+2||e.scrollHeight>e.clientHeight+3)o.push('cut '+e.textContent.slice(0,30))});return o}"""
LAY="""()=>{const o=[],R=e=>{const r=e.getBoundingClientRect();return[r.left,r.top,r.right,r.bottom]},hit=(a,b)=>a[0]<b[2]-1&&a[2]>b[0]+1&&a[1]<b[3]-1&&a[3]>b[1]+1,L=[...document.querySelectorAll('.rtpn .rpn')],say=R(document.querySelector('.hgsay p')),pan=R(document.querySelector('.rtp'));L.forEach((e,i)=>{const n=e.dataset.id,I=R(e.querySelector('i')),B=[...e.children].map(R);B.forEach(b=>{if(b[0]<-1||b[2]>innerWidth+1)o.push('edge '+n);if(hit(b,pan))o.push('panel '+n)});if(hit(I,say))o.push('under the message '+n);const q=document.elementFromPoint((I[0]+I[2])/2,(I[1]+I[3])/2);if(!q||q.closest('.rpn')!==e)o.push('cannot tap '+n+' '+(q&&q.className));L.slice(0,i).forEach(f=>{if([...f.children].map(R).some(b=>hit(b,I))||hit(R(f.querySelector('i')),B[1]))o.push('covers '+f.dataset.id+' '+n)})});const y=(__tj.hg.cur().x.bx||[]).slice(-1)[0],c=document.querySelector('.rtcv').getBoundingClientRect();if(y){const Y=[y[0]+c.left+3,y[1]+c.top+3,y[2]+c.left-3,y[3]+c.top-3];L.forEach(e=>{if([...e.children].map(R).some(b=>hit(b,Y)))o.push('covers where he starts '+e.dataset.id)})}return o}"""
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':W,'height':H},has_touch=True);J=g.evaluate;g.on('pageerror',lambda e:bad.append('script error '+str(e)[:250]))
    g.add_init_script("if(!localStorage.getItem('tt_job_no3d')){localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1')}");g.goto(U);g.wait_for_timeout(1500);random.seed(int(os.environ.get('SEED','7')))
    J("()=>{const F=__tj.FD;F.nm='Test';F.qn=20;F.n.sh=20;F.b=1e6;F.opn={all:1}}");shot=lambda n:g.screenshot(path=f'/tmp/rv/s/{TAG}_{n}.png') if SH else None;n=0
    for lv in range(1,11):
        L=J(f"()=>{{const g={GET},o=[];for(let i=0;i<{N};i++){{const q=i%2?__tj.hg.rt.nw({lv},i%3===0,'curt'):__tj.hg.rt.deal({lv},i%3===0);o.push(g(q))}}return o}}")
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
    def ride(w,wrong=0):
        # the lorry's out: exactly one text, when he's parked, then home
        k=0
        for _ in range(3):
            g.wait_for_selector('.hgec,.rto:not(.dn),.rtp.bad',timeout=30000)
            if J("()=>!!document.querySelector('.hgec')||!!document.querySelector('.rtp.bad')"):break
            k+=1;q=J("()=>{const q=__tj.hg.cur().x.q1,s=__tj.hg.cur().x.sg;return{id:q.tx,ok:q.ok,at:s&&s.ty,n:q.O.length,o:q.O.map(a=>a[1])}}");ok(q['at']!='drive',w,'texted while driving '+str(q));ok(len(set(q['o']))==3,w,'answers '+str(q['o']));o=J(FITS);ok(not o,w+' text '+q['id'],o);seen.append(q['id']);shot('tx_'+q['id'])
            if J("()=>!!document.querySelector('.hglr button,[data-tj=hgl]')"):pass
            tap(f'.rto [data-tj="hga:a.{(q["ok"]+1)%3 if wrong else q["ok"]}"]');g.wait_for_timeout(420);o=J(FITS);ok(not o,w+' why '+q['id'],o);shot('ty_'+q['id']);ok(J("()=>document.querySelector('.hgf footer .pri').textContent").strip()=='Carry on',w,'no Carry on');tap('[data-tj="hga:cn"]')
        tot[w.split(' wrong')[0]]=tot.get(w.split(' wrong')[0],0)+k
        if not J("()=>!!document.querySelector('.rtp.bad')"):ok(tot[w]==1,w,f'{tot[w]} texts on the way')
        return k
    seen=[];tot={}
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
            ride(f'level {lv} wrong');g.wait_for_selector('.rtp.bad',timeout=20000);shot(f'bad{lv}');ok(len(g.inner_text('.rtp.bad p'))>40,'says why');tap('[data-tj="hga:fx"]');put(B);tap('#tjhg footer .pri')
        g.wait_for_timeout(300);shot(f'run{lv}');ride(f'level {lv}');g.wait_for_selector('.hgec',timeout=25000);g.wait_for_timeout(300);s=J("()=>__tj.hg.cur().done");ok(s==(2 if wrong else 3),f'stars level {lv}',s);shot(f'end{lv}');J("()=>__tj.hg.shut()")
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
        if t=='pre':
            a=J("()=>__tj.hg.cur().x.q1.ok");tap(f'.rto [data-tj="hga:a.{a}"]');g.wait_for_timeout(450);shot('q2_'+t);tap('[data-tj="hga:cn"]')
        ride('load '+t);g.wait_for_selector('.hgec',timeout=25000);ok(J("()=>__tj.hg.cur().done")==3,'load stars '+t);J("()=>__tj.hg.shut()")
    # ---- every text in the bank: on real days, the sums done again here, and shown on the screen both ways
    import re as rx
    def mins(s):
        m=rx.match(r'(?:(\d+) h ?)?(?:(\d+)(?: min)?)?$',s.strip());return int(m[1] or 0)*60+int(m[2] or 0) if m else None
    hm=lambda s:int(s[:2])*60+int(s[3:5])
    B=J("()=>__tj.hg.rt.TX.map(q=>({id:q.id,t:q.t,w:q.w,k:q.k||null,a:q.a||null,y:q.y||'',m:q.m||'',c:!!q.c}))");ok(len(B)>=40,'texts',len(B));ok(len({q['id'] for q in B})==len(B),'same id twice');cn={}
    R2=J("""n=>{const o=[],RT=__tj.hg.rt,sm=RT.sim;for(let i=0;i<n;i++){const G=RT.nw(1+i%9,i%3===0,'curt'),S=G.best.S,x={G,S,z:sm(G,S),n0:'Kyle',v:'02'};const D=S.map((s,i)=>s.c!==undefined?i:-1).filter(i=>i>=0);for(const q of RT.TX){if(!q.c)continue;const I=q.w==='l'?D.slice(-1):D.length>1?D.slice(0,-1):D;for(const i of I){const d=RT.td(x,i),r=q.c(d);if(r)o.push([q.id,r.m,r.a,r.y,{ds:d.ds,dd:d.dd,hf:d.hf,on:d.on,cap:G.cap,t1:d.t1,rig:G.rig,nx:d.nx&&{a:d.nx.a,by:d.nx.by}}])}}}return o}""",120)
    ft=lambda s:sum(int(a)*b for a,b in zip(rx.match(r'(\d+) ft(?: (\d+) in)?',s).groups('0'),(12,1)));nu=lambda s:int(s.replace(',',''))
    for id_,m,a,y,d in R2:
        cn[id_]=cn.get(id_,0)+1;t='text '+id_;ok(len(set(a))==3,t,a);ok('undefined' not in m+y+''.join(a) and 'NaN' not in m+y+''.join(a),t,m)
        if id_=='left':ok(mins(a[0])==(270-d['ds'])//5*5 and not d['hf'],t,[a,d])
        elif id_=='held':
            w=int(rx.search(r'for (\d+) min',m)[1]);ok((d['nx']['a']+w<=d['nx']['by']+.01)==a[0].startswith('Yes'),t,[a,d]);z=round(abs(d['nx']['by']-d['nx']['a']-w));ok(any(mins(rx.sub(r'.*with | to spare.*','',q))==z for q in a if 'spare' in q),t,[a,z])
        elif id_ in('rest','rest3'):
            f=hm(rx.search(r'at (\d\d:\d\d)',m)[1]);f+=1440*(f<d['t1']-60);ok(14.9<=f-d['t1']<20.1,t,[m,d['t1']]);ok(hm(a[0])==(f+60*(11 if id_=='rest' else 9))%1440,t,a)
        elif id_=='room':
            n=int(rx.search(r"They've (\d+)",m)[1]);ok((d['on']+n<=d['cap'])==a[0].startswith('Yes'),t,[m,a,d]);q=rx.search(r'\d+',a[0]);ok(abs(d['cap']-d['on']-n)==(int(q[0]) if q else 0),t,[m,a,d])
        elif id_=='brg':
            s,c=ft(rx.search(r'sign says ([^.]*)\.',m)[1]),ft(rx.search(r'cab says ([^.]*)\.',m)[1]);ok((s>c)==a[0].startswith('Yes'),t,[m,a]);ok(abs(s-c)>=6,t,m)
        elif id_=='pts':
            n,l,pg=rx.search(r'take (\d+) drums',m)[1],rx.search(r'(\d+) litres',m)[1],rx.search(r'group (I+)',m)[1];q=int(n)*int(l)*(1 if pg=='III' else 3);ok((q>1000)==a[0].startswith('Yes'),t,[m,a]);ok(f'{q:,}' in a[0],t,[m,a])
        elif id_=='over':
            w,g_=[nu(v) for v in rx.findall(r'([\d,]{6}) kg',m)];n,e=rx.search(r'add (\d) pallets of (\d+)',m).groups();z=w+int(n)*int(e)-g_;ok((z<=0)==a[0].startswith('Yes') and str(abs(z)) in a[0],t,[m,a]);ok(g_==(26000 if d['rig'] else 44000),t,m)
        else:ok(0,t,'no check for it')
    print('  texts',len(B),'worked out again:',cn)
    for q in B:
        if q['c']:ok(cn.get(q['id'],0)>3,'text never fits a day '+q['id'],cn.get(q['id']))
        else:ok(len(set(q['a']))==3 and q['y'],'text '+q['id'])
    st=[q for q in B if not q['c']];lg=sum(len(q['a'][0])>max(len(z) for z in q['a'][1:]) for q in st);sh=sum(len(q['a'][0])<min(len(z) for z in q['a'][1:]) for q in st);print('  right answer longest',lg,'shortest',sh,'of',len(st))
    for q in B:
        r=J("""id=>{const q=__tj.hg.rt.TX.find(z=>z.id===id),L=__tj.hg.rt.lq({id:'tx_'+id,t:q.t,q:q.m||'',o:[q.a?q.a[0]:''],e:q.y||''});return L&&[L.h,(L.p||'').slice(0,160)]}""",q['id']);ok(r,'no lesson for text '+q['id']);ok(J("id=>!!__tj.hg.rt.lp['tx_'+id]&&__tj.hg.rt.lq({id:'tx_'+id,t:__tj.hg.rt.TX.find(z=>z.id===id).t,q:'',o:[''],e:''}).p.replace(/\\*\\*/g,'').startsWith(__tj.hg.rt.lp['tx_'+id])",q['id']),'text '+q['id']+': its line in the lesson has gone')
        if os.environ.get('SAY'):print('   ',q['id'],q['t'],r)
    J("()=>__tj.hg.open('route',2)");g.wait_for_timeout(200)
    for q in B:
        r=J("""id=>{const g=__tj.hg.cur(),x=g.x,RT=__tj.hg.rt;if(!x.S.length||x.O.length<x.G.C.length){const S=x.G.best.S;x.O=[];x.B={};S.forEach(s=>{if(s.c!==undefined)x.O.push(s.c);else x.B[s.s]=s.b});__tj.hg.G.route.calc(g)}const Q=RT.TX.find(z=>z.id===id);let c=null;for(let i=0;i<200&&!c;i++){const G=i?RT.nw(5,false,'curt'):x.G,y={G,S:G.best.S,z:RT.sim(G,G.best.S),n0:x.n0,v:x.v};const D=y.S.map((s,i)=>s.c!==undefined?i:-1).filter(i=>i>=0);c=Q.c?Q.c(RT.td(y,Q.w==='l'?D[D.length-1]:D[0])):Q}if(!c)return 0;x.ph=1;x.T=600;x.q1=RT.mk(x,Q,c,0);__tj.hg.G.route.show(g);return 1}""",q['id'])
        if not r:continue
        g.wait_for_timeout(30);o=J(FITS);ok(not o,'text '+q['id'],o);J("()=>{const g=__tj.hg.cur();__tj.hg.G.route.act(g,'a.1')}");g.wait_for_timeout(30);o=J(FITS);ok(not o,'why '+q['id'],o);
        if SH and q['id'] in('held','over','nuts','pill'):shot('bank_'+q['id'])
    J("()=>__tj.hg.shut()")
    b.close()
print('  texts seen while playing',seen)
print(TAG,W,H,'layouts',lay,'FAILED %d'%len(bad) if bad else 'ALL PASS');print('\n'.join(dict.fromkeys(bad).keys()) if len(set(bad))<40 else '\n'.join(list(dict.fromkeys(bad))[:40]))
