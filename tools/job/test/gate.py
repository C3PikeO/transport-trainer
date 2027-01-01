# One new thing at a time, clear prices, and hands-on jobs at the gate: python3 tools/job/test/gate.py W H tag [shots]. GL=1 plays it in 3D (slow). ONLY=open,bub,fix,job. Needs http.server on 8811.
import sys,json,os
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];SH=len(sys.argv)>4;GL=os.environ.get('GL');ONLY=(os.environ.get('ONLY') or 'open,bub,fix,job,yj').split(',');bad=[]
FD=dict(gv=2,bd=dict(ws=1,load=1,tac=1,back=1,lot=1,sign=1,safe=1),v=2,b=52000,tot=90000,stg=3,own=['03','09','02','04','07','05','12'],dr=['ron','imran','kyle','shaz','bev','dean','gary'],l={'03':6,'09':4,'02':2},tier=1,qn=14,ng=14,nm='Hussey',co=0,g=3,stars=31,oc=14,n=dict(up=9,q=4,ok=4,tb=1,sh=14,ld=40,jb=6,ws=2,crs=1))
def no(c,t):
    if not c:bad.append(t);print('  BAD',t)
FIT='''()=>{const o=[],P=document.querySelector('#tjpan .qkc');if(!P)return[];P.querySelectorAll('button,b,h2,p,small').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width)return;if(r.left<-1||r.right>innerWidth+1)o.push('off the side: '+e.textContent.slice(0,30));if(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline')o.push('cut off: '+e.textContent.slice(0,30))});return o}'''
with sync_playwright() as p:
    b=p.chromium.launch(args='--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist'.split() if GL else [])
    def page(fd):
        c=b.new_context(viewport={'width':W,'height':H},has_touch=W<900,device_scale_factor=2 if W<900 and SH else 1);g=c.new_page();g.on('pageerror',lambda e:no(0,'page error '+str(e)[:200]))
        g.add_init_script("localStorage.tt_job_snd='0';"+("" if GL else "localStorage.tt_job_no3d='1';")+("if(!localStorage.tt_job_firm)localStorage.tt_job_firm=JSON.stringify(Object.assign(%s,{t:Date.now()}));"%json.dumps(fd) if fd else ""))
        g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(8000 if GL else 1300);return c,g,g.evaluate
    def shot(g,k):
        if SH:g.wait_for_timeout(1600 if GL else 250);g.screenshot(path=f'/tmp/rv/s/{tag}_{k}.png')
    KEYS="()=>[...document.querySelectorAll('#tj [data-tj]')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&getComputedStyle(e).visibility!=='hidden'}).map(e=>e.dataset.tj.split(':')[0])"
    if 'open' in ONLY:
        c,g,J=page(None);k=J(KEYS);no(set(k)<={'fkstart','leave'},f'first page shows more than Start: {k}')
        seen=[];n0=[]
        for sh in range(1,14):
            J("sh=>{const F=__tj.FD;F.nm='T';F.qn=F.n.sh=sh;F.ng=sh;if(sh>1)F.n.up=1;if(sh>2){F.n.jb=1}F.g=Math.min(6,sh>3?3:sh-1);__tj.tjPaint()}",sh);g.wait_for_timeout(120);k=set(J(KEYS));n0.append(len(k));new=J("()=>[...document.querySelectorAll('#tj [data-new]')].map(e=>e.dataset.new)");no(len(new)<=1,f'shift {sh}: {new} all marked New at once');seen+=[x for x in new if x not in seen]
            if sh in(1,3,6,9):shot(g,f'open{sh}')
            if new:no(J("()=>{const e=document.querySelector('#tj [data-new]'),r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth}"),'New mark off the screen');J("()=>{const e=document.querySelector('#tj [data-new]');(e.matches('button')?e:e.querySelector('button')||e).dispatchEvent(new MouseEvent('click',{bubbles:true}))}");g.wait_for_timeout(60);J("()=>{__tj.TJ.ui.over='';const x=document.querySelector('#tjsch');if(__tj.sch.S())__tj.sch.set(null);__tj.TJ.ui.q=null;if(__tj.FD.cx)__tj.FD.cx.on='';__tj.tjPaint()}")
        print('  opened in this order:',seen,'things on the page:',n0);all_=J("()=>__tj.op.L.every(x=>x[0]==='courses'||__tj.op.has(x[0]))");no(all_,'not everything opened after 13 shifts: '+str(J("()=>__tj.op.L.map(x=>x[0]).filter(k=>!__tj.op.has(k))")));no(n0[0]<=(8 if W<1000 else 10),f'{n0[0]} things after the first shift')
        g.reload();g.wait_for_timeout(1300);no(J("()=>__tj.op.has('pk')"),'forgotten after a reload');c.close()
        # firms from before this keep what they had
        for q,want in(({'stg':2,'sh':3},1),({'stg':1,'sh':12},1),({'stg':1,'sh':2},0)):
            f=json.loads(json.dumps(FD));f['stg']=q['stg'];f['qn']=f['ng']=f['n']['sh']=q['sh'];c,g,J=page(f);no(J("()=>__tj.op.has('all')")==bool(want),f'old firm {q}');no(J("()=>['desk','go','ask','pot','train'].every(__tj.op.has)"),f'old firm {q} lost something it had used');c.close()
    if 'bub' in ONLY and GL:
        for own in(1,3,5,9):
            f=json.loads(json.dumps(FD));O=['03','09','02','04','07','05','12','08','11'];f['own']=O[:own];f['dr']=f['dr'][:own];f['stg']=1 if own<3 else 3;c,g,J=page(f)
            J("()=>{__tj.pk.spawn('rare');__tj.FX.vis={n:'Traffic Commissioner',f:'priya',q:__tj.Q[0]};__tj.FX.last=0;document.querySelector('#tj');__tj.fm.fmTick()}");g.wait_for_timeout(2500)
            r=J('''()=>{const v=[...document.querySelectorAll('#tjroom .yt.up')].filter(e=>getComputedStyle(e).visibility!=='hidden').map(e=>[e.innerText.replace(/\\n/g,' '),e.getBoundingClientRect()]),B=[...document.querySelectorAll('.yvs .yvis,.ylf .ylb')].map(e=>[e.innerText.replace(/\\n/g,' '),e.getBoundingClientRect()]),o=[];for(const[a,p]of v)for(const[c,q]of B){const x=Math.min(p.right,q.right)-Math.max(p.left,q.left),y=Math.min(p.bottom,q.bottom)-Math.max(p.top,q.top);if(x>2&&y>2)o.push(c+' covers '+a+' by '+Math.round(x)+' px')}return[v.length,B.length,o]}''');no(r[1]>=3 or own<3,'bubbles missing');no(not r[2],f'{own} lorries: {r[2]}');print('  bubbles',own,'lorries:',r[0],'prices,',r[1],'bubbles');shot(g,f'bub{own}');c.close()
    if {'fix','job','yj'}&set(ONLY):
        c,g,J=page(FD);cur=lambda k:J('()=>{const g=__tj.hg.cur();return g?%s:null}'%k)
        def mid(s,i=0):
            r=None
            for _ in range(40):
                r=g.locator(s).nth(i).bounding_box(timeout=8000)
                if r:break
                g.wait_for_timeout(50)
            return r['x']+r['width']/2,r['y']+r['height']/2
        def tap(s,i=0):x,y=mid(s,i);g.mouse.click(x,y);g.wait_for_timeout(60)
        def hold():
            g.wait_for_selector('#tjhg .hgh:not(:disabled)',timeout=9000);x,y=mid('#tjhg .hgh');g.mouse.move(x,y);g.mouse.down()
            for _ in range(900):
                q=J('()=>{const h=__tj.hg.cur().hold;return[h.p,h.c,h.w]}')
                if q[0]>=q[1]-q[2]*.32:break
            g.mouse.up();g.wait_for_timeout(60)
        def play(): # finishes whatever small job is open
            for _ in range(200):
                if cur('g.done')is not None:return True
                g.wait_for_timeout(300 if GL else 60);k=cur('g.g')
                if k=='load':
                    ph=cur('g.x.ph')
                    if ph==1:
                        for r,n in cur('g.x.R.map(q=>[q.r,__tj.hg.need(q.w,g.x)-(g.x.S[q.r]||0)])'):
                            for _ in range(n):tap(f'#tjhg [data-tj="hga:r{r}"]')
                        if not cur('g.x.cr'):tap('#tjhg [data-tj="hga:x"]')
                        shot(g,'strap');tap('#tjhg [data-tj="hga:tight"]')
                    elif ph==2 and J("()=>!!document.querySelector('#tjhg .hgh:not(:disabled)')"):hold()
                    continue
                z,ok,m=cur('[g.x.cur,g.x.j&&g.x.j.ok,g.x.m]')
                if not z or ok:continue
                if z=='lamp':
                    if cur('g.x.busy'):continue
                    i,bd,s=cur('[g.x.i,g.x.bad,g.x.bs]')
                    if i<3:tap('#tjhg .wsq',s) if i==bd else tap('#tjhg [data-tj="hga:fine"]')
                elif z=='swap':tap(f'#tjhg [data-tj="hga:o{cur("g.x.O.findIndex(o=>o[1]===1)")}"]')
                elif m=='prep':tap(f'#tjhg [data-tj="hga:t{cur("g.x.ti")}"]')
                elif m=='off':
                    g.wait_for_timeout(1100 if GL else 60)
                    for i in range(10):
                        if cur(f'g.x.N[{i}]'):tap('#tjhg .wnt',i)
                elif m=='pick':tap(f'#tjhg [data-tj="hga:y{cur("g.x.Y.findIndex(o=>!o.w)")}"]')
                elif m=='on':
                    g.wait_for_timeout(1100 if GL else 60);shot(g,'nuts')
                    for i in[0,5,1,6,2,7,3,8,4,9]:
                        if cur('g.x.m')=='on':tap('#tjhg .wnt',i)
                elif m=='tq' and J("()=>!!document.querySelector('#tjhg .hgh:not(:disabled)')"):hold()
            return False
        START='''([v,k,t])=>{const T=__tj;if(T.hg.cur())T.hg.shut();T.TJ.ui.q=null;const L=T.qk.deal(12);const c=L[0];c.v=v;c.kd='';c.k='dean';c.rig=['03','09','12'].includes(v);c.dy=-1;const x=T.qk.QKC.find(x=>x.k===k);let z;for(let i=0;i<400;i++){z=x.bad({a:!c.rig,kd:{'03':'box','09':'box','12':'flat','07':'fridge','05':'cont'}[v]||'curt',v,n:12});if(!t||z[0].startsWith(t))break}c.f=[{k:'rest',t:'11 h'},{k,t:z[0],bad:1,why:z[1],out:z[2]}];c.b=1;c.a=null;T.qk.open({kind:'gate',g:13,L:[c,...L.slice(1)],st:'go'});return z[0]}'''
        if 'fix' in ONLY:
            for v,k,t,want in[z for z in[('03','walk','Tyre cut','cut'),('02','walk','2 wheel','nut'),('07','walk','Rear light','lamp'),('02','walk','Curtain','tear'),('09','strap','','strap'),('12','strap','','strap'),('04','strap','','strap'),('05','insp','','insp'),('09','wt','','wt'),('07','wt','',''),('05','strap','',''),('03','walk','Fuel cap',''),('03','lic','','')] if not os.environ.get('V') or z[0]+z[3] in os.environ['V'].split(',')]:
                f=J(START,[v,k,t]);g.wait_for_timeout(1500 if GL else 200);no(not J("()=>document.querySelector('.qkfx')"),'offered before the answer');J("()=>document.querySelector('[data-tj=\"fkbad:1\"]').click()");g.wait_for_timeout(250);got=J("()=>__tj.fx.can(__tj.qk.Q().L[0])||''");no(got==want,f'{v} {f}: offers "{got}", should be "{want}"');no(J("()=>!!document.querySelector('.qkfx')")==bool(want),f'{v} {f}: button')
                e=J(FIT);no(not e,f'card {v} {k}: {e}')
                if not want:continue
                g.wait_for_timeout(450);r=J("()=>{const n=document.querySelector('[data-tj=fknext]').getBoundingClientRect();return n.bottom<=innerHeight+1}");no(r,f'{v} {k}: Next is off the screen');shot(g,f'offer_{v}{want}');tap('.qkfx');g.wait_for_timeout(1500 if GL else 300);no(cur('g.g')is not None,'job did not open')
                if want in('insp','wt'):shot(g,f'full_{want}');J("()=>__tj.hg.end([['a',1],['b',1],['c',1]],'')")
                else:
                    shot(g,f'go_{v}{want}')
                    if want=='cut':J("()=>__tj.hg.shut()");g.wait_for_timeout(200);no(J("()=>!!document.querySelector('.qkfx')"),'left the job: it should still be there');tap('.qkfx');g.wait_for_timeout(1500 if GL else 300)
                    no(play(),f'{v} {want}: never finished')
                b0=J('()=>__tj.qk.Q().m');shot(g,f'end_{v}{want}');no(cur('g.done')==3,f'{v} {want}: {cur("g.done")} stars without a slip');tap('#tjhg footer [data-tj=hgx]');g.wait_for_timeout(300);no(cur('1')is None,'did not close');s=J("()=>{const c=__tj.qk.Q().L[0];return[c.fxd,c.fxl,document.querySelector('#tjpan .qkv b').innerText,!!document.querySelector('.qkfx')]}");no(s[0]==3 and s[1]==1 and 'on the way' in s[2] and not s[3],f'{v} {want}: back at the gate {s}');shot(g,f'back_{v}{want}');no(not J(FIT),str(J(FIT)));g.wait_for_timeout(450);tap('[data-tj=fknext]');no(J('()=>__tj.qk.Q().i')==1,'Next');print('  fixed',v,want)
        if 'job' in ONLY:
            for n in range(3):
                J("([n])=>{const T=__tj;if(T.hg.cur())T.hg.shut();T.TJ.ui.q=null;T.FD.hjn=n;const L=T.qk.deal(13);T.qk.open({kind:'gate',g:14,L,st:'go'});const q=T.qk.Q(),i=Math.ceil(L.length/2)-1;L.forEach((c,j)=>{if(j<i)c.a=c.b<0?'go':c.b});q.i=i;T.tjPaint();const c=L[i];if(c.b<0)T.qk.go();else T.qk.bad(c.b)}",[n]);g.wait_for_timeout(600);J("()=>{__tj.qk.Q().fxn=0;__tj.qk.next()}");g.wait_for_timeout(300);no(J('()=>__tj.qk.Q().st')=='job','no job between two drivers');shot(g,f'job{n}');no(not J(FIT),str(J(FIT)))
                if n==2:i0=J('()=>__tj.qk.Q().i');tap('.qkc [data-tj=fknext]');no(J('()=>__tj.qk.Q().i')==i0+1,'leave it to Mick')
                else:
                    tap('[data-tj=fkjob]');g.wait_for_timeout(1500 if GL else 300);k=cur('g.g');no(k is not None,'job did not open');J("()=>__tj.hg.end([['a',1],['b',1],['c',0,'x']],'')");g.wait_for_timeout(200);tap('#tjhg footer [data-tj=hgx]');g.wait_for_timeout(300);no(J("()=>__tj.qk.Q().job.fxd")==2,'stars lost');shot(g,f'job{n}done');g.wait_for_timeout(450);tap('.qkc [data-tj=fknext]');no(J('()=>__tj.qk.Q().st')!='job','stuck on the job');print('  between drivers:',k)
        if 'yj' in ONLY:
            # the yard: open gateway, kerbs where they're drawn
            r=J("()=>{const H=__tj.hg,P=Math.PI/2,h=(x,y,a)=>H.hit({x,y,h:a===undefined?P:a,t:a===undefined?P:a},'rig',[],1);return[h(8,14),h(8,19),h(8,23),h(3,19),h(1.2,12),h(-.2,12),h(8,2.5),h(8,29,0),h(8,30)]}");no(r==[0,0,0,1,0,1,1,0,3],'the yard edge is wrong '+str(r))
            # looking for faults: the question mark shows where, twice rings it; asking costs a star only the second time
            J("()=>{__tj.TJ.ui.q=null;__tj.TJ.ui.over='';__tj.hg.open('ws',5)}");g.wait_for_timeout(2500 if GL else 300);tap('#tjhg [data-tj="hga:q"]');g.wait_for_timeout(1200 if GL else 200);no(cur('g.x.help')==1,'? does nothing')
            if GL:
                z=cur('g.s.zm');no(z>1,'? should go close');tap('#tjhg [data-tj="hga:zo"]');no(cur('g.s.zm')<z,'zoom out');tap('#tjhg [data-tj="hga:zi"]');tap('#tjhg [data-tj="hga:q"]');g.wait_for_timeout(900);shot(g,'ask')
            else:tap('#tjhg [data-tj="hga:q"]');g.wait_for_timeout(700)
            no(J("()=>!!document.querySelector('#tjhg .wsf.hint')"),'the second ? should ring it');i=cur('g.x.hq');tap('#tjhg .wsf',i);no(cur(f'g.x.F[{i}].f')==1,'could not tap it after ?');no(cur('g.x.help')==1,'asking twice about one fault counts once');J('()=>__tj.hg.shut()')
            # jobs from your own yard
            J("()=>{__tj.TJ.ui.q=null;const F=__tj.FD;F.yj=[];F.yjk={};F.fr={};__tj.yj.deal();__tj.tjPaint()}");no(J("()=>new Set(__tj.FD.yj.map(j=>j.k)).size")==3,'3 different ones');done=[]
            for n in range(16):
                if n>5 and set(done)>={'ws','load','back','lot','tac'}:break
                J("()=>{__tj.TJ.ui.ht='j';__tj.fmClick('fhands')}");g.wait_for_timeout(200)
                if n==0:shot(g,'yj');no(not J("()=>[...document.querySelectorAll('#tjover .yjb')].some(e=>{const r=e.getBoundingClientRect();return r.left<0||r.right>innerWidth||e.scrollWidth>e.clientWidth+2})"),'yard jobs do not fit')
                j=J("()=>Object.assign({},__tj.FD.yj[0])");w=J("()=>document.querySelector('#tjover .yjb b').innerText");no(not j.get('v') or j['v'] in w,'names the lorry');oc=J('()=>__tj.FD.oc');tap('#tjover [data-tj="fhj:0"]');g.wait_for_timeout(1500 if GL else 250);no(cur('g.g')==j['k'],'opens the job')
                if n==1:
                    J("()=>__tj.hg.end([['a',1],['b',0,'x'],['c',0,'x']],'')");g.wait_for_timeout(200)
                    no(J("()=>__tj.FD.yj.length")==2,'one go each: it should be off the list however it went');no(not J("()=>!!document.querySelector('#tjhg footer [data-tj=hgr]')"),'no second go');no(J("k=>__tj.yj.want(k)",j['k'])==-1 or j['k'] in J("()=>__tj.FD.yj.map(x=>x.k)"),'the same one again before another shift')
                if cur('g.done')is None:J("()=>__tj.hg.end([['a',1],['b',1],['c',1]],'')")
                g.wait_for_timeout(250);shot(g,'yjend') if n==0 else 0;no(J("()=>!!document.querySelector('.hgfc')"),'says what it did');no(J("()=>__tj.FD.yj.every(x=>x!==0)&&__tj.FD.yj.length")==2,f'{j}: should be off the list');no(J('()=>__tj.FD.oc')<=oc,'score');
                if n!=1 and j.get('v') and j['k'] in('ws','load'):no(J("v=>__tj.FD.fr[v]>__tj.FD.qn",j['v']),j['k']+': the lorry should earn more')
                tap('#tjhg footer [data-tj=hgx]');g.wait_for_timeout(200);J('()=>{__tj.yj.deal()}');done+=[j['k']]
            print('  yard jobs done:',done);no(set(done)>={'ws','load','back','lot','tac'},'not every kind came up: '+str(done))
        c.close()
    b.close()
print(tag,W,H,'FAILED %d'%len(bad) if bad else 'all fine');print('\n'.join(dict.fromkeys(bad)))
