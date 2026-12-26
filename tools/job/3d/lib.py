import bpy,math,random,sys,os,time
from mathutils import Vector,Matrix
S=None
MAT={}
FONT={}
def reset(engine_samples=48,w=480,h=600,transp=True):
    global S
    q=float(os.environ.get('Q','1'));w,h=int(w*q),int(h*q);engine_samples=int(engine_samples*(1 if q==1 else .35))
    bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
    S.render.engine='CYCLES';S.cycles.samples=engine_samples;S.cycles.use_denoising=True;S.cycles.use_adaptive_sampling=True;S.cycles.adaptive_threshold=.03
    S.cycles.max_bounces=6;S.cycles.diffuse_bounces=3;S.cycles.glossy_bounces=3;S.cycles.transmission_bounces=4;S.cycles.caustics_reflective=False;S.cycles.caustics_refractive=False
    S.render.resolution_x=w;S.render.resolution_y=h;S.render.film_transparent=transp;S.render.threads_mode='FIXED';S.render.threads=2;S.render.use_persistent_data=True
    S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast'
    S.render.image_settings.file_format='PNG';S.render.image_settings.color_mode='RGBA' if transp else 'RGB'
    MAT.clear();FONT.clear();return S
def hexc(h):
    h=h.lstrip('#');h=''.join(x*2 for x in h) if len(h)==3 else h;c=[int(h[i:i+2],16)/255 for i in (0,2,4)];return tuple(((x+.055)/1.055)**2.4 if x>.04045 else x/12.92 for x in c)+(1,)
def mat(name,col='#888888',rough=.5,metal=0,sss=0,emit=0,ecol=None,coat=0,bump=None,alpha=1,trans=0,spec=.5,var=0):
    if name in MAT:return MAT[name]
    m=bpy.data.materials.new(name);m.use_nodes=True;n=m.node_tree;b=n.nodes.get('Principled BSDF');c=hexc(col) if isinstance(col,str) else col
    b.inputs['Base Color'].default_value=c;b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Specular IOR Level'].default_value=spec
    if sss:b.inputs['Subsurface Weight'].default_value=sss;b.inputs['Subsurface Radius'].default_value=(.09,.035,.02);b.inputs['Subsurface Scale'].default_value=.12
    if emit:b.inputs['Emission Color'].default_value=hexc(ecol or col);b.inputs['Emission Strength'].default_value=emit
    if coat:b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.15
    if trans:b.inputs['Transmission Weight'].default_value=trans
    if alpha<1:b.inputs['Alpha'].default_value=alpha
    if var:
        t=n.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=6;t.inputs['Detail'].default_value=6;co=n.nodes.new('ShaderNodeTexCoord');n.links.new(co.outputs['Object'],t.inputs['Vector'])
        h=n.nodes.new('ShaderNodeHueSaturation');h.inputs['Color'].default_value=c;mr=n.nodes.new('ShaderNodeMapRange');mr.inputs['To Min'].default_value=1-var;mr.inputs['To Max'].default_value=1+var;n.links.new(t.outputs[0],mr.inputs['Value']);n.links.new(mr.outputs[0],h.inputs['Value']);n.links.new(h.outputs[0],b.inputs['Base Color'])
    if bump:
        kind,sc,st=bump
        t=n.nodes.new('ShaderNodeTexNoise' if kind=='noise' else 'ShaderNodeTexWave');t.inputs['Scale'].default_value=sc
        if kind=='wave':t.inputs['Distortion'].default_value=3;t.inputs['Detail'].default_value=2
        co=n.nodes.new('ShaderNodeTexCoord');n.links.new(co.outputs['Object'],t.inputs['Vector'])
        bp=n.nodes.new('ShaderNodeBump');bp.inputs['Strength'].default_value=st;bp.inputs['Distance'].default_value=.02;n.links.new(t.outputs[0],bp.inputs['Height']);n.links.new(bp.outputs[0],b.inputs['Normal'])
    MAT[name]=m;return m
def _fin(o,m,smooth=True,name=None):
    if m:o.data.materials.append(m)
    if smooth and hasattr(o.data,'polygons'):
        for p in o.data.polygons:p.use_smooth=True
    if name:o.name=name
    return o
def act():return bpy.context.active_object
import bmesh
def _obj(bm,c,rot,m,smooth,name):
    me=bpy.data.meshes.new('m');bm.to_mesh(me);bm.free();o=bpy.data.objects.new(name or 'o',me);o.location=c;o.rotation_euler=rot;S.collection.objects.link(o)
    if m:me.materials.append(m)
    if smooth:me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    return o
def box(c,s,m,bev=.01,rot=(0,0,0),seg=3,name=None):
    bm=bmesh.new();bmesh.ops.create_cube(bm,size=1)
    for v in bm.verts:v.co=Vector((v.co.x*s[0],v.co.y*s[1],v.co.z*s[2]))
    o=_obj(bm,c,rot,m,bool(bev),name)
    if bev:
        b=o.modifiers.new('b','BEVEL');b.width=min(bev,min(s)*.49);b.segments=seg;b.limit_method='ANGLE';w=o.modifiers.new('w','WEIGHTED_NORMAL');w.keep_sharp=True
    return o
def cyl(c,r,h,m,rot=(0,0,0),v=48,bev=0,r2=None,name=None):
    bm=bmesh.new();bmesh.ops.create_cone(bm,cap_ends=True,radius1=r,radius2=r if r2 is None else r2,depth=h,segments=v);o=_obj(bm,c,rot,m,True,name)
    if bev:b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=3;b.limit_method='ANGLE'
    o.modifiers.new('w','WEIGHTED_NORMAL').keep_sharp=True
    return o
