# (still = ones that arrived late and are waiting for their next turn, that's fine) the welcome screen when its pictures are slow to arrive: nothing half see-through, and nothing appears out of nowhere in the middle of the picture. welcome_late.py W H ms. Server on 8811 (PORT)
import sys,os,time
from playwright.sync_api import sync_playwright
W,H,MS=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]);PORT=os.environ.get('PORT','8811')
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':W,'height':H});n=[0]
    def late(r):n[0]+=1;time.sleep(MS/1000);r.continue_()
    g.route('**/job/wel/*',late);g.add_init_script("""localStorage.setItem('tt_job_no3d','1');window.__o={see:0,pop:[],on:0,t:0};const seen=new WeakMap();const k=()=>{const w=document.getElementById('wel');if(w&&!w.className.includes('gone')){const hold=w.classList.contains('hold');if(!hold&&!__o.t)__o.t=Math.round(performance.now());document.querySelectorAll('.wl-pp').forEach(e=>{const c=getComputedStyle(e),v=c.visibility==='visible';if(+c.opacity<1)__o.see++;if(!hold){if(v&&seen.has(e)&&!seen.get(e)){const r=e.getBoundingClientRect();if(r.right>4&&r.left<innerWidth-4&&r.bottom>4&&r.top<innerHeight-4)__o.pop.push(e.src.split('/').pop()+' '+[r.left,r.top].map(Math.round))}seen.set(e,v);}})}requestAnimationFrame(k)};requestAnimationFrame(k)""")
    g.goto(f'http://localhost:{PORT}/',wait_until='commit');g.wait_for_timeout(16000);o=g.evaluate("Object.assign(__o,{still:document.querySelectorAll('.wl-pp.nr').length,all:document.querySelectorAll('.wl-pp').length})")
    print(W,H,MS,'PASS' if not o['see'] and not o['pop'] else 'FAIL',o);b.close()
