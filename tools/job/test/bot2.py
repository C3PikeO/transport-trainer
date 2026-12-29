# plays a whole new week (dealt Monday to the inquiry) through the screen. bot2.py good|bad|mid W H [seed] [log]
import sys,json
from playwright.sync_api import sync_playwright
M,W,H=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);SD=sys.argv[4] if len(sys.argv)>4 else '1';DF=sys.argv[5] if len(sys.argv)>5 else 'n'
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':W,'height':H});er=[]
    g.on('pageerror',lambda e:er.append(str(e)+str(e.stack)[:400]));g.on('response',lambda r:er.append(f'{r.status} {r.url}') if r.status>=400 else None)
    g.add_init_script("localStorage.setItem('tt_job_tut','1');localStorage.setItem('tt_job_done1','1');localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1');localStorage.setItem('tt_job_relax','1');localStorage.setItem('tt_job_diff','%s');if(%s%%2)localStorage.setItem('tt_job_seen2','{\"w:n\":1}');{let a=%s*7919+13;Math.random=()=>{a=(a*16807)%%2147483647;return a/2147483647}}"%(DF,SD,SD))
    g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(500);g.add_script_tag(path='tools/job/test/play2.js')
    n=[0]
    def snap(x):n[0]+=1;g.wait_for_timeout(500);g.screenshot(path=f'/tmp/rv/s/w{M}{W}_{n[0]:02d}_{x}.png')
    g.expose_function('snap',snap) if False else None
    r=g.evaluate('m=>__bot2(m).catch(e=>({days:window.__O[1],end:"CRASH "+e.stack.slice(0,900),out:window.__O[0]}))',M);print(M,'seed',SD,json.dumps(r['days']),r['end'])
    if len(sys.argv)>6:print('\n'.join(r['out']))
    else:print('\n'.join(x for x in r['out'] if x.startswith('!')))
    g.wait_for_timeout(600);g.screenshot(path=f'/tmp/rv/s/end_{M}{W}.png')
    print('ERR',er[:4]);b.close()
