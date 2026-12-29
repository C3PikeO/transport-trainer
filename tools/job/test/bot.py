import sys,json
from playwright.sync_api import sync_playwright
W,H=int(sys.argv[2]),int(sys.argv[3])
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':W,'height':H});er=[]
    g.on('pageerror',lambda e:er.append(str(e)+str(e.stack)[:300]))
    g.add_init_script("localStorage.setItem('tt_job_tut','1');localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1');localStorage.setItem('tt_job_relax','1')")
    g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(500);g.add_script_tag(path='tools/job/test/play.js')
    r=g.evaluate('m=>__bot(m)',sys.argv[1]);g.wait_for_timeout(900);g.screenshot(path=f'/tmp/rv/end_{sys.argv[1]}.png')
    print(sys.argv[1],'SCORE',r['score'],r['scr'],r['t']);print('\n'.join(r['j']));print('\n'.join(r['out']));print(r['f'],r['miss']);print('\n'.join(r['log']) if len(sys.argv)>4 else '');print('ERR',er[:5]);b.close()
