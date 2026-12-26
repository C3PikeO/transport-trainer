# pictures for walking round a lorry: each side of an artic and a rigid, plus a small patch for every fault. walk.py artic:n artic:o artic:r artic:f rigid:n ... load hearing
from truck import *
import truck,json,lib
from bpy_extras.object_utils import world_to_camera_view as w2c
os.makedirs('wk',exist_ok=True);PPM=133
def env(kind,side):
    L=16.4 if kind=='artic' else 10.6;W=L+1.6
    if side in'no':reset(34,int(W*PPM),int(4.9*PPM),False)
    else:reset(40,900,820,False)
    box((0,5,-.05),(90,90,.1),mat('tar','#4a4d52',.30,bump=('noise',34,.25)),0)
    wl=mat('wline','#e8e9e6',.6)
    world('#b9c4d2',1.0,'#9fb0c4','#e4e9ee');area((9 if side!='o' else -9,3,12),(0,4,1),2600,9,'#fff4e4');area((-4 if side!='o' else 4,-10,6),(0,-2,2),700,5,'#dfe9ff');area((3,18,6),(0,8,2),900,5,'#eef3ff')
    # yard behind
    for i in range(7):
        x=-14 if side=='n' else 14
        if side in'no':box((x,-8+i*4.6,2.2),(.4,4.5,4.4),mat('shed%d'%(i%2),['#a9b0b7','#9ea6ae'][i%2],.6),.02)
    if side=='r':box((0,-8,3),(40,.4,6),mat('shed0','#a9b0b7',.6),0)
    if side=='f':box((0,24,3),(40,.4,6),mat('shed0','#a9b0b7',.6),0)
    return W
def camside(kind,side,W):
    c=lib.S.collection.objects;cd=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cd);c.link(co);lib.S.camera=co
    if side in'no':
        cd.type='ORTHO';cd.ortho_scale=W;y=-2.3-.8+W/2;s=1 if side=='n' else -1;co.location=(s*30,y,2.1);co.rotation_euler=(math.pi/2,0,s*math.pi/2)
    else:
        L=14.05 if kind=='artic' else 8.25;cd.lens=46
        if side=='r':co.location=(.8,L+6.4,2.1);tg=Vector((0,L,2.10))
        else:co.location=(1.0,-9.3,2.1);tg=Vector((0,-2.1,2.0))
        co.rotation_euler=(tg-co.location).to_track_quat('-Z','Y').to_euler()
    bpy.context.view_layer.update();return co
def reg(R=None):
    r=lib.S.render
    if R is None:r.use_border=False;r.use_crop_to_border=False
    else:r.use_border=True;r.use_crop_to_border=True;r.border_min_x,r.border_min_y,r.border_max_x,r.border_max_y=R
def gash(s,x,y,z,r,R):
    cu=mat('cut','#050505',1);co=mat('cord','#d9c08c',.8);L=[]
    a0=2.2;R0=r*.83;P=[(x,y+R0*math.cos(a0+d)*(1+.03*math.sin(d*30)),z+R0*math.sin(a0+d)*(1+.03*math.sin(d*30))) for d in(-.42,-.25,-.08,.10,.28,.44)];L.append(curve(P,.030,cu,taper=[.2,.9,1.3,1.2,.8,.2]))
    for j in range(13):d=-.32+j*.053;yy,zz=y+R0*math.cos(a0+d),z+R0*math.sin(a0+d);u=(math.cos(a0+d),math.sin(a0+d));L.append(tube((x+s*.022,yy-.024*u[0],zz-.024*u[1]),(x+s*.022,yy+.024*u[0],zz+.024*u[1]),.0055,co))
    return L
