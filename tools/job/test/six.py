# The six hands-on jobs of 30 Dec 2026: Couple up, Mixed load, Spill, Border check, Forklift, Brake test. python3 tools/job/test/six.py W H tag [N] [shots]; needs http.server on 8811 (PORT to change it).
# The rules here are written out again from the official pages and work from what's on the screen, so a wrong answer in the game shows up. No 3D (the drawn versions), except ONLY=3d with GL=1.
import sys,json,re,os,random
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];N=int(sys.argv[4]) if len(sys.argv)>4 else 3;SH=len(sys.argv)>5;GL=os.environ.get('GL');ONLY=(os.environ.get('ONLY') or 'rules,couple,mix,spill,border,brake,lift,badly,lesson').split(',');ONLY=[k for k in ONLY if not(GL and k in('couple','spill','border','brake','badly'))]#in 3D those are first person: first.py plays them
bad=[];random.seed(5)
KS='couple mix spill border lift brake'.split()
FD=dict(gv=3,v=2,b=52000,tot=90000,stg=3,bd={x:1 for x in 'ws load tac back lot sign safe route'.split()+KS},own=['04','03','09','02'],dr=['ron','shaz','imran','kyle'],l={'03':6},tier=2,qn=12,ng=9,nm='Hussey Haulage',co=0)
def no(c,t):
    if not c:bad.append(t);print('  BAD',t,flush=True)
