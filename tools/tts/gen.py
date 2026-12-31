# python3 tools/tts/gen.py <topic...>   (needs kokoro-v1.0.onnx + voices-v1.0.bin in this folder; run exp.js first)
import json,sys,os,re,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
H=os.path.dirname(os.path.abspath(__file__));R=os.path.abspath(os.path.join(H,'..','..'))
VOICE=os.environ.get('VOICE','bf_emma');SPEED=float(os.environ.get('SPEED','0.9'));GAP=0.6
k=Kokoro(os.path.join(H,"kokoro-v1.0.onnx"),os.path.join(H,"voices-v1.0.bin"))
N=json.load(open(os.path.join(H,'narr.json')));topics=sys.argv[1:] or list(N)
SAY=[(r'\bNEBOSH\b','nebosh'),(r'\bCDG\b','C D G'),(r'\bE0\b','E zero'),(r'\bE1\b','E one'),(r'\bE5\b','E five'),(r'\bID\b','I D'),(r'\bIII-YELLOW\b','category three yellow'),(r'\bII-YELLOW\b','category two yellow'),(r'\bI-WHITE\b','category one white'),(r'\bCOSHH\b','cosh'),(r'\bTILE\b','tile'),(r'\bPPE\b','P P E'),(r'\bRPE\b','R P E'),(r'\bF10\b','F ten'),(r'\bCDM\b','C D M'),(r'\bISO 45001\b','I S O four five double oh one'),(r'\bGNC1\b','G N C one'),(r'\bGNC2\b','G N C two'),(r'\bG N C 1\b','G N C one'),(r'\bG N C 2\b','G N C two'),(r'\bPUWER\b','pew-er'),(r'\bLEV\b','L E V'),(r'\bDGSA\b','D G S A'),(r'\bSADT\b','S A D T'),(r'\bSAPT\b','S A P T'),(r'\bBLEVE\b','blevvy'),(r'\bMAWP\b','M A W P'),(r'\bIBCs\b','I B Cs'),(r'\bIBC\b','I B C'),(r'\bHIN\b','H I N'),(r'\bEAC\b','E A C'),(r'\bIMDG\b','I M D G'),(r'\bICAO\b','I Kay O'),(r'\bRID\b','rid'),(r'\bGHS\b','G H S'),(r'\bNAIR\b','nair'),(r'\bCPR\b','C P R'),(r'\bLQ\b','L Q'),(r'\bEX/III\b','E X three'),(r'\bEX/II\b','E X two'),(r'\bMEMU\b','mem-you'),(r'\bHVO\b','H V O'),(r'\bBK1\b','B K one'),(r'\bBK2\b','B K two'),(r'\bBK3\b','B K three'),(r'\bVC1\b','V C one'),(r'\bVC2\b','V C two'),(r'\bVC3\b','V C three'),(r'\bL4BN\b','L four B N'),(r'\bFL\b','F L'),(r'\b1\.4S\b','one point four S'),(r'\b1\.4G\b','one point four G'),(r'\b1\.3C\b','one point three C'),(r'\bUN (\d)(\d)(\d)(\d)\b',lambda m:'U N '+' '.join({'0':'oh'}.get(c,c) for c in m.groups())),(r'(\d+)°C',r'\1 degrees'),(r'\bmSv/h\b','millisieverts an hour'),(r'\bmSv\b','millisieverts'),(r'\bm³\b','cubic metres'),(r'\bTI\b','T I'),(r'£(\d+)\.(\d\d)',lambda m:m.group(1)+' pounds '+m.group(2)),(r'\b(\d+)p\b',r'\1 pence'),(r'Euro VI\b','Euro six'),(r'Euro IV\b','Euro four'),(r'Euro V\b','Euro five'),(r'\bCO2\b','C O two'),(r'\bHGVs\b','H G Vs'),(r'\bHGV\b','H G V'),(r'\bULEZ\b','you-lez'),(r'\bLEZ\b','L E Z'),(r'\bEXW\b','E X W'),(r'\bDDP\b','D D P'),(r'\bCMR\b','C M R'),(r'\bSDR\b','S D R'),(r'\bRHA\b','R H A'),(r'\bGVMS\b','G V M S'),(r'\bGMR\b','G M R'),(r'\bEORI\b','E O R I'),(r'\bNCTS\b','N C T S'),(r'\bTIR\b','T I R'),(r'\bATA\b','A T A'),(r'\bECMT\b','E C M T'),(r'\bEU\b','E U'),(r'\bGB\b','G B'),(r'\bGDPR\b','G D P R'),(r'\bICO\b','I C O'),(r'\bDPIA\b','D P I A'),(r'£([\d,]+)',lambda m:m.group(1).replace(',','')+' pounds'),(r'\bC1\b','C one'),(r'\bD4\b','D four'),(r'\bTM\b','transport manager'),(r'\bCPC\b','C P C'),(r'\bADR\b','A D R'),(r'\bkg\b','kilograms'),(r'\bVR1\b','V R 1'),(r'\bSTGO\b','S T G O'),(r'\bATP\b','A T P'),(r'\bGHIC\b','G H I C'),(r'\bEHIC\b','E H I C'),(r'\bOCRS\b','O C R S'),(r'\bDVSA\b','D V S A'),(r'\bDVLA\b','D V L A'),(r'\bUN 1203\b','U N one two oh three'),(r'\b1203\b','one two oh three'),(r'\bRIDDOR\b','Riddor'),(r'\bVAT\b','V A T'),(r'\bHMRC\b','H M R C'),(r'\bKPIs\b','K P Is'),(r'\bKPI\b','K P I'),(r'\bSWOT\b','swot'),(r'\bPESTLE\b','pestle'),(r'\bMD\b','M D'),(r'\bmpg\b','miles per gallon'),(r'(\d)%',r'\1 percent'),(r'\bAETR\b','A E T R'),(r'\bUTC\b','U T C'),(r'\bHSE\b','H S E'),(r'\bPAYE\b','P A Y E'),(r'\bAGR\b','A G R'),(r'\bM6\b','M six'),(r'\bPSC\b','P S C'),(r'\bplc\b','P L C'),(r'\bVTG10\b','V T G ten'),(r'\bV5C\b','V five C'),(r'\bFORS\b','fors'),(r'\bCLOCS\b','clocks'),(r'\bLOLER\b','low-ler'),(r'\bAcas\b','Akass'),(r'\bADR\b','A D R')]
# DGSA (Dec 2026): dotted ADR references read as "1 point 1 point 3 point 6"; explosive division + group; extra abbreviations
SAY=[(r'\b\d+(?:\.\d+){2,}\b',lambda m:m.group(0).replace('.',' point ')),(r'\b(\d)\.(\d)([A-Z])\b',r'\1 point \2 \3')]+SAY+[(r'\bMEMUs\b','mem-yous'),(r'\bAT\b','A T'),(r'\bEX\b','E X'),(r'\bADN\b','A D N'),(r'\bV2\b','V two'),(r'\bS1\b','S one'),(r'\bUK\b','U K'),(r'\bPRINCE2 7\b','Prince two seven'),(r'\bPRINCE2\b','Prince two'),(r'\bPID\b','P I D')]
# Dec 2026 edit: working-TM topics and "On the job" scenes
SAY=[(r'\bETIAS\b','ettias'),(r'\bTUPE\b','tew-pee'),(r'\bDQCs\b','D Q Cs'),(r'\bDQC\b','D Q C'),(r'\bPODs\b','proofs of delivery'),(r'\bPOD\b','proof of delivery'),(r'\bDPIAs\b','data protection impact assessments'),(r'\bEL certificate\b',"employers' liability certificate"),(r'\bPCNs\b','penalty charge notices'),(r'\bPCN log\b','penalty charge log'),(r'\bSORN vehicles\b','Declare off the road any vehicles'),(r'\bCPD\b','C P D'),(r'\bDVS\b','D V S'),(r'\bNI\b','N I'),(r'\bHR\b','H R'),(r'\bTMs\b','transport managers')]+SAY
def say(t):
    art=t.startswith('A ')
    for a,b in SAY:t=re.sub(a,b,t)
    return ay(t,art)
