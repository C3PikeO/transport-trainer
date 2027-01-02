# The name on the welcome screen. Mitchell picked the number plate (plate()), 2 Jan 2027; the headboard and the road sign are the two he didn't pick.
# python3 title.py writes job/wel/title.svg, which build.py puts inside the page. headboard() and sign() need the fonts in /tmp/fonts (npm @fontsource/bevan, norican, overpass)
import os
import math,glob
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.svgPathPen import SVGPathPen
def font(n,w='400'):return TTFont(glob.glob(f'/tmp/fonts/node_modules/@fontsource/{n}/files/{n}-latin-{w}-normal.woff2')[0])
def segs(f,t,track=0):
    """flattened outlines of a line of text, y down, baseline at 0, in units of the em"""
    gs=f.getGlyphSet();cm=f.getBestCmap();u=f['head'].unitsPerEm;x=0;C=[]
    for ch in t:
        n=cm[ord(ch)];p=DecomposingRecordingPen(gs);gs[n].draw(p);cur=None;c=[]
        for op,a in p.value:
            if op=='moveTo':c=[a[0]];cur=a[0]
            elif op=='lineTo':
                b=a[0];k=max(1,int(math.dist(cur,b)/u*40));c+=[(cur[0]+(b[0]-cur[0])*i/k,cur[1]+(b[1]-cur[1])*i/k) for i in range(1,k+1)];cur=b
            elif op=='curveTo':
                p0,p1,p2,p3=cur,*a;c+=[tuple((1-s)**3*p0[j]+3*(1-s)**2*s*p1[j]+3*(1-s)*s*s*p2[j]+s**3*p3[j] for j in(0,1)) for s in[i/14 for i in range(1,15)]];cur=p3
            elif op=='qCurveTo':
                pts=list(a)
                for i in range(len(pts)-1):
                    q=pts[i];e=pts[i+1] if i==len(pts)-2 else ((q[0]+pts[i+1][0])/2,(q[1]+pts[i+1][1])/2)
                    c+=[tuple((1-s)**2*cur[j]+2*(1-s)*s*q[j]+s*s*e[j] for j in(0,1)) for s in[i_/10 for i_ in range(1,11)]];cur=e
            elif op in('closePath','endPath'):C.append([((X+x)/u,-Y/u) for X,Y in c])
        x+=f['hmtx'][n][0]+track*u
    return C
def box(C):xs=[p[0] for c in C for p in c];ys=[p[1] for c in C for p in c];return min(xs),min(ys),max(xs),max(ys)
def warp(C,X,W,top,bot):
    """stretch the line to start at X, W wide, between two edges: top(u) and bot(u), u from 0 to 1"""
    x0,y0,x1,y1=box(C);return [[(X+(p[0]-x0)/(x1-x0)*W,(lambda u,v:top(u)+(bot(u)-top(u))*v)((p[0]-x0)/(x1-x0),(p[1]-y0)/(y1-y0))) for p in c] for c in C]
def put(C,X,Y,S):return [[(X+p[0]*S,Y+p[1]*S) for p in c] for c in C]
d=lambda C:''.join('M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in c)+'z' for c in C)
def shade(D,n,col,dx=-1,dy=1,st=2):return ''.join(f'<path d="{D}" transform="translate({dx*i},{dy*i})" fill="{col}"/>' for i in range(n,0,-st))
def svg(w,h,b,y=0):return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h-y}" viewBox="0 {y} {w} {h-y}">{b}</svg>'
# A: painted on the headboard of a British haulier's lorry. The two words lock together along a curve
def headboard():
    W,H=1300,690;U=font('bevan');arc=lambda u:4*u*(1-u)
    T=d(warp(segs(U,'TRANSPORT',.015),118,1076,lambda u:240,lambda u:440-52*arc(u)));M=d(warp(segs(U,'MANAGER',.015),168,976,lambda u:474-52*arc(u),lambda u:592))
    I=segs(font('norican'),'Idle');x0,y0,x1,y1=box(I);S=104/(y1-y0);w=(x1-x0)*S;I=d(put(I,650-w/2-x0*S,101-y0*S,S))
    board=lambda m:f'M{m} {150+m*.1} Q{m} {112+m} {m+40} {112+m} H390 Q500 {112+m} 540 {m+78} Q575 {m+56} 650 {m+56} Q725 {m+56} 760 {m+78} Q800 {112+m} 910 {112+m} H{W-m-40} Q{W-m} {112+m} {W-m} {150+m*.6} V{H-m-40} Q{W-m} {H-m} {W-m-40} {H-m} H{m+40} Q{m} {H-m} {m} {H-m-40}z'
    fl=lambda s:f'<g transform="translate(650 0) scale({s} 1)"><path d="M150 172H540M150 188H500" fill="none" stroke="#e9b44c" stroke-width="6"/></g>'
    return svg(W,H,f'<path d="{board(4)}" fill="#123f35"/><path d="{board(20)}" fill="none" stroke="#e9b44c" stroke-width="6"/>{fl(1)}{fl(-1)}<path d="{I}" fill="#fff3d6"/>'+shade(T,20,'#082019')+shade(T,13,'#c8322b')+f'<path d="{T}" fill="#fff3d6"/>'+shade(M,20,'#082019')+shade(M,13,'#c8322b')+f'<path d="{M}" fill="#fff3d6"/>',54)
