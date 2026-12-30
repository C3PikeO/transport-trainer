# Everything else in Training: flashcards, key figures, mistakes, and every practical, exam, sheet and page of all four courses, there and back. gym.py W H tag
import sys
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];bad=[]
def ok(m,c,x=''):
    if not c and m not in bad:bad.append(m);print('FAIL',m,str(x)[:300])
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':W,'height':H},has_touch=True,is_mobile=W<800);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]));J=g.evaluate
    g.add_init_script("localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1')")
    g.goto('http://localhost:8811/index.html?nw#today');g.reload();g.wait_for_timeout(500);J("()=>{location.hash='job'}");g.wait_for_timeout(900)
    J("()=>{const F=__tj.FD;Object.assign(F,{nm:'Kestrel',opn:{all:1},qn:40,ng:40,stg:2,own:['03','09'],dr:['ron','shaz']});__tj.TJ.ui.over='';__tj.tjPaint()}")
    def tap(s,w=350):g.locator('#tjsch '+s).first.tap();g.wait_for_timeout(w)
    S=lambda k='v':J("k=>{const s=__tj.sch.S();return s?s[k]:null}",k)
    act=lambda a:J("a=>{const[x,...v]=a.split(':');__tj.fmClick(x,v.join(':'),document.body)}",a)
    act('sch');g.wait_for_timeout(300);ok('no mistakes yet, so nothing to tap',J("()=>document.querySelector('[data-tj=sfix]').disabled"))
    tot=0
    for co in('tm','neb','adr','dgsa'):
        tap(f'[data-tj="sc:{co}"]');ok('course opens '+co,S('c')==co and S()=='home');ok('has a next lesson '+co,g.locator('#tjsch .scln .tjb.pri').count()==1)
        # flashcards, one missed
        tap('[data-tj=scards]');ok('flashcards '+co,S()=='cards' and S('n')==10);seen=J("()=>__tj.sch.S().L.map(q=>q.t)");ok('cards from this course '+co,J("([c,t])=>t.every(k=>__tj.sch.CKEYS(c).includes(k))",[co,seen]))
        i=0
        while S()=='cards' and i<20:
            tap('.gyfc' if i%2 else '.tjb.pri',90);ok('turns over',S('f')==1);tap('[data-tj="srate:%d"]'%(0 if i==0 else 1),90);i+=1
        ok('a missed card came back',i==11 and S()=='done',i);ok('memory kept',J("()=>Object.keys(JSON.parse(localStorage.getItem('tt_fc'))).length")>=10);tap('[data-tj=shome]')
        # key figures, one wrong; then 8 mixed questions, two wrong; then the mistakes
        for a,n,wr in(('skf',10,1),('sround',8,2)):
            tap(f'[data-tj={a}]');ok(a+' '+co,S()=='quiz' and J("()=>__tj.sch.S().L.length")==n,J("()=>__tj.sch.S()&&__tj.sch.S().L.length"));ok('right course '+a+co,J("c=>__tj.sch.S().L.every(x=>__tj.sch.CKEYS(c).includes(x.q.t))",co))
            if a=='skf':tap('.lrnb');ok('quick lesson for a figure '+co,g.locator('#tjlrn .lrn').count()==1);g.locator('#tjlrn .tjb.pri').tap();g.wait_for_timeout(250)
            for i in range(n):tap('[data-tj="sans:%d"]'%(1 if i<wr else 0),430);tap('[data-tj=snext]',60)
            ok('ends '+a,S()=='done' and f'{n-wr} of {n}' in J("()=>document.querySelector('#tjsch').innerText"));tap('[data-tj=shome]')
        m=J("()=>+document.querySelector('[data-tj=sfix] em').textContent");ok('mistakes counted '+co,m==2,m);tap('[data-tj=sfix]');ok('fix round '+co,S()=='quiz' and J("()=>__tj.sch.S().L.length")==2)
        tap('[data-tj="sans:1"]',430);ok('a miss gets one more go',J("()=>__tj.sch.S().L.length")==3);tap('[data-tj=snext]',60);tap('[data-tj="sans:0"]',430);tap('[data-tj=snext]',60);tap('[data-tj="sans:0"]',430);tap('[data-tj=snext]',200);t=J("()=>document.querySelector('#tjsch').innerText");ok('says what happens next '+co,'comes back once more in 3 days' in t and 'comes back tomorrow' in t,t);tap('[data-tj=shome]')
        # every item in every list, there and back
        for l in('prac','exam','listen','ref'):
            tap(f'[data-tj="slist:{l}"]');N=g.locator('#tjsch .gylk button').count();ok('list '+l+co,N>0)
            for i in range(N):
                nm=g.locator('#tjsch .gylk button b').nth(i).inner_text();J("i=>document.querySelectorAll('#tjsch .gylk button')[i].click()",i);g.wait_for_timeout(170);tot+=1
                r=J("""()=>{const f=document.body.classList.contains('focus'),V=f?document.querySelector('#v-session'):[...document.querySelectorAll('main>section')].find(x=>!x.hidden),t=V?V.innerText:'',bk=document.querySelector('#glb button').getBoundingClientRect(),q=[...document.querySelectorAll('.appbar,.bottom,.desk-tabs')].some(x=>x.getClientRects().length),o=[];document.querySelectorAll('main *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&r.right>innerWidth+2&&!e.closest('svg,.hzw,[style*=overflow],.ldia,.scx')){let p=e.parentElement,c=0;while(p&&p.tagName!=='MAIN'){if(/auto|scroll|hidden|clip/.test(getComputedStyle(p).overflowX)){c=1;break}p=p.parentElement}if(!c)o.push(e.className||e.tagName)}});return{f,n:t.length,bad:/undefined|NaN|\\[object/.test(t),bk:bk.height,q,o:o.slice(0,3),h:location.hash,gl:document.documentElement.classList.contains('gypg'),tj:document.querySelector('#tj').hidden}}""")
                w=f'{co} {l} {nm}';ok('opens '+w,r['n']>60 and r['tj'],r);ok('words '+w,not r['bad']);ok('game colours '+w,r['gl'] and not r['q'],r);ok('fits '+w,not r['o'],r['o'])
                if r['f']:g.locator('#xq').tap();g.wait_for_timeout(260)
                else:ok('back button '+w,r['bk']>=44);g.locator('#glb button').tap();g.wait_for_timeout(260)
                ok('back to the list after '+w,J('location.hash')=='#job' and S()=='list' and S('l')==l and S('c')==co and not J("()=>document.documentElement.classList.contains('gypg')"),(J('location.hash'),S(),S('l')))
            tap('[data-tj=sback]');ok('list back to home',S()=='home' and S('c')==co)
        tap('[data-tj="slist:vids"]');n=g.locator('#tjsch .gylk button').count();ok('a video for every topic '+co,n==J("c=>__tj.sch.CKEYS(c).length",co),n);tap('.gylk button',700);ok('video plays',g.locator('#vid.gv').count()==1);g.keyboard.press('Escape');g.wait_for_timeout(300);ok('back to the videos',S()=='list');tap('[data-tj=sback]')
    # a practical is the fourth star
    tap('[data-tj="sc:adr"]');k=S and J("()=>__tj.sch.CKEYS('adr')[0]");act('sopen:'+k);g.wait_for_timeout(200);ok('four steps',g.locator('#tjsch .sclk button').count()==4);tap('[data-tj^=sprac]',500);pk=J("()=>location.hash.split('/')[2]")
    J("k=>{const s=__tj.know.st();s.pr=s.pr||{};s.pr[k]=90}",pk);g.reload();g.wait_for_timeout(700);ok('still in the game colours after a reload',J("()=>document.documentElement.classList.contains('gypg')"));J("k=>{const s=__tj.know.st();s.pr=s.pr||{};s.pr[k]=90}",pk);g.locator('#glb button').tap();g.wait_for_timeout(500);ok('practical done, a star and money',S()=='done' and S('nw')==1 and J("k=>__tj.sch.N(k)",k)==1,(S(),J("k=>__tj.sch.N(k)",k)));tap('.tjb.pri');ok('next step',S()=='read');J("()=>__tj.sch.set({v:'topic',k:__tj.sch.S().k})");tap('[data-tj^=sprac]',400)
    # a lesson link inside an exercise opens that topic in the game; the phone's own back button works too
    J("()=>{location.hash='lesson/adcard'}");g.wait_for_timeout(500);ok('lesson link',J('location.hash')=='#job' and S()=='topic' and S('k')=='adcard',(J('location.hash'),S(),S('k')))
    act('scards:adcard');ok('cards on one topic',J("()=>__tj.sch.S().L.every(q=>q.t==='adcard')"));act('sback')
    act('slist:ref');act('sli:0');g.wait_for_timeout(400);g.go_back();g.wait_for_timeout(600);ok('back swipe',J('location.hash')=='#job' and S()=='list',(J('location.hash'),S()))
    # out to the full app: normal colours, and it goes to the page he came from
    act('shome');tap('[data-tj=leave]',600);ok('full app in its own colours',J('location.hash')=='#today' and not J("()=>document.documentElement.classList.contains('gypg')"),J('location.hash'));J("()=>{location.hash='practise/calc'}");g.wait_for_timeout(300);ok('and stays that way',not J("()=>document.documentElement.classList.contains('gypg')") and J("()=>[...document.querySelectorAll('.bottom,.desk-tabs')].some(x=>x.getClientRects().length)"))
    J("()=>{location.hash='job'}");g.wait_for_timeout(700);g.locator('.ynav [data-tj=sch]').tap();g.wait_for_timeout(300);ok('remembers the course',S('c')=='adr')
    print(W,H,'pages opened',tot,'ALL PASS' if not bad and not er else 'PROBLEMS',len(bad),bad[:12],'errors',er[:4]);b.close()
