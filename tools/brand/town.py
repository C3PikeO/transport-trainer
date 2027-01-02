# The town for the welcome screen: python3 town.py [name...] writes /tmp/br/w4/<name>.png and box.json. Then welcome_cut.py makes job/wel/*. Needs three and esbuild in /tmp/idle
import sys,os,subprocess,base64,json
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));NM=os.environ.get('NM','/tmp/idle');O='/tmp/br/w4/';os.makedirs(O,exist_ok=True)
# name: width, height, centre x, centre z in metres, pixels a metre
B={'road':(23,13,4,-2.55,80),'field':(18,9.4,0,-4.9,50),'hedge':(11,8,4.2,-1.4,100),'wall':(11,8,4.2,-1.4,100),'rowa':(27,19,3.5,4.4,72),'rowb':(23,18,3.5,4.4,72),'oak':(13,11,1.6,3,90),'oak2':(10,8.4,1.2,2.2,90),'wood':(20,15,1.8,3,66),'bush':(5,4,.2,.4,100),'lamp':(11,10.5,1.4,2.6,100),'sign':(11,8,1.4,1.8,100),'kiln':(31,23,2,4.4,56),'shed':(36,24,4,3.2,56),'van':(7.4,5.6,.6,.8,120)}
if __name__=='__main__':
    subprocess.run([NM+'/node_modules/.bin/esbuild',H+'/town.js','--bundle','--format=iife','--outfile=/tmp/tw.js','--log-level=warning'],check=True,env=dict(os.environ,NODE_PATH=NM+'/node_modules'))
    font=base64.b64encode(open(NM+'/node_modules/@fontsource-variable/rubik/files/rubik-latin-wght-normal.woff2','rb').read()).decode()
    with sync_playwright() as p:
        b=p.chromium.launch(args='--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist'.split());g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.set_default_timeout(300000)
        g.set_content(f"<style>@font-face{{font-family:Rubik;src:url(data:font/woff2;base64,{font});font-weight:300 900}}</style><p style='font:800 20px Rubik'>x</p>");g.evaluate("document.fonts.load('800 40px Rubik')");g.wait_for_timeout(300);g.add_script_tag(path='/tmp/tw.js')
        for n,(w,h,cx,cz,px) in B.items():
            if sys.argv[1:] and n not in sys.argv[1:]:continue
            d=g.evaluate('([n,w,h,cx,cz,px])=>{const[G,flat]=TW.S[n]();return TW.shot(G,w,h,cx,cz,px*2,{flat})}',[n,w,h,cx,cz,px]);open(O+n+'.png','wb').write(base64.b64decode(d.split(',')[1]));print(n,flush=True)
        b.close()
    json.dump(B,open(O+'box.json','w'))
