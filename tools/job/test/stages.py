# The 12 stages with all four courses mixed in (src/job_one.js). python3 tools/job/test/stages.py W H tag [shots]; needs http.server on 8811 (or PORT) and /tmp/rv/s for pictures
# Checks: every topic of every course is in exactly one stage, every goal can be reached and shown, every sheet fits at every stage, firms from before move over, a real run of shifts mixes the courses,
# a course can be left out and put back, the test, moving up, the end, a reload.
import sys,os,json
from playwright.sync_api import sync_playwright
W,H,TAG=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];SH=len(sys.argv)>4;U=f"http://localhost:{os.environ.get('PORT','8811')}/index.html?nw#job";bad=[]
def ok(n,c,x=''):
    if not c:bad.append(n);print('  BAD',n,str(x)[:300])
FIT="""()=>{const o=[],W=innerWidth;document.querySelectorAll('#tj button,#tj p,#tj b,#tj h2,#tj h3,#tj span,#tj summary').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width||!r.height||getComputedStyle(e).visibility==='hidden'||e.closest('svg,.ytags,#tjby,#tjfx,.ylf,.ywjl'))return;if(r.left<-2||r.right>W+2)o.push('side '+e.className+' '+e.textContent.slice(0,40));if(e.matches('button')&&e.scrollWidth>e.clientWidth+3)o.push('cut '+e.className+' '+e.textContent.slice(0,40))});return [...new Set(o)].slice(0,5)}"""
with sync_playwright() as p:
    b=p.chromium.launch()
    def page(save=None):
        c=b.new_context(viewport={'width':W,'height':H});g=c.new_page();g.on('pageerror',lambda e:ok('script error',0,str(e)[:300]))
        g.add_init_script("if(!localStorage.getItem('tt_job_no3d')){localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1');%s}"%(f"localStorage.setItem('tt_job_firm',{json.dumps(json.dumps(save))})" if save else ''));g.goto(U);g.wait_for_timeout(1300);return c,g,g.evaluate
    c,g,J=page();shot=lambda n:g.screenshot(path=f'/tmp/rv/s/{TAG}_{n}.png') if SH else None
    # ---- the plan itself
    w=J("()=>{const o=[],F=__tj.FD,k=[F.stg,F.hf];for(let n=1;n<13;n++){F.stg=Math.ceil(n/2);F.hf=n%2?0:1;for(const g of __tj.one.gl(n))if(!__tj.kit.GWY[g[0]]&&!/^Finish/.test(g[0]))o.push(n+' '+g[0])}F.stg=k[0];F.hf=k[1];return o}");ok('every goal has a reason',not w,w)
    r=J(r"""()=>{const O=__tj.one,S=O.ST.slice(1),o=[],n=c=>S.flatMap(s=>s[c]);const want={tm:__tj.TOP,neb:__gd.cp.all('neb'),adr:__gd.AZT,dgsa:__gd.cp.all('dgsa')};for(const c in want){const a=n(c),w=want[c];if(new Set(a).size!==a.length)o.push(c+' twice');for(const k of w)if(!a.includes(k))o.push('missing '+k);for(const k of a)if(!w.includes(k))o.push('unknown '+k)}S.forEach((s,i)=>{if(!s.tm.length)o.push('no TM topics in '+(i+1));if(i<5&&s.adr.length||i<7&&s.dgsa.length)o.push('ADR or DGSA too early: '+(i+1));const m=[...s.tm,...s.neb,...s.adr,...s.dgsa].length;if(m<6||m>14)o.push('stage '+(i+1)+' has '+m+' topics')});const G=S.map(s=>s.s+':'+s.g.filter(x=>typeof x==='number'));for(let s=1;s<7;s++){const L=S.filter(x=>x.s===s).flatMap(x=>x.g.filter(z=>typeof z==='number')),al=__tj.GOL[s].map((g,i)=>[g[0],i]).filter(z=>!/^Finish \d/.test(z[0]));for(const z of al)if(!L.includes(z[1]))o.push('goal lost: '+z[0])}const B=S.flatMap(s=>s.g.filter(x=>typeof x==='string'));if(new Set(B).size!==18||B.length!==18)o.push('things to buy: '+B);return o}""");ok('every topic, goal and purchase has its stage',not r,r)
    # what is bought comes no earlier than the topic it is about, and in the order it is needed
    r=J(r"""()=>{const O=__tj.one,at=O.at,o=[],g=x=>O.ST.findIndex(s=>s&&s.g.includes(x)),i=x=>g(x)*100+O.ST[g(x)].g.indexOf(x);for(const[x,k]of[['neb.walk','nbveh'],['neb.cam','nbveh'],['neb.lev','nbchem'],['adr.kit','adequ'],['adr.crs','adcard'],['adr.tk','adtnk'],['dgsa.adr','dgrol'],['dgsa.car','dgrep'],['dgsa.web','dgrol']])if(g(x)<at(k))o.push(x+' before '+k);if(!(i('adr.kit')<i('bd.sign')&&i('adr.crs')<i('bd.sign')&&i('bd.sign')<i('bd.spill')&&i('bd.spill')<i('bd.mix')&&i('dgsa.adr')<i('dgsa.car')))o.push('dangerous goods out of order');if(at('nbexam')<Math.max(...__gd.cp.all('neb').map(at))||at('dgcase')<12)o.push('exam technique before the course is done');return o}""");ok('things come in the order they are needed',not r,r)
    # ---- everything that tests a topic waits for the stage that teaches it: hands-on jobs, desk jobs, checks at the gate, the kinds of shift and what's in them
    r=J(r"""()=>{const o=[],F=__tj.FD,A=__tj.one.at,H=__tj.hg,K=__tj.kit,sv=JSON.stringify(F);for(const k in H.D){if(!K.GBD[k])continue;const s=K.bdS(k),a=A(H.T[k][0]);if(a>s||a<s-1)o.push(`game ${k} opens in ${s}, taught in ${a}`)}
    for(let n=1;n<13;n++){F.stg=Math.ceil(n/2);F.hf=n%2?0:1;F.own=['03','09','02','04','07','05','12','08','11'].slice(0,[0,1,4,9][Math.min(3,F.stg)]);F.dr=['ron','bev','dean','shaz','marek','gary','kyle','imran'].slice(0,F.own.length);F.t2=F.t2||{};F.ng=20;F.gn=9;['adr','neb','dgsa'].forEach(c=>{if(!__tj.one.st(c))__tj.one.open(c,1)});__tj.one.sync();F.kn=null;F.xk=9;
    if(!H.T||![...Object.keys(H.D)].some(k=>K.GBD[k]&&K.bdS(k)===n)&&n<10)o.push('no new game in stage '+n);
    const say=(w,l)=>{if(l&&A(l)>n)o.push(`stage ${n}: ${w} is on ${l}, taught in ${A(l)}`)};
    F.jb=[];for(let i=0;i<40;i++){F.jb=[];__tj.fmDeal();const j=F.jb[0];if(!j)o.push('no desk job in '+n);else if(j.k!=='inv')say('desk '+j.k,__tj.GJB[j.k].tk)}
    for(let i=0;i<20;i++)for(const c of __tj.qk.deal(20))if(!c.ty)c.f.forEach(f=>say('gate '+f.k,(__tj.qk.QKC.find(x=>x.k===f.k)||__tj.qk.QKX.find(x=>x.k===f.k)||{}).l));
    if(n>4)for(let i=0;i<10;i++)__tj.qk.QKK.stop.deal().forEach(c=>say('stop '+c.kk,c.l));
    for(const c of __tj.one.in()){const Z=c==='adr'?__az.AZK:__gd.CPD[c].K,L=__tj.one.ks(c);if(!L.length)o.push(`no kind of shift for ${c} in ${n}`);for(const k of L){say(c+' '+k,__tj.one.nq[c][k]);if(k==='haz')continue;for(let i=0;i<12;i++){const M=Z[k].main();if(M.length<5)o.push(`${c} ${k} short in ${n}: ${M.length}`);M.forEach(x=>say(c+' '+k+' round',x.l))}}}
    for(let i=0;i<30;i++)for(const c of __tj.one.in()){const x=__tj.one.round(c,[]);if(x)say(c+' round',x.l||(x.q&&x.q.t))}}
    Object.assign(F,JSON.parse(sv));delete F.ad;delete F.cx;delete F.kn;delete F.t2;return [...new Set(o)]}""");ok('everything waits for its topic',not r,r)
    c.close();c,g,J=page()
    # ---- a new firm: real shifts, answered right 9 times in 10
    J("()=>{__tj.FD.nm='Test'}");kinds=set();mix=0;sh=0;PLAY="""()=>{const T=__tj,q=T.TJ.ui.q;if(!q)return null;if(q.st==='end')return 'end';const c=q.L[q.i];if(q.st==='go'&&T.qk.ok(c)===null){if(!c.ty)c.b<0?T.qk.go():T.qk.bad(c.b);else T.qk.mark(c,0,Math.random()<.9,{share:.3,ms:0})}else{q.ta=0;T.qk.next()}return q.st}"""
    def shift():
        J("()=>{const u=__tj.TJ.ui;u.over='';u.q=null;__tj.tjPaint()}");B="document.querySelector('#tjpan :is([data-tj=fkstart],[data-tj=fkday])')";ok('one shift button',J("()=>document.querySelectorAll('#tjpan :is([data-tj=fkstart],[data-tj=fkday])').length")==1);lab=J('()=>'+B+'.innerText');J('()=>'+B+'.click()')
        q=J("()=>{const q=__tj.TJ.ui.q;return{k:q.kind,n:q.n,ck:q.ck||q.az||'',c:q.cp||(q.kind==='adr'?'adr':'tm'),L:q.L.map(c=>c.ty?(c.l||''):c.az?'az':'gate')}}");f=J(FIT);ok('shift fits',not f,f)
        for _ in range(120):
            if J(PLAY) in('end',None):break
        n=J("()=>document.querySelector('.qknt')&&document.querySelector('.qknt').innerText||''");J("()=>__tj.fmClick('fkquit','',document.body)");return lab,q,n
    co=lambda k:J("k=>['neb','adr','dgsa'].find(c=>__tj.one.ST.some(s=>s&&s[c].includes(k)))||(k==='az'?'adr':'')",k)
    for i in range(16):
        lab,q,n=shift();sh+=1;ok('shift number goes up by one',q['n']==i+1,(q['n'],i+1));kinds.add(q['c'])
        if q['c']!='tm':ok('a driver at the gate in theirs' ,'gate' in q['L'] or q['ck'] in('gate','tnk'),q);ok('note says the stage','Stage' in n,n)
        if q['k']=='gate' and i>5:mix+=any(co(x) for x in q['L'])
        if i in(4,8):shot(f'front{i}')
    ok('only the first two courses at the start',kinds=={'tm','neb'},kinds);ok('gate shifts have a round of theirs in',mix>=2,mix);ok('16 shifts done',J("__tj.FD.n.sh")==16 and J("__tj.FD.qn")==16)
    J("()=>{const F=__tj.FD;F.stg=5;F.hf=0;F.g=0;F.t2={};for(let i=1;i<9;i++)F.t2[i]=8;__tj.one.sync()}");kinds=set()
    for i in range(18):lab,q,n=shift();kinds.add(q['c'])
    ok('all four by Stage 9',kinds=={'tm','neb','adr','dgsa'},kinds)
    ok('no tabs for the courses',J("!document.querySelector('.cpsw')"))
    # ---- leave one out, put it back
    J("()=>__tj.fmClick('fgrow','ad',document.body)");f=J(FIT);ok('courses fit',not f,f);shot('courses');J("()=>__tj.fmClick('fcx','dgsa',document.body)");ok('left out',J("()=>!__tj.one.tk(9).some(k=>__gd.cp.all('dgsa').includes(k))&&!__tj.one.in().includes('dgsa')"))
    for i in range(6):lab,q,n=shift();ok('left out means none of it',q['c']!='dgsa' and not any(co(x)=='dgsa' for x in q['L']),q)
    J("()=>__tj.fmClick('fcx','dgsa',document.body)");ok('back in',J("()=>__tj.one.in().includes('dgsa')"));c.close()
    # ---- every stage: sheets, goals, test, moving up
    c,g,J=page();J("()=>{const F=__tj.FD;Object.assign(F,{nm:'Hussey Inc',qn:9,ng:6,opn:{all:1},t2:{},hf:0,co:3});F.n.sh=9;F.n.up=3;['adr','neb','dgsa'].forEach(c=>__tj.one.open(c))}")
    for n in range(1,13):
        ok('stage number',J("__tj.one.SN()")==n,(n,J("__tj.one.SN()")));J("()=>{__tj.FD.b=1e13;__tj.TJ.ui.over='';__tj.tjPaint()}")
        for ov,gt in(('',''),('fgrow','st'),('fgrow','tp'),('fgrow','ad'),('fgrow','map'),('fsheet',''),('fgo',''),('fhands','')):
            J("([o,t])=>{const u=__tj.TJ.ui;u.over=o;if(t)u.gt=t;__tj.tjPaint()}",[ov,gt]);f=J(FIT);ok(f'stage {n} {ov}{gt} fits',not f,f);t=J("()=>document.querySelector('#tj').innerText");ok(f'stage {n} {ov}{gt} words','undefined' not in t and 'NaN' not in t and '[object' not in t,t[:200])
            if n in(2,5,9,12) and ov=='fgrow':shot(f's{n}{gt}')
        L=J("n=>__tj.one.gl(n).length",n)
        for i in range(L):
            J("()=>{__tj.TJ.ui.over='';__tj.tjPaint()}");s=J("()=>{const s=__tj.fmStep();return{k:s.k,t:s.t,ok:s.ok,buy:s.buy||'',n:s.n,of:s.of}}");ok(f'stage {n} goal {i} shows',s['k']=='goal' and s['t'] in J("()=>document.querySelector('#tjpan .ygoal').innerText"),s);f=J(FIT);ok(f'stage {n} goal {i} fits',not f,f)
            if s['buy']:
                J("()=>document.querySelector('#tjpan .ygoal').click()");ok('bought '+s['buy'],J("()=>__tj.fmStep().ok"),s)
            else:J("()=>{const F=__tj.FD,g=__tj.one.gl(__tj.one.SN())[F.g];g[1]=()=>g[2];F.g++}")
            if s['buy']:J("()=>document.querySelector('#tjpan .ygoal').click()")
        s=J("()=>__tj.fmStep().k");ok(f'stage {n} asks for the topics next',s=='know',s);J("()=>__tj.know.teach(__tj.know.fmStTk())");J("()=>{__tj.TJ.ui.over='';__tj.tjPaint()}");s=J("()=>__tj.fmStep()");ok('then the test',s['k']=='test' and (('final' in s['t']) if n==12 else f'Stage {n} test' in s['t']),s)
        J("()=>document.querySelector('#tjpan .ygoal').click()");T=J("()=>{const t=__tj.FX.ts;return[t.real,t.L.length,t.p,t.L.every(x=>__tj.know.fmStTk().includes(x.q.t)&&__tj.know.taught(x.q._ref||x.q)),new Set(t.L.map(x=>x.q.t)).size]}");ok(f'stage {n} test is real, on what has been taught',T[0] and T[1:3]==([20,16] if n==12 else [10,8]) and T[3] and T[4]>=6,T);f=J(FIT);ok('test fits',not f,f)
        if n==3: # failing it changes nothing
            for _ in range(10):J("()=>{__tj.fmClick('fta','1',document.body);__tj.fmClick('ftn','',document.body)}")
            ok('failed test',J("()=>!__tj.FD.t2[3]&&__tj.one.SN()===3"));t=J("()=>document.querySelector('.fmte').innerText");ok('says what to do','You need 8' in t,t);shot('fail');J("()=>{__tj.know.teach(__tj.know.fmStTk());__tj.fmClick('ftest','',document.body)}")
        for _ in range(T[1]):J("()=>{__tj.fmClick('fta','0',document.body);__tj.fmClick('ftn','',document.body)}")
        ok(f'stage {n} passed',J("n=>__tj.FD.t2[n]>0",n))
        if n<12:
            J("()=>{__tj.TJ.ui.over='';__tj.FD.b=0;__tj.tjPaint()}");ok('no money, no move',J("()=>{const n=__tj.one.SN();__tj.fmClick('fup2','',document.body);return __tj.one.SN()===n}"));J("()=>{__tj.FD.b=1e13;__tj.TJ.ui.over='';__tj.tjPaint();document.querySelector('#tjpan .ygoal').click()}");ok('up',J("()=>__tj.TJ.ui.over==='fup2'"));f=J(FIT);ok(f'moving up to {n+1} fits',not f,f);t=J("()=>document.querySelector('.fmup').innerText");ok('news',"undefined" not in t and 'New topics' in t,t)
            if n in(1,2,8):g.wait_for_timeout(400);shot(f'up{n+1}')
            J("()=>__tj.fmClick('over','',document.body)")
            st=J("()=>[__tj.FD.stg,__tj.one.st('adr'),__tj.one.st('neb'),__tj.one.st('dgsa')]");ok('the courses keep up',st[2]>=min(5,st[0]) and (n<6 or st[1]>=st[0]) and (n<8 or st[3]>=st[0]),st)
    J("()=>{__tj.TJ.ui.over='';__tj.tjPaint()}");ok('papers open after the last stage',J("()=>__tj.one.st('adr')===7&&__gd.gdOpen('tm')&&__gd.gdOpen('adr')&&__gd.gdOpen('neb')"));f=J(FIT);ok('end fits',not f,f);shot('end')
    for gt in('st','tp','ad'):J("t=>{const u=__tj.TJ.ui;u.over='fgrow';u.gt=t;__tj.tjPaint()}",gt);f=J(FIT);ok('end '+gt+' fits',not f,f)
    w=J("()=>{__tj.fm.fmSave();return JSON.stringify([__tj.FD.t2,__tj.FD.stg,__tj.FD.hf])}");g.reload();g.wait_for_timeout(1300);ok('kept after a reload',J("()=>JSON.stringify([__tj.FD.t2,__tj.FD.stg,__tj.FD.hf])")==w);c.close()
    # ---- firms from before
    N={'v':2,'b':7000,'tot':9000,'own':['03'],'dr':['ron'],'nm':'Old','n':{'sh':5,'up':4,'jb':3},'qn':5,'ng':5,'opn':{'all':1}}
    for save,want in(({**N,'stg':1,'g':2},(1,2)),({**N,'stg':1,'g':6},(2,1)),({**N,'stg':1,'t2':{},'hf':0,'g':4},(1,4)),({**N,'stg':1,'t2':{'1':9},'hf':1,'g':1},(2,1)),({**N,'stg':1,'gv':2,'t2':{},'hf':0,'g':8,'gx':[]},(1,7)),({**N,'stg':1,'gv':4,'t2':{},'hf':0,'g':6,'gx':[]},(1,6)),({**N,'stg':1,'gv':4,'t2':{},'hf':0,'g':8,'gx':[]},(1,7)),({**N,'stg':1,'gv':4,'t2':{},'hf':0,'g':9,'gx':[]},(1,9)),({**N,'stg':1,'gv':4,'t2':{'1':9},'hf':1,'g':3,'gx':[]},(2,3)),({**N,'stg':1,'gv':2,'t2':{},'hf':0,'g':9,'gx':[]},(1,99)),({**N,'stg':1,'gv':2,'t2':{'1':9},'hf':1,'g':3,'gx':[]},(2,1)),({**N,'stg':1,'gv':3,'t2':{},'hf':0,'g':4,'gx':[]},(1,4)),({**N,'stg':2,'gv':3,'t2':{'1':8,'2':8},'hf':0,'g':5,'gx':[]},(3,5)),({**N,'stg':4,'gv':3,'t2':{'1':8},'hf':0,'g':6,'gx':[]},(7,5)),({**N,'stg':3,'g':2,'ts':{'1':9,'2':8},'ad':{'st':5,'on':1,'g':0,'n':{'sh':9},'s0':{},'kd':{'gate':3},'gn':3,'ts':{},'ex':{},'pr':{}}},(5,2)),({**N,'stg':4,'g':9,'ts':{'1':9,'2':8,'3':8}},(8,2)),({**N,'stg':2,'g':12,'ts':{'1':9,'2':8}},(4,99)),({**N,'stg':6,'g':9,'ts':{str(i):9 for i in range(1,7)}},(12,99))):
        c,g,J=page(save);r=J("()=>{__tj.TJ.ui.over='';__tj.tjPaint();const s=__tj.fmStep();return[__tj.one.SN(),__tj.FD.g,s.k,s.t,__tj.one.st('adr'),!!(__tj.FD.ad&&__tj.FD.ad.on)]}");ok(f"stage {save['stg']} goal {save['g']} moves to {want}",tuple(r[:2])==want and not r[5],r);ok('something to do next',r[3] and 'undefined' not in r[3],r)
        if save['stg']==3:ok('an ADR step further on stays',r[4]==5,r)
        c.close()
    b.close();print(TAG,W,H,'FAILED %d'%len(bad) if bad else 'all fine');print('\n'.join(sorted(set(bad))[:20]))
