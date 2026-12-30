# builds src/job_roads.js: the road map of Britain for "Plan the run". Shapes from Natural Earth (public domain, ne_10m_roads and ne_10m_land); the network, road numbers and kinds are ours. roads.py NEDIR OUT [picture]
# NEDIR holds ne_10m_roads.json, ne_10m_land.json and ne_10m_urban_areas.json, from github.com/nvkelso/natural-earth-vector (geojson/*.geojson)
import json,math,sys,heapq,collections
D,OUT=sys.argv[1],sys.argv[2]
N=dict(
SWA=(-3.93,51.67),PTA=(-3.62,51.54),CDF=(-3.22,51.53),NPT=(-3.00,51.605),ALM=(-2.555,51.55),J17=(-2.12,51.515),SWI=(-1.75,51.525),CHV=(-1.31,51.45),RDG=(-0.97,51.41),HTW=(-0.50,51.495),
PLY=(-4.08,50.40),EXE=(-3.47,50.715),TAU=(-3.07,51.02),AVO=(-2.69,51.50),GLO=(-2.17,51.86),TEW=(-2.12,52.00),WOR=(-2.155,52.19),M42S=(-2.05,52.36),M5N=(-1.98,52.55),
RUG=(-1.18,52.40),COV=(-1.48,52.465),M42N=(-1.71,52.49),CAN=(-2.08,52.68),STA=(-2.155,52.81),STK=(-2.22,53.00),KNU=(-2.44,53.32),CRO=(-2.55,53.44),PRE=(-2.65,53.77),LAN=(-2.78,54.05),PEN=(-2.77,54.65),CAR=(-2.93,54.93),LOC=(-3.35,55.12),ABI=(-3.70,55.49),GLA=(-4.15,55.84),EDI=(-3.32,55.93),PER=(-3.46,56.38),PIT=(-3.75,56.72),INV=(-4.18,57.46),
M1S=(-0.42,51.72),MKC=(-0.69,52.06),NTN=(-0.90,52.19),LEI=(-1.20,52.60),EMA=(-1.29,52.83),NOT=(-1.29,52.93),SHE=(-1.30,53.37),LDS=(-1.52,53.73),HOO=(-1.33,53.84),
LIV=(-2.85,53.41),MAN=(-2.36,53.50),FER=(-1.27,53.71),GOO=(-0.90,53.70),HUL=(-0.42,53.73),DON=(-1.17,53.47),
EDB=(-3.05,55.92),BWK=(-2.03,55.77),NEW=(-1.68,54.95),SCO=(-1.66,54.44),WET=(-1.36,53.93),NWK=(-0.80,53.09),GRA=(-0.67,52.89),PET=(-0.34,52.56),HUN=(-0.26,52.32),A1S=(-0.21,51.69),
KET=(-0.70,52.39),CAM=(0.08,52.24),BSE=(0.71,52.25),IPS=(1.10,52.04),FEL=(1.30,51.97),THE=(0.75,52.40),NOR=(1.27,52.60),KLN=(0.41,52.74),M11=(0.12,51.68),A12=(0.27,51.60),COL=(0.87,51.90),
DFD=(0.26,51.46),M20=(0.20,51.36),MAI=(0.53,51.295),FOL=(1.13,51.10),DOV=(1.31,51.125),M23=(-0.13,51.265),BTN=(-0.17,50.86),A3J=(-0.45,51.32),M3J=(-0.53,51.40),M40J=(-0.54,51.57),GUI=(-0.58,51.24),PTM=(-1.05,50.86),
BAS=(-1.08,51.25),WIN=(-1.29,51.08),SOU=(-1.42,50.95),OXF=(-1.29,51.75),J9=(-1.21,51.88),J8=(-1.06,51.72),BAN=(-1.30,52.07),WAR=(-1.58,52.27),M40N=(-1.78,52.36),TAM=(-1.65,52.61),DER=(-1.49,52.87),
AME=(-1.78,51.17),ILM=(-2.95,50.93),WAM=(-2.18,51.19),ROS=(-2.58,51.91),HFD=(-2.71,52.06),SHR=(-2.74,52.69),TEL=(-2.45,52.68),CHE=(-2.86,53.20),CIR=(-1.96,51.72),POO=(-1.98,50.75))
L='''SWA PTA M4 M 1|PTA CDF M4 M 0|CDF NPT M4 M 1|NPT ALM M4 M 0|ALM J17 M4 M 1|J17 SWI M4 M 0|SWI CHV M4 M 0|CHV RDG M4 M 0|RDG HTW M4 M 1
PLY EXE A38 D 0|EXE TAU M5 M 0|TAU AVO M5 M 0|AVO ALM M5 M 1|ALM GLO M5 M 0|GLO TEW M5 M 0|TEW WOR M5 M 0|WOR M42S M5 M 0|M42S M5N M5 M 1
RUG COV M6 M 0|COV M42N M6 M 1|M42N M5N M6 M 1|M5N CAN M6 M 1|CAN STA M6 M 0|STA STK M6 M 0|STK KNU M6 M 0|KNU CRO M6 M 1|CRO PRE M6 M 0|PRE LAN M6 M 0|LAN PEN M6 M 0|PEN CAR M6 M 0
CAR LOC M74 M 0|LOC ABI M74 M 0|ABI GLA M74 M 0|GLA EDI M8 M 1|EDI PER M90 M 0|PER PIT A9 S 0|PIT INV A9 S 0
M1S MKC M1 M 1|MKC NTN M1 M 0|NTN RUG M1 M 0|RUG LEI M1 M 0|LEI EMA M1 M 0|EMA NOT M1 M 1|NOT SHE M1 M 0|SHE LDS M1 M 1|LDS HOO M1 M 0|HOO WET A1(M) M 0
LIV CRO M62 M 0|CRO MAN M62 M 1|MAN LDS M62 M 1|LDS FER M62 M 0|FER GOO M62 M 0|GOO HUL M62 M 0|GOO DON M18 M 0|DON SHE M18 M 0|MAN PRE M61 M 0
EDI EDB A720 D 1|EDB BWK A1 S 0|BWK NEW A1 S 0|NEW SCO A1(M) M 0|SCO WET A1(M) M 0|WET FER A1(M) M 0|HOO FER A1(M) M 0|FER DON A1 D 0|DON NWK A1 D 0|NWK GRA A1 D 0|GRA PET A1 D 0|PET HUN A1(M) M 0|HUN A1S A1(M) M 0
RUG KET A14 D 0|KET HUN A14 D 0|HUN CAM A14 D 1|CAM BSE A14 D 0|BSE IPS A14 D 0|IPS FEL A14 D 0|CAM THE A11 D 0|THE NOR A11 D 0|PET KLN A47 S 0|KLN NOR A47 S 0|M11 CAM M11 M 0|A12 COL A12 D 1|COL IPS A12 D 0
HTW M40J M25 M 1|M40J M1S M25 M 1|M1S A1S M25 M 0|A1S M11 M25 M 1|M11 A12 M25 M 0|A12 DFD M25 M 1|DFD M20 M25 M 0|M20 M23 M25 M 0|M23 A3J M25 M 1|A3J M3J M25 M 1|M3J HTW M25 M 1
M20 MAI M20 M 0|MAI FOL M20 M 0|FOL DOV A20 D 0|M23 BTN M23 D 0|A3J GUI A3 D 1|GUI PTM A3 D 0|BTN PTM A27 D 1|PTM SOU M27 M 1|M3J BAS M3 M 0|BAS WIN M3 M 0|WIN SOU M3 M 1
WIN CHV A34 D 0|CHV OXF A34 D 0|OXF J9 A34 D 1|M40J J8 M40 M 0|J8 J9 M40 M 0|OXF J8 A40 D 1|J9 BAN M40 M 0|BAN WAR M40 M 0|WAR M40N M40 M 0|M42S M40N M42 M 0|M40N M42N M42 M 1|M42N TAM M42 M 0|TAM EMA A42 D 0|STK DER A50 D 0|DER EMA A50 D 0
EXE ILM A30 D 0|ILM AME A303 S 1|AME BAS A303 D 0|TAU ILM A358 S 0|J17 WAM A350 S 1|WAM AME A36 S 0|SWI CIR A419 D 0|CIR GLO A417 S 1|TEW ROS M50 M 0|NPT ROS A449 D 0|ROS HFD A49 S 0|HFD SHR A49 S 0|SHR TEL A5 D 0|TEL CAN M54 M 0|SHR CHE A483 S 0|KNU CHE M56 M 0|SOU POO A31 D 1|WAR COV A46 D 0
SCO PEN A66 S 0|NEW CAR A69 S 0|NWK LEI A46 D 0'''
L=[x.split() for r in L.split('\n') for x in r.split('|')];L=[[x[0],x[1],' '.join(x[2:-2]),x[-2],int(x[-1])] for x in L]
R=3958.8
def hv(a,b):
    p=math.radians(a[1]);q=math.radians(b[1]);h=math.sin((q-p)/2)**2+math.cos(p)*math.cos(q)*math.sin(math.radians(b[0]-a[0])/2)**2;return 2*R*math.asin(h**.5)
