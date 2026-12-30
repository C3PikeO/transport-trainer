# random taps on your own firm: front page, every sheet, every kind of shift, depots, with reloads. monkey3.py seeds taps
import sys,json
from playwright.sync_api import sync_playwright
R="""async([seed,n])=>{let x=seed*7919+1;const R=()=>(x=(x*16807)%2147483647)/2147483647,zz=ms=>new Promise(r=>setTimeout(r,ms)),K={};let st=0;for(let i=0;i<n;i++){const vx=document.querySelector('#vid #vx');if(vx&&R()>.5){vx.click();await zz(30)}if(location.hash!=='#job'){location.hash='job';await zz(60)}const L=[...document.querySelectorAll('#tj [data-tj]')].filter(e=>{const d=e.dataset.tj;if(/^(leave|stay|newweek|cont|menu)/.test(d)&&R()>.02)return false;if(/^fkquit/.test(d)&&R()>.05)return false;const b=e.getBoundingClientRect();if(!b.width)return false;const h=document.elementFromPoint(Math.max(1,Math.min(innerWidth-2,b.left+b.width/2)),Math.max(1,Math.min(innerHeight-2,b.top+b.height/2)));return h&&(e===h||e.contains(h))});document.querySelectorAll('.tjsh2,.qkc,.tjscr').forEach(e=>e.scrollTop=R()*e.scrollHeight);if(!L.length){if(++st>60)return'STUCK '+JSON.stringify([__tj.TJ.ui.scr,__tj.TJ.ui.over,__tj.TJ.ui.dp,__tj.TJ.ui.q&&[__tj.TJ.ui.q.kind,__tj.TJ.ui.q.st]]);await zz(50);continue}st=0;const e=L[Math.floor(R()*L.length)];const q=__tj.TJ.ui.q;if(q)K[q.kind+' '+q.st]=1;if(__tj.TJ.ui.dp)K.depot=1;e.dispatchEvent(new MouseEvent("click",{bubbles:true}));if(i%9===0)await zz(25);if(__tj.TJ.s){__tj.TJ.s=null;location.hash='today';await zz(60);location.hash='job';await zz(60)}if(!isFinite(__tj.FD.b)||__tj.FD.b<0)return'MONEY '+__tj.FD.b}return Object.keys(K).join(', ')}"""
with sync_playwright() as p:
    b=p.chromium.launch();allk=set()
    for seed in range(1,int(sys.argv[1])+1):
        z=[(393,852),(320,568),(1440,860),(844,390)][seed%4];g=b.new_page(viewport={'width':z[0],'height':z[1]});er=[];g.on('pageerror',lambda e:er.append(str(e)+(e.stack or '')[:400]));stg=seed%6+1
        g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1');")
        g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(400)
        g.evaluate("""s=>{const F=__tj.FD,o={1:1,2:4,3:7}[s]||9;Object.assign(F,{nm:'Kestrel',opn:{all:1},stg:s,b:[0,500,9e4,3e6,8e7,9e8,9e10][s],qn:s*6,ng:s*5,xk:Math.max(0,(s-2)*2),own:['03','09','02','04','07','05','12','08','11'].slice(0,o),dr:['ron','imran','kyle','shaz','bev','dean','gary','marek'].slice(0,o),dep:s>3?['brm','flx']:[]});F.n.up=1;__tj.TJ.ui.over='';__tj.tjPaint()}""",stg)
        a=g.evaluate(R,[seed*31,int(sys.argv[2])]);g.reload();g.wait_for_timeout(500);c=g.evaluate(R,[seed*77,int(sys.argv[2])//2])
        print(seed,'stage',stg,z,a,'|',c,er[:2]);g.close()
    b.close()
