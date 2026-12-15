# python3 tools/tts/check.py [topic...]  - checks every sentence start in VAUD against the real audio (silence detection)
import json,os,re,subprocess,sys
H=os.path.dirname(os.path.abspath(__file__));R=os.path.abspath(os.path.join(H,'..','..'))
s=open(os.path.join(R,'src','vaudio.js')).read();V=json.loads(s[s.index('const VAUD=')+11:s.index(';',s.index('const VAUD='))])
bad=0;n=0
for tp in (sys.argv[1:] or V):
    for i,starts in enumerate(V[tp]):
        f=os.path.join(R,'audio',tp,f'{i}.mp3')
        o=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','silencedetect=noise=-38dB:d=0.35','-f','null','-'],capture_output=True,text=True).stderr
        ends=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',o)]
        dur=float(re.search(r'Duration: (\d+):(\d+):([\d.]+)',o).group(3))
        for j,t in enumerate(starts[1:],1):
            n+=1;near=min(ends,key=lambda e:abs(e-t)) if ends else 99
            if abs(near-t)>0.25:bad+=1;print(f'{tp} scene {i} sentence {j}: timing {t}s, audio starts {near:.2f}s')
        if starts and starts[-1]>dur:bad+=1;print(f'{tp} scene {i}: last start {starts[-1]} beyond duration {dur}')
print(f'checked {n} sentence starts, {bad} off by more than 0.25 s')
