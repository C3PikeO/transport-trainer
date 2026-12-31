# The nine papers in src/paper2c.js, worked out again without using any of their code. python3 tools/test/paper2c.py [PORT]
# 1) marks add up, 2) every schedule keeps the rules in this file, 3) every sum is redone from the figures printed on the page and must be found in the answers.
import re,sys,json
from playwright.sync_api import sync_playwright
PORT=sys.argv[1] if len(sys.argv)>1 else '8811'
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();g.goto(f'http://localhost:{PORT}/index.html?nw');g.wait_for_timeout(1500)
    D=g.evaluate("""()=>{const t=h=>{const d=document.createElement('div');d.innerHTML=h;return{text:d.innerText||d.textContent,rows:[...d.querySelectorAll('tr')].map(r=>[...r.children].map(c=>c.textContent))}};return{P:__p2.P2.filter(p=>/^(r([7-9]|1\\d)|[def])$/.test(p.id)).map(p=>({id:p.id,name:p.name,rh:p.rh,cs:p.cs,jo:p.jo,q:p.q.map(q=>({t:q.t,d:t(q.d()),p:q.p}))})),S:__p2.P2SCH}}""");b.close()
bad=[];n=0
def ok(c,*w):
    global n;n+=1
    if not c:bad.append(w);print('FAIL',*[str(x)[:260] for x in w])
P={x['id']:x for x in D['P']};ok(len(P)==9,'nine papers',list(P))
for i,x in P.items():
    ok(len(x['q'])==3,i,'3 questions')
    for qi,q in enumerate(x['q']):
        ok(sum(z['m'] for z in q['p'])==20,i,qi,'marks',sum(z['m'] for z in q['p']))
        for j,z in enumerate(q['p']):
            s=sum(y[1] for y in z['pts']);ok(z['m']<=s<=z['m']+2,i,qi,j,'points',s,z['m'])
            al=z['q']+z['a']+' '.join(y[0] for y in z['pts']);ok(not re.search(r'NaN|undefined|Infinity|—|\$\{|\[object',al),i,qi,j,'text');ok(len(z['a'])>60,i,qi,j,'short answer')
# ---- the rules, on their own
def rules(id,day,R,o):
    drv=cont=wk=since=brk=0;half=False;night=False;pv=None
    for a,e,w,m in R:
        ok(e>a,id,day,'row',w)
        if pv is not None:ok(a>=pv,id,day,'overlap',w);gap=a-pv
        else:gap=0
        pv=e;L=[]
        if gap>=1:L.append(('gap',gap))
        L.append((m,e-a))
        for m,l in L:
            if m in('break','gap'):
                if m=='break':brk+=l
                if l>=45 or (half and l>=30):cont=0;half=False
                elif l>=15:half=True
                if l>=15:since=0
            else:
                wk+=l;since+=l
                if m=='driving':drv+=l;cont+=l
                elif m.startswith('driving, and'):cont+=0
                if not o.get('gb'):ok(cont<=270,id,day,'4h30',w,cont);ok(since<=360,id,day,'6h',w,since)
        for t in range(a,e,5):
            if t%1440<240 and m!='break':night=True
    if not o.get('gb'):
        ok(drv<=540,id,day,'9h',drv);ok(brk>=(45 if wk>540 else 30 if wk>360 else 0),id,day,'breaks',brk,wk)
        if night:ok(wk<=600,id,day,'night 10h',wk)
        if not o.get('ferry') and not o.get('split'):ok(R[-1][1]-R[0][0]<=13*60,id,day,'13h day',R[-1][1]-R[0][0])
    else:ok(wk<=660,id,day,'GB duty',wk)
    return drv,wk,brk,R[0][0],R[-1][1]
SC={}
for x in D['S']:
    if len(x)>2:SC.setdefault(x[2],[]).append((x[0],rules(x[2],x[0],x[1],x[3] or {}),x[1]))
hm=lambda m:f"{m//60}:{m%60:02d}"
for i,L in SC.items():
    for d,r,_ in L:print(i,d,'drive',hm(r[0]),'work',hm(r[1]),'break',r[2],hm(r[3]%1440),hm(r[4]%1440))
# ---- the times in the tables turn up in the schedules: every job's length is in the rows, the right number of times
def mins(s):
    m=re.match(r'(?:(\d+) h)?\s*(?:(\d+) min)?',s.strip());return (int(m[1] or 0)*60+int(m[2] or 0)) if m and (m[1] or m[2]) else None
