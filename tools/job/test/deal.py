# Contracts, prices and weekly profit (job_deal.js): python3 tools/job/test/deal.py W H tag [N] [shots]   (server on 8811, or PORT)
# Works every cost, chance and week out again with its own copy of the figures, then plays it with real taps: takes work, prices it, works the cost out, gets to payday, renews, gives notice.
import sys,json,os,random
from playwright.sync_api import sync_playwright
W,H,T=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];N=int(sys.argv[4]) if len(sys.argv)>4 and sys.argv[4].isdigit() else 40;SH='shots' in sys.argv;PORT=os.environ.get('PORT','8811');os.makedirs('/tmp/rv/deal',exist_ok=True)
bad=[];errs=[]
def ok(t,c,x=''):
    if not c and len(bad)<60:bad.append((t,str(x)[:300]))
ART=(1360,670,150,845);RIG=(1250,430,120,700);DAY={'curt':ART,'cont':ART,'fridge':(1360,745,150,845),'box':RIG,'flat':RIG};MILE={'curt':(83,28),'cont':(83,28),'fridge':(88,28),'box':(71,21),'flat':(71,21)}
KIND={'02':'curt','04':'curt','08':'curt','05':'cont','07':'fridge','11':'fridge','03':'box','09':'box','12':'flat'}
r2=lambda x:int(x+.5)
def cost(e,kd,odd=False):
    if odd:m,x=500,0
    else:
        mi=e[1];runs=10 if mi<=30 else 5 if mi<=200 else 2 if mi<=400 else 1;m=2*mi*runs;x=28*(0 if mi<=200 else 2 if mi<=400 else 4)+(460*runs if e[5]==5 else 0)
        # a driver can do it: 45 mph, 56 hours a week at most, and 9 a day over 5 days
        ok('hours fit',m/45<=45.5,(e[0],m/45))
    return sum(DAY[kd])+r2(m*MILE[kd][0]/100)+r2(m*MILE[kd][1]/100)+x,m
def save(stg,hf=0,own=None):
    A={1:['03'],2:['03','09','02','04']}.get(stg,["03","09","02","04","07","05","12","08","11"]);own=own or A
    return dict(v=2,b=9000*10**stg,tot=9e5,stg=stg,hf=hf,own=own,dr=['ron','imran','kyle','shaz','bev','dean','gary','marek'][:len(own)],l={v:4 for v in own},tier=min(2,stg-1),qn=22,ng=12,nm='Hussey Haulage',co=0,g=1,gv=5,oc=8,n=dict(sh=22),t2={str(i):8 for i in range(1,2*stg-1+hf)},ts={str(i):8 for i in range(1,stg)},jq=22,vq=22)
