# Watches every frame while the game is played: python3 tools/job/test/smooth.py W H [cast]. Flags screens that fade in twice, people who are rebuilt mid-talk, and jumps. cast = also records real frames and checks brightness never dips.
import sys,base64,io
from playwright.sync_api import sync_playwright
sys.argv=[a for a in sys.argv];W,H=int(sys.argv[1]),int(sys.argv[2]);CAST=len(sys.argv)>3;U='http://localhost:8811/index.html?nw#job'
src=open('tools/job/test/away.py').read();exec(src[src.index('def tapall'):src.index('with sync')])
WATCH="""()=>{const L=window.__sm={bad:[],n:0};const key=()=>{const t=document.querySelector('#tjtalk .tjtk');return t?t._a&&t._a['data-k']||'x':''};let pk='',pt=null,ps=null,py=null,pc=null,pd=null,pdk='',pp=null,ppk='';
 document.addEventListener('animationstart',e=>{const t=e.target;if(!t.closest||!t.closest('#tj'))return;if(t.matches('.tjtk,.tjdw,.tjpn,.tjsheet')&&!t.matches('.tjbye')){const k=t.className.split(' ')[0]+':'+(t._a&&t._a['data-k']||'');const now=performance.now();if(L.last&&L.last[0]===k&&k!=='tjdw:'&&k!=='tjpn:'&&now-L.last[1]<400)L.bad.push('faded in twice '+k);L.last=[k,now]}},true);
 const f=()=>{L.n++;const t=document.querySelector('#tjtalk .tjtk'),k=key();const s=t&&t.querySelector(':scope>.tjsp'),c=t&&t.querySelector('.tjcap');
  if(t&&pt&&k===pk&&t!==pt)L.bad.push('talk rebuilt '+k);if(t&&pt===t&&s&&ps&&s!==ps&&s.dataset.who===ps.dataset.who)L.bad.push('person rebuilt '+k);
  if(c&&pc===c){const y=c.getBoundingClientRect().top;if(py!=null&&Math.abs(y-py)>L.max)L.bad.push('box jumped '+Math.round(y-py)+' in '+k);py=y}else py=null;
  if(s&&s===ps&&t===pt){const y=s.getBoundingClientRect().top;if(L.sy!=null&&Math.abs(y-L.sy)>L.max)L.bad.push('person jumped '+Math.round(y-L.sy)+' in '+k);L.sy=y}else L.sy=null;
  const w=document.querySelector('#tjdoc .tjpaper'),wk=w&&w._a&&w._a['data-k'];if(w&&pd&&wk===pdk&&w!==pd)L.bad.push('paper rebuilt '+wk);pd=w;pdk=wk;
  const pn=document.querySelector('#tjpan>*'),h=pn&&pn.querySelector('h1'),hk=h&&h.textContent;if(pn&&pp&&hk===ppk&&hk&&pn!==pp&&!L.pok)L.bad.push('panel rebuilt '+hk);pp=pn;ppk=hk;
  const r=document.querySelector('#tjroom img');if(r&&L.r&&L.r!==r&&L.r.isConnected)L.bad.push('room');L.r=r;
  pk=k;pt=t;ps=s;pc=c;requestAnimationFrame(f)};L.max=60;requestAnimationFrame(f)}"""
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':W,'height':H});er=[];g.add_init_script("localStorage.setItem('tt_job_no3d','1')");g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.goto(U);g.wait_for_timeout(700);g.evaluate(WATCH);fr=[]
    if CAST:
        c=g.context.new_cdp_session(g);c.on('Page.screencastFrame',lambda e:(fr.append((e['metadata']['timestamp'],e['data'])),c.send('Page.screencastFrameAck',{'sessionId':e['sessionId']})));c.send('Page.startScreencast',{'format':'jpeg','quality':60,'maxWidth':200,'everyNthFrame':1})
    marks=[];g.evaluate('__tj.story()');last=None
    import time
    for i in range(140):
        d=tapall(g);marks.append((time.time(),d));g.wait_for_timeout(1900 if d=='lights' else 420 if i%2 else 1300)
        if i>45:d='daygo';break
    if d!='daygo':print('DID NOT FINISH',[m[1] for m in marks][-30:]);g.screenshot(path='/tmp/rv/s/nofin.png')
    r=g.evaluate("({n:__sm.n,bad:[...new Set(__sm.bad)],c:__sm.bad.length})");print(W,H,'taps',len(marks),'frames',r['n'],'problems',r['c'],r['bad'][:12],'errors',er[:3],'ended',d)
    if CAST:
        c.send('Page.stopScreencast');g.wait_for_timeout(300)
        from PIL import Image,ImageStat
        lum=[]
        for t,x in fr:im=Image.open(io.BytesIO(base64.b64decode(x))).convert('L');w,h=im.size;lum.append((t,ImageStat.Stat(im.crop((0,int(h*.1),w,int(h*.6)))).mean[0]))
        dips=[]
        for i in range(2,len(lum)-2):
            a=max(x[1] for x in lum[max(0,i-6):i]);z=max(x[1] for x in lum[i+1:i+7] if x[0]-lum[i][0]<.5) if any(x[0]-lum[i][0]<.5 for x in lum[i+1:i+7]) else 0
            if min(a,z)-lum[i][1]>4:dips.append((round(lum[i][0]-lum[0][0],2),round(a),round(lum[i][1]),round(z),[m[1] for m in marks if m[0]<=lum[i][0]][-1:]))
        print('frames recorded',len(lum),'dips in brightness',len(dips),dips[:10])
        lt=[m[0] for m in marks if m[1]=='lights']
        if lt:print('light:',[round(l) for t,l in lum if lt[0]-.1<t<lt[0]+1.8])
    b.close()
