# Paper 2 checks: python3 tools/test/paper2.py [W H tag]  (needs python3 -m http.server 8811 in the repo). 1) every generated drill and every case-study schedule keeps the hours rules; 2) marks add up; 3) plays each drill in the browser.
import sys,re
from playwright.sync_api import sync_playwright
W,H,tag=(int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]) if len(sys.argv)>3 else (390,844,'p2')
JS=r"""
()=>{const out=[],bad=(...x)=>out.push(x.join(' '));const {PD,P2,P2SCH,pdMark,pdAns,pdParse}=__p2;
 // rules on a list of [start,end,what,mode]
 const chk=(id,R,o={})=>{let drv=0,cont=0,part=0,w=0,since=0,brk=0;for(let i=0;i<R.length;i++){const [a,b,t,m]=R[i],d=b-a;if(d<=0)bad(id,'bad row',t,a,b);if(i&&a<R[i-1][1])bad(id,'overlap',t);const gap=i?a-R[i-1][1]:0;
   const rest=(x)=>{brk+=x;if(x>=45||(part&&x>=30)){cont=0;part=0}else if(x>=15)part=1;if(x>=15)since=0};if(gap>=15)rest(gap);
   if(/^break/i.test(m))rest(d);else{w+=d;since+=d;if(since>360)bad(id,'6h rule',t,since);if(/^driving$/i.test(m)){drv+=d;cont+=d;if(cont>270)bad(id,'4h30',t,cont)}}}
  if(drv>540&&!o.two)bad(id,'over 9h',drv);const lim=w>540?45:w>360?30:0;if(brk<lim)bad(id,'break total',brk,w);const nt=R.some(r=>{for(let x=r[0];x<r[1];x+=5)if((x%1440)<240&&!/^break/i.test(r[3]))return 1;return 0});if(nt&&w>600&&!o.night)bad(id,'night',w);return{drv,w,brk}};
 const res={};
 const by={};P2SCH.forEach(([d,R],i)=>{(by[i]=1);});
 P2SCH.forEach(([d,R],i)=>{if(/^Tuesday/.test(d)&&R.some(r=>/Driver [AB]/.test(r[2])))return;res[i+d]=JSON.stringify(chk('case'+i+d,R))});
 // merged Monday for r1 (UK + 60)
 const m=P2SCH[0][1].map(r=>[r[0]+60,r[1]+60,r[2],r[3]]).concat(P2SCH[1][1]);res.r1mon=JSON.stringify(chk('r1mon',m));
 // r4 two drivers
 const u=P2SCH.filter(([d,R])=>R.some(r=>/Driver [AB]/.test(r[2])));if(u.length===2){const all=u[0][1].map(r=>[r[0]+60,r[1]+60,r[2],r[3]]).concat(u[1][1]);for(const D of ['A','B']){const R=all.map(r=>/Driver [AB]/.test(r[2])?(r[2].includes('Driver '+D)?r:[r[0],r[1],'sat','break']):r);res['r4'+D]=JSON.stringify(chk('r4'+D,R))}}
 P2.forEach(p=>{if(p.q.length!==3)bad(p.id,'q count');p.q.forEach((q,i)=>{const t=q.p.reduce((a,x)=>a+x.m,0);if(t!==20)bad(p.id,i,'marks',t);q.p.forEach((x,j)=>{const s=x.pts.reduce((a,y)=>a+y[1],0);if(s<x.m)bad(p.id,i,j,'points short',s,x.m);const z=x.a+x.q+x.pts.map(y=>y[0]).join(' ');if(/NaN|undefined|Infinity|—/.test(z))bad(p.id,i,j,'text');});const h=q.d();if(/NaN|undefined/.test(h))bad(p.id,i,'html')})});
 const kinds={};let mx={};
 for(const d of PD)for(let n=0;n<400;n++){const g=d.gen();kinds[d.k+':'+(d.k==='sch'?g.t.split(' ')[0]+(g.t.includes('home')?'2day':''):'')]=(kinds[d.k+':'+(d.k==='sch'?g.t.split(' ')[0]+(g.t.includes('home')?'2day':''):'')]||0)+1;
  const all=JSON.stringify(g);if(/NaN|undefined|Infinity|null/.test(all.replace(/"MR":\[.*?\]\]/,'')))bad(d.k,'text',(all.match(/.{40}(NaN|undefined|Infinity|null).{20}/)||[])[0]);
  if(g.wr.pts.reduce((a,x)=>a+x[1],0)!==8)bad(d.k,'self marks');
  g.qs.forEach((q,i)=>{const a=q.k==='one'||q.k==='many'?q.a:q.k==='num'?String(Math.round(q.a*100)/100):pdAns(q);if(pdMark(q,a)!==1)bad(d.k,g.t,i,'own answer marked wrong',pdAns(q));if((q.k==='one'||q.k==='many')&&new Set(q.o).size!==q.o.length)bad(d.k,i,'dup option');if(q.k==='many'&&q.a.length!==3)bad(d.k,'many',q.a.length);if(typeof q.a==='number'&&q.a<0)bad(d.k,i,'negative',q.a)});
  const tbl=h=>[...h.matchAll(/<tr><td>(\d\d:\d\d)<\/td><td>(\d\d:\d\d)<\/td><td>(.*?)<\/td><td>(.*?)<\/td>/g)].map(x=>[x[1],x[2],x[3],x[4]].map((y,i)=>i<2?+y.slice(0,2)*60+ +y.slice(3):y));
  if(d.k==='sch'){let R=tbl(g.wr.m||''),off=0,pv=0;const days=[[]];const hs=(g.wr.m.match(/<table/g)||[]).length;const parts=g.wr.m.split('<figure').slice(1).map(tbl);parts.forEach((R,pi)=>{let o=0,p=-1;R.forEach(r=>{if(p>=0&&r[0]+o<p-1)o+=1440;r[0]+=o;r[1]+=o;if(r[1]<r[0])r[1]+=1440,o+=1440;p=r[1]});
    const mul=R.some(r=>/^Drops/.test(r[2]));const nt=/night work limit|over the 10-hour night limit/.test(g.wr.a);if(!mul)chk('sch '+g.t+pi,R,{night:/aren't legal yet/.test(g.wr.a)});
    else{const br=R.find(r=>r[3]==='Break'),s=R[0][0],e=R[R.length-1][1];if(br[0]-s>360)bad('multi break late',br[0]-s);if(e-br[1]>360)bad('multi 2nd half',e-br[1]);const w=e-s-45;if(s<240&&w>600)bad('multi night',w,s)}})}
 }
 return {out:[...new Set(out)].slice(0,30),n:out.length,res,kinds}}
"""
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':W,'height':H});er=[];g.on('pageerror',lambda e:er.append(str(e)))
    U='http://localhost:8811/index.html?nw';g.goto(U);g.wait_for_timeout(500)
    r=g.evaluate(JS);print('RULES',r['n'],*r['out'],sep='\n ');print(r['kinds']);print(r['res'])
    ov=lambda w:(lambda x:x and print('OVERFLOW',w,x))(g.evaluate("(()=>{const o=[...document.querySelectorAll('#v-practise *')].filter(e=>e.clientWidth>0&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline'&&!/auto|scroll/.test(getComputedStyle(e).overflowX)&&!e.closest('svg')).map(e=>e.tagName+'.'+e.className+':'+e.innerText.slice(0,40)).slice(0,4);if(document.documentElement.scrollWidth>innerWidth)o.push('PAGE '+document.documentElement.scrollWidth);return o.length?o:null})()"))
    def shot(n):g.screenshot(path=f'/tmp/rv/s/{tag}_{n}.png',full_page=True)
    g.goto(U+'#practise');g.wait_for_timeout(300);ov('practise');shot('practise')
    g.goto(U+'#practise/p2');g.wait_for_timeout(300);ov('p2');shot('home')
    g.goto(U+'#practise/p2d');g.wait_for_timeout(300);ov('p2d');shot('drills')
    for k,n in (('sch',3),('mnt',1),('cst',1)):
        for i in range(n):
            if i:g.click('#pdn')
            else:g.goto(U+'#practise/p2d/'+k);g.wait_for_timeout(300)
            ov(k)
            # answer everything right through the real controls
            for j,q in enumerate(g.evaluate("__p2.now().g.qs.map(q=>({k:q.k,a:q.a,t:__p2.pdAns(q)}))")):
                if q['k'] in('one','many'):
                    for a in (q['a'] if q['k']=='many' else [q['a']]):g.click(f"[data-pd='{j}'][data-j='{a}']")
                else:g.fill(f"[data-pdi='{j}']",str(round(q['a'],2)) if q['k']=='num' else q['t'])
            g.click('#pdc');g.wait_for_timeout(150)
            for x in range(g.locator('[data-pds]').count()):g.locator('[data-pds]').nth(x).check()
            t=g.inner_text('.pdres .big');print(k,i,g.inner_text('.pdp h1'),t);ov(k+' done');shot(f'{k}{i}')
            if t!='100%':print('  NOT 100')
    print(g.evaluate("JSON.stringify(Object.entries(localStorage).filter(x=>x[1].includes('p2d')).map(x=>x[1].match(/\"p2d\":.*?\\]\\}\\}/)?.[0]))"))
    for i in range(g.evaluate('__p2.P2.length')):
        g.goto(U+f'#practise/p2/{i}');g.wait_for_timeout(250);ov(f'case{i}')
        if g.locator('details.rh summary').count():g.click('details.rh summary')
        if i in(3,9,11):shot(f'case{i}')
        for t in range(1,4):
            g.click(f"[data-tab='{t}']");g.wait_for_timeout(80);g.click('#p2self');g.wait_for_timeout(80);g.evaluate("document.querySelectorAll('.p2m details').forEach(d=>d.open=true)");ov(f'case{i} q{t}')
            if (i,t) in((3,1),(6,1),(9,3),(13,1),(15,2),(17,3)):shot(f'case{i}q{t}')
    print('ERR',er[:4]);b.close()
