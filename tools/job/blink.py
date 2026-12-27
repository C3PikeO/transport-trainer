# Cuts the blink patches: python3 tools/job/blink.py <folder with ch/<who>_e0.png and _e1.png> (rendered by tools/job/3d/blink.py). Only what changes between open and shut is kept, with a soft edge, so it fits every mood.
import sys,os
from PIL import Image,ImageChops,ImageFilter
R=sys.argv[1];O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../job/c')
for k in 'priya clive ron gary dean marek shaz bev kyle imran mick helen officer tc tyler colin'.split():
    a=Image.open(f'{R}/ch/{k}_e0.png').convert('RGBA');b=Image.open(f'{R}/ch/{k}_e1.png').convert('RGBA')
    d=ImageChops.difference(a.convert('RGB'),b.convert('RGB'));r,g,c=d.split();m=ImageChops.lighter(ImageChops.lighter(r,g),c).point(lambda v:255 if v>34 else 0)
    m=m.filter(ImageFilter.MedianFilter(3)).filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(1.6));b.putalpha(ImageChops.multiply(m,b.getchannel('A')));b.save(f'{O}/{k}_b.webp',quality=88,method=4)
    print(k,b.size,m.getbbox())
