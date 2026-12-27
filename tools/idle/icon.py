# draws idle/icon.png from the game itself
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':512,'height':512},device_scale_factor=2);g.goto('http://localhost:8811/idle/');g.wait_for_function('window.__yard',timeout=60000)
    g.evaluate("__yard.stop()");g.wait_for_timeout(1200)
    g.evaluate("()=>{const y=__yard,s=y.s;s.tier=1;[0,60,0,0,0,0].forEach((l,i)=>s.r[i].l=l);y.world();const Y=y.Y;Y.step(.01);Y.cam.aspect=1;Y.cam.fov=16;const T=Y.v[1],t=Y.bays[1].position.clone();t.x+=5.6;t.y=1.75;const d=Y.cam.position.clone().sub(Y.cam.position.clone().set(t.x,t.y,t.z)).normalize();Y.cam.position.copy(t).addScaledVector(d,25);Y.cam.lookAt(t);Y.cam.near=5;Y.cam.far=200;Y.cam.updateProjectionMatrix();Y.draw();for(const q of['#hud','#dock','#tags','#over','#side','#fx','#toast','#splash']){const e=document.querySelector(q);if(e)e.style.display='none'}}")
    g.wait_for_timeout(900);g.screenshot(path='/tmp/idle/icon.png');b.close()
Image.open('/tmp/idle/icon.png').convert('RGB').resize((512,512),Image.LANCZOS).save('idle/icon.png')
