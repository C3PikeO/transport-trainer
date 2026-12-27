# the same check as len.py for the first Monday, the DVSA visit and the inquiry
from playwright.sync_api import sync_playwright
# first Monday: best replies marked by hand (indexes in written order), then the visit and the inquiry by score
B={'marek1/a':[1],'marek1/when':[0,1],'clive1/out':[1],'clive1/proof':[0,1],'clive1/says':[0],'rav1/a':[0],'letter/a':[0],'helenLate/a':[0],'ronStopBad/a':[0],'bevStop/a':[0],'kylePol/a':[0],'bridge/a':[1,2],'bridge/file':[0],'marekTired/a':[0],'priyaTC/d':[0],'clive2/k1':[0],'clive2/f2':[0],'clive2/f3':[0],'clive2/n1':[0,1],'clive2/v3':[0],'clive2/s1':[0],'clive2/end':[0],'helenWarn/a':[0],'brkfail/a':[0]}
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page()
    g.add_init_script("localStorage.setItem('tt_job_tut','1');localStorage.setItem('tt_job_snd','0');localStorage.setItem('tt_job_no3d','1')")
    g.goto('http://localhost:8811/index.html#job');g.wait_for_timeout(500);g.evaluate("document.querySelector('[data-tj=new],[data-tj=newask],[data-tj=newweek],[data-tj=start]')?.click()");g.wait_for_timeout(300)
    n=lo=sh=0
    for k,v in B.items():
        i,a=k.split('/');L=g.evaluate("([i,a])=>__tj.TJT[i].n[a].o.map(o=>o.t.length)",[i,a]);w=[x for j,x in enumerate(L) if j not in v];r=[L[j] for j in v];n+=1
        if min(r)>max(w):lo+=1
        if max(r)<min(w):sh+=1
    print('Monday',n,'longest',lo,'shortest',sh)
    for l in g.evaluate(r"""()=>{const J=__tj,s=J.TJ.s;s.wv={v:'05',f:[{w:'tyre',sd:'n',x:'A tyre.',hit:1}]};s.res=s.res||[];const out=[];const src={};for(const id of ['v1:0','v2:0','p1:0']){const T=J.tjTx(id);for(const a in T.n){const O=T.n[a].o||[];if(O.length<2)continue;out.push(id+'/'+a+' '+O.map(o=>{const m=o.do&&String(o.do);const k=JSON.stringify(s.res);if(o.do)try{o.do()}catch(e){}const v=(s.res[s.res.length-1]||{}).o;s.res=JSON.parse(k);return (o.pf?'*':'')+o.t.length+'='+v+' '+o.t}).join(' | '))}}return out}"""):print(l)
    b.close()