FIT="""()=>{const o=document.querySelector('#tjover .tjsh2')||document.querySelector('.ydk');if(!o)return ['nothing'];const B=o.getBoundingClientRect(),L=[];if(B.left<-1||B.right>innerWidth+1)L.push('sheet');for(const e of o.querySelectorAll('.zk *,.tjseg *,.zksb *,.yfh *')){const r=e.getBoundingClientRect();if(!r.width)continue;if(r.right>B.right+1||r.left<B.left-1)L.push('out:'+e.className+':'+(e.textContent||'').slice(0,30));if(e.children.length===0&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline'&&e.clientWidth)L.push('cut:'+(e.textContent||'').slice(0,30))}const S=[...o.querySelectorAll('.zkr s')].map(e=>e.getBoundingClientRect());for(const s of S){if(s.left<B.left||s.right>B.right)L.push('label off');for(const t of S)if(s!==t&&s.left<t.right-1&&t.left<s.right-1&&s.top<t.bottom-1&&t.top<s.bottom-1)L.push('labels touch')}return [...new Set(L)]}"""
with sync_playwright() as p:
    b=p.chromium.launch()
    def page(sv):
        c=b.new_context(viewport={'width':W,'height':H});pg=c.new_page();pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' and 'ERR_' not in m.text else None)
        pg.add_init_script("localStorage.setItem('tt_job_no3d','1');if(!localStorage.tt_job_firm)localStorage.setItem('tt_job_firm',JSON.stringify(Object.assign(%s,{t:Date.now()})))"%json.dumps(sv))
        pg.goto(f'http://localhost:{PORT}/index.html?nw#job');pg.wait_for_function("window.__tj&&__tj.deal");pg.wait_for_timeout(900);return pg
    k=[0]
    def look(pg,t):
        pg.wait_for_timeout(260);f=pg.evaluate(FIT);ok('fits '+t,not f,f)
        if SH:pg.screenshot(path=f'/tmp/rv/deal/{T}_{k[0]:02d}_{t}.png');k[0]+=1
    def tap(pg,a):
        e=next((x for q in(f'#tjlrn [data-tj="{a}"]',f'#tjover [data-tj="{a}"]',f'#tjover [data-tj^="{a}"]',f'#tj [data-tj="{a}"]') for x in pg.query_selector_all(q) if x.is_visible() and 'tjsheet' not in (x.get_attribute('class') or '')),None)
        if not e:ok('button '+a,0);return False
        e.scroll_into_view_if_needed();e.click();pg.wait_for_timeout(120);return True
    D="__tj.deal"
    # ---------- the rules, thousands of offers at every stage
    seen={}
    for stg in range(1,7):
        pg=page(save(stg));E=pg.evaluate(D+'.CTE')
        for kid,e in E.items():
            for kd in e[4]:ok('town has a picture',os.path.exists(f'job/h/p_{e[6]}.webp'),e[6])
        R=pg.evaluate("""N=>{const D=__tj.deal,F=__tj.FD,R=[];for(let i=0;i<N;i++){D.ctT().of=[];F.ct.c={};D.ctFill(3);for(const o of F.ct.of){const f=D.ctFor(o),kd=f&&D.ctKd(o,f.v);R.push([o,f&&f.v,kd,f&&D.ctCost(o,kd).t,D.ctGo(o,f.v),D.ctMx(o,f.v),[.98,1,1.03,1.08,1.15,1.3].map(x=>D.ctCh(o,f.v,o.p*x)),D.ctUp(o,f.v),D.ctPrR(o,f.v)])}R.push(F.ct.of.map(o=>o.st))}return R}""",N*4)
        for x in R:
            if isinstance(x[0],str):
                ok('3 offers',len(x)==3,x);ok('one bad deal at most',x.count('low')<=1,x);continue
            o,v,kd,c,go,mx,ch,up,rg=x;e=E[o['e']];seen[o['e']]=seen.get(o['e'],0)+1;w,m=cost(e,KIND[v])
            ok('cost',c==w,(e[0],kd,c,w));ok('kind fits',KIND[v] in e[4],(v,e));ok('open yet',e[5]<=stg,e)
            mg=(o['p']-w)/w;ok('margin suits it',(-.09<mg<-.015) if o['st']=='low' else .07<mg<.24,(o,w,mg));ok('chances fall',ch[0]==1 and ch[1]==1 and all(a>=q-1e-9 for a,q in zip(ch,ch[1:])) and ch[-1]<.3,ch)
            ok('going rate can be won',o['p']>=go or .25<1-(go-o["p"])/(mx-o["p"])<=1,(o,go,mx));f=max(-.1,min(.4,round((o['p']-w)/o['p']*160)/100));ok('effect',abs(up-round(f*100))<=1,(up,f));ok('slider covers it',rg[0]<=min(o['p'],w) and rg[1]>=mx,rg)
        pg.close()
    ok('every customer turns up',len(seen)==len(E),[k for k in E if k not in seen])
    # ---------- plain firms: no contract changes nothing, and nothing happens before it has opened
    s=save(1);s.update(qn=1,ng=1,n=dict(sh=1),opn={'hands':2},g=0,t2={});pg=page(s);ok('not open yet',pg.evaluate("!"+D+".ctOn()&&!document.querySelector('[data-tj=\"fgrow:ct\"]')"));pg.close()
    pg=page(save(2));ok('no contract, same money',pg.evaluate("__tj.FD.own.every(v=>%s.ctF(v)===1)"%D));pg.close()
    # ---------- weeks, with faults let through
    END="""([n,wr])=>{const F=__tj.FD,L=F.own.slice(0,6).map((v,i)=>({v,k:'ron',f:[{k:'walk',t:'Tyre cut, cords showing',bad:1}],b:i%2?0:-1,a:wr.includes(v)?(i%2?'go':0):(i%2?0:'go')}));__tj.qkEnd({L,ok:L.length-wr.length,n:(F.qn||0)+1,g:(F.ng||0)+1,kind:'gate',m:0,best:0,cl:[],fxn:0});return F.ct}"""
    for stg in (1,2,3,5):
        pg=page(save(stg));pg.evaluate(D+".ctFill(3)")
        for g in range(12):pg.evaluate("()=>{const D=__tj.deal,F=__tj.FD;for(const o of F.ct.of.slice()){const f=D.ctFor(o);if(f&&!f.sw){__tj.fmClick('fctt',String(o.id))}}}")
        inn=pg.evaluate("__tj.FD.own.filter(v=>!__tj.deal.ctC(v)).length");ok('every lorry can be booked',inn==0,(stg,inn))
        for wk in range(8):
            for i in range(5):
                own=pg.evaluate("__tj.fm.fmWork()");wr=random.sample([v for v in pg.evaluate("__tj.FD.own.slice(0,6)") if v in own],k=min(len(own),random.choice([0,0,1,2])));before=pg.evaluate("JSON.parse(JSON.stringify(__tj.FD.ct))");ct=pg.evaluate(END,[1,wr])
                for v in wr:before['lt'].setdefault(v,[]).append('x')
            L=ct['lw'];ok('week closed',L and L['w']==wk+1 and ct['w']==wk+2,(L and L['w'],ct['w']))
            inn=out=0;late=sum(min(2,len(x))*(150 if before['c'][v]['st']=='early' else 75) for v,x in before['lt'].items() if v in before['c'])
            for v in own:
                c=before['c'].get(v)
                if c:inn+=c['p'];out+=cost(E[c['e']],KIND[v])[0]
                else:
                    t=cost(None,KIND[v],True)[0];inn+=[i for i in L['I'] if i[0]==v][0][2];out+=t
            ok('money in',L['inn']==inn,(L['inn'],inn));ok('money out',sum(L['O'].values())==out,(L['O'],out));ok('profit',L['pr']==inn-out-late,(L['pr'],inn,out,late));ok('late list',sum(x[2] for x in L['lt'])==late,(L['lt'],late))
            for v,c in before['c'].items():
                a=ct['c'].get(v);ok('a contract carries on by itself',bool(a) and a['p']==c['p'],(c,a))
        pg.close()
    # ---------- with real taps
    for stg in (1,2,5):
        random.seed(stg);pg=page(save(stg));look(pg,f's{stg}_front');tap(pg,'fgrow:ct');look(pg,f's{stg}_offers')
        if stg==5:
            tap(pg,'fctw:');look(pg,'work');i=pg.evaluate("document.querySelector('#tjover [data-k]')&&1");o=pg.evaluate("__tj.FX.ctq.id");O=pg.evaluate("id=>{const o=__tj.FD.ct.of.find(o=>o.id===id);return[o.e,__tj.deal.ctFor(o).v]}",o);w=cost(E[O[0]],KIND[O[1]])[0]
            for d in str(w):tap(pg,'fctk:'+d)
            ok('typed',str(w)==pg.evaluate("__tj.FX.ctq.v"),pg.evaluate("__tj.FX.ctq.v"));tap(pg,'fctk:go');ok('own sum is right',pg.evaluate("__tj.FX.ctq.a")==1,w);look(pg,'worked');tap(pg,'fgrow:ct')
            tap(pg,'fctw:');[tap(pg,'fctk:'+d) for d in '12'];tap(pg,'fctk:go');ok('wrong is wrong',pg.evaluate("__tj.FX.ctq.a")==0);look(pg,'wrong');tap(pg,'fgrow:ct')
        n0=pg.evaluate("Object.keys(__tj.FD.ct.c).length")
        for g in range(6):
            if not pg.query_selector('#tjover [data-tj^="fctp:"]'):break
            tap(pg,'fctp:');look(pg,f's{stg}_price{g}');bx=pg.query_selector('#tj .zkr').bounding_box();pg.mouse.move(bx['x']+bx['width']*.4,bx['y']+56);pg.mouse.down();pg.mouse.move(bx['x']+bx['width']*(.95 if g%2 else .5),bx['y']+56,steps=6);pg.mouse.up();pg.wait_for_timeout(80);look(pg,f's{stg}_drag{g}')
            q=pg.evaluate("__tj.FX.ctp.p");tap(pg,'fctd:10');ok('plus',pg.evaluate("__tj.FX.ctp.p") in(q,q+10));tap(pg,'fctd:-10')
            tap(pg,'fctgo');look(pg,f's{stg}_answer{g}');won=pg.query_selector('#tj .zkok')
            if won:tap(pg,'fgrow:ct')
            ok('back on the offers',bool(pg.query_selector('#tjover .zksl')))
            if not pg.evaluate("__tj.FD.ct.of.length"):pg.evaluate("__tj.deal.ctFill(3)")
        for g in range(3):
            if pg.query_selector('#tjover [data-tj^="fctt:"]'):tap(pg,'fctt:')
        look(pg,f's{stg}_booked');v=pg.evaluate("Object.keys(__tj.FD.ct.c)[0]")
        if not v:pg.evaluate("()=>{const o=__tj.FD.ct.of[0];__tj.fmClick('fctt',String(o.id))}");v=pg.evaluate("Object.keys(__tj.FD.ct.c)[0]")
        tap(pg,'fctc:'+v);look(pg,f's{stg}_one');tap(pg,'fctn:'+v);ok('notice',pg.evaluate("v=>!!__tj.FD.ct.c[v].nt",v));tap(pg,'fctn:'+v);ok('kept',pg.evaluate("v=>!__tj.FD.ct.c[v].nt",v));tap(pg,'fgrow:ct');tap(pg,'fgrow:pf');look(pg,f's{stg}_before_payday');tap(pg,'over')
        # to payday
        for i in range(5):pg.evaluate(END,[1,[v] if i==1 else []])
        pg.evaluate("__tj.tjPaint()");pg.wait_for_timeout(200);ok('the books open at payday',pg.evaluate("__tj.TJ.ui.over==='fgrow'&&__tj.TJ.ui.gt==='pf'"));look(pg,f's{stg}_payday');f0=pg.evaluate("__tj.FD.b");tap(pg,'fctpay');ok('paid',pg.evaluate("__tj.FD.b")>f0);ok('paid once',not pg.query_selector('[data-tj="fctpay"]'));look(pg,f's{stg}_paid')
        pg.evaluate("()=>{for(const v in __tj.FD.ct.c)__tj.FD.ct.c[v].w=1}")
        for w in range(1):
            for i in range(5):pg.evaluate(END,[1,[]])
        pg.evaluate("()=>{__tj.TJ.ui.over='';__tj.tjPaint()}");pg.wait_for_timeout(200);look(pg,f's{stg}_week2');pg.evaluate("document.querySelector('#tjover .tjsh2').scrollTop=9999");look(pg,f's{stg}_week2b');tap(pg,'over');n=pg.evaluate("(document.querySelector('[data-tj=\"fgrow:ct\"] em')||{}).textContent");ok('number on Firm',n and int(n)>=1,n)
        tap(pg,'fgrow:ct');look(pg,f's{stg}_renew');D0=pg.evaluate("Object.keys(__tj.FD.ct.c).filter(v=>__tj.FD.ct.c[v].due)");ok('up for renewal',len(D0)>0)
        if D0:
            # a rival may be after it (rival.py tests that): not here
            pg.evaluate("()=>{for(const c of Object.values(__tj.FD.ct.c))delete c.rb;__tj.tjPaint()}")
            tap(pg,'fctp:'+D0[0]+'r');look(pg,f's{stg}_ask');pg.evaluate("Math.random=()=>.9999");[tap(pg,'fctd:10') for _ in range(6)];tap(pg,'fctgo')
            look(pg,f's{stg}_no')
            if pg.query_selector('[data-tj^="fctr:"]'):tap(pg,'fctr:'+D0[0])
            else:tap(pg,'fgrow:ct')
            ok('carries on',pg.evaluate("v=>!!__tj.FD.ct.c[v]&&!__tj.FD.ct.c[v].due",D0[0]))
        for t in('st','tp','ad','pf','ct'):tap(pg,'fgrow:'+t);look(pg,f's{stg}_tab_{t}')
        for t in('zk_ct',):tap(pg,'lrn:'+t);pg.wait_for_timeout(200);ok('lesson',bool(pg.query_selector('#tjlrn .lrn')));tap(pg,'lrnx')
        # a reload keeps it all
        a=pg.evaluate("()=>{__tj.fmSave&&__tj.fmSave();return JSON.stringify(__tj.FD.ct.c)}");pg.wait_for_timeout(100);tap(pg,'over');pg.evaluate("dispatchEvent(new Event('pagehide'))");pg.reload();pg.wait_for_function("window.__tj&&__tj.deal");pg.wait_for_timeout(500);ok('kept after closing',pg.evaluate("JSON.stringify(__tj.FD.ct.c)")==a)
        pg.close()
    b.close()
print(W,H,'ALL PASS' if not bad and not errs else 'PROBLEMS',bad[:25],'errors',errs[:6])