# B: a British motorway sign
def sign():
    W,H=1320,624;f=font('overpass','700');S=196;o=''
    for t,y,z in(('Idle',158,112),('Transport',344,204),('Manager',520,204)):o+=f'<path d="{d(put(segs(f,t,.0),272,y,z))}" fill="#fff"/>'
    ar='<path d="M128 514 V186 H86 L146 82 L206 186 H164 V514z" transform="translate(6 10)" fill="#fff"/>'
    return svg(W,H,f'<rect width="{W}" height="{H}" rx="52" fill="#0a5ba8"/><rect x="15" y="15" width="{W-30}" height="{H-30}" rx="39" fill="none" stroke="#fff" stroke-width="13"/>{ar}{o}')
# C: a rear number plate. British plate letters: 79 high, 50 wide, one stroke of 14 (drawn here, not a font)
L={'I':[7,'M7 0V79'],'D':[50,'M7 7V72H30Q43 72 43 59V20Q43 7 30 7z'],'L':[50,'M7 0V72H50'],'E':[50,'M50 7H7V72H50M7 38H42'],'T':[50,'M0 7H50M25 7V79'],'R':[50,'M7 79V7H32Q43 7 43 18V31Q43 42 32 42H7M29 42L43 79'],'A':[50,'M5 79L21 7H29L45 79M11 56H39'],'N':[50,'M7 79V7H12L38 72H43V0'],'S':[50,'M43 24V20Q43 7 30 7H20Q7 7 7 20V25Q7 35 18 38L32 42Q43 45 43 55V59Q43 72 30 72H20Q7 72 7 59V55'],'P':[50,'M7 79V7H32Q43 7 43 18V33Q43 44 32 44H7'],'O':[50,'M20 7H30Q43 7 43 20V59Q43 72 30 72H20Q7 72 7 59V20Q7 7 20 7z'],'M':[50,'M7 79V7H11L25 42L39 7H43V79'],'G':[50,'M43 25V20Q43 7 30 7H20Q7 7 7 20V59Q7 72 20 72H30Q43 72 43 59V42H26']}
def plate():
    k=2.08;o='';W,H=1260,584
    for i,t in enumerate(('IDLE','TRANSPORT','MANAGER')):
        w=sum((14 if c=='I' else 50)+11 for c in t)-11;z=.52 if i==0 else 1;x=(W/k/z-w)/2;y=(27,82,175)[i];o+=f'<g transform="translate(0 {y}) scale({z})">'
        for c in t:o+=f'<path d="{L[c][1]}" transform="translate({x:.1f} 0)" fill="none" stroke="#111" stroke-width="14" stroke-linejoin="round"/>';x+=(14 if c=='I' else 50)+11
        o+='</g>'
    sc=''.join(f'<circle cx="{x}" cy="98" r="15" fill="#d9ac00"/><path d="M{x-8} 90L{x+8} 106" stroke="#8a6c00" stroke-width="5"/>' for x in(150,W-150))
    return svg(W,H,f'<rect width="{W}" height="{H}" rx="40" fill="#ffc907"/><rect x="13" y="13" width="{W-26}" height="{H-26}" rx="29" fill="none" stroke="#111" stroke-width="6"/>{sc}<g transform="scale({k})">{o}</g>')
if __name__=='__main__':open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../job/wel/title.svg'),'w').write(plate())
