# The big move (the Heavyweight's run). python3 tools/job/test/heavy.py W H tag [N] [shots]; PORT to change it from 8811. No 3D unless GL=1 (slow).
# The rules are written out again here: plate, last notice day, speeds, bridge. A bot drives every level well, then badly, on the game's own steps.
import sys,json,os
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];N=int(sys.argv[4]) if len(sys.argv)>4 else 12;SH=len(sys.argv)>5;GL=os.environ.get('GL');bad=[]
def no(c,t):
    if not c:bad.append(t);print('  BAD',t,flush=True)
FD=dict(gv=4,v=2,b=52000,tot=90000,stg=2,bd={'ws':1,'load':1,'route':1},own=['03','09','02'],dr=['ron','imran','kyle'],l={'03':6},tier=1,qn=12,ng=9,nm='Hussey Haulage',co=0,rr=['heavy','grit'],rs='heavy',n={'sh':6,'up':9,'jb':4,'hd':3})
# works from what a driver can see: where he is on the road, what the escort said, and the cars ahead
BOT=r"""([mode,cap])=>{const G=__tj.hg.G.heavy,g=__tj.hg.cur(),x=g.x,R=x.R,lim=__tj.rx.hv.HVC[x.cat],A=v=>G.act(g,v),SP=[0,10,30,35,40,50];let odd={},t=0,log=[],mxv=0,ls=0,stuck=0,maxc=0;const set=v=>{let i=0;SP.forEach((q,j)=>{if(q<=v)i=j});if(x.vi!==i||(!x.vT&&i))A('v.'+i)};
while(t<cap&&!x.end){t+=.033;if(x.q){if(mode==='good')A('q.'+x.q.O.findIndex(o=>o[1]));else{A('q.'+x.q.O.findIndex(o=>!o[1]));A('q.'+x.q.O.findIndex(o=>o[1]))}continue}
 const fr=x.s+1.1,tail=x.s-15;let v=lim[R.dual(x.s+20)>.5&&R.dual(x.s)>.5?'d':'o'],c=-1.55;
 if(mode==='good'){for(const e of R.ev){const to=e.s0-fr;if(tail>e.s1+2||to>90)continue;
   if(e.k==='park'&&tail<e.b+3){if(!e.gone&&fr>e.a-30){v=fr>e.a-11?0:10}else if(e.gone&&fr>e.a-22&&tail<e.b)c=1.15;if(fr>e.a-24&&tail<e.b)v=Math.min(v,10)}
   if(e.k==='bend'){if(to<16&&tail<e.s1)v=10;if(to<14&&tail<e.s1-2)c=e.t>0?1.55:-1.55}
   if(e.k==='bridge'){if(to<44)v=10;if(to<22&&tail<e.s1+1)c=0;const car=x.cars.some(q=>q.d<0&&!q.up&&q.s>e.s0-24&&q.s<e.s1+3);if(to>0&&to<13&&car)v=0}
   if(e.k==='bay'&&!e.dn){if(to<10)v=10;if(fr>e.s0+9)c=-6.4;if(fr>e.s0+44)v=0}if(e.k==='bay'&&e.dn&&tail<e.s1){c=fr>e.s1-36?-1.5:-6.2;v=10;if(fr<e.s1-36)c=-1.5}
   if(e.k==='ask'&&to<22)v=Math.min(v,10);
   if(e.k==='horse'&&!e.dn&&e.p!==undefined){const q=e.p-fr;if(!e.gone&&q<62)v=q<20?0:10;else if(q<30){v=10;if(q<20)c=1.75}}
   if(e.k==='works'&&tail<e.b+2){if(!e.gr)v=to<4?0:to<58?10:v;else if(to<26){v=10;if(fr>e.s0-2)c=1.45}}
   if(e.k==='sheep'&&!e.dn)v=to<6?0:to<58?10:v;
   if(e.k==='rail'&&!e.dn){if(!e.ok)v=to<5?0:to<58?10:v;else v=30}}
  const lc=x.s-2.85-6.6;if(x.s>R.E-34)c=0;if(lc>R.E-46)v=10;if(lc>R.E-1.75)v=0;if(x.cars.some(q=>q.d<0&&!q.up&&q.s>fr-16&&q.s<fr+50)&&R.dual(x.s)<.5&&c>-1&&!R.ev.some(e=>e.k==='bend'&&e.s0-fr<20&&tail<e.s1))c=c===0&&x.s<R.E-60?-1.5:c}
 else if(mode==='fast'){v=50;c=0}else if(mode==='left'){v=30;c=-2.4}
 else if(mode==='rand'){if(Math.random()<.02)x.rc=Math.random()*6-3;if(Math.random()<.01)x.rv=[0,10,30,40,50][Math.random()*5|0];v=x.rv??30;c=x.rc||0;if(x.v<.1&&(stuck+=.033)>9){x.rv=30;stuck=0}}
 G.aim(x,c);if(mode!=='good'||x.ct!==c&&c<-4)x.ct=Math.max(R.eL(x.s+8)<-4?-7:-2.4,Math.min(2.4,c));set(v);const s0=g.slip;G.step(g,.033);if(g.slip>s0)log.push([Math.round(x.s),document.querySelector('#tjhg .hgsay').textContent.slice(0,70)]);mxv=Math.max(mxv,x.v/.44704);
 /* the traffic: everybody on his own side, nobody through the escort van or each other, nobody jumping sideways */if(mode==='good'){const od=(k,c,q)=>{if(!odd[k])odd[k]=[+x.s.toFixed(0),+c.s.toFixed(1),+c.c.toFixed(2),+R.dual(c.s).toFixed(2),q]};for(const c of x.cars){if(c.up)continue;const k=R.dual(c.s),ln=c.s-x.s;
  if(c.d<0&&(c.c-.85<R.oL(c.s)-.15||c.c+.85>R.oR(c.s)+(k?0:.3)))od('oncoming off its road',c);if(c.d>0&&k>0&&k<.6&&c.c>.4&&R.dual(c.s-3)>k)od('overtaker still out where it narrows',c);if(c.d>0&&k===0&&c.c>.9&&!x.R.ev.some(e=>e.k==='bay'&&Math.abs(c.s-e.s1)<60||/park|horse|works/.test(e.k)&&c.s>e.s0-25&&c.s<e.s1+25))od('overtaker in the oncoming lane',c);
  if(Math.abs(c.s-x.van[0])<4&&Math.abs(c.c-x.van[1])<1.6)od('through the escort',c,x.van.map(q=>+q.toFixed(1)));if(c.pc!==undefined&&Math.abs(c.c-c.pc)>.33)od('jumps sideways',c);c.pc=c.c;for(const o of x.cars)if(o!==c&&!o.up&&Math.abs(o.s-c.s)<3.6&&Math.abs(o.c-c.c)<1.4)od('through each other',c,[+o.s.toFixed(1),+o.c.toFixed(2),o.d])}}}
 return{rt:x.rt.k,hq:x.hq||[],odd,ovt:x.ovd||0,t:Math.round(t),end:!!x.end,over:!!x.over,er:x.er,log:log.slice(0,8),s:Math.round(x.s),E:R.E,lc:+(x.s-9.45-R.E).toFixed(2),ev:R.ev.map(e=>e.k).join(' '),cat:x.cat,ton:x.t,mxv:Math.round(mxv),cars:x.cars.length}}"""
