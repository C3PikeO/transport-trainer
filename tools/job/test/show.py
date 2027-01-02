# "Stuck? Show me": follow it, and nothing but it, from the start to the end of each job. W H [levels] ; G=sign,mix,... ; PORT. Plain versions (3D off) unless GL=1
import sys,os
from playwright.sync_api import sync_playwright
W,H=int(sys.argv[1]),int(sys.argv[2]);LV=[int(x) for x in (sys.argv[3] if len(sys.argv)>3 else '1,3,5,8').split(',')]
G=os.environ.get('G','load,ws,safe,inv,sign,mix,week,price,wall,lot').split(',');GL=os.environ.get('GL');PORT=os.environ.get('PORT','8811')
A=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] if GL else []
bad=[]
with sync_playwright() as p:
    b=p.chromium.launch(args=A);g=b.new_page(viewport={'width':W,'height':H});g.set_default_timeout(8000)
    g.on('pageerror',lambda e:(bad.append('error '+str(e)[:300]),print('ERR',str(e)[:400])))
    g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_wb','1');"+("" if GL else "localStorage.setItem('tt_job_no3d','1')"))
    g.goto(f'http://localhost:{PORT}/index.html?nw#job');g.wait_for_function("()=>window.__tj&&__tj.hg&&document.querySelector('#tj')",timeout=60000);g.wait_for_timeout(1500)
    J=g.evaluate
    # one step: press Show me, then do what it rings
    STEP="""()=>{const h=__tj.hg,g=h.cur();if(!g)return['gone'];if(g.done!==undefined||document.querySelector('#tjhg .hge'))return['end'];const x=g.x,q=s=>document.querySelector('#tjhg '+s),k=g.g,vis=e=>e&&!e.hidden&&e.offsetParent!==null;
    const say=()=>(q('.hgsay')||{}).innerText||'';
    if(k==='load'){if(x.O&&!x.qd&&q('.hlq')){const i=x.O.findIndex(o=>o[1]===1);h.G.load.ans(g,i);return['ask']}if(x.ph===2||x.ph===1&&x.qd&&!x.R)return['wait']}
    if(k==='inv'&&x.st&&x.st.t!=='look'){const nx=q('.csn');if(nx){nx.click();return['next']}const i=(x.L||[]).findIndex(o=>o[1]);const e=document.querySelectorAll('#tjhg .hcc button')[i];if(e){e.click();return['ans']}return['wait']}
    if(k==='ws'&&x.ph||k==='safe'&&x.cur){if(k==='safe'){if(x.a!==0)h.G.safe.act(g,'o.0');else h.G.safe.act(g,'done');return['fix']}return['ws']}
    if(k==='wall'&&x.ph==='ask'){const L=x.L[x.ask[x.ai]];h.G.wall.act(g,'q.'+L.iv);return['ask']}
    if((k==='wall'||k==='week')&&x.ph==='ev'){const e=x.e;if(e.ask){if(k==='week')h.G.week.act(g,'y.'+(e.can?1:0));else h.G.wall.act(g,'y.'+e.O.findIndex(o=>o[1]===1))}else h.G[k].act(g,'e');return['ev']}
    if(k==='wall'&&x.ph==='run'||k==='week'&&x.ph==='run')return['wait'];
    if(k==='price'&&(x.ph==='out'||x.ph==='terms')){if(x.ph==='terms')h.G.price.act(g,'t.1');else if(x.res)h.G.price.act(g,'next');else return['wait'];return['out']}
    if(k==='sign'&&x.go){if(x.nx&&q('footer .pri'))q('footer .pri').click();return['wait']}
    const s=q('.hgsh');if(!vis(s))return['none',say(),x.ph||x.st&&x.st.t||''];const sl=g.slip;s.click();return['shown',say(),sl]}"""
    DO="""()=>{const h=__tj.hg,g=h.cur(),x=g.x,k=g.g,q=s=>document.querySelector('#tjhg '+s),t=q('.hgsay').innerText;
    const ring=q('.shw');
    if(k==='load'){if(x.tip){const p=x.P.find(p=>p.id===x.tip.id);h.G.load.tap(g,p);h.G.load.untip(g);h.G.load.place(g);h.G.load.bars(g);h.G.load.foot(g);return 'moved'}const e=q('.hlst .tip');if(e){e.click();return 'row'}const pt=q('.hlp.tip');if(pt){const p=x.P.find(p=>p.e===pt);h.G.load.tap(g,p);h.G.load.untip(g);h.G.load.place(g);h.G.load.bars(g);h.G.load.foot(g);return 'off'}const lv=q('footer [data-tj="hga:leave"]');if(/Leave it behind/.test(t)&&lv){lv.click();return 'leave'}const b=q('footer .pri:not([disabled])');if(b){b.click();return 'btn '+b.innerText}return ''}
    if(k==='ws'){const b=q('.wsf.hint');if(b){b.click();return 'ws'}return 'again'}
    if(k==='safe'){return x.cur?'found':'again'}
    if(k==='inv'){if(/Photograph/.test(t))h.G.inv.act(g,'m.1');else if(/elsewhere/.test(t))h.G.inv.act(g,'m.0');return 'inv'}
    if(k==='mix'&&x.sel>=0){const m=q('.shw');if(m){m.click();return 'put'}return ''}
    if(k==='wall'){const m=/in week (\\d+)/.exec(t);if(/Take it off/.test(t)){ring.click();return 'off'}if(m&&!ring.matches('footer *')){const s=x.hs.find(p=>p.v===x.sel&&p.k===x.k&&p.w>x.now&&!x.P.some(q=>q.v===p.v&&q.k===p.k&&q.w===p.w));h.G.wall.put(g,x.sel,x.k,s.w);return 'put'}}
    if(k==='lot'){const m=/(up|down|left|right)(?:, (\\d+) space|: 1 space)?/.exec(t),i=ring?+ring.dataset.k:-1;const M=/(up|down|left|right)(, (\\d+) space| ?, 1 space)?/.exec(t);let n=M&&M[3]?+M[3]:1;if(/out of the gate/.test(t))n=h.G.lot.room(x,0)[1];if(M[1]==='up'||M[1]==='left')n=-n;h.G.lot.go(g,i,n);return 'slide'}
    if(k==='price'){if(x.ph==='num'||x.ph==='mar'){const m=/£([\\d,]+)\\.?$/.exec(t.trim());const v=m[1].replace(/,/g,'');[...v].forEach(c=>h.G.price.act(g,'n.'+c));h.G.price.act(g,'n.k');return 'num '+v}if(x.ph==='price'){if(/Leave/.test(t)){h.G.price.act(g,'leave');return 'leave'}const m=/About £([\\d,]+)/.exec(t);x.p=+m[1].replace(/,/g,'');h.G.price.act(g,'send');return 'price'}}
    if(ring){ring.click();return 'ring'}return ''}"""
    for k in G:
        for lv in LV:
            J("([k,l])=>__tj.hg.open(k,l)",[k,lv]);g.wait_for_timeout(900 if not GL else 1800);n=0;idle=0;log=[];res='';last=''
            while n<260:
                n+=1;s=J(STEP)
                if s[0] in('end','gone'):res='ok';break
                if s[0]=='ws':res='ok';break
                if s[0]=='wait':
                    if k=='load' and J("()=>{const x=__tj.hg.cur().x;return x.ph===2}"):res='ok';break
                    g.wait_for_timeout(250);idle+=1
                    if idle>80:res='stuck waiting';break
                    continue
                if s[0]=='none':
                    g.wait_for_timeout(250);idle+=1
                    if idle>24:res='no Show me: '+str(s);break
                    continue
                idle=0
                if s[0]=='shown':
                    g.wait_for_timeout(60);d=J(DO);log.append((s[1],d))
                    if not d:res='nothing to do: '+s[1];break
                    if len(log)>12 and len(set(log[-10:]))==1:res='going round: '+str(log[-1]);break
                g.wait_for_timeout(120)
            sl=J("()=>{const g=__tj.hg.cur();return g?g.slip:0}")
            ok=res=='ok' and sl==0
            print(('ok  ' if ok else 'BAD '),k,lv,res,'slips',sl,'shown',len(log),flush=True)
            if not ok:bad.append(f'{k} {lv}: {res} {sl}');print('   ',log[-5:])
            J("()=>{__tj.hg.shut()}");g.wait_for_timeout(200)
    b.close()
print('ALL PASS' if not bad else 'PROBLEMS\n'+'\n'.join(bad))
