# Nothing in the game makes a sound while a video is open. quiet.py W H tag [PORT]
# Opens a video from Training in the game, makes the yard as busy as it gets behind it, and measures what comes out. Then closes it and checks the music is back.
import sys,os
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];bad=[]
def ok(t,c,x=''):
    if not c:bad.append(f'{t} {x}');print('BAD',bad[-1])
SPY="""()=>{const C=window.AudioContext;window.__pk=()=>{let m=0;for(const a of window.__an||[]){const d=new Float32Array(a.fftSize);a.getFloatTimeDomainData(d);for(const v of d)m=Math.max(m,Math.abs(v))}return m};const c0=AudioNode.prototype.connect;AudioNode.prototype.connect=function(d,...r){if(d===this.context.destination&&!(this instanceof AnalyserNode)){const c=this.context;if(!c.__a){c.__a=c.createAnalyser();c.__a.fftSize=2048;c0.call(c.__a,c.destination);(window.__an=window.__an||[]).push(c.__a)}return c0.call(this,c.__a,...r)}return c0.call(this,d,...r)}}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);g=b.new_page(viewport={'width':W,'height':H});g.on('pageerror',lambda e:ok('error',0,str(e)[:300]))
    g.add_init_script('('+SPY+')()');g.add_init_script("localStorage.setItem('tt_job_no3d','1')");g.goto('http://localhost:'+os.environ.get('PORT','8811')+'/index.html?nw#job');g.wait_for_timeout(1200);J=g.evaluate
    J("()=>{const F=__tj.FD;F.nm='K';F.n.sh=9;F.qn=9;F.opn={all:1};F.b=5000;__tj.TJ.ui.over='';__tj.tjPaint()}")
    def peak(ms):
        m=0
        for _ in range(ms//50):g.wait_for_timeout(50);m=max(m,J("()=>__pk()"))
        return m
    g.mouse.click(W/2,H/3);a=peak(3000);ok('the game has music and rain',a>.002,a)
    J("()=>__tj.fmClick('sch','',document.body)");g.wait_for_timeout(300);J("()=>{const k=__tj.fmClick('svid','breaks',document.body);if(!document.querySelector('#vid'))vOpenT&&0}") if False else None
    k=J("()=>{__tj.fmClick('sopen','breaks',document.body);const e=[...document.querySelectorAll('#tjsch button')].find(b=>/video/i.test(b.textContent));if(e)e.click();return !!document.querySelector('#vid')}");ok('the video opened',k)
    g.wait_for_timeout(700);J("()=>{const T=__tj;for(let i=0;i<8;i++)setTimeout(()=>{T.tjPaint();T.fm.fmTick();T.fmClick('fpot','',document.body)},i*350)}");q=peak(5000);ok('silent while the video is open',q<1e-4,q)
    J("()=>document.querySelector('#vid #vx').click()");g.wait_for_timeout(900);z=peak(4500);ok('the music comes back',z>.002,z);print(tag,W,H,'before %.4f, during %.6f, after %.4f'%(a,q,z),'FAILED' if bad else 'all fine');b.close()
