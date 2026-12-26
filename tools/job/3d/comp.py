# lorry layers for the yard: the lorry itself is solid, its reflection and shadow on the wet ground stay soft
import json,sys,numpy as np,cv2
from PIL import Image
M=json.load(open('yd/meta.json'));C=3.2
order=['02','12','11','03','04','09','08','05','07']
def layer(mode,k):
    b=cv2.imread(f'yd/{mode}.png');a=cv2.imread(f'yd/{mode}_{k}.png');H,W=b.shape[:2];x,y,w,h=M[k];X=min(round(x*W),W-a.shape[1]);Y=min(round(y*H),H-a.shape[0]);c=b[Y:Y+a.shape[0],X:X+a.shape[1]]
    d=cv2.absdiff(a,c).max(2);d=cv2.medianBlur(d,5)
    # silhouette from the clearest light (day), shared by all three
    da=cv2.imread(f'yd/day_{k}.png');db=cv2.imread('yd/day.png')[Y:Y+a.shape[0],X:X+a.shape[1]];s=(cv2.medianBlur(cv2.absdiff(da,db).max(2),5)>16).astype(np.uint8)
    g=int(a.shape[0]*GR.get(k,.70));s[g:]=0;s=cv2.morphologyEx(s,cv2.MORPH_CLOSE,np.ones((11,11),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(s);s=(l==1+st[1:,4].argmax()).astype(np.uint8)
    cs,_=cv2.findContours(s,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);f=np.zeros_like(s);cv2.drawContours(f,cs,-1,255,-1);f=cv2.erode(f,np.ones((3,3),np.uint8));f=cv2.GaussianBlur(f,(3,3),0)
    soft=np.clip((cv2.GaussianBlur(d,(9,9),0).astype(np.float32)-7)*9,0,255);h2,w2=soft.shape;ym=np.clip((np.arange(h2)-g*.86)/(h2*.05),0,1)*np.clip((h2-1-np.arange(h2))/(h2*.16),0,1);xe=np.minimum(np.arange(w2),w2-1-np.arange(w2));xm=np.clip(xe/(w2*.07),0,1)
    if X<=0:xm[:w2//2]=1
    if X+w2>=W:xm[w2//2:]=1
    soft=soft*ym[:,None]*xm[None];al=np.maximum(f,soft).astype(np.uint8)
    o=Image.fromarray(np.dstack([a[:,:,::-1],al]),'RGBA');return o,X,Y
GR={}
if __name__=='__main__':
    for mode,on in(('night',order),('dawn',['02','04','07','11']),('day',['04','07'])):
        b=Image.open(f'yd/{mode}.png').convert('RGB')
        for k in order:
            if k in on:l,X,Y=layer(mode,k);b.paste(l,(X,Y),l)
        b.save(f'yd/{mode}_all.png')