def faults(kind,side):
    A=kind=='artic';bk=mat('blk');hole=mat('holev','#030303',1);rust=mat('rust','#b4501b',.9);wet=mat('wet','#0b0b0d',.12,coat=1);F={}
    if side in'no':
        s=1 if side=='n' else -1
        def tyre():return gash(s,s*(1.02+.205 if A else .98+.285),11.32 if A else 6.55,.5,.5,0)
        def nut():
            y=1.75 if A else 5.2;x=s*(.98+.56*.62);L=[]
            for i in(2,3):a=i*math.pi/5;L.append(cyl((x+s*.01,y+.19*math.cos(a),.5+.19*math.sin(a)),.036,.03,hole,(0,math.pi/2,0)))
            for i in(2,3):a=i*math.pi/5;y0,z0=y+.20*math.cos(a),.5+.20*math.sin(a);L.append(curve([(x+s*.012,y0,z0),(x+s*.012,y+.27*math.cos(a+.05),.5+.27*math.sin(a+.05)),(x+s*.012,y+.31*math.cos(a+.13),.5+.31*math.sin(a+.13))],.019,rust,taper=[1,.8,.2]))
            return L
        def curt():
            y=7.2 if A else 4.6;z0=1.28 if A else 1.12;x=s*1.292;import bmesh
            bm=bmesh.new();P=[(0,-.34,.02),(0,.40,.02),(0,.33,.22),(0,.40,.40),(0,.24,.62),(0,.27,.80),(0,.10,1.02),(0,.06,.78),(0,-.08,.66),(0,-.10,.44),(0,-.26,.30)];v=[bm.verts.new(p) for p in P];bm.faces.new(v);bm.verts.ensure_lookup_table();o=lib._obj(bm,(x,y,z0+.16),(0,0,0),hole,False,None)
            fl=mat('flap','#2a62c4',.6);bm=bmesh.new();P=[(0,.27,.80),(0,.24,.62),(0,.40,.40),(0,.33,.22),(0,.40,.02),(s*.10,.74,.08),(s*.14,.80,.30),(s*.12,.66,.60)];v=[bm.verts.new(p) for p in P];bm.faces.new(v);o2=lib._obj(bm,(x+s*.012,y,z0+.16),(0,0,0),fl,False,None)
            t=curve([(x+s*.02,y-.42,z0+.10),(x+s*.05,y-.50,z0-.12),(x+s*.06,y-.40,z0-.42)],.022,mat('strap2','#ffcc00',.6));return[o,o2,t]
        def cap():
            y=.33 if A else 1.3;z=.80 if A else .72;r=.30 if A else .27;x=s*(.95+r);L=[cyl((x-s*.012,y-.10,z+.10),.072,.05,hole,(0,math.pi/2,0)),torus((x+s*.012,y-.10,z+.10),.075,.012,mat('chr'),(0,math.pi/2,0))]
            L.append(curve([(x+s*.015,y-.10,z+.05),(x+s*.012,y-.08,z-.10),(x-s*.03,y-.09,z-.26)],.030,wet,taper=[.8,1,.7]));L.append(cyl((x+s*.02,y-.08,.012),.34,.012,wet));return L
        def ab(y,z,h):return((y+3.1-h)/W,(z-h+.35)/4.9,(y+3.1+h)/W,(z+h+.35)/4.9)
        a=lambda y:y if side=='n' else None
        F={'tyre':(tyre,11.32 if A else 6.55,.5,.62),'nut':(nut,1.75 if A else 5.2,.5,.55),'curt':(curt,7.35 if A else 4.75,1.75,.95),'cap':(cap,.30 if A else 1.25,.45,.62)}
    return F
