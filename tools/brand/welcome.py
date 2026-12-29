# pictures for the welcome screen (src/welcome.html): python3 welcome.py [lorry,props,traffic] [scale]. Then welcome_cut.py writes job/wel/* and src/welcome_man.json
# One straight-on (orthographic) camera from above, like the yard, so the page can slide the pieces along the road and lay the road itself with sums
from rig import *
import json
OUT='/tmp/br/w3';os.makedirs(OUT,exist_ok=True)
EL=math.radians(30);YAW=-P/2+math.radians(45);K=float(sys.argv[2]) if len(sys.argv)>2 else 1;PX=int(120*K);SM=40 if K>.7 else 20;FR=5
def ocam(cx,cz,w,h):
    c=cam((cx,-60*math.cos(EL),cz+60*math.sin(EL)),(cx,0,cz),50);c.data.type='ORTHO';c.data.ortho_scale=max(w,h);return c
def go(w,h):start(round(w*PX),round(h*PX),SM);sun((-.75,-.85,1.35),2.75,.12,'#fff0d2');world('#cfe0f7',.62)
proj=lambda v:(v[0],-(v[2]*math.cos(EL)+v[1]*math.sin(EL)))
F_=(math.cos(YAW),math.sin(YAW),0);S_=(math.sin(YAW),-math.cos(YAW),0)
TL=5.3
def lorry():
    w,h,cx,cz=12.6,10.0,-1.9,2.3;c=proj((cx,0,cz));at=lambda x,y,z:(lambda q:[q[0]-c[0]+w/2,q[1]-c[1]+h/2])(proj([F_[i]*x+S_[i]*y+(z if i==2 else 0) for i in range(3)]))
    json.dump({'w':w,'h':h,'fwd':proj(F_),'near':proj(S_),'up':math.cos(EL),'org':at(0,0,0),'side':at(-2.38-TL/2,1.28,2.68),'tl':TL,'lamp':[at(.06,1.0,.95),at(.06,-1.0,.95)]},open(f'{OUT}/geo.json','w'))
    for i in range(FR):go(w,h);g=rig('#ffb400','#d8dfe9','#ffb400',tl=TL,spin=2*P/10/FR*i);g.rotation_euler=(0,0,YAW);shadow();ocam(cx,cz,w,h);render(f'{OUT}/l{i}.png')
def tree(x,y,s=1,c='#3c9a48',n=7):
    def f():
        cyl((0,0,.6),.13,1.2,mat('bark','#7a5232',.8))
        for z,r in((1.35,1.0),(2.05,.78),(2.7,.52)):cyl((0,0,z),r,1.1,mat('lf'+c,c,.75),(0,0,z),n,r2=.05)
    q,_=newobjs(f);e=group(q);e.location=(x,y,0);e.scale=(s,)*3;return e
def oak(x,y,s=1,c='#5fae3e'):
    def f():
        cyl((0,0,.8),.16,1.6,mat('bark','#7a5232',.8))
        for a,b,z,r in((0,0,2.3,1.05),(.75,-.2,1.8,.72),(-.7,-.1,1.9,.75)):
            bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=2,radius=r);o=lib._obj(bm,(a,b,z),(a,b,z),mat('ok'+c,c,.8),False,'o')
    q,_=newobjs(f);e=group(q);e.location=(x,y,0);e.scale=(s,)*3;return e
def bush(x,y,s=1,c='#4f9d3a'):
    for a,b,r in((-.55,0,.5),(.1,-.1,.66),(.7,.1,.45)):bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=2,radius=r*s);lib._obj(bm,(x+a*s,y+b*s,r*.55*s),(a,b,0),mat('bs'+c,c,.8),False,'b')
