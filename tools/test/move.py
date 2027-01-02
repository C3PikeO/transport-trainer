# moving progress between two devices: copy, paste, file, combine, replace, undo, bad codes, fit. move.py W H tag [shots]
import sys,json
from playwright.sync_api import sync_playwright
W,H,tag=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];pics=len(sys.argv)>4;bad=0;U='http://localhost:8811/index.html?nw'
def ok(m,c,x=''):
    global bad
    if not c:bad+=1;print('FAIL',m,str(x)[:400])
SEED="""s=>{const{today,TOPA,Q,FD}=__mv;const P=(k,v)=>localStorage.setItem(k,typeof v==='string'?v:JSON.stringify(v));localStorage.clear();
 const D=today(),now=Date.now(),L=TOPA,qs=k=>Q.filter(q=>q.t===k).map(q=>q.id),st0={v:2,q:{},hist:{},ex:[],cs:{},p2:{},p2d:{},learn:{},ut:{},set:{np:10,goal:50,su:s.su},pr:{},prh:{},nb:{},dgc:{},ms:{},tch:{},dgs:{},dgh:{},fp:null,fpu:0};
 s.topics.forEach((i,n)=>{const k=L[i];st0.learn[k]={r:1,b:s.b,d:1,rc:D-s.rc};st0.tch[k]=now-s.ago-n*1000;qs(k).slice(0,s.nq).forEach((id,j)=>st0.q[id]=[s.box,D+1,3,j%4===0?1:0,now-s.ago-j*1000,D-5])});
 s.half.forEach(i=>st0.learn[L[i]]={r:1});st0.lastK={k:L[s.topics[0]],at:now-s.ago};s.days.forEach(d=>st0.hist[D-d]=[s.nq,s.nq-2,60]);
 s.ex.forEach(e=>st0.ex.push({t:now-e*864e5,s:30+e,n:40,m:'Mock'}));st0.p2=s.p2;st0.p2d=s.p2d;st0.pr=s.pr;st0.prh=s.prh;st0.nb=s.nb;st0.dgc=s.dgc;st0.ut=s.ut;st0.dg={d:D,s0:s.topics.length*3+s.half.length-s.steps};st0.dgs[D]=s.steps;
 const all=Object.keys(st0.q);s.ms.forEach(([n,d,k])=>st0.ms[all[n]]={n:1,k,d:D-d,nx:D,f:''});
 P('trt2',st0);P('tt_vw',s.topics.map(i=>L[i]));P('tt_job_theme_x','1');P('tt_theme',s.th);P('tt_job_no3d','1');P('tt_job_snd','0');P('trt2d',s.dr);P('tt_fc',s.fc);P('tt_kfb',s.kf);P('tt_exd',s.exd);P('tt_diary',s.di);
 P('tt_job_firm',Object.assign({},FD,s.firm,{n:Object.assign({},FD.n,{sh:s.sh}),t:now}));if(s.story)Object.entries(s.story).forEach(([k,v])=>P(k,v));__mv.lock(1);location.reload()}"""