lines=[]
for f in json.load(open(D+'/ne_10m_roads.json'))['features']:
    g=f['geometry']
    if not g or 'Ferry' in f['properties']['type']:continue
    X=g['coordinates'] if g['type']=='MultiLineString' else [g['coordinates']]
    if any(-6.5<p[0]<1.9 and 49.8<p[1]<58.9 for l in X for p in l) and not any(p[1]<50.95 and p[0]>1.2 or p[0]<-5.6 and p[1]<55.4 and p[1]>51 for l in X for p in l):lines+=X
V=[];adj=collections.defaultdict(list);cell=collections.defaultdict(list)
for li,l in enumerate(lines):
    pv=None;pp=None
    for q in l:
        q=q[:2]
        if pp:
            n=max(1,int(hv(pp,q)//1.5))
            for k in range(1,n+1):
                z=[pp[0]+(q[0]-pp[0])*k/n,pp[1]+(q[1]-pp[1])*k/n];V.append((z,li));i=len(V)-1;d=hv(V[pv][0],z);adj[pv].append((i,d));adj[i].append((pv,d));pv=i
        else:V.append((q,li));pv=len(V)-1
        pp=q
for i,(p,li) in enumerate(V):cell[int(p[0]/.05),int(p[1]/.03)].append(i)
def near(p,r=1):return [j for dx in range(-r,r+1) for dy in range(-r,r+1) for j in cell.get((int(p[0]/.05)+dx,int(p[1]/.03)+dy),())]
for i,(p,li) in enumerate(V):
    for j in near(p):
        if j>i and V[j][1]!=li:
            d=hv(p,V[j][0])
            if d<1.6:adj[i].append((j,d*2.5+.2));adj[j].append((i,d*2.5+.2))
def path(a,b,ref):
    H=[];ds={}
    for j in near(a,3):
        d=hv(a,V[j][0])
        if d<6:H.append((d*2.2,j,-1))
    heapq.heapify(H);pr={};goal={j:hv(b,V[j][0]) for j in near(b,3)};best=(9e9,None);st=hv(a,b)
    while H:
        d,i,f=heapq.heappop(H)
        if i in pr:continue
        pr[i]=f;ds[i]=d
        if d>best[0]:break
        if i in goal and goal[i]<6 and d+goal[i]*2.2<best[0]:best=(d+goal[i]*2.2,i)
        for j,w in adj[i]:
            if j not in pr:heapq.heappush(H,(d+w,j,i))
    if best[1] is None or best[0]>st*1.75+8:return None
    P=[];i=best[1]
    while i>=0:P.append(V[i][0]);i=pr[i]
    P=P[::-1];
    return [a]+[p for p in P if hv(p,a)>1.2 and hv(p,b)>1.2]+[b]
KX=math.cos(math.radians(53))*69.17;W=lambda p:((p[0]+2.25)*KX,(p[1]-51.55)*69.17)
def simp(P,e):
    if len(P)<3:return P
    a,z=P[0],P[-1];d=math.hypot(z[0]-a[0],z[1]-a[1]) or 1e-9;m=k=0
    for i in range(1,len(P)-1):
        q=abs((z[0]-a[0])*(a[1]-P[i][1])-(a[0]-P[i][0])*(z[1]-a[1]))/d
        if q>m:m,k=q,i
    return simp(P[:k+1],e)[:-1]+simp(P[k:],e) if m>e else [a,z]
hand={('J17','WAM'):[(-2.13,51.45),(-2.12,51.38),(-2.15,51.27)],('SWI','CIR'):[(-1.76,51.58),(-1.82,51.65)],('TAM','CAN'):[(-1.78,52.64),(-1.95,52.66)],('KNU','CHE'):[(-2.6,53.33),(-2.75,53.28)],('EDI','EDB'):[(-3.25,55.89),(-3.13,55.90)],('WAR','COV'):[(-1.53,52.35)],('CIR','GLO'):[(-2.03,51.78),(-2.10,51.83)]}
out=[];bad=[];G=collections.defaultdict(list)
for a,b,ref,ty,cg in L:
    P=None if (a,b) in hand else path(N[a],N[b],ref)
    if not P:
        P=[N[a]]+hand.get((a,b),[])+[N[b]]
        if (a,b) not in hand:bad.append((a,b))
    m=sum(hv(P[i],P[i+1]) for i in range(len(P)-1))*.99;S=simp([W(p) for p in P],.35)
    out.append([a,b,ref,ty,cg,round(m,1),S]);G[a].append((b,m));G[b].append((a,m))
print('straight ones',bad);
for o in out:
    r=o[5]/hv(N[o[0]],N[o[1]])
    if r>1.3:print('long',o[0],o[1],o[5],round(r,2))
def dist(a,b):
    H=[(0,a)];s=set()
    while H:
        d,i=heapq.heappop(H)
        if i==b:return d
        if i in s:continue
        s.add(i)
        for j,w in G[i]:heapq.heappush(H,(d+w,j))
for a,b,t in (('AVO','HTW',110),('M42N','MAN',88),('A1S','LDS',185),('EXE','AVO',72),('CDF','SWA',36),('MAN','LDS',42),('LDS','NEW',95),('CAR','GLA',94),('M23','BTN',30),('RUG','FEL',125),('HTW','DOV',88),('J17','CDF',50),('J17','GLA',355),('PER','INV',113),('NEW','EDB',105),('RDG','SOU',45),('GLO','M42N',55)):print(a,b,round(dist(a,b)),'real about',t)
land=json.load(open(D+'/ne_10m_land.json'));polys=[]
bx=(-7.2,2.7,49.4,58.9)
def clip(P):
    x0,x1,y0,y1=W((bx[0],0))[0],W((bx[1],0))[0],W((0,bx[2]))[1],W((0,bx[3]))[1]
    for ax,v,s in((0,x0,1),(0,x1,-1),(1,y0,1),(1,y1,-1)):
        o=[]
        for i in range(len(P)):
            a,c=P[i],P[(i+1)%len(P)];A=(a[ax]-v)*s>=0;C=(c[ax]-v)*s>=0
            if A:o.append(a)
            if A!=C:
                t=(v-a[ax])/(c[ax]-a[ax]);o.append((a[0]+(c[0]-a[0])*t,a[1]+(c[1]-a[1])*t))
        P=o
        if not P:return P
    return P
area=lambda P:abs(sum(P[i][0]*P[(i+1)%len(P)][1]-P[(i+1)%len(P)][0]*P[i][1] for i in range(len(P))))/2
for g in land['features']:
    g=g['geometry']
    for poly in (g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]):
        r=poly[0]
        if not any(bx[0]<p[0]<bx[1] and bx[2]<p[1]<bx[3] for p in r):continue
        P=clip([W(p) for p in r])
        if len(P)>3 and area(P)>12:
            k=max(range(len(P)),key=lambda i:math.hypot(P[i][0]-P[0][0],P[i][1]-P[0][1]));S=simp(P[:k+1],.45)[:-1]+simp(P[k:]+P[:1],.45)[:-1];polys.append(S)
urb=json.load(open(D+'/ne_10m_urban_areas.json'));U=[]
for g in urb['features']:
    g=g['geometry']
    if not g:continue
    for poly in (g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]):
        r=poly[0]
        if not any(-5.8<p[0]<1.8 and 50<p[1]<58 for p in r) or any(p[0]>1.45 and p[1]<51.1 for p in r):continue
        P=[W(p) for p in r];A=area(P)
        if A>9:
            k=max(range(len(P)),key=lambda i:math.hypot(P[i][0]-P[0][0],P[i][1]-P[0][1]));S=simp(P[:k+1],.5)[:-1]+simp(P[k:]+P[:1],.5)[:-1]
            if len(S)>3:U.append(S)
