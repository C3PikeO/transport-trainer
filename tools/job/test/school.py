# Training inside the game: every card of every lesson fits and reads properly, then a whole topic is done by tapping (lesson, video, quiz), with every way in and out. school.py W H tag [shots]
import sys
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];pics=len(sys.argv)>4;bad=[]
def ok(m,c,x=''):
    if not c and m not in bad:bad.append(m);print('FAIL',m,str(x)[:300])
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':W,'height':H},has_touch=True,is_mobile=W<800);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]));J=g.evaluate
    g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1')")
    def load(h='#job'):g.goto('http://localhost:8811/index.html?nw'+h);g.reload();g.wait_for_timeout(900)
    def firm():J("()=>{const F=__tj.FD;Object.assign(F,{nm:'Kestrel',opn:{all:1},qn:40,ng:40,stg:2,own:['03','09'],dr:['ron','shaz']});__tj.TJ.ui.over='';__tj.tjPaint()}")
    def tap(s,w=450):g.locator('#tj '+s).first.tap();g.wait_for_timeout(w)
    def S(k='v'):return J("k=>{const s=__tj.sch.S();return s?s[k]:null}",k)
    def pic(n):
        if pics:g.wait_for_timeout(300);g.screenshot(path=f'/tmp/rv/s/{tag}_{n}.png')
    load();firm()
    r=J("""()=>{const X=__tj.sch,o=[];const e=document.createElement('style');e.textContent='#tjsch *{animation:none!important;transition:none!important}';document.head.append(e);const need={};let n=0;
     const look=(w)=>{const B=document.querySelector('#tjsch .tjsh2'),t=B.innerText;n++;if(/undefined|\\bnull\\b(?! and void)|\\*\\*|NaN/.test(t))o.push([w,'text',t.slice(0,80)]);B.querySelectorAll('*').forEach(e=>{const q=e.getBoundingClientRect();if(q.width&&(q.right>innerWidth+1||q.left<-1)&&!e.closest('.ldia,.tggl'))o.push([w,'wide',e.className||e.tagName]);if(e.matches('button,.sclg')&&e.scrollWidth>e.clientWidth+2)o.push([w,'cut',e.className])})};
     for(const k of X.CS.flatMap(c=>X.CKEYS(c[0]))){const C=X.cards(k),L=__tj.LES[k],words=C.map(c=>c.p?c.p.join(' '):'').join(' ');
      L.s.forEach(s=>s.p.forEach(p=>{if(!words.includes(p)&&!s.x)o.push([k,'left out',p.slice(0,60)])}));if(C.filter(c=>c.t==='q').length!==L.s.filter(s=>s.q).length+(L.job?1:0))o.push([k,'questions']);
      for(let i=0;i<C.length;i++)for(const a of C[i].t==='q'?[null,0,1]:[null]){X.set({v:'read',k,C,i,a:a===null?{}:{[i]:a},o:{}});look(k+i);if(C[i].t==='q'&&document.querySelectorAll('#tjsch .yan').length<3)o.push([k+i,'too few answers']);const nx=document.querySelector('#tjsch [data-tj=snext]').getBoundingClientRect();if(nx.bottom>innerHeight+1||nx.top<0)o.push([k+i,'Next off screen'])}
      X.set({v:'topic',k});look(k)}
     for(const [c] of X.CS){X.G(c).forEach((_,i)=>{X.set({v:'home',c,g:i+1});look('home '+c+(i+1))});for(const l in X.lists){X.set({v:'list',l,c});look(l+' '+c)}}X.set(null);e.remove();return{o:o.slice(0,12),n,bad:o.length}}""")
    ok('cards',r['bad']==0,r['o']);print('screens looked at',r['n'])
    # in from the menu, one topic from start to three stars
    tap('.ynav [data-tj=sch]');ok('training opens over the yard',S()=='home' and J('location.hash')=='#job');pic('home');tap('.scln .tjb.pri');ok('starts the lesson',S()=='read');k=S('k');n=J("()=>__tj.sch.S().C.length")
    first=J("()=>document.querySelector('#tjsch .sclb').innerText");tap('[data-tj=snext]');ok('next card',S('i')==1);tap('[data-tj=sprev]');ok('back a card',S('i')==0 and J("()=>document.querySelector('#tjsch .sclb').innerText")==first)
    miss=0
    for i in range(n):
        if g.locator('#tjsch [data-tj^=sans]').count():
            g.locator('#tj [data-tj=snext]').first.tap(force=True);g.wait_for_timeout(60);ok('must answer first',S('i')==i,(i,S('i')))
            tap('#tjsch [data-tj="sans:%d"]'%(1 if miss==0 else 0),120);miss+=1;ok('says why',g.locator('#tjsch .yres').count()==1);g.locator('#tj [data-tj=snext]').first.tap();g.wait_for_timeout(60);ok('a double tap does not skip the answer',S('i')==i);g.wait_for_timeout(1300 if miss==1 else 420);ok('waits for Next',S('i')==i)
        if i==5:# leave in the middle, close the app, and carry on from the same card
            tap('[data-tj=sback]');ok('back to the topic',S()=='topic');load();firm();tap('.ynav [data-tj=sch]');ok('offers to carry on','Carry on' in J("()=>document.querySelector('.scln').innerText"));tap('.scln .tjb.pri');ok('same card',S('i')==5,S('i'))
            if g.locator('#tjsch [data-tj^=sans]').count():tap('#tjsch [data-tj="sans:0"]')
        if i==n-1:m0=J('()=>__tj.FD.tot')
        tap('[data-tj=snext]',250)
    ok('lesson done',S()=='done',S());ok('lesson saved for the training',J("k=>!!__tj.know.st().learn[k].r",k));ok('paid',J('()=>__tj.FD.tot')-m0>=400,J('()=>__tj.FD.tot')-m0);ok('the miss goes to the refresher',J("k=>Object.keys(__tj.know.st().ms||{}).some(x=>x.startsWith('l:'+k+':'))",k));pic('done')
    ok('offers the video','Watch' in J("()=>document.querySelector('#tjsch .tjb.pri').innerText"));tap('#tjsch .tjb.pri',1500);ok('video plays',g.locator('#vid.gv').count()==1);pic('video');g.keyboard.press('Escape');g.wait_for_timeout(400);ok('Escape shuts only the video',S()=='topic' and not J("()=>!!document.querySelector('#vid')"),S())
    tap('[data-tj^=svid]',1200);J("()=>{const s=document.querySelectorAll('#vid .vseg button');s[s.length-1].click()}");g.wait_for_timeout(1500)
    g.wait_for_selector('#vid [data-vact=lesson]',state='attached',timeout=60000)
    for _ in range(80):
        if J("()=>{const e=document.querySelector('#vid [data-vact=lesson]'),s=e&&getComputedStyle(e.closest('.cue')||e);return !!e&&+s.opacity>.9}"):break
        g.wait_for_timeout(500)
    g.locator('#vid [data-vact=lesson]').tap();g.wait_for_timeout(700);ok('back from the video with a star',S()=='done' and J('location.hash')=='#job' and J("k=>__tj.sch.N(k)",k)==2,(S(),J('location.hash'),J("k=>__tj.sch.N(k)",k)))
    tap('#tjsch .tjb.pri');ok('quiz',S()=='quiz' and J("()=>__tj.sch.S().L.length")==8);q=J("()=>document.querySelector('#tjsch .sclq').innerText");tap('.sclb .lrnb');ok('quick lesson for this question',g.locator('#tjlrn .lrn').count()==1 and g.locator('#tjlrn .fmles').count()==0);tap('#tjlrn .tjb.pri');ok('same quiz question',J("()=>document.querySelector('#tjsch .sclq').innerText")==q);pic('quiz')
    def quiz(wrong):
        for i in range(8):tap('#tjsch [data-tj="sans:%d"]'%(1 if i<wrong else 0),440);tap('[data-tj=snext]',120)
        g.wait_for_timeout(300)
    quiz(2);ok('6 is not a pass',S()=='done' and not J("k=>!!__tj.know.st().learn[k].d",k) and '6 of 8' in J("()=>document.querySelector('#tjsch').innerText"));pic('fail')
    tap('#tjsch .tjb.pri');quiz(1);ok('7 is a pass, three stars',J("k=>!!__tj.know.st().learn[k].d&&__tj.sch.N(k)===3",k));ok('topic known by the firm',J("k=>__tj.know.fmGot(k)>0",k));pic('three')
    x=J("()=>document.querySelector('#tjsch .tjb.pri').innerText");ok('goes on to the next topic',x.startswith('Next:'),x);tap('#tjsch .tjb.pri');ok('another topic',S()=='topic' and S('k')!=k);tap('.lrnd summary',400);ok('key facts open',J("()=>document.querySelector('#tjsch details').open"));tap('[data-tj=sback]');ok('back to the list',S()=='home');tap('[data-tj="sg:4"]');ok('another stage',S('g')==4);tap('button[data-tj=sx]');ok('back in the yard',S() is None and g.locator('.ynav').count()==1)
    # done once, paid once
    m=J('()=>__tj.FD.tot');J("k=>{const X=__tj.sch,C=X.cards(k);X.set({v:'read',k,C,i:C.length-1,a:{},o:{}})}",k);tap('[data-tj=snext]');ok('no second pay for a lesson',J('()=>__tj.FD.tot')-m<200,J('()=>__tj.FD.tot')-m);J("()=>__tj.sch.set(null)")
    # from a question in the middle of a shift: the whole lesson, then the same question
    J("()=>__tj.fmClick('fround','',document.body)");g.wait_for_timeout(400);q=J("()=>document.querySelector('#tjpan').innerText");tap('.lrnb');tap('#tjlrn .fmles');ok('the whole lesson opens on the right page',S()=='read' and J('location.hash')=='#job' and J("()=>document.querySelector('#tjsch .sclb').innerText.length>40"));pic('mid');tap('[data-tj=snext]') if not g.locator('#tjsch [data-tj^=sans]').count() else None;tap('[data-tj=sback]');ok('back to the same question in the shift',S() is None and J("()=>document.querySelector('#tjpan').innerText")==q,S())
    n0=J("()=>__tj.qk.Q().i");g.keyboard.press('1');g.wait_for_timeout(200);ok('1 answers in a shift',J("()=>{const q=__tj.qk.Q();return __tj.qk.ok(q.L[q.i])!==null}"));g.wait_for_timeout(450);g.keyboard.press('Enter');g.wait_for_timeout(200);ok('Enter goes to the next question',J("()=>__tj.qk.Q().i")==n0+1)
    if W>=1000:
        J("()=>__tj.fmClick('sch','',document.body)");g.wait_for_timeout(400);ok('menu hidden behind an open sheet',J("()=>document.querySelector('#tj').classList.contains('dk')||+getComputedStyle(document.querySelector('.ydock')).opacity<.05"));J("()=>__tj.sch.set(null)");g.wait_for_timeout(400);ok('and back',J("()=>+getComputedStyle(document.querySelector('.ydock')).opacity>.95"))
    J("()=>__tj.fmClick('fkquit','',document.body)");g.wait_for_timeout(300)
    # from a topic in Grow
    J("()=>{__tj.TJ.ui.gt='tp';__tj.TJ.ui.over='fgrow';__tj.tjPaint()}");tap('#tjover .fmtp button');ok('a topic opens in the game',S()=='topic');tap('[data-tj=sback]');ok('back to Topics',S() is None and J("()=>__tj.TJ.ui.over")=='fgrow');J("()=>{__tj.TJ.ui.over='';__tj.tjPaint()}")
    # keyboard
    J("k=>{const X=__tj.sch,C=X.cards(k);X.set({v:'read',k,C,i:0,a:{},o:{}})}",k);g.keyboard.press('ArrowRight');ok('right arrow',S('i')==1);g.keyboard.press('ArrowLeft');ok('left arrow',S('i')==0)
    while not g.locator('#tjsch [data-tj^=sans]').count():g.keyboard.press('Enter');g.wait_for_timeout(40)
    i=S('i');g.keyboard.press('2');ok('number keys answer',J("()=>{const s=__tj.sch.S();return s.a[s.i]!=null}"));g.wait_for_timeout(450);g.keyboard.press('Enter');ok('Enter goes on',S('i')==i+1);g.keyboard.press('Escape');ok('Escape steps back',S()=='topic');g.keyboard.press('Escape');g.keyboard.press('Escape');ok('and out',S() is None and J('location.hash')=='#job')
    # questions from the training sheet, and the way out to the other courses
    tap('.ynav [data-tj=sch]');tap('[data-tj=sround]');ok('8 quick questions',S()=='quiz' and J("()=>__tj.sch.S().L.length")==8);tap('[data-tj=sback]');ok('back to the list again',S()=='home');tap('[data-tj=leave]',700);ok('the full training is still there',J('location.hash')!='#job' and J("()=>document.querySelector('#tj').hidden"));J("()=>{location.hash='job'}");g.wait_for_timeout(700);ok('and back to a clean yard',S() is None and g.locator('.ynav').count()==1)
    J("()=>__tj.fmClick('fmore','',document.body)");g.wait_for_timeout(300);ok('More has a way out',g.locator('#tjover [data-tj=leave]').count()==1)
    print(W,H,'ALL PASS' if not bad and not er else 'PROBLEMS',bad,'errors',er[:3]);b.close()
