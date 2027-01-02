# the lorry for the app icon and the welcome screen: idle-game look (clean shapes, strong colours) but real proportions and no face. Metres, front = +x
import sys,os,math
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../job/3d'))
import bpy,bmesh,lib
from mathutils import geometry
from lib import *
P=math.pi
def start(w,h,samples=64,transp=True):
    s=reset(samples,w,h,transp);s.view_settings.view_transform='Standard';s.view_settings.look='None';return s
def M(cab,trail,accent):
    mat('cab',cab,.30,coat=.7);mat('blk','#14171f',.42,coat=.15);mat('blk2','#262b36',.55);mat('glass','#0e1a2e',.10,coat=.8,spec=.7);mat('chr','#cfd6e0',.18,metal=.9);mat('steel','#8d96a5',.38,metal=.6)
    mat('tyre','#1b1d22',.8);mat('rim','#d9dee6',.28,metal=.55);mat('tr',trail,.42,coat=.3);mat('ac',accent,.32,coat=.5);mat('white','#ffffff',.4);mat('led','#ffffff',.1,emit=5,ecol='#fff6dc');mat('led2','#fffbe8',.1,emit=1.6,ecol='#ffefc0');mat('amb','#ff9d1a',.3,emit=1.6,ecol='#ff8a00');mat('redl','#ff2b22',.3,emit=.7)
LV=[(.44,-.05,1.20,.26),(.60,.0,1.245,.30),(1.05,.0,1.25,.32),(1.60,-.015,1.25,.32),(2.02,-.05,1.25,.32),(2.5,-.15,1.235,.32),(3.02,-.29,1.20,.33),(3.26,-.40,1.15,.34),(3.40,-.58,1.05,.34),(3.46,-.86,.86,.30)]
def lev(z):
    z=max(LV[0][0],min(LV[-1][0],z))
    for a,b in zip(LV,LV[1:]):
        if z<=b[0]:t=(z-a[0])/(b[0]-a[0]);return[a[i]+(b[i]-a[i])*t for i in(1,2,3)]
BOW=.10;BACK=-2.15
def pt(s,z):
    """a point on the cab's skin: s = metres round from the middle of the front, z = height"""
    fx,hw,r=lev(z);g=1 if s>=0 else -1;s=abs(s);F=hw-r;A=r*P/2;b=lambda y:fx-BOW*(y/hw)**2
    if s<=F:return Vector((b(s),g*s,z))
    x0=b(F)-r;s-=F
    if s<=A:a=s/r;return Vector((x0+r*math.cos(a),g*(F+r*math.sin(a)),z))
    return Vector((x0-(s-A),g*hw,z))
def nrm(s,z):
    a=pt(s+.01,z)-pt(s-.01,z);b=pt(s,z+.01)-pt(s,z-.01);n=a.cross(b);n.normalize();return n if n.dot(pt(s,z)-Vector((-1.1,0,2)))>0 else -n
def sx(x,z):# s of the side at a given x
    fx,hw,r=lev(z);F=hw-r;return F+r*P/2+(fx-BOW*(F/hw)**2-r-x)
def rnd(poly,r,n=6):
    o=[];L=len(poly)
    for i in range(L):
        p=Vector(poly[i]);a=Vector(poly[i-1])-p;b=Vector(poly[(i+1)%L])-p;q=min(r,a.length*.48,b.length*.48);u=p+a.normalized()*q;v=p+b.normalized()*q
        for k in range(n+1):t=k/n;o.append((u*(1-t)**2+p*2*t*(1-t)+v*t*t))
    return o
