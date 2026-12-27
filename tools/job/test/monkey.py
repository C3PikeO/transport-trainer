import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch()
    for seed in range(int(sys.argv[1]),int(sys.argv[2])):
        g=b.new_page(viewport={'width':[390,1280,844][seed%3],'height':[844,800,390][seed%3]});er=[];g.on('pageerror',lambda e:er.append(str(e)+(e.stack or '')[:200]))
        g.add_init_script("if(!localStorage.tt_job_seen){localStorage.tt_job_seen=1;if(%d)localStorage.setItem('tt_job_tut','1');localStorage.setItem('tt_job_done1','1')};localStorage.setItem('tt_job_snd','0')"%(seed%2))
        g.goto('http://localhost:8811/index.html#job');g.wait_for_timeout(400)
        r=g.evaluate("""async seed=>{let x=seed*7919+1;const R=()=>(x=(x*16807)%2147483647)/2147483647;const zz=ms=>new Promise(r=>setTimeout(r,ms));const T=__tj.TJ;let ends=0,stuck=0;document.querySelector('[data-tj=newweek],[data-tj=newask]').click();await zz(650);
        for(let i=0;i<(window.__n||2200);i++){if(location.hash!=='#job'){location.hash='job';await zz(60);const c=document.querySelector('[data-tj=cont]');(c||document.querySelector('[data-tj=newweek],[data-tj=newask]')).click();await zz(20)}
        const L=[...document.querySelectorAll('#tj [data-tj]')].filter(e=>{const d=e.dataset.tj;if(/^(leave|restart|title|tutor|stay|set:|menu|how|weak)/.test(d)&&R()>.03)return false;const b=e.getBoundingClientRect();if(!b.width)return false;const h=document.elementFromPoint(Math.max(1,Math.min(innerWidth-2,b.left+b.width/2)),Math.max(1,Math.min(innerHeight-2,b.top+b.height/2)));return h&&(e===h||e.contains(h))});
        document.querySelectorAll('.tjscr,.tjsh2,.tjcap,.tjhat,.tjhc').forEach(e=>e.scrollTop=R()*2500);if(!L.length){stuck++;if(stuck>40)return{stuck:JSON.stringify([T.ui.scr,T.ui.pan,T.ui.talk&&T.ui.talk.id,T.ui.doc]),i};await zz(20);continue}stuck=0;const e=L[Math.floor(R()*L.length)];e.click();document.querySelectorAll('#tj select').forEach(s=>{if(R()<.3){s.selectedIndex=Math.floor(R()*s.options.length);s.dispatchEvent(new Event('change',{bubbles:true}))}});if(T.s&&T.s.over)ends++;if(i%6===0)await zz(3);if(R()<.10&&T.s&&!T.s.over&&T.s.c.ron)__tj.tjPass(12);if(T.s)window.__mx=Math.max(window.__mx||0,T.s.day||1);if(/undefined|NaN|\\[object/.test(document.querySelector('#tj').textContent)){const m=document.querySelector('#tj').textContent.match(/.{40}(undefined|NaN|\\[object).{20}/);return{BADTEXT:m&&m[0],day:T.s.day,ui:JSON.stringify([T.ui.scr,T.ui.pan,T.ui.doc,T.ui.sub])}}}return{day:window.__mx,ends,t:T.s&&T.s.t,ev:T.s&&Object.keys(T.s.ev).length}}""",seed)
        print(seed,r,er[:3],flush=True);g.close()
