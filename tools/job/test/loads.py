# Load it, every kind of load: python3 tools/job/test/loads.py W H tag [N] [shots]. PORT env, else 8811. GL=1 plays it in 3D. ONLY=rules,play
# First every deal is worked out again here, with its own figures and its own sums. Then each kind is played with real taps and drags, well and badly
import sys,os,json,math,itertools,time
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];N=int(sys.argv[4]) if len(sys.argv)>4 and sys.argv[4].isdigit() else 25;SH='shots' in sys.argv;GL=os.environ.get('GL');ONLY=(os.environ.get('ONLY') or 'rules,play').split(',');bad=[];SCN=os.environ.get('SC')
def no(ok,t):
    if not ok and len(bad)<60:bad.append(t);print('  BAD',t)
# lorry: front empty, back empty, front limit, back limit, gross, wheelbase, headboard behind the front axle (or kingpin), bed, lean, least at the front, tractor
TR=dict(r7=(2500,1800,3200,5500,7500,4.3,.75,6.1,400,.25,0),r18=(4300,3200,7100,11500,18000,5.8,1.1,7.2,800,.25,0),r26=(5400,5600,8000,19000,26000,6.4,1.38,8.4,1000,.25,0),art=(1600,5400,12000,24000,44000,7.7,-1.6,13.6,1500,.2,8500))
PI=dict(pal=1.2,cage=.88,dbl=2.4,timb=2.4,steel=2.4);LEAST=dict(pal=1,dbl=1,timb=3,steel=2)
def legal(t,p,L,bk=0): # L = [(w,drop,row,col)]
    a,b,mf,mb,mg,wb,h,bed,lean,lo,tr=TR[t];o=[]
    if not L:return ['empty']
    k=min(x[2] for x in L)
    for c in(0,1):
        C=sorted(x for x in ((x[2],x[1]) for x in L if x[3]==c))
        if [r for r,_ in C]!=list(range(k,k+len(C))):o.append('gap')
        if any(q[1]>z[1] for z,q in zip(C,C[1:])):o.append('drop')
        if C and h+.02+p*(C[-1][0]+1)>h+bed+.05:o.append('off the end')
    if k and bk!=k:o.append('not blocked')
    for off in range(max(x[1] for x in L)):
        R=[x for x in L if x[1]>off]
        if not R:continue
        f=a+sum(x[0]*(wb-(h+.02+p*(x[2]+.5)))/wb for x in R);g=a+b+sum(x[0] for x in R)
        if f>mf+6 or g-f>mb+6 and off==0 or g+tr>mg:o.append(f'axles after {off}: {f:.0f} {g-f:.0f} {g+tr}')
        if off==0 and f<lo*g-6:o.append('light front')
    if abs(sum(x[0]*(1 if x[3] else -1) for x in L))>lean:o.append('leans')
    return o
