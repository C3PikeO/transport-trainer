from lib import *
import lib
# stylised people: big friendly heads, real workwear. front is -Y
C={
 'priya':dict(skin='#b67a52',hair='#1b1413',hs='bob',brow='#1b1413',top='jumper',tc='#2f7f86',lash=1,lip='#a34b46',ear=0,lan=1),
 'clive':dict(skin='#e8b295',hair='#c9c6c0',hs='swept',brow='#a9a39a',top='gilet',tc='#22304d',tc2='#e9eef6',wide=1.06,jowl=1),
 'ron':dict(skin='#dfa184',hair='#b8b2a8',hs='flatcap',brow='#c5bfb4',top='hivis',tc='#ffd400',tache='#cfc9be',wide=1.05,jowl=1,nose=1.25),
 'gary':dict(skin='#e2a98b',hair='#4a3527',hs='bald',brow='#4a3527',top='hivis',tc='#ff7a1a',beard='#5b3f2d',wide=1.14,jowl=1,nose=1.12),
 'dean':dict(skin='#f1c4a8',hair='#b8562a',hs='short',brow='#a34c26',top='hivis',tc='#ffd400',freck=1,wide=.96),
 'marek':dict(skin='#e6b497',hair='#3b2c22',hs='beanie',brow='#3b2c22',top='hivis',tc='#ff7a1a',stub='#6b5748',wide=1.0,capc='#35506b'),
 'shaz':dict(skin='#efc0a4',hair='#e3bd6c',hs='bun',brow='#a9803f',top='hivis',tc='#ffd400',lash=1,lip='#c2545a',ear=1),
 'bev':dict(skin='#e9b89b',hair='#8f8f95',hs='crop',brow='#77747a',top='hivis',tc='#ff7a1a',glasses='#b3263a',lash=1,lip='#b05a57'),
 'kyle':dict(skin='#ecbb9e',hair='#6a4a30',hs='cap',brow='#5d4029',top='hivis',tc='#ffd400',capc='#c4313a',wide=.95,young=1),
 'imran':dict(skin='#a87048',hair='#17110f',hs='short',brow='#17110f',top='hivis',tc='#ff7a1a',beard='#1d1512',wide=1.0),
 'mick':dict(skin='#d99b7d',hair='#6f6a66',hs='short',brow='#5c5652',top='overall',tc='#2b4a78',beard='#807b77',wide=1.04,nose=1.1,smudge=1),
 'helen':dict(skin='#7a4c34',hair='#140e0d',hs='afro',brow='#140e0d',top='jumper',tc='#7b3f8c',lash=1,lip='#8a3e43',headset=1),
 'tc':dict(skin='#e6bba0',hair='#8c8886',hs='bob',brow='#6f6a68',top='jumper',tc='#1c2742',glasses='#17181c',lash=1,lip='#a8524e',ear=0),
 'tyler':dict(skin='#f0c3a6',hair='#d9b36a',hs='short',brow='#a88645',top='jumper',tc='#3f8f63',freck=1,wide=.95,young=1),
 'colin':dict(skin='#dba98c',hair='#75685c',hs='swept',brow='#5f544a',top='jumper',tc='#6d5a44',tache='#75685c',glasses='#6b4a2a',wide=1.0),
 'officer':dict(skin='#e4b093',hair='#2c2320',hs='short',brow='#2c2320',top='hivis',tc='#d8f000',wide=1.0,glasses='#222222'),
}
HR=.30 # head radius
def headz(x,z,w):
    """front surface y of the head at (x,z)"""
    a=(x/(HR*.93*w))**2+(z/(HR*1.08))**2;return -HR*.96*math.sqrt(max(0,1-a))