FIT="""()=>{const o=[],W=innerWidth;document.querySelectorAll('#tjhg button,#tjhg b,#tjhg p,#tjhg span,#tjhg h2,#tjhg h3,#tjhg li,#tjover button,#tjover b,#tjover p,#tjover li,#tjover h2').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width||e.closest('svg'))return;if(r.left<-1||r.right>W+1)o.push('side '+e.className+' '+e.textContent.slice(0,30));if(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline'&&e.clientWidth&&!e.closest('.hgst'))o.push('cut '+e.className+' '+e.textContent.slice(0,40))});const P=document.querySelector('#tjhg .hvp');if(P&&P.getBoundingClientRect().bottom>innerHeight)o.push('panel off the bottom');return [...new Set(o)].slice(0,5)}"""
with sync_playwright() as p:
    b=p.chromium.launch(args='--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist'.split() if GL else []);g=b.new_context(viewport={'width':W,'height':H},has_touch=W<900).new_page();g.on('pageerror',lambda e:no(0,'page error '+str(e)[:400]))
    g.add_init_script("if(!localStorage.tt_job_firm){localStorage.tt_job_snd='0';"+("" if GL else "localStorage.tt_job_no3d='1';")+"localStorage.tt_job_firm=JSON.stringify(Object.assign(%s,{t:Date.now()}))}"%json.dumps(FD))
    g.goto('http://localhost:'+os.environ.get('PORT','8811')+'/index.html?nw#job');g.wait_for_timeout(5000);J=g.evaluate
    def fit(t):f=J(FIT);no(not f,t+' '+str(f))
    def shot(n):
        if SH:g.screenshot(path=f'/tmp/rv/hv_{tag}_{n}.png')
    # ---------- the deals, worked out again
    D=J("n=>{const o=[];for(let l=1;l<8;l++)for(let i=0;i<n;i++){const d=__tj.rx.hv.gen(l),R=d.R;let near=9e9;for(let a=0;a<R.E;a+=6)for(let b=a+70;b<R.E;b+=6)near=Math.min(near,Math.hypot(R.X[a]-R.X[b],R.Z[a]-R.Z[b]));o.push({l,rt:d.rt.k,t:d.t,cat:d.cat,W:d.W,day:d.day,ev:R.ev.map(e=>[e.k,e.s0,e.s1]),E:R.E,n:R.n,near})}return o}",60)
    RT={}
    for d in D:
        cat=1 if d['t']<=50 else 2 if d['t']<=80 else 3;no(cat==d['cat'],f"cat {d['t']} t dealt as {d['cat']}");no(44<d['t']<=150,'weight');no(3.5<d['W']<=5,'width needs an attendant and no VR1')
        y=d['day'];need=5 if d['t']>80 else 2;free=lambda i:i%7<5 and i!=y['bh'];day=max(i for i in range(0,y['mv']) if free(i) and sum(free(j) for j in range(i+1,y['mv']))>=need);no(day==y['d'],f"last day {y} should be {day}");no(free(y['mv']),'moves on a day off')
        no(d['near']>26,f"the road runs into itself {d['near']:.0f} m, level {d['l']} {d['ev']}")
        K=[e[0] for e in d['ev']];no('bridge' in K,'no bridge');no(all(a!=b for a,b in zip(K,K[1:])),f'the same thing twice running {K}');RT.setdefault(d['rt'],set()).update(K);no(d['l']<2 or K.count('ask')==(1 if d['l']<3 else 2),f'questions {K}')
    no(len(RT)==5,'five routes');print('  ',{k:sorted(v) for k,v in RT.items()});print('  deals',len(D),'length',min(d['E'] for d in D),'to',max(d['E'] for d in D),flush=True)
    # ---------- the sheet and the tag
    J("()=>__tj.fmClick('fhands','r')");g.wait_for_timeout(400);fit('rare list');J("()=>__tj.fmClick('frr','heavy')");g.wait_for_timeout(500);fit('sheet');shot('sheet');no(J("()=>!!document.querySelector('#tjover [data-tj=\"frgo:heavy\"]')"),'no way to take it out')
    J("()=>{__tj.fmClick('frr','grit');__tj.fmClick('frpk','grit')}");g.wait_for_timeout(300);no(J("()=>__tj.FD.rs")=='grit','another one can be parked');J("()=>{__tj.fmClick('frpk','heavy')}");no(J("()=>__tj.FD.rs")=='heavy','park it')
    r0=J("()=>{const a=__tj.mp.S();return 1}")
    # ---------- real taps through the paperwork
    J("()=>__tj.fmClick('frgo','heavy')");g.wait_for_timeout(900);fit('plates');shot('plates');x=J("()=>{const x=__tj.hg.cur().x;return{cat:x.cat,d:x.day.d}}");wr=1 if x['cat']!=1 else 3
    g.locator(f'#tjhg [data-tj="hga:p.{wr}"]').click();g.wait_for_timeout(300);fit('wrong plate');no(J("()=>__tj.hg.cur().x.er.pp")==1,'wrong plate not counted');g.locator(f'#tjhg [data-tj="hga:p.{x["cat"]}"]').click();g.wait_for_timeout(300);fit('days');shot('days')
    B=J("()=>[...document.querySelectorAll('#tjhg .hvd button')].map(e=>+e.dataset.tj.slice(6))");late=[i for i in B if i>x['d']]
    if late:g.locator(f'#tjhg [data-tj="hga:d.{late[0]}"]').click();g.wait_for_timeout(300);fit('late day');no(J("()=>__tj.hg.cur().x.er.pp")==2,'late notice not counted')
    g.locator(f'#tjhg [data-tj="hga:d.{x["d"]}"]').click();g.wait_for_timeout(400);fit('road');shot('road')
    # ---------- a real drag and a real speed
    g.locator('#tjhg [data-tj="hga:v.2"]').click();c0=J("()=>__tj.hg.cur().x.ct");g.mouse.move(W*.4,H*.45);g.mouse.down();g.mouse.move(W*.4+90,H*.45,steps=5);g.mouse.up();no(J("()=>__tj.hg.cur().x.ct")>c0+.8,'dragging right does not steer right');g.wait_for_timeout(2200);no(J("()=>__tj.hg.cur().x.v")>1,'it does not pull away');g.locator('#tjhg [data-tj="hgx"]').first.click();g.wait_for_timeout(500)
    # ---------- a bot drives every level
    def play(lv,mode,cap=420):
        J("([l])=>{__tj.FD.rx={heavy:{n:0,p:0,at:0}};__tj.hg.open('heavy',l,{run:'heavy'});const g=__tj.hg.cur(),G=__tj.hg.G.heavy;G.tick=()=>{};G.act(g,'p.'+g.x.cat);G.act(g,'d.'+g.x.day.d)}",[lv]);return J(BOT,[mode,cap])
    J("()=>{const G=__tj.hg.G.heavy;G.t0=G.tick}")
    T=[];S0=0
    RS=[];HQ=[]
    for i in range(N):
        lv=1+i%7;r=play(lv,'good');no(not r['odd'],f'traffic, level {lv} {r["ev"]}: {r["odd"]}');T.append(r['t']);RS.append(r['rt']);HQ+=r['hq'];clean=not(r['er']['hit'] or r['er']['rl'] or r['over']);S0+=clean;no(r['end'],f'level {lv} never finished {r}')
        if not clean:print('   not clean',lv,r,flush=True)
        if i<3:
            J("()=>{const g=__tj.hg.cur();__tj.hg.G.heavy.fin(g)}");g.wait_for_timeout(500);fit('end');shot(f'end{i}');s=J("()=>[__tj.hg.cur().done,__tj.FD.rx.heavy,document.querySelector('#tjhg .hgec').textContent]");print('  ',s,flush=True)
            if s[0]>1:no(s[1]['p']==1 and s[1]['at']==8,'part or rest wrong '+str(s[1]))
        J("()=>__tj.hg.shut()")
    no(all(a!=b for a,b in zip(RS,RS[1:])),f'the same route twice running {RS}');no(N<5 or len(set(RS[:5]))==5,f'five runs, five routes {RS}');no(len(HQ)<15 or len(set(HQ[:12]))==12,f'questions come round too soon {HQ}');print('  routes',RS,'questions',HQ)
    print(f'  good driver: {S0} of {N} clean, {min(T)} to {max(T)} s',flush=True);no(S0>=N*.85,f'only {S0} of {N} clean')
    for m in['fast','left','rand','rand','rand']:
        r=play(4,m);print('  ',m,r['end'],r['t'],r['er'],r['mxv'],'mph',r['log'][:3],flush=True);no(r['end'],f'{m} never finished {r}');no(m=='rand' or r['er']['hit']+r['er']['rl']>1,f'{m} got away with it');J("()=>__tj.hg.shut()")
    J("()=>{const G=__tj.hg.G.heavy;G.tick=G.t0;delete G.t0}")
    b.close()
print(tag,W,H,'FAILED '+str(len(bad)) if bad else 'all fine')
