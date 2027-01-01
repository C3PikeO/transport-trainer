# The first-person jobs (1 Jan 2027): plays Couple up, Border check, Brake test, Tanker delivery and Spill through the same taps, pedals and walking a person uses, well and badly, and checks every panel fits.
# first.py W H tag [rounds] [shots]. ONLY=couple,border,brake,tank,spill,badly. LV=1,2,3 for some levels. Needs http.server on 8811 (or PORT). Always in 3D
import json,os,sys,random
from playwright.sync_api import sync_playwright as P
HERE=os.path.dirname(os.path.abspath(__file__))
exec("def save("+open(HERE+'/deal.py').read().split("def save(")[1].split("FIT=")[0])
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];N=int(sys.argv[4]) if len(sys.argv)>4 else 1;SH=len(sys.argv)>5;PORT=os.environ.get('PORT','8811');ONLY=(os.environ.get('ONLY') or 'couple,border,brake,tank,spill,badly').split(',');LV=[int(v) for v in (os.environ.get('LV') or '1,2,3,4,5,6,7,8,9').split(',')];bad=[];nt=[0]
def no(c,t):
    nt[0]+=1
    if not c:
        if bad.count(t)<2:print('BAD',t,flush=True)
        bad.append(t)
        if len(bad)>80:print('too many, stopping');os._exit(1)
