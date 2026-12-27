# Closes the app completely after EVERY tap of the tutorial, opens it again and carries on: python3 tools/job/test/resume.py W H [week]. week = there's also an older week saved, which must stay untouched.
import sys,json
from playwright.sync_api import sync_playwright
W,H=int(sys.argv[1]),int(sys.argv[2]);WK=len(sys.argv)>3;U='http://localhost:8811/index.html#today'
src=open('tools/job/test/away.py').read();exec(src[src.index('def tapall'):src.index('with sync')])
ST="()=>{const T=__tj.TJ,u=T.ui,k=u.talk;return JSON.stringify([u.scr,u.tut&&u.tut.i,u.pan||'',u.doc&&u.doc.id||'',k?k.id+':'+k.nd+':'+k.i+':'+(k.done?1:0):'',u.over||'',(u.ins||[]).length,Object.keys(T.s.ev),Object.keys(T.s.open)])}"
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':W,'height':H});g=c.new_page();er=[]
    def page():
        n=c.new_page();n.on('pageerror',lambda e:er.append(str(e)[:200]));n.goto(U);n.wait_for_timeout(350);n.click('.tgame:visible');n.click('.gmc[href=\"#job\"]');n.wait_for_timeout(300);return n
    g=page();wk=None
    if WK:
        g.evaluate("()=>{localStorage.setItem('tt_job_tut','1')}");g.click('[data-tj=newweek]');g.wait_for_timeout(200);g.click('[data-tj=daygo]');g.wait_for_timeout(300);g.close();g=page();g.evaluate("()=>{const s=JSON.parse(localStorage.getItem('tt_job'));s.t=400;localStorage.setItem('tt_job',JSON.stringify(s))}");wk=g.evaluate("localStorage.getItem('tt_job')");g.click('[data-tj=tutor]')
    else:g.click('[data-tj=newweek]')
    g.wait_for_timeout(300);bad=[];n=0;done=0;log=[]
    for i in range(120):
        d=tapall(g);g.wait_for_timeout(1700 if d=='lights' else 260);n+=1;log.append(d)
        if d=='daygo' or (WK and d=='tutnext' and g.locator('.tjti').count()) or (d and g.locator('.tjti').count()):done=1;break
        a=g.evaluate(ST);g.close();g=page();t=g.locator('[data-tj=tutres]')
        if not t.count() and not WK and g.locator('[data-tj=cont]').count():done=1;break
        if not t.count():bad.append(('no carry on',d,a));break
        if WK:
            first=g.locator('.tjtm .tjb').first.get_attribute('data-tj')
            if first!='tutres':bad.append(('not first',first))
        t.click();g.wait_for_timeout(420);z=g.evaluate(ST)
        q=lambda x:[str(v).rsplit(':',1)[0] if str(v).count(':')==3 else v for v in json.loads(x)]
        if q(a)!=q(z) and not('caps' in a):bad.append((d,a,z))
    print(W,H,'week' if WK else 'new','taps',n,'finished',done,'different after reopening',len(bad),bad[:3],'errors',er[:3]);print(' '.join(log))
    if done:print('tutorial save cleared',g.evaluate("localStorage.getItem('tt_job_tsave')")is None,'| older week untouched',(g.evaluate("localStorage.getItem('tt_job')")==wk) if WK else '-')
    g.close();b.close()