def hairshell(keep,m,grow=1.05,th=.03,w=1,name='hair',squash=(1,1,1)):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=HR,segments=64,ring_count=40);o=act();import bmesh
    bm=bmesh.new();bm.from_mesh(o.data)
    for v in bm.verts:v.co=Vector((v.co.x*.93*w*grow*squash[0],v.co.y*.96*grow*squash[1],v.co.z*1.08*grow*squash[2]))
    d=[v for v in bm.verts if not keep(v.co.x/HR,v.co.y/HR,v.co.z/HR)];bmesh.ops.delete(bm,geom=d,context='VERTS');bm.to_mesh(o.data);bm.free()
    s=o.modifiers.new('s','SOLIDIFY');s.thickness=th;s.offset=.3;u=o.modifiers.new('u','SUBSURF');u.levels=u.render_levels=1;return _fin(o,m,True,name)
from lib import _fin
def build(k):
    p=C[k];w=p.get('wide',1);sk=mat('skin',p['skin'],.48,sss=.35,spec=.4);hm=mat('hair',p['hair'],.55,bump=('wave',26,.35));dark=mat('dark','#120d0c',.4);white=mat('eyew','#f6f3ee',.15,coat=.6)
    lips=mat('lip',p.get('lip','#b0685a'),.4,sss=.2);O={}
    # head: skull plus jaw, joined with a smooth remesh
    hd=[sph((0,0,0),HR,sk,(.93*w,.96,1.08))]
    hd.append(sph((0,-.045,-.135),HR*.70,sk,(1.0*w,.92,.80)))
    if p.get('jowl'):hd.append(sph((0,-.03,-.19),HR*.62,sk,(1.12*w,.92,.72)))
    for s_ in(-1,1):hd.append(sph((s_*.115*w,-.205,-.055),.082,sk,(1,.72,.86)))
    hd.append(sph((0,0,-.36),.135,sk,(1,1,1.6)))
    bpy.ops.object.select_all(action='DESELECT')
    for o in hd:o.select_set(True)
    bpy.context.view_layer.objects.active=hd[0];bpy.ops.object.join();h=act();bpy.ops.object.transform_apply();r=h.modifiers.new('r','REMESH');r.mode='VOXEL';r.voxel_size=.011;sm=h.modifiers.new('s','SMOOTH');sm.iterations=22;sm.factor=.6;r.use_smooth_shade=True;h.name='head'
    n=p.get('nose',1);sph((0,-.305,-.035),.042*n,sk,(1.02,1.0,.92));sph((0,-.283,.02),.026*n,sk,(.9,.9,2.0),(.18,0,0))
    for s_ in(-1,1):sph((s_*.030*n,-.292,-.046),.022*n,sk)
    if p.get('ear',1) or p['hs'] in('short','bald','swept','flatcap','cap','crop','beanie'):
        for s_ in(-1,1):
            sph((s_*.283*w,.015,-.02),.062,sk,(.42,.75,1.15),(0,s_*.12,s_*-.35));sph((s_*.300*w,-.012,-.018),.036,mat('earin',p['skin'],.6,sss=.5),(.35,.6,1.0),(0,0,s_*-.35))
    # eyes
    for s_ in(-1,1):
        ex=s_*.098*w;ey=-.238;e=sph((ex,ey,.045),.050,white,(1,.62,1.12));O.setdefault('eyes',[]).append(e)
        iris=sph((ex-s_*.004,ey-.030,.043),.0275,mat('iris',{'priya':'#3a2015','helen':'#2a1710','imran':'#2a1710','clive':'#5c86b8','shaz':'#4f8f86','dean':'#5b8a5a','kyle':'#6a8fae'}.get(k,'#5d4630'),.2,coat=1),(1,.34,1.05));pu=sph((ex-s_*.004,ey-.0385,.043),.0145,mat('pupil','#060505',.1,coat=1),(1,.25,1.05));gl=sph((ex-s_*.004+.009,ey-.043,.054),.0055,mat('glint','#ffffff',.3,emit=3))
        O['eyes']+=[iris,pu,gl]
        lid=sph((ex,ey+.002,.049),.0535,sk,(1.03,.68,1.12));import bmesh
        bm=bmesh.new();bm.from_mesh(lid.data);bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.z<.021+.05*0],context='VERTS');bm.to_mesh(lid.data);bm.free();O.setdefault('lid',[]).append(lid)
        full=sph((ex,ey+.001,.045),.0535,sk,(1.03,.70,1.13));lash=curve([(ex-.047,ey-.016,.036),(ex,ey-.038,.026),(ex+.047,ey-.016,.036)],.0042,dark);O.setdefault('blink',[]).extend([full,lash])
        if p.get('lash'):O.setdefault('lash',[]).append(curve([(ex-s_*.046,ey-.014,.062),(ex,ey-.030,.083),(ex+s_*.056,ey-.006,.074)],.0058,dark,taper=[.4,1,.7]))
    # brows: one object pair per mood
    bm_=mat('brow',p['brow'],.7);B={'n':((0,.0,.006),(0)), 'h':((0,.012,.018),0),'c':((-.022,-.004,.012),0),'w':((.022,.012,-.008),0)}
    for md,(dz,_) in B.items():
        for s_ in(-1,1):
            x0,x1,x2=s_*.045*w,s_*.10*w,s_*.150*w;zz=.128
            O.setdefault('brow_'+md,[]).append(curve([(x0,-.268,zz+dz[0]),(x1,-.252,zz+.012+dz[1]+.004),(x2,-.205,zz+dz[2]-.012)],.0125 if not p.get('lash') else .0085,bm_,taper=[1,1.05,.5]))
    # mouths
    mz=-.128;my=lambda x:-.268+.55*x*x*3
    def mouth(name,pts,open_=0,wd=.05,sm_=0):
        L=[]
        if not open_:L.append(curve([(x,my(x)-.004,mz+z) for x,z in pts],.0062,mat('mline','#5a2a24',.5),taper=[.4,1,1,1,.4]));
        else:
            cm=mat('mcav','#3a0f10',.6);o=sph((0,-.262,mz-.004),1,cm,(wd,.022,open_));L.append(o)
            L.append(box((0,-.276,mz-.004+open_*.62),(wd*1.25,.016,open_*.42),mat('teeth','#f4f0e8',.25,coat=.5),bev=.006));L.append(sph((0,-.272,mz-.004-open_*.62),1,mat('tongue','#b2484a',.45,sss=.3),(wd*.6,.016,open_*.34)))
            L.append(curve([(wd*math.cos(a)*1.05,-.268+.5*(wd*math.cos(a))**2*3,mz-.004+open_*1.06*math.sin(a)) for a in [i*math.pi/6 for i in range(12)]],.0078,lips,cyc=True))
        if p.get('lip') and not open_:L.append(curve([(x*.8,my(x)-.001,mz+z-.011) for x,z in pts],.0088,lips,taper=[.3,1,1.1,1,.3]))
        O['m_'+name]=L
    xs=(-.062,-.034,0,.034,.062)
    mouth('n',[(x,z) for x,z in zip(xs,(.004,0,-.001,0,.004))]);mouth('h',[(x*1.18,z) for x,z in zip(xs,(.022,.002,-.007,.002,.022))]);mouth('c',[(x*.95,z) for x,z in zip(xs,(-.016,-.002,.004,-.002,-.016))]);mouth('w',[(x*.8,z) for x,z in zip(xs,(-.010,.002,.004,-.001,-.007))])
    mouth('o',0,.026,.044);mouth('ho',0,.032,.060);mouth('co',0,.024,.052)
    # hair and hats
    hs=p['hs'];hl=lambda x,y,z:z>.50+.22*max(0,-y)*0+(.0 if y>0 else -.02)
    if hs=='short':hairshell(lambda x,y,z:(z>.62-.10*abs(x) if y<-.30 else z>(.10 if abs(x)>.6 and y<.25 else -.42)) and not(y<-.05 and z<.38 and abs(x)>.72 and y<-.18),hm,1.07,.035,w);sph((-.02,-.16,.285),.10,hm,(1.7,1.0,.55),(.35,.12,0))
    if hs=='swept':
        hairshell(lambda x,y,z:z>.60 if y<-.32 else z>(.16 if abs(x)>.6 and y<.2 else -.40),hm,1.06,.035,w)
        for i in range(5):sph((-.15+i*.075,-.17-.02*math.sin(i*.8),.262+.02*math.sin(i*.7)),.075,hm,(.75,1.7,.62),(.5,0,.35))
    if hs=='crop':
        hairshell(lambda x,y,z:z>.44+.22*abs(x+.35) if y<-.34 else z>-.38,hm,1.08,.045,w)
        for i in range(5):sph((-.13+i*.062,-.215,.215-.012*i),.052,hm,(.8,.7,1.35),(.25,.5-.1*i,0))
    if hs=='bob':
        hairshell(lambda x,y,z:(z>.55-.30*abs(x-.1) if y<-.42 else z>-1.2) and not(y<-.50 and z<.40),hm,1.10,.05,w)
        for s_ in(-1,1):sph((s_*.265*w,-.05,-.13),.105,hm,(.62,1.05,2.25),(0,s_*.06,0));sph((s_*.17,-.215,.17),.075,hm,(1.25,.55,1.1),(.2,s_*.75,0))
    if hs=='bun':
        hairshell(lambda x,y,z:z>.50-.16*abs(x) if y<-.36 else z>-.35,hm,1.06,.03,w);sph((0,.10,.385),.115,hm,(1.05,1.05,.92));torus((0,.09,.315),.07,.018,mat('bob','#d0406a',.6),(.25,0,0))
        for s_ in(-1,1):curve([(s_*.20,-.20,.17),(s_*.275,-.16,.02),(s_*.262,-.15,-.13)],.014,hm,taper=[1,.9,.3])
    if hs=='afro':hairshell(lambda x,y,z:z>.52 if y<-.30 else z>-.2,mat('afro',p['hair'],.9,bump=('noise',45,.9)),1.08,.04,w);sph((0,.115,.20),.36,mat('afro'),(1.0,.80,.88))
    if hs=='bald':hairshell(lambda x,y,z:y>-.12 and -.42<z<.16 and (abs(x)>.5 or y>.3),mat('rim',p['hair'],.8),1.025,.012,w)
    if hs in('beanie','cap','flatcap'):
        cm=mat('capm',p.get('capc','#6b6354'),.85,bump=('wave',60,.5) if hs=='beanie' else ('noise',90,.35));hairshell(lambda x,y,z:-.42<z<.35 and (y>.05 or abs(x)>.78) and y>-.42,hm,1.03,.02,w)
        if hs=='beanie':hairshell(lambda x,y,z:z>.46,cm,1.13,.05,w);torus((0,-.005,.165),.275*w,.040,cm,(-.05,0,0)).scale=(1,1.03,1.15)
        if hs=='cap':
            hairshell(lambda x,y,z:z>.42,cm,1.12,.03,w);o=cyl((0,-.30,.165),.20,.020,cm,(.16,0,0),bev=.008);o.scale=(1.0,.92,1);sph((0,0,.362),.018,cm);box((0,-.298,.245),(.10,.012,.06),mat('badge','#f3efe6',.6),.01,(-.35,0,0))
        if hs=='flatcap':
            o=sph((0,-.045,.262),.33,cm,(.96*w,1.08,.40),(.14,0,0));o=cyl((0,-.33,.185),.17,.022,cm,(.30,0,0),bev=.009);o.scale=(1.15,.62,1);sph((0,-.10,.385),.018,cm)
    # facial hair
    if p.get('beard'):
        bh=mat('beard',p['beard'],.75,bump=('wave',40,.5));hairshell(lambda x,y,z:y<.12 and z<-.18+.0*x and not(abs(x)<.26 and -.52<z<-.30 and y<-.5) and not(z>-.30 and abs(x)<.62 and y<-.55),bh,1.045,.035,w,squash=(.97,1.02,1.04))
        curve([(-.085,-.262,-.118),(-.045,-.290,-.090),(0,-.298,-.082),(.045,-.290,-.090),(.085,-.262,-.118)],.017,bh,taper=[.4,1,1,1,.4])
    if p.get('stub'):hairshell(lambda x,y,z:y<.10 and z<-.20 and not(abs(x)<.24 and -.50<z<-.32 and y<-.5) and not(z>-.30 and abs(x)<.62 and y<-.55),mat('stub',p['stub'],.9,alpha=.55),1.012,.004,w)
    if p.get('tache'):
        th=mat('tache',p['tache'],.75,bump=('wave',40,.5))
        for s_ in(-1,1):curve([(s_*.004,-.304,-.082),(s_*.05,-.300,-.090),(s_*.105,-.262,-.122)],.026,th,taper=[1,1.05,.25])
    if p.get('freck'):
        r=random.Random(3)
        for i in range(26):
            x=r.uniform(-.17,.17);z=r.uniform(-.065,.0)
            if abs(x)<.045:continue
            sph((x,-.238-.045*math.cos(x*7)*1.0+.0,z),.0046,mat('fr','#c98560',.7),(1,.6,1))
    if p.get('smudge'):sph((.145,-.236,-.03),.03,mat('smd','#3a3431',.8,alpha=.5),(1.3,.25,.6),(0,.5,.3))
    if p.get('glasses'):
        g=mat('gl',p['glasses'],.25,coat=.8)
        for s_ in(-1,1):torus((s_*.100*w,-.300,.040),.066,.0072,g,(math.pi/2,0,0)).scale=(1.08,.96,1);tube((s_*.168*w,-.290,.052),(s_*.292*w,-.02,.040),.006,g)
        curve([(-.036,-.306,.050),(0,-.316,.060),(.036,-.306,.050)],.0062,g)
    if p.get('headset'):
        g=mat('hsb','#22242a',.4,coat=.4);curve([(-.335,.0,-.02),(-.36,.02,.20),(-.24,.03,.44),(0,.03,.555),(.24,.03,.44),(.36,.02,.20),(.335,.0,-.02)],.016,g);[cyl((s_*.335,.0,-.02),.066,.05,g,(0,math.pi/2,0),bev=.015) for s_ in(-1,1)];curve([(-.335,-.03,-.05),(-.27,-.24,-.16),(-.10,-.335,-.165)],.008,g);sph((-.09,-.338,-.165),.018,g)
    # body
    top=p['top'];base=mat('shirt',p.get('tc2',{'hivis':'#27324a','overall':p['tc'],'jumper':p['tc'],'gilet':'#e9eef6'}[top]),.82,bump=('noise',90,.10))
    def torso(m,grow=0,arms=True,name='body'):
        L=[sph((0,.04,-.80),.36,m,(1.12*w,.70,1.0)),sph((0,.05,-1.15),.36,m,(1.10*w,.72,1.2)),sph((0,.05,-.60),.24,m,(1.35*w,.72,.62))]
        for s_ in(-1,1):
            L.append(sph((s_*.335*w,.05,-.655),.150,m,(1,.95,.95)))
            if arms:L.append(tube((s_*.385*w,.05,-.70),(s_*.455*w,-.03,-1.45),.118,m))
        L.append(cyl((0,.03,-.50),.150,.16,m,r2=.128))
        bpy.ops.object.select_all(action='DESELECT')
        for o in L:o.select_set(True)
        bpy.context.view_layer.objects.active=L[0];bpy.ops.object.join();o=act();bpy.ops.object.transform_apply(location=True,rotation=True,scale=True);r=o.modifiers.new('r','REMESH');r.mode='VOXEL';r.voxel_size=.014;r.use_smooth_shade=True;q=o.modifiers.new('s','SMOOTH');q.iterations=16;q.factor=.6
        if grow:d=o.modifiers.new('d','DISPLACE');d.strength=grow;d.mid_level=0
        o.name=name;return o
    torso(base);torus((0,.005,-.452),.133,.026,base,(.12,0,0))
    if top in('hivis','gilet'):
        vm=mat('vest',p['tc'],.6,bump=('noise',22,.18));n=vm.node_tree;P=n.nodes['Principled BSDF'];P.inputs['Emission Color'].default_value=hexc(p['tc']);P.inputs['Emission Strength'].default_value=.10 if top=='hivis' else 0
        tc=n.nodes.new('ShaderNodeTexCoord');sx=n.nodes.new('ShaderNodeSeparateXYZ');n.links.new(tc.outputs['Object'],sx.inputs[0])
        def M(op,a,b=None,c=None):
            q=n.nodes.new('ShaderNodeMath');q.operation=op
            for i,v in enumerate((a,b,c)):
                if v is None:continue
                if isinstance(v,(int,float)):q.inputs[i].default_value=v
                else:n.links.new(v,q.inputs[i])
            return q.outputs[0]
        X,Y,Z=sx.outputs;AX=M('ABSOLUTE',X)
        band=lambda c,h:M('LESS_THAN',M('ABSOLUTE',M('SUBTRACT',Z,c)),h)
        front=M('LESS_THAN',Y,.0)
        vee=M('MULTIPLY',front,M('LESS_THAN',AX,M('ADD',.012,M('MULTIPLY',M('MAXIMUM',M('SUBTRACT',Z,-.80),0),.44))))
        arm=M('GREATER_THAN',AX,M('SUBTRACT',.372*w,M('MULTIPLY',M('MAXIMUM',M('SUBTRACT',Z,-.86),0),.20)))
        neck=M('GREATER_THAN',Z,-.500)
        out=M('MAXIMUM',M('MAXIMUM',vee,arm),neck);n.links.new(M('SUBTRACT',1,out),P.inputs['Alpha'])
        if top=='hivis':
            st=M('MAXIMUM',M('MAXIMUM',band(-.905,.030),band(-1.06,.030)),M('MULTIPLY',M('LESS_THAN',M('ABSOLUTE',M('SUBTRACT',AX,.215*w)),.028),M('GREATER_THAN',Z,-.905)))
            for nm,v0,v1 in(('Metallic',0,.35),('Roughness',.6,.30),('Emission Strength',.10,.16)):n.links.new(M('ADD',v0,M('MULTIPLY',st,v1-v0)),P.inputs[nm])
            mx=n.nodes.new('ShaderNodeMix');mx.data_type='RGBA';mx.inputs[6].default_value=hexc(p['tc']);mx.inputs[7].default_value=hexc('#e6ebef');n.links.new(st,mx.inputs[0]);n.links.new(mx.outputs[2],P.inputs['Base Color']);n.links.new(mx.outputs[2],P.inputs['Emission Color'])
        torso(vm,.020,True,'vest')
        if top=='gilet':
            wv=[band(z,.004) for z in(-.70,-.80,-.90,-1.0)];q=M('MAXIMUM',M('MAXIMUM',wv[0],wv[1]),M('MAXIMUM',wv[2],wv[3]));mx=n.nodes.new('ShaderNodeMix');mx.data_type='RGBA';mx.inputs[6].default_value=hexc(p['tc']);mx.inputs[7].default_value=hexc('#0c1424');n.links.new(q,mx.inputs[0]);n.links.new(mx.outputs[2],P.inputs['Base Color'])
    if top=='gilet':
        for s_ in(-1,1):box((s_*.070,-.128,-.485),(.115,.026,.075),base,.012,(.62,s_*.30,s_*.62))
        tie=mat('tie','#a83238',.6);sph((0,-.175,-.525),.032,tie,(1,.8,.9));box((0,-.222,-.66),(.066,.018,.24),tie,.015,(.20,0,0))
    if top=='overall':
        for s_ in(-1,1):box((s_*.070,-.135,-.485),(.125,.024,.075),base,.012,(.62,s_*.35,s_*.62))
        curve([(0,-.165,-.53),(0,-.222,-.68),(0,-.232,-.95)],.006,mat('zip','#c8ccd2',.3,metal=1));box((.155,-.215,-.70),(.14,.016,.05),mat('nm','#f4f1ea',.7),.007,(.12,0,.20));text('MICK',(.155,-.2275,-.70),.034,mat('nmt','#22304d',.6),(math.pi/2-.12,0,.20))
    if p.get('lan'):
        lm=mat('lanm','#e2572e',.6);[curve([(s_*.10,-.100,-.468),(s_*.085,-.205,-.62),(s_*.012,-.232,-.80)],.0075,lm) for s_ in(-1,1)];box((0,-.240,-.875),(.115,.010,.145),mat('card','#f7f7f4',.35,coat=.6),.010,(.0,0,0));box((-.0,-.247,-.855),(.05,.005,.06),mat('cardp','#8aa3b5',.5),.005)
    return O
