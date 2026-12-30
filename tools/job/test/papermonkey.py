# random taps and typing inside the Paper 2 papers, with reloads. papermonkey.py seeds taps
import sys
from playwright.sync_api import sync_playwright
R="""async([seed,n])=>{let x=seed*7919+1;const R=()=>(x=(x*16807)%2147483647)/2147483647,zz=ms=>new Promise(r=>setTimeout(r,ms)),K={};for(let i=0;i<n;i++){const u=__tj.TJ.ui,F=__tj.FD;if(!/^fp/.test(u.over)&&!document.querySelector('#tjlrn .lrn')){u.over='fgrow';u.gt='st';__tj.tjPaint();K.out=(K.out||0)+1}
const w=document.querySelector('#fpw');if(w&&R()<.6){w.value=['','04:00 to 04:15 check\\n04:15 to 08:45 drive\\n08:45 to 09:30 break\\n09:30 to 11:00 drive','£82,850 ÷ 250 = £331.40','Chase it, train the drivers <b>& tell</b> DVSA "now"'][Math.floor(R()*4)];w.dispatchEvent(new Event('input',{bubbles:true}))}
const L=[...document.querySelectorAll('#tjlrn [data-tj],#tjover [data-tj]')].filter(e=>!e.disabled&&/^(fp|lrn|over|fpx)/.test(e.dataset.tj)&&e.getBoundingClientRect().width&&(document.querySelector('#tjlrn .lrn')?e.closest('#tjlrn'):1)&&(!/^(over|fpx|fpdrop)/.test(e.dataset.tj)||R()<.15));if(!L.length){await zz(20);u.over='fgrow';continue}const e=L[Math.floor(R()*L.length)];K[e.dataset.tj.split(':')[0]]=(K[e.dataset.tj.split(':')[0]]||0)+1;e.click();if(i%11===0)await zz(15);const t=document.querySelector('#tjover').innerText;if(/undefined|NaN|\\[object/.test(t))return'BAD TEXT '+t.slice(0,300);if(document.querySelector('#tjover b b, .gcme b'))return'HTML LET THROUGH';const c=F.pa,S=__tj.paper.st().p2||{};if(Object.values(S).some(v=>!(v>=0&&v<=20)))return'MARKS '+JSON.stringify(S);if(!isFinite(F.b))return'MONEY'}return JSON.stringify(K)}"""
with sync_playwright() as p:
    b=p.chromium.launch()
    for seed in range(1,int(sys.argv[1])+1):
        g=b.new_page(viewport=[{'width':393,'height':852},{'width':320,'height':568},{'width':844,'height':390}][seed%3]);er=[];g.on('pageerror',lambda e:er.append(str(e)+(e.stack or '')[:300]));g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1')");g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(600)
        g.evaluate("s=>{const F=__tj.FD;Object.assign(F,{nm:'Kestrel',opn:{all:1},qn:40,stg:s,own:['03','09'],dr:['ron','shaz']});F.n.up=1;__tj.fm.fmSave()}",5+seed%2)
        a=g.evaluate(R,[seed*31,int(sys.argv[2])]);k=g.evaluate("JSON.stringify(__tj.FD.pa)");g.evaluate("__tj.fm.fmSave()");g.reload();g.wait_for_timeout(600);k2=g.evaluate("JSON.stringify(__tj.FD.pa)");c=g.evaluate(R,[seed*77,int(sys.argv[2])//2]);print(seed,a,'|',c[:200],'kept',k==k2,er[:2]);g.close()
    b.close()