import random
random.seed(7)
def inside(P,x,y):
    c=False;j=len(P)-1
    for i in range(len(P)):
        if (P[i][1]>y)!=(P[j][1]>y) and x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0]:c=not c
        j=i
    return c
big=sorted(polys,key=area,reverse=True)[:1];RP=[q for o in out for a,b in zip(o[6],o[6][1:]) for k in range(int(math.hypot(b[0]-a[0],b[1]-a[1])/2)+1) for q in [(a[0]+(b[0]-a[0])*k*2/max(2,math.hypot(b[0]-a[0],b[1]-a[1])),a[1]+(b[1]-a[1])*k*2/max(2,math.hypot(b[0]-a[0],b[1]-a[1])))]]
TR=[]
for _ in range(9000):
    x,y=random.uniform(-140,170),random.uniform(-95,420)
    if len(TR)>1100:break
    if inside(big[0],x,y) and not any(inside(u,x,y) for u in U) and min((q[0]-x)**2+(q[1]-y)**2 for q in RP)>7 and all((t[0]-x)**2+(t[1]-y)**2>6 for t in TR):TR.append((x,y))
print('trees',len(TR))
def enc(P):
    o=[];x=y=0
    for p in P:
        a,b=round(p[0]*10),round(p[1]*10);o+=[a-x,b-y];x,y=a,b
    return ' '.join(map(str,o))
