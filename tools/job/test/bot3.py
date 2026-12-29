# the written Monday (first time you play), then on into Tuesday and all the way to the inquiry. bot3.py good|bad|lazy good|bad|mid [seed]
import sys,json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':390,'height':844});er=[]
    g.on('pageerror',lambda e:er.append(str(e)+str(e.stack)[:300]))
    g.add_init_script("localStorage.setItem('tt_job_tut','1');localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1');localStorage.setItem('tt_job_relax','1');{let a=%s*7919+13;Math.random=()=>{a=(a*16807)%%2147483647;return a/2147483647}}"%(sys.argv[3] if len(sys.argv)>3 else 1))
    g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(500);g.add_script_tag(path='tools/job/test/play.js')
    r=g.evaluate('m=>__bot(m)',sys.argv[1]);print('Monday',sys.argv[1],r['score'],r['scr'],[x for x in r['out'] if 'MISSING' in x or 'STUCK' in x or 'NO LINE' in x]);print([x for x in r['j'] if not x.startswith('1 ')])
    g.wait_for_timeout(300);g.screenshot(path='/tmp/rv/s/mon.png');g.add_script_tag(path='tools/job/test/play2.js');g.evaluate('window.__from=2')
    r=g.evaluate('m=>__bot2(m).catch(e=>({days:window.__O[1],end:"CRASH "+e.stack.slice(0,900),out:window.__O[0]}))',sys.argv[2]);print(r['days'],r['end']);print('\n'.join(x for x in r['out'] if x[0]=='!' or x.startswith('DAY 2')));print('ERR',er[:3]);b.close()
