from toy import *
w=512
start(w,w,24);g=lorry();g.rotation_euler=(0,0,-P/2);sun((-.5,-1,1.3));world('#cfe4ff',.75);shadow()
cam((0,-16,2.6),(0,0,1.72),92);render('/tmp/br/f.png')
start(w,w,24);g=lorry();g.rotation_euler=(0,0,-P/2+.62);sun((-.5,-1,1.3));world('#cfe4ff',.75);shadow()
cam((0,-17,4.6),(.55,0,1.55),78);render('/tmp/br/q.png')