def turned(f):q,_=newobjs(f);g=group([o for o in q if o.parent is None]);g.rotation_euler=(0,0,YAW);return g
def props():
    def one(n,w,h,f,cz,cx=0):go(w,h);M('#ffb400','#fff','#ffb400');f();shadow();ocam(cx,cz,w,h);render(f'{OUT}/p_{n}.png')
    one('pine',7,6.6,lambda:tree(0,0,1.45),1.6,.5);one('oak',7,6.6,lambda:oak(0,0,1.35),1.6,.5)
    one('wood',11,9,lambda:(tree(-2,0,1.5),tree(0,.9,1.8),oak(.4,-1.2,1.1),tree(2,.2,1.3,'#348a45')),1.6,.5)
    one('bush',4,2.8,lambda:bush(0,0,1.0),.4,.2)
    def lamp():
        def f():gm=mat('gm','#69758c',.4);cyl((0,0,3.2),.075,6.4,gm,r2=.05);tube((0,0,6.35),(0,-1.5,6.6),.045,gm);box((0,-1.75,6.58),(.26,.6,.09),gm,.03);cyl((0,0,.15),.16,.3,gm)
        turned(f)
    one('lamp',9,9.4,lamp,3.0,.5)
    def farm():
        def f():
            wl=mat('fw','#f3ead9',.7);rf=mat('fr','#c4523a',.6);dk=mat('fd','#5b3a29',.7);gl=mat('fg','#5a88b8',.3)
            for x,y,w,d,h,q in((0,0,6,4,2.9,1.7),(5.2,.9,4,5.6,3.4,1.5)):
                box((x,y,h/2),(w,d,h),wl if x==0 else mat('fb','#a5493a',.7),.03);bm=bmesh.new();a=.35;v=[bm.verts.new(p) for p in((-w/2-a,-d/2-a,0),(w/2+a,-d/2-a,0),(w/2+a,d/2+a,0),(-w/2-a,d/2+a,0),(-w/2-a,0,q),(w/2+a,0,q))] if w>d else [bm.verts.new(p) for p in((-w/2-a,-d/2-a,0),(w/2+a,-d/2-a,0),(w/2+a,d/2+a,0),(-w/2-a,d/2+a,0),(0,-d/2-a,q),(0,d/2+a,q))]
                [bm.faces.new([v[i] for i in t]) for t in(((0,1,5,4),(2,3,4,5),(0,4,3),(1,2,5),(0,3,2,1)) if w>d else ((0,4,5,3),(1,2,5,4),(0,1,4),(2,3,5),(0,3,2,1)))];lib._obj(bm,(x,y,h),(0,0,0),rf if x==0 else mat('fr2','#6d7787',.6),False,'r')
            for x in(-1.9,1.9):box((x,-2.02,1.7),(1.0,.06,1.0),gl,.01)
            box((0,-2.02,1.05),(1.0,.06,2.0),dk,.01);box((5.2,-1.92,1.4),(2.2,.06,2.7),dk,.01)
        turned(f)
    one('farm',19,14.5,farm,1.6,2)
    def depot():
        def f():
            wl=mat('wl','#eef2f7',.5);rf=mat('rf','#1f3c74',.45);yl=mat('yl','#ffb400',.4);box((0,0,-.02),(17,12,.06),mat('ap','#59626f',.85),.02)
            box((0,1.2,2.5),(14,7.5,5),wl,.05);box((0,1.2,5.1),(14.4,7.9,.45),rf,.05);box((0,-2.58,4.5),(14,.06,.4),yl,.01)
            for i in range(4):box((-5.1+i*3.4,-2.6,1.8),(2.6,.08,3.5),mat('sl','#b9c4d3',.5),.01);[box((-5.1+i*3.4,-2.66,.3+k*.42),(2.6,.02,.03),mat('dl','#8b97a8',.6),0) for k in range(9)]
            for i in range(4):box((-5+i*3.3,1.2,5.40),(2.3,4,.08),mat('sol','#16407e',.18,coat=.7),.01)
        g=turned(f);[MAT.pop(q,0) for q in('cab','tr','ac','strap')];g2=rig('#1f6fe0','#f4f6fa','#1f6fe0',tl=4,plate='');q=YAW-P/2;g2.scale=(.95,)*3;v=(-1.7,-6.0);g2.location=(v[0]*math.cos(YAW)-v[1]*math.sin(YAW),v[0]*math.sin(YAW)+v[1]*math.cos(YAW),0);g2.rotation_euler=(0,0,q)
    one('depot',25,17,depot,2.4,0)
    def sign():
        def f():
            gm=mat('gm','#8a94a6',.4)
            for y in(-1.5,1.5):cyl((0,y,1.5),.07,3.0,gm)
            box((0,0,3.2),(.10,4.4,1.9),mat('sg','#1756b8',.4),.03);box((.06,0,3.2),(.02,4.2,1.7),mat('w','#fff',.4),.02);box((.075,0,3.2),(.02,4.1,1.6),MAT['sg'],.02);text('YARD',(.10,.2,3.45),.72,MAT['w'],(P/2,0,P/2),.002,font='/tmp/br/rubik900.ttf');text('1 mile',(.10,.2,2.82),.46,MAT['w'],(P/2,0,P/2),.002,font='/tmp/br/rubik900.ttf')
        turned(f)
    one('sign',9,7.6,sign,1.8,.4)
    def bales():
        for x,y in((-1.6,0),(.2,.7),(1.7,-.5)):cyl((x,y,.62),.62,1.1,mat('bl','#dcb75a',.85),(P/2,0,.7),24,.03)
    one('bales',6,4,bales,.6,.3)