def patch(poly,off,th,m,r=.05,step=.07,bev=.012,mirror=False,name='p'):
    """a panel that follows the skin of the cab: poly = [(s,z)...], off = how proud it stands, th = thickness"""
    R=[]
    for g in((1,-1) if mirror else (1,)):
        O=rnd([(s*g,z) for s,z in poly],r);xs=[p.x for p in O];zs=[p.y for p in O];pts=list(O);edg=[(i,(i+1)%len(O)) for i in range(len(O))]
        def ins(x,y):
            c=False
            for i in range(len(O)):
                a,b=O[i],O[i-1]
                if (a.y>y)!=(b.y>y) and x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x:c=not c
            return c
        x=min(xs)+step/2
        while x<max(xs):
            y=min(zs)+step/2
            while y<max(zs):
                if ins(x,y) and min((Vector((x,y))-q).length for q in O)>step*.45:pts.append(Vector((x,y)))
                y+=step
            x+=step
        V,_,F,*_=geometry.delaunay_2d_cdt(pts,edg,[],1,1e-5);bm=bmesh.new();lo=[];hi=[]
        for v in V:p=pt(v.x,v.y);n=nrm(v.x,v.y);lo.append(bm.verts.new(p+n*(off-.03)));hi.append(bm.verts.new(p+n*(off+th)))
        for f in F:
            for S_,q in((hi,f),(lo,f[::-1])):
                try:bm.faces.new([S_[i] for i in q])
                except ValueError:pass
        b=[e for e in bm.edges if len(e.link_faces)==1 and e.verts[0] in set(hi)]
        ix={v:i for i,v in enumerate(hi)}
        for e in b:
            i,j=ix[e.verts[0]],ix[e.verts[1]]
            try:bm.faces.new((hi[i],hi[j],lo[j],lo[i]))
            except ValueError:pass
        bmesh.ops.recalc_face_normals(bm,faces=bm.faces);o=lib._obj(bm,(0,0,0),(0,0,0),m,True,name)
        if bev:q=o.modifiers.new('b','BEVEL');q.width=bev;q.segments=3;q.limit_method='ANGLE';q.angle_limit=.9
        o.modifiers.new('w','WEIGHTED_NORMAL').keep_sharp=True;R.append(o)
    return R
def skin(m):
    bm=bmesh.new();Z=[]
    for a,b in zip(LV,LV[1:]):
        n=max(2,int((b[0]-a[0])/.06));Z+=[a[0]+(b[0]-a[0])*i/n for i in range(n)]
    Z.append(LV[-1][0]);rows=[]
    for z in Z:
        fx,hw,r=lev(z);F=hw-r;A=r*P/2;ss=[F*i/8 for i in range(8)]+[F+A*i/10 for i in range(11)];sd=sx(BACK,z);ss+=[F+A+(sd-F-A)*i/6 for i in range(1,7)]
        rows.append([bm.verts.new(pt(-s,z)) for s in ss[:0:-1]]+[bm.verts.new(pt(s,z)) for s in ss])
    n=len(rows[0])
    for a,b in zip(rows,rows[1:]):
        for i in range(n):bm.faces.new((a[i],a[(i+1)%n],b[(i+1)%n],b[i]))
    bm.faces.new(rows[-1]);bm.faces.new(rows[0][::-1]);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);o=lib._obj(bm,(0,0,0),(0,0,0),m,True,'cab')
    o.modifiers.new('w','WEIGHTED_NORMAL').keep_sharp=True;return o
def wheel(x,y,r=.52,w=.34,spin=0):
    s=1 if y>0 else -1
    def f():
        cyl((0,0,0),r,w,MAT['tyre'],(P/2,0,0),72,.055);cyl((0,s*(w*.5-.03),0),r*.62,.08,MAT['rim'],(P/2,0,0),56,.02);cyl((0,s*(w*.5-.005),0),r*.50,.06,MAT['blk2'],(P/2,0,0),48,.01)
        cyl((0,s*(w*.5+.02),0),r*.24,.12,MAT['rim'],(P/2,0,0),36,.025)
        for k in range(10):a=2*P*k/10;box((math.cos(a)*r*.38,s*(w*.5+.012),math.sin(a)*r*.38),(r*.30,.05,.055),MAT['rim'],.012,(0,-a,0))
    n,_=newobjs(f);e=group(n);e.location=(x,y,r);e.rotation_euler=(0,spin,0);return e
