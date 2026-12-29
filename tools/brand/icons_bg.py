import sys,math,os,json
from PIL import Image,ImageDraw,ImageFilter,ImageChops,ImageFont
I='/tmp/br/i2/';N=1024
def hx(h):return tuple(int(h[i:i+2],16) for i in(1,3,5))
def grad(*st):
    im=Image.new('RGB',(N,N));d=ImageDraw.Draw(im);k=[(p,hx(c)) for p,c in st]
    for y in range(N):
        t=y/(N-1)
        for (a,ca),(b,cb) in zip(k,k[1:]):
            if t<=b:u=(t-a)/(b-a);d.line((0,y,N,y),fill=tuple(round(p+(q-p)*u) for p,q in zip(ca,cb)));break
    return im
def blob(im,x,y,r,c,a,sy=1):
    l=Image.new('L',(256,256),0);ImageDraw.Draw(l).ellipse((64,64,192,192),fill=255);l=l.filter(ImageFilter.GaussianBlur(30)).resize((int(r*4),int(r*4*sy)),Image.BICUBIC).point(lambda v:int(v*a));m=Image.new('L',(N,N),0);m.paste(l,(int(x*N-r*2),int(y*N-r*2*sy)));return ImageChops.screen(im,Image.composite(Image.new('RGB',(N,N),hx(c)),Image.new('RGB',(N,N),0),m))
B={'front':lambda:blob(grad((0,'#17386f'),(.62,'#0f2650'),(1,'#081530')),.5,.42,420,'#2f6fd0',.75),
'roll':lambda:blob(grad((0,'#ffb21c'),(.55,'#ffc93a'),(.74,'#ffdc70'),(1,'#f3a50c')),.62,.40,360,'#fff2c0',.7),
'yard':lambda:blob(grad((0,'#5fb4f2'),(1,'#cfeaff')),.5,.45,420,'#ffffff',.5),
'tm':lambda:blob(grad((0,'#ff7a2f'),(.5,'#ffab4a'),(.72,'#ffd08a'),(.73,'#5a4a57'),(1,'#2c2b3d')),.5,.62,420,'#ffe3a0',.75),
'rise':lambda:blob(grad((0,'#1c4fae'),(1,'#12306f')),.62,.35,420,'#4f97ff',.8),
'night':lambda:blob(grad((0,'#0b1736'),(.55,'#2b2f63'),(.72,'#7a4a72'),(.735,'#1c2138'),(1,'#0b1124')),.5,.68,380,'#ff9a5a',.55)}
def make(k):
    f=Image.open(I+k+'.png').convert('RGBA').resize((N,N),Image.LANCZOS);im=B[k]();im.paste(f,(0,0),f)
    if os.path.exists(I+k+'.json'):
        s={'front':.9,'roll':.6,'tm':.7,'night':.6}[k]
        for x,y in json.load(open(I+k+'.json')):im=blob(im,x,y,150*s,'#ffd98a',.75 if k!='roll' else .35);im=blob(im,x,y,60*s,'#ffffff',.9 if k!='roll' else .5);im=blob(im,x,y,330*s,'#fff0c8',.42 if k!='roll' else .2,.06)
    im.save(I+k+'_x.png');return im
def cut(im,s):
    im=im.resize((s,s),Image.LANCZOS);m=Image.new('L',(s*4,s*4),0);ImageDraw.Draw(m).rounded_rectangle((0,0,s*4-1,s*4-1),s*4*.225,fill=255);return im,m.resize((s,s),Image.LANCZOS)
NM=[('front','1  Head on'),('roll','2  Rolling out'),('yard','3  The yard'),('tm','4  The manager'),('night','5  The fleet')]
def sheet(out,ks=NM):
    F=lambda s:ImageFont.truetype('/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf',s);W,H=1560,40+640*((len(ks)+2)//3);s=Image.new('RGB',(W,H),'#f4f6f9');d=ImageDraw.Draw(s)
    for i,(k,n) in enumerate(ks):
        im=make(k);x,y=70+(i%3)*500,50+(i//3)*640;a,m=cut(im,420);sh=Image.new('L',(W,H),0);sh.paste(m,(x,y+12));sh=sh.filter(ImageFilter.GaussianBlur(18)).point(lambda v:v*60//255);s.paste(Image.new('RGB',(W,H),'#0d1b38'),(0,0),sh);s.paste(a,(x,y),m)
        d.text((x,y+452),n,font=F(36),fill='#0d1b38');a,m=cut(im,96);s.paste(a,(x+324,y+444),m);d.text((x,y+500),'Phone size',font=F(22),fill='#7a8499')
    s.save(out)
if __name__=='__main__' and len(sys.argv)<2:sheet('/tmp/br/icons2.png')
# python3 icons_bg.py use front  -> puts that picture on the app (iPhones only pick up a new icon when the app is added to the Home Screen again)
if len(sys.argv)>2 and sys.argv[1]=='use':
    im=make(sys.argv[2]).convert('RGB');R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../')
    for n,s in(('icon-512',512),('icon-192',192),('apple-touch-icon',180),('favicon-64',64)):im.resize((s,s),Image.LANCZOS).save(R+n+'.png',optimize=True)