def tab(i,q,k):
    for r in P[i]['q'][q]['d']['rows']:
        if r and r[0].startswith(k):return r[1:]
    raise KeyError((i,q,k))
def sch(i,day,exp,name=''):
    R=[x for d,r,x in SC[i] if d.startswith(day)][0];got=[(a[1]-a[0],a[3].split(',')[0]) for a in R if a[3]!='break'];ok(got==exp,i,day,'rows',got,exp)
M=lambda i,k,q=0:mins(tab(i,q,k)[0]);D_,O='driving','other work'
a=M('r7','Load');dr=M('r7','Drive to');un=M('r7','Unload');bk=M('r7','Drive back');ck=M('r7','Walk');pp=M('r7','Paper')
one=[(a,O),(dr,D_),(un,O),(bk,D_)]
for s in('Shift 1','Shift 2'):sch('r7',s,[(ck,O)]+one*3+[(pp,O)])
v=lambda k:M('r8',k);sch('r8','The day',[(v('Walk'),O),(v('Yard to site A'),D_),(v('Unload'),O),(v('Site A to'),D_),(v('Unload'),O),(v('Site B to'),D_),(v('Load'),O),(v('Yard to site C'),D_),(v('Unload'),O),(v('Site C to'),D_),(v('Unload'),O),(v('Site D to'),D_),(v('Paper'),O)])
R8=[x for d,r,x in SC['r8']][0];ok(R8[0][0]>=420 and R8[1][0]>=420 and R8[-2][1]<=1080,'r8 yard hours');ok(R8[2][0]>=480,'r8 A');ok(R8[11][1]<=945 or [r for r in R8 if r[2]=='Unload'][3][1]<=945,'r8 D')
v=lambda k:M('r9',k);sch('r9','Friday',[(v('Walk'),O),(v('Yard'),D_),(v('Load'),O),(v('Cheltenham'),D_),(v('Unload'),O),(v('Exeter'),D_)])
R9=[x for d,r,x in SC['r9']][0];w=[r for r in R9 if 'first part' in r[2]][0];ok(w[1]-w[0]>=180 and w[1]==17*60+30,'r9 wait',w);ok(R9[-1][1]+540<=420+1440,'r9 night 9 h');ok(R9[-1][1]-R9[0][0]==14*60+45,'r9 14h45')
v=lambda k:M('r10',k)
for w,s in(('Warrington','Warrington to'),('Aberdeen','Aberdeen to')):sch('r10',w,[(v('Walk'),O),(v('Couple'),O),(v(s),D_),(v('Swap'),O),(v(s),D_),(v('Drop'),O)])
A,B=[x for d,r,x in SC['r10']];ok(A[2][1]==B[2][1],'r10 meet');ok(A[1][0]>=1230 and B[1][0]>=1230,'r10 ready 20:30');ok(B[5][1]<=1440+300 and A[5][1]<=1440+330,'r10 in on time',hm(A[5][1]-1440),hm(B[5][1]-1440))
rw=P['r11']['q'][0]['d']['rows'];d1=rw[1:10];d2=rw[11:22];g1=[mins(r[1]) for r in d1[:9]]
print(d1,d2)
sch('r11','Day 1',list(zip([15,45,75,40,65,40,70,15,10],[O,O,D_,O,D_,O,D_,O,D_])));sch('r11','Day 2',list(zip([10,15,35,60,50,60,25,60,40,15,10],[D_,O,D_,O,D_,O,D_,O,D_,O,D_])))
for d,r,x in SC['r11']:
    rs=[z for z in x if 'Daily rest' in z[2]];ok(sum(z[1]-z[0] for z in rs)>=660 and len(rs)==2 and rs[1][0]-rs[0][1]<=60,'r11 rest',d);ok(rs[0][0]<=17*60,'r11 checked in');ok(x[0][0]+1440>=rs[0][0]+660,'r11 24h')