def rig(cab='#ffb400',trail='#1b2a4a',accent='#ffb400',tl=7.0,spin=0,lights=1,name='',plate='B055 TM',roof=1):
    M(cab,trail,accent)
    if not lights:
        for k in('led','led2','amb'):MAT[k].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=.12
    def f():
        C,B,B2=MAT['cab'],MAT['blk'],MAT['blk2'];body=skin(C)
        # the wheel arches are cut out of the cab. The cutters go away again once they've been used
        lin=mat('liner','#0c0d10',.95);body.data.materials.append(lin);cu=[cyl((-1.18,s*1.18,.54),.66,.86,lin,(P/2,0,0),72,0) for s in(-1,1)]
        for c in cu:q=body.modifiers.new('cut','BOOLEAN');q.object=c;q.solver='EXACT';q.operation='DIFFERENCE';q.material_mode='TRANSFER'
        bpy.context.view_layer.update();me=bpy.data.meshes.new_from_object(body.evaluated_get(bpy.context.evaluated_depsgraph_get()));body.modifiers.clear();body.data=me
        for c in cu:bpy.data.objects.remove(c,do_unlink=True)
        # windscreen, black band above and below it, wipers
        patch([(-1.18,2.06),(1.18,2.06),(1.12,3.10),(-1.12,3.10)],.004,.012,B,.12)
        patch([(-1.10,2.15),(1.10,2.15),(1.05,3.00),(-1.05,3.00)],.014,.012,MAT['glass'],.10)
        for y in(-.45,.40):patch([(y-.02,2.12),(y+.02,2.12),(y+.47,2.52),(y+.43,2.54)],.03,.02,B,.005,.05,0)
        # sun visor
        patch([(-1.20,3.02),(1.20,3.02),(1.16,3.24),(-1.16,3.24)],.10,.035,B,.05)
        # grille: one tall black shield with bars, a coloured blade each side
        patch([(-.86,1.16),(.86,1.16),(.96,1.96),(-.96,1.96)],.004,.014,B,.08)
        for i in range(6):
            z=1.27+i*.118;w=.76+.085*(z-1.16)/.8;patch([(-w,z),(w,z),(w+.008,z+.052),(-w-.008,z+.052)],.018,.03,B2 if i%2 else MAT['steel'],.02,.08,.008)
        patch([(-.30,1.90),(.30,1.90),(.32,2.02),(-.32,2.02)],.03,.02,MAT['chr'],.03)
        # lights: slim LED strip over a dark housing with two lenses
        patch([(.62,.74),(1.36,.80),(1.40,1.14),(.76,1.06)],.010,.02,B,.06,mirror=True)
        patch([(.80,1.055),(1.36,1.125),(1.365,1.085),(.81,1.012)],.030,.018,MAT['led'],.015,.05,.004,True)
        patch([(1.325,.86),(1.365,.865),(1.365,1.10),(1.325,1.095)],.030,.018,MAT['led'],.012,.05,.004,True)
        for a in(.84,1.06,):
            for g in(-1,1):p=pt(g*a,.92);n=nrm(g*a,.92);q=n.to_track_quat('Z','Y').to_euler();cyl(p+n*.035,.085,.05,MAT['chr'],q,40,.012);cyl(p+n*.055,.068,.03,MAT['led2'],q,40,.01)
        patch([(1.20,.84),(1.28,.85),(1.28,.99),(1.20,.98)],.028,.018,MAT['amb'],.015,.05,.004,True)
        # bumper: dark lower half, fog lights, number plate, step
        patch([(-1.42,.46),(1.42,.46),(1.42,.70),(.62,.66),(.46,.84),(-.46,.84),(-.62,.66),(-1.42,.70)],.012,.03,B,.05)
        patch([(-.40,.50),(.40,.50),(.44,.60),(-.44,.60)],.04,.02,B2,.02)
        patch([(-.27,.90),(.27,.90),(.27,1.03),(-.27,1.03)],.012,.016,mat('plate','#fbfaf2',.5),.012)
        if plate:text(plate,(pt(0,.965).x+.034,0,.963),.098,B,(P/2,0,P/2),.002)
        for g in(-1,1):p=pt(g*.92,.57);n=nrm(g*.92,.57);q=n.to_track_quat('Z','Y').to_euler();cyl(p+n*.05,.055,.03,MAT['led2'],q,32,.008)
        # sides: window, door lines, handle, black sill, steps
        X=lambda x,z:sx(x,z)
        patch([(X(-.62,2.10),2.10),(X(-1.62,2.10),2.10),(X(-1.62,2.92),2.92),(X(-.86,2.92),2.92)],.004,.012,MAT['glass'],.07,mirror=True)
        for x in(-.50,-1.74):patch([(X(x,.98),.98),(X(x-.018,.98),.98),(X(x-.018,2.98),2.98),(X(x,2.98),2.98)],-.012,.0145,B,.002,.09,0,True)
        patch([(X(-.50,.98),.98),(X(-.60,.98),.98),(X(-.60,.965),.965),(X(-.50,.965),.965)],-.012,.0145,B,.002,.09,0,True)
        patch([(X(-1.40,1.90),1.90),(X(-1.64,1.90),1.90),(X(-1.64,1.96),1.96),(X(-1.40,1.96),1.96)],.02,.03,B,.02,.05,.01,True)
        # roof fairing in body colour, lamp bar
        if roof:
            bm=bmesh.new();pr=[(-.95,3.40),(-1.30,3.86),(-1.72,4.02),(-2.12,4.04),(-2.12,3.36)];hw=[1.02,1.10,1.16,1.18,1.20]
            L_=[bm.verts.new((x,-w,z)) for (x,z),w in zip(pr,hw)];R_=[bm.verts.new((x,w,z)) for (x,z),w in zip(pr,hw)]
            for i in range(5):bm.faces.new((L_[i],L_[(i+1)%5],R_[(i+1)%5],R_[i]))
            bm.faces.new(L_[::-1]);bm.faces.new(R_);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);o=lib._obj(bm,(0,0,0),(0,0,0),C,True,'fair');q=o.modifiers.new('b','BEVEL');q.width=.10;q.segments=6;q.limit_method='ANGLE';q.angle_limit=.3;o.modifiers.new('w','WEIGHTED_NORMAL').keep_sharp=True
        for y in(-.72,-.36,.36,.72):cyl((-.74,y,3.60),.095,.10,B,(0,P/2,0),36,.02);cyl((-.682,y,3.60),.078,.02,MAT['led2'],(0,P/2,0),36,.005)
        box((-.80,0,3.49),(.06,1.9,.05),MAT['steel'],.02)
        for y in(-.9,.9):box((-.62,y*1.04,3.42),(.09,.10,.05),MAT['amb'],.015)
        # mirrors
        for s in(-1,1):
            box((-.10,s*1.44,2.62),(.15,.20,.62),B,.05,seg=4);box((-.185,s*1.44,2.62),(.01,.15,.52),MAT['chr'],.02);tube((-.30,s*1.18,2.96),(-.10,s*1.42,2.90),.028,B);tube((-.24,s*1.20,2.24),(-.10,s*1.42,2.32),.028,B)
        # chassis, tank, side skirts, arches
        box((-2.9,0,.78),(4.6,.95,.26),B,.04);box((-.92,0,.72),(1.7,1.9,.5),B,.05)
        for s in(-1,1):
            cyl((-2.55,s*.86,.72),.33,1.05,MAT['steel'],(0,P/2,0),48,.05);[cyl((x,s*.86,.72),.336,.05,B,(0,P/2,0),48,.01) for x in(-2.28,-2.82)]
            box((-3.75,s*1.02,1.10),(1.30,.52,.06),B,.025)
            patch([(X(-.30,.52),.52),(X(-.56,.52),.52),(X(-.70,.98),.98),(X(-.30,.98),.98)],-.02,.028,C,.03,mirror=False) if 0 else None
            # front wheel arch: a lip round a real opening, so you see the wheel
            curve([(-1.18+math.cos(a)*.66,s*1.252,.54+math.sin(a)*.66) for a in[P*(-.04+1.08*i/22) for i in range(23)]],.035,B)
        # trailer
        if tl:
            x1=-2.38;xc=x1-tl/2;box((xc,0,2.62),(tl,2.52,2.76),MAT['tr'],.05,seg=4);box((xc,0,1.20),(tl,2.46,.14),B,.03);box((xc,0,1.34),(tl+.02,2.545,.13),MAT['ac'],.02);box((xc,0,3.98),(tl+.03,2.56,.10),MAT['steel'],.03)
            for s in(-1,1):
                for x in(x1-.03,x1-tl+.03):box((x,s*1.262,2.62),(.09,.03,2.70),MAT['steel'],.01)
                n=max(2,round(tl/1.15))
                for i in range(1,n):box((x1-tl*i/n,s*1.264,2.66),(.035,.012,2.5),mat('strap',trail,.6),.004)
                for i in range(n):box((x1-tl*(i+.5)/n,s*1.27,1.205),(.12,.03,.05),MAT['amb'],.01)
                if tl>4.5:box((xc+.3,s*1.17,.80),(tl*.30,.05,.52),B2,.02)
                if name:text(name,(xc-.05,s*1.268,2.70),1.05,mat('sig','#ffffff',.4),(P/2,0,0 if s<0 else P),.003,font='/tmp/br/rubik900.ttf')
            box((x1-tl-.02,0,.95),(.10,2.3,.14),MAT['redl'],.03)
    n,_=newobjs(f);W=[wheel(-1.18,s*1.04,spin=spin) for s in(-1,1)]+[wheel(-3.75,s*1.02,w=.46,spin=spin) for s in(-1,1)]
    if tl:W+=[wheel(-2.38-tl+d,s*1.04,.49,.36,spin) for d in((1.0,2.25,3.5) if tl>7.5 else (1.0,2.2) if tl>5 else ()) for s in(-1,1)]
    return group(n+W)