def tube(a,b,r,m,v=20,name=None):
    a,b=Vector(a),Vector(b);d=b-a;return cyl((a+b)/2,r,d.length,m,d.to_track_quat('Z','Y').to_euler(),v,name=name)
def sph(c,r,m,s=(1,1,1),rot=(0,0,0),seg=48,name=None):
    bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=seg,v_segments=seg//2,radius=r);o=_obj(bm,c,rot,m,True,name);o.scale=s;return o
def torus(c,R,r,m,rot=(0,0,0),name=None):
    bm=bmesh.new();A,B=64,16;V_=[[bm.verts.new(((R+r*math.cos(2*math.pi*j/B))*math.cos(2*math.pi*i/A),(R+r*math.cos(2*math.pi*j/B))*math.sin(2*math.pi*i/A),r*math.sin(2*math.pi*j/B))) for j in range(B)] for i in range(A)]
    for i in range(A):
        for j in range(B):bm.faces.new((V_[i][j],V_[(i+1)%A][j],V_[(i+1)%A][(j+1)%B],V_[i][(j+1)%B]))
    return _obj(bm,c,rot,m,True,name)
def curve(pts,r,m,name=None,cyc=False,taper=None):
    cu=bpy.data.curves.new('c','CURVE');cu.dimensions='3D';cu.bevel_depth=r;cu.bevel_resolution=6;cu.use_fill_caps=True;sp=cu.splines.new('BEZIER');sp.bezier_points.add(len(pts)-1);sp.use_cyclic_u=cyc
    for i,(p,q) in enumerate(zip(sp.bezier_points,pts)):
        p.co=q;p.handle_left_type=p.handle_right_type='AUTO'
        if taper:p.radius=taper[i]
    o=bpy.data.objects.new(name or 'c',cu);S.collection.objects.link(o);cu.materials.append(m);return o
def text(s,c,size,m,rot=(math.pi/2,0,0),ext=.002,align='CENTER',font='/usr/share/fonts/opentype/inter/InterDisplay-Black.otf',name=None,bold=True):
    cu=bpy.data.curves.new('t','FONT');cu.body=s;cu.size=size;cu.extrude=ext;cu.align_x=align;cu.align_y='CENTER'
    if os.path.exists(font):
        if font not in FONT:FONT[font]=bpy.data.fonts.load(font)
        cu.font=FONT[font]
    o=bpy.data.objects.new(name or 't',cu);o.location=c;o.rotation_euler=rot;S.collection.objects.link(o);cu.materials.append(m);return o
def area(loc,tgt,e,size,col='#ffffff',sy=None):
    l=bpy.data.lights.new('a','AREA');l.energy=e;l.size=size;l.color=hexc(col)[:3]
    if sy:l.shape='RECTANGLE';l.size_y=sy
    o=bpy.data.objects.new('a',l);o.location=loc;o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler();S.collection.objects.link(o);return o
def spot(loc,tgt,e,ang,col='#ffffff',r=.05,blend=.5):
    l=bpy.data.lights.new('s','SPOT');l.energy=e;l.spot_size=ang;l.spot_blend=blend;l.color=hexc(col)[:3];l.shadow_soft_size=r
    o=bpy.data.objects.new('s',l);o.location=loc;o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler();S.collection.objects.link(o);return o
def point(loc,e,col='#ffffff',r=.05):
    l=bpy.data.lights.new('p','POINT');l.energy=e;l.color=hexc(col)[:3];l.shadow_soft_size=r;o=bpy.data.objects.new('p',l);o.location=loc;S.collection.objects.link(o);return o
def world(col,st=1,top=None,hor=None):
    w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;n=w.node_tree;bg=n.nodes.get('Background') or n.nodes.new('ShaderNodeBackground');bg.inputs[1].default_value=st
    if top:
        tc=n.nodes.new('ShaderNodeTexCoord');sx=n.nodes.new('ShaderNodeSeparateXYZ');n.links.new(tc.outputs['Generated'],sx.inputs[0]);r=n.nodes.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.48;r.color_ramp.elements[0].color=hexc(hor);r.color_ramp.elements[1].position=.95;r.color_ramp.elements[1].color=hexc(top)
        mp=n.nodes.new('ShaderNodeMapRange');mp.inputs['From Min'].default_value=-1;n.links.new(sx.outputs[2],mp.inputs[0]);n.links.new(mp.outputs[0],r.inputs[0]);n.links.new(r.outputs[0],bg.inputs[0])
    else:bg.inputs[0].default_value=hexc(col)
def cam(loc,tgt,lens=50,dof=None,fstop=2.8,shift=(0,0)):
    c=bpy.data.cameras.new('c');c.lens=lens;o=bpy.data.objects.new('c',c);o.location=loc;o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler();S.collection.objects.link(o);S.camera=o;c.shift_x,c.shift_y=shift
    if dof:c.dof.use_dof=True;c.dof.focus_distance=dof;c.dof.aperture_fstop=fstop
    return o
def render(path,**k):
    for a,b in k.items():setattr(S.cycles,a,b)
    t=time.time();S.render.filepath=path;sys.stdout.flush();fd=os.dup(1);dn=os.open(os.devnull,os.O_WRONLY);os.dup2(dn,1);bpy.ops.render.render(write_still=True);os.dup2(fd,1);os.close(fd);os.close(dn);print(os.path.basename(path),round(time.time()-t,1),flush=True)
def group(objs):
    e=bpy.data.objects.new('g',None);S.collection.objects.link(e)
    for o in objs:o.parent=e
    return e
def newobjs(f,*a,**k):
    b=set(bpy.data.objects);r=f(*a,**k);return [o for o in bpy.data.objects if o not in b],r
