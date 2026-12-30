# The gold level: every card of every topic checked, then played with real taps in both courses. gold.py W H tag [shots]
import sys,re,json
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];pics=len(sys.argv)>4;bad={};U='http://localhost:8811/index.html?nw#job'
def ok(m,c,x=''):
    if not c:
        bad[m]=bad.get(m,0)+1
        if bad[m]<4:print('FAIL',m,str(x)[:420])
FIT="""()=>{const o=[],V=[...document.querySelectorAll('#tjpan .ydk,#tjover .tjsh2,#tjlrn .tjsh2,#tjsch .tjsh2')].filter(e=>e.getBoundingClientRect().width);for(const v of V){const R=v.getBoundingClientRect();if(R.right>innerWidth+1||R.left<-1)o.push('box');v.querySelectorAll('button,b,p,span,h2,h3,small').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width||e.closest('svg,.fmdk'))return;if(r.right>R.right+1||r.left<R.left-1)o.push('out '+e.textContent.slice(0,50));if(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline')o.push('wide '+e.textContent.slice(0,50))})}const q=document.querySelector('#tjpan .qkc');if(q){const r=q.getBoundingClientRect();if(r.top<(document.querySelector('#tj.dk')?0:48))o.push('under the top bar '+Math.round(r.top));if(r.bottom>innerHeight+1)o.push('off the bottom');if(q.scrollHeight>q.clientHeight+4&&innerHeight>760)o.push('scrolls '+q.scrollHeight)}if(/undefined|NaN|\\[object|null/.test(document.querySelector('#tj').innerText))o.push('broken words');return[...new Set(o)].slice(0,5)}"""
with sync_playwright() as p:
    b=p.chromium.launch();cx=b.new_context(viewport={'width':W,'height':H},has_touch=True,is_mobile=W<800);g=cx.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]));J=g.evaluate
    g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1');localStorage.setItem('tt_job_sep','1')");g.goto(U);g.wait_for_timeout(1000)
    def shot(n):
        if pics:g.wait_for_timeout(250);g.screenshot(path=f'/tmp/rv/s/{tag}_{n}.png')
    def fit(n):
        r=J(FIT)
        if r:g.wait_for_timeout(500);r=J(FIT)
        ok('fits',not r,[n,r])
    def tap(s,w=110):g.locator(s).first.tap();g.wait_for_timeout(w)
    J("()=>{const F=__tj.FD;Object.assign(F,{nm:'Kestrel',opn:{all:1},qn:9,stg:6,b:5e6,own:['03','09'],dr:['ron','shaz']});F.n.up=1;F.g=99;__tj.TJ.ui.over='';__tj.fmClick('fazo','',document.body);__az.AZ().st=6;__tj.tjPaint()}")
    ok('shut until the final test',J("!__gd.gdOpen('tm')&&!__gd.gdOpen('adr')&&__tj.fmStep().k!=='gold'"),J("__tj.fmStep()"));J("()=>__gd.gdStart('tm')");ok('no round while shut',J("!__tj.qk.Q()"))
    # every card of every topic, as new and as met before
    n=J("""()=>{const o=[],st=__tj.know.st(),keep=JSON.stringify(st.q);let N=0,ty=0,tw=0,h=0;__tj.FD.ts[6]=50;__az.AZ().st=7;for(const met of [0,1])for(const k of __gd.TOP.concat(__gd.AZT)){const I=__gd.gdItems(k);if(new Set(I.map(x=>x.id)).size!==I.length)o.push(['two the same',k]);if(I.length<15)o.push(['thin topic',k,I.length]);for(const x of I){if(met&&x.kd==='b')st.q[x.id]=[1,0,1,0,Date.now(),0];for(let r=0;r<(met?4:1);r++){const c=__gd.gdMake(x,met);N++;if(c.ty0){ty++;const all=x.q.o[0].replace(/,/g,'');if(!all.includes(String(c.n))&&!all.includes(c.n.toFixed(2)))o.push(['figure',x.q.q,x.q.o[0],c.n]);if((c.pre+c.suf).match(/[0-9]/))o.push(['gives it away',c.pre,c.suf])}else{if(c.fm)tw++;const R=c.O.filter(z=>z[1]);if(R.length!==1||c.O[c.g]!==R[0])o.push(['one right',c.tx,c.O]);if(new Set(c.O.map(z=>z[0])).size!==c.O.length||c.O.length<3)o.push(['options',c.tx,c.O]);if(!c.fm&&R[0][0]!==x.q.o[0])o.push(['wrong answer marked',c.tx]);if(/undefined|null/.test(c.tx+c.O.join()))o.push(['words',c.tx])}const l=__gd.lrnRound(c);if(!l||!l.p)o.push(['no lesson',c.tx])}}}st.q=JSON.parse(keep);return[N,ty,tw,o.length,o.slice(0,6)]}""")
    print('cards',n[0],'typed',n[1],'asked another way',n[2]);ok('cards',n[3]==0,n[4])
    J("()=>{const st=__tj.know.st();for(const k of __gd.TOP.concat(__gd.AZT)){__tj.FD.tp[k]=[3,0,1];__tj.know.fmQs(k).slice(0,7).forEach(q=>st.q[q.id]=[1,0,1,0,Date.now()-9e8,0])}__tj.tjPaint()}")
    seen=set()
    def rnd(right=1.0,look=False):
        import random
        for i in range(60):
            s=J("()=>{const q=__tj.qk.Q();if(!q)return null;const c=q.L[q.i];return{st:q.st,a:c.a,ty0:c.ty0||0,fm:c.fm||0,g:c.g,n:c.n,id:c.id,l:c.l,i:q.i,k:q.kind,N:q.L.length}}")
            if not s or s['st']=='end':fit('end');return s
            if s['st']=='new':fit('new');shot('new');tap('#tjpan [data-tj=fknext]');continue
            key='typed' if s['ty0'] else 'other' if s['fm'] else 'plain'
            if s['a'] is None:
                fit(key+' '+s['id']);new=key not in seen;seen.add(key);new and shot(key)
                if look:tap('#tjpan [data-tj=lrn]',200);ok('lesson opens',J("!!document.querySelector('#tjlrn .lrn')"));tap('#tjlrn .lrnf button',200)
                good=random.random()<right
                if s['ty0']:
                    t=('%g'%s['n'] if s['n']<1e5 else str(int(s['n']))) if good else '7777'
                    if W>800 and new:
                        for ch in t:g.keyboard.press(ch)
                        g.keyboard.press('Enter');g.wait_for_timeout(120)
                    else:
                        tap('#tjpan [data-tj="fkt:7"]',50);tap('#tjpan [data-tj="fkt:b"]',50)
                        for ch in t:tap(f'#tjpan [data-tj="fkt:{ch}"]',40)
                        new and shot('typing');tap('#tjpan [data-tj="fkt:go"]')
                else:tap(f'#tjpan [data-tj="fkt:{s["g"] if good else (s["g"]+1)%3}"]')
                z=J("i=>{const c=__tj.qk.Q().L[i];return[c.won,!!__gd.GD().d[c.id],!!__gd.GD().m[c.id]]}",s['i']);ok('marked right',z[0]==good,[s,z]);ok('ticked',z[1]==(good and not look) and z[2]==(not good or look),[s,z,look]);fit(key+' answered');new and shot(key+'_a');new and not good and shot(key+'_no')
                g.wait_for_timeout(420);continue
            tap('#tjpan [data-tj=fknext]')
    for c in('tm','adr'):
        J("a=>{__tj.fmClick('fazm',a,document.body)}",'1' if c=='adr' else '0');g.wait_for_timeout(200);fit('front '+c);shot('front_'+c);s=J("c=>c==='tm'?__tj.fmStep():__gd.azStep()",c);ok('goal bar says gold',s['k']=='gold' and s['a']=='fgold:'+c,s)
        J("c=>{__tj.TJ.ui.gt=c==='adr'?'ad':'tp';__tj.TJ.ui.over='fgrow';__tj.tjPaint()}",c);g.wait_for_timeout(250);fit('sheet '+c);shot('sheet_'+c);ok('gold card on the sheet',J("!!document.querySelector('#tjover .gdp')"));J("()=>{__tj.TJ.ui.over='';__tj.tjPaint()}")
        tap(f'#tjpan [data-tj="fgold:{c}"]' if J("c=>!!document.querySelector(`#tjpan [data-tj=\"fgold:${c}\"]`)",c) else f'[data-tj="fgold:{c}"]',300);r=rnd(.7);ok('a round is 10',r and r['N']==10,r);shot('end_'+c)
        k=J("__gd.GD().k");tap('#tjpan [data-tj^="fgold:"]',250);ok('stays on the topic',J("__gd.GD().k")==k or J("k=>__gd.gdIs(k)",k));rnd(1,look=True) if c=='tm' else rnd(1);
        for i in range(9):
            if J("k=>__gd.gdIs(k)",k):break
            tap('#tjpan [data-tj^="fgold:"]',250);rnd(1)
        ok('topic turns gold',J("k=>__gd.gdIs(k)&&!!__gd.GD().g[k]",k),[k,J("k=>[__gd.gdN(k),__gd.gdT(k)]",k)]);shot('gold_'+c);ok('says so',' is gold' in J("document.querySelector('#tjpan').innerText"));m0=J("Object.keys(__gd.GD().g).length")
        tap('#tjpan [data-tj=fkquit]',250)
        # the topic's own page
        J("k=>__tj.fmClick('sopen',k,document.body)",k);g.wait_for_timeout(250);fit('topic page');shot('topic_'+c);ok('gold on the topic page','This topic is gold' in J("document.querySelector('#tjsch').innerText"));J("()=>__tj.fmClick('sx','',document.body)");g.wait_for_timeout(200)
        # old ones come back, and a miss takes the tick off
        J("()=>{const d=__gd.GD().d;for(const k in d)d[k]-=20}");L=J("c=>__gd.gdDeal(__gd.gdNext(c),c).filter(x=>x.re).length",c);ok('2 older ones in a round',L==2,L)
    ok('CPC shifts not touched',J("__tj.FD.qn===9"),J("__tj.FD.qn"))
    # the last steps: 5 gold, then the papers, then the rest
    r=J("""()=>{const o=[],G=__gd.GD(),t=Math.floor(Date.now()/864e5),all=L=>L.forEach(k=>__gd.gdItems(k).forEach(x=>G.d[x.id]=t));G.d={};all(__gd.TOP.slice(0,5));o.push(__tj.fmStep().k);all(__gd.TOP);o.push(__tj.fmStep().k);all(__gd.AZT.slice(0,5));o.push(__gd.azStep().k);__az.AZ().st=8;o.push(__gd.azStep().k);all(__gd.AZT);o.push(__gd.azStep().t);return o}""");ok('order of the last steps',r==['paper','paper','paper','gold','Every ADR topic is gold'],r)
    J("()=>{__tj.fmClick('fgold','adr',document.body)}");g.wait_for_timeout(200);ok('all gold still deals a round',J("__tj.qk.Q().L.length===10"));rnd(1);shot('all');ok('all gold says so','All 25 topics are gold' in J("document.querySelector('#tjpan').innerText"),J("document.querySelector('#tjpan').innerText"))
    J("()=>__tj.fm.fmSave()");g.reload();g.wait_for_timeout(1000);ok('kept after a reload',J("__gd.gdGo('adr')")==25)
    ok('travels in the save code',J("()=>!!__gd.MVK().tt_gold"));ok('no script errors',not er,er);b.close()
print(W,H,'seen',sorted(seen),'ALL PASS' if not bad else 'PROBLEMS',bad)
