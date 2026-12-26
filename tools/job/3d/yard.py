from truck import *
import lib,json
from bpy_extras.object_utils import world_to_camera_view
# bays: number -> (x,y,type). all parked nose to camera
BAY={'02':(-12.2,2,'a'),'03':(-8.2,2,'r'),'04':(-4.2,2,'a'),'05':(-.2,2,'a'),'07':(3.8,2,'a'),'08':(7.8,2,'a'),'09':(11.8,2,'r'),'11':(15.8,2,'a'),'12':(19.8,2,'r')}
def ground(mode):
    m=bpy.data.materials.new('wet');m.use_nodes=True;n=m.node_tree;b=n.nodes['Principled BSDF'];tc=n.nodes.new('ShaderNodeTexCoord')
    a=n.nodes.new('ShaderNodeTexNoise');a.inputs['Scale'].default_value=.22;a.inputs['Detail'].default_value=5;n.links.new(tc.outputs['Object'],a.inputs['Vector']);f=n.nodes.new('ShaderNodeTexNoise');f.inputs['Scale'].default_value=28;f.inputs['Detail'].default_value=4;n.links.new(tc.outputs['Object'],f.inputs['Vector'])
    r=n.nodes.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.44;r.color_ramp.elements[0].color=(.05,.05,.05,1);r.color_ramp.elements[1].position=.60;r.color_ramp.elements[1].color=(.55,.55,.55,1);n.links.new(a.outputs[0],r.inputs[0]);n.links.new(r.outputs[0],b.inputs['Roughness'])
    c=n.nodes.new('ShaderNodeMix');c.data_type='RGBA';c.inputs[6].default_value=hexc('#1d1f23');c.inputs[7].default_value=hexc('#3c3e42');n.links.new(r.outputs[0],c.inputs[0]);n.links.new(c.outputs[2],b.inputs['Base Color']);bp=n.nodes.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.12;bp.inputs['Distance'].default_value=.03;mu=n.nodes.new('ShaderNodeMath');mu.operation='MULTIPLY';n.links.new(f.outputs[0],mu.inputs[0]);n.links.new(r.outputs[0],mu.inputs[1]);n.links.new(mu.outputs[0],bp.inputs['Height']);n.links.new(bp.outputs[0],b.inputs['Normal'])
    bpy.ops.mesh.primitive_plane_add(size=260,location=(0,20,0));o=act();o.data.materials.append(m);o.name='ground';return o
def yard(mode,gate=True):
    night=mode=='night';dawn=mode=='dawn'
    ground(mode)
    ln=mat('line','#d8c24a' ,.6);wl=mat('wline','#cfd3d6',.6)
    for i in range(10):x=-14.2+i*4.0;box((x,6.5,.006),(.12,15,.012),wl,0)
    for k,(x,y,t) in BAY.items():text(k,(x,-3.4,.014),1.15,wl,(0,0,0),.001)
    # workshop at the back, big lit door
    clad=mat('clad','#5c6b76',.55,metal=.35,bump=('wave',9,.35));box((12,27,4.2),(22,9,8.4),clad,.05);box((12,22.4,8.5),(22.6,.6,.5),mat('trim','#ffcc00',.5),.04)
    glow=mat('door','#ffe0a8',.6,emit=(3.0 if night else 1.6 if dawn else .35),ecol='#ffc878')
    for x in(6.5,13.2):box((x,22.45,2.4),(5.2,.1,4.8),glow,.02);[box((x,22.38,.4+i*.5),(5.2,.04,.05),mat('sl','#8a7a5c',.6),0) for i in range(9)]
    text('WORKSHOP',(9.85,22.3,6.3),1.0,mat('sgw','#f6f7f9',.5,emit=.6 if night else 0),ext=.03)
    # office block and canteen on the left
    br=mat('brick','#7a4634',.85,var=.25);box((-14,28,3.6),(20,9,7.2),br,.04);box((-14,28,7.35),(20.6,9.6,.35),mat('roof','#2a2d33',.7),.03)
    for i in range(6):
        for z in(1.9,5.2):on=(i*7+int(z))%3!=0;box((-22+i*3.1,23.46,z),(1.6,.08,1.25),mat('won' if on else 'woff','#ffe8bd' if on else '#1b2430',.2,emit=(2.4 if night else 1.2 if dawn else .15) if on else 0,ecol='#ffd592'),.02)
    text('CANTEEN',(-9.6,23.4,3.55),.62,mat('sgw2','#ffcc00',.5,emit=.5 if night else 0),ext=.02)
    # fence, floodlight masts, trees, hills
    po=mat('post','#6d747b',.4,metal=.8)
    for i in range(34):x=-50+i*3;box((x,34,1.3),(.09,.09,2.6),po,0)
    for z in(.6,1.4,2.2,2.6):box((0,34,z),(102,.03,.03),po,0)
    fl=mat('flood','#ffffff',.2,emit=60 if night else 22 if dawn else 1.2,ecol='#ffd7a0')
    for x in(-20,2,24):
        tube((x,20.8,0),(x,20.8,11.5),.10,po);box((x,20.6,11.5),(1.5,.2,.12),po,.02)
        for s in(-.5,.5):box((x+s,20.4,11.35),(.5,.28,.22),fl,.03,(.5,0,0))
        if not mode=='day':spot((x,20.2,11.3),(x*.75,3,0),9500 if night else 2600,2.0,'#ffc98a',.25,.8)
    if not mode=='day':[spot((x,-24,11),(x*.8+2,4,1),(5200 if night else 1500),1.7,'#ffdcae',.5,.9) for x in(-12,3.5,20)]
    r=random.Random(5);tr=mat('tree','#1c2a20',.95,var=.4)
    for i in range(60):
        x=-70+i*2.4+r.uniform(-.8,.8);h=r.uniform(3,6.5);sph((x,44+r.uniform(-3,5),h*.45),h*.55,tr,(1,1,1.05),seg=12)
    hill=mat('hill','#2f3b46' if not mode=='day' else '#5e7466',1)
    for x,y,s_ in((-60,120,60),(10,140,75),(85,125,62)):sph((x,y,-50),s_,hill,(1.6,.5,.85),seg=40)
    # gatehouse and barrier on the right, bollards, skip, bins, pallets
    box((25.5,-1,1.5),(2.6,2.6,3.0),mat('gh','#e9ecef',.5),.05);box((25.5,-1,3.1),(3.0,3.0,.18),mat('roof','#2a2d33'),.03);box((24.6,-2.32,1.75),(1.6,.05,1.1),mat('won','#ffe8bd'),.02)
    wd=mat('pal','#a97c4a',.85)
    for i in range(6):box((21.6,14,.08+i*.15),(1.2,1.0,.05),wd,.005);[box((21.6+q,14,.14+i*.15),(.1,1.0,.09),wd,0) for q in(-.5,0,.5)] if i<5 else 0
    if night:world('#0a1222',1.0,'#0a1430','#2b3f6b');area((0,-40,30),(4,0,0),5200,30,'#5f86d6')
    elif dawn:world('#6b7ea8',.9,'#33507f','#f0a56a');area((-60,60,14),(0,0,0),26000,26,'#ffb27a')
    else:world('#c9d6e6',.95,'#8fb0d6','#e6edf4');area((-30,-20,45),(0,8,0),30000,18,'#fff3e0')