v=lambda k:M('r12',k);f=v('9 farms');bt=v('Driving between');R=[x for d,r,x in SC['r12']][0];ok([r[1]-r[0] for r in R]==[v('Walk'),v('Dairy'),5*f+4*bt,45,4*f+4*bt,v('Last'),v('Weigh'),v('Wash')],'r12 rows');ok(v('Dairy')+8*bt+v('Last')==210,'r12 drive');ok(9*f==225 and v('Walk')+9*f+v('Weigh')+v('Wash')+210==525,'r12 duty')
v=lambda k:M('d',k);sch('d','Thursday',[(30,O),(v('Empty to Tees'),D_),(v('Load'),O),(v('Final'),O),(v('Teesport'),D_),(v('Lay-by'),D_),(v('Unload'),O),(v('Empty to a'),D_)]);R=[x for d,r,x in SC['d']][0];ok(R[4][0]==570 and R[6][1]<=930,'d window')
sch('e','The day',[(15,O),(280,D_),(210,D_),(15,O)]);ok(sum(mins(r[1]) for r in P['e']['q'][0]['d']['rows'][1:5])==70,'e job')
for k in(7,8):print('e',k,hm(390+k*70+30+45),hm(k*70+30),hm(5*(k*70+30)),'drive',hm(k*40))
v=lambda k:M('f',k);sch('f','The day',[(v('Walk'),O),(v('Load in L'),O),(v('Leicester to'),D_),(v('Load in D'),O),(v('Derby to B'),D_),(v('Unload in B'),O),(v('Bristol to'),D_),(v('Load at'),O),(v('Avonmouth to'),D_),(v('Unload in D'),O),(v('Derby to L'),D_),(v('Paper'),O)])
R=[x for d,r,x in SC['f']][0];ok(R[5][1]<=630,'f 10:30');ok(270+1440-R[-1][1]==11*60+35,'f rest')
# ---- the sums, typed in again by hand from the questions (not read from the code)
G=4.546
def has(i,qi,j,*xs):
    z=P[i]['q'][qi]['p'][j];t=(z['a']+' | '+' | '.join(y[0] for y in z['pts'])).replace(',','')
    for x in xs:
        y=str(x).replace(',','');near=[y]+([f'£{float(y[1:])+d:.2f}' for d in(.01,-.01)] if re.fullmatch(r'£\d+\.\d\d',y) else [])
        ok(any(k in t for k in near),i,f'Q{qi+1}{chr(97+j)}','expected',x,'in',t[:400])