base=dict(b=85,rc=3,nq=5,box=2,ago=36e5,half=[],days=[0,1],ex=[],p2={},p2d={},pr={},prh={},nb={},dgc={},ut={},steps=2,ms=[],dr={},fc={},kf={},exd={},di=[],su=1000,th='light',firm={},sh=0,story=None)
A=dict(base,topics=[0,1,2,3,4],half=[7],days=[0,1,2,3],ex=[1,2],p2={'r10':12},p2d={'sch':{'b':80,'n':3,'h':[80]}},pr={'plan1':90},prh={'plan1':[70,90]},nb={'a0':10},ut={'1':80},ms=[[0,0,0],[1,4,0],[6,1,0]],dr={'x':'a longer answer than the other','y':'phone only'},fc={'q1':[1,20800]},kf={'1':9},exd={'adr':'2027-02-26'},di=[{'id':1,'d':20900,'t':'Phone task','k':'task'},{'id':3,'d':20901,'t':'Both','k':'task'}],su=5000,th='sepia',firm={'v':2,'stg':3,'tot':90000,'b':4321,'own':['03','09'],'nm':'Kestrel','ad':{'st':2,'on':1,'g':1,'n':{'sh':4},'s0':{},'kd':{},'gn':1,'ts':{},'ex':{},'pr':{}},'tp':{'hours':[4,4,1],'breaks':[1,0,0]}},sh=21,story={'tt_job_done1':'1','tt_job_best':'70','tt_job_diff':'n'})
B=dict(base,topics=[3,4,5,6],b=95,rc=9,nq=8,box=3,ago=72e5,half=[0,8],days=[0,5],ex=[1,6],p2={'r10':15,'r11':9},p2d={'sch':{'b':60,'n':1,'h':[60]},'cst':{'b':75,'n':1,'h':[75]}},pr={'plan1':60,'cost1':100},prh={'plan1':[60],'cost1':[100]},nb={'a0':8,'a1':20},dgc={'c10':30},ut={'1':90,'2':55},steps=1,dr={'x':'short','z':'mac only'},fc={'q1':[2,20810],'q2':[1,20805]},kf={'1':7,'2':12},exd={'tm':'2027-04-13'},di=[{'id':2,'d':20902,'t':'Mac task','k':'task'},{'id':3,'d':20901,'t':'Both','k':'task','done':1}],su=9000,th='dark',firm={'v':2,'stg':2,'tot':50000,'b':99999,'own':['03'],'nm':'Old','ad':{'st':4,'on':0,'g':0,'n':{'sh':12},'s0':{},'kd':{'gate':4},'gn':4,'ts':{},'ex':{},'pr':{},'kit':1},'tp':{'hours':[2,1,0],'weekly':[3,3,1]}},sh=8,story={'tt_job_best':'88'})
def rd(g):return g.evaluate("()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=localStorage[k]}return o}")
def fit(g,w):
    r=g.evaluate("()=>{const c=document.querySelector('.mvc'),r=c.getBoundingClientRect(),o=[];c.querySelectorAll('button,p,h2,h3,td,th,label').forEach(e=>{const b=e.getBoundingClientRect();if(!b.width)return;if(e.scrollWidth>e.clientWidth+1||b.right>r.right+1||b.left<r.left-1)o.push(e.textContent.slice(0,40))});c.querySelectorAll('button,label.mvl').forEach(e=>{if(e.getBoundingClientRect().height<43.5)o.push('small '+e.textContent)});return{o,top:r.top,bot:r.bottom,h:innerHeight,sw:document.documentElement.scrollWidth-innerWidth,sc:c.scrollHeight-c.clientHeight}}")
    ok('fits '+w,not r['o'] and r['top']>=0 and r['bot']<=r['h']+1 and r['sw']<=0,r)
    if pics:g.screenshot(path=f'/tmp/rv/s/{tag}_{w}.png')
