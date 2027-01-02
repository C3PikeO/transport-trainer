# The front page as a town (src/yard3d/home.js): python3 tools/job/test/town.py W H [shots]   (server on 8811, or PORT). Always in 3D.
# 1. Half an hour of traffic with a few lorries and with all of them: nobody touches, jumps or drives out of a gate that isn't there. 2. Real taps: a lorry's number, its price, a building, a pin, dragging and zooming. 3. Every light and weather, every size of yard.
import sys,json,os
from playwright.sync_api import sync_playwright
W,H=int(sys.argv[1]),int(sys.argv[2]);SH='shots' in sys.argv;PORT=os.environ.get('PORT','8811');os.makedirs('/tmp/rv/town',exist_ok=True)
A=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'];bad=[];errs=[]
def ok(t,c,x=''):
    if not c:bad.append((t,str(x)[:300]))
    print(' ok ' if c else ' BAD',t,'' if c else x,flush=True)
SET="""o=>{const F=__tj.FD;F.nm='Hussey Inc';F.co=3;F.qn=40;F.n.sh=11;F.n.up=1;F.b=o.b||102000;F.opn={all:1};F.stg=o.stg||1;F.hf=o.hf||0;F.tier=o.tier??1;F.own=o.own;F.dr=['ron','imran','kyle','shaz','bev','dean','gary','marek'].slice(0,F.own.length);F.own.forEach(v=>F.l[v]=o.l||1);F.bd={};o.bd.forEach(k=>F.bd[k]=1);delete F.site;F.kit=o.kit||{};__tj.FX.st=null;__tj.FX.ls=__tj.FX.lb='';__tj.tjPaint()}"""
FEW=dict(own=['03','09','02','04'],bd=['ws','load','route','tac']);ALL=dict(stg=6,hf=1,tier=2,own=['03','09','02','04','07','05','12','08','11'],bd=['ws','load','route','tac','sign','safe','back','couple','lot','lift','inv','week','brake','price','wall','spill','mix','border','drum','tank'],kit=dict(grit=1,fence=1,spill=1,height=1),b=1e15)
TRAF="""(mins)=>{const Y=__tj.Y3(),dr=Y.draw;Y.draw=()=>{};const own=[];Y.v.forEach((v,i)=>{if(v)own.push(i)});let hits=0,jump=0,out=0,ex=[];const st=own.map(i=>({i,w:3+i%5,p:99,T:38+i*7%9})),prev={};let hm=0,n=0;own.forEach(i=>Y.stay(i));const t=Y.tn,F=t.H+21.5;
for(let k=0;k<mins*1200;k++){st.forEach(s=>{if(s.p>=99){s.w-=.05;if(s.w<=0){s.p=0;Y.trip(s.i,s.T,0)}}else{s.p+=.05;if(s.p>=s.T){s.p=99;s.w=9+s.i%8}}});Y.step(.05);n++;
const B=own.map(i=>{const V=Y.v[i];if(V.away)return null;const C=[];for(const m of V.tract?[V.body,V.tract]:[V.body]){const a=-m.rotation.y,l=V.tract?(m===V.body?7.4:2.4):V.len;for(let d=m===V.body?.6:-.6;d<=l-.2;d+=1.1)C.push([m.position.x+Math.cos(a)*d,m.position.z+Math.sin(a)*d])}return C});
for(let a=0;a<own.length;a++)for(let c=a+1;c<own.length;c++)if(B[a]&&B[c]){let m=99;for(const u of B[a])for(const w of B[c])m=Math.min(m,Math.hypot(u[0]-w[0],u[1]-w[1]));if(m<2.35){hits++;if(ex.length<6)ex.push(['hit',own[a],own[c],+m.toFixed(2)])}}
own.forEach((i,j)=>{const V=Y.v[i];if(V.home)hm++;if(V.away){prev[i]=null;return}for(const u of B[j])if(Math.abs(u[1]-F)<.6&&Math.min(Math.abs(u[0]+17.4),Math.abs(u[0]-17.4))>3.9){out++;if(ex.length<9)ex.push(['fence',i,u])}const q=prev[i];if(q&&Math.hypot(V.ax-q[0],V.az-q[1])>.9){jump++;if(ex.length<12)ex.push(['jump',i])}prev[i]=[V.ax,V.az]})}Y.draw=dr;return{hits,jump,out,home:+(hm/n/own.length).toFixed(2),ex}}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=A);g=b.new_page(viewport={'width':W,'height':H},has_touch=True);g.on('pageerror',lambda e:errs.append(str(e)[:300]));g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_wb','1')")
    g.goto(f'http://localhost:{PORT}/index.html?nw#job');g.wait_for_function("()=>window.__tj&&__tj.Y3&&__tj.Y3()",timeout=90000);g.wait_for_timeout(1500);J=g.evaluate
    shot=lambda n:SH and g.screenshot(path=f'/tmp/rv/town/{n}.png')
    ok('a new firm opens on the town',J("()=>!!__tj.Y3().tn"));shot('first')
    for n,o in(('few',FEW),('all',ALL)):
        J(SET,o);g.wait_for_timeout(900);r=J(TRAF,15);ok(f'traffic, {n}',not r['hits'] and not r['jump'] and not r['out'] and r['home']>.25,r);J("()=>{__tj.FX.st=null;__tj.tjPaint()}");g.wait_for_timeout(1200);shot(n)
    J(SET,FEW);g.wait_for_timeout(2500)
    mid=lambda q:J("q=>{const e=document.querySelector(q);if(!e||e.style.visibility==='hidden')return null;const r=(e.querySelector('b,i')||e).getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]}",q)
    def tap(q):
        a=mid(q);ok('can see '+q,a is not None and 0<a[0]<W and 0<a[1]<H,a)
        if a:g.mouse.click(*a);g.wait_for_timeout(700)
        return a
    l0=J("()=>__tj.FD.l['09']||1");tap('.yt.up[data-i="7"]');ok('its price comes up',J("()=>__tj.FX.ls")=='09' and not J("()=>document.querySelector('.yt.up[data-i=\"7\"]').classList.contains('mini')"));g.wait_for_timeout(900);tap('.yt.up[data-i="7"]');ok('and the next tap buys it',J("()=>__tj.FD.l['09']")==l0+1,[l0,J("()=>__tj.FD.l['09']")])
    a=J("()=>__tj.Y3().bldScr('ws')");c=J("()=>{const Y=__tj.Y3(),t=Y.tn,[x,z]=t.at(t.o.p.ws);return Y.scr(x,4,z+2.9)}")
    if 0<c[0]<J("()=>__tj.Y3().W") and c[1]<H*.6:g.mouse.click(*c);g.wait_for_timeout(900);ok('tap a building: its name comes up',J("()=>__tj.FX.lb")=='ws' and J("()=>!!document.querySelector('.ypn.on')"),[c,J("()=>[__tj.FX.lb,__tj.FX.ls]")]);shot('bld')
    J("()=>{__tj.FX.ls=__tj.FX.lb='';__tj.Y3().home2();__tj.fmPaint&&__tj.fmPaint()}");g.wait_for_timeout(1500)
    w0=J("()=>({...__tj.Y3().aim()})");x,y=J("()=>__tj.Y3().W")*.5,H*.35;g.mouse.move(x,y);g.mouse.down();[g.mouse.move(x-i*12,y+i*4) for i in range(8)];g.mouse.up();g.wait_for_timeout(500);w1=J("()=>({...__tj.Y3().aim()})");ok('drag to look round',w1['x']>w0['x']+3,[w0,w1])
    g.mouse.move(x,y);g.mouse.wheel(0,-120);g.wait_for_timeout(500);w2=J("()=>({...__tj.Y3().aim()})");ok('and zoom in',w2['w']<w1['w'],[w1['w'],w2['w']])
    for i in range(40):g.mouse.wheel(0,-120)
    a=J("()=>__tj.Y3().aim().w");[g.mouse.wheel(0,120) for i in range(60)];z=J("()=>__tj.Y3().aim().w");ok('not too close, not too far',a>=19 and z<=126,[a,z])
    J("()=>{const Y=__tj.Y3();Y.home2()}")
    for i in range(6):g.mouse.move(x,y);g.mouse.down();g.mouse.move(x+150,y+200,steps=3);g.mouse.up()
    w=J("()=>__tj.Y3().aim()");ok('never off the edge of the world',abs(w['x'])<60 and w['z']>-110,w);shot('edge');J("()=>__tj.Y3().home2()")
    for k in('day','eve','night'):
        for wx in('','rain','snow','wind'):J("([k,w])=>{const Y=__tj.Y3();Y.site(k);Y.weather(w,__tj.y3St());Y.step(.03);Y.look(.03);Y.draw()}",[k,wx]);shot(k+wx)
    J("()=>{const Y=__tj.Y3();Y.site('day');Y.weather('',__tj.y3St())}")
    import itertools
    # every depot has its own town round it: each one can be visited, doesn't cost too much to draw, and he gets home again
    for k in 'brm man dft flx gla rtm lil dui lyo mil war dub nyc sin sha jnb sao lax syd'.split():
        J("k=>{const F=__tj.FD;if(!F.dep.includes(k))F.dep.push(k);__tj.fmClick('fvis',k)}",k);g.wait_for_timeout(900);a=J('()=>[__tj.TJ.ui.dp,__tj.Y3().tn.o.pl,__tj.Y3().r.info.render.calls<260]');J("()=>__tj.fmClick('fvok','')");g.wait_for_timeout(700);ok('depot '+k+' and back',a==[k,k,True] and J('()=>!!__tj.Y3().tn'),a)
    K=ALL['bd']
    for n in range(1,len(K)+1,3):J(SET,dict(ALL,bd=K[:n],tier=min(2,n//5)));g.wait_for_timeout(350)
    # every kind of trouble and every rare lorry can be drawn
    J("""()=>{const Y=__tj.Y3();['spill','dvsa','police'].forEach(k=>{Y.prop(k,1);Y.step(.03);Y.draw();Y.prop(k,0)});['brk','bridge','theft','wind'].forEach(k=>{Y.mark(1,k);Y.step(.03);Y.mark(1,'')});Y.gift(1);Y.step(.1);Y.gift(0);['grit','fire','timber','churn','steam','show','long','heavy','mixer','wreck','volt','gold'].forEach(k=>{Y.guest(k,3);Y.step(.03);Y.draw()});Y.guest('',0);Y.fly(1);Y.plT=0;for(let i=0;i<60;i++)Y.step(.4);Y.fly(0)}""")
    RB="()=>{const Y=__tj.Y3();for(let i=0;i<4;i++){Y.tn.kA=Y.tn.kB='';Y.build(__tj.y3St());Y.draw()}return Y.r.info.memory.geometries}";m0=J(RB);J(RB);m1=J(RB);ok('nothing left behind when it is rebuilt',m1<=m0+2,[m0,m1])
    b.close()
print(W,H,'ALL PASS' if not bad and not errs else 'FAIL',bad,'errors',errs[:4])
