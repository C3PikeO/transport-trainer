// ===== The Job: the opening. Rain, a text from Clive, a dark office, a pretend driver, then the desk appears one thing at a time =====
TJC.dave={n:"Dave Dave",r:"Definitely a driver"};
Object.assign(TJE,{tg1:["\"Dave\" says he drove 01 round the yard at 05:00 this morning.","v","road"],tg2:["01 has no gearbox. It's in a box under Mick's bench.","v","road"]});
Object.assign(TJT,{
tut1:{who:"priya",kind:"face",n:{
a:{s:[["priya","Morning! Sorry. Did I make you jump?","h"],["priya","I'm Priya. I run the traffic desk. You must be the new transport manager.","n"]],o:[{t:"Do you always sit in the dark?",go:"b"},{t:"That's me. Where do I start?",go:"c"}]},
b:{s:[["priya","It saves on the electric. Clive loves it.","h"]],o:[{t:"Where do I start?",go:"c"}]},
c:{s:[["priya","Clive gives people a contract. I give them a test.","h"],["priya","There's a driver at the hatch. Work out if he's getting his keys. I'll be timing you.","n"]],o:[{t:"Go on, then.",go:"!"},{t:"What if I get it wrong?",go:"d"}]},
d:{s:[["priya","Then he drives off in the wrong lorry, and we all stand here and wave.","h"]],o:[{t:"Go on, then.",go:"!"}]}}},
tut2:{who:"dave",kind:"face",n:{
a:{s:[["dave","Well? Have you got my keys? Paris won't wait.","n"]],o:[{t:"01 has no gearbox. It's in a box under a bench.",go:"win",need:"tg2"},{t:"Nice sunglasses.",go:"no2"},{t:"Here you go. Have a lovely time in Paris.",go:"no1"}]},
no1:{s:[["dave","Lovely. I'll just start it up.","h"],["dave","It's making a funny noise. It's also not moving.","w"]],o:[{t:"Give me those keys back.",go:"a2"}]},
no2:{s:[["dave","Thank you. They're my wife's.","h"]],o:[{t:"About those keys...",go:"a2"}]},
a2:{s:[["dave","So. Am I going to Paris?","n"]],o:[{t:"01 has no gearbox. It's in a box under a bench.",go:"win",need:"tg2"},{t:"Go on. Off you go.",go:"no1"}]},
win:{s:[["dave","Ah.","w"],["dave","I should have moved that box.","n"]],o:[{t:"Who are you, really?",go:"r"}]},
r:{s:[["mick","Mick. I run the workshop. You found the gearbox, then.","h"],["priya","You'd be surprised how many people just give him the keys.","h"]],o:[]}}}});
const TJTC=()=>TJ.ui.tut;
// at = what the light falls on, ok = the tap that does it, tap = a tap that only moves the tour on, open = what appears on the desk
const TJU=[
{open:"hatch",at:"#tjroom .ycall>span",at2:'#tjroom [data-tj="go:hatch"]',dn:54,ok:/^go:hatch$/,t:"See him by the office? Drivers come to the hatch when they want something. Tap him."},
{at:'[data-tj="doc:tutA"]',ok:/^doc:tutA$/,t:"He's put his check sheet on the counter. Always read that first."},
{low:1,ok:/^mark:/,t:"One of these lines can't be true. Tap it when you spot it, or tap a few and see."},
{at:'#tjdoc .tjx',ok:/^docx$/,t:"I don't like the sound of that either. It's in your notebook now. Close the sheet."},
{at:'#tjpan .tjbk',ok:/^back$/,t:"Never take one bit of paper's word for it. Go back to the yard."},
{open:"cab",at:'#tjroom [data-tj="go:cab"]',ok:/^go:cab$/,t:"Every lorry has a file. Let's see what it says about 01."},
{at:'[data-tj="doc:tutB"]',ok:/^doc:tutB$/,t:"There it is. Pull it out."},
{low:1,ok:/^mark:/,t:"Now find the line that gives him away."},
{at:"#tjroom .ycall>span",at2:'#tjroom [data-tj="go:hatch"]',dn:54,ok:/^go:hatch$/,t:"Got him. When two notes don't fit, you can use them on people. Go and tell him."},
{pass:1},
{open:"window",at:'#tjroom .yt[data-i="1"] b',at2:'#tjroom [data-tj="go:cab"]',tap:/^lor:/,t:"These are your lorries. Tap one to see who's taking it, open its file, or walk round it with a torch."},
{open:"board",at:'#tjroom [data-tj="go:board"]',tap:/^go:board$/,t:"Who's going where, and when they have to leave."},
{open:"phone",at:'#tjroom [data-tj="go:phone"]',tap:/^go:phone$/,t:"The phone. It never stops ringing. Mick's on here too, for when something needs fixing."},
{open:"office",at:'#tjroom [data-tj="go:office"]',tap:/^go:office$/,t:"Your office. The post, the computer and all the keys. No keys, no lorry. That's how you say no."},
{hud:1,at:'#tjhud .tjclk',tap:/^(pause|menu)$/,t:"Your clock. Tap it to stop time. The arrows next to it skip ahead until something happens."},
{at:'#tjhud [data-tj="help"]',tap:/^help$/,t:"And if you're stuck, that's me. Tap my face on any screen."}];
function tjTutStart(){tjHush();tjMusic(0);TJ.s=tjNew();TJ.s.tut=1;TJ.s.open={};TJ.ui={scr:"caps",tut:{i:-1}};TJLAST={};tjAc();tjMusic(1);tjPaint()}
const tjSkip=()=>`<button type="button" class="tjskip" data-tj="skiptut">Skip the tutorial</button>`;
const tjCaps=()=>`<div class="tjcaps">${tjSkip()}<div class="tjcpt"><p>Monday 11 January.</p><p>12 minutes past 5. Raining.</p><p>On Friday, somebody gave you a job.</p><p>The last person to do it left before Christmas, and nobody will tell you why.</p>${tjBtn("capsnext","Get out of the car","pri wide")}</div></div>`;
function tjTutTexts(){TJ.ui.scr="intro";tjMusic(0);tjSfx("ins");tjTalk("voicemail")}
// ---------- the light switch
let TJDK=0,TJPT=null;
function tjRect(){const p=tjPort()?"p":"l",w=innerWidth,h=innerHeight,ar=p==="p"?860/1560:16/9;let rw=w,rh=w/ar;if(rh<h){rh=h;rw=h*ar}return{p,x:(w-rw)/2,y:p==="p"?Math.min(0,(h-rh)*.45):h-rh,rw,rh}}
const tjSwAt=()=>tjPort()?[innerWidth*.7,innerHeight*.47]:[innerWidth*.62,innerHeight*.46];
function tjGoDark(){TJ.ui.scr="dark";TJ.ui.pan="";TJPT=null;const t0=Date.now();clearInterval(TJDK);TJDK=setInterval(()=>{const d=tjQ("#tj .tjdk");if(!d||TJ.ui.scr!=="dark"){clearInterval(TJDK);return}const s=(Date.now()-t0)/1000,w=innerWidth,h=innerHeight;const p=TJPT&&Date.now()-TJPT[2]<4000?TJPT:tjCalm()?[w*.4,h*.4]:[w*(.5+.32*Math.sin(s*.7)),h*(.42+.2*Math.sin(s*1.1+1))];d.style.setProperty("--tx",p[0]+"px");d.style.setProperty("--ty",p[1]+"px");d.classList.toggle("hint",s>7)},33);tjPaint()}
const tjDark=()=>{const[a,b]=tjSwAt();return `<div class="tjdk"><button type="button" class="tjlsw" data-tj="lights" style="left:${a.toFixed(0)}px;top:${b.toFixed(0)}px" aria-label="Light switch"><i></i></button><div class="tjtor"></div><i class="tjled" style="left:${a.toFixed(0)}px;top:${b.toFixed(0)}px"></i>${tjSkip()}<div class="tjdkt"><h2>Nobody's about. It's pitch black.</h2><p>Move your torch about and find the switch for the yard lights.</p></div></div>`};
document.addEventListener("pointermove",e=>{if(TJ.ui.scr==="dark")TJPT=[e.clientX,e.clientY,Date.now()]},{passive:true});
document.addEventListener("pointerdown",e=>{if(TJ.ui.scr==="dark")TJPT=[e.clientX,e.clientY,Date.now()]},{passive:true});
function tjLights(){const d=tjQ("#tj .tjdk");if(!d||d.classList.contains("flick"))return;clearInterval(TJDK);tjSfx("switch");d.classList.add("flick");setTimeout(()=>{if(!TJ.s||!TJ.s.tut||TJ.ui.scr!=="dark")return;TJ.ui.scr="play";tjTalk("tut1")},tjCalm()?60:1300)}
// ---------- moving on
function tjTutTalkEnd(id){const u=TJ.ui;if(id==="tut1"){u.tut.t0=Date.now();tjTutNext();return true}if(id==="tut2"){u.tut.sec=Math.max(1,Math.round((Date.now()-u.tut.t0)/1000));tjTutNext();return true}return false}
function tjTutNext(){const u=TJ.ui,t=u.tut;if(!t)return;t.i++;t.fb="";const x=TJU[t.i];if(!x){tjTutDone(1);return}if(x.open){TJ.s.open[x.open]=1;u.pops={[x.open]:1};tjSfx("pop")}else u.pops=null;if(x.hud)t.hud=1;if(x.pass){u.over="pass";tjSfx("win")}tjPaint()}
function tjTutOk(d){const u=TJ.ui,t=u.tut;if(/^(pause|stay|tutnext|skiptut|next|pick:\d+|endtalk|insok|hsnext|capsnext|lights|passok|daygo)$/.test(d))return true;const x=t&&TJU[t.i];if(u.talk)return false;if(x&&x.tap&&x.tap.test(d)){tjTutNext();return false}if(x&&x.ok&&x.ok.test(d))return true;const c=tjQ("#tjtut .tjco");if(c){tjSfx("nope");c.classList.remove("no");void c.offsetWidth;c.classList.add("no")}return false}
function tjTutGo(v){const u=TJ.ui;if(v==="hatch"&&u.tut.i>=8){tjTalk("tut2");return}u.pan=v==="hatch"?"tut":"tutc";tjTutNext();if(v==="hatch")tjHatchSay("dave",[["dave","Morning. Dave. Number 01, please. I'm off to Paris.","h"]])}
const TJTM1={d1:"True, that isn't a real day. But look for something about the lorry.",d2:"He's very keen, isn't he? Look for what he says he did with it.",d3:"Odd, but not impossible. Keep looking.",f1:"Nothing wrong with that one. Keep reading.",f2:"That's fine. Keep reading."};
function tjTutMark(id){const s=TJ.s,u=TJ.ui;if(s.mk[id])return;s.mk[id]=1;if(id==="tg1"){s.ev.tg1=1;tjSfx("pen");tjTutNext();return}if(id==="tg2"){s.ev.tg2=1;tjSfx("pen");u.ins=[{n:["tg1","tg2"],id:"tg3",t:"A lorry with no gearbox can't drive anywhere. So who is Dave, and what does he want?"}];tjPaint();return}tjSfx("nope");s.mk[id]=0;u.tut.fb=TJTM1[id]||"Not that one. Keep looking.";tjPaint()}
// ---------- the pretend paperwork
{const _d=tjDoc;tjDoc=function(id){if(id==="tutA")return{t:"Driver's daily check",s:"Lorry 01",h:`<div class="tjform">${tjLn("Driver: Dave Dave. Date: 31 February 2027","d1")}${tjLn("Defects: none. It's perfect. Please don't check.","d2")}${tjLn("Job: one small box, to Paris","d3")}${tjLn("Drove it round the yard at 05:00 this morning. Goes like a dream.","tg1")}<p class="tjhand tjbig">Dave</p></div>`};
if(id==="tutB")return{t:"Lorry 01",s:"Rigid, 18 tonnes",cl:"folder",h:`<div class="tjform">${tjLn("Last safety inspection: 30 November 2026, week 49","f1")}${tjLn("Annual test runs out: 30 September 2027","f2")}${tjLn("Gearbox: taken out on Thursday. It's in a box under Mick's bench.","tg2")}${tjLn("Colour: blue","f1b")}</div>`};return _d(id)}}
Object.assign(TJPN,{
tut(){const l=TJ.ui.hs&&TJ.ui.hs.l;return tjHd("Drivers' hatch","Somebody called Dave")+`<div class="tjhat"><div class="tjhs1"><div class="tjsc"><img class="tjhb0" src="${tjImg("hatch")}" alt="">${tjSprite("dave",l?l[2]:"n",TJ.ui.say?"talking":"")}<img class="tjhb1" src="${tjImg("counter")}" alt=""><div class="tjct"><button type="button" data-tj="doc:tutA"><i class="tjpp"></i><span>Check sheet</span></button></div></div>${l?`<div class="tjbub" data-tj="hsnext"><b>Dave</b><p>${tjTy(l)}</p></div>`:""}</div><div class="tjhc"><div class="tjcd tjjob"><div><small>Lorry</small><b>01</b></div><div><small>To</small><b>Paris</b></div><div><small>Load</small><b>A box</b></div></div></div></div>`},
tutc(){return tjHd("Filing cabinet","Tap a file to open it")+`<div class="tjscr"><div class="tjfl"><button type="button" class="tjfile" data-tj="doc:tutB"><b>01</b><span>18-tonne rigid</span></button></div></div>`}});
// Dave's disguise, drawn over Mick
const tjDisg=()=>`<svg class="tjdsg" viewBox="0 0 480 600" aria-hidden="true"><path d="M128 146c-6-46 52-76 112-76s120 28 114 74c-40 14-186 16-226 2z" fill="#c22b32"/><path d="M128 146c40 14 186 12 226-2l3 14c-46 16-190 16-232 2z" fill="#8f1b22"/><path d="M236 72c-2-12 2-20 10-24" stroke="#8f1b22" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M150 196h182" stroke="#111" stroke-width="7"/><rect x="156" y="188" width="70" height="46" rx="18" fill="#14171d"/><rect x="238" y="188" width="70" height="46" rx="18" fill="#14171d"/><path d="M168 198l18 0-12 22zM250 198l18 0-12 22z" fill="#4b5568"/></svg>`;
{const _s=tjSprite;tjSprite=function(k,m,cls){if(k!=="dave")return _s(k,m,cls);return _s("mick",m,cls).replace(/<\/div>$/,tjDisg()+"</div>")}}
{const _f=tjFace;tjFace=k=>_f(k==="dave"?"mick":k)}
function tjPassHTML(){const n=TJ.ui.tut.sec||1,m=Math.floor(n/60),s=n%60;const tm=(m?m+(m>1?" minutes ":" minute "):"")+(s||!m?s+(s===1?" second":" seconds"):"");let c="";for(let i=0;i<44;i++)c+=`<i style="left:${(i*37)%100}%;--d:${(i%11)*.07}s;--r:${(i*71)%360}deg;--x:${((i*53)%60)-30}px;background:${["#ffcc00","#2f6bd8","#d54b3f","#fff","#23804a"][i%5]}"></i>`;return `<div class="tjins"><div class="tjcon">${c}</div><div class="tjinc"><div class="tjstp">Passed</div><h2>${tm.trim()}</h2><p class="tjpas">${n<240?"Colin took four minutes. He also gave Dave the keys.":"Colin did it in four. He also gave Dave the keys."}</p>${tjBtn("passok","Show me round the yard","pri wide")}</div></div>`}
const tjDayHTML=()=>`<div class="tjins"><div class="tjinc"><div class="tjbigt">05:30</div><h2>${TJ.s.did?"Now for the real ones.":"Monday morning. Your first day."}</h2><p class="tjpas">Eight lorries to get out. Nobody will tell you what's wrong with them.</p>${tjBtn("daygo","Start the day","pri wide")}</div></div>`;
// ---------- the spotlight and Priya's card
function tjTutPaint(){const s=TJ.s,u=TJ.ui,t=u.tut,e=tjQ("#tjtut");if(!e)return;const x=s&&s.tut&&u.scr==="play"&&t&&TJU[t.i];const on=x&&!x.pass&&!u.talk&&!(u.ins&&u.ins.length)&&!u.over;const H=on?`${x.at?`<div class="tjhole"></div>`:""}<div data-k="${t.i}" class="tjco ${x.low?"low":""}">${tjFace("priya")}<div><p>${esc(t.fb||x.t)}</p>${x.tap?tjBtn("tutnext","Next","pri"):""}</div><span class="tjcpb"><i style="width:${Math.round((t.i+1)/TJU.length*100)}%"></i></span></div>`:"";
const F=H+(s&&s.tut&&u.scr==="play"&&!u.over&&!(t&&t.hud)?tjSkip():"");tjSetH("tjtut",F);if(on){tjTutPlace();[80,320,650].forEach(m=>setTimeout(tjTutPlace,m))}}
function tjTutPlace(){const t=TJ.ui.tut,x=t&&TJU[t.i],e=tjQ("#tjtut"),h=e&&e.querySelector(".tjhole"),c=e&&e.querySelector(".tjco");if(!x||!c)return;if(!x.at||!h){c.style.top="";return}const a=tjQ("#tj "+x.at)||x.at2&&tjQ(x.at2)||x.i0&&tjQ(x.i0);if(!a){h.style.opacity=0;return}const q=a.getBoundingClientRect(),r={left:q.left,top:q.top,right:q.right,width:q.width,bottom:q.bottom+(a.matches(".ycall span")?x.dn||0:0),height:q.height+(a.matches(".ycall span")?x.dn||0:0)},g=9,W=innerWidth,Hh=innerHeight;h.style.cssText=`opacity:1;left:${r.left-g}px;top:${r.top-g}px;width:${r.width+g*2}px;height:${r.height+g*2}px`;const ch=c.offsetHeight,cw=c.offsetWidth,below=r.bottom+g+14,above=r.top-g-14-ch;const y=below+ch<Hh-12?below:above>8?above:Math.max(8,Hh-ch-12);c.style.top=y+"px";c.style.left=Math.max(12,Math.min(W-cw-12,r.left+r.width/2-cw/2))+"px"}
// ---------- the tutorial keeps your place: saved on every change, on its own, so it never touches a week under way
const TJTK2="tt_job_tsave";
function tjTutSave(){const s=TJ.s,u=TJ.ui,t=u.tut;if(!s||s.over)return;if(!s.tut){if(u.scr==="play"||u.scr==="set")tjLast("day");return}if(!t||u.scr==="title")return;const k=u.talk;tjLast("tut");try{localStorage.setItem(TJTK2,JSON.stringify({v:1,s,scr:u.scr,pan:u.pan||"",doc:u.doc||null,over:/^(pass|day)$/.test(u.over||"")?u.over:"",ins:u.ins||[],talk:k?[k.id,k.nd,k.i||0,u.say?1:0]:null,i:t.i,hud:t.hud||0,sec:t.sec||0,el:t.t0?Date.now()-t.t0:0}))}catch(e){}}
function tjLast(v){if(tjOpt("last")!==v)tjSet("last",v)}
function tjTutLoad(){try{const x=JSON.parse(localStorage.getItem(TJTK2)||"null");return x&&x.v===1&&x.s&&x.s.tut?(x.i=Math.min(x.i,TJU.length-1),x):null}catch(e){return null}}
function tjTutClear(){try{localStorage.removeItem(TJTK2)}catch(e){}}
const tjTutAt=x=>x.i<0?(x.scr==="caps"||x.scr==="intro"?"The very beginning":x.scr==="dark"?"In the dark yard":"Meeting Priya"):x.i<10?"Priya's test":"Round the yard";
function tjTutResume(){const x=tjTutLoad();if(!x){tjTutStart();return}tjHush();tjMusic(0);tjReset0();TJ.s=x.s;TJ.s.open={};TJU.slice(0,x.i+1).forEach(q=>{if(q.open)TJ.s.open[q.open]=1});TJLAST={};tjAc();const tut={i:x.i,hud:x.hud,sec:x.sec};if(x.el)tut.t0=Date.now()-x.el;
if(x.scr==="caps"){tjTutStart();return}TJ.ui={scr:x.scr==="intro"?"intro":"play",tut};const line=()=>{const k=TJ.ui.talk,n=x.talk&&x.talk[2]||0;if(!k||!x.talk)return;if(n>0&&n<k.lines.length){k.i=n;tjLine()}if(!x.talk[3])tjSaid()};/* the same line, already read if it was */if(x.scr==="intro"){tjTutTexts();line();return}if(x.scr==="dark"){tjGoDark();return}if(x.talk||x.i<0){tjTalk(x.talk?x.talk[0]:"tut1",x.talk&&x.talk[1]||"a");line();return}
Object.assign(TJ.ui,{pan:x.pan,doc:x.doc,over:x.over,ins:x.ins});if(x.pan==="tut"&&!x.doc&&!x.ins.length)tjHatchSay("dave",[["dave","Morning. Dave. Number 01, please. I'm off to Paris.","h"]]);else tjPaint()}
{const _p=tjPaint;tjPaint=function(){_p();tjTutSave()}}
