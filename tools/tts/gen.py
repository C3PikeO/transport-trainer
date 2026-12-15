import json,sys,os,re,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
VOICE=os.environ.get('VOICE','bm_daniel')
k=Kokoro("kokoro-v1.0.onnx","voices-v1.0.bin")
N=json.load(open('narr.json'));topics=sys.argv[1:] or list(N)
SAY=[(r'£([\d,]+)',lambda m:m.group(1).replace(',','')+' pounds'),(r'\bC1\b','C one'),(r'\bD4\b','D four'),(r'\bTM\b','transport manager'),(r'\bCPC\b','C P C'),(r'\bADR\b','A D R'),(r'\bkg\b','kilograms')]
def say(t):
    for a,b in SAY:t=re.sub(a,b,t)
    return t
root='/home/claude/transport-trainer/audio'
timing=json.load(open('timing.json')) if os.path.exists('timing.json') else {}
for tp in topics:
    os.makedirs(f'{root}/{tp}',exist_ok=True);tm=[]
    for i,sents in enumerate(N[tp]):
        parts=[];starts=[];t=0.0;sr=24000
        for s in sents:
            a,sr=k.create(say(s),voice=VOICE,speed=1.0,lang="en-gb")
            starts.append(round(t,2));parts+=[a,np.zeros(int(sr*0.28))];t+=len(a)/sr+0.28
        sf.write('/tmp/sc.wav',np.concatenate(parts),sr)
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/sc.wav','-ac','1','-b:a','48k',f'{root}/{tp}/{i}.mp3'],check=True)
        tm.append(starts);print(tp,i,round(t,1),flush=True)
    timing[tp]=tm
json.dump(timing,open('timing.json','w'))
open('/home/claude/transport-trainer/src/vaudio.js','w').write('// sentence start times (s) for the pre-rendered Kokoro narration in audio/<topic>/<scene>.mp3\nconst VAUD='+json.dumps(timing,separators=(",",":"))+';\n')
