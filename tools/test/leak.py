# Game styles must not reach the study app: a class name used by both needs its game rule scoped (:where(#tj,#tjhg,#tjby)). python3 tools/test/leak.py
import re,glob,sys
s=open('src/head.html').read()
css=re.sub(r'/\*.*?\*/','',s[s.find('The Job (career mode)'):],flags=re.S)
def names(fs):
    u=set()
    for f in fs:
        for m in re.finditer(r'class(?:Name)?=\\?["\'`]([^"\'`]*)',open(f).read()):u|=set(re.findall(r'(?<![\w${.-])[A-Za-z][\w-]*',m.group(1)))
    return u
A=glob.glob('src/*.js');G=[f for f in A if re.search(r'/job_',f)];O=[f for f in A if not re.search(r'/(job_|boss_)',f)]
both=names(G)&names(O);bad=[]
for m in re.finditer(r'([^{}]+)\{([^{}]*)\}',css):
    for sel in re.split(r',(?![^(]*\))',m.group(1)):
        sel=sel.strip()
        if not sel or sel[0]=='@' or re.search(r'#tj|#wel|gypg|\.gv|#v-|body',sel):continue
        c=re.findall(r'\.([a-zA-Z][\w-]*)',sel)
        if c and c[0]!='end' and c[0] in both and all(x in names(O) for x in c):bad.append(sel+'  {'+m.group(2)[:60])
print('\n'.join(sorted(set(bad))) or 'none');print('LEAKS',len(set(bad)))
