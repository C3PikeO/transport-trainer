# random taps, drags and holds in the hands-on jobs, with leaving, reloading and turning the phone: python3 tools/job/test/handsmonkey.py seeds steps
import sys,random
import os;GL=os.environ.get('GL') # GL=1 plays the 3D versions
from playwright.sync_api import sync_playwright
bad=[]
with sync_playwright() as p:
    b=p.chromium.launch(args='--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist'.split() if GL else [])
    for sd in map(int,sys.argv[1].split(',')):
        R=random.Random(sd);W,H=R.choice([(393,852),(320,568),(1190,670)]);c=b.new_context(viewport={'width':W,'height':H});g=c.new_page();g.on('pageerror',lambda e:bad.append(f'{sd}: {e}'))
        g.add_init_script("if(!localStorage.tt_job_firm){localStorage.tt_job_snd='0';"+("" if GL else "localStorage.tt_job_no3d='1';")+"localStorage.tt_job_firm=JSON.stringify({v:2,b:52000,tot:90000,stg:3,own:['03','09','02'],dr:['ron','imran','kyle'],l:{'03':6},tier:1,qn:12,ng:12,nm:'Hussey',co:%d,n:{up:9,q:4,sh:12}})}"%R.randint(0,7))
        g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(1200);seen={}
        for i in range(int(sys.argv[2])):
            q=g.evaluate("()=>({g:(__tj.hg.cur()||{}).g,l:document.querySelectorAll('#tjhg').length,o:__tj.TJ.ui.over||'',s:__tj.TJ.ui.scr})")
            if (q['g'] is None)!=(q['l']==0):bad.append(f'{sd}/{i}: layer and game do not match {q}')
            if q['g'] is None and (q['o']=='hg'):bad.append(f'{sd}/{i}: stuck on an empty layer')
            if q['g'] is None or R.random()<.012:
                k=R.choice(['ws','load','back','lot','tac']);o=R.choice(['null',"{rare:'steam'}","{x3:1}","{lor:'03'}"]) if k in('ws','load') else 'null';g.evaluate(f"()=>__tj.hg.open('{k}',{R.randint(1,14)},{o})");seen[k]=seen.get(k,0)+1;continue
            r=R.random()
            if r<.012:g.reload();g.wait_for_timeout(700);continue
            if r<.024:g.keyboard.press('Escape');continue
            if r<.036:W,H=H,W;g.set_viewport_size({'width':max(320,W),'height':max(480,H)});continue
            if r<.05:g.keyboard.press(R.choice(['Enter',' ','ArrowLeft','ArrowDown','ArrowUp','1','3']));continue
            L=g.evaluate("()=>[...document.querySelectorAll('#tjlrn button,#tjhg button:not(:disabled),#tjhg canvas,#tjhg .hbs')].map(e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,e.dataset.tj||'']}).filter(r=>r[0]>0&&r[1]>0&&r[0]<innerWidth&&r[1]<innerHeight)")
            if not L:g.wait_for_timeout(120);continue
            x,y,t=R.choice(L)
            if t in('hgx','hgl') and R.random()<.8:continue
            g.mouse.move(x,y);g.mouse.down()
            if R.random()<.4:g.mouse.move(x+R.randint(-160,160),y+R.randint(-160,160),steps=3)
            if R.random()<.3:g.wait_for_timeout(R.randint(50,900))
            g.mouse.up()
        print(sd,W,H,seen);c.close()
    b.close()
print('ALL PASS' if not bad else 'BAD %d'%len(bad));print('\n'.join(dict.fromkeys(bad)))
