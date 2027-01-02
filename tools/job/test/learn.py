# Every question in the game has a quick lesson that opens over it and goes back to it. python3 learn.py W H tag [shots]
import sys,json
from playwright.sync_api import sync_playwright
W,H,TAG=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];SH=len(sys.argv)>4;bad=[]
def ck(ok,m):
    if not ok:bad.append(m)
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':W,'height':H},has_touch=True,color_scheme='dark' if 'dark' in TAG else 'light');er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]))
    g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1');localStorage.setItem('tt_job_sep','1')")
    g.goto('http://localhost:8811/index.html?nw#today');g.wait_for_timeout(500);g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(900)
    J=g.evaluate
    J("""()=>{const F=__tj.FD;F.nm='Test';F.stg=6;F.ng=30;F.xk=9;F.qn=30;F.dr=['ron','shaz','dean','bev','kyle','gary','imran','marek'];F.own=['03','09','02','04','07','05','12','08','11'];F.kd={plan:1,stop:1,night:1,dover:1};__tj.TJ.ui.over='';__tj.tjPaint()}""")
    # ---- the words themselves
    r=J("""()=>{const L=__tj.lrn,o=[];for(const k in L.QL){const x=L.QL[k];if(!__tj.LES[x.k])o.push(k+': no lesson '+x.k);else if(!L.step(x.k,x.s))o.push(k+': no page "'+x.s+'" in '+x.k);if(!x.h||!x.b||k!=='plan'&&!x.r)o.push(k+': empty');const t=JSON.stringify(x);if(/[\\u2014\\u2013]|undefined| {2}/.test(t))o.push(k+': odd text')}
     for(const k in L.QLK)if(!L.QL[L.QLK[k]])o.push('QLK '+k);for(const k in L.QLT)L.QLT[k].forEach(z=>L.QL[z]||o.push('QLT '+k));L.QLY.forEach((z,i)=>z[0]==='*'?L.QL[z.slice(1)]||o.push('QLY '+i+z):__tj.LES[z]||o.push('QLY '+i+z));
     Object.keys(__tj.GJB).forEach(k=>L.QL[k]||o.push('job '+k));Object.keys(L.QSD).forEach(k=>L.QL['s_'+k]||o.push('stop '+k));L.QNS.forEach(z=>L.QLK[z[0]]||o.push('night '+z[0]));Object.keys(__tj.qk.QCAL).forEach(k=>L.QLK[k]||o.push('call '+k));__tj.qk.QKC.concat(__tj.qk.QKX).forEach(x=>L.QLC[x.k]||o.push('check '+x.k));
     for(const id in L.QLP){const t=id.startsWith('tx_')?(__tj.hg.rt.TX.find(q=>q.id===id.slice(3))||{}).t:id[0]==='y'?L.QLY[+id.slice(1)]:(__tj.Q.find(q=>q.id===id)||{}).t;if(!t||!__tj.LES[t].s.some(s=>s.p.some(p=>p.replace(/\\*\\*/g,'').startsWith(L.QLP[id]))))o.push('QLP '+id)}
     // questions from the course: is there a paragraph, and does it hold the answer's figures?
     let n=0,no=0,first=[];__tj.Q.filter(q=>__tj.TOP.includes(q.t)).forEach(q=>{n++;const z=L.q(q);if(!z||!z.p){no++;first.push(q.id)}});o.stat=[n,no,first.slice(0,8)];return{o,stat:o.stat}}""")
    bad+=r['o'];print('questions, without a page:',r['stat'])
    n=J("()=>window.TJ3D?0:1")
    if n:g.add_script_tag(url='http://localhost:8811/job/yard3d.js');g.wait_for_timeout(300)
    r=J("()=>[__tj.lrn.QLY.length,TJ3D.CARDS.length,Object.entries(TJ3D.TRB).filter(([k,t])=>!t.tap).map(([k,t])=>[k,t.v.filter(z=>z.o&&z.o.length).length,(__tj.lrn.QLT[k]||[]).length])]")
    ck(r[0]==r[1],f'quick questions {r[0]} of {r[1]}');[ck(x[1]<=x[2] ,f'trouble {x}') for x in r[2]]
    # ---- on screen: the button is there, it opens, it closes, the question is still there
    LOOK="""()=>{const s=document.querySelector('#tjlrn .tjsh2');if(!s)return null;const w=innerWidth,o=[];s.querySelectorAll('*').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.right>w+1||r.left<-1))o.push(e.className||e.tagName);if(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflow!=='visible')o.push('cut '+e.className)});const r=s.getBoundingClientRect(),x=s.querySelector('.tjx').getBoundingClientRect();return{o,top:r.top,h:s.scrollHeight,vh:s.clientHeight,x:x.width,t:s.querySelector('h2').innerText,txt:s.innerText}}"""
    seen={};shots=0
    def use(name,sel='.lrnb'):
        global shots
        q=J("()=>{const o=document.querySelector('#tjover');return[(o&&o.innerText||document.querySelector('#tjpan').innerText)]}")
        e=g.query_selector(f'#tjover {sel}') or g.query_selector(f'#tjpan {sel}') or g.query_selector(f'#tj {sel}')
        if not e:bad.append(name+': no button');return
        e.scroll_into_view_if_needed();bx=e.bounding_box();ck(bx and bx['height']>=36 and bx['x']>=0 and bx['x']+bx['width']<=W,name+f': button {bx}')
        if SH and shots<130 and name not in seen:g.wait_for_timeout(380);g.screenshot(path=f'/tmp/lrn/{TAG}_{name}_q.png')
        e.click();x=J(LOOK)
        if not x:bad.append(name+': did not open');return
        ck(not x['o'],name+f": {x['t']} {x['o'][:4]}");ck(x['top']>=-1,name+' too tall');ck(x['x']>=40,name+' small close')
        if name not in seen:
            seen[name]=(x['t'],round(x['h']/max(1,x['vh']),2))
            if SH:g.wait_for_timeout(380);g.screenshot(path=f'/tmp/lrn/{TAG}_{name}.png');shots+=1
            d=g.query_selector('#tjlrn details summary')
            if d:d.click();g.wait_for_timeout(30);y=J(LOOK);ck(not y['o'],name+f" more: {y['o'][:4]}")
        how=len(seen)%3
        if how==0:g.keyboard.press('Escape')
        elif how==1:g.click('#tjlrn .tjx')
        else:g.click('#tjlrn .tjb.pri')
        ck(not J("()=>document.querySelector('#tjlrn .tjsh2')"),name+' did not close')
        q2=J("()=>{const o=document.querySelector('#tjover');return[(o&&o.innerText||document.querySelector('#tjpan').innerText)]}");ck(q==q2,name+': the question changed')
    for k in J("()=>Object.keys(__tj.GJB)"):
        J("k=>{const F=__tj.FD;F.jb=[__tj.GJB[k].gen()];__tj.fmClick('fjob','0')}",k);use('job_'+k)
        if k in('def','tac','price'):
            J("()=>{const j=__tj.fmJob();__tj.fmClick('fjt',j.fm==='rows'?(j.bad===0?'1':j.bad<0?'0':'ok'):String(j.O.findIndex(o=>!o[2])))}");use('wrong_'+k)
        J("()=>{__tj.TJ.ui.over='';__tj.tjPaint()}")
    for i in range(J("()=>TJ3D.CARDS.length")):
        J("i=>{const c=TJ3D.CARDS[i];__tj.FX.q={i,f:'priya',who:c[1],t:c[2],o:[[c[3],1],[c[4][0],0],[c[4][1],0]],why:c[5],a:-1};__tj.TJ.ui.over='fq';__tj.tjPaint()}",i);(use(f'card{i}') if i in(0,14,52,88) else ck(J("()=>{const z=__tj.lrn.get('');return !!(z&&z.h&&(z.p||z.b))}"),f'card{i}: no lesson'))
    for t in ('breaks','biz','fin'):
        J("t=>{const q=__tj.fm.fmPickQ([t]);__tj.FX.q={q,i:'b'+q.id,f:'priya',who:'Priya',t:q.q,o:q.o.map((x,i)=>[x,i?0:1,i]),why:q.e||'',a:-1};__tj.TJ.ui.over='fq';__tj.tjPaint()}",t);use('bank_'+t)
    for k,n,_ in r[2]:
        for i in range(n):
            J("([k,i])=>{__tj.FX.tb={k,i,v:'02',L:TJ3D.TRB[k].v[i].o};__tj.TJ.ui.over='ftb';__tj.tjPaint()}",[k,i]);use(f'tb_{k}{i}')
    J("()=>{__tj.FX.tb=null;__tj.TJ.ui.over='';__tj.tjPaint()}")
    J("()=>{__tj.know.teach(__tj.know.fmStTk());__tj.fmClick('ftest','')}");ck((g.query_selector('.lrnb') is None)==J("()=>__tj.FX.ts.real"),'test button')
    if g.query_selector('.lrnb'):use('test')
    J("()=>{__tj.FX.ts=null;__tj.TJ.ui.over='';__tj.tjPaint()}")
    for s in range(1,7):
        for i in range(J("s=>__tj.GCF[s].length",s)):
            J("([s,i])=>{__tj.FD.stg=s;__tj.FD.ci=i;__tj.FD.cs=null;const b=document.createElement('button');const t=document.querySelector('#tj');b.dataset.tj='gcase';t.appendChild(b);b.click();b.remove();document.querySelector('[data-tj=gcgo]').click()}",[s,i]);use('case_'+J("()=>__tj.FD.cs.k"))
    J("()=>{__tj.FD.stg=6;__tj.FD.cs=null;__tj.TJ.ui.over='';__tj.tjPaint()}")
    # shifts: every round of every kind
    for kind in ('gate','plan','stop','night','dover'):
        for rep in range(2 if kind in('stop','night') else 1):
            J("k=>{const K=__tj.qk;if(k==='gate'){K.open({g:30,L:K.deal(30),st:'go'})}else K.open({kind:k,L:K.QKK[k].deal(),x:1,st:'go'})}",kind)
            for i in range(9):
                if J("()=>__tj.qk.Q().st!=='go'"):break
                ty=J("()=>{const q=__tj.qk.Q(),c=q.L[q.i];return c.ty==='call2'?'call2_'+__tj.lrn.QNS.find(z=>z[1]===c.t)[0]:c.ty==='stop'?'stop_'+c.kk:c.ty||'gate'}");use(ty)
                J("()=>{const q=__tj.qk.Q(),c=q.L[q.i];__tj.qk.mark?0:0;c.a=0;c.won=true;if(!c.ty)c.a=c.b<0?'go':c.b;q.i++;if(q.i>=q.L.length){q.i--;q.st='end'}__tj.tjPaint()}")
            J("()=>{__tj.fmClick('fkquit','')}")
    # a call, and the links at the end of a shift
    for k in J("()=>Object.keys(__tj.qk.QCAL)"):
        J("k=>{const K=__tj.qk,x=K.QCAL[k][0];K.open({g:30,L:K.deal(30),st:'go'});const q=K.Q();q.st='call';q.call={key:k,at0:x[0],s:x[1],O:[[x[2][0],2],[x[3][0],0],[x[3][1],0]],why:x[4],l:x[5],a:null,k:'ron',m:100};__tj.tjPaint()}",k);use('call_'+k)
    J("""()=>{const K=__tj.qk;let L;do{L=K.deal(30)}while(L.filter(c=>c.b>=0).length<2);K.open({g:30,L,st:'go'});const q=K.Q();q.L.forEach(c=>{c.a=c.b>=0?'go':'go'});q.i=q.L.length-1;q.st='end';q.sc=40;q.ok=2;q.bon=0;__tj.tjPaint()}""");use('end','.lrnl');
    if SH:g.wait_for_timeout(300);g.screenshot(path=f'/tmp/lrn/{TAG}_endcard.png')
    ck(J("()=>!document.querySelector('#tjover a[href^=\"#lesson\"],#tjpan a[href^=\"#lesson\"]')"),'a link that leaves the game')
    long={k:v for k,v in seen.items() if v[1]>1.02}
    print(W,H,'lessons opened:',len(seen),'that scroll:',len(long),'ALL PASS' if not bad and not er else 'FAIL',sorted(set(bad))[:30],'errors',er[:4])
    b.close()