print('land',len(polys),sum(map(len,polys)),'urban',len(U),sum(map(len,U)),'road points',sum(len(o[6]) for o in out))
s='// Made by tools/job/map/roads.py, don\'t edit. Britain in miles from the yard (x east, y north): the network for "Plan the run". Shapes: Natural Earth (public domain)\n'
s+='const RMN='+json.dumps({k:[round(W(v)[0],1),round(W(v)[1],1)] for k,v in N.items()},separators=(',',':'))+';\n'
s+='// [from, to, road, M motorway D dual S single, busy in the rush hour, miles, shape]\nconst RML=['+',\n'.join('["%s","%s","%s","%s",%d,%s,"%s"]'%(*o[:6],enc(o[6])) for o in out)+'];\n'
s+='const RMC=['+',\n'.join('"%s"'%enc(p) for p in sorted(polys,key=area,reverse=True))+'];\nconst RMU=['+','.join('"%s"'%enc(p) for p in U)+'];\n// trees, for something to look at\nconst RMT="'+enc(TR)+'";\n'
open(OUT,'w').write(s);print(len(s))
if len(sys.argv)>3:
    from PIL import Image,ImageDraw
    k=5;X0,Y1=-160,470;im=Image.new('RGB',(1650,2800),'#cfe6f3');d=ImageDraw.Draw(im);T=lambda p:((p[0]-X0)*k,(Y1-p[1])*k)
    for p in sorted(polys,key=area,reverse=True):d.polygon([T(q) for q in p],fill='#eef3e4')
    for p in U:d.polygon([T(q) for q in p],fill='#e4ddd0')
    for o in out:d.line([T(q) for q in o[6]],fill={'M':'#1f5fd0','D':'#0a8a4a','S':'#d08a00'}[o[3]],width=4)
    for n,v in N.items():x,y=T(W(v));d.ellipse((x-4,y-4,x+4,y+4),fill='#000');d.text((x+6,y-6),n,fill='#c00')
    im.save(sys.argv[3])
