# makes job/wel/* and src/welcome_man.json from the renders (lorry, cars: welcome.py into /tmp/br/w3; town: town.py into /tmp/br/w4): python3 welcome_cut.py [quality 0..1 of the size]
import json,os,sys,glob
from PIL import Image,ImageFilter,ImageChops,ImageDraw,ImageFont
import numpy as np
I='/tmp/br/w3/';R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../');O=R+'job/wel/';os.makedirs(O,exist_ok=True)
for f in glob.glob(O+'*'):os.remove(f)
def L(n):
    a=np.array(Image.open(I+n+'.png').convert('RGBA')).astype(int);al=a[...,3];al=np.where(al<10,0,np.minimum(255,(al-10)*255//245));a[...,3]=al;a[al==0]=0;return Image.fromarray(a.astype('uint8'))
G=json.load(open(I+'geo.json'));M={'geo':G};tot=0
def save(im,n,q):
    global tot
    im.save(O+n+'.webp',quality=q,method=6,alpha_quality=90);k=os.path.getsize(O+n+'.webp');tot+=k;print(n,im.size,k//1024,'KB')
def crop(im,n,P,q=84,k=1,pad=2):
    b=im.getbbox();b=(max(0,b[0]-pad),max(0,b[1]-pad),min(im.width,b[2]+pad),min(im.height,b[3]+pad));c=im.crop(b);save(c if k==1 else c.resize((round(c.width*k),round(c.height*k)),Image.LANCZOS),n,q);return [round(v/P,4) for v in b]
l0=L('l0');P=l0.width/G['w'];M['lorry']=crop(l0,'lorry',P,88)
fr=[L(f'l{i}') for i in range(5)];d=np.zeros(l0.size[::-1],bool)
for f in fr[1:]:d|=np.abs(np.array(f).astype(int)-np.array(l0).astype(int)).max(2)>70
d=np.array(Image.fromarray((d*255).astype('uint8')).filter(ImageFilter.MedianFilter(5)))>0
xs=np.where(d.any(0))[0];cut=[];s0=p=xs[0]
for x in xs[1:]:
    if x-p>P*.10:cut.append((s0,p));s0=x
    p=x
cut.append((s0,p));M['wh']=[]
for a,z in cut:
    ys=np.where(d[:,a:z+1].any(1))[0]
    print('wheel?',round((z-a)/P,2),len(ys)/P)
    if z-a<P*.16 or len(ys)<P*.16:continue
    e=int(P*.03);bb=(a-e,int(ys[0])-e,z+e,int(ys[-1])+e);w,h=bb[2]-bb[0],bb[3]-bb[1];s=Image.new('RGBA',(w*5,h))
    mk=Image.new('L',(w*4,h*4),0);ImageDraw.Draw(mk).ellipse((4,4,w*4-5,h*4-5),fill=255);mk=mk.resize((w,h),Image.LANCZOS).filter(ImageFilter.GaussianBlur(1))
    for i,f in enumerate(fr):
        t=f.crop(bb);t.putalpha(ImageChops.multiply(t.split()[3],mk));s.paste(t,(i*w,0))
    save(s,f"wh{len(M['wh'])}",82);M['wh'].append([round(v/P,4) for v in bb])
# the cars, and the town from town.py: box in metres, then the spot in the picture where the thing stands
def put(im,n,P,cz,cx,q=80):
    w=im.width/P;h=im.height/P;b=crop(im,n,P,q);M[n]=b+[round(w/2-cx,3),round(h/2+cz*G['up'],3)]
for n in('car','car2'):put(L('v_'+n),n,P,.6,.3)
for n,(w,h,cx,cz,px) in json.load(open('/tmp/br/w4/box.json')).items():
    im=Image.open(f'/tmp/br/w4/{n}.png').convert('RGBA');im=im.resize((im.width//2,im.height//2),Image.LANCZOS);put(im,n,px,cz,cx,{'road':58,'field':50,'van':86,'sign':84}.get(n,74))
# the name: plain heavy letters, slightly leaning, with a dark edge
def word(n,t,col,col2,size,track,k):
    F=ImageFont.truetype('/tmp/br/rubik900.ttf',size);x=0;W=sum(F.getlength(c)+track for c in t);im=Image.new('L',(int(W+size),int(size*1.5)),0);d=ImageDraw.Draw(im);x=size*.3
    for c in t:d.text((x,size*.12),c,font=F,fill=255);x+=F.getlength(c)+track
    sh=-.10;im=im.transform(im.size,Image.AFFINE,(1,-sh,sh*im.height*.75,0,1,0),Image.BICUBIC);H=im.height;o=Image.new('RGBA',im.size);e=int(size*.052)
    g=im.filter(ImageFilter.GaussianBlur(e*.6)).point(lambda v:0 if v<20 else 255 if v>52 else (v-20)*8);g2=g.copy()
    for i in range(1,int(size*.075)):g2=ImageChops.lighter(g2,ImageChops.offset(g,0,i))
    o.paste(Image.new('RGBA',im.size,(9,20,44,255)),(0,0),g2);gr=Image.new('RGBA',im.size);dd=ImageDraw.Draw(gr);a,b=[tuple(int(c[i:i+2],16) for i in(1,3,5)) for c in(col,col2)]
    for y in range(H):u=min(1,max(0,(y/H-.25)/.5));dd.line((0,y,im.width,y),fill=tuple(round(p+(q-p)*u) for p,q in zip(a,b))+(255,))
    o.paste(gr,(0,0),im);b=o.getbbox();o=o.crop(b);save(o,n,92);M[n]=[o.width,o.height]
word('t0','IDLE','#ffffff','#e3ebf7',170,8,1);word('t1','TRANSPORT','#ffffff','#e3ebf7',190,5,1);word('t2','MANAGER','#ffd21f','#ffae00',250,5,1)
json.dump(M,open(R+'src/welcome_man.json','w'));print(tot//1024,'KB in all')
