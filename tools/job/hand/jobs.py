# what to draw: [file name, code that returns a picture]. Top views face right; side views face right.
KEYS=['churn','mixer','fire','timber','wreck','grit','show','steam','long','heavy','volt','gold']
CO=['#1f5fd0','#0f9d7a','#e2362b','#f07d1a','#7a3fc4','#ffc400','#d6337c','#2b323d']
JOBS=[('r_'+k,f"const x=RARE.find(z=>z[0]==='{k}');return snap(x[3](),{{v:'card',b:[0,x[2],0,3,-1.2,1.2],w:1000,h:660,fl:1}})") for k in KEYS]
B=lambda c:f"BRAND.name=' ';BRAND.col='{c}';"
for i,c in enumerate(CO):
    JOBS+=[
    (f's_art{i}',B(c)+"const L=lorry('curt',3),g=new T.Group();L.tract.position.x=L.king;g.add(L.body,L.tract);return snap(g,{v:'side',b:[-.3,8.9,-.05,4.05,-1.3,1.3],px:150})"),
    (f's_rig{i}',B(c)+"const L=lorry('box',3),g=new T.Group();g.add(L.body);return snap(g,{v:'side',b:[-.3,7.1,-.05,3.75,-1.3,1.3],px:180})"),
    (f't_tl{i}',B(c)+"const L=lorry('curt',3),g=new T.Group();g.add(L.body);const k=new Kit();for(const z of[-.72,.72])k.box(3.7,3.8,z,7.1,.05,.3,BRAND.col,{r:0,flat:1});g.add(k.build());return snap(g,{v:'top',b:[-.15,7.55,0,4,-1.32,1.32],px:60})"),
    (f't_tr{i}',B(c)+"const L=lorry('curt',3),g=new T.Group();g.add(L.tract);return snap(g,{v:'top',b:[-1.5,2.7,0,4,-1.4,1.4],px:60})"),
    (f't_rg{i}',B(c)+"const L=lorry('box',3),g=new T.Group();g.add(L.body);return snap(g,{v:'top',b:[-.15,7.05,0,4,-1.4,1.4],px:60})"),
    (f't_vn{i}',B(c)+"const L=lorry('parcel',3),g=new T.Group();g.add(L.body);const k=new Kit();k.box(1.75,3.3,0,3.2,.05,.7,BRAND.col,{r:0,flat:1});g.add(k.build());return snap(g,{v:'top',b:[-.15,5.65,0,4,-1.4,1.4],px:60})"),
    (f'deck{i}',f"""const k=new Kit(),c='{c}';k.box(4.2,.78,0,8.6,.2,1,'#23272e',{{r:.03}});for(let i=0;i<21;i++)k.box(.2+i*.4,1.0,0,.38,.12,2.44,i%2?'#b98a58':'#ad7e4d',{{r:.015}});for(const s of[-1,1])k.box(4.2,1.05,s*1.26,8.4,.16,.09,c,{{m:'g',r:.03}});k.box(-.03,1.05,0,.09,.16,2.6,c,{{m:'g',r:.03}});k.box(8.46,1.5,0,.12,1.2,2.6,c,{{m:'g',r:.04}});for(let i=0;i<13;i++)for(const s of[-1,1])k.box(.45+i*.62,1.1,s*1.33,.12,.1,.08,'#dfe3e8',{{m:'c',r:.02}});cab(k,8.7,{{cab:c,bar:1}},1);return snap(k.build(),{{v:'top',b:[-.15,10.85,0,4,-1.42,1.42],px:90}})"""),
    (f'back{i}',B(c)+"const L=lorry('curt',3),g=new T.Group();g.add(L.body);return snap(g,{v:'back',b:[0,1,-.05,3.95,-1.4,1.4],px:230})")]