def view(kind,side):
    global W;W=env(kind,side);r=lib.S.render;A=kind=='artic';y1=14.0 if A else 8.2;z0=1.28 if A else 1.12
    (artic if A else rigid)(num='',plate='',lights=1);sg=mat('sig');bk=mat('blk')
    if side in'no':
        cam_=camside(kind,side,W);out={};H=4.9
        render(f'wk/{kind}_{side}.png')
        for k,(f,y,z,h) in faults(kind,side).items():
            L=f();u=(y+3.1)/W if side=='n' else 1-(y+3.1)/W;v=(z+.35)/H;R=(max(0,u-h/W),max(0,v-h/H),min(1,u+h/W),min(1,v+h/H));reg(R);render(f'wk/{kind}_{side}_{k}.png');reg();out[k]=[R[0],1-R[3],R[2]-R[0],R[3]-R[1],u,1-v]
            for o in L:bpy.data.objects.remove(o,do_unlink=True)
    else:
        cam_=camside(kind,side,W);out={};on=mat('on','#ff2a1a',.2,emit=14);off=mat('off','#4a1210',.3);wh=mat('platew','#ffcc00' if side=='r' else '#f7f6ee',.5);ink=mat('ink','#111',.6)
        if side=='r':
            P=[box((0,y1+.10,z0-.22),(.60,.02,.14),wh,.006)];Ls=[box((s*1.05,y1+.10,z0-.22),(.19,.03,.12),on,.02) for s in(-1,1)]
            def light():Ls[0].hide_render=True;return[box((-1.05,y1+.10,z0-.22),(.19,.03,.12),off,.02)]
            def plate():
                for o in P:o.hide_render=True
                return[box((s*.2,y1+.092,z0-.22),(.03,.01,.03),mat('scr','#888',.5),0) for s in(-1,1)]
            def door():return[box((-.62,y1+.34,2.7),(1.24,.05,2.7),mat('rdoor'),.02,(0,0,-.50)),box((-.55,y1+.075,2.7),(1.15,.02,2.66),mat('hole','#04060a',1),0),tube((-.35,y1+.52,1.4),(-.35,y1+.52,3.9),.018,mat('frame'))]
            F={'light':(light,(-1.05,y1,z0-.22),.095,Ls),'plate':(plate,(0,y1,z0-.22),.10,P),'door':(door,(-.62,y1,2.65),.27,[])}
        else:
            P=[box((0,-2.256,.90),(.56,.012,.13),wh,.006)];text('MARLPIT',(0,-2.14,2.985) if not A else (0,-1.93,3.60),.001,sg)
            def lamp():
                return[box((.99,-2.262,.845),(.27,.02,.12),mat('lampoff','#3a3f46',.25,coat=1),.03),curve([(.90,-2.275,.80),(.98,-2.275,.86),(1.08,-2.275,.82)],.006,mat('ck','#e8eef4',.4))]
            def mirr():
                L=[box((-1.47,-2.17,2.52),(.115,.03,.52),mat('mhole','#0a0b0d',.9),.02)];m=mat('ck2','#dfe8f0',.3)
                for a in(-.18,-.05,.09,.2):L.append(tube((-1.47-.04,-2.19,2.52+a),(-1.47+.045,-2.19,2.52+a*1.3+.03),.006,m))
                return L
            def screen():
                m=mat('ck3','#f2f7fb',.3,emit=.5);cx,cz=.42,2.50;L=[]
                rr=random.Random(5)
                for i in range(11):
                    a=i*math.pi*2/11+rr.uniform(-.2,.2);l=rr.uniform(.16,.42);L.append(curve([(cx,-2.135,cz),(cx+l*.5*math.cos(a+.1),-2.135,cz+l*.5*math.sin(a+.1)),(cx+l*math.cos(a),-2.135,cz+l*math.sin(a))],.0055,m,taper=[1,.8,.2]))
                for q in(.06,.12):L.append(curve([(cx+q*math.cos(t),-2.135,cz+q*math.sin(t)) for t in [i*math.pi/5 for i in range(10)]],.0035,m,cyc=True))
                return L
            F={'lamp':(lamp,(.99,-2.25,.845),.085,[]),'mirr':(mirr,(-1.47,-2.1,2.52),.105,[]),'screen':(screen,(.42,-2.13,2.5),.13,[])}
        render(f'wk/{kind}_{side}.png')
        for k,(f,p,h,hid) in F.items():
            L=f();q=w2c(lib.S,cam_,Vector(p));u,v=q.x,q.y;asp=900/820;hx,hy=(h,h*asp) if k!='door' else (.26,.40);R=(max(0,u-hx),max(0,v-hy),min(1,u+hx),min(1,v+hy));reg(R);render(f'wk/{kind}_{side}_{k}.png');reg();out[k]=[R[0],1-R[3],R[2]-R[0],R[3]-R[1],u,1-v]
            for o in L:bpy.data.objects.remove(o,do_unlink=True)
            for o in hid:o.hide_render=False
    m=json.load(open('wk/meta.json')) if os.path.exists('wk/meta.json') else {};m[f'{kind}_{side}']={'w':r.resolution_x,'h':r.resolution_y,'f':{k:[round(x,4) for x in v] for k,v in out.items()}};json.dump(m,open('wk/meta.json','w'))
def load(st):
    reset(40,900,760,False);box((0,0,-.03),(3.0,12,.06),mat('deck','#8b6a45',.7,bump=('wave',3,.2)),0);wd=mat('pal','#a97c4a',.85);tl=mat('carton','#c79a63',.85,var=.18);tp=mat('tape','#e8d6ae',.5);wr=mat('wrap','#e9f1f5',.12,alpha=.14,coat=1);sp=mat('strapy','#ffb800',.6);rt=mat('rat','#c9ced4',.3,metal=.9)
    for i in range(9):
        for s in(-1,1):
            x,y=s*.62,-.2+i*1.06;dz=0 if st or i!=1 else .0;[box((x,y,.03+q*.05),(1.0,.96,.03),wd,.004) for q in(0,2)]
            for a in(-1,1):
                for z in range(3):box((x+a*.235,y,.30+z*.40),(.455,.90,.385),tl,.012);box((x+a*.235,y-.452,.30+z*.40),(.06,.004,.385),tp,0)
            box((x,y,.75),(.97,.93,1.26),wr,.03)
        if st and i<8:
            yy=-.2+i*1.06;curve([(-1.27,yy,.10),(-1.12,yy,1.30),(-1.02,yy,1.395),(0,yy,1.41),(1.02,yy,1.395),(1.12,yy,1.30),(1.27,yy,.10)],.026,sp);box((1.17,yy,.80),(.07,.10,.20),rt,.01)
    if not st:
        curve([(-1.0,-.62,.012),(-.4,-.86,.02),(.1,-.70,.012),(.5,-.92,.02),(.9,-.72,.012)],.022,sp);box((.95,-.72,.04),(.20,.10,.06),rt,.01)
    for s in(-1,1):box((s*1.33,3.6,1.4),(.03,9,2.8),mat('curi','#24508f',.7),0);[tube((s*1.29,.2+i*2.2,0),(s*1.29,.2+i*2.2,2.8),.035,mat('po','#c9ced4',.4,metal=.6)) for i in range(4)]
    box((0,3.6,2.85),(2.7,9,.05),mat('rf','#dfe6ea',.7),0);area((0,1,2.7),(0,2,0),60,1.2,'#fff1da');area((0,-3,2.2),(0,1,.6),58,1.4,'#ffe7c4');world('#2a3448',.7);cam((.55,-3.4,2.05),(0,1.9,.72),30);render(f'wk/load{1 if st else 0}.png')