MOODS={'n':('brow_n','m_n','m_o'),'h':('brow_h','m_h','m_ho'),'c':('brow_c','m_c','m_co'),'w':('brow_w','m_w','m_o')}
def show(O,mood,open_=False,blink=False):
    for k,L in O.items():
        v=True
        if k.startswith('brow_'):v=k==MOODS[mood][0]
        if k.startswith('m_'):v=k==(MOODS[mood][2] if open_ else MOODS[mood][1])
        if k=='blink':v=blink
        if k in('eyes','lid','lash'):v=not blink
        for o in L:o.hide_render=not v
def light():
    area((-1.6,-2.2,1.5),(0,0,-.2),92,1.4,'#fff1dc');area((2.2,-1.2,.5),(0,0,-.3),34,1.6,'#a9c7ff');area((1.2,1.8,1.3),(0,0,-.1),70,1.0,'#9fc2ff');area((-1.5,1.6,.8),(0,0,-.2),40,.9,'#ffd9a8');world('#3b4660',.55)
def turn(deg=-9):
    e=bpy.data.objects.new('g',None);S_=lib.S;S_.collection.objects.link(e)
    for o in list(bpy.data.objects):
        if o.type in('MESH','CURVE') and o.parent is None:o.parent=e
    e.rotation_euler=(0,0,math.radians(deg));return e
MR=(.36,.62,.50,.66);ER=(.32,.68,.66,.80)
if __name__=='__main__':
    os.makedirs('ch',exist_ok=True);who=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1]!='all' else list(C);test=len(sys.argv)>2
    for k in who:
        reset(20 if test else 30,320 if test else 480,400 if test else 600);O=build(k);turn();light();cam((0,-4.2,.0),(0,0,-.265),72)
        if test:show(O,'n');render(f'ch/t_{k}.png');continue
        def reg(x0=None,x1=0,y0=0,y1=0):
            R=S_.render
            if x0 is None:R.use_border=False;R.use_crop_to_border=False
            else:R.use_border=True;R.use_crop_to_border=True;R.border_min_x,R.border_max_x,R.border_min_y,R.border_max_y=x0,x1,y0,y1
        S_=lib.S
        for md in 'nhcw':reg();show(O,md);render(f'ch/{k}_{md}.png')
        reg(*MR);[ (show(O,md,1),render(f'ch/{k}_{md}o.png')) for md in 'nhc'];reg(*ER);show(O,'n',False,True);render(f'ch/{k}_b.png');reg()