P={'box':"for(const x of[-.27,.27])for(const z of[-.27,.27])k.box(x,.62,z,.52,.9,.52,'#d9a25f',{r:.03});for(const z of[-.27,.27])for(const x of[-.27,.27])k.box(x,1.08,z,.1,.02,.52,'#f3e3c4',{r:0})",
'drum':"for(const x of[-.27,.27])for(const z of[-.27,.27]){k.cyl(x,.62,z,.262,.86,'#2f6fc6',{n:24,m:'g'});k.cyl(x,1.06,z,.23,.03,'#4d8ae0',{n:24});k.cyl(x+.1,1.08,z+.08,.05,.03,'#e9edf1',{n:12,m:'c'})}",
'brick':"for(let i=0;i<4;i++)for(let j=0;j<5;j++)k.box(-.41+i*.27,.66,-.44+j*.22,.255,.96,.205,(i+j)%2?'#c4603c':'#d8743f',{r:.015});for(const z of[-.24,.24])k.box(0,1.16,z,1.1,.02,.05,'#2f3540',{r:0})",
'sack':"for(const x of[-.27,.27])for(const z of[-.35,0,.35])k.box(x,.55,z,.53,.8,.35,z?'#efe6d2':'#e5d9bf',{r:.12,s:3});for(const x of[-.27,.27])for(const z of[-.35,0,.35])k.box(x,.96,z,.2,.02,.16,'#4b8f5a',{r:0})",
'wrap':"k.box(0,.72,0,1.06,1.1,1.06,'#dbe7f1',{m:'g',r:.07});for(const x of[-.25,.25])for(const z of[-.26,.26])k.box(x,1.25,z,.46,.05,.46,'#c4d5e4',{m:'g',r:.02});k.box(.25,1.29,.26,.26,.02,.18,'#ffffff',{r:0})",
'mach':"k.box(0,.6,0,1.02,.8,1.04,'#ffb400',{m:'g',r:.08});k.cyl(-.1,1.1,-.17,.29,.24,'#3a404a',{n:26});k.cyl(-.1,1.24,-.17,.16,.1,'#c9ced4',{n:20,m:'c'});k.box(.1,1.08,.33,.56,.2,.28,'#2b3038',{r:.04});k.box(.1,1.2,.33,.4,.04,.16,'#7fd4ff',{m:'e',r:.02,flat:1})"}
for n,j in P.items(): JOBS.append(('p_'+n,"const k=new Kit();for(const z of[-.46,0,.46])k.box(0,.08,z,1.08,.14,.16,'#b98a56',{r:.01});k.box(0,.17,0,1.1,.05,1.1,'#c99a66',{r:.01});"+j+";return snap(k.build(),{v:'top',b:[-.58,.58,0,2,-.58,.58],px:160})"))
for n in ['bag','tall','cage']: JOBS.append(('p_'+n,f"return snap(goods('{n}'),{{v:'top',b:[-.58,.58,0,2,-.58,.58],px:160}})"))
for n in ['timb','ply','beam','bars','tube']: JOBS.append(('p_'+n,f"return snap(goods('{n}'),{{v:'top',b:[-.58,.58,0,2,-1.17,1.17],px:140}})"))
# a lorry wheel, seen square on: tyre, steel rim, ten studs. K = good, cut, bald
WH="""const k=new Kit(),g=new T.Group(),K='%s';const pts=[];const add=(r,z)=>pts.push(new T.Vector2(r,z));add(.62,-.3);add(.86,-.34);add(.97,-.24);add(1,-.1);add(1,.1);add(.97,.24);add(.86,.34);add(.62,.3);
const ty=new T.Mesh(new T.LatheGeometry(pts,72).rotateX(Math.PI/2),new T.MeshStandardMaterial({color:'#24262b',roughness:.85}));g.add(ty);
if(K!=='bald')for(let i=0;i<54;i++)k.box(Math.cos(i/54*6.2832)*1.0,Math.sin(i/54*6.2832)*1.0,.1,.05,.055,.3,'#1c1e22',{rz:i/54*6.2832,r:.01});
k.add(new T.TorusGeometry(.845,.012,8,72),0,0,.35,'#4a4e56');k.add(new T.TorusGeometry(.62,.045,12,72),0,0,.3,'#e8ecf0',{m:'c'});
k.cyl(0,0,.16,.6,.06,'#c3c9d0',{rx:Math.PI/2,n:64,m:'c'});k.add(new T.CylinderGeometry(.44,.56,.14,64,1,true),0,0,.24,'#d9dee4',{rx:Math.PI/2,m:'c'});k.cyl(0,0,.3,.44,.05,'#cfd5db',{rx:Math.PI/2,n:64,m:'c'});
for(let i=0;i<10;i++){const a=i/10*6.2832+.314;k.cyl(Math.cos(a)*.51,Math.sin(a)*.51,.27,.05,.09,'#5b636d',{rx:Math.PI/2,n:18})}
k.cyl(0,0,.34,.2,.14,'#8d949c',{rx:Math.PI/2,n:36,m:'c'});k.cyl(0,0,.42,.15,.04,'#6d757f',{rx:Math.PI/2,n:36,m:'c'});
for(let i=0;i<10;i++){const a=i/10*6.2832;k.cyl(Math.cos(a)*.335,Math.sin(a)*.335,.34,.03,.06,'#59626d',{rx:Math.PI/2,n:16,m:'c'})}
if(K==='cut'){for(let i=0;i<9;i++)k.box(.55+Math.sin(i)*.012+i*.012,.68+Math.cos(i*1.7)*.02-i*.028,.345,.09,.02,.02,i%%2?'#e9e2d0':'#c9bfa6',{rz:.6+Math.sin(i*3)*.3,r:0});k.box(.6,.57,.338,.05,.3,.02,'#0a0a0c',{rz:-.4,r:0})}
g.add(k.build());return snap(g,{v:'side',b:[-1.06,1.06,-1.06,1.06,-.4,.4],px:230})"""
for n in ['good','cut','bald']: JOBS.append(('w_'+n,WH%n))
JOBS.append(('w_hub',"""const k=new Kit();k.cyl(0,0,-.15,.66,.2,'#6b5a4c',{rx:Math.PI/2,n:64});k.cyl(0,0,-.03,.6,.06,'#87705c',{rx:Math.PI/2,n:64});k.cyl(0,0,.02,.42,.08,'#8d949c',{rx:Math.PI/2,n:48,m:'c'});for(let i=0;i<10;i++){const a=i/10*6.2832;k.cyl(Math.cos(a)*.335,Math.sin(a)*.335,.16,.028,.24,'#b9c0c7',{rx:Math.PI/2,n:14,m:'c'})}k.cyl(0,0,.18,.2,.26,'#8d949c',{rx:Math.PI/2,n:36,m:'c'});k.cyl(0,0,.32,.15,.04,'#6d757f',{rx:Math.PI/2,n:36,m:'c'});return snap(k.build(),{v:'side',b:[-1.06,1.06,-1.06,1.06,-.4,.4],px:230})"""))
JOBS.append(('t_man',"return snap(man('#d7f23a','#ffffff'),{v:'top',b:[-.42,.42,0,2,-.5,.5],px:90})"))
for i,c in enumerate(['#c9d1da','#3f6fa8','#b5413a']): JOBS.append((f't_car{i}',f"const c=new Kit();c.box(2,.72,0,4.1,.62,1.75,'{c}',{{m:'g',r:.3,s:3}});c.box(1.75,1.22,0,2.3,.6,1.5,'#1b2735',{{m:'g',r:.2,s:3}});c.box(1.75,1.5,0,1.5,.1,1.3,'{c}',{{m:'g',r:.04}});return snap(c.build(),{{v:'top',b:[-.15,4.15,0,2,-1,1],px:60}})"))
JOBS.append(('t_skip',"const k=new Kit();k.box(1.5,.7,0,3,1.3,1.7,'#e0a92a',{m:'g',r:.1});k.box(1.5,1.3,0,2.7,.2,1.45,'#6d5b48',{r:.05});for(let i=0;i<7;i++)k.box(.5+i*.36,1.4,Math.sin(i*2)*.4,.4,.2,.35,['#a98a68','#8b939c','#c4603c'][i%3],{r:.05,rz:.2});return snap(k.build(),{v:'top',b:[-.1,3.1,0,2,-1,1],px:60})"))
# the cash box, four levels: empty, some, half, overflowing. And the golden delivery
BOX="""const k=new Kit(),n=%d,g='#2f8f5b';let sd=7;const R=()=>(sd=(sd*16807)%%2147483647)/2147483647;
const note=(x,y,z,ry,c)=>{k.box(x,y,z,.62,.15,.32,c||(R()<.5?'#3fa06b':'#58b583'),{ry,r:.02});k.box(x,y,z,.14,.156,.33,'#f3e7c0',{ry,r:.005})};const coin=(x,y,z,o)=>k.cyl(x,y,z,.12,.045,'#ffd23a',Object.assign({n:22,m:'g',flat:1},o||{rx:R()*.5-.25,rz:R()*.5-.25}));
k.box(0,.08,0,2.3,.12,1.5,'#1d2a44',{m:'g',r:.04});for(const s of[-1,1]){k.box(0,.45,s*.72,2.3,.8,.1,'#25365a',{m:'g',r:.04});k.box(s*1.1,.45,0,.1,.8,1.5,'#25365a',{m:'g',r:.04})}k.box(0,1.42,-1.0,2.3,1.35,.12,'#25365a',{m:'g',r:.05,rx:-.32});k.box(0,1.42,-.93,2.0,1.08,.04,'#16233d',{m:'g',r:.02,rx:-.32});k.box(0,.5,.8,.44,.44,.1,'#ffcf33',{m:'g',flat:1,r:.06});k.cyl(0,.5,.87,.1,.05,'#16233d',{rx:Math.PI/2,n:18});
const H=[0,.3,.62,.8][n];if(n){k.box(0,.1+H/2,0,2.05,H,1.3,'#4ba776',{r:.02});if(n>1)for(let i=0;i<18;i++)note(-.85+(i%%6)*.34,.14+H,-.45+Math.floor(i/6)*.42,i%%2?.2:-.15);const N=[0,10,16,30][n];for(let i=0;i<N;i++){const e=1-i/N*.75;note((R()-.5)*1.5*(n===3?e:1),.14+H+(n===3?i/N*.85:R()*.1),(R()-.5)*.85*(n===3?e:1),R()*3)}for(let i=0;i<[0,9,18,40][n];i++)coin((R()-.5)*1.8,.24+H+(n===3?.1+R()*.35:0),(R()-.5)*1.05);if(n===3){for(let i=0;i<16;i++)coin((R()-.5)*3.2,.04,.95+R()*.7,{});for(let i=0;i<5;i++)note(-1.5+R()*3.0,.08,1.2+R()*.4,R()*3)}}
const G=k.build(),F=new T.Group();G.position.set(1.6,0,0);F.add(G);return snap(F,{v:'card',b:[0,3.2,0,3,-1,1],w:900,h:700,fl:1})"""
for n in range(4): JOBS.append((f'pot{n}',BOX%n))
JOBS.append(('gift',"const k=new Kit();k.box(1.2,.12,0,1.9,.2,1.5,'#b98a56',{r:.02});k.box(1.2,.95,0,1.7,1.45,1.35,'#ffc21a',{m:'g',flat:1,r:.08});for(const z of[0])k.box(1.2,.95,z,1.76,1.5,.26,'#fff3c4',{m:'g',r:.04});k.box(1.2,.95,0,.26,1.5,1.4,'#fff3c4',{m:'g',r:.04});for(const s of[-1,1])k.add(new T.TorusGeometry(.24,.075,10,24),1.2+s*.24,1.88,0,'#fff3c4',{m:'g',rz:s*.4});return snap(k.build(),{v:'card',b:[0,2.4,0,3,-1,1],w:700,h:560,fl:1})"))
# the heavyweight with the parts it has earned. From the 4th it's in the firm's colour, so one for each of the 8
_HV="BRAND.col='%s';const x=RARE.find(z=>z[0]==='heavy');return snap(x[3](%d),{v:'card',b:[0,x[2],0,3.2,-1.2,1.2],w:1000,h:700,fl:1})"
for n in (1,2,3): JOBS.append((f'r_heavy_{n}',_HV%('#1f5fd0',n)))
for n in (4,5):
    for i,c in enumerate(['#1f5fd0','#0f9d7a','#e2362b','#f07d1a','#7a3fc4','#ffc400','#d6337c','#2b323d']): JOBS.append((f'r_heavy_{n}{i}',_HV%(c,n)))
# the other eleven, with 1 to 5 parts each. Their colours don't change
for k in ('churn','mixer','fire','timber','wreck','grit','show','steam','long','volt','gold'):
    for n in range(1,6): JOBS.append((f'r_{k}_{n}',"const x=RARE.find(z=>z[0]==='%s');return snap(x[3](%d),{v:'card',b:[0,x[2],0,3.2,-1.2,1.2],w:1000,h:700,fl:1})"%(k,n)))
