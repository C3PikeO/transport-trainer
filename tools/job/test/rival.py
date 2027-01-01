# Rivals, tenders and the phone (job_rival.js): python3 tools/job/test/rival.py W H tag [shots]   (server on 8811, or PORT)
# Runs hundreds of weeks at every stage, works every tender out again with its own sums, then plays each thing with real taps.
import sys,json,os,random
from playwright.sync_api import sync_playwright
W,H,T=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];SH='shots' in sys.argv;PORT=os.environ.get('PORT','8811');os.makedirs('/tmp/rv/rival',exist_ok=True)
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'deal.py')).read();exec(src[src.index('ART='):src.index('FIT=')].replace('ok(','(lambda *a:0)('));FIT=eval(src[src.index('FIT="""')+4:src.index('\nwith sync')])
bad=[];errs=[]
def ok(t,c,x=''):
    if not c and len(bad)<60:bad.append((t,str(x)[:400]))
js=lambda x:int(x+.5)
OT={2:62,3:94,4:78,5:90,6:97,7:84,8:89,9:74};SF={2:60,3:90,4:42,5:84,6:92,7:80,8:86,9:70}
def marks(W_,lo,p,ot,sf):a,b,c=js(lo/p*W_[0]),js(ot/100*W_[1]),js(sf/100*W_[2]);return[a,b,c,a+b+c]
with sync_playwright() as p:
    b=p.chromium.launch()
    def page(sv):
        pg=b.new_context(viewport={'width':W,'height':H}).new_page();pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' and 'ERR_' not in m.text else None)
        pg.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1');if(!localStorage.tt_job_firm)localStorage.setItem('tt_job_firm',JSON.stringify(Object.assign(%s,{t:Date.now()})))"%json.dumps(sv))
        pg.goto(f'http://localhost:{PORT}/index.html?nw#job');pg.wait_for_function("window.__tj&&__tj.rv");pg.wait_for_timeout(700);return pg
    k=[0];D="__tj.deal";R="__tj.rv"
    def look(pg,t):
        pg.wait_for_timeout(260);f=pg.evaluate(FIT);ok('fits '+t,not f,f);x=pg.inner_text('#tjover');ok('words '+t,not any(z in x for z in('undefined','NaN','[object','£-','--')),x[:300])
        if SH:
            pg.screenshot(path=f'/tmp/rv/rival/{T}_{k[0]:02d}_{t}.png');k[0]+=1
    def tap(pg,a):
        e=next((x for q in(f'#tjover [data-tj="{a}"]',f'#tjover [data-tj^="{a}"]',f'#tj [data-tj="{a}"]') for x in pg.query_selector_all(q) if x.is_visible() and 'tjsheet' not in (x.get_attribute('class') or '')),None)
        if not e:ok('button '+a,0);return False
        e.scroll_into_view_if_needed();e.click();pg.wait_for_timeout(140);return True
    # ---------- weeks and weeks of it
    for stg in range(1,7):
        sv=save(stg);sv['rv']=list(range(2,stg+1)) if stg%2==0 else [];pg=page(sv)
        ok('no rivals in week 1',pg.evaluate("!%s.rvOn()"%R))
        L=pg.evaluate("""()=>{const D=__tj.deal,C=D.ctT(),R=__tj.rv,F=__tj.FD,o=[],seen={},q={};D.ctFill(3);for(let w=0;w<400;w++){for(let i=0;i<6&&C.of.length;i++){const x=C.of[0],f=D.ctFor(x);if(!f||f.sw)break;R.ctWon(x,f.v,x.p);if(!C.of.length)D.ctFill(3)}const was=JSON.stringify(Object.fromEntries(Object.entries(C.c).map(([v,c])=>[v,[c.p,c.w,c.due||0]])));if(Math.random()<.2&&Object.keys(C.c)[0])C.lt[Object.keys(C.c)[0]]=['x'];D.ctClose();const V=C.rv;
if(V){const A=R.rvAl(),t=V.td;if(V.cq){q[V.cq.i]=1;V.cs.push(V.cq.i);V.cq=null}let T=null;if(t){const f=D.ctFor(t);if(f){const c=D.ctCost(t,t.kd).t,b=R.rvBest(t,f.v),p=[b,b+10,D.ctGo(t,f.v)];T=[t,c,b,D.ctGo(t,f.v),p.map(x=>[x,R.rvRes(t,x)]),R.rvOt(),R.rvSf()]}V.td=null}
o.push({n:Object.assign({},V.n),A,d:V.d,rb:Object.entries(C.c).filter(([v,c])=>c.rb).map(([v,c])=>[c.due||0,c.p,c.rb,R.rvHold(c)]),nw:V.nw,po:V.po.map(x=>{const f=D.ctFor(x);return[x,f&&D.ctCost(x,x.kd).t]}),T,tab:R.rvTab(),top:R.rvTop()});
/* answer everything up for renewal, sometimes by letting it go or taking some of theirs */for(const[v,c]of Object.entries(C.c))if(c.due){if(Math.random()<.5)delete C.c[v];else{c.w=2;delete c.due;delete c.rb;delete c.rs}}if(V.po.length&&Math.random()<.3){const x=V.po[0],f=D.ctFor(x);if(f)R.ctWon(x,f.v,x.p)}else if(V.po.length)V.po.shift()}}return{o,q:Object.keys(q),Q:Object.entries(R.RVQ)}}""")
        nt=nr=go=0
        for w in L['o']:
            ok('3 or 4 rivals',3<=len(w['A'])<=4,w['A']);ok('none he owns',not set(w['A'])&set(sv['rv']),w['A']);ok('counts make sense',all(1<=w['n'][str(a)]<=16 for a in w['A']),w['n']);ok('table in order',[x[2] for x in w['tab']]==sorted((x[2] for x in w['tab']),reverse=True),w['tab'])
            ok('top means top',w['top']==(w['tab'][0][0]=='me'));ok('news reads right',all('undefined' not in x and len(x)<130 for x in w['nw']),w['nw'])
            for d,pr,rb,h in w['rb']:nr+=1;ok('only at renewal',d==1);ok('cheaper than him',.8*pr<rb['p']<pr,(pr,rb));ok('a real chance',.05<=h<=.95,h)
            for x,c in w['po']:
                if c:ok('worth having',x['p']>c,(x,c));ok('no dearer than now',x['p']<=x['cp'],x)
            if w['T']:
                nt+=1;t,c,best,g,res,ot,sf=w['T'];ok('marks add to 100',sum(t['W'])==100);ok('can be won with a profit',c*1.03<best<c*1.3,(c,best))
                for pr,rs in res:
                    lo=min([pr]+[z['p'] for z in t['B']])
                    for z in rs:ok('marks',z['m']==(marks(t['W'],lo,pr,ot,sf) if z.get('me') else marks(t['W'],lo,z['p'],OT[z['k']],SF[z['k']])),(t,pr,z))
                    ok('best is first',rs[0]['m'][3]==max(z['m'][3] for z in rs))
                ok('highest price that wins',res[0][1][0].get('me') and not res[1][1][0].get('me'),res);go+=bool(res[2][1][0].get('me'))
        ok('tenders turn up',nt>60,nt);ok('rivals fight back',nr>(15 if stg>1 else 3),nr);ok('going rate wins some, not all',.1<go/max(1,nt)<.95,(go,nt));ok('calls turn up',len(L['q'])>=7,L['q'])
        pg.close()
    for i,c in L['Q']:ok('call',len(c['o'])==3 and len(set(c['o']))==3 and len(c['y'])>40 and len(c['s'])<130,i)
    lens=[sorted(c['o'],key=len) for i,c in L['Q']];ok('right answer not the longest every time',sum(l[-1]==c['o'][0] for l,(i,c) in zip(lens,L['Q']))<=len(lens)*.5,[i for l,(i,c) in zip(lens,L['Q']) if l[-1]==c['o'][0]])
    # ---------- played
    for stg in (1,3,5):
        pg=page(save(stg));pg.evaluate("""()=>{const D=__tj.deal,C=D.ctT(),R=__tj.rv;D.ctFill(3);for(let i=0;i<3&&C.of.length;i++){const o=C.of[0],f=D.ctFor(o);if(f&&!f.sw)R.ctWon(o,f.v,o.p);D.ctFill(3)}C.w=3;D.ctClose();C.pd=1;const V=R.RV();V.po=[];R.rvDealPo(R.rvAl()[0]);V.td=null;R.rvDealTd();V.cq=null;V.n=Object.fromEntries(Object.entries(V.n))}""")
        pg.evaluate("__tj.fmClick('fgrow','ct')");pg.wait_for_timeout(200);tap(pg,'fgrow:rv');look(pg,f'{stg}_rivals')
        for i,(q,c) in enumerate(L['Q'] if stg==3 else L['Q'][:2]):
            pg.evaluate("q=>{__tj.rv.RV().cq={i:q,o:[2,0,1]};__tj.fmClick('fgrow','rv')}",q);pg.wait_for_timeout(120);a=i%3;b0=pg.evaluate("__tj.FD.b");tap(pg,f'frcq:{a}');x=pg.inner_text('#tjover .rvq');ok('told right or wrong',('Right' in x.split('\n') if a==0 else 'Not that one' in x),x[:200]);ok('why',c['y'][:30] in x,x[:200]);ok('pays for right',(pg.evaluate("__tj.FD.b")>b0) or a!=0)
            if i<2:look(pg,f'{stg}_call')
            tap(pg,'frcqx');ok('call gone',not pg.query_selector('#tjover .rvq'))
        if tap(pg,'lrn:zk_rv'):pg.wait_for_timeout(200);ok('lesson','How to beat a rival' in pg.inner_text('#tj'));pg.keyboard.press('Escape');pg.wait_for_timeout(150)
        # the tender
        if tap(pg,'frct'):
            look(pg,f'{stg}_bid');tap(pg,'frcd:10');v0=pg.evaluate("__tj.FX.ctp.p");tap(pg,'frcd:-10');ok('price moves',pg.evaluate("__tj.FX.ctp.p")==v0-10)
            box=pg.query_selector('#tjover .zkr');box.scroll_into_view_if_needed();q=box.bounding_box();pg.mouse.move(q['x']+q['width']*.5,q['y']+56);pg.mouse.down();pg.mouse.move(q['x']+q['width']*.75,q['y']+56,steps=4);pg.mouse.up();pg.wait_for_timeout(120)
            win=pg.evaluate("()=>{const t=__tj.rv.RV().td,f=__tj.deal.ctFor(t),b=__tj.rv.rvBest(t,f.v);__tj.FX.ctp.p=%s;__tj.tjPaint();return [f.v,t.e,__tj.FX.ctp.p]}"%('b' if stg!=3 else 'b+30'));tap(pg,'frcg');look(pg,f'{stg}_result');x=pg.inner_text('#tjover');ok('won or lost',('You won it' in x)==(stg!=3),x[:200]);c=pg.evaluate("v=>__tj.FD.ct.c[v]",win[0]);ok('contract signed',(c and c['e']==win[1] and c['p']==win[2] and c['w']==12) if stg!=3 else (not c or c['e']!=win[1]),c);ok('tender gone',not pg.evaluate("__tj.rv.RV().td"));ok('clean contract',not c or not any(z in c for z in('W','B','rk','id')),c);tap(pg,'fgrow:ct' if stg!=3 else 'fgrow:rv')
        # taking work off one of them
        pg.evaluate("()=>{const V=__tj.rv.RV();V.po=[];__tj.rv.rvDealPo(__tj.rv.rvAl()[0]);__tj.fmClick('fgrow','rv')}");pg.wait_for_timeout(150);o=pg.evaluate("__tj.rv.RV().po[0]");v=pg.evaluate("__tj.deal.ctFor(__tj.rv.RV().po[0]).v");n0=pg.evaluate("__tj.rv.RV().n[%d]"%o['rk']);tap(pg,f"fctp:{o['id']}");look(pg,f'{stg}_take');pg.evaluate("p=>{__tj.FX.ctp.p=p;__tj.tjPaint()}",o['p']);tap(pg,'fctgo');look(pg,f'{stg}_got');ok('got it','You got it' in pg.inner_text('#tjover'));ok('off them',pg.evaluate("__tj.rv.RV().n[%d]"%o['rk'])==max(1,n0-1));ok('they remember',pg.evaluate("__tj.rv.RV().mad")==o['rk']);tap(pg,'fgrow:ct')
        # too dear: they stay put
        pg.evaluate("()=>{const V=__tj.rv.RV();V.po=[];__tj.rv.rvDealPo(__tj.rv.rvAl()[1]);__tj.fmClick('fgrow','rv')}");pg.wait_for_timeout(150);o=pg.evaluate("__tj.rv.RV().po[0]");tap(pg,f"fctp:{o['id']}");pg.evaluate("p=>{__tj.FX.ctp.p=p;__tj.tjPaint()}",o['p']*2);tap(pg,'fctgo');ok('stays with them',pg.evaluate("__tj.rv.RV().po.length")==0 and pg.evaluate("TJ=0,1" if 0 else "!!document.querySelector('#tjover .rvb')"))
        # a rival after one of yours: stay, match, let go
        for act in('frcs','frcm','frcl'):
            r=pg.evaluate("""()=>{const C=__tj.deal.ctT(),D=__tj.deal;if(!Object.keys(C.c).length){D.ctFill(3);const o=C.of[0];__tj.rv.ctWon(o,D.ctFor(o).v,o.p)}const v=Object.keys(C.c)[0],c=C.c[v];for(const z of Object.values(C.c)){delete z.due;delete z.rb}c.due=1;c.w=0;c.rb={k:__tj.rv.rvAl()[0],mad:1,p:Math.round(c.p*.91/10)*10};__tj.fmClick('fgrow','ct');return[v,c.p,c.rb.p,c.rb.k,__tj.rv.RV().n[c.rb.k]]}""");pg.wait_for_timeout(150)
            if act=='frcs':look(pg,f'{stg}_after')
            tap(pg,f'{act}:{r[0]}');c=pg.evaluate("v=>__tj.FD.ct.c[v]",r[0]);n=pg.evaluate("__tj.rv.RV().n[%d]"%r[3])
            if act=='frcm':ok('matched',c and c['p']==r[2] and c['w']==6 and 'rb' not in c and 'due' not in c,c)
            if act=='frcl':ok('gone',not c and n==r[4]+1,(c,n,r))
            if act=='frcs':ok('stayed or lost',(c and c['p']==r[1] and c['w']==6) or (not c and n==r[4]+1),(c,n,r))
        # nobody left unanswered breaks a shift, and it all survives a reload
        pg.evaluate("__tj.fm.fmSave()");s=pg.evaluate("JSON.stringify(__tj.FD.ct.rv)");pg.reload();pg.wait_for_function("window.__tj&&__tj.rv");pg.wait_for_timeout(400);ok('kept',pg.evaluate("JSON.stringify(__tj.FD.ct.rv)")==s);pg.close()
    # buying one brings some of its customers
    sv=save(3);pg=page(sv);pg.evaluate("()=>{const C=__tj.deal.ctT();C.w=4;__tj.rv.RV();__tj.FD.rv=[3];__tj.fmClick('fgrow','rv')}");pg.wait_for_timeout(200);x=pg.inner_text('#tjover');ok('came with Kelso','Came with Kelso Freight' in x and 'You bought Kelso Freight' in x,x[:500]);look(pg,'bought');ok('not in the table',pg.evaluate("!__tj.rv.rvAl().includes(3)"));pg.close()
    b.close()
print('PROBLEMS' if bad or errs else 'ALL PASS',T,W,H);[print(' ',x) for x in bad+errs[:8]]