def traffic():
    def car(col,van):
        def f():
            c=mat('cr'+col,col,.3,coat=.6);b=mat('blk','#14171f',.4);g=mat('glass','#0e1a2e',.12,coat=.7)
            if van:box((0,0,1.25),(5.2,1.95,1.75),c,.16,seg=5);box((-1.98,0,1.62),(1.35,1.98,.62),g,.10);box((2.61,0,1.55),(.03,1.5,.55),g,.04)
            else:
                box((0,0,.66),(4.3,1.80,.56),c,.17,seg=5);box((0,0,.42),(4.1,1.74,.20),b,.05)
                def fr(z0,z1,a0,a1,b0,b1,w0,w1,m,bv): # a cabin with sloping glass: a = back to front at the bottom, b = at the top
                    bm=bmesh.new();v=[bm.verts.new(q) for q in((a0,-w0,z0),(a1,-w0,z0),(a1,w0,z0),(a0,w0,z0),(b0,-w1,z1),(b1,-w1,z1),(b1,w1,z1),(b0,w1,z1))];[bm.faces.new([v[i] for i in t]) for t in((0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7))];bmesh.ops.recalc_face_normals(bm,faces=bm.faces);o=lib._obj(bm,(0,0,0),(0,0,0),m,True,'c');q=o.modifiers.new('b','BEVEL');q.width=bv;q.segments=4;o.modifiers.new('w','WEIGHTED_NORMAL')
                fr(.88,1.40,-1.15,1.75,-.55,1.18,.80,.64,g,.07);fr(1.36,1.45,-.62,1.24,-.52,1.14,.66,.60,c,.04)
                for s in(-1,1):tube((-1.12,s*.79,.90),(-.56,s*.65,1.40),.035,c);tube((1.70,s*.79,.90),(1.18,s*.65,1.40),.045,c);tube((.30,s*.795,.90),(.32,s*.655,1.40),.035,c)
            L=2.62 if van else 2.16
            for s in(-1,1):box((L,s*.74,.95 if van else .85),(.05,.26,.34 if van else .14),MAT['redl'],.02);box((-L,s*.68,.85 if van else .75),(.05,.36,.16),MAT['led2'],.02)
            box((L,0,.55),(.05,.5,.12),mat('py','#ffd23a',.5),.01)
            for x in(-1.55 if van else -1.35,1.6 if van else 1.35):
                for s in(-1,1):cyl((x,s*.86,.34),.34,.24,b,(P/2,0,0),32,.03);cyl((x,s*.97,.34),.20,.05,MAT['rim'],(P/2,0,0),24,.01)
        return f
    for n,col,v in(('car','#d8342a',0),('van','#f5f7fa',1),('car2','#2f7fe0',0)):go(6.6,5);M('#ffb400','#fff','#ffb400');turned(car(col,v));shadow();ocam(.3,.6,6.6,5);render(f'{OUT}/v_{n}.png')
for k in(sys.argv[1] if len(sys.argv)>1 and sys.argv[1]!='all' else 'lorry,props,traffic').split(','):globals()[k]()