def sun(d,e=3.2,ang=.2,col='#fff4dc'):
    l=bpy.data.lights.new('sun','SUN');l.energy=e;l.angle=ang;l.color=hexc(col)[:3];o=bpy.data.objects.new('sun',l);o.rotation_euler=(-Vector(d)).to_track_quat('-Z','Y').to_euler();lib.S.collection.objects.link(o);return o
def shadow(z=0,s=80):
    o=box((0,0,z-.05),(s,s,.1),mat('sh','#ffffff'),0);o.is_shadow_catcher=True;return o
def hdr(f,st=1,rot=0):
    w=bpy.data.worlds.new('w');lib.S.world=w;w.use_nodes=True;n=w.node_tree;bg=n.nodes.get('Background') or n.nodes.new('ShaderNodeBackground');t=n.nodes.new('ShaderNodeTexEnvironment');t.image=bpy.data.images.load('/tmp/br/hdr/'+f);mp=n.nodes.new('ShaderNodeMapping');c=n.nodes.new('ShaderNodeTexCoord');mp.inputs['Rotation'].default_value=(0,0,rot);n.links.new(c.outputs['Generated'],mp.inputs[0]);n.links.new(mp.outputs[0],t.inputs[0]);n.links.new(t.outputs[0],bg.inputs[0]);bg.inputs[1].default_value=st
