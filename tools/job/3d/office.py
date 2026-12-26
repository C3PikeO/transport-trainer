from lib import *
import lib,json
from bpy_extras.object_utils import world_to_camera_view
HOT={}
def H(name,pts):HOT[name]=pts
def bx(x0,x1,y0,y1,z0,z1):return [(x,y,z) for x in(x0,x1) for y in(y0,y1) for z in(z0,z1)]
def imgplane(c,w,h,path,emit=1.0):
    bpy.ops.mesh.primitive_plane_add(size=1,location=c,rotation=(math.pi/2,0,0));o=act();o.scale=(w,h,1);m=bpy.data.materials.new('im');m.use_nodes=True;n=m.node_tree;n.nodes.clear();t=n.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(os.path.abspath(path));e=n.nodes.new('ShaderNodeEmission');e.inputs[1].default_value=emit;out=n.nodes.new('ShaderNodeOutputMaterial');n.links.new(t.outputs[0],e.inputs[0]);n.links.new(e.outputs[0],out.inputs[0]);o.data.materials.append(m);return o
def handset(x,y,z,k=1):
    p=mat('phone','#1f2329',.32,coat=.5);box((x,y,z+.03),(.21,.23,.06),p,.018,(.10,0,0));box((x-.062,y,z+.082),(.052,.225,.034),p,.016,(.10,0,0))
    for s in(-1,1):box((x-.062,y+s*.088,z+.070+s*.009),(.058,.056,.044),p,.016,(.10,0,0))
    box((x+.045,y+.062,z+.069),(.095,.055,.006),mat('lcd','#9fd4c4',.3,emit=.5),.003,(.10,0,0))
    for i in range(3):
        for j in range(4):box((x+.015+i*.031,y+.012-j*.026,z+.0655-j*.0026),(.022,.017,.008),mat('key','#e8eaec',.5),.003,(.10,0,0))
    curve([(x-.10,y-.10,z+.03),(x-.17,y-.06,z+.015),(x-.13,y+.02,z+.02),(x-.20,y+.08,z+.012),(x-.10,y+.13,z+.02)],.006,p)
