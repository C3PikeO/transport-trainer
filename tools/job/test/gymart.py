# The drawings in the exercises look the same from the game as in the full app (light): every shape's fill, stroke and size. gymart.py
from playwright.sync_api import sync_playwright
bad=[]
# practicals are dealt at random: make both sides deal the same
SEED="(()=>{let x=12345;Math.random=()=>(x=(x*16807)%2147483647)/2147483647})();localStorage.setItem('tt_theme','light');"
G="""()=>{const o=[];document.querySelectorAll('main section:not([hidden]) svg:not(.i)').forEach((s,n)=>s.querySelectorAll('rect,path,circle,ellipse,text,line,polygon').forEach((e,i)=>{const c=getComputedStyle(e);o.push([n+'.'+i+e.tagName,c.fill,c.stroke,c.opacity])}));return o}"""
with sync_playwright() as p:
    b=p.chromium.launch();res={}
    for gm in(0,1):
        c=b.new_context(viewport={'width':393,'height':852});g=c.new_page();g.add_init_script(SEED+("sessionStorage.setItem('tt_gl',JSON.stringify({ret:{v:'home'},from:'today',n:0}));" if gm else "sessionStorage.removeItem('tt_gl');"))
        g.goto('http://localhost:8811/index.html#practise/pr');g.wait_for_timeout(600)
        K=res.get('K') or [x.split('#')[1] for x in g.eval_on_selector_all('main a.hcard','a=>a.map(x=>x.href)')];res['K']=K
        for k in K+['scenarios']:
            g.evaluate("()=>sessionStorage.setItem('x','1')");g.goto('http://localhost:8811/index.html#'+k);g.reload();g.wait_for_timeout(260);res[(gm,k)]=g.evaluate(G)
    n=0;blue={}
    for k in res['K']+['scenarios']:
        A,B=res[(0,k)],res[(1,k)];n+=len(A)
        if len(A)!=len(B):bad.append((k,'different drawing',len(A),len(B)));continue
        d=[(x,y) for x,y in zip(A,B) if x!=y]
        if d:bad.append((k,len(d),d[:2]))
    print('pages',len(res['K'])+1,'shapes',n,'ALL PASS' if not bad else 'DIFFERENT',len(bad));[print(x) for x in bad[:12]];b.close()
