from lib import *
import lib
# lorries, front faces -Y. units = metres
def wheel(x,y,r=.5,wd=.30,out=1,bad=False):
    t=mat('tyre','#17181a',.85,bump=('noise',30,.2));h=mat('hub','#c9ccd0',.35,metal=.8);dk=mat('hubd','#4a4d52',.6,metal=.5)
    rot=(0,math.pi/2,0);cyl((x,y,r),r,wd,t,rot,v=64,bev=.05);cyl((x+out*wd*.42,y,r),r*.60,.06,dk,rot,bev=.01);cyl((x+out*wd*.46,y,r),r*.52,.05,h,rot,bev=.012);cyl((x+out*wd*.60,y,r),r*.20,.10,h,rot,bev=.02)
    for i in range(10):
        a=i*math.pi/5;cyl((x+out*wd*.56,y+r*.38*math.cos(a),r+r*.38*math.sin(a)),.022,.05,h,rot,v=6)
def cab(col,dark,name='MARLPIT',plate='MH 07',num='07',lights=1,high=1):
    p=mat('cab_'+col,col,.28,coat=.8);bk=mat('blk','#16181c',.45);gl=mat('glass','#0d141d',.06,spec=.9,coat=1);ch=mat('chr','#cfd4da',.2,metal=1);w=2.48
    H=3.05 if high else 2.55
    box((0,-1.05,.55+H/2+.25),(w,2.1,H-.35),p,.14,seg=6);box((0,-1.02,.62),(1.62,2.0,.6),bk,.06);[box((s*1.12,-1.25,1.04),(.26,1.24,.10),bk,.05) for s in(-1,1)]
    # windscreen, side windows, visor
    box((0,-2.095,2.42),(2.16,.06,1.05),gl,.12,(.035,0,0),6)
    for s in(-1,1):box((s*1.236,-1.30,2.38),(.04,1.02,.86),gl,.10,seg=5);box((s*1.245,-1.30,1.40),(.02,1.10,.012),bk,0);box((s*1.247,-.83,1.72),(.03,.17,.05),bk,.01)
    box((0,-2.20,3.03),(2.2,.24,.07),bk,.03,(.35,0,0))
    # grille and bumper
    box((0,-2.115,1.50),(1.72,.07,.62),bk,.05);[box((0,-2.155,1.28+i*.105),(1.60,.03,.035),ch if i==4 else mat('gr','#33373d',.4,metal=.5),.008) for i in range(5)]
    box((0,-2.12,.78),(w,.22,.52),p,.07,seg=5);box((0,-2.235,.70),(1.2,.03,.18),bk,.03)
    text(name,(0,-1.925,3.60) if high else (0,-2.135,2.985),.26 if high else .15,mat('sig','#f6f7f9',.4),(math.pi/2-(.10 if high else 0),0,0),ext=.004)
    box((0,-2.245,.90),(.62,.015,.13),mat('plate','#f7f6ee',.5),.01);text(plate,(0,-2.256,.90),.10,mat('ink','#111111',.6),ext=.001)
    hl=mat('head','#ffffff',.1,emit=9 if lights else .25,ecol='#fff3d6')
    for s in(-1,1):box((s*.98,-2.225,.84),(.36,.05,.17),bk,.04);box((s*.99,-2.248,.845),(.26,.03,.11),hl,.03);box((s*1.17,-2.20,.98),(.10,.05,.06),mat('ind','#ff9a1f',.3,emit=.6),.02)
    for s in(-1,1): # mirrors, steps
        tube((s*1.22,-1.95,2.78),(s*1.44,-2.06,2.80),.022,bk);box((s*1.47,-2.08,2.52),(.10,.13,.50),bk,.04);box((s*1.12,-1.98,.62),(.24,.22,.05),ch,.01);box((s*1.12,-1.98,.36),(.24,.22,.05),ch,.01)
    if high:
        box((0,-1.40,3.52),(2.2,1.0,.52),p,.18,(.10,0,0),6)
        for i in(-.8,-.4,0,.4,.8):box((i,-1.90,3.36),(.12,.05,.045),mat('mk','#ffb347',.3,emit=2.2 if lights else .3),.015)
    text(num,(.0,-2.128,2.99-.20),.0001,bk)
    for s in(-1,1):text(num,(s*1.262,-.42,1.95),.34,mat('sig','#f6f7f9'),(math.pi/2,0,s*math.pi/2),.003)
