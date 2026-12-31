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
PLAY="""([lv,how,rig,town])=>{const T=__tj,G=T.hg.G.route;if(T.hg.cur())T.hg.shut();let o=null;if(town){T.FD.hd=T.FD.hd||{};T.FD.hd.route={lv,s:{},n:1};o=T.mp.make(T.mp.X(town));T.mp.S().of=[o];T.fmClick('mpg',o.id+(o.wh==='card'?'.'+(how==='plan'?o.r:1-o.r):''),document.body)}else T.hg.open('route',lv,{v:rig?'04':'02'});const g=T.hg.cur();if(!g)return{err:'did not open'};const x=g.x,D=x.G,bp=D.bp.S,log=[],R=Math.random;let n=0,asks={},end=null;if(how==='plan'){x.jm=0;x.ev=[]}
const E=T.hg.end;const cu=()=>x.H.filter(s=>s.c!==undefined).length,next=()=>bp[bpi];let bpi=0;
const want=()=>{while(bpi<bp.length&&bp[bpi].c!==undefined&&x.H.some(h=>h.c===bp[bpi].c))bpi++;return bp[bpi]};
while(g.done===undefined&&n++<20000&&!x.dn){const a=x.ask;if(a){asks[a.k+(a.th||'')]=1;if(a.k==='order'){const L=a.L.filter(o=>!o.no);want();const w=how==='plan'?bp.slice(bpi).find(s=>s.c!==undefined).c:L[Math.floor(R()*L.length)].c;if(!L.some(o=>o.c===w))return{err:'order '+JSON.stringify(a.L)};G.act(g,'o.'+w)}
else if(a.k==='stop'){const w=how==='plan'?want():null;if(how==='plan'){if(!w||w.s!==a.id)return{err:'wrong stop'};if(w.fuel)G.act(g,'fu');G.act(g,'b.'+(w.nt?660:w.brk||0));bpi++}else{if(D.fuel<900&&R()<.5)G.act(g,'fu');G.act(g,'b.'+[0,15,30,45][how==='all'?3:Math.floor(R()*4)])}}
else if(a.k==='note'){x.ta=0;G.act(g,'cn')}else if(a.v!==undefined){x.ta=0;G.act(g,'cn')}else{const O=a.O.map(o=>o[0]);G.act(g,'a.'+(how==='plan'?(a.k==='early'?'rd':a.k==='rs'?'rs':a.ok):O[Math.floor(R()*O.length)]))}continue}
if(!x.ph){G.act(g,'go');continue}
if(!x.out){const m=x.m.filter(m=>m.c===undefined&&!m.home);if(how==='plan'){const w=want();if(w&&w.s&&x.pi!==w.s&&m.some(q=>q.id===w.s))G.act(g,'pi.'+w.s)}else if(how==='all'&&m[0]&&x.pi!==m[0].id&&R()<.3)G.act(g,'pi.'+m[0].id);else if(how==='rand'&&m.length&&!x.pi&&R()<.02)G.act(g,'pi.'+m[Math.floor(R()*m.length)].id)}
const T0=x.T;G.drive(g,.1);if(x.T<T0-.001)return{err:'the clock went back'};if(x.at&&x.z&&!x.ask&&x.pa&&Math.hypot(x.at[0]-x.pa[0],x.at[1]-x.pa[1])>9&&x.sg&&x.sg.ty==='drive')log.push(['jump',x.pa,x.at,x.T]);x.pa=x.at}
const z=x.z,b0=T.FD.b0;return{o:o&&{n:o.n,w:o.w,wh:o.wh,tx:D.C[0].tx,at:D.C[0].at,v:g.v,rig:D.rig,cn:D.C[0].n},st:g.done,left:T.mp.S().of.length,mp:T.FD.n.mp,n,asks:Object.keys(asks),log:log.slice(0,3),done:x.dn,T:x.T,t0:x.t0,t1:z.t1,G:z.G.map(s=>[s.ty,s.a,s.b,s.i]),I:z.I.map(q=>q.k),C:D.C,H:x.H,late:x.late,rs:x.H.filter(h=>h.c!==undefined&&D.C[h.c].rs&&!h.help).length,best:x.bz.t1,nt:D.nt,bad:x.bad,miles:z.mi}}"""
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
FIT="()=>{const o=[],B=document.querySelectorAll('#tjhg .odp *,#tjhg footer *,#tjhg .hgsay,#tjhg .hgec *');for(const e of B){if(!e.getClientRects().length||e.closest('svg'))continue;const r=e.getBoundingClientRect();if((r.left<-1||r.right>innerWidth+1||r.bottom>innerHeight+1&&!e.closest('.hgec'))&&!e.closest('.odb'))o.push([e.className||e.tagName,e.textContent.slice(0,30),Math.round(r.left),Math.round(r.right),Math.round(r.bottom)]);if(e.childElementCount===0&&e.textContent.trim()&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline')o.push(['cut',e.textContent.slice(0,40)])}const p=document.querySelector('#tjhg .odp'),s=document.querySelector('#tjhg .hgsay');if(p&&s&&innerWidth<1000&&innerHeight>480&&p.getBoundingClientRect().top<s.getBoundingClientRect().bottom+60)o.push(['no map left',Math.round(p.getBoundingClientRect().top)]);return o.slice(0,5)}"
with sync_playwright() as p:
    b=p.chromium.launch();m=W<1000;c=b.new_context(viewport={'width':W,'height':H},has_touch=m,is_mobile=m,device_scale_factor=2 if SH else 1);g=c.new_page();g.on('pageerror',lambda e:ok('error',0,str(e)))
    g.add_init_script("if(!sessionStorage.z){sessionStorage.z=1;localStorage.tt_job_firm=%s;localStorage.tt_job_no3d='1';localStorage.tt_job_snd='0'}"%json.dumps(json.dumps(FD)))
    g.goto(f'http://localhost:{P}/index.html?nw#job');g.wait_for_timeout(900);J=g.evaluate;J("()=>{__tj.FD.opn={all:1}}")
    if N:
      for lv in range(1,10):
        st={};seen=set()
        for how,n in(('plan',N),('none',max(2,N//3)),('all',max(2,N//3)),('rand',N)):
            t=[0,0,0]
            for k in range(n):
                r=J(PLAY,[lv,how,k%3==2]);
                if r.get('err'):ok(f'{lv} {how}',0,r['err']);continue
                ok(f'{lv} {how} finishes',r['done'],r['n']);ok(f'{lv} {how} jumps',not r['log'],r['log']);seen|=set(r['asks'])
                mine=rules(r['G']);his={q for q in r['I'] if q in('brk','six','nine','day','wtb')};ok(f'{lv} {how} rules',mine==his,(mine,his))
                law=not mine;t[0]+=law;t[1]+=not r['late'];t[2]+=r['t1']-r['best']<=(80 if r['nt'] else 65)
                if how=='plan':ok(f'{lv} the plan is legal and on time',law and not r['late'] and 'dry' not in r['I'] and r['t1']-r['best']<=(80 if r['nt'] else 65),(his,r['late'],r['t1']-r['best']))
            st[how]=[f'{q}/{n}' for q in t]
        print('level',lv,'legal, on time, quick:',st,'asked:',sorted(seen))
    if N:
        J("()=>{const F=__tj.FD;F.own=['03','02','04','07','05','12','09','08','11'];F.dr=['ron','shaz','imran','kyle','bev','dean','marek','gary','sol'].filter(d=>1);for(const k in __tj.kit.GBD)F.bd[k]=1;for(const t of __tj.mp.T)F.rt[t.k]=1;F.t2={};for(let i=1;i<12;i++)F.t2[i]=9;F.stg=6;F.hf=1;__tj.one.join&&__tj.one.join()}")
        TW=J("()=>__tj.mp.T.map(t=>t.k)");ONLY=(os.environ.get('TOWNS') or ','.join(TW)).split(',');tot=0;ask=set()
        for t in ONLY:
            for lv,how in ((1,'plan'),(3,'plan'),(4,'plan'),(6,'plan'),(8,'plan'),(5,'rand')):
                m0=J("()=>__tj.FD.n.mp||0");r=J(PLAY,[lv,how,0,t])
                if r.get('err'):ok(f'{t} {lv} {how}',0,r['err']);continue
                tot+=1;ask|=set(r['asks']);o=r['o'];mine=rules(r['G']);his={q for q in r['I'] if q in('brk','six','nine','day','wtb')};ok(f'{t} {lv} finishes',r['done'],r['n']);ok(f'{t} {lv} rules',mine==his,(mine,his));ok(f'{t} no jumps',not r['log'],r['log'])
                ok(f'{t} the load is done',r['left']==0 and r['mp']==m0+1,(r['left'],r['mp']));ok(f'{t} the lorry can take it',not(o.get('w') or 0)>9 or not o['rig'],o);ok(f'{t} room on it',o['cn']<=(14 if o['rig'] else 26),o)
                if how=='plan':ok(f'{t} {lv} 3 stars for a good drive',r['st']==3 and not mine and not r['late'],(r['st'],his,r['late'],r['bad'],r['t1']-r['best']))
        print('  loads off the map driven',tot,'asked',sorted(ask))
    J("()=>{if(__tj.hg.cur())__tj.hg.shut()}")
    # real taps
    def shot(n):
        if SH:g.wait_for_timeout(500);g.screenshot(path=f'/tmp/rv/road_{tag}_{n}.png')
    for lv in((1,4) if N else (1,3,4,6)):
        J("lv=>{__tj.hg.open('route',lv)}",lv);g.wait_for_timeout(700);f=J(FIT);ok(f'{lv} start fit',not f,f);shot(f'{lv}a');n=0;seen={}
        t0=J("()=>performance.now()")
        while J("()=>__tj.hg.cur().done")is None and n<900:
            n+=1;k=J("()=>{const x=__tj.hg.cur().x;return[x.ask?x.ask.k+(x.ask.v!==undefined?'!':''):x.ph?'drive':'go',x.z&&x.ph&&!x.ask&&!x.out?__tj.hg.G.route&&x.m.length:0,x.sp]}")
            s=k[0]
            if s not in seen or s=='drive' and n%60==0:
                seen[s]=1;f=J(FIT);ok(f'{lv} {s} fit',not f,f);shot(f'{lv}_{s.replace("!","v")}')
            if s=='go' or s.endswith('!') or s=='note':g.locator('#tjhg footer .pri').click();g.wait_for_timeout(450);continue
            if s=='order':g.locator('#tjhg .odo button:not([disabled])').first.click()
            elif s=='stop':
                if J("()=>{const x=__tj.hg.cur().x;return x.G.fuel<900&&!x.H.some(h=>h.fuel)&&!!document.querySelector('.odfu')&&!x.fu}"):g.locator('#tjhg .odfu').click()
                g.locator('#tjhg .odo.n3 button').last.click()
            elif s!='drive':g.locator('#tjhg .odo button').first.click()
            else:
                if k[2]==1 and n>8:g.locator('#tjhg .ods').click()
                w=J("()=>{const x=__tj.hg.cur().x;if(x.pi||x.out)return'';const L=x.m.filter(m=>m.c===undefined&&!m.home),i=L.findIndex(m=>m.ds>265),k=i<0?-1:i-1;return x.m.length&&x.m[x.m.length-1].ds>265&&k===0&&L[0].ds>100?L[0].id:''}")
                if w:
                    
                    if not J("()=>{const e=document.querySelector('#tjhg .odg:not([disabled])');if(e)e.click();return!!e}"):continue
                    ok('stopping there',J("()=>__tj.hg.cur()&&(__tj.hg.cur().x.pi||__tj.hg.cur().x.ask)")!='');shot(f'{lv}_on')
                g.wait_for_timeout(140)
        el=(J("()=>performance.now()")-t0)/1000;g.wait_for_timeout(700);f=J(FIT);ok(f'{lv} end fit',not f,f);shot(f'{lv}_end');print(f'  level {lv} by hand: {el:.0f} s, stars {J("()=>__tj.hg.cur().done")}, saw {list(seen)}');J("()=>__tj.hg.shut()")
    b.close()
print(tag,W,H,'BAD',len(bad))
