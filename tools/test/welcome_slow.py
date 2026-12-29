from playwright.sync_api import sync_playwright
from PIL import Image
import sys
kb=int(sys.argv[1])
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':393,'height':700},device_scale_factor=1);g=c.new_page();s=c.new_cdp_session(g);s.send('Network.enable');s.send('Network.emulateNetworkConditions',{'offline':False,'latency':80,'downloadThroughput':kb*1024,'uploadThroughput':kb*1024})
    g.add_init_script("localStorage.setItem('tt_job_no3d','1')");g.goto('http://localhost:8811/',wait_until='commit');L=[]
    g.wait_for_selector('#wel:not([hidden])',timeout=60000,state='attached')
    for i in range(10):
        f=f'/tmp/rv/s/sl{i}.png';g.screenshot(path=f);L.append(f);print(i,g.evaluate("[document.querySelector('#wel').className,document.readyState,[...document.querySelectorAll('.wl-pp')].filter(i=>i.complete&&i.naturalWidth).length]"));g.wait_for_timeout(350)
    b.close()
s=Image.new('RGB',(2000,356))
for i,f in enumerate(L):s.paste(Image.open(f).resize((198,352)),(i*200,0))
s.save('/tmp/rv/s/sl.png')
