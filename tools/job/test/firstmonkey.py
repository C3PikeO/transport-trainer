# Random taps, drags and keys in the first-person jobs, with leaving and coming back. firstmonkey.py seed steps (http.server on 8811, or PORT)
import json,os,sys,random
from playwright.sync_api import sync_playwright as P
HERE=os.path.dirname(os.path.abspath(__file__));exec("def save("+open(HERE+'/deal.py').read().split("def save(")[1].split("FIT=")[0])
R=random.Random(int(sys.argv[1]));N=int(sys.argv[2]);er=[];KS=['couple','border','brake','tank','spill','lift']
with P() as p:
    b=p.chromium.launch(args='--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist'.split());g=b.new_context(viewport={'width':393,'height':600},reduced_motion='reduce').new_page();g.on('pageerror',lambda e:(er.append(str(e)),print('ERR',str(e)[:160],flush=True)))
    g.add_init_script("localStorage.setItem('tt_job_snd','0');if(!localStorage.tt_job_firm)localStorage.setItem('tt_job_firm',JSON.stringify(Object.assign(%s,{t:Date.now()})))"%json.dumps(save(3)));g.goto(f"http://localhost:{os.environ.get('PORT','8811')}/index.html?nw#job");g.wait_for_function("window.__tj&&__tj.hg");g.wait_for_timeout(3000);J=g.evaluate;n=0
    while n<N:
        k=R.choice(KS);lv=R.randint(1,9);J(f"__tj.hg.open('{k}',{lv})");g.wait_for_timeout(300);last=0
        for _ in range(R.randint(15,60)):
            n+=1;a=R.random()
            try:
                if a<.6:J("r=>{const L=[...document.querySelectorAll('#tjhg button:not([hidden])')].filter(e=>e.offsetWidth&&!e.closest('[hidden]')&&!/hgx/.test(e.className)&&!/hga?:x$/.test(e.dataset.tj||''));const e=L[Math.floor(r*L.length)];if(e)e.click()}",R.random())
                elif a<.72:
                    x,y=R.randint(20,370),R.randint(120,560);g.mouse.move(x,y);g.mouse.down();g.mouse.move(R.randint(20,370),R.randint(120,560),steps=3);g.wait_for_timeout(R.randint(20,250));g.mouse.up()
                elif a<.94:
                    q=R.choice(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' ','1','2','3','w','a','s','d']);g.keyboard.down(q);J("n=>{const q=__tj.hg.cur();if(q&&q.done===undefined){const G=__tj.hg.G[q.g];for(let i=0;i<n;i++)if(G.tick&&__tj.hg.cur()===q&&q.done===undefined)G.tick(q,.05)}}",R.randint(1,60));g.keyboard.up(q)
                else:J("()=>{const q=__tj.hg.cur();if(q&&q.done===undefined){const G=__tj.hg.G[q.g];for(let i=0;i<150;i++)if(q.done===undefined)G.tick(q,.05)}}")
                if J("()=>!__tj.hg.cur()"):break
            except Exception as e:print('!',k,lv,str(e)[:140]);er.append(str(e))
        bad=J("()=>{const q=__tj.hg.cur(),f=q&&q.s&&q.s.ft;return f&&![f.x,f.z,f.a,f.t,f.h].every(isFinite)}")
        if bad:er.append('not a number');print('NaN in',k,lv)
    print(f'seed {sys.argv[1]}: {n} steps,',len(er),'errors',sorted(set(er))[:5]);b.close()