def hearing(ori):
    w,h=(1600,900) if ori=='l' else (860,1560);reset(44,w,h,False);wl=mat('wallh','#e8e4da',.9);wd=mat('oak','#8a5a34',.42,bump=('wave',4,.10),coat=.3,var=.12);dk=mat('oakd','#6b4426',.45,bump=('wave',4,.1),coat=.3)
    box((0,4.2,5),(24,.1,10.4),wl,0);box((0,4.12,.75),(24,.06,1.5),wd,0);[box((-7+i*1.0,4.08,.75),(.05,.03,1.4),dk,.005) for i in range(15)];box((0,4.08,1.52),(24,.09,.08),dk,.01);box((0,0,-.05),(24,16,.1),mat('carp','#38506e',.95,bump=('noise',160,.4)),0)
    # raised bench
    box((0,2.7,.10),(6.2,2.4,.30),dk,.02);box((0,1.95,.80),(5.0,.10,1.15),wd,.02);[box((-1.9+i*.95,1.885,.78),(.80,.03,.85),dk,.02) for i in range(5)];box((0,2.18,1.40),(5.2,.66,.07),dk,.02)
    ch=mat('chair','#20304f',.7);box((0,3.15,1.75),(.80,.14,1.35),ch,.12)
    for s in(-1.55,1.55):box((s,3.15,1.60),(.62,.12,.95),ch,.10)
    box((0,1.93,1.52),(1.50,.04,.17),mat('np','#f4f2ea',.5),.01);text('TRAFFIC COMMISSIONER',(0,1.905,1.52),.085,mat('ink','#1a1f2b',.6))
    gl=mat('glass2','#dff0f6',.05,trans=.9);[cyl((x,2.15,1.53),.045,.17,gl,bev=.01) for x in(-.95,1.0,-1.7)];pp=mat('pap','#fbfaf4',.8)
    for x,n in((-.45,3),(.55,14),(1.75,9)):box((x,2.12,1.44+n*.004),(.30,.40,.012*n*.7+.01),pp,.004,(0,0,.08*x))
    box((0,4.10,3.15),(1.7,.03,.60),mat('plaq','#1f3358',.5),.02);text('PUBLIC INQUIRY',(0,4.07,3.15),.19,mat('sigw','#f6f7f9',.5))
    # parties' tables in front
    for s in(-1,1):box((s*1.75,-.55,.74),(2.1,.8,.06),wd,.015);[tube((s*1.75+a*.95,-.55+b*.33,0),(s*1.75+a*.95,-.55+b*.33,.72),.03,mat('leg','#b9bfc6',.3,metal=.8)) for a in(-1,1) for b in(-1,1)];box((s*1.6,-.60,.82),(.32,.42,.10),pp,.005,(0,0,.1*s))
    for x in(-5.6,5.6):box((x,4.10,2.9),(1.5,.04,1.7),mat('win','#dfeaf6',.3,emit=2.4),.01);[box((x+a*.75,4.06,2.9),(.06,.05,1.8),mat('wfr','#fafafa',.5),.01) for a in(-1,0,1)]
    for x in(-2.4,0,2.4):area((x,1.0,3.9),(x,2.0,1.0),62,1.1,'#fff2dc')
    world('#8f9db2',.45);cam((.0,-6.4,2.0),(0,2.6,1.75),34) if ori=='l' else cam((0,-5.6,2.0),(0,2.6,1.15),33);render(f'wk/hear_{ori}.png')
if __name__=='__main__':
    for a in sys.argv[1:]:
        f,*b=a.split(':')
        if f in('artic','rigid'):view(f,b[0])
        elif f=='load':load(int(b[0]))
        else:hearing(b[0])
