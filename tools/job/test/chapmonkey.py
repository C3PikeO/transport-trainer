# random taps on the Health and Safety and DGSA chapters, at every step, with a reload in between. chapmonkey.py seeds taps
import sys,random
from playwright.sync_api import sync_playwright
bad=0
with sync_playwright() as p:
    b=p.chromium.launch()
    for sd in range(int(sys.argv[1])):
        random.seed(sd);W,H=[(393,852),(320,568),(1280,720)][sd%3];g=b.new_context(viewport={'width':W,'height':H}).new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]));J=g.evaluate
        g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1');localStorage.setItem('tt_job_sep','1')");g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(900)
        J("s=>{const F=__tj.FD;Object.assign(F,{nm:'Kestrel',opn:{all:1},qn:9,stg:1+s%6,b:5e6,own:['03','09','02'],dr:['ron','shaz','marek']});F.n.up=1;__tj.TJ.ui.over='';const c=['neb','dgsa'][s%2];__tj.fmClick('fzo',c,document.body);const a=__gd.cp.A(c);a.st=1+(s*5+Math.floor(s/3))%__gd.CPD[c].S.length;}",sd);seen={}
        for i in range(int(sys.argv[2])):
            k=J("""r=>{const L=['#tjlrn','#tjsch','#tjover','#tjpan'].map(s=>document.querySelector(s)).filter(e=>e&&e.querySelector('button'));const v=L[0];if(!v)return'';const B=[...v.querySelectorAll('button[data-tj]')].filter(b=>!b.disabled&&b.getBoundingClientRect().width&&!/^(leave|stay|newweek|start|tutor)/.test(b.dataset.tj));if(!B.length)return'';const z=B[Math.floor(r*B.length)];const n=z.dataset.tj.split(':')[0];z.click();return n}""",random.random());seen[k]=seen.get(k,0)+1
            if i%4==0:g.wait_for_timeout(430)
            if '#job' not in g.url or J("!!document.querySelector('.vid')"):g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(700)
            if i==int(sys.argv[2])//2:g.reload();g.wait_for_timeout(700)
        t=J("document.querySelector('#tj').innerText");w='undefined' in t or 'NaN' in t
        if er or w:bad+=1
        print(sd,J("()=>['neb','dgsa'].map(c=>{const a=__gd.cp.A(c);return a.st?c+' step '+a.st+' shifts '+a.n.sh:''}).join(' ').trim()"),len(seen),'kinds of tap',er[:2],'BROKEN WORDS' if w else '');g.close()
print('PROBLEMS' if bad else 'ALL PASS')
