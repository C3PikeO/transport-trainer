# app icon ideas, 1024 x 1024: python3 icons.py [names|all] [size], then icons_bg.py for backgrounds, glow and the contact sheet
from rig import *
import json
from bpy_extras.object_utils import world_to_camera_view as w2c
OUT='/tmp/br/i2';os.makedirs(OUT,exist_ok=True);SZ=int(sys.argv[2]) if len(sys.argv)>2 else 1024;SM=48 if SZ>700 else 24;GL={}
def day(e=2.7,w=.62,d=(-.6,-1,1.2)):sun(d,e);world('#d3e2f5',w)
def lamps(g,k):
    """where the headlights are in the picture, for the glow"""
    bpy.context.view_layer.update();c=lib.S.camera;o=[]
    for y in(-1.02,1.02):p=w2c(lib.S,c,g.matrix_world@Vector((.03,y,.93)));o.append([p.x,1-p.y])
    GL[k]=o
def person(x,y,rot=0,s=1.0):
    nv=mat('nv','#1d2740',.7);hv=mat('hv','#ff7a12',.6);rf=mat('rf','#eef3f8',.3,emit=.25);sk=mat('skn','#c98f68',.6);hat=mat('hat','#ffffff',.3,coat=.5);bt=mat('bt','#15181f',.7)
    def f():
        for q in(-1,1):
            cyl((q*.115,0,.46),.105,.80,nv,bev=.02,r2=.125);box((q*.115,-.04,.06),(.15,.30,.12),bt,.04)
        box((0,0,1.16),(.50,.29,.66),hv,.11,seg=5);box((0,0,1.02),(.515,.305,.065),rf,.02);box((0,0,1.20),(.515,.305,.065),rf,.02)
        for q in(-1,1):box((q*.14,0,1.36),(.06,.312,.30),rf,.015)
        cyl((0,0,1.54),.07,.12,sk);sph((0,0,1.70),.135,sk,(.95,1,1.1));sph((0,0,1.755),.165,hat,(1,1.08,.80));cyl((0,-.02,1.745),.185,.02,hat,(.05,0,0),40,.008);box((0,0,1.885),(.05,.24,.03),hat,.012)
        # left hand on the hip, right arm round a clipboard
        curve([(-.27,0,1.42),(-.47,.05,1.18),(-.28,-.06,.98)],.062,nv);curve([(.27,0,1.42),(.38,-.02,1.17),(.28,-.24,1.13)],.062,nv);box((.20,-.27,1.22),(.26,.02,.34),mat('cb','#ffffff',.5),.01,(.25,0,.2));sph((.28,-.26,1.12),.055,sk);sph((-.27,-.07,.98),.055,sk)
    n,_=newobjs(f);e=group(n);e.location=(x,y,0);e.rotation_euler=(0,0,rot);e.scale=(s,)*3;return e
def tree(x,y,s=1,c='#3c9a48'):
    def f():
        cyl((0,0,.6),.13,1.2,mat('bark','#7a5232',.8));
        for z,r in((1.35,1.0),(2.05,.78),(2.7,.52)):cyl((0,0,z),r,1.1,mat('lf'+c,c,.7),(0,0,0),7,r2=.05)
    n,_=newobjs(f);e=group(n);e.location=(x,y,0);e.scale=(s,)*3;return e
def depot(x,y,w=7,d=5,h=4.6,wall='#f3f6fa',roof='#1b2a4a',doors=2):
    wl=mat('wl',wall,.5);rf=mat('rf'+roof,roof,.4,coat=.3);yl=mat('yl','#ffb400',.4);sl=mat('sl','#c9d1dc',.5)
    box((x,y,h/2),(w,d,h),wl,.06);box((x,y,h+.12),(w+.4,d+.4,.5),rf,.06);box((x,y-d/2-.02,h-.45),(w,.06,.36),yl,.01)
    for i in range(doors):
        cx=x-w/2+w*(i+.5)/doors;box((cx,y-d/2-.02,1.65),(w/doors*.70,.08,3.3),mat('df','#1b2a4a',.5),.02);box((cx,y-d/2-.05,1.60),(w/doors*.62,.08,3.16),sl,.01)
        for k in range(8):box((cx,y-d/2-.10,.25+k*.40),(w/doors*.62,.02,.03),mat('dl','#9aa5b5',.6),0)
    for i in range(3):box((x-w*.28+i*w*.28,y-.2,h+.42),(w*.2,d*.45,.06),mat('sol','#123a7a',.15,coat=.8),.01,(.12,0,0))
def front(k='front',cab='#ffb400'):
    start(SZ,SZ,SM);g=rig(cab,'#1b2a4a',cab,tl=6);g.rotation_euler=(0,0,-P/2);day(2.2,.55,(-.5,-1,1.0));shadow();cam((0,-24,1.7),(0,0,2.20),190);lamps(g,k)