# the letter A on its own was read as the word "a" ("uh D R", "D V S uh": Mitchell, 31 Dec 2026). "eigh" comes out as AY. A capital A is only the word when it starts a sentence
def ay(t,art=False):
    def f(m):
        i=m.start();pre=t[:i].rstrip(' "\u201c\u2018\'(');nx=t[m.end():m.end()+2]
        if i==0 or not pre:return 'A' if art or re.match(r' [a-z]',nx) else 'eigh'
        if pre[-1] in '.?!:' and re.match(r' (?:[a-z]|[A-Z][a-z])',t[m.end():m.end()+3]):return 'A'
        return 'eigh'
    return re.sub(r"(?<![\w'])A(?![\w'])",f,t)
def render(sents,out):
    parts=[];starts=[];t=0.0;sr=24000
    for s in sents:
        a,sr=k.create(say(s),voice=VOICE,speed=SPEED,lang="en-gb")
        starts.append(round(t,2));parts+=[a,np.zeros(int(sr*GAP))];t+=len(a)/sr+GAP
    sf.write('/tmp/sc.wav',np.concatenate(parts),sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/sc.wav','-ac','1','-b:a','48k',out],check=True)
    return starts,t
tf=os.path.join(H,'timing.json');timing={}
va=os.path.join(R,'src','vaudio.js')
if os.path.exists(va):
    s=open(va).read();a=s.index('const VAUD=')+11;timing=json.loads(s[a:s.index(';',a)])
for tp in topics:
    d=os.path.join(R,'audio',tp);os.makedirs(d,exist_ok=True);tm=[]
    for f in os.listdir(d):os.remove(os.path.join(d,f))
    for i,sc in enumerate(N[tp]):
        st,t=render(sc['b'],os.path.join(d,f'{i}.mp3'));tm.append(st)
        if 'f' in sc:render(sc['f'],os.path.join(d,f'{i}f.mp3'))
        print(tp,i,round(t,1),flush=True)
    timing[tp]=tm
import hashlib
ver={}
for tp in timing:
    h=hashlib.md5()
    d=os.path.join(R,'audio',tp)
    for f in sorted(os.listdir(d)):h.update(open(os.path.join(d,f),'rb').read())
    ver[tp]=h.hexdigest()[:8]
open(va,'w').write('// sentence start times (s) for the pre-rendered Kokoro narration in audio/<topic>/<scene>.mp3 (generated by tools/tts/gen.py)\nconst VAUD='+json.dumps(timing,separators=(",",":"))+';\n// audio version per topic (cache-busting)\nconst VAUDV='+json.dumps(ver)+';\n')