# HSE, coupling and uncoupling a standard semi-trailer
ON=['Back up, stop just short','Brake on, engine off, keys out',"Check the trailer's own brake",'Set the height','Back under until it clicks','Brake on, engine off, keys out','Look at the jaws, fit the clip','Pull forward gently to test it','Brake on, engine off, keys out','Yellow air line and electrics','Red air line, and watch it','Legs up, handle away','Number plate on, check the lights','Walk round, trailer brake off']
UN=['Brake on, engine off, keys out',"Trailer's own brake on",'Plate off, legs down','Air lines and electrics off','Clip out, pull the handle','Pull out slowly, stop clear','Brake on, engine off, keys out','Walk round the trailer']
# drives it from the seat with the same wheel, pedal and levers a player has. sl = how clumsy: late reactions, a shaky wheel
LIFTBOT=r"""([lv,sl])=>{const G=__tj.hg.G.lift,g=__tj.hg.cur(),x=g.x;let t=0,ls=0,log=[],bk=0,st='',n=0,seed=7+lv*13+(sl*100|0),hist=[],wob=0;const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},A=a=>Math.atan2(Math.sin(a),Math.cos(a));
/* drawing every step would take minutes */const SH=G.show;G.show=(q,d)=>n%45?0:SH.call(G,q,d);const L=(k,v)=>{for(const z of['l','t','s'])G.lever(g,z,z===k?v:0)},idle=()=>{x.pd=0;L()},drive=(d,s)=>{x.pd=d;hist.push(s);const q=hist.length>1+sl*12?hist.shift():hist[0];if(sl&&n%20===0)wob=(R()-.5)*sl;x.st=Math.max(-1,Math.min(1,q+wob));x.wh=1};
// hold a lever until it stops itself, let go, and again
const lev=(k,v)=>{x.pd=0;if(Math.abs(x.v)>.05){L();return}if(x.dt[k])L();else L(k,v)};
const line=(dir,pz)=>{const e=A((dir<0?Math.PI:0)-x.a),dz=pz-x.z;if(Math.abs(e)>1.45){const side=Math.abs(Math.abs(e)-Math.PI)<.5?(dz<0?1:-1)*(dir<0?1:1):Math.sign(e);if(!x.sd)x.sd=side;return -x.sd}x.sd=0;if(dir<0&&Math.abs(dz)>1.35&&x.x<-1.6)return Math.max(-1,Math.min(1,-A(Math.atan2(-(dz-Math.sign(dz)*.9),-3.1-x.x)-x.a)*2.1));const la=Math.max(1.3,Math.abs(dz)*.35),b=Math.atan2(-dz,dir*la);return Math.max(-1,Math.min(1,-A(b-x.a)*2.1))};
const ped=()=>x.ppl.some(p=>p.on&&Math.abs(p.z)<8.4&&Math.abs(p.z-x.z)<5&&(p.z-x.z)*p.d<3.1);
const wait=dir=>{const f=x.x+Math.cos(x.a)*1.65,b=x.x-Math.cos(x.a)*1.45,lo=Math.min(f,b),hi=Math.max(f,b),inn=hi>-1.75&&lo<1.75;if(!ped()){x.wp=0;return 0}if(inn&&Math.abs(x.v)<.1&&(x.wp=(x.wp||0)+1)>160)return 0;return dir<0?hi>-1.2&&lo<2.9&&(hi>1.2||inn):lo<1.2&&hi>-2.9};
while(t<400&&!x.end){t+=.033;n++;if(x.q){idle();G.act(g,'a.'+x.L.findIndex(o=>o[1]));G.tick(g,.033);continue}
 if(g.slip>ls){ls=g.slip;log.push([+t.toFixed(1),document.querySelector('#tjhg .hgsay').textContent.slice(0,70),+x.x.toFixed(2),+x.z.toFixed(2),+x.a.toFixed(2),+x.h.toFixed(2),st]);bk=.9}
 if(bk>0){bk-=.033;L();if(bk>.8)x.pd=0;else drive(-1,0);G.tick(g,.033);continue}
 const c=x.car,i=c<0?x.D.findIndex((p,i)=>x.pal[i].at==='d'):-1;
 if(x.all&&x.in<0){st='k';if(x.pz&&x.z>5.4){if(Math.abs(x.v)>.05||!x.pk)idle();else if(x.h>.03)lev('l',-1);else{L();G.act(g,'k')}}else if(x.h>.45)x.x<-3.9||Math.cos(x.a)>0&&x.x>4.2?(L(),drive(-1,0)):lev('l',-1);else if(x.clk!==1&&Math.cos(x.a)>.3&&x.x>2.7){L();if(wait(-1))idle();else drive(-1,0)}else if((x.clk=1)&&x.rvv||x.z>3.9&&(Math.abs(x.x-4.5)>.5||Math.sin(x.a)>-.85)){x.rvv=x.z>1.6?1:0;L();if(Math.sin(x.a)<0)wait(-1)?idle():drive(-1,0);else if(wait(1))idle();else drive(1,-Math.max(-1,Math.min(1,A(Math.atan2(1.4-x.z>0?-1:1,4.5-x.x)-x.a)*2)))}else if(wait(1))idle();else{L();const Q=x.z>1.4&&Math.abs(x.x-4.5)<.8?[4.5,x.z+1.5]:[4.5,Math.min(2.2,Math.max(.6,x.z+1))];drive(1,-Math.max(-1,Math.min(1,A(Math.atan2(-(Q[1]-x.z),Q[0]-x.x)-x.a)*2)))}}
 else if(c<0&&x.in>=0&&x.pal[x.in].at==='d'){const p=x.D[x.in];st='p';if(p.kg>1500){idle();G.act(g,'x')}else lev('l',1)}
 else if(c<0&&x.in>=0){st='r';L();drive(-1,0)}
 else if(c<0){const pz=x.D[i].z,f=Math.cos(x.a);st='g'+i;
  if(x.x<3.2)x.clg=i;if(x.clg!==i&&f>.3){L();x.h>.45&&x.x<3.9?lev('l',-1):drive(-1,0)}
  else if(x.h>.45&&x.x>-3.3)lev('l',-1);
  else if(f<-.98&&Math.abs(x.z-pz)<.3&&x.x<-4.3&&x.h<1.1)lev('l',1);
  else if(x.rvv||x.x<-4.9&&(f>-.9||Math.abs(x.z-pz)>.45)){/* not lined up: back off and come again */x.rvv=x.x<-2.9&&f<-.3?1:0;L();if(wait(1))idle();else if(f>-.3)drive(1,line(-1,pz));else drive(-1,0)}
  else if(x.sl&&x.sl.t==='p'&&x.sl.ax<2.5&&Math.abs(x.sl.lt-x.ss)>.13&&x.sl.ax>2.15)lev('s',x.sl.lt-x.ss>0?1:-1);
  else if(wait(-1))idle();else{L();drive(1,line(-1,pz))}}
 else{const p=x.pal[c],B=x.B[x.D[c].b];st='c'+c;if(x.x>-3.85)x.clr=c;if(p.at==='d'){if(x.h<1.3)lev('l',1);else if(x.tl<.09)lev('t',1);else{L();drive(-1,0)}}
  else if(x.ab){if(x.tl>.002)lev('t',-1);else lev('l',-1)}
  else if(x.clr!==c&&x.x<-3.9){L();drive(-1,0)}
  else if(x.h>.2&&!(B.r&&x.x>3.2))lev('l',-1);
  else if(B.r&&x.x>3.6&&x.h<1.3)lev('l',1);
  else if(x.rvv||x.x>3.2&&(Math.abs(x.z-B.z)>.5||Math.cos(x.a)<.85)){x.rvv=x.x>2.4&&Math.cos(x.a)>.2?1:0;L();if(wait(-1))idle();else drive(-1,0)}
  else if(wait(1))idle();else{L();drive(1,line(1,B.z))}}
 G.tick(g,.033);}
G.show=SH;return {lv,t:+t.toFixed(0),end:!!x.end,slip:g.slip,put:x.D.map(p=>p.put?1:p.lft?2:0),log:log.slice(0,7),dbg:[x.in,x.car,x.h,x.tl,x.v,x.pk,x.all],pos:[x.x,x.z,x.a,st]}}"""
with sync_playwright() as p:
    b=p.chromium.launch(args='--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist'.split() if GL else []);c=b.new_context(viewport={'width':W,'height':H},has_touch=W<900);g=c.new_page();g.on('pageerror',lambda e:no(0,'page error '+str(e)[:300]));g.on('console',lambda m:no(0,'console '+m.text[:200]) if m.type=='error' and 'favicon' not in m.text and '404' not in m.text else 0)
    g.add_init_script("if(!localStorage.tt_job_firm){localStorage.tt_job_snd='0';"+("" if GL else "localStorage.tt_job_no3d='1';")+"localStorage.tt_job_firm=JSON.stringify(Object.assign(%s,{t:Date.now()}))}"%json.dumps(FD))
    g.goto('http://localhost:'+os.environ.get('PORT','8811')+'/index.html?nw#job');g.wait_for_timeout(8000 if GL else 1300);J=g.evaluate
    say=lambda:J("()=>(document.querySelector('#tjhg .hgsay')||{}).textContent||''");done=lambda:J("()=>{const g=__tj.hg.cur();return g?g.done:-1}")
    sn=[0]
    def shot(k):
        if SH:g.screenshot(path=f'/tmp/rv/s/{tag}_{k}.png')
    def fit(k):
        r=J("""()=>{const R=document.querySelector('#tjhg');if(!R)return[];const B=R.getBoundingClientRect(),o=[],h=R.querySelector('.hgsay p'),P=R.querySelector('.hcp,.mxf');if(h&&P&&!R.querySelector('.hgend')){const a=h.getBoundingClientRect(),b=P.getBoundingClientRect();if(a.height&&a.bottom>b.top+2&&a.top<b.bottom)o.push('message over the panel by '+Math.round(a.bottom-b.top))}R.querySelectorAll('button,p,b,h2,h3,span,small,li').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width||!r.height||getComputedStyle(e).visibility==='hidden')return;if(r.left<B.left-2||r.right>B.right+2)o.push('side '+e.textContent.slice(0,40));if(!e.closest('.hgend')&&r.bottom>B.bottom+2)o.push('below '+e.textContent.slice(0,40));if(e.tagName==='BUTTON'&&e.textContent&&e.scrollWidth>e.clientWidth+3)o.push('cut '+e.textContent.slice(0,40));if(e.tagName==='BUTTON'&&r.height<34&&!e.closest('header'))o.push('small '+e.textContent.slice(0,30)+' '+Math.round(r.height))});return o.slice(0,5)}""")
        for t in r:no(0,f'{k}: {t}')
    def tap(sel):
        e=g.locator(sel).first;x=e.bounding_box(timeout=6000);g.mouse.click(x['x']+x['width']/2,x['y']+x['height']/2)
    def btn(t):
        for i in range(60):
            n=J("t=>{const L=[...document.querySelectorAll('#tjhg main button,#tjhg footer button')].filter(e=>!e.disabled&&getComputedStyle(e).pointerEvents!=='none');const i=L.findIndex(e=>e.textContent.trim()===t);if(i<0)return 0;const r=L[i].getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]}",t)
            if n:g.mouse.click(*n);return 1
            g.wait_for_timeout(60)
        no(0,'no button '+t+' | '+say());return 0
    opts=lambda:J("()=>[...document.querySelectorAll('#tjhg .hcc button')].map(e=>e.textContent.trim())")
    def ready(f,t=9000):
        try:g.wait_for_function(f,timeout=t);return 1
        except Exception:no(0,'stuck: '+say()+' '+str(J("()=>{const g=__tj.hg.cur();return g&&[g.g,g.lv,g.x.st,g.x.i,g.x.k]}")));return 0
    free="()=>{const g=__tj.hg.cur();return !g||g.done!==undefined||!g.x.busy&&!g.x.wt}"
    def open_(k,lv):J("()=>__tj.hg.cur()&&__tj.hg.shut()");J("a=>__tj.hg.open(a[0],a[1])",[k,lv]);g.wait_for_timeout(120)
    def stars(k,w=3):
        if ready("()=>{const g=__tj.hg.cur();return g&&g.done!==undefined}",12000):no(done()==w if w else 1,f'{k}: {done()} stars, not {w}');fit(k+' end')
    def couple(lv,wrong=0):
        open_('couple',lv);S=UN if J("()=>__tj.hg.cur().x.un") else ON;w=0
        for i,t in enumerate(S):
            if not ready(free):return
            fit(f'couple {lv}.{i}');o=opts();no(t in o,f'couple {lv}: {t} not offered in {o}')
            if wrong and len(o)>1 and w<2:w+=1;q=[z for z in o if z!=t][0];btn(q);g.wait_for_timeout(80);fit('couple slip')
            if not btn(t):return
            g.wait_for_timeout(120);ready(free)
            if t.startswith('Check the trailer'):btn("It's on" if 'pulled out' in J("()=>document.querySelector('.hcf').textContent") else "It's off. Pull it on")
            if t.startswith('Look at the jaws'):
                if 'gap' in J("()=>document.querySelector('.hcf').textContent"):btn('Not shut. Try again');g.wait_for_timeout(300);ready(free)
                btn('Shut. Fit the clip')
            if t.startswith('Red air'):
                g.wait_for_timeout(60)
                if 'moving' in say():btn('Pull the red line off');g.wait_for_timeout(400)
        stars(f'couple {lv}',0 if wrong else 3)
    # ADR 7.5.2.1 and 7.5.4: class of every load, by its name
    CL=dict(J("()=>Object.values(__tj.hg.six.MXG).map(q=>[q.n,[q.c||'',!!q.f,!!q.ng]])"))
    def conflict(A): # A: list of (name, trailer, row)
        for i,(a,t,r) in enumerate(A):
            for n,u,s in A[i+1:]:
                if t!=u:continue
                x,y=CL[a][0],CL[n][0];E=lambda c:c.startswith('1.');S=lambda c:c=='1.4S'
                if E(x)!=E(y) and x and y and not (S(x) or S(y)):return a,n
                for f,z in((a,n),(n,a)):
                    if CL[f][1] and (CL[z][0] in('6.1','6.2') or CL[z][2]) and abs(r-s)<2:return a,n
                if {a,n}=={'Battery acid','Bleach'}:return a,n
        return None
    def mix(lv,wrong=0):
        open_('mix',lv);fit(f'mix {lv}');A=J("()=>__tj.hg.cur().x.ans");L=J("()=>__tj.hg.cur().x.L.map(p=>[__tj.hg.six.MXG[p.id].n,!!p.leak])");no(conflict([(L[i][0],a[0],a[1]) for i,a in enumerate(A) if a]) is None,f'mix {lv}: the answer breaks a rule {L} {A}')
        no(all(bool(a)!=l[1] for a,l in zip(A,L)),'mix: leaking pallet in the answer')
        for i,a in enumerate(A):
            if a:tap(f'#tjhg [data-tj="hga:p.{i}"]');g.wait_for_timeout(15);tap(f'#tjhg [data-tj="hga:c.{a[0]}.{a[1]}.{a[2]}"]')
        fit(f'mix {lv} full');btn('Check the load');stars(f'mix {lv}')
    # what to do about each one, from the ADR instructions in writing
    ACT={'diesel':'go','battery acid':'go','paint':'go','petrol':'stay','ammonia':'stay','chlorine':'stay','acetone':'stay'};T={'go':'Gloves and goggles on, keep it out of the drain','stay':'Stay back, and keep everybody else back','ext':'Use the extinguisher on it'}
    UNN={'1202':'diesel','2796':'battery acid','1263':'paint','1203':'petrol','1005':'ammonia','1017':'chlorine','1090':'acetone'}
    def spill(lv,wrong=0):
        open_('spill',lv);w=[0]
        def ans(t):
            if not ready(free):return
            fit(f'spill {lv} '+t[:12])
            if wrong and w[0]<3:
                w[0]+=1;o=[z for z in opts() if z!=t]
                if o:btn(o[0]);g.wait_for_timeout(60);fit('spill slip')
            btn(t);g.wait_for_timeout(100)
        ans('Brake on, engine off, battery off');ready(free);pl=J("()=>document.querySelector('.spd b').textContent");un=re.search(r'(1202|2796|1263|1203|1005|1017|1090)',pl).group(1);o=opts();r=[z for z in o if z.startswith('UN '+un)];no(len(r)==1 and UNN[un] in r[0],f'spill {un}: {o}');ans(r[0]);ans('Warning vest');ready(free)
        t=say();no('blowing towards' in t,'wind '+t);ans('Well past the '+('front' if 'the back' in t else 'back'));ready(free);see=J("()=>document.querySelector('.hcf')?document.querySelector('.hcf').textContent:''")+say();a='ext' if 'tyre' in see.lower() else 'stay' if 'coming through the roof' in see else ACT[UNN[un]];ans(T[a])
        if a=='go':ans('The seal, over the drain')
        for i in range(80):
            if done() is not None and done()!=-1 and done() is not None and J("()=>__tj.hg.cur().done!==undefined"):break
            if J(free) and 'The transport document' in opts():ans('The transport document');break
            g.wait_for_timeout(80)
        stars(f'spill {lv} {un}',0 if wrong else 3)
    def border(lv,wrong=0):
        open_('border',lv);sheet=J("()=>document.querySelector('.bos b').textContent");found=0;person=0
        for i,n in enumerate(['Doors','Offside','Nearside','Under','Cab','Roof']):
            btn(n);g.wait_for_timeout(40);fit(f'border {lv} {n}');L=J("()=>[...document.querySelectorAll('.hcc.two button')].map(e=>[e.dataset.tj,e.textContent.trim()])");f=0
            if wrong and i==0:btn('Nothing wrong here') if any(('Seal:' in t and sheet not in t) for _,t in L) else tap(f'#tjhg [data-tj="{L[0][0]}"]');g.wait_for_timeout(50);fit('border slip')
            for d,t in L:
                hit=(t.startswith('Seal:') and t[6:]!=sheet) or bool(re.search(r"cut|slit|forced|hiding|lying|broken off",t)) and not t.startswith('Seal: '+sheet)
                if hit:tap(f'#tjhg [data-tj="{d}"]');f=1;found+=1;person|=bool(re.search('hiding|lying',t));g.wait_for_timeout(30)
            if not f:btn('Nothing wrong here');g.wait_for_timeout(60)
        if not btn("That's all of it. What now?"):return
        g.wait_for_timeout(50);fit(f'border {lv} now')
        if wrong:btn([z for z in opts() if not re.search('^Tell the police|^Open up|^Time, place, seal '+sheet,z)][0]);g.wait_for_timeout(60);fit('border slip')
        if person:btn("Tell the police or Border Force. Don't board")
        elif found:
            btn('Open up and check the load space');g.wait_for_timeout(50);t=say();fit('border in')
            if 'shoes' in t:btn("Somebody's in there. Tell the police, don't board")
            else:btn('It\'s empty. New cord and seal, then write it down');g.wait_for_timeout(50);n=re.search(r'\d{5}',say()).group(0);o=[z for z in opts() if z.startswith('Time, place, seal '+n)];no(len(o)==1,'border sheet');btn(o[0])
        else:o=[z for z in opts() if z.startswith('Time, place, seal '+sheet)];no(len(o)==1,'border sheet');btn(o[0])
        stars(f'border {lv}',0 if wrong else 3)
    def brake(lv,wrong=0):
        open_('brake',lv);X=J("()=>{const x=__tj.hg.cur().x;return JSON.parse(JSON.stringify({A:x.A,P:x.P,F:x.F}))}");WT=[7100,11000,7900];tot=sum(a['L']+a['R'] for a in X['A']);w=0
        for k in range(40):
            g.wait_for_timeout(40);ready(free,6000);s=J("()=>{const g=__tj.hg.cur(),x=g.x;return g.done!==undefined?'end':x.st+(x.pk?'p':'')+(x.st==='ax'&&x.mx?'2':'')}")
            if s=='end':break
            fit(f'brake {lv} {s}')
            if s in('ax','axp'):
                e=g.locator('#tjhg [data-hk]').first.bounding_box();g.mouse.move(e['x']+30,e['y']+15);g.mouse.down();ready("()=>{const x=__tj.hg.cur().x;return x.mx||x.st!=='ax'}",6000);g.mouse.up()
            elif s=='axp2':btn('Write it down')
            elif s=='ax2':
                i=J("()=>__tj.hg.cur().x.i");A=J("()=>__tj.hg.cur().x.A[__tj.hg.cur().x.i]");d=(max(A['L'],A['R'])-min(A['L'],A['R']))/max(A['L'],A['R']);dr=max(A['l'],A['r'])>WT[i]*9.81/1000*.04;no(not(.25<d<.32),f'brake: too close to call {d}');sh=J("()=>[document.querySelector('#bkl b').textContent,document.querySelector('#bkr b').textContent]");no(abs(float(sh[0])-A['L'])<.06 and abs(float(sh[1])-A['R'])<.06,f'dials {sh} {A}')
                t='Dragging' if dr else 'Fine' if d<=.30 else 'Nearside weak' if A['L']<A['R'] else 'Offside weak'
                if wrong and w<2:w+=1;btn([z for z in opts() if z!=t][0]);g.wait_for_timeout(60);fit('brake slip')
                btn(t)
            elif s in('sheet','sheetp'):
                e=J("()=>[__tj.hg.cur().x.tot,__tj.hg.cur().x.P]");no(abs(e[0]-tot)<.11,'total');W0=26000*9.81/1000
                tap(f'#tjhg [data-tj="hga:s.se.{"ok" if e[0]/W0>=.5 else "no"}"]');g.wait_for_timeout(30);tap(f'#tjhg [data-tj="hga:s.pe.{"ok" if sum(e[1])/W0>=.16 else "no"}"]')
            elif s.startswith('load'):btn("At least 65% of what each axle's built for")
            elif s.startswith('fix'):
                t=say();a={'travel|moving much too far':'Set the slack adjuster, and check it\'s working','soaked':'New hub seal, and new linings on both sides','nearly down to the metal':'New linings on every wheel','return spring':'New return spring, and check the drum for heat','wind-off bolt':'Wind the bolt right back in and stow it'};r=[v for q,v in a.items() if re.search(q,t)];no(len(r)==1,'fix '+t);btn(r[0])
            elif s.startswith('sign'):btn('Both printouts, what you fixed, and your signature' if X['F'] else 'The printout, clipped to the inspection sheet, and signed')
        else:no(0,'brake never ends')
        stars(f'brake {lv}',0 if wrong else 3)
    def lift(lv,wrong=0):
        open_('lift',lv);fit(f'lift {lv}');D=J("()=>__tj.hg.cur().x.D");no(sum(q['kg']>1500 for q in D)==sum(q['b']<0 for q in D),'lift: weights');r=J("a=>("+LIFTBOT+")(a)",[lv,0]);no(r['end'],f"lift {lv} not finished {r['put']} {r.get('pos')}");no(all((q['kg']>1500)==(z==2) for q,z in zip(D,r['put'])) if r['end'] else 1,'lift: '+str(r['put']))
        if r['end']:stars(f'lift {lv}',0)
        lf.append((r['t'],r['slip']))
    lf=[]
    def levers():
        # the levers: each stops by itself, the wrong ones say why, and a load that's too heavy tips the truck
        open_('lift',1);q=J('''()=>{const G=__tj.hg.G.lift,g=__tj.hg.cur(),x=g.x,o={},T=n=>{for(let i=0;i<n;i++)G.tick(g,.033)},H=(k,v,n)=>{G.lever(g,k,v);T(n||90);G.lever(g,k,0);T(2)};const z=x.D[0].z;x.ppl.forEach(p=>p.w=999);
Object.assign(x,{x:-4.5,z,a:Math.PI,h:.13});H('l',1);o.up=+x.h.toFixed(2);H('t',1);o.back=+x.tl.toFixed(2);H('t',-1);o.lvl=+x.tl.toFixed(2);H('s',1);o.right=+x.ss.toFixed(2);H('s',-1);o.mid=+x.ss.toFixed(2);
x.D[0].kg=1900;x.pd=1;T(130);x.pd=0;T(20);o.inn=x.in;const s=g.slip;H('l',1);o.heavy=[g.slip-s,x.car,x.tip>0||g.slip>s];x.D[0].kg=900;H('l',1);o.car=x.car;o.top=+x.h.toFixed(2);H('t',1);x.pd=-1;T(75);x.pd=0;T(20);o.at=x.pal[0].at;H('l',-1);o.low=+x.h.toFixed(2);H('l',-1);o.not=[x.car,document.querySelector('#tjhg .hgsay').textContent];
const q0=g.slip;x.tl=0;Object.assign(x,{x:-2.2,tb:0});x.pd=1;T(40);x.pd=0;o.tilt=g.slip-q0;return o}''')
        no(q['up']==1.15 and q['back']==.1 and q['lvl']==0 and q['right']==.12 and q['mid']==0,f'levers: {q}');no(q['inn']==0 and q['heavy'][:2]==[1,-1] and q['car']==0 and q['top']==1.32,f'lifting: {q}');no(q['at']=='f' and q['low']==.15 and q['not'][0]==0 and 'Not here' in q['not'][1] and q['tilt']==1,f'carrying: {q}');J('()=>__tj.hg.shut()')

    F=dict(couple=couple,mix=mix,spill=spill,border=border,brake=brake,lift=lift)
    if 'rules' in ONLY: # deal thousands and check them on paper
        r=J("""()=>{const S=__tj.hg.six,o={mix:[],bk:[],bo:[],lf:[]};for(let lv=1;lv<13;lv++)for(let i=0;i<40;i++){const m=S.mxGen(lv);o.mix.push([lv,m.L.map(p=>[S.MXG[p.id].n,!!p.leak]),m.at,m.shut]);const k=S.bkGen(lv);o.bk.push(k?[lv,k.A,k.P,k.F]:[lv,null]);o.bo.push([lv,S.boDeal(lv)]);o.lf.push([lv,S.lfGen(lv)])}return o}""")
        for lv,L,A,sh in r['mix']:
            no(conflict([(L[i][0],a[0],a[1]) for i,a in enumerate(A) if a]) is None,f'mix deal {lv}');no(all(bool(a)!=l[1] for a,l in zip(A,L)),'mix leak');no(not any([a[0],a[1]] in sh for a in A if a),'mix full row')
        for x in r['bk']:
            if not x[1]:no(0,'brake deal failed');continue
            lv,A,P,Fs=x;tot=sum(a['L']+a['R'] for a in A);no((tot/255.06<.5)==any(f['t']=='lin' for f in Fs),'brake total');no((sum(P)/255.06<.16)==any(f['t']=='park' for f in Fs),'brake park')
            for i,a in enumerate(A):
                d=abs(a['L']-a['R'])/max(a['L'],a['R']);w=[f for f in Fs if f['ax']==i and f['t'] in('adj','oil')];no((d>.3)==bool(w),'brake side');no((max(a['l'],a['r'])>[7100,11000,7900][i]*9.81/1000*.04)==any(f['ax']==i and f['t']=='drag' for f in Fs),'brake drag')
        for lv,d in r['lf']:no(all((q['kg']>1500)==(q['b']<0) for q in d['pal']) and len(d['bays'])==sum(q['b']>=0 for q in d['pal']),'lift deal')
        print('deals',len(r['mix'])*4)
    for k in KS:
        if k in ONLY:
            for n in range(N):
                for lv in range(1,8 if k!='couple' else 7):F[k](lv)
            if k=='lift':levers()
            print(k,'played',lf if k=='lift' else '',flush=True)
    if 'badly' in ONLY:
        for k in('couple','spill','border','brake'):
            for lv in(1,3,6):F[k](lv,1);no((done() or 0)<3,k+' badly still 3 stars')
        print('badly')
    if 'lesson' in ONLY:
        for k in KS:
            open_(k,3);tap('#tjhg .hglr button' if J("()=>getComputedStyle(document.querySelector('#tjhg .hglr')).display!=='none'") else '#tjhg .hgx:last-child');g.wait_for_timeout(300);no(J("()=>!!document.querySelector('#tjlrn')&&document.querySelector('#tjlrn').textContent.length>200"),k+' lesson');shot('less_'+k);g.keyboard.press('Escape');g.wait_for_timeout(300);no(J("k=>{const g=__tj.hg.cur();return g&&g.g===k&&g.done===undefined}",k),k+' back from the lesson')
        print('lessons')
    print('BAD',len(bad),bad[:12]);b.close()
