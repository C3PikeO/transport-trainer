# New blink patches: the whole eye area, open and shut, so the difference gives a soft-edged patch (tools/job/blink.py cuts them).
import sys,os
from chars import *
import lib
os.makedirs('ch',exist_ok=True)
for k in (sys.argv[1].split(',') if len(sys.argv)>1 else list(C)):
    reset(30,480,600);O=build(k);turn();light();cam((0,-4.2,.0),(0,0,-.265),72)
    R=lib.S.render;R.use_border=True;R.use_crop_to_border=True;R.border_min_x,R.border_max_x,R.border_min_y,R.border_max_y=.28,.72,.56,.80
    for b in (0,1):show(O,'n',False,bool(b));render(f'ch/{k}_e{b}.png')
