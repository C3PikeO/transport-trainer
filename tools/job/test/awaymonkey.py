# Random play while leaving and coming back to the app, with the frame watcher on: python3 tools/job/test/awaymonkey.py seeds steps
import sys
from playwright.sync_api import sync_playwright
a=open('tools/job/test/away.py').read();AWAY=a[a.index('AWAY="""')+8:a.index('"""',a.index('AWAY="""')+9)];s=open('tools/job/test/smooth.py').read();WATCH=s[s.index('WATCH="""')+9:s.index('"""',s.index('WATCH="""')+10)]
R="""async([seed,n,away])=>{const AW=eval('('+away+')');let x=seed*7919+1;const R=()=>(x=(x*16807)%2147483647)/2147483647,zz=ms=>new Promise(r=>setTimeout(r,ms));const T=__tj.TJ;let st=0,taps=0;for(let i=0;i<n;i++){if(location.hash!=='#job'){location.hash='job';await zz(150)}if(R()<.12)AW();
const L=[...document.querySelectorAll('#tj [data-tj]')].filter(e=>{const d=e.dataset.tj;if(/^(leave|restart|title|tutor|stay|set:|menu|how|weak|skiptut|coat|home)/.test(d)&&R()>.04)return false;const b=e.getBoundingClientRect();if(!b.width)return false;const h=document.elementFromPoint(Math.max(1,Math.min(innerWidth-2,b.left+b.width/2)),Math.max(1,Math.min(innerHeight-2,b.top+b.height/2)));return h&&(e===h||e.contains(h))});
if(!L.length){if(++st>60)return{stuck:JSON.stringify([T.ui.scr,T.ui.pan,T.ui.stp,T.ui.talk&&T.ui.talk.id,T.ui.doc,T.ui.pause]),i};document.querySelectorAll('.tjscr,.tjsh2,.tjcap').forEach(e=>e.scrollTop=R()*2500);await zz(25);continue}st=0;L[Math.floor(R()*L.length)].click();taps++;await zz(R()<.3?420:70)}return{taps,day:T.s&&T.s.day||1}}"""
with sync_playwright() as p:
    b=p.chromium.launch()
    for sd in range(1,int(sys.argv[1])+1):
        g=b.new_page(viewport={'width':[393,320,844,1280][sd%4],'height':[852,568,390,800][sd%4]});er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]))
        g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1');"+("localStorage.setItem('tt_job_tut','1');" if sd%2 else "")+("localStorage.setItem('tt_job_done1','1');" if sd%3==0 else ""))
        g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(500);g.evaluate(WATCH);g.evaluate('__tj.story()');r=g.evaluate(R,[sd,int(sys.argv[2]),AWAY]);w=g.evaluate("[...new Set(__sm.bad)].filter(x=>!/jumped/.test(x))");print(sd,r,'rebuilt or flashed:',w[:6],'errors',er[:2],flush=True)
        if 'stuck' in r:g.screenshot(path='/tmp/rv/s/aw%d.png'%sd)
        g.close()
    b.close()
