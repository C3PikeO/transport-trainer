# A stage's test asks something new each time it's taken. python3 retest.py (http.server on 8811). Plays 8 tries of Stages 1, 4 and 12 with the fewest questions taught; 'faults' must be 0
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':393,'height':793});g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
    g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1')");g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(1200);J=g.evaluate
    bad=0
    for stage in (1,4,12):
        r=J("""S=>{const F=__tj.FD,O=__tj.one;F.nm='Test';F.stg=Math.ceil(S/2);F.hf=S%2?0:1;F.qn=9;F.ng=9;F.n.sh=6;for(const k in F.seen)if(k[0]==='t')delete F.seen[k];
        const tk=O.tk?O.tk(S):[...O.ST[S].tm,...O.ST[S].neb,...O.ST[S].adr,...O.ST[S].dgsa];__tj.know.teach(tk);const st=__tj.know.st(),pool=Object.keys(st.q).length,out=[];let had=new Set,txt=new Set;
        for(let t=0;t<8;t++){__tj.TJ.ui.over='';__tj.fmClick('ftest','',document.body);const X=__tj.FX.ts;if(!X){out.push('no test');break}let same=0,rew=0,top=new Set,bad=0;
        X.L.forEach((x,i)=>{const id=(x.q._ref||x.q).id;if(txt.has(x.q.q))same++;txt.add(x.q.q);if(x.q._ref)rew++;if(had.has(id)&&!x.q._ref)bad++;had.add(id);top.add(x.q.t);if(x.q.o.length!==4||new Set(x.q.o).size!==4)bad++;
        const w=Math.random()<.4?1:0;__tj.fmClick('fta',String(w),document.body);__tj.fmClick('ftn','',document.body)});
        out.push(`try ${t+1}: ${X.L.length} q, ${top.size} topics, same words ${same}, reworded ${rew}, faults ${bad}`)}return{pool,tk:tk.length,out}}""",stage)
        print(stage,r['pool'],r['tk'],*r['out'],sep='\n  ');bad+=sum('faults 0' not in x for x in r['out'])
    print('ALL PASS' if not bad else 'FAULTS')
