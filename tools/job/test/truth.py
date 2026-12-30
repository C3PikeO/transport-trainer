# The hands-on jobs against the rules, worked out here from scratch: python3 tools/job/test/truth.py [N]. PORT env, else 8811.
# Load it: moments about the axles, every drop, what a strap holds. Plate it up: points from the litres, ADR 5.3 and 3.4.13. Workshop: tyre sizes, brake minimums, the 10-year rule.
import sys,os,re,json
from playwright.sync_api import sync_playwright
N=int(sys.argv[1]) if len(sys.argv)>1 else 60;bad=[]
def no(ok,t):
    if not ok and len(bad)<40:bad.append(t);print('BAD',t)
FAC={'1263':1,'1993':3,'1824':3,'1090':3};BIG={'1789':['8'],'1978':['2.1'],'1977':['2.2'],'1230':['3','6.1'],'2014':['5.1','8'],'1203':['3','env'],'1202':['3','env']};HIN={'1789':'80','1978':'23','1977':'22','1230':'336','2014':'58','1203':'33','1202':'30'}
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':393,'height':852},has_touch=True);g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1')")
    g.goto(f"http://localhost:{os.environ.get('PORT','8811')}/index.html?nw#job");g.wait_for_timeout(1500)
    # ---- loads: a right answer, checked by moments. Headboard 1.38 m behind the front axle, rows of 1.2 m, back axles 6.4 m behind it
    L=g.evaluate("n=>{const o=[];for(let lv=1;lv<13;lv++)for(let i=0;i<n;i++){const P=__tj.hg.gen(lv),S=__tj.hg.solve(P);o.push([lv,S&&S.map(p=>[p.k,p.w,p.d,p.r,p.c])])}return o}",N)
    for lv,S in L:
        no(S,f'level {lv}: no answer')
        if not S:continue
        dm=max(x[2] for x in S)
        for off in range(dm):
            R=[x for x in S if x[2]>off];rear=(5600*6.4+sum(x[1]*(1.38+.62+1.2*x[3]) for x in R))/6.4;tot=11000+sum(x[1] for x in R);fr=tot-rear
            no(fr<=8005 and rear<=19005 and tot<=26000,f'level {lv} after {off} drops: front {fr:.0f} back {rear:.0f} all {tot}');no(fr>=.249*tot,f'light front {fr:.0f}/{tot}')
        for c in(0,1):
            C=sorted([x for x in S if x[4]==c],key=lambda x:x[3]);no([x[3] for x in C]==list(range(len(C))),'gap');no(all(a[2]>=z[2] for a,z in zip(C,C[1:])),'drop blocked in')
        no(max(x[1] for x in S)<=1900,'pallet too heavy')
    # a load legal at first and over after a drop has to be refused
    t=g.evaluate("()=>{const P=[[1900,2,0,0],[1900,2,0,1],[600,2,1,0],[600,2,1,1],[300,2,2,0],[300,2,2,1],[300,2,3,0],[300,2,3,1],[1500,1,4,0],[1500,1,4,1],[1500,1,5,0],[1500,1,5,1]].map(([w,d,r,c],id)=>({id,k:'box',w,d,r,c}));return __tj.hg.bad(P)}");print('  refused:',t)
    r=g.evaluate("()=>[350,400,500].map(s=>[1,1000,2600,3800].map(w=>__tj.hg.need(w,{st:[s,{350:1050,400:1200,500:1500}[s]]})))")
    for s,row in zip((350,400,500),r):
        for w,n in zip((1,1000,2600,3800),row):
            k=1
            while .3*w+k*2*.3*s<.5*w-1e-6:k+=1
            no(n==k,f'straps {s} {w}: {n} not {k}')
    # ---- plates
    G=g.evaluate("n=>{const o=[];for(let lv=1;lv<9;lv++)for(let i=0;i<n;i++)for(const x of __tj.hg.sg.deal(lv))o.push([x.P,x.need,x.kd,__tj.hg.sg.bad(x,__tj.hg.sg.fix(x))]);return o}",N)
    for P,n,kd,z in G:
        no(z is None,'its own answer is refused '+P[0]);un=re.search(r'UN (\d{4})',P[0]);un=un and un[1];D=n['s'];m=re.match(r'(\d+) .*?, (\d+) (litres|kg)[^:]*: ([\d,]+) points',P[1])
        if kd=='tank':
            clean='Cleaned' in P[1];no(not re.search(r'empty',P[0],re.I) or 'LAST LOAD' in P[0],P[0])
            if clean:no(not D and not n['b'] and not n.get('tk'),'clean tank '+P[0])
            else:no(sorted(D)==sorted(BIG[un]) and sorted(n['b'])==sorted(BIG[un]) and n['tk']==HIN[un]+'/'+un,'tank '+str((P,n)))
        elif 'LIMITED' in P[0]:
            bx,t=int(re.match(r'([\d,]+)',P[1])[1].replace(',','')),int(re.search(r'(\d+) tonnes',P[1])[1]);no(t>8 and t*1000/bx<=30 and n['b']==['lq'] and n['f']==['lq'],'LQ '+P[1])
        elif un=='2915':no(D==['7'] and n['b']==['7'] and n['fp']=='','class 7')
        elif un=='0336':
            no(m and int(m[1])*int(m[2])*3==int(m[4].replace(',','')) and int(m[4].replace(',',''))>1000 and D==['1.4'],'fireworks '+P[1])
        else:
            pts=int(m[4].replace(',',''));no(int(m[1])*int(m[2])*FAC[un]==pts,'points '+str(P));no((n['fp']=='')==(pts>1000) and not D,'plates '+str(P))
    # ---- the tyre you're offered: the size of that axle, and never an old one at the front
    for i in range(40):
        q=g.evaluate("""()=>{let h,x,i=-1;while(i<0){__tj.hg.open('ws',5);h=__tj.hg.cur();x=h.x;i=x.F.findIndex(f=>f.k==='cut'||f.k==='bald')}x.ph=1;x.J=[{...x.F[i],i}];x.j=x.J[0];HG=__tj.hg.G.ws;x.cur='wheel';HG.o_wheel(h,x.j);HG.pick(h);const r={t:x.t,w:x.j.p[2],Y:x.Y,say:document.querySelector('#tjhg .hgsay').textContent};__tj.hg.shut();return r}""".replace('HG=','const HG='))
        tr=q['t']=='art' and q['w']<3;st=q['w']==(5 if q['t']=='art' else 2);sz='385/65 R22.5' if tr else '295/80 R22.5';R=[y for y in q['Y'] if not y.get('w')]
        no(len(R)==1 and R[0]['t'][0]==sz and sz in q['say'] and float(R[0]['t'][1].split()[0])>=1 and int(R[0]['t'][2].split()[0])<=10,'tyre '+json.dumps(q));no(st==('front' in q['say']),'front '+q['say'])
        for y in q['Y']:
            if y.get('w'):no(y['t'][0]!=sz or float(y['t'][1].split()[0])<1 or st and int(y['t'][2].split()[0])>10,'a tyre that was fine is refused '+json.dumps(y))
    b.close()
print(len(L),'loads,',len(G),'dangerous loads:','all true' if not bad else f'{len(bad)} WRONG');sys.exit(1 if bad else 0)