with sync_playwright() as p:
    br=p.chromium.launch();er=[]
    def dev(seed,name):
        c=br.new_context(viewport={'width':W,'height':H},has_touch=True,is_mobile=W<800,accept_downloads=True,permissions=['clipboard-read','clipboard-write']);g=c.new_page();g.on('pageerror',lambda e:er.append(name+' '+str(e)[:300]))
        g.goto(U);g.wait_for_timeout(700);
        if seed:
            with g.expect_navigation():g.evaluate(SEED,seed)
            g.wait_for_timeout(900)
        return c,g
    def press(g,s):g.locator(s).first.tap();g.wait_for_timeout(350)
    ca,a=dev(A,'phone');cb,b=dev(B,'mac');a0,b0=rd(a),rd(b)
    # copy on the phone, from the game
    a.goto(U+'#job');a.wait_for_timeout(1200);a.evaluate("()=>{__tj.TJ.ui.over='';__tj.tjPaint();__tj.fmClick('sch','',document.body)}");a.wait_for_timeout(500);press(a,'#tjsch [data-mvopen]');a.wait_for_selector('.mvsh [data-mv=copy]:not([disabled])');fit(a,'home_game')
    press(a,'[data-mv=copy]');ok('says copied',a.inner_text('.mvm').startswith('Copied'),a.inner_text('.mvm'));code=a.evaluate("navigator.clipboard.readText()");ok('code',code.startswith('TMC1Z:') and code.endswith(':'),code[:30]);print('code length',len(code))
    with a.expect_download() as d:press(a,'[data-mv=file]')
    fp=f'/tmp/rv/{tag}_code.txt';d.value.save_as(fp);ok('file is the code',open(fp).read()==code);press(a,'[data-mv=x]');ok('closed, still in Training',a.evaluate("!document.querySelector('.mvsh')&&!!document.querySelector('#tjsch .tjsheet')"))
    a.evaluate("()=>{__tj.fmClick('sx','',document.body);__tj.TJ.ui.over='fmore';__tj.tjPaint()}");a.wait_for_timeout(400);press(a,'#tjover [data-mvopen]');ok('opens from More',a.evaluate("!!document.querySelector('.mvsh')"));a.keyboard.press('Escape');a.wait_for_timeout(200);ok('escape',a.evaluate("!document.querySelector('.mvsh')&&!!document.querySelector('#tjover .tjsheet')"))
    # paste on the Mac, from the full app
    b.goto(U+'#progress/data');b.wait_for_timeout(700);press(b,'[data-mvopen]');b.wait_for_selector('[data-mv=copy]:not([disabled])');fit(b,'home_app')
    b.evaluate("t=>navigator.clipboard.writeText(t)",'hello there');press(b,'[data-mv=paste]');ok('not a code',"isn't a progress code" in b.inner_text('.mvm'));b0b=rd(b)
    for cut in (code[:len(code)//2],code[:200]+code[260:],'TMC1Z:QUJD:'):
        b.evaluate("t=>navigator.clipboard.writeText(t)",cut);press(b,'[data-mv=paste]');b.wait_for_timeout(200);ok('broken code','missing' in b.inner_text('.mvm'),b.inner_text('.mvm'))
    fit(b,'bad');ok('nothing touched',rd(b)==b0b)
    b.evaluate("t=>navigator.clipboard.writeText(t)",' '+code[:500]+'\n'+code[500:]+' Sent from my iPhone');press(b,'[data-mv=paste]');b.wait_for_selector('[data-mv=mix]');fit(b,'look');print(b.inner_text('.mvt').replace('\t',' | '));ok('still nothing touched',{k:v for k,v in rd(b).items() if k in('tt_vw','tt_fc')}=={k:v for k,v in b0b.items() if k in('tt_vw','tt_fc')})
    ok('keyboard stays in the sheet',b.evaluate("document.querySelector('.mvsh').contains(document.activeElement)"))
    with b.expect_navigation():press(b,'[data-mv=mix]')
    b.wait_for_selector('.mvsh');b.wait_for_timeout(300);fit(b,'done');ok('says combined','combined' in b.inner_text('.mvh'));c1=rd(b)
    J=lambda o,k:json.loads(o[k]);S,SA,SB=J(c1,'trt2'),J(a0,'trt2'),J(b0,'trt2')
    ok('all questions',set(S['q'])==set(SA['q'])|set(SB['q']));ok('newest answer wins',all(S['q'][i][4]==max(x['q'][i][4] for x in(SA,SB) if i in x['q']) for i in S['q']))
    T=b.evaluate("()=>__mv.TOPA.slice(0,9)");ok('every topic, nothing downgraded',all(S['learn'][T[i]].get('d') for i in range(7)) and S['learn'][T[7]]['r'] and S['learn'][T[8]]['r'],S['learn']);ok('best mark',S['learn'][T[3]]['b']==95);ok('newest recap',S['learn'][T[3]]['rc']==SA['learn'][T[3]]['rc'])
    ok('exam history',len(S['ex'])==4 or len(S['ex'])==3,len(S['ex']));ok('papers',S['p2']=={'r10':15,'r11':9},S['p2']);ok('drills',S['p2d']['sch']['b']==80 and S['p2d']['cst']['b']==75,S['p2d']);ok('practicals',S['pr']=={'plan1':90,'cost1':100} and S['prh']['plan1']==[70,90] and S['nb']=={'a0':10,'a1':20} and S['dgc']=={'c10':30},S['pr']);ok('unit tests',S['ut']=={'1':90,'2':55},S['ut']);ok('settings from the later change',S['set']['su']==9000);ok('last topic',S['lastK']['k']==SA['lastK']['k'])
    ok('days',set(S['hist'])==set(SA['hist'])|set(SB['hist']));ok('to fix',set(S['ms'])<=set(SA['ms'])|set(SB['ms']) and len(S['ms'])>0,(S['ms'],SA['ms']))
    ok('videos',set(J(c1,'tt_vw'))==set(J(a0,'tt_vw'))|set(J(b0,'tt_vw')));ok('answers written',J(c1,'trt2d')=={'x':'a longer answer than the other','y':'phone only','z':'mac only'});ok('cards',J(c1,'tt_fc')=={'q1':[2,20810],'q2':[1,20805]});ok('key figures',J(c1,'tt_kfb')=={'1':9,'2':12});x=J(c1,'tt_exd');ok('exam dates',x['adr']=='2027-02-26' and x['tm']=='2027-04-13',x)
    di={x['id']:x for x in J(c1,'tt_diary')};ok('diary',set(di)=={1,2,3} and di[3].get('done'),di);F=J(c1,'tt_job_firm');ok('the further firm',F['stg']==3 and F['nm']=='Kestrel' and F['b']>=4321 and F['b']<99999 and F['n']['sh']==21,F.get('b'));ok('the further dangerous goods chapter',F['ad']['st']==4 and F['ad']['kit']==1,F['ad']);ok('what both learnt',F['tp']['hours'][0]==4 and F['tp']['weekly'][0]==3,F['tp']);ok('story',c1.get('tt_job_done1')=='1' and c1['tt_job_best']=='88')
    ok('this device keeps its own settings',c1['tt_theme']=='dark');D=b.evaluate("__mv.today()");ok('steps today carry over',S['dgs'][str(D)]>=2 and b.evaluate("__mv.dgSteps()")>=2,S['dgs'])
    # undo
    with b.expect_navigation():press(b,'[data-mv=undo]')
    b.wait_for_selector('.mvsh');b.wait_for_timeout(300);ok('says put back','back' in b.inner_text('.mvh').lower());u=rd(b);SU=J(u,'trt2')
    ok('undo is exact',SU['q']==SB['q'] and SU['learn']==SB['learn'] and SU['pr']==SB['pr'] and SU['ms']==J(b0b,'trt2')['ms'] and J(u,'tt_job_firm')['b']>=99999 and J(u,'tt_job_firm')['nm']=='Old' and set(J(u,'tt_vw'))==set(J(b0,'tt_vw')) and 'tt_job_done1' not in u and 'tt_undo' not in u);press(b,'[data-mv=x]')
    # by file, use only the code
    press(b,'[data-mvopen]');b.set_input_files('.mvf',fp);b.wait_for_selector('[data-mv=use]')
    with b.expect_navigation():press(b,'[data-mv=use]')
    b.wait_for_selector('.mvsh');b.wait_for_timeout(300);v=rd(b);SV=J(v,'trt2');ok('replace is exact',SV['q']==SA['q'] and SV['learn']==SA['learn'] and SV['hist']==SA['hist'] and SV['pr']==SA['pr'] and J(v,'tt_job_firm')['nm']=='Kestrel' and v['tt_theme']=='dark');press(b,'[data-mv=x]')
    # both ways: after combining twice, both are the same
    press(b,'[data-mvopen]');b.wait_for_selector('[data-mv=undo]');press(b,'[data-mv=undo]');b.wait_for_selector('.mvh');b.wait_for_timeout(900);press(b,'[data-mv=x]')
    def paste(g,t,k):
        g.evaluate("()=>__mv.mvStart()");g.wait_for_selector('[data-mv=copy]:not([disabled])')
        if not t:
            press(g,'[data-mv=copy]');r=g.evaluate("navigator.clipboard.readText()");press(g,'[data-mv=x]');return r
        g.evaluate("t=>navigator.clipboard.writeText(t)",t);press(g,'[data-mv=paste]');g.wait_for_selector('[data-mv='+k+']')
        with g.expect_navigation():press(g,'[data-mv='+k+']')
        g.wait_for_selector('.mvsh');g.wait_for_timeout(300);press(g,'[data-mv=x]')
    paste(b,code,'mix');paste(a,paste(b,None,0),'mix');ra,rb=J(rd(a),'trt2'),J(rd(b),'trt2')
    for k in ('q','learn','hist','pr','p2','nb','ms','ut','ex'):
        srt=lambda x:sorted(x,key=str) if isinstance(x,list) else x
        ok('both the same '+k,srt(ra.get(k))==srt(rb.get(k)),(ra.get(k),rb.get(k)))
    n0=len(ra['q']);paste(a,paste(a,None,0),'mix');ok('own code changes nothing',len(J(rd(a),'trt2')['q'])==n0)
    # brand new device; clipboard not allowed: type it in
    cn,n=dev(None,'new');n.add_init_script("Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true})");n.reload();n.wait_for_timeout(700)
    n.goto(U+'#progress/data');n.wait_for_timeout(400);press(n,'[data-mvopen]');n.wait_for_selector('[data-mv=copy]:not([disabled])');press(n,'[data-mv=copy]');ok('box with the code',n.input_value('.mvta').startswith('TMC1Z'));press(n,'[data-mv=x]')
    press(n,'[data-mvopen]');press(n,'[data-mv=paste]');fit(n,'box');n.fill('.mvta',code);n.wait_for_selector('[data-mv=use]');ok('an empty device: nothing to join',n.locator('[data-mv=mix]').count()==0)
    with n.expect_navigation():press(n,'[data-mv=use]')
    n.wait_for_selector('.mvsh');nn=J(rd(n),'trt2');ok('new device gets it all',nn['q']==SA['q'] and nn['learn']==SA['learn'] and J(rd(n),'tt_job_firm')['nm']=='Kestrel')
    n.wait_for_timeout(300);press(n,'[data-mv=x]');n.goto(U+'#job');n.wait_for_timeout(1000);ok('game opens on it',n.evaluate("__tj.FD.nm==='Kestrel'&&__tj.FD.stg===3"));n.goto(U+'#today');n.wait_for_timeout(500);ok('home opens',n.evaluate("document.querySelector('#v-today').innerText.length>200"))
    # no room: nothing may change
    cf,f=dev(B,'full');f0=rd(f);f.evaluate("()=>{const s=Storage.prototype.setItem;let n=0;Storage.prototype.setItem=function(k,v){if(k==='tt_vw'&&window.__full&&++n===1)throw new DOMException('full','QuotaExceededError');return s.call(this,k,v)}}")
    f.evaluate("()=>__mv.mvStart()");f.wait_for_selector('[data-mv=copy]:not([disabled])');f.evaluate("t=>navigator.clipboard.writeText(t)",code);press(f,'[data-mv=paste]');f.wait_for_selector('[data-mv=mix]');f.evaluate("()=>{window.__full=1;}");press(f,'[data-mv=mix]');f.wait_for_timeout(700);t=f.inner_text('.mvm');ok('says no room',"isn't enough room" in t or 'Nothing has changed' in t,t);f1=rd(f);ok('still what it was',json.loads(f1['trt2'])['q']==json.loads(f0['trt2'])['q'] and f1['tt_vw']==f0['tt_vw'] and json.loads(f1['tt_job_firm'])['nm']=='Old',len(json.loads(f1['trt2'])['q']))
    ok('no script errors',not er,er);br.close()
print('move',W,H,'problems',bad)
