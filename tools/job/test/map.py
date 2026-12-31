# the map: works every kind of load out again from its own words, checks its quick lesson, taps, zoom and drag. map.py W H tag [shots]
import sys,re,json,math
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];pics=len(sys.argv)>4;bad=[]
def ok(n,c,x=''):
    if not c and n not in bad:bad.append(n);print('FAIL',n,str(x)[:300])
WORK={'heart monitors':1,'garden chairs':0,'orchids':1,'steel bar':0,'factory':1,'floor tiles':0,'vaccines':1,'tinned fruit':0}
PAPER={'contract':'CMR','checked in at the port':'goods movement','licence does the firm need':'standard international','jobs can it do inside':'One, within 7'}
def hrs(t):
    m=re.search(r'about (\d+) h(?: (\d+))?',t);return int(m[1])+int(m[2] or 0)/60 if m else int(re.search(r'about (\d+) minutes',t)[1])/60
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':W,'height':H},has_touch=W<900);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1')");g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(1200);J=g.evaluate
    J("()=>{const F=__tj.FD;Object.assign(F,{own:['03','02','04','07'],dr:['ron','shaz','imran'],nm:'Kestrel',b:1e13,qn:9,ng:9,stg:6,tier:2});F.n.sh=9;F.opn={all:1};for(const k in __tj.kit.GBD)F.bd[k]=1;for(const t of __tj.mp.T)F.rt[t.k]=1;__tj.TJ.ui.over='';__tj.tjPaint()}")
    go=lambda a:J("a=>{const i=a.indexOf(':');return __tj.fmClick(i<0?a:a.slice(0,i),i<0?'':a.slice(i+1),document.body)}",a)
    L=J("()=>{const r=[];for(let i=0;i<150;i++)for(const t of __tj.mp.T){const o=__tj.mp.make(t);r.push([t.k,t.m,o.n,o.q||'',o.O||[],o.r,o.y,o.w||0,o.d])}return r}");cnt={}
    for k,m,n,q,O,r,y,w,d in L:
        if not q:ok('only plain UK loads come without a question',m=='uk'and w,(k,n));cnt['plain']=cnt.get('plain',0)+1;continue
        a=O[r];ok('three or two answers, all different',len(set(O))==len(O)and 0<=r<len(O),O);ok('it says why',len(y)>20,y)
        if 'smallest lorry' in q:kd='veh';t=float(re.search(r'^([\d.]+) tonnes',q)[1]);want='A 7.5-tonne lorry' if t<=2.5 else 'An 18-tonne lorry' if t<=9 else 'An artic';ok('that is the kind that goes',t>2.5,q)
        elif 'nights out' in q:kd='nig';h=hrs(q);want=['None','One night','Two nights','Three nights'][math.ceil(h/9)-1]
        elif q=='How should it go?':kd='air';want='By air' if next(v for z,v in WORK.items() if z in n) else 'By sea'
        else:kd='doc';z=next(v for z,v in PAPER.items() if z in q);want=a if z.lower() in a.lower() else z
        cnt[kd]=cnt.get(kd,0)+1;ok(f'right answer {kd}',a==want,(k,n,q,a,want))
    print(cnt)
    # dangerous goods: only once ADR has joined, and right by our own sums
    J("()=>__tj.one.open('adr',1)");L=J("()=>{const r=[];for(let i=0;i<600;i++){const o=__tj.mp.make(__tj.mp.X('lon'));if(o.a)r.push([o.n,o.q,o.O,o.r,o.y])}return r}");ok('some dangerous loads',100<len(L)<370,len(L));seen=set()
    for n,q,O,r,y in L:
        pts=int(re.search(r'([\d,]+) (?:litres|kg)',n)[1].replace(',',''))*3;big=pts>1000;seen.add(n);a=O[r];ok('three answers',len(set(O))==3,O)
        ok('ADR '+n,a==('Orange plates, front and back' if big else 'Nothing') if 'outside' in q else 'ADR card' in a and big if 'drive it' in q else 'transport document' in a and 'instructions in writing' in a and big,(q,a,pts))
    ok('all four kinds',len(seen)==4,seen)
    # its quick lesson, on a real load of each kind: on the map for sea or air, in the drive for the rest
    LS=set()
    for k in ['glo','edi','par','rom','tok','lon']:
        for i in range(7):
            x=J("k=>{const T=__tj,M=T.mp.S();let o;for(let i=0;i<40;i++){o=T.mp.make(T.mp.X(k));if(o.wh)break}M.of=[o];T.fmClick('mpo',k,document.body);if(o.wh!=='card')T.fmClick('mpg',String(o.id),document.body);const g=T.hg.cur();if(g&&o.wh==='door'){g.x.ask=Object.assign({k:'q'},g.x.pq);T.hg.G.route.show(g)}const b=document.querySelector((g?'#tjhg':'#tjover')+' .lrnb');if(!b)return 'no button';b.click();const h=document.querySelector('#tjlrn');const t=h?h.innerText.replace(/\\n/g,' ').slice(0,120):'no lesson';T.fmClick('lrnx','',document.body);if(g)T.hg.shut();return [o.wh,o.q,t]}",k)
            ok('quick lesson',isinstance(x,list),(k,x));LS.add(x[2][:120] if isinstance(x,list) else x)
    ok('a lesson for each kind',len(LS)>=5,LS)
    # real taps and drags on the map
    go('mpo:car');g.wait_for_timeout(500);R="()=>{const s=document.querySelector('#tjover .fmmap svg'),r=s.getBoundingClientRect();return [r.left,r.top,r.width,r.height,s.getAttribute('viewBox')]}"
    J("()=>document.querySelector('#tjover .fmmap').scrollIntoView({block:'center'})");g.wait_for_timeout(200)
    def pin(k):return J("k=>{const e=document.querySelector(`#tjover [data-tj=\"mpk:${k}\"] circle`),r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,r.width]}",k)
    q=pin('lon');g.mouse.click(q[0],q[1]);g.wait_for_timeout(400);ok('tap a town',J("document.querySelector('#tjover .mpc b')?.closest('.mpc').textContent.includes('London')"));ok('easy to hit',q[2]>=26,q)
    v0=J(R)[4];J("()=>document.querySelector('#tjover .fmmap').scrollIntoView({block:'center'})");g.click('#tjover [data-tj="mpz:in"]');g.wait_for_timeout(300);v1=J(R);ok('zooms in',v1[4]!=v0);J("()=>document.querySelector('#tjover .fmmap').scrollIntoView({block:'center'})");g.wait_for_timeout(200);v1=J(R)
    x,y=v1[0]+v1[2]*.35,v1[1]+v1[3]*.4;g.mouse.move(x,y);g.mouse.down();[g.mouse.move(x+i*12,y+i*4) for i in range(1,7)];g.mouse.up();g.wait_for_timeout(400);v2=J(R);ok('drags',v2[4]!=v1[4]);ok('a drag is not a tap',J("document.querySelector('#tjover .mpc').textContent.includes('London')"))
    if pics:g.screenshot(path=f'/tmp/rv/s/{tag}_zoom.png')
    for _ in range(6):go('mpz:out')
    ok('back out',J(R)[4]==v0)
    # loads are dealt after a shift, wait for ever, and a lorry sent out the old way still pays
    r=J("()=>{const T=__tj,F=T.FD,M=T.mp.S();M.of=[];M.go=[{id:7,k:'glo',n:'22 packs of timber',p:500,t0:1,end:2,air:0}];M.sh=-1;T.mp.sync();const n=M.of.length,k=M.of.map(o=>o.k);T.mp.sync();const same=M.of.length===n;F.qn++;T.mp.sync();return [n,T.mp.sl(),same,M.of.length,new Set(k).size]}");ok('as many as there is room for',r[0]==r[1]==r[3]==r[4]and r[2],r)
    J("()=>__tj.fm.fmSave()");g.reload();g.wait_for_timeout(2600);ok('still there after closing',J("__tj.mp.S().of.length")==r[0] and J("__tj.mp.S().go.length")==1);b0=J("__tj.FD.b");go('mpc:all');ok('the old one pays',J("__tj.FD.b")>=b0+500);ok('the button says how many',J("+(document.querySelector('.ynav [data-tj=mpo] em')||{}).textContent>0"))
    for st,hf,lot,want in((1,0,0,1),(1,1,0,1),(2,0,0,2),(2,0,1,3),(3,1,0,2),(4,0,0,3),(6,1,1,4)):
        ok('how many by stage',J("([s,h,l])=>{const F=__tj.FD;F.stg=s;F.hf=h;if(l)F.bd.lot=1;else delete F.bd.lot;return __tj.mp.sl()}",[st,hf,lot])==want,(st,hf,lot))
    print(W,H,'loads checked',len(L),'PROBLEMS '+str(bad) if bad else 'ALL PASS','errors',er[:3]);b.close()
