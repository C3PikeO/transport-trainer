# full Paper 2 papers inside the game: marking guesses, schedule check, every screen of every firm, both ways of doing it, leaving and coming back, the clock, stage steps, fit. paper.py W H tag [shots]
import sys,re,json
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];pics=len(sys.argv)>4;bad=[]
def ok(n,c,x=''):
    if not c and n not in bad:bad.append(n);print('FAIL',n,str(x)[:500])
FIT=re.search(r'FIT="""(.*?)"""',open('/home/claude/transport-trainer/tools/job/test/firm.py').read(),re.S)[1].replace('\\\\','\\')
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':W,'height':H});g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1');localStorage.setItem('tt_job_sep','1')");g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(1000);J=g.evaluate
    def tap(a):
        g.wait_for_timeout(0)
        r=J("a=>{const e=document.querySelector('[data-tj=\"'+a+'\"]:not([disabled])');if(!e)return 0;e.click();return 1}",a);ok('button '+a.split(':')[0]+' is there',r,(a,J("document.querySelector('#tjover').innerText.slice(0,200)")));return r
    def fit(n):
        f=J(FIT);ok('fit '+n,not f,f)
        o=J("()=>{const s=document.querySelector('#tjover .tjsh2');return s?s.scrollWidth-s.clientWidth:0}");ok('no sideways scroll '+n,o<=1,o)
    def shot(n):
        if pics:g.wait_for_timeout(350);g.screenshot(path=f'/tmp/rv/s/{tag}_{n}.png')
    txt=lambda:J("document.querySelector('#tjover').innerText")
    typ=lambda t:J("t=>{const e=document.querySelector('#tjover #fpw');e.value=t;e.dispatchEvent(new Event('input',{bubbles:true}))}",t)
    D=J("__tj.paper.P2.map(p=>({id:p.id,name:p.name,q:p.q.map(q=>({t:q.t,p:q.p}))}))")
    # marks add up, and every part has a quick lesson
    for P in D:
        for i,q in enumerate(P['q']):
            ok('20 marks',sum(x['m'] for x in q['p'])==20,(P['id'],i))
            for j,x in enumerate(q['p']):ok('enough points to get full marks',sum(z[1] for z in x['pts'])>=x['m'],(P['id'],i,j));ok('lesson',J("([a,b,c])=>{const x=__tj.paper.fpLrn(a,b,c);return !!(x&&x.h&&(x.b||x.p))}",[P['id'],i,j]),(P['id'],i,j))
        ok('a lesson for each part',J("a=>__tj.paper.FPK[a].length",P['id'])==sum(len(q['p']) for q in P['q']),P['id'])
    # not open before Stage 5; a locked line in Stage 4
    base="s=>{const F=__tj.FD;Object.assign(F,{nm:'Kestrel',opn:{all:1},qn:40,stg:s,g:0,own:['03','09'],dr:['ron','shaz'],pa:null});F.n.up=1;__tj.TJ.ui.over='';__tj.tjPaint()}"
    for s in(3,4,5,6):
        J(base,s);J("()=>{__tj.TJ.ui.gt='st';__tj.TJ.ui.over='fgrow';__tj.tjPaint()}");t=txt();ok(f'line in Grow, stage {s}',('Full Paper 2 papers' in t or 'Pass a full Paper 2' in t)==(s>3),t[:300]);fit(f'grow {s}');ok(f'open only from stage 5 ({s})',bool(J("!!document.querySelector('[data-tj=fpl]')"))==(s>4))
    J(base,5);r0=J("__tj.fm.fmRate()")
    J("()=>{__tj.TJ.ui.gt='st';__tj.TJ.ui.over='fgrow';__tj.tjPaint()}");tap('fpl');fit('list');shot('list');ok('nine firms',txt().count('Not started')==9,txt()[:400])
    tot=0
    for n,P in enumerate(D):
        clk=n%2;mode=('good','blank','good','half','good')[n%5];tap('fpo:'+P['id']);fit('intro');n==0 and shot('intro');tap(f'fps:{clk}');fit('home')
        for i,q in enumerate(P['q']):
            tap(f'fpq:{i}');fit('question');n==0 and shot(f'q{i}');tap('fpj:0')
            for j,x in enumerate(q['p']):
                ok('one box',J("document.querySelectorAll('#fpw').length")==1);ans='' if mode=='blank' or mode=='half' and j%2 else x['a'];typ(ans);fit('part');n==0 and i==0 and shot(f'p{j}')
                if n<2 and i==0 and j==1:
                    # leave it, close the app, come back: nothing lost
                    tap('fpx');g.wait_for_timeout(700);g.reload();g.wait_for_timeout(1000);J("()=>{__tj.TJ.ui.over='';__tj.TJ.ui.gt='st';__tj.tjPaint();}");ok('kept',J("j=>__tj.FD.pa.q[0].w[j]",j)==ans);J("()=>{__tj.TJ.ui.over='fgrow';__tj.tjPaint()}");tap('fpl');ok('back at the same part',J("document.querySelector('#fpw')&&document.querySelector('#fpw').value")==ans)
                if not clk:
                    tap('lrn');ok('lesson opens',J("!!document.querySelector('#tjlrn .lrn')"));J("()=>__tj.fmClick('lrnx','',document.body)");ok('answer still there',J("document.querySelector('#fpw').value")==ans)
                else:ok('no lessons with the clock on',J("!document.querySelector('[data-tj=lrn]')"))
                if j+1<len(q['p']):tap(f'fpj:{j+1}')
            if clk:tap('fph')
            else:
                tap('fphand')
                if mode!='good':ok('asks when parts are blank','blank' in txt());fit('blank warning');tap('fphand')
            if not clk:
                got=0
                for j,x in enumerate(q['p']):
                    fit('marking');n==0 and i<3 and shot(f'm{i}{j}');s=J("([i,j])=>__tj.FD.pa.q[i].s[j]",[i,j])
                    if mode=='blank' or mode=='half' and j%2:ok('no ticks for a blank answer',not any(s.values()),s)
                    if mode=='good':
                        for k in range(len(x['pts'])):
                            if not s.get(str(k)):tap(f'fpt:{k}')
                        ok('full marks for all the points',J("([i,j])=>__tj.paper.fpPart(__tj.paper.P2.find(p=>p.id===__tj.FD.pa.id).q[i].p[j],__tj.FD.pa.q[i].s[j])",[i,j])==x['m'])
                    tap('fpmn')
                fit('question marks');n==0 and shot(f'end{i}');tap('fph')
        if clk:
            ok('clock on screen',re.search(r'2:1[45]:\d\d',J("document.querySelector('#fpck').textContent")));tap('fpin');fit('hand in');tap('fpin')
            for i,q in enumerate(P['q']):
                tap(f'fpq:{i}')
                for j,x in enumerate(q['p']):
                    fit('marking late')
                    if mode=='good':
                        s=J("([i,j])=>__tj.FD.pa.q[i].s[j]",[i,j])
                        for k in range(len(x['pts'])):
                            if not s.get(str(k)):tap(f'fpt:{k}')
                    tap('fpmn')
                tap('fph')
        fit('result');t=re.search(r'(\d+) of 60',txt());T=int(t[1]) if t else -1;ok('60 for full answers' if mode=='good' else '0 for nothing' if mode=='blank' else 'something in between',T==60 if mode=='good' else T==0 if mode=='blank' else 5<T<50,(P['id'],mode,T,txt()[:200]));(n<2 or mode=='half') and shot(f'result{n}')
        ok('same marks as the training',J("a=>{const s=__tj.paper.st().p2;return [0,1,2].reduce((t,i)=>t+s[a+i],0)}",P['id'])==T)
        tap('fpend');tot+=T>=30;ok('passed count',J("__tj.paper.fpN()")==tot,(J("__tj.paper.fpN()"),tot))
    fit('list full');shot('list2');ok('10% more for each firm',abs(J("__tj.fm.fmRate()")/r0-(1+.1*tot))<.02,(J("__tj.fm.fmRate()")/r0,tot))
    # a better go at one question keeps the best mark of each; giving up keeps the marks
    tap('fpo:'+D[1]['id']);tap('fps:0');tap('fpq:0');tap('fpj:0');typ('x');tap('fpj:-1');tap('fph');tap('fpdrop');ok('asks first',J("!!__tj.FD.pa"));tap('fpdrop');ok('given up',J("!__tj.FD.pa"));ok('marks stay',J("__tj.paper.fpN()")==tot)
    # the clock: only runs on screen, warns at the end, never locks him out
    tap('fpo:a');tap('fps:1');u=J("__tj.FD.pa.used");g.wait_for_timeout(2300);ok('clock runs',1<=J("__tj.FD.pa.used")-u<=3);tap('fpx');u=J("__tj.FD.pa.used");g.wait_for_timeout(2200);ok('clock stops when you leave',J("__tj.FD.pa.used")==u);J("()=>{__tj.TJ.ui.gt='st';__tj.TJ.ui.over='fgrow';__tj.FD.pa.used=8098;__tj.tjPaint()}");tap('fpl');g.wait_for_timeout(3300);ok('time up message','2 h 15' in J("document.querySelector('#tj').innerText"));fit('over time');shot('over');ok('still open',tap('fpq:0'));tap('fph');tap('fpdrop');tap('fpdrop')
    # the last stage: test, then a paper, then every question, then every firm, then done
    J(base,6);seq=J("""()=>{const F=__tj.FD,S=__tj.paper.st(),k=[];F.g=__tj.GOL[6].length;const keep=S.p2;S.p2={};__tj.know.teach(__tj.TOP);k.push(__tj.fmStep().k);F.ts[6]=18;k.push(__tj.fmStep().k);__gd.TOP.slice(0,5).forEach(k=>__gd.gdItems(k).forEach(x=>__gd.GD().d[x.id]=99999));k.push(__tj.fmStep().t);__tj.TJ.ui.over='';__tj.tjPaint();k.push(document.querySelector('.ygoal').innerText);S.p2={a0:10,a1:10,a2:10};k.push(__tj.fmStep().t);__gd.TOP.forEach(k=>__gd.gdItems(k).forEach(x=>__gd.GD().d[x.id]=99999));const q=S.q;__tj.know.fmQs().forEach(x=>q[x.id]=q[x.id]||[1,1,0,0,1]);k.push(__tj.fmStep().t);__tj.paper.P2.forEach(p=>[0,1,2].forEach(i=>S.p2[p.id+i]=10));k.push(__tj.fmStep().t);S.p2={a0:9,a1:10,a2:10};k.push(__tj.fmStep().t);return k}""");print(seq)
    ok('order of the last steps',seq[0]=='test' and seq[1]=='gold' and seq[2]=='Pass a full Paper 2' and seq[4]=='Turn every topic gold' and seq[5]=='Pass every Paper 2 firm' and 'global brand' in seq[6] and seq[7]=='Pass a full Paper 2',seq);shot('goal');fit('goal bar')
    print(W,H,'ALL PASS' if not bad and not er else 'PROBLEMS',bad,'errors',er[:3]);b.close()