def curtain(y0,y1,z0,z1,col,txt=None,sub='HAULAGE'):
    c=mat('cur_'+col,col,.55,bump=('wave',3.2,.12));fr=mat('frame','#d9dde2',.4,metal=.4);w=2.52;L=y1-y0;H=z1-z0
    box((0,(y0+y1)/2,(z0+z1)/2),(w,L,H),c,.03);box((0,(y0+y1)/2,z1),(w+.03,L+.03,.09),fr,.02);box((0,(y0+y1)/2,z0),(w+.03,L+.03,.14),fr,.02)
    box((0,y0-.01,(z0+z1)/2),(w+.01,.06,H),fr,.02)
    for s in(-1,1):
        n=int(L/.62)
        for i in range(n+1):box((s*1.272,y0+.12+i*(L-.24)/n,z0+.17),(.012,.045,.34),mat('strap','#23272e',.7),.004)
        if txt:text(txt,(s*1.275,(y0+y1)/2,z0+H*.62),min(1.05,L*.125),mat('sig','#f6f7f9'),(math.pi/2,0,s*math.pi/2),.002);text(sub,(s*1.275,(y0+y1)/2,z0+H*.33),min(.36,L*.045),mat('sig2','#ffd400',.5),(math.pi/2,0,s*math.pi/2),.002)
    # rear
    box((0,y1+.02,(z0+z1)/2),(w,.05,H-.05),mat('rdoor','#eceff2',.45),.02);box((0,y1+.05,(z0+z1)/2),(.02,.02,H-.1),mat('blk','#16181c'),0)
    for x in(-.75,-.35,.35,.75):tube((x,y1+.07,z0+.1),(x,y1+.07,z1-.1),.018,fr)
    rl=mat('rear','#d11a1a',.25,emit=1.6)
    for s in(-1,1):box((s*.95,y1+.03,z0-.22),(.46,.08,.16),mat('blk'),.02);box((s*1.05,y1+.075,z0-.22),(.18,.03,.11),rl,.02);box((s*.86,y1+.075,z0-.22),(.13,.03,.11),mat('ind'),.02)
    for i in range(6):box((-.95+i*.38,y1+.055,z0+.06),(.19,.012,.10),mat('chev1','#d11a1a',.4,emit=.3),0);box((-.76+i*.38,y1+.055,z0+.06),(.19,.012,.10),mat('chev2','#ffd400',.4,emit=.3),0)
def artic(col='#17418f',num='07',lights=1,trailer=True,plate='MH 07',cur=None):
    bk=mat('blk','#16181c',.45);cab(col,0,num=num,plate=plate,lights=lights);box((0,1.35,.82),(.9,3.3,.26),bk,.04)
    for s in(-1,1):wheel(s*1.05,-1.25,out=s);wheel(s*.98,1.75,wd=.56,out=s);wheel(s*1.05,.62,r=.46,out=s);cyl((s*.95,-.02+.35,.80),.30,.7,mat('chr','#cfd4da',.2,metal=1),(math.pi/2,0,0),bev=.03)
    if trailer:
        curtain(.45,14.0,1.28,4.12,cur or col,'MARLPIT');box((0,7.6,1.06),(1.0,12.6,.24),bk,.03)
        for i in range(3):
            for s in(-1,1):wheel(s*1.02,10.0+i*1.32,wd=.40,out=s)
        for s in(-1,1):box((s*.6,3.6,.6),(.12,.12,1.1),bk,.02);box((s*1.24,6.6,.80),(.03,4.0,.36),mat('sguard','#c9ced4',.4,metal=.6),.01)
def rigid(col='#17418f',num='12',lights=1,plate='MH 12',box_=False):
    bk=mat('blk','#16181c',.45);cab(col,0,num=num,plate=plate,lights=lights,high=0);curtain(.25,8.2,1.12,3.88,'#eceff2' if box_ else col,'MARLPIT');box((0,4.0,.92),(1.0,8.0,.24),bk,.03)
    for s in(-1,1):wheel(s*1.05,-1.25,out=s);wheel(s*.98,5.2,wd=.56,out=s);wheel(s*.98,6.55,wd=.56,out=s);box((s*1.24,2.6,.72),(.03,2.6,.36),mat('sguard','#c9ced4',.4,metal=.6),.01);cyl((s*.95,1.3,.72),.27,.9,mat('chr','#cfd4da',.2,metal=1),(math.pi/2,0,0),bev=.03)
if __name__=='__main__':
    reset(24,900,500,False);artic();box((0,5,-.05),(60,60,.1),mat('tar','#3a3d42',.5),0);area((-6,-9,8),(0,0,2),1500,5,'#ffe9cc');area((9,-4,6),(0,2,2),600,5,'#a9c7ff');world('#5a6f93',.8);cam((-6.5,-9.5,2.6),(0,1.0,1.9),38);render('tr.png')