m=lambda x:f'£{x:.2f}'
w0=lambda x:f'£{round(x)}'
insp=lambda *L:sum(c*24//wks for c,wks in L)
has('r7',1,0,insp((4,4),(5,6),(5,8)));has('r8',1,0,insp((6,6),(3,12)));has('r9',1,0,insp((2,8),(2,6),(2,12),(2,12)));has('r10',1,0,insp((26,6),(35,8),(10,6)),f"{insp((26,6),(35,8),(10,6))/24:.1f}");has('r11',1,0,insp((8,6),(6,8),(14,8),(4,6)),'4.5');has('r12',1,0,insp((10,6),(6,6),(11,8),(3,6)));has('d',1,0,insp((3,6),(4,6),(5,8),(2,6)));has('e',1,0,insp((6,6),(3,6),(2,12)));has('f',1,1,insp((20,6),(9,8),(24,8),(6,6)),'Between 8 and 9')
# r7
r=G/7.9*1.24+.18;s1=90000/6+8000+11500+46000+12000;s2=100000/4+8000+13000+96000+15000;L1=s1/250/3+60*r;L2=s2/250/6+60*r
has('r7',2,0,'£15000','£25000','£8000',w0(s1),m(s1/250),w0(s2),m(s2/250));has('r7',2,1,f'{G/7.9*124:.1f}p',f'{r*100:.1f}p',m(60*r),m(L1),m(L2));has('r7',2,2,w0((L1-L2)*1500),m(L2/.9),m(L2/.9/36));has('r7',0,0,'5 h','4 h 15','9 h 15');has('r7',0,2,'46 h 15','14 h')
# r8
s=120000/8+1000+6000+41000+9000+5000;r=G/8*1.25+.19;dy=s/250+120*r;av=(s-9000)/250+120*r
has('r8',2,0,w0(s),m(s/250));has('r8',2,1,f'{G/8*125:.1f}p',f'{r*100:.1f}p',m(120*r),m(dy),m(dy/4));has('r8',2,2,m(dy/4-96),w0(s-9000),m((s-9000)/250),m(av),m(av/4),m(96-av/4));ok(96>av/4,'r8 conclusion');has('r8',1,2,'13600','27900','1900','7.3%','11700','8.6','25180');ok(14300+13600==27900 and round(1900/26000*100,1)==7.3 and round(11700/1360,1)==8.6 and 14300+8*1360==25180,'r8 weights')
# r9
s=72000/9+900+4600+36000+10500+2000;r=G/10.5*1.26+.12;j=s/200+225*r+300+85
has('r9',2,0,w0(s),m(s/200));has('r9',2,1,f'{G/10.5*126:.1f}p',f'{r*100:.1f}p',m(225*r),m(j));has('r9',2,2,m(j/.8),m(j/.8*1.2),m(j*1.2));has('r9',2,3,m(s/240),m(s/200-s/240));ok(s/200>s/240,'r9')
# r10
b0=84000/4+1400+7600+52000+10000+6000;sd=b0+54000/9;ss=b0+27000/9;rd=G/7.6*1.23+.14;rs=G/8.6*1.23+.14;nd=sd/260+400*rd;ns=ss/260+400*rs
import math
has('r10',2,0,'£21000','£6000','£3000',w0(sd),m(sd/260),w0(ss),m(ss/260));has('r10',2,1,f'{rd*100:.1f}p',m(400*rd),f'{rs*100:.1f}p',m(400*rs));has('r10',2,2,m(nd),m(nd/144),m(ns),m(ns/90));be=nd/(ns/90);has('r10',2,3,math.ceil(be),f'{round(math.ceil(be)/144*100)}%');print('r10 break-even',be);ok(4.88*3.28084>=16 and 4.88*3.28084<16.1,'16 ft')
# r11
s=15000+5000+1300+7700+44000+10000+5000;dy=s/240;td=5000/240;r=G/8*1.27+.16;A=2.5*dy+280*r+1310;B=dy+1.5*td+420*r+1350
has('r11',2,0,w0(s),m(dy));has('r11',2,1,f'{G/8*127:.1f}p',f'{r*100:.1f}p',m(2.5*dy),m(280*r),m(A));has('r11',2,2,m(dy),m(1.5*td),m(420*r),m(B),m(A-B));ok(A>B,'r11')
# r12
s=16000+1000+6500+69000+9500+6000;dy=s/360;r=G/8.4*1.23+.19;T=dy+78*r
has('r12',2,0,w0(s),m(dy),m(s/250));has('r12',2,1,f'{G/8.4*123:.1f}p',f'{r*100:.1f}p',m(78*r),m(T),f'{T/150:.2f}p');has('r12',2,2,f'{T/150/.9:.2f}p',m(T/.9));inc=11000*T/15000/.9;has('r12',2,3,f'£{inc:.0f}',f'£{T-inc:.0f}',f'{T/110:.2f}p');has('r12',0,2,'13 h 15');ok(525+15+105+45+105==13*60+15,'r12 duty sum')
# d
s=15000+10000+2600+14400+48000+15000+10000;dy=s/200;r=G/5.2*1.24+.36;T=2*dy+190*r+755
has('d',2,0,w0(s),m(dy));has('d',2,1,f'{G/5.2*124:.1f}p',f'£{r:.3f}');has('d',2,2,m(2*dy),m(190*r),'£755',m(T),m(T/.82));has('d',2,3,m(dy+710));has('d',2,4,m(s/160),m(s/160-dy));ok(sum([7100,8400,12900,11200,11300,11500,11600])==74000,'d axles')
import datetime
ok(datetime.date(2027,1,14).strftime('%A')=='Thursday' and datetime.date(2027,1,11).strftime('%A')=='Monday','d dates')
# e
s=10000+900+6100+37500+12000+3500;r=G/9*1.25+.18;dy=s/250;j=(dy+126*r)/7;T=j+192
has('e',2,0,w0(s),m(dy),f'{r*100:.1f}p',m(126*r),m(dy+126*r));has('e',2,1,m(j),m(T));has('e',2,2,m(T/.85),m(T/.85*1.2));has('e',2,3,'£86.80',m(T/.85-T),m(86.8-(T/.85-T)));print('waste share',186/T);has('e',0,3,'49 h 10','43 h 20','9 h 50','5 h 20');has('e',1,3,'900 kg','5%')
# f
fk=70000/7.3*G*1.24;fr=70000/8.5*G*1.24;K=4000+11500+7000+round(fk);N=11000+5500+3000+round(fr)
has('f',2,0,'9589','8235',round(70000/7.3*G),round(70000/8.5*G),w0(fk),w0(fr));has('f',2,1,f'£{K}',f'£{N}');has('f',2,2,f'£{K-N}',f'£{5*(K-N)}',f'£{K-N-7000}');has('f',1,2,'£134000','£93500');ok(8000+28*4500==134000 and 8000+19*4500==93500,'fs');has('f',0,1,'39 h 10','58 h 20','46 h 40')
print(n,'checks',len(bad),'bad')
