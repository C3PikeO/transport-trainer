# The six hands-on jobs of 30 Dec 2026: Couple up, Mixed load, Spill, Border check, Forklift, Brake test. python3 tools/job/test/six.py W H tag [N] [shots]; needs http.server on 8811 (PORT to change it).
# The rules here are written out again from the official pages and work from what's on the screen, so a wrong answer in the game shows up. No 3D (the drawn versions), except ONLY=3d with GL=1.
import sys,json,re,os,random
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];N=int(sys.argv[4]) if len(sys.argv)>4 else 3;SH=len(sys.argv)>5;GL=os.environ.get('GL');ONLY=(os.environ.get('ONLY') or 'rules,couple,mix,spill,border,brake,lift,badly,lesson').split(',');bad=[];random.seed(5)
KS='couple mix spill border lift brake'.split()
FD=dict(gv=3,v=2,b=52000,tot=90000,stg=3,bd={x:1 for x in 'ws load tac back lot sign safe route'.split()+KS},own=['04','03','09','02'],dr=['ron','shaz','imran','kyle'],l={'03':6},tier=2,qn=12,ng=9,nm='Hussey Haulage',co=0)
def no(c,t):
    if not c:bad.append(t);print('  BAD',t,flush=True)
# HSE, coupling and uncoupling a standard semi-trailer
ON=['Back up, stop just short','Brake on, engine off, keys out',"Check the trailer's own brake",'Set the height','Back under until it clicks','Brake on, engine off, keys out','Look at the jaws, fit the clip','Pull forward gently to test it','Brake on, engine off, keys out','Yellow air line and electrics','Red air line, and watch it','Legs up, handle away','Number plate on, check the lights','Walk round, trailer brake off']
UN=['Brake on, engine off, keys out',"Trailer's own brake on",'Plate off, legs down','Air lines and electrics off','Clip out, pull the handle','Pull out slowly, stop clear','Brake on, engine off, keys out','Walk round the trailer']
LIFTBOT=r"""([lv,ai])=>{const G=__tj.hg.G.lift;const g=__tj.hg.cur(),x=g.x;G.at0=G.at0||G.at;G.at=(g,p)=>p;const A=v=>G.act(g,v);let t=0,st=0,to=null,log=[],slips=0,ls=0,bk=0,wp=null;const go=(a,b)=>{x.tp=[a,b]},stop=()=>{x.tp=null;x.dir=0};let sig='';
const D=(a,b)=>Math.hypot(x.x-a,x.z-b);
while(t<420&&!x.end){t+=.033;if(x.q){A('a.'+x.L.findIndex(o=>o[1]));continue}
 if(g.slip>ls){ls=g.slip;log.push([+t.toFixed(1),document.querySelector('#tjhg .hgsay').textContent.slice(0,60),+x.x.toFixed(2),+x.z.toFixed(2),+x.a.toFixed(2),x.lv,st]);bk=.7}
 const ped=x.ppl.some(p=>p.on&&Math.abs(p.z)<8.4&&Math.abs(p.z-x.z)<4.6&&(p.z-x.z)*p.d<2.9);
 const cross=T=>{if((x.pol=(x.pol||0))>300){if(x.pol++>400)x.pol=0;return 0}const f=x.x+Math.cos(x.a)*1.9;if(x.x<-1.7&&(T>0||x.v<0)&&Math.max(f,x.x-Math.cos(x.a)*1.5)>-2.3&&ped||x.x>1.7&&(T<0||x.v<0)&&Math.min(f,x.x-Math.cos(x.a)*1.5)<2.3&&ped){stop();x.v=0;x.pol++;return 1}x.pol=0;return 0};
 if(bk>0){bk-=.033;const f=[Math.cos(x.a),-Math.sin(x.a)];x.dir=-1;go(x.x-f[0]*3,x.z-f[1]*3)}
 else if(x.all){if(x.pk){stop();if(x.lv>0){A('d')}else if(x.h<.02){A('k')}}else{if(st!=='k'){st='k';wp=[[1.6,5.9]]}if(wp[0]&&wp[0][0]==='r'){const[,a,b]=wp[0];x.dir=-1;go(a,b);if(D(a,b)<1.0||(wp.n=(wp.n||0)+1)>200)wp.shift(),wp.n=0,x.dir=0;if(x.lv<1)A('u');G.tick(g,.033);continue}const[a,b]=wp[0]||[5.4,5.9];if(x.x<-3&&x.lv>1&&x.x+Math.cos(x.a)*1.52>-7.5)A('d');if(wp.length&&D(a,b)<1.7)wp.shift();if(!cross(a))go(a,b)}}
 else if(x.car<0){const i=x.D.findIndex((p,i)=>x.pal[i].at==='d'),p=x.D[i];if(i<0){go(3,0);continue}if(st!=='p'+i){st='p'+i;wp=x.x>-1.5?[[-1,p.z],[-4.6,p.z]]:Math.abs(x.a)>2.6?[[-3,p.z],[-5,p.z]]:[[-4.7,p.z]]}
   if(x.in===i){stop();if(p.kg>1500){A('x')}else if(x.lv===2&&x.h>1.13)A('u')}
   else{if(wp.length&&wp[0][0]==='r'){const[,a,b]=wp[0];x.dir=-1;go(a,b);if(D(a,b)<1.0||(wp.n=(wp.n||0)+1)>130)wp.shift(),x.dir=0;G.tick(g,.033);if(x.lv<1&&x.x<5)A('u');continue}const[a,b]=wp[0]||[-8.6,p.z];if(wp.length&&D(a,b)<1.6)wp.shift();if(!wp.length&&x.lv<2){if(x.x<-2.5){A('u');stop();G.tick(g,.033);continue}}else if(!wp.length&&x.h<1.13&&x.x>-5.6){stop();G.tick(g,.033);continue}if(x.x>-2.5&&x.lv>1&&wp.length){const f=x.x+Math.cos(x.a)*1.52;A('d')}if(x.x>-3&&x.lv===0)A('u');if(!cross(a))go(a,b);}}
 else{const c=x.car,B=x.B[x.D[c].b],p=x.pal[c];if(st!=='c'+c){st='c'+c;wp=[[1.5,B.z],[4,B.z]]}
   if(x.ab){stop();A('d')}else{if(wp[0]&&wp[0][0]==='r'){const[,a,b]=wp[0];x.dir=-1;go(a,b);if(D(a,b)<1.0||(wp.n=(wp.n||0)+1)>130)wp.shift(),x.dir=0;G.tick(g,.033);if(p.at==='f'&&x.lv>1)A('d');continue}const[a,b]=wp[0]||[7.8,B.z];if(p.at==='f'&&x.lv>1&&x.x<2)A('d');if(B.r&&x.x>3.3&&x.lv<3)A('u');if(wp.length&&D(a,b)<1.6)wp.shift();if(!cross(a)){go(a,b)}if(B.r&&x.x>3.4&&x.h<1.25)stop()}}
 G.tick(g,.033);}
G.at=G.at0;return {lv,t:+t.toFixed(0),end:!!x.end,slip:g.slip,put:x.D.map(p=>p.put?1:p.lft?2:0),log:log.slice(0,7),dbg:[x.in,x.car,x.h,x.dir,x.v,x.tp,x.sl,x.go,wp,x.q],pos:[x.x,x.z,x.a,x.lv,st]}}"""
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
    ACT={'diesel':'go','battery acid':'go','paint':'go','petrol':'stay','ammonia':'stay','chlorine':'stay','thinners':'stay'};T={'go':'Gloves and goggles on, keep it out of the drain','stay':'Stay back, and keep everybody else back','ext':'Use the extinguisher on it'}
    UNN={'1202':'diesel','2796':'battery acid','1263':'paint','1203':'petrol','1005':'ammonia','1017':'chlorine','1993':'thinners'}
    def spill(lv,wrong=0):
        open_('spill',lv);w=[0]
        def ans(t):
            if not ready(free):return
            fit(f'spill {lv} '+t[:12])
            if wrong and w[0]<3:
                w[0]+=1;o=[z for z in opts() if z!=t]
                if o:btn(o[0]);g.wait_for_timeout(60);fit('spill slip')
            btn(t);g.wait_for_timeout(100)
        ans('Brake on, engine off, battery off');ready(free);pl=J("()=>document.querySelector('.spd b').textContent");un=re.search(r'(1202|2796|1263|1203|1005|1017|1993)',pl).group(1);o=opts();r=[z for z in o if z.startswith('UN '+un)];no(len(r)==1 and UNN[un] in r[0],f'spill {un}: {o}');ans(r[0]);ans('Warning vest');ready(free)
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