def keycab(x,z,w=.56,h=.70):
    y=-.05;wd=mat('kw','#8d5f35',.55,bump=('wave',5,.12),var=.12);box((x,y,z),(w,.08,h),wd,.012);box((x,y-.036,z),(w-.06,.02,h-.06),mat('kin','#c69a66',.7,var=.08),.004);text('KEYS',(x,y-.049,z+h/2-.065),.055,mat('ink2','#2a1b10',.6))
    r=random.Random(2);n=['01','02','03','04','05','06','07','08','09','10','11','12']
    for i,k in enumerate(n):
        cx=x-w/2+.10+(i%4)*(w-.20)/3;cz=z+h/2-.155-(i//4)*.185;sph((cx,y-.052,cz+.018),.007,mat('brass','#c9a24a',.25,metal=1),seg=16)
        if k in('01','06','10'):text(k,(cx,y-.049,cz+.045),.022,mat('ink2'));continue
        c='#c0392b' if k in('04',) else '#f1c40f' if k in('03','09','12') else '#2f6fd0';a=r.uniform(-.12,.12);torus((cx,y-.058,cz-.002),.013,.0022,mat('chr','#cfd4da',.2,metal=1),(math.pi/2,0,0));box((cx-.004,y-.058,cz-.052),(.036,.006,.055),mat('tag'+c,c,.45),.006,(0,a,0));text(k,(cx-.004,y-.063,cz-.054),.026,mat('tagt','#ffffff',.5),(math.pi/2,a,0),ext=.0005);box((cx+.012,y-.060,cz-.045),(.009,.003,.055),mat('chr'),.002,(0,-.35+a,0))
def hatch(x,z,w,h,night):
    fr=mat('hfr','#e3e6e8',.5);D=.75;wall=mat('cor','#c3c4bb',.9)
    # corridor seen through the opening
    box((x,.10+1.7,z),(w*2.6,.05,h*2.4),wall,0);box((x,.95,z-h/2-.75),(w*2.6,1.8,.05),mat('cfl','#5f5a52',.8),0);box((x,.95,z+h/2+.5),(w*2.6,1.8,.05),wall,0);point((x+.1,.8,z+h/2+.15),13,'#ffe9cf',.10)
    box((x-.30,1.77,z+.08),(.34,.02,.48),mat('poster','#ffcc00',.6),.003);text('WALK\nROUND\nFIRST',(x-.30,1.755,z+.10),.085,mat('ink','#14171c',.6))
    box((x+.33,1.77,z+.06),(.30,.02,.40),mat('posterb','#f2f2ee',.7),.003);[box((x+.33,1.757,z+.18-i*.05),(.22,.004,.014),mat('ln','#9aa3ab',.8),0) for i in range(6)]
    for s in(-1,1):box((x+s*(w/2+.03),-.02,z),(.06,.14,h+.12),fr,.012)
    box((x,-.02,z+h/2+.03),(w+.12,.14,.06),fr,.012);box((x,-.10,z-h/2-.02),(w+.22,.36,.045),mat('hct','#b98d58',.45,bump=('wave',5,.1),coat=.3),.012)
    box((x+w*.25,.015,z),(w*.5,.012,h),mat('hgl','#cfe3e8',.05,trans=1,alpha=.10),0);box((x+w*.012,.012,z),(.02,.022,h),mat('chr'),.004)
    box((x,-.052,z+h/2+.115),(w*.72,.02,.09),mat('hsg','#17418f',.5),.008);text('DRIVERS',(x,-.064,z+h/2+.115),.062,mat('sigw','#ffffff',.5))
    # clipboard with the gate log on the counter edge
    cb=mat('clip','#6a4527',.6);box((x-w/2+.17,-.20,z-h/2+.010),(.17,.24,.008),cb,.004,(0,0,.18));box((x-w/2+.17,-.205,z-h/2+.016),(.15,.21,.002),mat('pap','#f7f4ea',.8),0,(0,0,.18))
def board(x,z,w,h):
    box((x,-.02,z),(w,.03,h),mat('wbf','#c3c8cd',.35,metal=.7),.010);box((x,-.038,z),(w-.05,.004,h-.05),mat('wb','#f8faf9',.12,coat=.6),.002);ln=mat('wbl','#9db0c4',.7)
    text('PLANNING',(x-w/2+.06,-.042,z+h/2-.075),.055,mat('mk1','#1c3f8f',.7),align='LEFT',ext=.0004)
    for i in range(6):box((x,-.0415,z+h/2-.135-i*(h-.20)/6),(w-.08,.001,.0035),ln,0)
    for i in range(1,6):box((x-w/2+.04+i*(w-.08)/6,-.0415,z-.045),(.0035,.001,h-.19),ln,0)
    r=random.Random(7);cs=['#2f6fd0','#f1c40f','#e2572e','#3aa76d','#c0392b']
    for i in range(6):
        for j in range(5):
            if r.random()<.62:box((x-w/2+.04+(j+.5+(1 if j>-1 else 0)*.0+.08)*(w-.08)/6+.02,-.045,z+h/2-.135-(i+.5)*(h-.20)/6),((w-.08)/6*.72,.006,(h-.20)/6*.52),mat('mg%d'%(r.randrange(5)),cs[r.randrange(5)],.5),.004)
def cabinet(x,z0=0,hh=1.32,y=-.34):
    g=mat('fc','#7b8791',.45,metal=.35,coat=.2);box((x,y,z0+hh/2),(.50,.62,hh),g,.012)
    for i in range(4):
        z=z0+hh*(i+.5)/4;box((x,y-.316,z),(.46,.018,hh/4-.025),g,.008);box((x,y-.336,z+.03),(.13,.022,.022),mat('chr'),.006);box((x,y-.328,z+.085),(.12,.006,.045),mat('pap','#f7f4ea'),.002);text(['LORRIES','DRIVERS','LICENCE','OLD'][3-i],(x,y-.332,z+.085),.022,mat('ink'))
    sph((x-.12,y+.05,z0+hh+.10),.10,mat('plant','#3f7a45',.7),(1,1,.9));[sph((x-.12+.09*math.cos(a),y+.05+.09*math.sin(a),z0+hh+.17+.03*math.sin(a*3)),.055,mat('plant'),(1.5,.5,.9),(0,-.5,a)) for a in [i*.9 for i in range(7)]];cyl((x-.12,y+.05,z0+hh+.045),.06,.09,mat('pot','#c96f43',.7),r2=.075)
    [box((x+.12,y,z0+hh+.02+i*.035),(.19,.27,.032),mat('bx%d'%i,['#2f6fd0','#c0392b','#e8e2d2'][i],.7),.004,(0,0,.1*i)) for i in range(3)]
def clock(x,z):
    cyl((x,-.03,z),.155,.05,mat('blk','#1b1e23',.4),(math.pi/2,0,0),bev=.012);cyl((x,-.057,z),.137,.006,mat('cface','#fbfaf5',.4),(math.pi/2,0,0))
    for i in range(12):a=i*math.pi/6;box((x+.115*math.sin(a),-.062,z+.115*math.cos(a)),(.008 if i%3 else .013,.003,.022),mat('ink'),0,(0,a,0))
def frame(x,z):
    box((x,-.02,z),(.30,.03,.40),mat('kw','#8d5f35'),.010);box((x,-.037,z),(.25,.004,.35),mat('pap','#f7f4ea'),0);text("OPERATOR'S\nLICENCE",(x,-.041,z+.095),.034,mat('mk1','#1c3f8f'),ext=.0004);[box((x,-.0405,z+.03-i*.032),(.19,.001,.008),mat('ln','#9aa3ab'),0) for i in range(5)];cyl((x+.06,-.041,z-.125),.026,.002,mat('seal','#b3262e',.5),(math.pi/2,0,0))
def window(x,z,w,h,mode):
    fr=mat('hfr');imgplane((x+.02,1.6,z+.08),w*2.15,w*2.15*900/1600,f'yd/{mode}_all.png',{'night':1.25,'dawn':1.2,'day':1.35}[mode])
    for s in(-1,0,1):box((x+s*(w/2+(.03 if s else 0)*1),.0,z),(.055 if s else .035,.12,h+.10),fr,.010)
    for s in(-1,1):box((x,.0,z+s*(h/2+.025)),(w+.11,.12,.055),fr,.010)
    box((x,-.085,z-h/2-.05),(w+.20,.20,.035),fr,.010)
    # half-raised blind
    for i in range(6):box((x,-.045,z+h/2-.03-i*.021),(w-.02,.040,.004),mat('blind','#dfe3e2',.6),0,(.5,0,0))
    box((x,-.045,z+h/2+.0),(w,.05,.035),mat('blind','#dfe3e2'),.006)
def desk(z,xw,y0,y1,L,mode):
    top=mat('desk','#a8733f',.36,bump=('wave',2.2,.05),coat=.35,var=.10);box((0,(y0+y1)/2,z-.025),(xw,y1-y0,.05),top,.012);ph=mat('pap','#f7f4ea',.85);bk=mat('blk','#1b1e23',.4)
    # monitor
    x,y=L['mon'];a=L.get('mona',.18);e=bpy.data.objects.new('m',None);lib.S.collection.objects.link(e);e.location=(x,y,z);e.rotation_euler=(0,0,a)
    P=[box((0,0,.32),(.60,.045,.38),bk,.014),box((0,-.0245,.325),(.565,.004,.335),mat('scr','#0f2a4a',.12,emit=.9,ecol='#1d5fa8'),.002),box((0,.03,.10),(.06,.03,.18),bk,.01),box((0,.02,.008),(.26,.20,.016),bk,.007),
       box((-.19,-.028,.385),(.15,.002,.13),mat('sc1','#ffffff',.4,emit=1.3),.004),box((.09,-.028,.385),(.32,.002,.13),mat('sc2','#dbe8fa',.4,emit=1.1),.004),box((0,-.028,.24),(.50,.002,.10),mat('sc3','#ffcc00',.4,emit=.8),.004),
       box((.02,-.30,.014),(.44,.15,.022),mat('kb','#2a2e35',.5),.008)]+[box((-.165+i*.0375,-.345+j*.032,.027),(.030,.025,.008),mat('kbk','#e7e9ec',.6),.003) for i in range(11) for j in range(4)]
    for o in P:o.parent=e
    o=sph((x+.36,y-.30,z+.014),.036,mat('kb'),(.85,1.4,.55));H('mon',bx(x-.33,x+.33,y-.06,y+.06,z+.10,z+.53))
    x,y=L['phone'];handset(x,y,z,1);H('phone',bx(x-.13,x+.13,y-.13,y+.14,z,z+.12))
    # in-tray with post
    x,y=L['tray'];tr=mat('tray','#30353c',.45)
    for q in range(2):
        zz=z+.012+q*.085;box((x,y,zz),(.29,.36,.008),tr,.003);[box((x+s*.143,y,zz+.025),(.006,.36,.055),tr,.002) for s in(-1,1)];box((x,y+.177,zz+.025),(.29,.006,.055),tr,.002)
    r=random.Random(3)
    for i in range(5):box((x+r.uniform(-.012,.012),y-.02+r.uniform(-.02,.02),z+.107+i*.006),(.22,.30 if i%2 else .13,.004),mat('env%d'%(i%3),['#f7f4ea','#d9c6a0','#ffffff'][i%3],.85),.001,(0,0,r.uniform(-.12,.12)))
    H('tray',bx(x-.16,x+.16,y-.19,y+.19,z,z+.17))
    # notebook and pen
    x,y=L['note'];box((x,y,z+.010),(.235,.31,.020),mat('nb','#1c1f25',.55),.006,(0,0,.12));box((x+.004,y,z+.0215),(.215,.292,.003),ph,.001,(0,0,.12));box((x,y+.148,z+.023),(.20,.012,.012),mat('chr'),.004,(0,0,.12));[box((x+.004-.0,y+.10-i*.032,z+.0235),(.17,.0018,.0004),mat('ln','#9aa3ab'),0,(0,0,.12)) for i in range(7)]
    tube((x+.06,y-.13,z+.028),(x+.17,y+.02,z+.028),.0052,mat('pen','#ffcc00',.35,coat=.5));H('note',bx(x-.14,x+.16,y-.17,y+.17,z,z+.03))
    # tea, lamp, papers, stapler
    x,y=L['mug'];cyl((x,y,z+.052),.042,.10,mat('mug','#f4f2ec',.25,coat=.7),bev=.004);cyl((x,y,z+.098),.036,.004,mat('tea','#8a4f22',.12,coat=1));torus((x+.050,y,z+.052),.027,.007,mat('mug'),(math.pi/2,0,0));box((x,y-.0425,z+.055),(.034,.002,.030),mat('mk1','#1c3f8f'),0);H('mug',bx(x-.05,x+.09,y-.05,y+.05,z,z+.11))
    x,y=L['lamp'];lm=mat('lamp','#d9352b',.35,coat=.7);cyl((x,y,z+.012),.085,.024,lm,bev=.008);tube((x,y,z+.02),(x-.05,y+.02,z+.27),.008,mat('chr'));tube((x-.05,y+.02,z+.27),(x+.12,y-.06,z+.44),.008,mat('chr'));sph((x-.05,y+.02,z+.27),.015,lm);cyl((x+.155,y-.077,z+.425),.075,.10,lm,(0,-.45,-.45),r2=.035,bev=0);sph((x+.163,y-.080,z+.395),.026,mat('bulb','#ffe7b8',.3,emit=22 if mode!='day' else 4,ecol='#ffc97a'));spot((x+.16,y-.08,z+.40),(x+.36,y-.22,z),34 if mode=='night' else 16 if mode=='dawn' else 3,1.9,'#ffc27a',.03,.7)
    x,y=L['pap'];[box((x+.01*i,y-.012*i,z+.002+i*.003),(.21,.297,.002),ph,0,(0,0,-.25+.10*i)) for i in range(4)]
    H('drawer',bx(L['drw']-.22,L['drw']+.22,y0-.01,y0,z-.21,z-.03));box((L['drw'],y0+.02,z-.12),(.46,.03,.17),mat('dsk2','#96652f',.45,var=.1),.008);box((L['drw'],y0-.005,z-.12),(.14,.02,.018),mat('chr'),.006);cyl((L['drw']+.17,y0+.0,z-.12),.012,.012,mat('brass','#c9a24a',.25,metal=1),(math.pi/2,0,0))
def room(mode,ori):
    wl=mat('wall','#9fb0b3',.9,bump=('noise',60,.05));lo=mat('wallo','#5f7a80',.8);P=ori=='p'
    if P:X=2.2;top=3.75;W=dict(win=(-.42,2.72,1.36,.86),board=(.80,2.78,.80,.72),hatch=(-.56,1.42,.94,.92),keys=(.36,1.60,.52,.66),cab=(1.02,1.30),clock=(.66,2.17),frame=(1.04,2.13))
    else:X=3.3;top=2.95;W=dict(win=(.26,1.88,1.62,.92),board=(1.90,1.96,1.12,.78),hatch=(-1.78,1.66,.98,.96),keys=(-.94,1.72,.56,.70),cab=(2.02,1.30),clock=(.26,2.60),frame=(-.94,2.36))
    def holes(z,wx,wz,ww,wh):pass
    # wall built round the two openings
    def wallwith(ops,m,y,th):
        xs=sorted({-X,X}|{a for o in ops for a in(o[0]-o[2]/2,o[0]+o[2]/2)});zs=sorted({0,top}|{a for o in ops for a in(o[1]-o[3]/2,o[1]+o[3]/2)})
        for a,b in zip(xs,xs[1:]):
            for c,d in zip(zs,zs[1:]):
                mx,mz=(a+b)/2,(c+d)/2
                if any(abs(mx-o[0])<o[2]/2 and abs(mz-o[1])<o[3]/2 for o in ops):continue
                box((mx,y,mz),(b-a+.001,th,d-c+.001),m,0)
    wallwith([W['win'],W['hatch']],wl,.06,.12);box((0,-.012,.45),(2*X,.024,.90),lo,0);box((0,-.02,.92),(2*X,.04,.05),mat('dado','#e3e6e8',.5),.008)
    for s in(-1,1):box((s*X,-2.4,top/2),(.1,5,top),wl,0)
    box((0,-2.4,top),(2*X,5,.1),mat('ceil','#dfe2df',.95),0);box((0,-2.4,-.03),(2*X,5,.06),mat('carp','#3b444c',.95),0)
    window(*W['win'],mode);hatch(*W['hatch'],mode=='night');board(*W['board']);keycab(W['keys'][0],W['keys'][1],W['keys'][2],W['keys'][3]);cabinet(W['cab'][0],0,W['cab'][1]);clock(*W['clock']);frame(*W['frame'])
    f=lambda k,g=0:bx(W[k][0]-W[k][2]/2-g,W[k][0]+W[k][2]/2+g,-.05,-.05,W[k][1]-W[k][3]/2-g,W[k][1]+W[k][3]/2+g)
    H('window',f('win'));H('hatch',f('hatch',.05));H('board',f('board'));H('keys',f('keys'));H('cab',bx(W['cab'][0]-.25,W['cab'][0]+.25,-.66,-.66,.0 if not P else .55,W['cab'][1]));H('frame',bx(W['frame'][0]-.15,W['frame'][0]+.15,-.04,-.04,W['frame'][1]-.2,W['frame'][1]+.2));H('clock',bx(W['clock'][0]-.155,W['clock'][0]+.155,-.06,-.06,W['clock'][1]-.155,W['clock'][1]+.155))
    if P:desk(.80,2.6,-2.75,-1.25,dict(mon=(-.50,-1.62),mona=.16,phone=(.30,-2.02),tray=(.82,-1.80),note=(-.02,-2.42),mug=(.80,-2.36),lamp=(-.92,-2.05),pap=(-.55,-2.42),drw=.0),mode)
    else:desk(.78,5.2,-2.72,-1.45,dict(mon=(-.80,-1.86),mona=.20,phone=(.38,-2.10),tray=(1.08,-1.96),note=(-.06,-2.36),mug=(.78,-2.38),lamp=(-1.52,-1.95),pap=(-.62,-2.42),drw=.55),mode)
    # light
    pn=mat('panel','#ffffff',.3,emit=(5 if mode=='night' else 3.2 if mode=='dawn' else 1.6),ecol='#fff2dc')
    for x in((-1.35,1.35) if not P else (0,)):box((x,-1.5,top-.06),(1.15,.34,.03),pn,.004);area((x,-1.5,top-.10),(x,-1.45,0),52 if mode=='night' else 34 if mode=='dawn' else 22,1.0,'#ffecd2',.3)
    wx,wz,ww,wh=W['win'];area((wx,-.14,wz),(wx,-2.2,.75),{'night':5,'dawn':26,'day':75}[mode],ww*.9,{'night':'#6f93d8','dawn':'#ffb585','day':'#dbe9ff'}[mode],wh*.9)
    area((0,-4.4,2.6),(0,-1,1.2),{'night':16,'dawn':20,'day':34}[mode],2.2,'#ffe6c8');world('#20262e',.35)
CAM={'l':((0,-4.70,1.95),(0,-.6,1.20),28.5,1600,900),'p':((0,-5.35,2.55),(0,-1.05,1.50),36.2,860,1560)}
def go(mode,ori,test):
    HOT.clear();loc,tg,ln,Wd,Hh=CAM[ori];k=.5 if test else 1;reset(26 if test else 56,int(Wd*k),int(Hh*k),False);room(mode,ori);cam(loc,tg,ln);bpy.context.view_layer.update();out={}
    for n,pts in HOT.items():
        q=[world_to_camera_view(lib.S,lib.S.camera,Vector(p)) for p in pts];x0,x1,y0,y1=min(p.x for p in q),max(p.x for p in q),1-max(p.y for p in q),1-min(p.y for p in q);out[n]=[round(v*100,2) for v in(x0,y0,x1-x0,y1-y0)]
    os.makedirs('of',exist_ok=True);json.dump(out,open(f'of/hot_{ori}.json','w'));render(f'of/{"t_" if test else ""}{ori}_{mode}.png')
if __name__=='__main__':
    t='t' in sys.argv
    for a in sys.argv[1:]:
        if a!='t':o,m=a.split('_');go(m,o,t)
