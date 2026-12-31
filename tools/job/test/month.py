# One new rare lorry a month: python3 tools/job/test/month.py W H tag [shots]. Needs a server on 8811.
import sys
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];pics=len(sys.argv)>4;bad=[]
def no(c,m):
    if not c:bad.append(m);print('FAIL',m)
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_context(viewport={'width':W,'height':H},is_mobile=W<900,has_touch=True,device_scale_factor=2 if pics else 1).new_page();J=g.evaluate
    er=[];g.on('pageerror',lambda e:er.append(str(e)))
    g.add_init_script("localStorage.setItem('tt_job_no3d','1')");g.goto('http://localhost:8811/index.html?nw#job');g.wait_for_timeout(1500)
    J("()=>{const F=__tj.FD;Object.assign(F,{nm:'Kestrel',opn:{all:1},qn:9,b:5e5,own:['03','09'],dr:['ron','shaz']});F.n.up=1;F.n.sh=9;F.g=9;__tj.TJ.ui.over='';__tj.tjPaint()}")
    set_=lambda ml,rr,rq='':J("([ml,rr,rq])=>{const F=__tj.FD;F.ml=ml;F.rr=rr;F.rq=rq;F.rs=rr[0]||''}",[ml,rr,rq])
    at=lambda m:J("m=>{__tj.FX.mlt=m;return[__tj.ml.sync().a.slice(),__tj.ml.wait(),__tj.ml.come()]}",m)
    # start in any month: one lorry at once, then exactly one a month, all 12 in 12 months, gold last, and the dates shown beforehand come true
    for st in range(12):
        Y=2027*12+st;set_(None,[]);a,w,c=at(Y);no(len(a)==1 and w==a and len(c)==11,f'start {st} {a}');plan=[a[0]]+[k for k,_ in c];no([m for _,m in c]==list(range(Y+1,Y+12)),f'months {st}');no(plan[-1]=='gold' and len(set(plan))==12,f'plan {st} {plan}')
        for i in range(1,14):
            J("()=>{const F=__tj.FD;F.rr=[...new Set([...F.rr,...__tj.ml.wait()])]}");a,w,c=at(Y+i);no(a==plan[:i+1],f'month {st}+{i} {a}');no(w==([plan[i]] if i<12 else []),f'waits {st}+{i} {w}')
        if st==0:print('from January:',plan)
        if st==11:print('from December:',plan)
    # away for 4 months: nothing lost. The clock going back changes nothing
    Y=2027*12;set_(None,[]);at(Y);a,w,c=at(Y+4);no(len(a)==5 and len(w)==5,'missed months wait');a2,_,_=at(Y+1);no(a2==a,'clock back')
    # gold can't be won before the other 11
    set_({'a':['grit','fire','timber','churn','steam','show','long','heavy','mixer','wreck','volt'],'m':Y+10},['grit','fire']);a,w,c=at(Y+11);no('gold' in a and 'gold' not in w and len(w)==9 and not c,'gold waits for the rest')
    J("()=>{__tj.fmClick('fhands','r')}");g.wait_for_timeout(300);no('Win the other 11' in g.locator('.rrg').inner_text(),'gold tile')
    # his save: some won before this. They stay, nothing new until the 1st, then one
    D=2026*12+11;set_(None,['heavy','grit','show']);a,w,c=at(D);no(a==['heavy','grit','show'] and not w and c[0]==['fire',D+1],f'old save {a} {w} {c[:1]}')
    J("()=>{for(let i=0;i<8;i++){__tj.pk.spawn();if(__tj.pk.cur().k==='rare')throw Error('rare');__tj.pk.gone()}}")
    J("()=>{__tj.fmClick('over');__tj.fmClick('fhands','r')}");g.wait_for_timeout(400)
    if pics:g.screenshot(path=f'/tmp/rv/w/mo_{tag}_1.png')
    set_(None,['heavy'],'wreck');a,w,c=at(D);no(w==['wreck'],'the one he was trying for stays');set_(None,['heavy','grit','show']);at(D)
    a,w,c=at(D+1);no(w==['fire'],'1 January')
    J("()=>{__tj.fmClick('over');__tj.FX.mls=0;__tj.pk.spawn()}");no(J("()=>__tj.pk.cur().r")=='fire','the new one is the first surprise');J("()=>{__tj.pk.gone();__tj.fmClick('fhands','r')}");g.wait_for_timeout(400)
    if pics:g.screenshot(path=f'/tmp/rv/w/mo_{tag}_2.png')
    no(J("()=>[...document.querySelectorAll('.rrt')].every(e=>e.scrollWidth<=e.clientWidth+1&&[...e.querySelectorAll('b,em')].every(x=>x.scrollWidth<=x.clientWidth+1))"),'text fits');no(g.locator('.rrt').count()==12,'12 tiles')
    g.locator('.rrt.wt').first.click();g.wait_for_timeout(400);no("January's rare lorry" in g.locator('#tjover').inner_text(),'month on the sheet')
    if pics:g.screenshot(path=f'/tmp/rv/w/mo_{tag}_3.png')
    g.locator('[data-tj=fpkgo]').click();g.wait_for_timeout(300);no(J("()=>__tj.hg.cur().rare")=='fire','opens the job')
    J("()=>__tj.hg.end([['a',0],['b',0],['c',0]])");no(at(D+1)[1]==['fire'],'a poor go: it waits');J("()=>__tj.hg.shut()");J("()=>{__tj.fmClick('frm','fire');__tj.fmClick('fpkgo')}");J("()=>__tj.hg.end([['a',1],['b',1],['c',0,'x']])")
    no('fire' in J("()=>__tj.FD.rr") and at(D+1)[1]==[],'won');J("()=>{__tj.hg.shut();__tj.fm.fmSave()}");g.reload();g.wait_for_timeout(1200);no(J("()=>__tj.FD.ml.a.length")==4,'saved')
    no(not er,'errors '+str(er[:3]));b.close();print('month',W,H,'FAILED %d'%len(bad) if bad else 'all fine')
