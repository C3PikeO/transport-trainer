# App icons that go with the number plate on the welcome screen: python3 plate_icons.py OUT_SHEET, or: python3 plate_icons.py use <plate|doors|front>
import sys,os,base64
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from title import L
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from playwright.sync_api import sync_playwright
def word(t,cx,y,h,c='#111'):
    k=h/79;W=lambda q:(14 if q=='I' else 18 if q==' ' else 50)+11;w=sum(W(q) for q in t)-11;x=cx/k-w/2;o=''
    for q in t:o+='' if q==' ' else f'<path d="{L[q][1]}" transform="translate({x:.2f} 0)" fill="none" stroke="{c}" stroke-width="14" stroke-linejoin="round"/>';x+=W(q)
    return f'<g transform="translate(0 {y}) scale({k:.4f})">{o}</g>'
def plate(x,y,w,h,col,r=34,b=9):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{col}"/><rect x="{x+b*1.7}" y="{y+b*1.7}" width="{w-b*3.4}" height="{h-b*3.4}" rx="{r-b*1.4}" fill="none" stroke="#111" stroke-width="{b}"/>'
S=lambda b:f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1024" height="1024" viewBox="0 0 1024 1024">{b}</svg>'
Y='#ffc907'
def i_plate():
    sc=''.join(f'<circle cx="{x}" cy="238" r="27" fill="#d9ac00"/><path d="M{x-14} 224L{x+14} 252" stroke="#8a6c00" stroke-width="9"/>' for x in(196,828))
    return S(f'<rect width="1024" height="1024" fill="{Y}"/><rect x="50" y="50" width="924" height="924" rx="186" fill="none" stroke="#111" stroke-width="20"/>{sc}{word("IDLE",512,150,176)}{word("TM",512,388,452)}')
def i_doors():
    # the back of a lorry, straight on: two doors, lock bars and hinges, lamps, and the plate big enough to read on a phone
    o='<rect width="1024" height="1024" fill="#1d2430"/><rect x="40" y="0" width="944" height="700" fill="#2467d6"/><rect x="40" y="0" width="944" height="34" fill="#174a9f"/><rect x="40" y="0" width="30" height="700" fill="#1c55b5"/><rect x="954" y="0" width="30" height="700" fill="#1c55b5"/><rect x="505" y="34" width="14" height="666" fill="#103a82"/>'
    for s in(1,-1):
        X=lambda v:512+s*v
        for v in(112,300):o+=f'<rect x="{X(v)-13}" y="34" width="26" height="666" rx="6" fill="#d8dee6"/><rect x="{X(v)+5}" y="34" width="8" height="666" fill="#a3adba"/>'+''.join(f'<rect x="{X(v)-32}" y="{y}" width="64" height="34" rx="9" fill="#8a95a5"/>' for y in(92,330))
        o+=f'<rect x="{min(X(112),X(226))}" y="248" width="114" height="26" rx="13" fill="#eef2f6"/>'
        for y in(110,300):o+=f'<rect x="{min(X(400),X(452))}" y="{y}" width="52" height="30" rx="6" fill="#8a95a5"/>'
    o+='<rect x="0" y="690" width="1024" height="60" fill="#2f3846"/><rect x="0" y="750" width="1024" height="274" fill="#1a202a"/>'
    for x in(24,1000-124):o+=f'<rect x="{x}" y="716" width="124" height="92" rx="16" fill="#0f1319"/><rect x="{x+10}" y="726" width="104" height="72" rx="10" fill="#e3261b"/><rect x="{x+(10 if x<500 else 76)}" y="726" width="38" height="72" rx="10" fill="#ff9d1a"/>'
    return S(o+'<rect x="168" y="452" width="688" height="470" rx="52" fill="#0b0f16" opacity=".28"/>'+plate(168,434,688,470,Y,52,13)+word('IDLE',512,478,116)+word('TM',512,628,232))
def i_front():
    f=base64.b64encode(open('/tmp/br/i2/front_close.png','rb').read()).decode()
    return S(f'<image width="1024" height="1024" href="data:image/png;base64,{f}"/><rect x="172" y="652" width="680" height="222" rx="34" fill="#000" opacity=".25"/>'+plate(172,636,680,222,'#fbfbf7',34,9)+word('IDLE TM',512,685,124))
def draw(ks):
    R={}
    with sync_playwright() as p:
        b=p.chromium.launch();g=b.new_page(viewport={'width':1024,'height':1024})
        for k in ks:g.set_content('<style>body{margin:0}svg{display:block}</style>'+globals()['i_'+k]());g.wait_for_timeout(200);g.screenshot(path=f'/tmp/br/i2/p_{k}.png');R[k]=Image.open(f'/tmp/br/i2/p_{k}.png').convert('RGB')
        b.close()
    return R
RT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../')
def use(k):
    im=draw([k])[k]
    for n,s in(('icon-512',512),('icon-192',192),('apple-touch-icon',180),('favicon-64',64)):im.resize((s,s),Image.LANCZOS).save(RT+n+'.png',optimize=True)
def sheet(out,names,cur=None):
    F=lambda s:ImageFont.truetype('/tmp/br/rubik900.ttf',s);R=draw([k for k,_ in names]);n=len(names);W=60+n*480;im=Image.new('RGB',(W,760),'#f3f5f8');d=ImageDraw.Draw(im)
    def put(a,x,y,s):
        m=Image.new('L',(s*4,s*4),0);ImageDraw.Draw(m).rounded_rectangle((0,0,s*4-1,s*4-1),s*.9,fill=255);im.paste(a.resize((s,s),Image.LANCZOS),(x,y),m.resize((s,s),Image.LANCZOS))
    for i,(k,t) in enumerate(names):x=60+i*480;d.text((x,34),t,font=F(36),fill='#0d1b38');put(R[k],x,100,420);put(R[k],x,566,120);d.text((x+150,606),'On your phone',font=ImageFont.truetype('/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf',26),fill='#68748a')
    im.save(out,quality=93)
if __name__=='__main__':
    if sys.argv[1]=='use':use(sys.argv[2])
    else:sheet(sys.argv[1],[('plate','1  Plate'),('doors','2  Back doors'),('front','3  Head on')])