def roll():
    start(SZ,SZ,SM);g=rig('#e0301e','#dfe5ee','#e0301e',tl=4.2);g.rotation_euler=(0,0,-P/2+.58);g.location=(1.25,0,0);day(2.8,.6);shadow();c=cam((0,-22,1.1),(-.02,0,1.90),124);c.rotation_euler.rotate_axis('Z',-.06);lamps(g,'roll')
def yard():
    start(SZ,SZ,SM);day(2.9,.6,(-.75,-.8,1.25));gr=mat('gr','#79b84e',.8);so=mat('so','#7d5836',.9);ta=mat('ta','#474f5e',.85);wh=mat('wh','#ffffff',.6)
    box((0,0,-.35),(17,17,.68),gr,.12);box((0,0,-1.15),(16.8,16.8,1.0),so,.12);box((.4,-1.0,.0),(11.6,14.9,.06),ta,.02);box((6.4,0,.012),(3.6,17,.06),mat('rd','#39404d',.85),.02)
    for i in range(6):box((6.4,-7+i*2.8,.05),(.16,1.4,.01),wh,0)
    for i in range(4):box((-4.9+i*3.2,-2.0,.036),(.12,6.4,.01),mat('yl','#ffb400',.5),0)
    depot(-.6,5.6,10,4.6,4.4,doors=3)
    for x,c,t in((-3.3,'#ffb400','#1b2a4a'),(-.1,'#e0301e','#f4f6fa')):
        MAT.pop('cab',0);MAT.pop('tr',0);MAT.pop('ac',0);MAT.pop('strap',0);MAT.pop('strap'+t,0);g=rig(c,t,c,tl=4.4,plate='');g.rotation_euler=(0,0,-P/2);g.location=(x,-3.6,.03)
    MAT.pop('cab',0);MAT.pop('tr',0);MAT.pop('ac',0);MAT.pop('strap',0);g=rig('#1f6fe0','#f4f6fa','#1f6fe0',tl=5.4,plate='');g.rotation_euler=(0,0,-P/2);g.location=(5.6,-1.6,.03)
    person(2.6,-5.6,.5,1.25)
    for x,y,s in((-7.4,-5.5,1.0),(-7.5,-1.5,.8),(-7.3,6.6,1.1)):tree(x,y,s)
    cam((-21,-24,23),(-.1,-.2,-.2),66)
def tm():
    start(SZ,SZ,SM);g=rig('#ffb400','#1b2a4a','#ffb400',tl=6);g.rotation_euler=(0,0,-P/2+.16);g.location=(.75,2.0,0);day(2.3,.55,(-.8,-.7,1.0));person(-.98,-3.4,P+.35,1.42);shadow();cam((0,-19,1.5),(0,0,1.92),124);lamps(g,'tm')
def rise():
    start(SZ,SZ,SM);day(2.7,.6,(-.7,-1,1.25));X=[(-3.55,1.7,.9),(-1.75,1.7,1.9),(.05,1.7,3.0),(2.95,3.9,4.2)];cs=['#ffd257','#ffc02a','#ffab00','#f59a00']
    for i,(x,w,h) in enumerate(X):box((x,0,h/2),(w,3.0,h),mat(f's{i}',cs[i],.35,coat=.5),.09,seg=5)
    g=rig('#e0301e','#dfe5ee','#e0301e',tl=2.6);g.scale=(.74,)*3;g.rotation_euler=(0,0,-.10);g.location=(4.62,-.1,4.2)
    shadow();cam((7,-27,7.5),(.62,0,3.25),86)
def night():
    start(SZ,SZ,SM);k=[]
    for x,c,t in((-3.35,'#1f6fe0','#f4f6fa'),(0,'#ffb400','#1b2a4a'),(3.35,'#e0301e','#f4f6fa')):
        for q in('cab','tr','ac','strap'):MAT.pop(q,0)
        g=rig(c,t,c,tl=5,plate='');g.rotation_euler=(0,0,-P/2);g.location=(x,2.4 if x else -.8,0);k.append((g,))
    sun((-.5,-.9,1.1),1.5,.2,'#ffd9b0');world('#7f98d8',.42);shadow();cam((0,-26,2.6),(0,0,2.0),104);o=[]
    for (g,) in k:lamps(g,'night');o+=GL['night']
    GL['night']=o
if __name__=='__main__':
    for k in ('front,roll,yard,tm,rise,night' if len(sys.argv)<2 or sys.argv[1]=='all' else sys.argv[1]).split(','):
        globals()[k]();render(f'{OUT}/{k}.png')
        if k in GL:json.dump(GL[k],open(f'{OUT}/{k}.json','w'))
