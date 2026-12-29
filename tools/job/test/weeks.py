# plays several weeks one after another in the same browser and shows how much each one repeats. weeks.py skill weeks seed
import sys,re,json
from playwright.sync_api import sync_playwright
M,N,SD=sys.argv[1],int(sys.argv[2]),sys.argv[3]
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':390,'height':844});er=[];old=set()
    g.on('pageerror',lambda e:er.append(str(e)+str(e.stack)[:300]))
    g.add_init_script("localStorage.setItem('tt_job_tut','1');localStorage.setItem('tt_job_done1','1');localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1');localStorage.setItem('tt_job_relax','1');{let a=%s*7919+13;Math.random=()=>{a=(a*16807)%%2147483647;return a/2147483647}}"%SD)
    g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(500);g.add_script_tag(path='tools/job/test/play2.js')
    for w in range(N):
        r=g.evaluate('m=>__bot2(m).catch(e=>({days:window.__O[1],end:"CRASH "+e.stack.slice(0,900),out:window.__O[0]}))',M);S=set()
        for l in r['out']:
            m=re.match(r'  calls (\[.*\]) story (\{.*\}) mail (\[.*\])',l)
            if m:S|={'call '+c[0] for c in json.loads(m[1]) if c[2]==1 and not c[0].startswith('con')}|{'scene '+x for x in json.loads(m[2]).values()}|{'letter '+x for x in json.loads(m[3])}
            m=re.match(r'DAY \d (\[.*?\]\])',l)
            if m:S|={'hatch '+x[0] for x in json.loads(m[1]) if x[0]!='wk'}
        print('week',w+1,r['end'][:60],'|',len(S),'things,',len(S-old),'not seen before | repeats:',sorted(S&old));old|=S
    print('ERR',er[:3]);b.close()