BASE={}
def put(k):
    x,y,t=BAY[k];new,_=newobjs(lambda:(artic if t=='a' else rigid)('#17418f' if k not in('04','09') else ('#8c2a2a' if k=='04' else '#17418f'),num=k,plate='MH '+k,lights=0));g=group(new);g.location=(x,y,0);return new
CAMS={'w':((3.2,-25.5,10.6),(3.8,5.5,2.0),27,1600,900)}
if __name__=='__main__':
    os.makedirs('yd',exist_ok=True);test='t' in sys.argv;sc=.4 if test else 1;meta={}
    T0=time.time()
    for mode in ([a for a in sys.argv[1:] if a!='t'] or ['night','dawn','day']):
        loc,tg,ln,W,H=CAMS['w'];reset(24 if test else 34,int(W*sc),int(H*sc),False);BASE.clear();yard(mode);cam(loc,tg,ln)
        T={k:put(k) for k in BAY} 
        if mode=='night' or not test:pass
        def vis(on):
            for k,L in T.items():
                for o in L:o.hide_render=k not in on
        if test:print('built',time.time()-T0,len(bpy.data.objects),flush=True);vis(BAY);render(f'yd/t_{mode}.png');continue
        vis([]);render(f'yd/{mode}.png')
        cm=lib.S.camera;R=lib.S.render;bpy.context.view_layer.update()
        for k,L in T.items():
            vis([k]);x,y,t=BAY[k];LL=13.9 if t=='a' else 8.3;P=[world_to_camera_view(lib.S,cm,Vector((x+a,y+b,c))) for a in(-1.7,1.7) for b in(-2.6,LL) for c in(0,4.4 if t=='a' else 4.0)]+[world_to_camera_view(lib.S,cm,Vector((x+a,y-8.5,0))) for a in(-1.9,1.9)]
            x0,x1=max(0,min(p.x for p in P)-.012),min(1,max(p.x for p in P)+.012);y0,y1=max(0,min(p.y for p in P)-.01),min(1,max(p.y for p in P)+.02)
            if x1<=x0:continue
            R.use_border=R.use_crop_to_border=True;R.border_min_x,R.border_max_x,R.border_min_y,R.border_max_y=x0,x1,y0,y1;render(f'yd/{mode}_{k}.png');meta[k]=[x0,1-y1,x1-x0,y1-y0]
        R.use_border=R.use_crop_to_border=False;json.dump(meta,open('yd/meta.json','w'))