gross=lambda t,W:TR[t][0]+TR[t][1]+TR[t][10]+sum(W)
with sync_playwright() as p:
    b=p.chromium.launch(args='--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist'.split() if GL else []);g=b.new_context(viewport={'width':W,'height':H},has_touch=W<900).new_page();g.on('pageerror',lambda e:no(0,'page error '+str(e)))
    g.add_init_script("localStorage.tt_job_snd='0';"+("" if GL else "localStorage.tt_job_no3d='1';"));g.goto(f"http://localhost:{os.environ.get('PORT','8811')}/index.html?nw#job");g.wait_for_timeout(9000 if GL else 1600);J=g.evaluate
    SC=J('()=>__tj.hg.ld.SC');SC=[s for s in SC if not SCN or s['id'] in SCN.split(',')]
    if 'rules' in ONLY:
        cnt=0
        for s in SC:
            o=J("""([id,n])=>{const L=__tj.hg.ld,s=L.SC.find(s=>s.id===id),c=L.cx(s),o=[];for(let i=0;i<n;i++){const t=performance.now(),d=L.deal(s,s.l+i%7),ms=performance.now()-t;let P=d.P.slice();if(d.go===false)P=P.filter(p=>!p.x);if(d.k){let f=null;const go=(j,r)=>{if(f)return;if(r.length===d.k){const Q=P.filter(p=>!r.includes(p.id));if(L.W(Q,c)<=c.T.m[2])f=L.any(Q,c);return}for(;j<P.length&&!f;j++)go(j+1,[...r,P[j].id])};go(0,[]);P=f}else P=L.any(P,c);
              const all=x=>x.map(p=>[p.w,p.d,p.r,p.c,p.k,p.x||0]);o.push({id:d.s.id,ms,P:all(d.P),A:P&&all(P),bk:P?Math.min(...P.map(p=>p.r)):0,st:d.st,mu:d.mu,mn:d.mn,how:d.how,go:d.go,k:d.k,w:d.w,wet:d.s.u==='wet',lo:L.hold(.2,d.st[0])})}return o}""",[s['id'],N])
            fb=0
            for d in o:
                if d['id']!=s['id']:fb+=1;continue
                cnt+=1;n=s['id'];t=s['t'];q=PI[s['g']];no(d['ms']<2500,f"{n}: {d['ms']:.0f} ms to deal")
                if not d['A']:no(0,n+': no answer');continue
                A=[tuple(x[:4]) for x in d['A']];e=legal(t,q,A,d['bk']);no(not e,f'{n}: the answer is wrong {e} {A}')
                P0=[tuple(x[:4]) for x in d['P'] if x[2]>=0];j=s['j']
                if j=='fix' or j=='after':no(legal(t,q,P0),f'{n}: nothing is wrong with it {P0}')
                if j=='half':no(d['bk']>0,n+': goes at the headboard after all')
                if j=='late':
                    no(not legal(t,q,P0),n+': it was wrong before the late one');G=gross(t,[x[0] for x in d['P']]);no((G<=TR[t][4])==bool(d['go']),f"{n}: go={d['go']} at {G}")
                if j=='over':
                    G=gross(t,[x[0] for x in d['P']]);no(G>TR[t][4],n+': not over');w=sorted((x[0] for x in d['P']),reverse=True)
                    no(G-sum(w[:d['k']])<=TR[t][4],n+': k is not enough')
                    no(d['k']==1 or G-sum(w[:d['k']-1])>TR[t][4],n+': fewer would do')
                # holding it down: 0.5 of the weight sideways and back, the bed holds mu, each one adds 2 x mu x STF
                if d['how']!='bar':
                    for mu,one in([(d['mu'],d['st'][1])]+([(.2,d['lo'])] if d['wet'] else [])):
                        R={}
                        for x in A:R[x[2]]=R.get(x[2],0)+x[0]
                        for w in R.values():
                            k=1
                            while mu*w+k*2*mu*d['st'][0]<.5*w-1e-6:k+=1
                            k=max(k,LEAST[s['g']]);h,h2=J('([w,x])=>[__tj.hg.ld.need(w,x),__tj.hg.ld.need(w,x,1)]',[w,dict(st=[d['st'][0],one],mu=mu,mn=d['mn'])]);no(h==k and k<=h2<=k+1,f"{n}: {w} kg needs {k}, the game says {h}");no(k<=6,f'{n}: {k} on one row')
            no(fb<=N*.12,f"{s['id']}: {fb} of {N} came out as something else")
        # a card at the gate that has already said what it weighs
        for kg in range(26300,28801,250):
            d=J("kg=>{const L=__tj.hg.ld,d=L.deal(L.SC.find(s=>s.id==='over26'),6,{tg:kg});return[d.s.id,L.W(d.P,L.cx(d.s))]}",kg);no(d[0]!='over26' or d[1]==kg,f'gate {kg}: {d}')
        print('  rules:',cnt,'deals')
    hg=lambda k:J('()=>{const g=__tj.hg.cur(),x=g&&g.x;return g?%s:null}'%k)
    def shot(k):
        if SH:g.wait_for_timeout(1500 if GL else 120);g.screenshot(path=f'/tmp/rv/s/{tag}_{k}.png')
    def fit(k):
        for t in J('''()=>{const R=document.querySelector('#tjhg'),B=R.getBoundingClientRect(),o=[],F=R.querySelector('footer').getBoundingClientRect();R.querySelectorAll('.hgsay p,.hlq button,.hlr .hlb span,.hlst span,.hlp,footer button,h2').forEach(e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);if(!r.width||c.opacity==='0'||c.visibility==='hidden')return;if(r.left<B.left-3||r.right>B.right+3)o.push('side '+e.className+' '+e.textContent.slice(0,30));if(r.bottom>B.bottom+2)o.push('below '+e.textContent.slice(0,30));if(e.matches('.hlp,.hlst span')&&F.height&&(r.top+r.bottom)/2>F.top)o.push('under the button '+e.textContent.slice(0,30));if(e.matches('.hlst b,.hlst em,button')&&e.scrollWidth>e.clientWidth+3)o.push('cut '+e.textContent.slice(0,30))});const P=[...R.querySelectorAll('.hls:not(.asking):not(.st) .hlp')].map(e=>e.querySelector('b').getBoundingClientRect());for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j],w=Math.min(a.right,b.right)-Math.max(a.left,b.left),h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(w>6&&h>6)o.push('two weights on top of each other '+Math.round(w)+'x'+Math.round(h))}return o.slice(0,4)}'''):no(0,f'{k}: {t}')
    def mid(sel):
        for _ in range(20):
            r=g.locator(sel).first.bounding_box(timeout=8000)
            if r:break
            g.wait_for_timeout(40)
        return r['x']+r['width']/2,r['y']+r['height']/2
    def tap(sel):x,y=mid(sel);g.mouse.click(x,y)
    def wait(js,ms=9000,t=''):
        try:g.wait_for_function(js,timeout=ms);return True
        except Exception:no(0,'waited too long '+t);return False
    def ans(n,good):
        while hg('x.O&&!x.qd'):
            O=hg('x.O.map(o=>o[1]===1)');
            if not good:
                for i,ok in enumerate(O):
                    if not ok:tap(f'.hlq [data-tj="hga:o{i}"]');g.wait_for_timeout(60)
                fit(n+' told');good=1;continue
            fit(n+' question');shot(n+'_q');tap(f'.hlq [data-tj="hga:o{[i for i,k in enumerate(O) if k][-1 if len(n)%2 else 0]}"]');g.wait_for_timeout(1000)
    def play(s,good):
        n=s['id'];J("([i,l])=>__tj.hg.open('load',l,{sc:i})",[n,s['l']+(0 if good else 2)]);g.wait_for_timeout(1500 if GL else 200)
        if hg('x.d.s.id')!=n:J("()=>__tj.hg.shut()");return
        ans(n,good);fit(n+' load');shot(n+'_a')
        if not good:
            for i in range(hg('x.P.length')):
                if hg(f'x.P[{i}].r')<0:tap(f'.hlp[data-id="{i}"]')
            g.wait_for_timeout(300)
            if g.locator('#tjhg [data-tj="hga:leave"]').count() and hg('x.d.go'):tap('#tjhg [data-tj="hga:leave"]');no(not hg('x.P.some(p=>p.out)'),n+': left something behind that could go')
            if g.locator('#tjhg [data-tj="hga:weigh"]').count():tap('#tjhg [data-tj="hga:weigh"]');fit(n+' told')
        if hg('x.ph')==0:
            T=J("""()=>{const L=__tj.hg.ld,x=__tj.hg.cur().x,d=x.d;let P=x.P.filter(p=>!p.out).map(p=>({...p}));if(d.go===false)P=P.filter(p=>!p.x);if(d.k){let f=null;const go=(j,r)=>{if(f)return;if(r.length===d.k){const Q=P.filter(p=>!r.includes(p.id));if(L.W(Q,x.c)<=x.c.T.m[2])f=L.any(Q,x.c);return}for(;j<P.length&&!f;j++)go(j+1,[...r,P[j].id])};go(0,[]);P=f}else P=L.any(P,x.c);return P.map(p=>[p.id,p.r,p.c])}""")
            T.sort(key=lambda z:z[1]);keep={z[0] for z in T};want={z[0]:z[1:] for z in T}
            for i in range(hg('x.P.length')): # what isn't staying comes off
                if hg(f'x.P[{i}].r')>=0 and i not in keep:tap(f'.hlp[data-id="{i}"]');g.wait_for_timeout(60)
            for _ in range(3): # dragging onto one that's taken swaps them, so go round again until it's right
                for i,r,c in T:
                    if hg(f'[x.P[{i}].r,x.P[{i}].c]')==[r,c]:continue
                    g.wait_for_timeout(500 if GL else 20);x,y=mid(f'.hlp[data-id="{i}"]');q=J(f"""()=>{{const g=__tj.hg.cur(),x=g.x;const b=x.el.getBoundingClientRect(),c=x.cell({r},{c});return[b.left+c.x,b.top+c.y+14]}}""");g.mouse.move(x,y);g.mouse.down();g.mouse.move((x+q[0])/2,(y+q[1])/2,steps=2);g.mouse.move(q[0],q[1],steps=2);g.mouse.up();g.wait_for_timeout(30)
            z=[(i,want[i]) for i in keep if hg(f'[x.P[{i}].r,x.P[{i}].c]')!=want[i]];no(not z,f'{n}: could not be dragged there {z[:3]}')
            g.wait_for_timeout(280);fit(n+' loaded');shot(n+'_b')
            if hg('x.d.go')is False:tap('#tjhg [data-tj="hga:leave"]');no(hg('x.P.filter(p=>p.out).length')==1,n+': did not leave it')
            else:
                tap('#tjhg [data-tj="hga:weigh"]');g.wait_for_timeout(80)
                if g.locator('#tjhg [data-tj="hga:block"]').count():fit(n+' block');tap('#tjhg [data-tj="hga:block"]')
        wait('()=>{const x=__tj.hg.cur().x;return x.ph===1&&(x.R||x.O&&!x.qd)}',t=n+' check: '+str(J("()=>document.querySelector('#tjhg .hgsay').innerText")))
        if not hg('x.R'):ans(n,good);wait('()=>!!__tj.hg.cur().x.R',t=n+' hold')
        g.wait_for_timeout(700 if GL else 40);fit(n+' straps');R=hg('x.R.map(q=>[q.r,q.w])');how=hg('x.how');f=hg('[x.mu,x.st[0],x.mat?1:0]');least=LEAST.get(s['g'],1)
        need={}
        for i,(r,w) in enumerate(R):
            if how=='bar':need[r]=1 if i%3==2 or i==len(R)-1 else 0;continue
            k=1
            while not f[2] and f[0]*w+k*2*f[0]*f[1]<.5*w-1e-6:k+=1
            need[r]=max(k,least)
        if not good and how!='bar':
            r0=R[0][0]
            for _ in range(max(0,need[r0]-1)):tap(f'#tjhg [data-tj="hga:r{r0}"]')
            if g.locator('#tjhg [data-tj="hga:tight"]').count():tap('#tjhg [data-tj="hga:tight"]');fit(n+' too few');no(hg('x.ph')==1,n+': too few went through')
        for r,k in need.items():
            while (hg(f'x.S[{r}]')or 0)<k:tap(f'#tjhg [data-tj="hga:r{r}"]')
        if how!='bar':
            if not good:tap('#tjhg [data-tj="hga:tight"]');no(hg('x.ph')==1,n+': nothing on the back went through');g.wait_for_timeout(250)
            tap('#tjhg [data-tj="hga:x"]')
        g.wait_for_timeout(500 if GL else 30);fit(n+' held');shot(n+'_c');tap('#tjhg [data-tj="hga:tight"]');g.wait_for_timeout(80);m=hg('x.H?x.H.length:0')
        if not m:no(0,n+': nothing to tighten: '+str(J("()=>document.querySelector('#tjhg .hgsay').innerText")))
        for i in range(m or 0):
            for _ in range(4):
                if hg('x.i')!=i or hg('x.ph')!=2:break
                if not wait('()=>!!document.querySelector("#tjhg .hgh:not(:disabled)")',t=n+' bar'):break
                x,y=mid('#tjhg .hgh');g.mouse.move(x,y);g.mouse.down();t=time.time()
                while time.time()-t<6:
                    q=hg('[g.hold.p,g.hold.c,g.hold.w]')
                    if q[0]>=q[1]-q[2]*.32:break
                g.mouse.up();g.wait_for_timeout(420)
            if i==0:shot(n+'_d')
        if wait('()=>{const g=__tj.hg.cur();return g&&g.done!==undefined}',9000,n+' never finished'):
            g.wait_for_timeout(150);k=hg('g.done');no(k==3 or not good,f"{n}: {k} stars played right: "+str(J("()=>document.querySelector('#tjhg .hgec ul').innerText")));no(good or k<3,n+': 3 stars played badly');shot(n+'_e')
        J('()=>__tj.hg.shut()')
    if 'play' in ONLY:
        for s in SC:
            play(s,True)
            if not GL:play(s,False)
        print('  played',len(SC),'kinds')
    b.close()
print('loads',W,H,tag,'ALL PASS' if not bad else f'{len(bad)} BAD');sys.exit(1 if bad else 0)
