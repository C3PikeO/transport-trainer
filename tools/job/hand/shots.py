# Pictures for the hands-on games (job/h/*.webp). python3 tools/job/hand/shots.py [name...]  Needs three and esbuild in /tmp/idle (see src/idle/build.sh) and Playwright.
import sys,os,subprocess,base64,io
from PIL import Image
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));R=os.path.abspath(H+'/../../..');NM=os.environ.get('NM','/tmp/idle')
subprocess.run([NM+'/node_modules/.bin/esbuild',H+'/shots.js','--bundle','--format=iife','--outfile=/tmp/hs.js','--log-level=warning'],check=True,env=dict(os.environ,NODE_PATH=NM+'/node_modules'))
A='--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist'.split()
font=base64.b64encode(open(NM+'/node_modules/@fontsource-variable/rubik/files/rubik-latin-wght-normal.woff2','rb').read()).decode()
def crop(im): # the rare lorries: fill the card, all the same shape
    a=im.getchannel('A').point(lambda v:255 if v>12 else 0).getbbox();x0,y0,x1,y1=a;w,h=x1-x0,y1-y0;W=max(w,h*1.5)*1.06;H=W/1.5;cx,cy=(x0+x1)/2,(y0+y1)/2
    return im.crop((int(cx-W/2),int(cy-H/2),int(cx+W/2),int(cy+H/2))).resize((480,320),Image.LANCZOS)
def run(jobs,out=R+'/job/h',q=86):
    os.makedirs(out,exist_ok=True)
    with sync_playwright() as p:
        b=p.chromium.launch(args=A);g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.on('console',lambda m:print(m.text) if m.type=='error' else None)
        g.set_content(f"<style>@font-face{{font-family:Rubik;src:url(data:font/woff2;base64,{font});font-weight:300 900}}</style><p style='font:900 20px Rubik'>x</p>");g.evaluate("document.fonts.load('900 40px Rubik')");g.wait_for_timeout(300);g.add_script_tag(path='/tmp/hs.js')
        for n,js in jobs:
            d=g.evaluate('()=>{const{goods,snap,T,Kit,BRAND,lorry,wheel,cab,car,man,label,RARE}=HS;'+js+'}');im=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1])));im=crop(im) if n[:2]=='r_' or n[:3] in ('pot','gif') else im;im.save(f'{out}/{n}.webp',quality=q,method=6);print(n,im.size,os.path.getsize(f'{out}/{n}.webp'))
if __name__=='__main__':
    from jobs import JOBS
    w=sys.argv[1:];run([j for j in JOBS if not w or any(j[0].startswith(x) for x in w)])
