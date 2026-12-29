# how smoothly the yard moves: steps the 3D scene at a steady 60 frames a second and measures every lorry and the camera. motion.py [front|shift]
import sys
from playwright.sync_api import sync_playwright
GL=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
JS="""(mode)=>{const Y=__tj.Y3(),dt=1/60,P=[],R={maxAcc:0,maxJump:0,maxTurn:0,camAcc:0,hits:0,gaps:0,frames:0,top:0,when:[]};Y.draw=()=>{};
const real=Date.now;let clk=real(),calm=0;Date.now=()=>clk;const TQ=[];if(mode!=='front'){window.setTimeout=(f,ms)=>{TQ.push([clk+(ms||0),f]);return 0}}let cam=[],q=()=>__tj.TJ.ui.q;const idle=mode==='front'||mode==='depot',secs=idle?(mode==='depot'?300:900):0;let n=0,wait=0,shifts=0;
if(mode==='shift')__tj.qk.open({kind:'gate',g:13,L:__tj.qk.deal(13),st:'go'});const KN={plan:1,night:1,dover:1,stop:1}[mode];const nx=()=>mode==='shift'?__tj.qk.open({kind:'gate',g:13,L:__tj.qk.deal(13),st:'go'}):__tj.qk.open({kind:mode,L:__tj.qk.QKK[mode].deal(),st:'go'});if(KN)nx();if(mode==='depot')__tj.fmClick('fvis','rtm',document.body);
const snap=()=>Y.v.map(V=>V&&V.g.visible?[V.body.position.x,V.body.position.z,V.body.rotation.y,V.tract?V.tract.rotation.y:0,V.g.position.y,V.kind]:null);
while(idle?n<secs*60:shifts<14&&n<60*900){n++;clk+=1000/60;for(let k=TQ.length-1;k>=0;k--)if(TQ[k][0]<=clk){const f=TQ[k][1];TQ.splice(k,1);if(KN||mode==='depot')f()}if(n%15===0&&idle)__tj.fm.fmTick();
 if(KN&&++wait>(mode==='night'?700:150)){wait=0;const u=q();if(u.st==='end'){if(++shifts>5)shifts=99;else{nx();calm=n+4;P.length=0;cam=[]}}else if(u.st!=='go')__tj.qk.next();else{const c=u.L[u.i];if(__tj.qk.ok(c)===null){if(c.ty==='plan'){c.sol.forEach((d,i)=>c.m0[i]=d);__tj.qk.QTY.plan.tap(c,'go',u)}else __tj.qk.QTY[c.ty].tap(c,c.ty==='dover'?(c.f?'reg':'go'):c.g,u);u.tok++}else __tj.qk.next()}}
 if(mode==='shift'&&++wait>95){wait=0;const u=q();if(u.st!=='go'){if(u.st==='end'){shifts++;nx();calm=n+4;P.length=0;cam=[]}else __tj.qk.next()}else{const c=u.L[u.i];if(c.a===null){c.b<0?__tj.qk.go():__tj.qk.bad(c.b);u.tok++}else __tj.qk.next()}}
 Y.step(dt);Y.look(dt);const s=snap();cam.push([Y.cam.position.x,Y.cam.position.z]);if(cam.length>3)cam.shift();
 if(cam.length===3){const a=Math.hypot(cam[2][0]-2*cam[1][0]+cam[0][0],cam[2][1]-2*cam[1][1]+cam[0][1])*3600;if(n>30&&n>calm){R.camAcc=Math.max(R.camAcc,a);if(a>300){R.cw=R.cw||[];if(R.cw.length<8)R.cw.push([n,Math.round(a),wait,q()&&q().st,q()&&q().i,Y.view.sv,Y.view.w,Y.pads.b])}}}
 P.push(s);if(P.length>3)P.shift();if(P.length===3&&n>30&&n>calm)for(let i=0;i<s.length;i++){const a=P[0][i],b=P[1][i],c=P[2][i];if(!a||!b||!c)continue;const v=Math.hypot(c[0]-b[0],c[1]-b[1])*60,ac=Math.hypot(c[0]-2*b[0]+a[0],c[1]-2*b[1]+a[1])*3600;R.top=Math.max(R.top,v);if(ac>R.maxAcc){R.maxAcc=ac;R.when.push([n,i,Math.round(ac)])}let t=Math.abs(c[2]-b[2]);t=Math.min(t,6.2832-t)*60*57.3;R.maxTurn=Math.max(R.maxTurn,t);if(ac>25){R.jerks=(R.jerks||0)+1;R.jl=R.jl||[];if(R.jl.length<6)R.jl.push([n,i,Math.round(ac),wait,q()&&q().i,q()&&q().st]);const z=Y.st(i,Y.now(i)),k=(z.off?'off':z.o?'out':z.r?'in':z.m===-1?'rev':'rest')+Math.round(z.s/4)*4;R.jw=R.jw||{};R.jw[k]=R.jw[k]||[0,0,n,i];R.jw[k][0]++;R.jw[k][1]=Math.max(R.jw[k][1],Math.round(ac))}
   if(Math.abs(c[4]-b[4])*60>.5&&mode!=='shift')R.shake=(R.shake||0)+1}
 // do two moving lorries ever overlap?
 for(let i=0;i<s.length;i++)if(s[i])for(let j=i+1;j<s.length;j++)if(s[j]){const A=Y.at(i,Y.T),B=Y.at(j,Y.T);if(A&&B&&(A.r||B.r)&&Y.close(A,B,1.7)){R.hits++;const a=Y.st(i,Y.now(i)),b=Y.st(j,Y.now(j)),k=(a.o?'out':a.r?'in':'rev')+(a.m||0)+'/'+(b.o?'out':b.r?'in':'rev')+(b.m||0);R.hw=R.hw||{};R.hw[k]=(R.hw[k]||0)+1;R.he=R.he||{};R.he[k]=R.he[k]||[n,i,j,a.s.toFixed(1),b.s.toFixed(1),Y.v[i].lag.toFixed(1),Y.v[j].lag.toFixed(1)]}}}
Date.now=real;R.frames=n;R.when=R.when.slice(-4);return R}"""
import os
VW,VH=map(int,os.environ.get('VP','393x852').split('x'))  # VP=1190x670 for the desktop layout
with sync_playwright() as p:
    b=p.chromium.launch(args=GL)
    for mode in (sys.argv[1:] or ['front','shift']):
        g=b.new_page(viewport={'width':VW,'height':VH});er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
        g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_firm',JSON.stringify({v:2,b:5000,tot:5000,stg:3,dep:['rtm'],nm:'Test',own:['03','09','02','04','07','05','12','08','11'],dr:['ron','imran','kyle','shaz','bev','dean','gary','marek'],l:{},tier:1,kit:{},mul:1,stars:0,t:Date.now(),fin:{},seen:{},tbc:{},g:0,qn:12,n:{up:3,q:0,ok:0,tb:0,sh:4,ld:0}}))")
        g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_function("window.__tj&&__tj.Y3&&__tj.Y3()",timeout=60000)
        g.evaluate("window.requestAnimationFrame=()=>0");g.wait_for_timeout(1500)
        print(mode,g.evaluate("()=>{const Y=__tj.Y3();Y.r.info.reset();const d=Y.draw.bind(Y);Y.draw();return [Y.r.info.render.calls,Y.r.info.render.triangles]}"))
        print(mode,g.evaluate(JS,mode),er[:2]);g.close()
    b.close()