FIT="""()=>{const B=[],r=document.querySelector('#tjhg');if(!r)return['no game'];for(const e of r.querySelectorAll('button,.ftq,.hcp,.ftk,.hgsay p,.ftpl,.ftc')){if(e.closest('[hidden]')||e.matches('.ftt'))continue;const b=e.getBoundingClientRect();if(!b.width)continue;const t=(e.textContent||e.className).trim().slice(0,30);if(b.left<-1||b.right>innerWidth+1||b.top<-1||b.bottom>innerHeight+1)B.push('off the screen: '+t);if(e.scrollWidth>e.clientWidth+2&&e.matches('button'))B.push('text cut: '+t);if(e.matches('button')&&!e.matches('.hbcam,.hgx,.hglr button,.hglr')&&b.height<37)B.push('small: '+t)}const p=r.querySelector('.hcp'),s=r.querySelector('.hgsay p');if(p&&s&&s.textContent&&innerHeight>480){const a=p.getBoundingClientRect(),b=s.getBoundingClientRect();if(a.top<b.bottom-2)B.push('panel over the message')}return B}"""
JS=r"""()=>{const T=window.__tj.hg;window.B_={q:()=>T.cur(),G:()=>T.G[T.cur().g],
ff(f,n=2500,d=.04){const q=T.cur(),G=T.G[q.g];for(let i=0;i<n;i++){if(f(q.x,q.s))return 1;if(T.cur()!==q||q.done!==undefined)return 2;G.tick(q,d)}return 0},
act(v){const q=T.cur();T.G[q.g].act(q,v)},
/* drive the unit back along the middle line (or forward), to where D = to */
drive(dir,to,slow){const q=T.cur(),x=q.x,G=T.G.couple;G.pedal(q,dir);if(x.busy||x.ky)return 'no go';let n=0;const k0=x.i;while(n++<4000){const D=x.s.x-5.8-(q.s.tx||0);if(dir<0?D<=to:D>=to)break;if(x.i!==k0||x.lockd)break;const lim=slow&&D<1.1&&-x.v>.45;x.dir=lim?0:dir;if(dir<0){const hd=-Math.max(-.34,Math.min(.34,.42*x.s.z));x.st=Math.max(-1,Math.min(1,(hd-x.s.h)*3.2))}else x.st=Math.max(-1,Math.min(1,(x.s.h-Math.max(-.3,Math.min(.3,.3*x.s.z)))*2));G.tick(q,.04)}x.dir=0;x.st=0;for(let i=0;i<40;i++)G.tick(q,.04);return [x.k,+(x.s.x-5.8).toFixed(2),+x.s.z.toFixed(2),+x.s.h.toFixed(2)]}}}"""
with P() as p:
    b=p.chromium.launch(args='--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist'.split())
    def new(calm=True):
        c=b.new_context(viewport={'width':W,'height':H},has_touch=W<900,**({'reduced_motion':'reduce'} if calm else {}));g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda m:er.append(m.text) if m.type=='error' and '404' not in m.text and 'Failed to load' not in m.text else 0)
        g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_firm',JSON.stringify(Object.assign(%s,{t:Date.now()})))"%json.dumps(save(3)));g.goto(f'http://localhost:{PORT}/index.html?nw#job');g.wait_for_function("window.__tj&&__tj.hg");g.wait_for_timeout(3500);g.evaluate(JS);return c,g,er
    c,g,er=new();J=g.evaluate;n_=[0];seen=set()
    def open_(k,lv):
        J("()=>{const q=__tj.hg.cur();if(q)__tj.hg.close&&__tj.hg.close()}");J(f"__tj.hg.open('{k}',{lv})");g.wait_for_timeout(500);no(J("()=>!!__tj.hg.cur().s"),f'{k} {lv}: no 3D')
    def fit(w):
        for f in J(FIT):no(0,f'{w}: {f}')
        nt[0]+=1
        if SH and w.split('.')[-1] not in seen:seen.add(w.split('.')[-1]);n_[0]+=1;g.wait_for_timeout(500);g.screenshot(path=f'/tmp/cov/fs_{tag}_{w.replace(" ","_")}.png')
    act=lambda v:J("v=>B_.act(v)",v)
    X=lambda e:J("()=>{const q=__tj.hg.cur(),x=q.x,s=q.s;return "+e+"}")
    def idle():g.wait_for_function("()=>{const q=__tj.hg.cur();return q.done!==undefined||!q.x.busy}",timeout=20000)
    # walk up to something and use it
    def use(id,w):
        idle();k=X("x.k||x.st");a=X(f"(x.tg||[]).some(t=>t.id==='{id}')");no(a,f'{w}: nothing called {id}')
        if not a:return
        act('u.'+id);r=J("()=>B_.ff(x=>!B_.q().s.ft.way)");no(r,f'{w}: never got to {id}');J("()=>B_.ff(x=>!B_.q().s.ft.lk&&Math.abs(B_.q().s.ft.h-B_.q().s.ft.H)<.02,200)");idle();fit(f'{w}.{id}')
    def done(w,least=None,most=None):
        try:g.wait_for_function("()=>__tj.hg.cur().done!==undefined",timeout=25000)
        except Exception:no(0,f'{w}: never finished, at {X("[x.k,x.i]")}');return
        s=X("q.done");no((least is None or s>=least) and (most is None or s<=most),f'{w}: {s} stars, {X("q.slip")} slips');g.wait_for_timeout(250);fit(w+'.end')
    def couple(lv,wrong=0):
        w=f'couple {lv}';open_('couple',lv);S=0;st=0
        while X("q.done")is None and not X("x.over") and S<60:
            S+=1;idle();k=X("x.k");ic=X("x.inC")
            if k is None:break
            if S%5==1 or ic:fit(w+'.'+k)
            if k in('stop','back','tug','away'):
                if not ic:use('cab',w);continue
                if k=='stop':
                    r=J("()=>B_.drive(-1,3.4)")
                    if X("x.k")=='stop':st+=1;no(st<4,f"{w}: can't line up {r}");J("()=>B_.drive(1,8.5)")
                elif k=='back':
                    if X("x.s.x-5.8")<.6:J("()=>B_.drive(1,1.9)")
                    J("()=>B_.drive(-1,0,1)")
                    if X("x.k")=='back':st+=1;no(st<5,f"{w}: can't get under it");J("()=>B_.drive(1,6)")
                elif k=='tug':J("()=>{const q=B_.q();B_.G().pedal(q,1);q.x.dir=1;B_.ff(x=>x.k!=='tug',200);q.x.dir=0}")
                else:J("()=>{B_.drive(1,3.6);}")
                continue
            if k=='key':
                if wrong and not X("q.slip"):act('out')
                if not X("x.br"):act('br')
                if not X("x.ky"):act('ky')
                act('out');continue
            if ic:no(0,f'{w}: in the cab at {k}');break
            id=dict(tbr='tbr',tbo='tbr',off='tbr',hgt='hgt',look='jaw',clip='jaw',yel='lin',red='lin',lof='lin',plg='lin',legs='leg',ldn='leg',walk='leg',plate='pla',pof='pla',lts='pla',wlk='wlk')[k]
            if wrong==1 and k in('tbr','pof'):use('leg',w);wrong=2;no(X("q.slip")>=2,f'{w}: no reason given for the legs too soon')
            if not X("x.pan"):use(id,w)
            if X("x.k")!=k:continue
            if k=='tbr':act('tk' if X("x.tb") else 'kn')
            elif k in('tbo','off'):act('kn')
            elif k=='hgt':J("()=>{const q=B_.q(),x=q.x;x.hk=x.h>0?'dn':'up';B_.ff(x=>Math.abs(x.h+.1)<.06,300);x.hk=''}");fit(w+'.height');act('hok')
            elif k=='look':J("()=>{const s=B_.q().s;s.ta.set(0,0,-160);B_.ff(x=>x.sn>.5,40)}");act('j0' if X("x.jb") else 'j1')
            elif k=='clip':act('co');J("()=>{const q=B_.q();q.x.hk='pul';B_.ff(x=>!x.hk,60);q.x.hk=''}")
            elif k=='yel':
                if wrong==2:act('l.red');wrong=3
                act('l.yel');act('l.elec')
            elif k=='red':
                act('l.red')
                if X("x.roll"):fit(w+'.rolling');act('r1')
            elif k=='plg':act('l.elec')
            elif k=='lof':act('l.red');act('l.yel');act('l.elec')
            elif k in('legs','ldn'):J("()=>{const q=B_.q(),n=q.x.k==='legs'?.25:-.25;for(let i=0;i<20;i++)B_.G().wind(q,n)}");act('lh')
            elif k=='plate' and lv>2:act('p.'+str(X("x.pl.indexOf(x.reg)")))
            elif k=='lts':act('lb' if X("x.F.includes('plug')") else 'lg')
        done(w,3 if not wrong else None,2 if wrong else None)
    # a tap on the picture, where the thing really is on the screen
    def tap(js,w):
        c=J("()=>{const q=__tj.hg.cur(),x=q.x,s=q.s,S=s.S;const p=%s;return p&&(s.eye===s.ft.E?s.ft.scr(p):S.scr(...p))}"%js)
        if not c or not(0<c[0]<W and 0<c[1]<H):no(0,f'{w}: nowhere to tap {c}');return
        top=J("([a,b])=>{const e=document.elementFromPoint(a,b);return e&&(e.closest('.ftv')?'':(e.className||e.tagName)+'')}",c);no(top=='',f'{w}: covered by {top}')
        J("([a,b])=>{const q=__tj.hg.cur();__tj.hg.G[q.g].touch(q,a,b)}",c)
    def go(w):r=J("()=>B_.ff(x=>!B_.q().s.ft.way&&!B_.q().s.ft.lk)");no(r,f'{w}: walking never finished')
    def border(lv,wrong=0):
        w=f'border {lv}';open_('border',lv);fit(w+'.start');F=X("x.F");g.wait_for_timeout(300)
        def side(k):
            for _ in range(2):
                f=[q for q in F if q in(('cutl','cordl') if k=='left' else('cutr','cordr')) and q not in X("x.fd")]
                act('u.'+k);J("()=>B_.ff(x=>!B_.q().s.ft.way||!!B_.q().s.ft.way.o.slow)")
                if SH and not _:J("()=>B_.ff(()=>0,50)");fit(w+'.walk')
                for q in ([] if wrong==1 else f):
                    J("id=>{const x0=__tj.hg.cur().x.P[id][0];B_.ff(x=>Math.abs(B_.q().s.ft.x-x0)<.8&&Math.abs(Math.cos(B_.q().s.ft.a))<.3||!B_.q().s.ft.way)}",q);g.wait_for_timeout(350);tap(f"x.P['{q}']",f'{w} {q}');no(q in X("x.fd"),f'{w}: tapped {q} and nothing');fit(w+'.found')
                go(w)
                if X(f"x.dn['{k}']"):break
            no(X(f"x.dn['{k}']"),f'{w}: walked along the {k} twice and it is not ticked')
        side('left')
        use('seal',w);act('q.'+('num' if 'num' in F else 'off' if 'off' in F else 'ok') if wrong!=2 else 'q.num');
        if wrong==2:no(X("q.slip")==1 or 'num' in F,f'{w}: wrong answer about the seal not noticed');act('q.'+('num' if 'num' in F else 'off' if 'off' in F else 'ok'))
        use('und',w);J("()=>B_.ff(x=>x.dn.under,400)");no(X("x.dn.under"),f'{w}: under not ticked')
        if 'legs' in F:J("()=>{const q=B_.q();q.s.ft.see(q.x.P.legs)}");go(w);g.wait_for_timeout(300);tap("x.P.legs",w+' legs');no('legs' in X("x.fd"),f'{w}: legs not found')
        act('up');use('roof',w);
        if 'slit' in F:J("()=>{const q=B_.q();q.s.mx=Math.max(.6,Math.min(6.9,q.x.P.slit[0]+4.35))}");g.wait_for_timeout(400);tap("x.P.slit",w+' slit');no('slit' in X("x.fd"),f'{w}: slit not found');fit(w+'.slit')
        J("()=>{const q=B_.q();q.s.slide(-400,0);B_.G().tick(q,.04);q.s.slide(400,0);B_.G().tick(q,.04)}");act('up');no(X("x.dn.roof"),f'{w}: roof not ticked')
        use('lock',w)
        if 'lock' in F:tap("[.65,.78,1.16]",w+' lock')
        use('gap',w)
        if 'gap' in F:tap("[3.5,3.47,1.25]",w+' gap')
        side('right');no(X("x.al"),f"{w}: it isn't all ticked {X('x.dn')}");
        if wrong!=1:no(len(X("x.fd"))==len(F),f'{w}: found {X("x.fd")} of {F}')
        act('now')
        if wrong==1 and any(q in F for q in('cutl','cordl','cutr','cordr')):
            no(X("q.slip")>=1 and X("x.st")=='look',f'{w}: walked past it and got away with it');wrong=3
            for k in('left','right'):
                if not X(f"x.dn['{k}']"):side(k)
            if X("x.st")=='look':act('now')
        for i in range(4):
            idle();r=X("x.st")
            if r=='crd':J("()=>{const q=B_.q();q.x.hk='cord';B_.ff(x=>x.st!=='crd',80)}");fit(w+'.rec');continue
            if r in('now','in','rec') and X("q.done")is None and not X("x.over"):
                if r=='in':fit(w+'.in')
                if wrong==2 and i==0:act('a.'+str(X("x.L.findIndex(o=>!o[1])")));fit(w+'.slip')
                act('a.'+str(X("x.L.findIndex(o=>o[1])")))
                if r=='now' and not X("x.over"):J("()=>B_.ff(x=>!B_.q().s.ft.way)");g.wait_for_timeout(400)
        done(w,3 if not wrong else None,2 if wrong else None)
    # presses the pedal like a person: a bit at a time
    EASE="(a,b,n)=>{const x=__tj.hg.cur().x;for(let i=1;i<=n;i++){x.pt=a+(b-a)*i/n;B_.ff(()=>0,2)}}"
    def brake(lv,wrong=0):
        w=f'brake {lv}';open_('brake',lv);S=0;seen2=set();fx=0
        J("()=>{const o=B_.ff;B_.ff=(f,n=2500,d=.04)=>{const q=__tj.hg.cur(),G=__tj.hg.G[q.g];if(q.g!=='brake')return o(f,n,d);for(let i=0;i<n;i++){if(f(q.x,q.s))return 1;if(q.done!==undefined)return 2;G.tick(q,d);q.s.step(d)}return 0}}")
        while X("q.done")is None and S<60:
            S+=1
            g.wait_for_function("()=>{const q=__tj.hg.cur();return q.done!==undefined||!q.x.wt}",timeout=20000)
            if X("q.done")is not None:break
            k=X("x.st");fit(w+'.'+str(k))
            if k in('load','fix','sign'):
                if wrong and X("q.slip")<2:act('a.'+str(X("x.L.findIndex((o,i)=>!o[1]&&!x.nn.includes(i))")))
                fx+=k=='fix';act('a.'+str(X("x.L.findIndex(o=>o[1])")));g.wait_for_timeout(200)
            elif k=='move':r=J("()=>{const x=B_.q().x;x.go=1;const r=B_.ff(x=>x.st==='ax',1500);x.go=0;return r}");no(r==1,f"{w}: the axle never got to the rollers")
            elif k=='ax' and not X("x.mx"):
                if X("x.pk"):r=J("()=>{const x=B_.q().x;x.kp=1;const r=B_.ff(x=>x.mx,300);x.kp=0;return r}");no(r,w+': parking brake never finished')
                else:
                    no(J("()=>B_.ff(x=>x.ph>0,120)"),w+': foot off never counted')
                    if wrong==1 and not seen2:J("()=>{const x=B_.q().x;x.pt=1;B_.ff(()=>0,8)}");no(X("!!x.lk"),w+": stamped on it and the wheels didn't lock");fit(w+'.locked');J("()=>{const x=B_.q().x;x.pt=0;B_.ff(x=>!x.lk&&x.ph>0,200)}")
                    if X("x.ph")==1:J(f"()=>({EASE})(0,.5,12)");fit(w+'.half');no(J("()=>B_.ff(x=>x.ph===2,200)"),w+': held it steady and it never moved on')
                    J(f"()=>({EASE})({X('x.pt')},1,24)");no(J("()=>B_.ff(x=>x.mx||x.st!=='ax',200)"),w+': all the way down and nothing');J("()=>{B_.q().x.pt=0}")
                seen2.add(1)
            elif k=='ax':
                if X("x.pk"):act('pk');continue
                # judge it from nothing but the table on the screen
                T=J("()=>[...document.querySelectorAll('.bkr tr')].map(r=>[...r.children].map(c=>c.firstChild.textContent))");ax=T[0][0];lim=float(J("()=>document.querySelector('.bkr small').textContent").split()[1]);off=[float(v) for v in T[1][1:]];mx=[float(v) for v in T[-1][1:]];dif=abs(mx[0]-mx[1])/max(mx)*100
                sw=max((float(b.split(' to ')[1])-float(b.split(' to ')[0]))/float(b.split(' to ')[1])*100 for b in T[2][1:]) if len(T)>3 else 0
                no(not(40<sw<74) and not(25<dif<31),f'{w}: too close to call, swing {sw:.0f} difference {dif:.0f}')
                a='d' if max(off)>lim else 'o' if sw>=70 else 'ok' if dif<30 else 'l' if mx[0]<mx[1] else 'r';n0=X("q.slip")
                if wrong==2:act('j.'+('ok' if a!='ok' else 'l'));no(X("q.slip")==n0+1,w+': wrong answer not noticed');n0+=1;fit(w+'.why')
                act('j.'+a);no(X("q.slip")==n0,f'{w}: the table says {a} and the game disagrees: {T}, {X("x.F")}')
            elif k=='sheet':
                W_=26000*9.81/1000;tot=X("x.tot");pe=X("x.P[0]+x.P[1]");act('s.se.'+('ok' if tot/W_>=.5 else 'no'));act('s.pe.'+('ok' if pe/W_>=.16 else 'no'))
            else:g.wait_for_timeout(150)
        no(fx==len(X("x.F")),f'{w}: {fx} repairs for {len(X("x.F"))} faults');done(w,3 if not wrong else None,2 if wrong else None)
    GRIP="()=>{const q=B_.q();q.x.hk='grip';B_.ff(x=>!x.hd,80);q.x.hk=''}"
    def tank(lv,wrong=0):
        w=f'tank {lv}';open_('tank',lv);S=0;ev=0;w+=' '+X("x.kd");dp=0
        while X("q.done")is None and not X("x.over") and S<120:
            S+=1;idle();t=X("x.st&&x.st.t");d=X("[x.i,x.ph]");fit(w+'.'+str(t)+('q' if X("x.pan") else ''))
            if X("q.done")is not None or t is None:break
            if X("x.ph")=='ev':
                if wrong and not ev:act('a.'+str(X("x.L.findIndex(o=>!o[1])")));ev=1
                fit(w+'.trouble');act('a.'+str(X("x.L.findIndex(o=>o[1])")));g.wait_for_timeout(200);continue
            if t=='cab':
                if wrong:act('dn');no(X("q.slip")>=1,w+': got down with the engine running')
                for k in X("Object.keys(x.sw3)"):
                    if not X(f"x.sw3['{k}']"):act('sw.'+k)
                act('dn')
            elif t in('card','pick','plate') and X("x.pan"):
                if t=='pick':act('k.'+str(X("x.PO.findIndex(o=>!o.why)")))
                else:act('a.'+str(X("x.L.findIndex(o=>o[1])")))
            elif t=='num':
                for c in str(X("x.K[0].safe-x.K[0].has")):act('n.'+c)
                act('n.k')
            elif t=='put':use(X("x.sh.find(i=>!x.dn.includes(i))"),w)
            elif t=='room':
                if X("x.pan") and not X("x.hd"):
                    if X("!!x.dl&&!x.dp[x.dj]"):
                        if not dp and wrong:act('dq.'+str(X("x.dl.findIndex(v=>v!==x.K[x.dj].has)")));dp=1
                        fit(w+'.stick');act('dq.'+str(X("x.dl.indexOf(x.K[x.dj].has)")));continue
                    if J("()=>!!document.querySelector('[data-tj=\"hga:dd\"]')"):fit(w+'.stick');act('dd');g.wait_for_timeout(200);continue
                    # every way of sharing it out, and take the one that leaves least behind
                    Q=X("({C:x.C.map(c=>[c.pr,c.v]),K:x.K.map(k=>[k.pr,k.safe-k.has])})");best=[9,None]
                    def go_(i,R,L):
                        if i==len(Q['C']):
                            n=L.count(-1)
                            if n<best[0]:best[0]=n;best[1]=L[:]
                            return
                        p,v=Q['C'][i];O=[j for j,k in enumerate(Q['K']) if k[0]==p and R[j]>=v]
                        for j in O:R[j]-=v;go_(i+1,R,L+[j]);R[j]+=v
                        if not O:go_(i+1,R,L+[-1])
                    go_(0,[k[1] for k in Q['K']],[])
                    for j in best[1]:act(f'r.{j}');g.wait_for_timeout(60)
                    no(best[0]==X("x.C.filter(c=>c.to<0).length"),w+': rooms')
                elif X("x.nd.some(j=>!x.dp[j])"):
                    use('p'+str(X("x.nd.find(j=>!x.dp[j])")),w);J(GRIP)
                else:g.wait_for_timeout(150)
            elif t=='which':
                if wrong and not ev:use('p'+str(X("(x.C[0].to+1)%x.pts.length")),w);ev=1;no(X("q.slip")>0,w+': wrong tank not noticed')
                use('p'+str(X("x.C[0].to")),w)
            elif t in('on','off','spot'):
                q=X("x.q&&x.q.length&&x.q")
                if not q:g.wait_for_timeout(150);continue
                if wrong and S%7==0:use(X("x.sh.find(i=>!x.q.includes(i)&&!x.dn.includes(i))"),w)
                i='oe' if 'oe' in q and X("x.st.on") else [z for z in q if z!='oe' or len(q)==1][0] if X("x.st.free") else q[0];use(i,w);J(GRIP);g.wait_for_timeout(120)
            elif t=='flow':
                if not X("x.ph"):use('o'+str(X("x.C[x.st.c].i")),w);J(GRIP);fit(w+'.flowing')
                elif X("x.ph")=='flow':
                    r=J("()=>B_.ff(x=>x.ph!=='flow'||x.ev&&x.ew>2.8,1500)");
                    if X("!!x.ev"):
                        if SH:J("()=>{const q=B_.q(),s=q.s,f=s.ft,p=s.car&&q.x.ev==='car'?s.car.position:s.sm&&q.x.ev==='smoke'?s.sm.position:null;if(p)f.see([p.x,1,p.z]);for(let i=0;i<60;i++)B_.G().tick(q,.04)}")
                        fit(w+'.event '+X("x.ev"));act('v')
                else:g.wait_for_timeout(150)
            elif t in('caps','walk'):
                if wrong and ev<5 and X("x.q.length"):ev=5;use('cab',w)
                if X("x.q.length"):use(X("x.q[0]"),w);J(GRIP)
                else:use('cab',w)
            if d==X("[x.i,x.ph]") and S>100:no(0,f'{w}: stuck at {t}');break
        done(w,3 if not wrong else None,2 if wrong else None)
    def spill(lv,wrong=0):
        w=f'spill {lv}';open_('spill',lv);S=0;e=set();w+=' '+X("x.q.id")
        def bad1(k):
            r=wrong and k not in e;e.add(k);return r
        while X("q.done")is None and not X("x.over") and S<60:
            S+=1
            try:g.wait_for_function("()=>{const q=__tj.hg.cur();return q.done!==undefined||!q.x.wt}",timeout=20000)
            except Exception:no(0,w+': waiting too long');break
            if X("q.done")is not None or X("x.over"):break
            k=X("x.st");fit(w+'.'+k)
            if k=='eng':
                if bad1(k):act('ring');no(X("q.slip")==1,w+': rang before making it safe and nothing said')
                for z in('brk','eng','bat'):
                    if not X(f"x.sw.{z}"):act('sw.'+z)
                act('ring')
            elif k=='vest':
                for z in('vst','doc','msk'):
                    if not X(f"x.sw.{z}"):act('sw.'+z)
                act('dn')
            elif k=='call' or k in('go','doc') and X("x.pan"):
                if bad1(k):act('a.'+str(X("x.L.findIndex(o=>!o[1])")));fit(w+'.slip')
                act('a.'+str(X("x.L.findIndex(o=>o[1])")))
            elif k=='sgn':
                if bad1(k):use('sm',w)
                a=X("x.sgo.includes(-1)&&x.sh.includes('sl')?'sl':'sr'");use(a,w)
            elif k=='ppl':
                i=X("x.sh[0]")
                if not i:g.wait_for_timeout(150);continue
                use(i,w)
                if X("x.pan"):
                    if bad1(k):act('w.'+str(X("x.wy.findIndex(q=>q[1]!==x.up)")))
                    act('w.'+str(X("x.wy.findIndex(q=>q[1]===x.up)")))
            elif k=='go':J("()=>B_.ff(x=>x.pan,300)")
            elif k=='drain':
                i=X("x.items.includes('seal')?'seal':x.items[0]")
                if not i:g.wait_for_timeout(150);continue
                if bad1(k):act('h.sand');use('seal',w)
                act('h.'+i) if X("x.held")!=i else None;use(i,w)
            elif k=='fire':
                J("()=>B_.ff(x=>!B_.q().s.ft.way&&!B_.q().s.ft.lk,300)");fit(w+'.fire');r=J("()=>{const q=B_.q();q.x.hk='ext';const r=B_.ff(x=>!x.f,200);q.x.hk='';return r}");no(r==1,w+': aimed at the bottom of it and it never went out');fit(w+'.out')
            elif k=='doc':
                if X("x.sh.length"):use('ff',w)
                else:J("()=>B_.ff(x=>x.sh.length||x.pan,60)");g.wait_for_timeout(250)
        done(w,3 if not wrong else None,2 if wrong else None)
    F=dict(couple=couple,border=border,brake=brake,tank=tank,spill=spill)
    for r in range(N):
        for k in F:
            if k in ONLY:
                for lv in LV:F[k](lv)
    if 'badly' in ONLY:
        for k in F:
            if k in ONLY or len(ONLY)==1:F[k](2,1);F[k](4,2 if k!='couple' else 1)
    for e in sorted(set(er)):no(0,'error: '+e)
    print(f'{tag}: {nt[0]} checks,','ALL PASS' if not bad else f'BAD {len(bad)}');b.close()
