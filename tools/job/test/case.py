# case files (Paper 2 practice in the game): every kind, many times. Figures worked out again from the printed facts, right answers = 12 marks, writing marked, leave and come back, fit. case.py W H tag [times]
import sys,re
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];N=int(sys.argv[4]) if len(sys.argv)>4 else 60;bad=[]
def ok(n,c,x=''):
    if not c and n not in bad:bad.append(n);print('FAIL',n,str(x)[:500])
m=lambda t:float(re.sub(r'[£,]','',t))
def cell(h,l):
    r=re.search(re.escape(l)+r'[^<]*</td><td>([^<]*)',h);return r[1] if r else ''
def hm(t):
    r=re.match(r'(?:(\d+) h)? ?(?:(\d+) min)?',t);return int(r[1] or 0)*60+int(r[2] or 0)
clock=lambda t:int(t[:2])*60+int(t[3:5])
def recalc(k,g):
    h,q=g['html'],g['qs'];A=[x['a'] for x in q]
    if k=='start':
        n=int(re.search(r'licence</b> for (\d)',h)[1]);wk=int(re.search(r'week (\d+)',h)[1]);need=8000+4500*(n-1);od=cell(h,'Overdraft');tot=m(cell(h,'Average'))+(0 if od=='None' else m(od))
        return A[:5]==[need,tot,0 if tot>=need else 1,658,wk-9]
    if k=='acc':
        s,d,o,db,ca,cl,od=[m(cell(h,x)) for x in('Sales','Direct','Overheads','Owed','In the bank','You owe','Overdraft')];n=int(re.search(r'<b>(\d+) lorries',h)[1]);need=8000+4500*(n-1)
        return A[0]==s-d and A[1]==s-d-o and abs(A[2]-(db+ca)/cl)<.001 and abs(A[3]-db/s*365)<.01 and A[4]==need and A[5]==(0 if ca+od>=need else 1)
    if k=='eu':
        F=clock(re.search(r'Dover at <b>(\d\d:\d\d)',h)[1]);t1=hm(cell(h,'Yard to Dover'));ck=int(cell(h,'Check in').split()[0]);cr=hm(cell(h,'Crossing'));un=int(cell(h,'Off the ferry').split()[0]);t2=hm(cell(h,'Calais to'));us,td=[int(x) for x in re.findall(r'<b>(\d+) days',h)];kg=m(re.match(r'([\d,]+) kg',q[5]['t'])[1])
        return A[:5]==[F-ck-t1-15,F+cr+60,F+cr+60+un+t2,t1+t2,90-us-td] and abs(A[5]-8.33*kg*1.05)<.01 and t1<=270 and t2<=270 and t1+t2<=540 and A[0]>=0
    return True
FIT=re.search(r'FIT="""(.*?)"""',open('/home/claude/transport-trainer/tools/job/test/firm.py').read(),re.S)[1].replace('\\\\','\\')
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':W,'height':H});er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1')");g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(1000);J=g.evaluate
    J("()=>{const F=__tj.FD;Object.assign(F,{nm:'Kestrel',opn:{all:1},qn:20,own:['03','09'],dr:['ron','shaz']});F.n.up=1;__tj.TJ.ui.over='';__tj.tjPaint()}")
    tap=lambda a:J("a=>{let e=document.querySelector('[data-tj=\"'+a+'\"]'),n=0;if(!e){e=document.createElement('button');e.dataset.tj=a;document.querySelector('#tj').appendChild(e);n=1}e.click();if(n)e.remove()}",a)
    fit=lambda n:(lambda f:ok('fit '+n,not f,f))(J(FIT));seen={}
    for s in range(1,7):
        J("s=>{__tj.FD.stg=s;__tj.FD.ci=0}",s);kinds=J("s=>__tj.GCF[s].map(x=>x[0])",s)
        for r in range(max(2,len(kinds))*(N//12 or 1)):
            tap('gcase');c=J("__tj.FD.cs");k=c['k'];seen[k]=seen.get(k,0)+1;ok('worked out right '+k,recalc(k,c['g']),(k,[x['a'] for x in c['g']['qs']],c['g']['html']));first=seen[k]<3
            if first:fit(k+' facts');first and seen[k]==1 and (g.wait_for_timeout(60),g.screenshot(path=f'/tmp/rv/s/{tag}_{k}0.png'))
            tap('gcgo')
            good=r%3!=1
            for i,q in enumerate(c['g']['qs']):
                if q['k'] in('one','many'):
                    A=(q['a'] if isinstance(q['a'],list) else [q['a']]) if good else [x for x in range(len(q['o'])) if x!=q['a']][:1]
                    for x in A:tap(f'gcp:{x}')
                else:
                    a=q['a'];t=('%02d:%02d'%((a%1440)//60,a%60) if q['k']=='time' else '%d:%02d'%(a//60,a%60) if q['k']=='dur' else str(round(a,2))) if good else '1'
                    J("t=>{const e=document.querySelector('#tjover #gcin');e.value=t;e.dispatchEvent(new Event('input',{bubbles:true}))}",t)
                if first and i in(0,3):
                    fit(k+' question');tap('gcx');ok('kept',J("!!__tj.FD.cs&&!__tj.TJ.ui.over"));tap('gcase')
                tap('gcc')
                if first:fit(k+' answer')
                if seen[k]==1 and i==0:g.wait_for_timeout(60);g.screenshot(path=f'/tmp/rv/s/{tag}_{k}1.png')
                tap('gcn')
            if good:ok('full marks '+k,abs(J("__tj.gcAuto(__tj.FD.cs)")-12)<.01,(J("__tj.FD.cs.m"),[x['t'] for x in c['g']['qs']]))
            # the model answer, typed in, should be seen as making most of the points; a blank answer none; nonsense none
            full='\n'.join(f'{a} to {z} {x}' for a,z,x in re.findall(r'<tr><td>(\d\d:\d\d)</td><td>(\d\d:\d\d)</td><td>([^<]*)',c['g']['wr'].get('m') or ''))+'\n'+c['g']['wr']['a'];t=['',full,'the weather was nice and we had a good day out in the van'][r%3]
            J("t=>{const e=document.querySelector('#tjover #gcw');e.value=t;e.dispatchEvent(new Event('input',{bubbles:true}))}",t)
            if first:fit(k+' write')
            tap('gcm');n=J("Object.values(__tj.FD.cs.sm).filter(Boolean).length")
            if r%3==1:ok('model answer ticks '+k,n>=2,(k,n))
            else:ok('no free ticks',n==0,(k,n,t))
            if first:fit(k+' marks')
            if r%3==1:g.wait_for_timeout(60);g.screenshot(path=f'/tmp/rv/s/{tag}_{k}2.png')
            tap('gct:0');b0=J("__tj.FD.b");tap('gcend');ok('paid and put away',J("!__tj.FD.cs")and J("__tj.FD.b")>b0)
    print(W,H,'cases',seen,'ALL PASS' if not bad and not er else 'PROBLEMS',bad,'errors',er[:3]);b.close()
