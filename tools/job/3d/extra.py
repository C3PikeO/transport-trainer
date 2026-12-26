from yard import *
import yard as YD

def r_(w,h,sp,tr=False):reset(sp,w,h,tr);YD.BASE.clear()
def hatchbg():
    r_(1000,1100,56);wall=mat('cor','#b9bdb6',.9);x=0;z=1.5
    box((0,2.6,1.5),(7,.06,3.4),wall,0);box((0,1.3,3.1),(7,2.8,.06),wall,0);box((0,2.56,.62),(7,.03,1.24),mat('wallo','#4d6a72',.8),0);box((0,2.54,1.25),(7,.04,.05),mat('dado','#e3e6e8',.5),.008)
    box((-1.05,2.55,1.95),(.62,.03,.86),mat('poster','#ffcc00',.6),.004);text('WALK\nROUND\nFIRST',(-1.05,2.53,1.98),.155,mat('ink','#14171c',.6))
    box((.98,2.55,1.95),(.95,.04,.72),mat('cork','#b98a55',.9,bump=('noise',90,.4)),.008);rr=random.Random(4)
    for i in range(7):box((.65+(i%4)*.22,2.52,2.12-(i//4)*.32),(.16,.006,.21),mat('pn%d'%(i%3),['#f7f4ea','#dbe8fa','#fbe3b0'][i%3],.8),0,(0,rr.uniform(-.1,.1),0))
    pk=mat('po','#6d747b',.4,metal=.7);box((1.95,2.54,1.85),(.7,.04,.07),pk,.01)
    for i,c in enumerate(('#ff7a1a','#26324a','#ffd400')):sph((1.72+i*.23,2.42,1.52),.15,mat('coat%d'%i,c,.8),(.85,.55,2.0))
    area((0,1.4,2.9),(0,1.8,1),55,1.6,'#ffe8c8',.5);area((-.6,-.3,2.4),(0,1.4,1.4),20,.9,'#ffdcae');world('#39424e',.5)
    fr=mat('hfr','#dfe3e5',.5)
    for s in(-1,1):box((s*1.28,0,1.6),(.12,.22,2.9),fr,.02)
    box((0,0,2.86),(2.7,.22,.14),fr,.02);box((0,-.02,2.70),(2.4,.06,.20),mat('hsg','#17418f',.5),.02)
    text('DRIVERS',(0,-.056,2.70),.135,mat('sigw','#fff',.5));cam((0,-3.3,1.72),(0,1.2,1.62),40);render('ex/hatch.png')
    # the counter goes in front of whoever is standing there
    for o in list(bpy.data.objects):
        if o.type in('MESH','FONT'):o.hide_render=True
    lib.S.render.film_transparent=True;lib.S.render.image_settings.color_mode='RGBA'
    box((0,-.28,.72),(2.75,.86,.09),mat('hct','#b07a45',.38,bump=('wave',3,.08),coat=.4,var=.1),.02);box((0,.08,.38),(2.75,.06,.66),mat('hpan','#8b949b',.6),0);render('ex/counter.png')
def title(ori):
    w,h=(1600,900) if ori=='l' else (860,1560);r_(w,h,60);yard('night')
    for k in('04','05','08','09','11'):put(k)
    new,_=newobjs(lambda:artic(num='',plate='',lights=1));sg=mat('sig')
    for s in(-1,1):new.append(text('07',(s*1.262,-.42,1.95),.34,sg,(math.pi/2,0,s*math.pi/2),.003))
    new.append(text('MH 07',(0,-2.256,.90),.10,mat('ink'),ext=.001));g=group(new);g.location=(3.8,-4.5,0);g.rotation_euler=(0,0,-.10)
    for s in(-1,1):spot((3.6+s*.98,-6.9,.9),(3.2+s*1.6,-16,-.6),2600,1.0,'#fff0cf',.08,.6)
    if ori=='l':cam((-3.2,-17.5,1.35),(1.6,-3,3.3),30)
    else:cam((-1.2,-20.5,1.45),(2.6,-4,2.55),33)
    render(f'ex/title_{ori}.png')
def road(night=False):
    m=mat('tar','#3a3d42',.42,bump=('noise',40,.25));box((0,40,-.05),(11,160,.1),m,0);w=mat('wline','#e8e9e6',.6)
    for i in range(22):box((0,-20+i*7,.006),(.14,3.2,.012),w,0)
    for s in(-1,1):box((s*5.1,40,.006),(.14,160,.012),w,0);box((s*25.6,40,-.10),(40,160,.12),mat('grass','#54703c',.95,var=.35),0)
    r=random.Random(9);tr=mat('tree','#38522f',.95,var=.45)
    for i in range(90):
        s=1 if i%2 else -1;hh=r.uniform(2.2,5.5);sph((s*r.uniform(9.5,20),-10+i*1.5,hh*.45),hh*.6,tr,(1,1,1.05),seg=28)
def bridge():
    r_(1200,1100,56);road();br=mat('brk','#8a5644',.9,var=.3,bump=('noise',14,.4));st=mat('stone','#a59f92',.85)
    for s in(-1,1):box((s*8.6,14.5,2.2),(6.4,4.4,4.4),br,.05)
    box((0,14.5,5.0),(23,4.6,1.7),br,.05);box((0,12.1,4.28),(23,.3,.26),st,.03);box((0,12.1,5.95),(23.4,.4,.24),st,.03)
    for i in range(16):box((-4.5+i*.6,11.92,4.42),(.30,.02,.40),mat('ch1' if i%2 else 'ch2','#111111' if i%2 else '#ffd400',.5),0)
    for x,zz,sc in((-3.1,4.95,1.0),):
        cyl((x,11.88,zz+.10),.62,.05,mat('sr','#d11a1a',.4,emit=.15),(math.pi/2,0,0),bev=.01);cyl((x,11.84,zz+.10),.50,.05,mat('swh','#fbfbf8',.4,emit=.15),(math.pi/2,0,0));text("12'9\"",(x,11.80,zz+.10),.34,mat('ink','#111',.5));
    po=mat('po','#8d949a',.4,metal=.7);tube((-5.6,3.2,0),(-5.6,3.2,3.0),.05,po);cyl((-5.6,3.15,2.75),.62,.04,mat('sr'),(math.pi/2,0,0),bev=.01);cyl((-5.6,3.12,2.75),.50,.04,mat('swh'),(math.pi/2,0,0));text("12'9\"",(-5.6,3.085,2.75),.33,mat('ink'));text('▲',(-5.6,3.085,2.98),.12,mat('ink'))if 0 else None
    world('#a7b4c4',1.0,'#8fa3b8','#dfe5ea');area((-20,-20,30),(0,20,0),9000,14,'#fff0dc')
    # cab: dashboard, wheel, mirrors
    bk=mat('dash','#1c2026',.55);box((0,-6.35,1.42),(3.4,.8,.34),bk,.08);torus((.62,-6.95,1.63),.27,.022,mat('blk','#101215',.4),(1.05,0,0));box((-1.50,-6.0,2.6),(.16,.12,2.6),bk,.04,(0,-.06,0));box((1.50,-6.0,2.6),(.16,.12,2.6),bk,.04,(0,.06,0));box((0,-6.1,3.52),(3.4,.5,.40),bk,.08)
    box((-.35,-6.62,1.60),(.34,.05,.22),mat('nav','#0f1a2a',.2,emit=.7,ecol='#2d6cb8'),.015,(-.25,0,0));box((-.35,-6.655,1.60),(.05,.01,.17),mat('navr','#ffcc00',.4,emit=2),0,(-.25,0,0));box((.02,-6.10,3.27),(.44,.02,.14),mat('nb2','#fbfbf8',.6),.004,(.15,0,0));text("HEIGHT 12'6\"",(.02,-6.115,3.27),.062,mat('ink'),(math.pi/2+.15,0,0))
    point((0,-7.4,2.6),14,'#fff',.3);cam((.10,-8.35,2.42),(-.25,8,2.62),25);render('ex/bridge.png')
def stop():
    r_(1200,1100,56);road();box((-7.6,14,-.045),(6,44,.1),mat('tar2','#4b4e53',.6),0);new,_=newobjs(lambda:artic(num='',plate='',lights=1));g=group(new);g.location=(-7.2,6,0);g.rotation_euler=(0,0,.02)
    v,_=newobjs(lambda:None)
    p=mat('van','#f4f6f7',.3,coat=.6);bk=mat('blk','#16181c');new,_=newobjs(lambda:[box((0,0,1.05),(1.9,4.4,1.15),p,.18,seg=6),box((0,.35,1.75),(1.75,3.0,.75),mat('glass','#0d141d',.06,coat=1),.25,seg=6),box((0,.4,2.10),(1.70,2.8,.10),p,.05),box((0,-.2,2.22),(1.3,.35,.14),mat('amb','#ff9a1f',.3,emit=7),.05)]+[box((s*.96,.0,1.0),(.01,4.0,.26),mat('chev1','#d11a1a' if 0 else '#ffd400',.5,emit=.2),0) for s in(-1,1)]+[cyl((s*.85,y,.36),.36,.24,bk,(0,math.pi/2,0),bev=.04) for s in(-1,1) for y in(-1.4,1.4)]+[box((s*.68,-2.21,.92),(.34,.05,.16),mat('head','#fff',.1,emit=6),.04) for s in(-1,1)]);g=group(new);g.location=(-5.6,-2.4,0);g.rotation_euler=(0,0,.18)
    for i in range(5):cyl((-4.35,-5+i*3.0,.30),.17,.6,mat('cone','#ff5a1f',.6),r2=.04);cyl((-4.35,-5+i*3.0,.33),.115,.12,mat('cw','#fff',.5),r2=.092);box((-4.35,-5+i*3.0,.02),(.40,.40,.04),bk,.01)
    world('#8fa0b4',.9,'#74889f','#d6dde4');area((10,-24,24),(-6,4,1),9500,12,'#fff0dc');cam((-1.5,-12.5,2.1),(-6.3,3,2.0),34);render('ex/stop.png')
def tyre(bad):
    r_(900,760,56);yard_floor=box((0,0,-.03),(30,30,.06),mat('tarw','#2a2c30',.35,bump=('noise',30,.25)),0);wheel(0,0,r=.5,wd=.40,out=-1);wheel(0,1.32,r=.5,wd=.40,out=-1);box((.25,.7,1.18),(.9,3.4,.20),mat('blk','#16181c',.45),.03);box((-.02,.66,1.36),(.05,3.6,.30),mat('cur_','#17418f',.55),.02)
    for i in range(22):a=i*math.pi*2/22;box((-.205,.0+.445*math.cos(a),.5+.445*math.sin(a)),(.012,.012,.06),mat('tr','#0c0d0e',.9),.002,(a+math.pi/2,0,0))
    if bad:
        a0=2.35;cu=mat('cut','#050505',1);co=mat('cord','#b9a27a',.8);P=[(-.214,.40*math.cos(a0+d)*(1+.02*math.sin(d*40)),.5+.40*math.sin(a0+d)*(1+.02*math.sin(d*40))) for d in(-.26,-.15,-.04,.07,.18,.27)];curve(P,.017,cu,taper=[.2,.9,1.3,1.2,.8,.2]);
        for j in range(9):d=-.17+j*.042;y,z=.40*math.cos(a0+d),.5+.40*math.sin(a0+d);tube((-.226,y-.012*math.cos(a0),z-.012*math.sin(a0)),(-.226,y+.012*math.cos(a0),z+.012*math.sin(a0)),.0028,co)
    spot((-2.6,-1.8,1.6),(-.1,.1,.6),620,.85,'#fff2d8',.03,.45);area((-3,1,2.4),(0,0,.5),110,2,'#9db8f0');world('#26324a',1.0);cam((-2.55,-.55,.95),(0,.16,.60),46);render(f'ex/tyre{1 if bad else 0}.png')
def rear(bad):
    r_(900,760,56);box((0,0,-.03),(40,40,.06),mat('tarw','#2a2c30',.3,bump=('noise',30,.25)),0);rigid(num='',plate='',lights=1)
    y1=8.2;z0=1.12;on=mat('on','#ff2a1a',.2,emit=16);
    for s in(-1,1):
        if not(bad and s==1):box((s*1.05,y1+.10,z0-.22),(.19,.03,.12),on,.02);point((s*1.05,y1+.35,z0-.22),7,'#ff3a24',.05)
        else:box((s*1.05,y1+.10,z0-.22),(.19,.03,.12),mat('off','#4a1210',.3),.02)
    spot((1.5,14.0,2.4),(0,8.2,1.6),300,.75,'#fff2d8',.03,.5);area((4,12,5),(0,8,1.5),190,3,'#9db8f0');world('#26324a',1.0);cam((2.0,13.4,1.75),(.10,8.2,1.62),38);render(f'ex/rear{1 if bad else 0}.png')
def pallets():
    r_(900,760,56);box((0,0,-.03),(3.0,12,.06),mat('deck','#8b6a45',.7,bump=('wave',3,.2)),0);wd=mat('pal','#a97c4a',.85);tl=mat('tile','#b5553a',.8,var=.2);wr=mat('wrap','#e9f1f5',.12,alpha=.16,coat=1)
    for i in range(9):
        for s in(-1,1):
            x,y=s*.62,-.2+i*1.02;[box((x,y,.03+q*.05),(1.0,.96,.03),wd,.004) for q in(0,2)];box((x,y,.55),(.94,.90,.80),tl,.01)
            if i<3:[box((x,y-.452,.20+q*.10),(.94,.006,.008),mat('gap','#4a1f14',1),0) for q in range(8)];[box((x-.38+q*.126,y-.454,.55),(.006,.006,.80),mat('gap'),0) for q in range(7)];box((x,y,.56),(.97,.93,.85),wr,.03)
    for s in(-1,1):box((s*1.32,3.6,1.4),(.03,9,2.8),mat('curi','#24508f',.7),0);[tube((s*1.28,.2+i*2.2,0),(s*1.28,.2+i*2.2,2.8),.035,mat('po','#c9ced4',.4,metal=.6)) for i in range(4)]
    box((0,3.6,2.85),(2.7,9,.05),mat('rf','#dfe6ea',.7),0);area((0,1,2.7),(0,2,0),46,1.2,'#fff1da');area((0,-3,2.2),(0,1,.6),48,1.4,'#ffe7c4');world('#1a2233',.5);cam((.55,-3.0,1.75),(0,1.9,.62),30);render('ex/load.png')
if __name__=='__main__':
    os.makedirs('ex',exist_ok=True)
    for a in sys.argv[1:]:
        f,*b=a.split(':');globals()[f](*[eval(x) if x.isdigit() else x for x in b])
