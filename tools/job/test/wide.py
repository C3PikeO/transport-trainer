# Every kind of card on a shift in a big window: nothing scrolls, is cut or hangs outside. python3 tools/job/test/wide.py W H tag saveno (a file of saves: /tmp/sw/saves2.json, port 8812)
import json,sys
from playwright.sync_api import sync_playwright
W,H,T=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];SV=int(sys.argv[4]);G3=len(sys.argv)>5
S=json.load(open('/tmp/sw/saves2.json'))[SV][3]
FIT="""()=>{const o=[],c=document.querySelector('#tjpan .qkc');if(!c)return['no card'];const r=c.getBoundingClientRect();if(c.scrollHeight>c.clientHeight+2)o.push('scroll '+c.scrollHeight+'>'+c.clientHeight);c.querySelectorAll('*').forEach(e=>{if(e.closest('svg')||e.closest('.xdp'))return;const q=e.getBoundingClientRect();if(q.width&&(q.right>r.right+1||q.left<r.left-1))o.push('out '+e.className);if(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflow!=='visible'&&!e.matches('.qkc'))o.push('cut '+e.tagName+'.'+e.className)});const h=c.querySelector('.xdv');if(h){const a=h.getBoundingClientRect();[...h.children].forEach(e=>{if(e.matches('.xdp'))return;const b=e.getBoundingClientRect();if(b.top<a.top-1||b.bottom>a.bottom+1)o.push('hero '+e.tagName+Math.round(b.top-a.top)+'/'+Math.round(a.bottom-b.bottom))})}return [...new Set(o)]}"""
bad=0
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':W,'height':H}).new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.add_init_script("if(!sessionStorage.z){sessionStorage.z=1;const S="+json.dumps(S)+";for(const k in S)localStorage[k]=S[k];localStorage.tt_job_snd='0';"+("delete localStorage.tt_job_no3d" if G3 else "localStorage.tt_job_no3d='1'")+"}")
    g.goto('http://localhost:8812/index.html?nw#job');g.wait_for_timeout(6000 if G3 else 2500);J=g.evaluate
    J("()=>{__tj.TJ.ui.over='';__tj.tjPaint()}")
    ks=J("()=>Object.keys(__tj.qk.QKK)");print(ks);seen={}
    for k in ks:
        for r in range(1 if G3 else 8 if k=='gate' else 3):
            try:L=J("k=>{const K=__tj.qk.QKK[k];if(!K.deal&&k!=='gate')return 0;try{__tj.TJ.ui.q=null;const L=k==='gate'?__tj.qk.deal(12+Math.floor(Math.random()*18)):K.deal();if(!L||!L.length)return 0;__tj.qk.open({kind:k,L,st:'go'});return L.length}catch(e){return String(e)}}",k)
            except Exception as e:print(k,str(e)[:150]);break
            if not isinstance(L,int) or not L:print(k,'no',L);break
            for i in range(L):
                g.wait_for_timeout(1800 if G3 else 60)
                ty=J("()=>{const q=__tj.TJ.ui.q,c=q.L[q.i];return c.ty||'gate'}")
                f=J(FIT)
                if f:bad+=1;print('BAD',k,ty,f[:4])
                if ty not in seen:seen[ty]=1;g.screenshot(path=f'/tmp/rv/w/{T}_{ty}.png')
                J("()=>{const q=__tj.TJ.ui.q,c=q.L[q.i];if(!c.ty){c.a=Math.random()<.5?(c.b<0?'go':c.b):(c.b<0?0:'go')}else{c.a=c.g!==undefined?c.g:0;c.won=1;if(c.ty==='plan')return}__tj.tjPaint()}");g.wait_for_timeout(40);f=J(FIT)
                if f:bad+=1;print('BAD done',k,ty,f[:4])
                if seen[ty]==1:seen[ty]=2;g.screenshot(path=f'/tmp/rv/w/{T}_{ty}_d.png')
                J("()=>{const q=__tj.TJ.ui.q;if(q.i<q.L.length-1){q.i++;__tj.tjPaint()}}")
    J("()=>{const q=__tj.TJ.ui.q;__tj.TJ.ui.q=null;__tj.fmClick('fkstart');const p=__tj.TJ.ui.q;if(p.st==='new')p.st='go';p.kind='gate';p.L=__tj.qk.deal(30).slice(0,6);p.L.forEach((c,i)=>{if(!c.ty)c.a=i%3?(c.b<0?'go':c.b):(c.b<0?0:'go');else{c.a=0;c.won=i%3?1:0}});p.ok=p.L.length-2;p.i=p.L.length-1;p.m=500;__tj.fmClick('fknext')}");g.wait_for_timeout(1500);print('end',J(FIT),J("()=>__tj.TJ.ui.q&&__tj.TJ.ui.q.st"));g.screenshot(path=f'/tmp/rv/w/{T}_end.png')
    print(sorted(seen),'BAD',bad,er[:4]);b.close()
