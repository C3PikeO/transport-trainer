# random taps on each later day (2 to 8), with a page reload in the middle. monkey2.py seeds
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch()
    for seed in range(int(sys.argv[1]),int(sys.argv[2])):
      for day in range(2,9):
        g=b.new_page(viewport={'width':[390,1280,844,320][(seed+day)%4],'height':[844,800,390,568][(seed+day)%4]});er=[];g.on('pageerror',lambda e:er.append(str(e)+(e.stack or '')[:260]))
        g.add_init_script("localStorage.setItem('tt_job_tut','1');localStorage.setItem('tt_job_done1','1');localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1');localStorage.setItem('tt_job_diff','%s')"%'enh'[(seed+day)%3])
        g.goto('http://localhost:8811/index.html#job');g.wait_for_timeout(350)
        g.evaluate("""d=>{document.querySelector('[data-tj=newweek]').click();for(let i=2;i<=Math.min(5,d);i++)__tj.tjNewDay();if(d>5)for(let i=6;i<=d;i++)__tj.tjSpecial(i);__tj.tjPaint()}""",day)
        R="""async([seed,n])=>{let x=seed*7919+1;const R=()=>(x=(x*16807)%2147483647)/2147483647;const zz=ms=>new Promise(r=>setTimeout(r,ms));const T=__tj.TJ;let st=0;for(let i=0;i<n;i++){if(location.hash!=='#job'){location.hash='job';await zz(80)}const L=[...document.querySelectorAll('#tj [data-tj]')].filter(e=>{const d=e.dataset.tj;if(/^(leave|restart|title|tutor|stay|set:|menu|how|weak|new|again|diff)/.test(d)&&R()>.02)return false;const b=e.getBoundingClientRect();if(!b.width)return false;const h=document.elementFromPoint(Math.max(1,Math.min(innerWidth-2,b.left+b.width/2)),Math.max(1,Math.min(innerHeight-2,b.top+b.height/2)));return h&&(e===h||e.contains(h))});document.querySelectorAll('.tjscr,.tjsh2,.tjcap,.tjhat,.tjhc,.tjins').forEach(e=>e.scrollTop=R()*e.scrollHeight);if(!L.length){if(++st>40)return'STUCK '+JSON.stringify([T.ui.scr,T.ui.stp,T.ui.pan,T.ui.talk&&T.ui.talk.id,T.ui.doc,T.ui.over]);await zz(20);continue}st=0;const e=L[Math.floor(R()*L.length)],b=e.getBoundingClientRect();e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:b.left+R()*b.width,clientY:b.top+R()*b.height}));document.querySelectorAll('#tj select').forEach(s=>{if(R()<.2&&!s.disabled){s.selectedIndex=Math.floor(R()*s.options.length);s.dispatchEvent(new Event('change',{bubbles:true}))}});const m=document.querySelector('#tj').textContent.match(/.{40}(undefined|NaN|\\[object).{20}/);if(m)return'TEXT '+m[0]+JSON.stringify([T.ui.scr,T.ui.pan,T.ui.doc,T.ui.sub]);if(i%8===0)await zz(2);if(R()<.07&&T.s&&!T.s.over&&!T.s.sp)__tj.tjPass(9)}return'ok day '+(T.s&&T.s.day)+' t'+Math.floor(T.s?T.s.t:0)+' '+T.ui.scr+(T.ui.stp||'')}"""
        a=g.evaluate(R,[seed*31+day,500]);g.reload();g.wait_for_timeout(400);c=g.evaluate("(()=>{const e=document.querySelector('[data-tj=cont]')||document.querySelector('[data-tj=newweek]');e.click();return e.dataset.tj})()");z=g.evaluate(R,[seed*77+day,400])
        print(seed,day,a,'|',c,'|',z,er[:2]);g.close()
    b.close()
