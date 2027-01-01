# Hands-on jobs, the cash box, surprises and rare lorries: python3 tools/job/test/hands.py W H tag [shots]. Needs http.server on 8811.
# Plays all five games with real taps, drags and holds, well and badly, at many levels; checks nothing spills off the screen; checks the rules on their own.
import re,sys,json,random,time,os
GL=os.environ.get('GL');ONLY=(os.environ.get('ONLY') or 'pot,rules,load,ws,lot,tac,back,sign,safe,keys,badly,lesson,rare').split(',')
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];SH=len(sys.argv)>4;bad=[];random.seed(4)
FD=dict(v=2,b=52000,tot=90000,stg=2,own=['03','09','02'],dr=['ron','imran','kyle'],l={'03':6,'09':4,'02':2},tier=1,qn=12,ng=12,nm='Hussey',co=0,g=3,stars=31,oc=14,n=dict(up=9,q=4,ok=4,tb=1,sh=12,ld=40,jb=6,ws=2,crs=1))
def no(c,t):
    if not c:bad.append(t);print('  BAD',t)
with sync_playwright() as p:
    b=p.chromium.launch(args='--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist'.split() if GL else []);c=b.new_context(viewport={'width':W,'height':H},has_touch=W<900);g=c.new_page();g.on('pageerror',lambda e:no(0,'page error '+str(e)))
    g.add_init_script("if(!localStorage.tt_job_firm){localStorage.tt_job_snd='0';"+("" if GL else "localStorage.tt_job_no3d='1';")+"localStorage.tt_job_firm=JSON.stringify(Object.assign(%s,{t:Date.now()-72e5}))}"%json.dumps(FD))
    g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(8000 if GL else 1300)
    J=g.evaluate;hg=lambda k='':J('()=>{const g=__tj.hg.cur();return g?%s:null}'%(k or 'g.done'))
    def shot(k):
        if SH:g.wait_for_timeout(1500 if GL else 250);g.screenshot(path=f'/tmp/rv/s/{tag}_{k}.png')
    def settle():
        if GL:g.wait_for_timeout(900)
    def fit(k): # nothing off the side or bottom, no text cut off
        r=J('''()=>{const R=document.querySelector('#tjhg');if(!R)return[];const B=R.getBoundingClientRect(),o=[];R.querySelectorAll('button,p,b,h2,h3,span,small,li').forEach(e=>{if(e.closest('.wsv,.wsw,.hob,.hls,.ws3,.whn')&&!e.closest('.hlr,.hlst span'))return;const r=e.getBoundingClientRect();if(!r.width||!r.height||getComputedStyle(e).visibility==='hidden')return;if(r.left<B.left-2||r.right>B.right+2)o.push('side '+e.className+' '+e.textContent.slice(0,40));if(!e.closest('.hgend,.ht,.wsm,.wsj')&&r.bottom>B.bottom+2)o.push('below '+e.className+' '+e.textContent.slice(0,40));if(e.tagName==='BUTTON'&&e.textContent&&e.scrollWidth>e.clientWidth+3&&!e.closest('.wsh,.wsc'))o.push('cut '+e.textContent.slice(0,40))});return o.slice(0,5)}''')
        for t in r:no(0,f'{k}: {t}')
    def mid(sel,i=0):
        r=None
        for _ in range(20):
            r=g.locator(sel).nth(i).bounding_box(timeout=8000)
            if r:break
            g.wait_for_timeout(50)
        return r['x']+r['width']/2,r['y']+r['height']/2
    def tap(sel,i=0): x,y=mid(sel,i);g.mouse.click(x,y)
    def hold(good=True): # press the big button until the bar is in the green
        g.wait_for_selector('#tjhg .hgh:not(:disabled)');x,y=mid('#tjhg .hgh');g.mouse.move(x,y);g.mouse.down();t=time.time()
        while time.time()-t<6:
            q=J('()=>{const h=__tj.hg.cur().hold;return[h.p,h.c,h.w]}')
            if q[0]>=(q[1]-q[2]*.32 if good else .12):break
        g.mouse.up();g.wait_for_timeout(60)
    def waitfor(js,ms=6000,t=''):
        try:g.wait_for_function(js,timeout=ms);return True
        except Exception:no(0,'waited too long: '+(t or js)[:90]);return False
    def end(k,want=None):
        if not waitfor('()=>{const g=__tj.hg.cur();return g&&g.done!==undefined}',9000,k+' never finished'):shot('stuck');return 0
        g.wait_for_timeout(120);n=hg();fit(k+' end');
        if want:no(n>=want,f'{k}: {n} stars, wanted {want}')
        return n
    # ---- the cash box
    no(J('()=>TJ_over()') if False else g.locator('.potb').count()==1,'the box should open after 2 hours away');shot('pot');b0=J('()=>__tj.FD.b');n=J('()=>Math.floor(__tj.FD.pot.b)');no(n==1000,'full box should hold 1000, holds '+str(n))
    tap('[data-tj=fpotc]');g.wait_for_timeout(150);no(J('()=>__tj.FD.b')>=b0+1000,'not paid in');no(J('()=>__tj.FD.pot.b')<20,'box not emptied');tap('[data-tj=fpotu]');no(J('()=>__tj.pot.cap()')==2500,'upgrade');g.keyboard.press('Escape')
    # a full box stops the lorries' own money, but not what you're paid for doing something
    T="()=>{const T=__tj,F=T.FD;T.TJ.ui.over='';for(const v of F.own){const c=T.pot.at(v);c.off=0;c.gone=0;c.p=1e3-1e3+c.T}T.FX.last=Date.now()-400;const b=F.b;T.fm.fmTick();return F.b-b}"
    J('()=>{__tj.FX.vis=0;__tj.FX.tb=0;__tj.FD.pot.b=0}');J('()=>{__tj.FD.b=1e12}');no(J(T)==0,'a full bank should stop them as well');J('()=>{__tj.FD.b=100}');no(J(T)>0,'lorries should earn while there is room in the box');J('()=>{__tj.FD.pot.b=__tj.pot.cap()}');no(J(T)==0,'lorries still earn with the box full');no(('£0 a minute' if W>350 else 'Box full') in J("()=>document.querySelector('#tjhud .ycash').innerText"),'the bank should say it has stopped');no(J("()=>{const b=__tj.FD.b;__tj.fm.fmPay(50,'');return __tj.FD.b-b}")==50,'jobs still pay');fit('full');shot('potfull');tap('#tjhud .ycash');g.wait_for_timeout(200);shot('potfull2');no('earn nothing more' in J("()=>document.querySelector('.potb').innerText"),'says why');tap('[data-tj=fpotc]');J("()=>__tj.fmClick('fover')");no(J(T)>0,'emptying it starts them again');J('()=>{__tj.FD.pot.b=0}')
    J('()=>{__tj.FD.pot.t=Date.now()-60000}');r=J('()=>[__tj.pot.fill(),__tj.pot.rate()]');no(abs(r[0]-r[1]*60)<r[1]*(9 if GL else 3)+3,'fills at its rate '+str(r));J('()=>{__tj.FD.pot.t=Date.now()+9e6}');no(J('()=>__tj.pot.fill()')>=r[0]-1,'a clock that goes back must not empty it')
    # ---- the rules, on their own
    r=J('''()=>{const H=__tj.hg,o=[];let easy=0,N=0;for(let lv=1;lv<=16;lv++)for(let i=0;i<14;i++){const P=H.gen(lv),s=H.solve(P);if(!s){o.push('no answer at level '+lv);continue}
      let f=5400,t=11000,l=0;s.forEach(p=>{f+=p.w*(6.4-(2+1.2*p.r))/6.4;t+=p.w;l+=p.c?p.w:-p.w});if(f>8005||t-f>19005||f<t*.25-5||Math.abs(l)>1000)o.push('answer is not legal '+[f,t,l]);if(t>26000)o.push('over 26 tonnes: '+t);for(const c of[0,1]){const C=s.filter(p=>p.c===c).sort((a,b)=>a.r-b.r);C.forEach((p,i)=>{if(p.r!==i)o.push('gap');if(i&&C[i-1].d<p.d)o.push('order')})}
      const x={mat:0,st:[400,1200]};const m={};s.forEach(p=>m[p.r]=(m[p.r]||0)+p.w);for(const r in m){const n=H.need(m[r],x);if(n>4)o.push('needs '+n+' straps')}}
      for(let i=0;i<300;i++){const w=H.ws(1+i%8);const k=w.F.map(f=>f.k);if(new Set(k).size!==k.length)o.push('same fault twice');const wh=w.F.filter(f=>f.p.length===3).map(f=>f.p[2]);if(new Set(wh).size!==wh.length)o.push('two faults on one wheel')}
      for(const q of H.HTQ)if(!'dwar'.includes(q[1])||!q[2])o.push('mode '+q[0]);
      for(let lv=1;lv<=24;lv++){const L=H.lv(lv);if(H.hit(L.s,L.k,L.O))o.push('starts in a hit '+lv)}
      for(const k in H.L)if(!__tj.lrn.QL[H.L[k]])o.push('no lesson '+k);return o}''')
    for t in dict.fromkeys(r):no(0,t)
    # ---- one game each
    def ws(lv,good=True,o='null'):
        J(f"()=>__tj.hg.open('ws',{lv},{o})");g.wait_for_timeout(250);fit('ws look');shot(f'ws{lv}a')
        if not good:
            x,y=mid('#tjhg .ws3' if GL else '#tjhg .wsv');[g.mouse.click(x+random.randint(-90,90),y-60) for _ in range(6)]
        for i in range(hg('g.x.F.length')):
            if hg(f'g.x.F[{i}].f'):continue
            J(f"()=>{{const s=__tj.hg.cur().s;if(s)s.see({i});else document.querySelectorAll('#tjhg .wsf')[{i}].scrollIntoView({{inline:'center',block:'nearest'}})}}");g.wait_for_timeout(1500 if GL else 60);tap('#tjhg .wsf',i);g.wait_for_timeout(60)
        no(hg('g.x.F.every(f=>f.f)'),'ws: a fault could not be tapped '+str(hg('g.x.F.map(f=>f.k+(f.f?1:0))')))
        waitfor("()=>document.querySelector('#tjhg [data-tj=\"hga:next\"]')");fit('ws card');shot(f'ws{lv}b');tap('#tjhg [data-tj="hga:next"]');guard=0;mp=0;seen=set()
        while hg() is None and guard<400:
            guard+=1;g.wait_for_timeout(70);cur,j=hg('[g.x.cur,g.x.j&&g.x.j.ok]') or (None,1)
            if cur=='sign':
                k=hg('g.x.O&&!g.x.fin?g.x.O.findIndex(o=>o[1]):-1')
                if k is not None and k>=0:
                    fit('ws sign');shot('ws_sign');tap(f'#tjhg [data-tj="hga:s{k if good else (k+1)%3}"]');break
                continue
            if j:continue
            if cur and cur not in seen:seen.add(cur);fit('ws '+cur);shot('ws_'+cur)
            if GL:g.wait_for_timeout(700)
            if cur in('mud','rust') and GL:
                if hg('g.x.j.dn'):continue
                g.wait_for_timeout(1500);r=J("()=>{const s=__tj.hg.cur().s,m=s.md.b,a=s.S.scr(m[0]+s.ox,m[3],1.27),b=s.S.scr(m[1]+s.ox,m[2],1.27);return[a[0],a[1],b[0],b[1]]}");y=r[1]+8;g.mouse.move(max(4,r[0]),y);g.mouse.down();d=0
                while y<r[3] and not hg('g.x.j.dn'):
                    x=min(W-4,r[2]) if d%2==0 else max(4,r[0]);g.mouse.move(x,y,steps=6);y+=20;g.mouse.move(x,y);d+=1
                    if d==6:shot('ws_mud2')
                g.mouse.up();g.wait_for_timeout(600);mp=mp+1 if not hg('g.x.j.dn||g.x.j.ok') else 0 # this browser is slow and skips finger moves, so a few passes are fine
                no(mp<4,'mud left')
            elif cur=='mud':
                if hg('g.x.j.dn'):continue
                r=g.locator('#tjhg .wsw canvas').bounding_box();y=r['y']+12;g.mouse.move(r['x']+5,y);g.mouse.down();d=0
                while y<r['y']+r['height'] and not hg('g.x.j.dn'):g.mouse.move(r['x']+(r['width']-5 if d%2==0 else 5),y,steps=5);y+=24;g.mouse.move(r['x']+(r['width']-5 if d%2==0 else 5),y);d+=1
                g.mouse.up();waitfor('()=>{const g=__tj.hg.cur();return !g||g.x.j.dn||g.x.j.ok}',2500,'mud left')
            elif cur=='lamp':
                if hg('g.x.busy'):continue
                i,bd,s=hg('[g.x.i,g.x.bad,g.x.bs]')
                if i>2:continue
                if not good and i==0 and guard<9:tap('#tjhg [data-tj="hga:fine"]' if i==bd else '#tjhg .wsq')
                elif i==bd:tap('#tjhg .wsq',s)
                else:tap('#tjhg [data-tj="hga:fine"]')
            elif cur=='swap':k=hg('g.x.O.findIndex(o=>o[1]===1)');tap(f'#tjhg [data-tj="hga:o{k}"]')
            elif cur=='oil':hold()
            elif cur=='psi':
                if hg('!!g.hold&&!g.x.j.ok'):hold()
            elif cur=='air':
                if hg('g.x.af'):
                    k=hg('g.x.O?g.x.O.findIndex(o=>o[1]===1):-1')
                    if k is not None and k>=0 and J("()=>!!document.querySelector('#tjhg .wsm')"):tap(f'#tjhg [data-tj="hga:o{k}"]')
                else:
                    if not good:tap(f'#tjhg [data-tj="hga:j{(hg("g.x.lk")+1)%5}"]')
                    k=hg('g.x.lk');tap(f'#tjhg [data-tj="hga:j{k}"]');fit('ws bubbles');shot('ws_air2');tap(f'#tjhg [data-tj="hga:j{k}"]')
            elif cur=='batt':
                k=hg('g.x.bi')
                if not good and k==0 and guard<40:tap('#tjhg [data-tj="hga:t1"]')
                tap(f'#tjhg [data-tj="hga:t{k}"]')
            elif cur=='guard':
                if not hg('g.x.gu'):
                    x,y=mid('#tjhg .wsgd .rl');g.mouse.move(x,y);g.mouse.down()
                    for d in range(1,40):
                        g.mouse.move(x,y-d*3)
                        if hg('g.x.gu'):break
                    g.mouse.up();no(hg('g.x.gu'),'the guard never lined up');shot('ws_guard2')
                k=[i for i in range(4) if hg(f'g.x.bo[{i}]')==0] or [i for i in range(4) if hg(f'g.x.bo[{i}]')==1]
                if k:tap(f'#tjhg [data-tj="hga:b{k[0]}"]')
            elif cur=='tread':
                if not hg('g.x.bz'):
                    for i in range(4):
                        if not hg(f'g.x.seen[{i}]'):tap(f'#tjhg [data-tj="hga:m{i}"]')
                    fit('ws tread');shot('ws_tread2');L=hg('g.x.Tr[g.x.ti2]')
                    if L:lg=all(n>=10 for n in L[:3]) or all(n>=10 for n in L[1:]);tap('#tjhg [data-tj="hga:tp"]' if lg else '#tjhg [data-tj="hga:tf"]')
            elif cur=='brk':
                if hg('g.x.bz'):continue
                q=hg('g.x.B[g.x.i]')
                if q:tap('#tjhg [data-tj="hga:pp"]' if q[2]>=q[1] else '#tjhg [data-tj="hga:pf"]')
            elif cur in('wheel','nut'):
                m=hg('g.x.m')
                if m=='prep':
                    if not good and hg('g.x.ti')==0 and guard<30:tap('#tjhg [data-tj="hga:t3"]')
                    tap(f'#tjhg [data-tj="hga:t{hg("g.x.ti")}"]')
                elif m=='off':
                    settle();shot('ws_off')
                    for i in range(10):
                        if hg(f'g.x.N[{i}]'):tap('#tjhg .wnt',i)
                    no(hg('g.x.N.every(n=>!n)'),'nuts left on')
                elif m=='pick':fit('ws pick');shot('ws_pick');k=hg('g.x.Y.findIndex(o=>!o.w)');tap(f'#tjhg [data-tj="hga:y{k}"]')
                elif m=='on':
                    settle();shot('ws_on')
                    for i in ([0,5,1,6,2,7,3,8,4,9] if good else [0,1,5,2,7,4,8,3,6,9,1,2,3,4,6,8,9]):
                        if hg('g.x.m')=='on':tap('#tjhg .wnt',i)
                elif m=='tq':fit('ws torque');shot('ws_tq');hold()
        return end('ws',3 if good else None)
    def load(lv,good=True,o="{sc:'full26'}"):
        J(f"()=>__tj.hg.open('load',{lv},{o})");g.wait_for_timeout(200);fit('load');shot(f'load{lv}a');n=hg('g.x.P.length')
        if good:
            S=J('()=>{const s=__tj.hg.solve(__tj.hg.cur().x.P);return s.map(p=>[p.id,p.r,p.c])}');S.sort(key=lambda s:s[1])
            for i,r,cc in S:
                x,y=mid(f'#tjhg .hlp[data-id="{i}"]');q=J(f'()=>{{const x=__tj.hg.cur().x,c=x.cell({r},{cc}),b=x.el.getBoundingClientRect();return[b.left+c.x,b.top+c.y+14]}}');g.mouse.move(x,y);g.mouse.down();g.mouse.move((x+q[0])/2,(y+q[1])/2,steps=2);g.mouse.move(q[0],q[1],steps=2);g.mouse.up();g.wait_for_timeout(20)
            no(J('()=>!__tj.hg.bad(__tj.hg.cur().x.P)'),f'load {lv}: dragged to the answer but it is wrong {hg("g.x.P.map(p=>[p.r,p.c])")}')
        else:
            for i in range(n):g.wait_for_timeout(230);tap(f'#tjhg .hlp[data-id="{i}"]')
            g.wait_for_timeout(250);r=[J(f"()=>{{const e=document.querySelector('#tjhg .hlp[data-id=\"{i}\"]'),b=e.getBoundingClientRect(),z=document.elementFromPoint(b.left+b.width/2,b.top+b.height/2);return !!z&&!!z.closest('.hlp')}}") for i in range(n)];no(all(r),'a pallet is under something')
            tap('#tjhg [data-tj="hga:weigh"]');fit('load told');shot(f'load{lv}bad')
            if hg('g.x.ph')==0:J('()=>{const g=__tj.hg.cur(),s=__tj.hg.solve(g.x.P);s.forEach(q=>{g.x.P[q.id].r=q.r;g.x.P[q.id].c=q.c});__tj.hg.G.load.place(g);__tj.hg.G.load.foot(g)}')
        g.wait_for_timeout(260);shot(f'load{lv}b')
        if hg('g.x.ph')==0:tap('#tjhg [data-tj="hga:weigh"]')
        g.wait_for_timeout(120);no(hg('g.x.ph')==1,'straps did not start');fit('straps')
        need=hg('g.x.R.map(q=>[q.r,__tj.hg.need(q.w,g.x)])')
        for r,k in need:
            for _ in range(k if good else max(0,k-1)):tap(f'#tjhg [data-tj="hga:r{r}"]')
        if good:tap('#tjhg [data-tj="hga:x"]');g.wait_for_timeout(400 if GL else 30)
        shot(f'load{lv}c')
        if not good:
            if g.locator('#tjhg [data-tj="hga:tight"]').count():tap('#tjhg [data-tj="hga:tight"]');fit('straps told')
            for r,k in need:
                while hg(f'g.x.S[{r}]||0')<k:tap(f'#tjhg [data-tj="hga:r{r}"]')
        if not good:
            tap('#tjhg [data-tj="hga:tight"]');no(hg('g.x.ph')==1,'nothing on the back should not pass');fit('back told');shot(f'load{lv}back');tap('#tjhg [data-tj="hga:x"]')
        tap('#tjhg [data-tj="hga:tight"]');g.wait_for_timeout(80);
        for i in range(len(need)+1):
            waitfor(f'()=>{{const g=__tj.hg.cur();return !g||g.x.i==={i}&&document.querySelector("#tjhg .hgh:not(:disabled)")}}');
            if i==0:fit('tension');shot(f'load{lv}d')
            if not good:hold(False)
            hold();
            if hg('g.x.ph')==2 and hg('g.x.i')==i and not hg('document.querySelector("#tjhg .hgh")&&document.querySelector("#tjhg .hgh").disabled'):hold()
        return end('load',3 if good else None)
    def lot(lv,good=True):
        J(f"()=>__tj.hg.open('lot',{lv})");g.wait_for_timeout(200);fit('lot');shot(f'lot{lv}')
        S=J('''()=>{const P=__tj.hg.cur().x.P,key=s=>s.join();const s0=P.map(p=>p[3]?p[1]:p[0]);let Q=[[s0,null,null]],seen=new Set([key(s0)]);while(Q.length){const N=[];for(const n of Q){const s=n[0];if(s[0]+P[0][2]===6){const o=[];let z=n;while(z[1]){o.push(z[2]);z=z[1]}return o.reverse()}const g={};P.forEach((p,i)=>{for(let k=0;k<p[2];k++)g[p[3]?p[0]+','+(s[i]+k):(s[i]+k)+','+p[1]]=1});P.forEach((p,i)=>{for(const e of[-1,1])for(let v=s[i]+e;;v+=e){const c=e>0?v+p[2]-1:v;if(c<0||c>5||g[p[3]?p[0]+','+c:c+','+p[1]])break;const t=s.slice();t[i]=v;if(!seen.has(key(t))){seen.add(key(t));N.push([t,n,[i,v-s[i]]])}}})}Q=N}return null}''')
        no(S and len(S)==hg('g.x.best'),f'lot {lv}: best should be {hg("g.x.best")}, found {S and len(S)}')
        if not good:
            i,d=S[0];mv(i,d);tap('#tjhg [data-tj="hga:undo"]');no(hg('g.x.n')==0,'undo');mv(i,d);tap('#tjhg [data-tj="hga:again"]');no(hg('g.x.n')==0,'start again')
        for i,d in S:mv(i,d)
        return end('lot',3)
    def mv(i,d):
        s,v=hg(f'[g.x.s,g.x.P[{i}][3]]');x,y=mid(f'#tjhg .hop[data-k="{i}"]');g.mouse.move(x,y);g.mouse.down();g.mouse.move(x+(0 if v else d*s*.6),y+(d*s*.6 if v else 0),steps=2);g.mouse.move(x+(0 if v else d*s),y+(d*s if v else 0),steps=2);g.mouse.up();g.wait_for_timeout(190)
    def tac(lv,good=True):
        J(f"()=>__tj.hg.open('tac',{lv})");g.wait_for_timeout(200);fit('tac');shot(f'tac{lv}')
        for i in range(12):
            waitfor(f'()=>{{const g=__tj.hg.cur();return g.x.i==={i}&&g.x.a===null}}');m=hg('g.x.L[g.x.i][1]')
            if not good and i%2:m='d' if m!='d' else 'w'
            tap(f'#tjhg [data-tj="hga:{m}"]')
            if not good and i%2:fit('tac told');shot('tac_told') if i==1 else 0;tap('#tjhg [data-tj="hga:next"]')
        return end('tac',3 if good else None)
    def sign(lv,good=True): # reads the papers with its own rules, puts the signs on by tapping, sends it out
        J(f"()=>__tj.hg.open('sign',{lv})");g.wait_for_timeout(1500 if GL else 250);fit('sign');shot(f'sign{lv}')
        for i in range(3):
            q=J('()=>{const x=__tj.hg.cur().x,q=x.L[x.i];return{kd:q.kd,P:q.P}}');t=' '.join(q['P']);un=re.search(r'UN (\d{4})',t);pts=re.search(r'([\d,]+) points',t);H={'1789':'80','1978':'23','1977':'22','1230':'336','2014':'58','1203':'33','1202':'30'};D={'1789':['8'],'1978':['2.1'],'1977':['2.2'],'1230':['3','6.1'],'2014':['5.1','8'],'1203':['3','env'],'1202':['3','env'],'0336':['1.4'],'2915':['7']}
            if 'LIMITED' in t:W={'f':['lq'],'b':['lq']}
            elif q['kd']=='tank':W={} if 'Cleaned today' in t else {'f':[''],'s':[H[un[1]]+'/'+un[1]]+D[un[1]],'b':['']+D[un[1]]}
            elif un[1] in('0336','2915'):W={'f':[''],'s':D[un[1]],'b':['']+D[un[1]]}
            else:W={'f':[''],'b':['']} if int(pts[1].replace(',',''))>1000 else {}
            if not good:
                tap('#tjhg [data-tj="hga:put.1"]');s0=hg('g.slip');tap('#tjhg [data-tj="hga:go"]');no(hg('g.slip')>s0 and hg('g.x.i')==i,f'sign: a wrong one went out {t}');fit('sign told');shot('sign_told') if i==0 else 0
                for k in J('()=>Object.keys(__tj.hg.cur().x.on)'):tap(f'#tjhg [data-tj="hga:at.{k[0]}"]') if hg('g.x.w')!=k[0] else 0;tap(f'#tjhg [data-tj="hga:off.{k}"]')
            for w in 'fsb':
                if not W.get(w):continue
                if hg('g.x.w')!=w:tap(f'#tjhg [data-tj="hga:at.{w}"]');g.wait_for_timeout(900 if GL else 30)
                for z in W[w]:
                    ix=J("z=>__tj.hg.cur().x.T.findIndex(s=>z===''||z.includes('/')?s.t==='plate'&&s.n===z:s.t==='dia'&&s.c===z)",z);no(ix>=0,f'{z} is not in the tray for {t}');tap(f'#tjhg [data-tj="hga:put.{ix}"]')
            if i==1:fit('sign on')
            s0=hg('g.slip');tap('#tjhg [data-tj="hga:go"]');no(hg('g.slip')==s0,f'sign: my answer was turned down for {q}: '+J("()=>document.querySelector('#tjhg .hgsay').innerText"));waitfor("()=>document.querySelector('#tjhg [data-tj=\"hga:nx\"]')",20000,'sign next');tap('#tjhg [data-tj="hga:nx"]');g.wait_for_timeout(1700 if GL else 60)
        return end('sign',3 if good else None)
    def safe(lv,good=True):
        J(f"()=>__tj.hg.open('safe',{lv})");g.wait_for_timeout(2500 if GL else 250);fit('safe');shot(f'safe{lv}');L=hg('g.x.L');no(len(set(L))==len(L)>=4,'safe: '+str(L))
        for n,k in enumerate(L):
            if GL:
                J("k=>{const g=__tj.hg.cur(),s=g.s.constructor.SPOT[k];g.s.zm=2.6;g.s.vx=s[0];g.s.vz=s[2];g.s.pan(0,0)}",k);g.wait_for_timeout(2600);x,y=J("k=>__tj.hg.cur().s.scr(k)",k);g.mouse.click(x,y);g.wait_for_timeout(1800)
            else:tap(f'#tjhg [data-h="{k}"]')
            no(hg('g.x.cur')==k,f'safe: tapping {k} opened {hg("g.x.cur")}');fit('safe ask')
            if not good and n<2:tap('#tjhg [data-tj="hga:o.2"]');no(hg('!g.x.f[g.x.cur]'),'a weak answer passed');fit('safe told');shot('safe_told') if n==0 else 0
            tap('#tjhg [data-tj="hga:o.0"]');g.wait_for_timeout(900 if GL else 160);no(hg('g.x.f[g.x.cur]')==1,'safe: not put right');fit('safe right');shot(f'safe_ok{n}') if n<2 else 0;tap('#tjhg [data-tj="hga:done"]');g.wait_for_timeout(400 if GL else 30)
        return end('safe',3 if good else None)
    def back(lv,good=True): # finds a way with the game's own steps, then drives it with real holds on the pedals (steering set directly)
        J(f"()=>__tj.hg.open('back',{lv})");g.wait_for_timeout(250);fit('back');shot(f'back{lv}')
        if not good:
            x,y=mid('#tjhg .hbp [data-d="-1"]');J('()=>__tj.hg.cur().x.set(1)');g.mouse.move(x,y);g.mouse.down();waitfor('()=>__tj.hg.cur().x.bp>0||__tj.hg.cur().x.jk',9000,'never bumped');g.mouse.up();fit('back told');shot('back_told')
            x,y=mid('#tjhg .hbs');g.mouse.move(x,y);g.mouse.down();g.mouse.move(x+40,y,steps=3);g.mouse.up();no(hg('g.x.st')>.9,'the wheel should turn');g.mouse.click(x,y);no(hg('g.x.st')==0,'a tap straightens the wheel');J('()=>__tj.hg.shut()');return
        r=J('''()=>{const H=__tj.hg,L=H.lv(H.cur().lv),A=L.k==='art',ang=a=>Math.atan2(Math.sin(a),Math.cos(a)),key=(s,d)=>[Math.round(s.x*2),Math.round(s.y*2),Math.round(ang(s.h)*(A?10:12)),A?Math.round(ang(s.t)*12):0,d].join();let F=[[L.s,-1,null,0]],seen=new Set([key(L.s,-1)]);for(let sh=0;sh<=6;sh++){let Q=F;const nx=[];while(Q.length){const N=[];for(const n of Q){for(const a of[-1,-.5,0,.5,1]){let z=n[0],b=0,ok=0;for(let i=0;i<4&&!b;i++){const m=H.step(z,.09,n[1]*1.7,a,L.k);if(H.hit(m,L.k,L.O)||A&&Math.abs(ang(m.h-m.t))>1.1)b=1;else z=m;if(!b&&n[1]<0&&H.in(z,L.k,L.x))ok=1}if(b)continue;const w=[z,n[1],n,a];if(ok){const o=[];let q=w;while(q[2]){if(q[3]!==null)o.push([q[1],q[3]]);q=q[2]}return o.reverse()}const k=key(z,n[1]);if(!seen.has(k)){seen.add(k);N.push(w);const e=key(z,-n[1]);if(!seen.has(e)){seen.add(e);nx.push([z,-n[1],w,null])}}}}Q=N}F=nx}return null}''')
        no(bool(r),f'back {lv}: no way in found');J('()=>{const H=__tj.hg,g=H.cur();g.auto=1}')
        # play the answer back through the game's own loop with a fixed step
        J('''r=>{const H=__tj.hg,g=H.cur(),x=g.x,B=H.G.back;cancelAnimationFrame(0);const T=B.tick.bind(B);g.x.p=0;let i=0;window.__bk=setInterval(()=>{},1e9);const real=B.tick;B.tick=function(){};let t=100;for(const[d,a]of r){for(let k=0;k<4;k++){const n=H.step(x.s,.09,d*1.7,a,x.k);if(H.hit(n,x.k,x.O)){window.__bkbad=1}x.s=n;if(d<0&&H.in(x.s,x.k,x.x))break}x.st=a}x.mv=1;x.v=0;x.dir=0;B.tick=real}''',r)
        no(not J('()=>window.__bkbad'),f'back {lv}: the way in hits something');n=end('back');return n
    def keys(): # with real pedals: level 1 is straight back
        J("()=>__tj.hg.open('back',1)");g.wait_for_timeout(200);x,y=mid('#tjhg .hbp [data-d="-1"]');g.mouse.move(x,y);g.mouse.down();waitfor('()=>__tj.hg.cur().x.inn&&__tj.hg.cur().x.s.y<4.1',14000,'straight back');g.mouse.up();end('back 1',3);J("()=>__tj.hg.open('back',1)");g.keyboard.down('ArrowDown');g.wait_for_timeout(600);g.keyboard.up('ArrowDown');no(hg('g.x.mv')==1,'arrow keys');J('()=>__tj.hg.shut()')
    s0=J('()=>__tj.FD.hd&&0');T=[]
    if 'load' in ONLY:
        for lv in ([1,2,4] if SH else [1,2,3,4,6,9]):T.append(('load',lv,load(lv)))
    if 'ws' in ONLY:
        for lv in ([1,4] if SH else [1,3,4,5,8]):T.append(('ws',lv,ws(lv)))
    if 'lot' in ONLY:
        for lv in (1,14,30):T.append(('lot',lv,lot(lv)))
    if 'tac' in ONLY:
        for lv in (1,4,9):T.append(('tac',lv,tac(lv)))
    if 'back' in ONLY:
        for lv in ([3,9] if SH else range(1,13)):T.append(('back',lv,back(lv)))
    if 'sign' in ONLY:
        for lv in ([1,3,5] if SH else [1,2,3,4,5,6,7,8]):T.append(('sign',lv,sign(lv)))
    if 'safe' in ONLY:
        for lv in ([1,5] if SH else [1,3,5,7,9]):T.append(('safe',lv,safe(lv)))
    if 'keys' in ONLY:keys()
    print(T)
    J("()=>__tj.hg.open('ws',2)");J('()=>__tj.hg.shut()')
    if 'badly' in ONLY:print('badly',load(5,False),ws(4,False),lot(6,False),tac(3,False));back(7,False);sign(5,False);safe(4,False)
    fit('end');shot('end');tap('#tjhg [data-tj=hgx]') if g.locator('#tjhg [data-tj=hgx]').count() else 0
    # ---- a lesson in the middle comes back to the same place; Escape leaves
    J("()=>__tj.hg.open('load',3,{sc:'full26'})");a=hg('g.x.P.map(p=>p.w).join()');tap('#tjhg [data-tj=hgl]');g.wait_for_timeout(150);no(g.locator('#tjlrn .tjsh2').count()==1,'lesson');shot('lesson');z=J("()=>{const b=document.querySelector('#tjlrn .tjb').getBoundingClientRect(),e=document.elementFromPoint(b.left+20,b.top+10);return !!e&&!!e.closest('#tjlrn')}");no(z,'the lesson is behind the game');g.keyboard.press('Escape');g.wait_for_timeout(100);no(hg('g.x.P.map(p=>p.w).join()')==a,'lesson lost the game');g.keyboard.press('Escape');g.wait_for_timeout(100);no(hg() is None and g.locator('#tjhg').count()==0 and hg('1') is None,'Escape should leave')
    # ---- surprises
    J("()=>__tj.pk.spawn('gold')");g.wait_for_timeout(300);shot('gold');b0=J('()=>__tj.FD.b');tap('[data-tj=fpk]');no(J('()=>__tj.FD.b')>b0+500,'gold pays');J("()=>__tj.pk.spawn('rush')");g.wait_for_timeout(200);tap('[data-tj=fpk]');g.wait_for_timeout(200);shot('rush');tap('[data-tj=fpkgo]');no(hg('g.x3')==1,'rush opens the load');J('()=>__tj.hg.shut()');J('()=>__tj.pk.gone()')
    for i in range(12 if 'rare' in ONLY else 0):
        J("i=>{__tj.FX.mlt=2027*12+i;__tj.pk.spawn('rare')}",i);r=J('()=>__tj.pk.cur()');no(r['k']=='rare',f'rare {i}: '+str(r))
        if i==11:no(r['r']=='gold','the golden one comes last')
        g.wait_for_timeout(250);
        if i==0:shot('rare')
        g.locator('[data-tj=fpk]').click();g.wait_for_timeout(200)
        if i==0:shot('rare2')
        g.locator('[data-tj=fpkgo]').click()
        if i==0:
            lv=hg('g.lv');k=hg('g.g');(ws(lv,True,"{rare:'%s'}"%r['r']) if k=='ws' else None);
            if k=='back':J('()=>{const g=__tj.hg.cur();g.x.mv=1;g.x.p=0;g.x.s={x:g.x.x,y:3.6,h:Math.PI/2,t:Math.PI/2}}');end('back')
            shot('won')
        else:
            k=hg('g.g');J("()=>{const g=__tj.hg.cur();__tj.hg.end([['a',1],['b',1],['c',0,'x']])}")
        tap('#tjhg [data-tj=hgx]');g.wait_for_timeout(60)
    if 'rare' not in ONLY:print(tag,W,H,'FAILED %d'%len(bad) if bad else 'all fine');b.close();sys.exit()
    no(J('()=>__tj.FD.rr.length')==12,'12 rare lorries');J("()=>__tj.fmClick('fhands','r')");g.wait_for_timeout(500);shot('coll');J("()=>__tj.pk.spawn('rare')");no(J('()=>__tj.pk.cur().k')=='gold','with all 12, gold comes instead')
    J("()=>{__tj.pk.gone();__tj.fmClick('over');__tj.fmClick('fgo','ws')}");g.wait_for_timeout(300);shot('mick');no(g.locator('.ybuy.do').count()>0,'do it yourself');v=g.locator('.ybuy.do').first.get_attribute('data-tj').split('.')[1];f0=J(f"()=>__tj.FD.fr['{v}']||0");g.locator('.ybuy.do').first.click();ws(hg('g.lv'),True,"{lor:'%s'}"%v);no(J(f"()=>__tj.FD.fr['{v}']")>f0,'your own work counts as the workshop');shot('own')
    g.reload();g.wait_for_timeout(900);no(J('()=>__tj.FD.rr.length')==12 and J('()=>__tj.FD.hd.ws.n')>3,'saved');b.close()
print(tag,W,H,'FAILED %d'%len(bad) if bad else 'all fine');print('\n'.join(dict.fromkeys(bad)))
