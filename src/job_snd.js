// ===== The Job: sound. Made in the browser (rain, phone, keys, engine, pen, music); no voices, lines are typed on screen =====
let TJAC=null,TJRN=null,TJMU=null;
const tjOpt=k=>{try{return localStorage.getItem("tt_job_"+k)}catch(e){return null}},tjSet=(k,v)=>{try{localStorage.setItem("tt_job_"+k,v)}catch(e){}};
const tjSndOn=()=>tjOpt("snd")!=="0",tjMusOn=()=>tjOpt("mus")!=="0";
// Everything the game plays goes through one volume control, so it can all go quiet at once. While a video is open nothing behind it makes a sound: no music, rain, coins or pops (Mitchell, 31 Dec 2026: "when I go to lessons and listen to a video I can still hear the game")
const tjSpk=A=>{if(!A.tjm){A.tjm=A.createGain();A.tjm.connect(A.destination)}return A.tjm},tjVid=()=>typeof VS!=="undefined"&&!!VS.on;
function tjHold(){const q=tjVid();if(q){tjMusic(0);tjRain(0);clearInterval(TJRG)}if(TJAC){const g=tjSpk(TJAC).gain,t=TJAC.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(q?0:1,t+(q?.25:.6))}if(!q&&document.documentElement.classList.contains("tjon"))tjPaint()}
{const _o=vOpen,_c=vClose;vOpen=function(){const r=_o.apply(this,arguments);tjHold();return r};vClose=function(){const r=_c.apply(this,arguments);tjHold();return r}}
function tjAc(){try{TJAC=TJAC||new (window.AudioContext||window.webkitAudioContext)();if(TJAC.state==="suspended")TJAC.resume();return TJAC}catch(e){return null}}
const TJNB={};function tjNoise(sec){const A=TJAC;if(TJNB[sec])return TJNB[sec];const b=A.createBuffer(1,A.sampleRate*sec,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return TJNB[sec]=b}
function tjTone(f,t,d,g,type,to){const A=TJAC,o=A.createOscillator(),v=A.createGain();o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.012);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v).connect(tjSpk(A));o.start(t);o.stop(t+d+.03)}
function tjPuff(t,d,g,f,q,type){const A=TJAC,s=A.createBufferSource(),b=A.createBiquadFilter(),v=A.createGain();s.buffer=tjNoise(2);b.type=type||"bandpass";b.frequency.value=f;b.Q.value=q||1;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.01);v.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b).connect(v).connect(tjSpk(A));s.start(t,Math.random());s.stop(t+d+.05)}
let TJRG=0;
function tjSfx(k){if(!tjSndOn()||tjVid())return;const A=tjAc();if(!A)return;const t=A.currentTime+.01;try{
if(k==="ring"){clearInterval(TJRG);const r=()=>{if(!TJ.ui.ring){clearInterval(TJRG);return}const n=A.currentTime;[0,.6].forEach(o=>{for(let i=0;i<8;i++){tjTone(i%2?1180:1480,n+o+i*.048,.06,.035,"triangle")}})};r();TJRG=setInterval(r,2600)}
if(k==="off"){clearInterval(TJRG);tjTone(420,t,.08,.05);tjTone(320,t+.1,.1,.05)}
if(k==="up"){clearInterval(TJRG);tjPuff(t,.05,.12,900,1)}
if(k==="keys"){for(let i=0;i<7;i++)tjTone(2600+Math.random()*2600,t+i*.045+Math.random()*.02,.16,.03,"triangle")}
if(k==="pen"){for(let i=0;i<3;i++)tjPuff(t+i*.09,.08,.05,3800,2)}
if(k==="paper"){tjPuff(t,.16,.07,2600,.7);tjPuff(t+.09,.12,.05,4200,.7)}
if(k==="knock"){[0,.17,.34].forEach(o=>{tjTone(170,t+o,.09,.22,"sine",90);tjPuff(t+o,.04,.08,500,1)})}
if(k==="stamp"){tjTone(120,t,.16,.3,"sine",50);tjPuff(t,.07,.16,700,1)}
if(k==="post"){tjPuff(t,.25,.09,1500,.6);tjTone(140,t+.22,.12,.18,"sine",70)}
if(k==="ins"){[523,784,1046].forEach((f,i)=>tjTone(f,t+i*.11,.55,.05))}
if(k==="bad"){tjTone(196,t,.5,.09,"sawtooth",98);tjTone(147,t+.12,.7,.08,"sawtooth",73)}
if(k==="switch"){tjPuff(t,.05,.2,1800,1);tjTone(160,t,.06,.2,"square",80);[.12,.2,.34].forEach(o=>tjTone(120,t+o,.05,.03,"sawtooth"));tjTone(100,t+.45,1.4,.012,"sawtooth")}
if(k==="coin"){tjTone(1318,t,.09,.02,"triangle");tjTone(1760,t+.06,.16,.018,"triangle")}
if(k==="pop"){tjTone(520,t,.12,.07,"sine",980)}
/* every answer: two quick notes up for right, two low ones down for wrong (Mitchell, 31 Dec 2026: "a little short sound to confirm the answer was correct and a different one if its wrong") */if(k==="right"){tjTone(784,t,.13,.075,"triangle");tjTone(1175,t+.09,.3,.075,"triangle");tjTone(2350,t+.09,.18,.014)}
if(k==="wrong"){tjTone(233,t,.15,.1,"triangle",220);tjTone(165,t+.13,.28,.12,"triangle",147);tjTone(330,t+.13,.12,.02,"square",294)}
if(k==="nope"){tjTone(210,t,.12,.07,"square",160)}
if(k==="win"){[523,659,784,1046,784,1046].forEach((f,i)=>{tjTone(f,t+i*.12,i>4?.9:.22,.06,"triangle");tjTone(f/2,t+i*.12,.2,.03)})}
if(k==="good"){[659,880].forEach((f,i)=>tjTone(f,t+i*.1,.3,.05))}
if(k==="door"){tjPuff(t,.22,.1,300,1);tjTone(90,t+.14,.14,.2,"sine",55)}
if(k==="boot"){for(let i=0;i<6;i++)tjPuff(t+i*.36,.1,.12,420,1.2)}
if(k==="lorry"){const o=A.createOscillator(),o2=A.createOscillator(),f=A.createBiquadFilter(),v=A.createGain();o.type="sawtooth";o2.type="square";o.frequency.setValueAtTime(34,t);o.frequency.linearRampToValueAtTime(62,t+1.6);o.frequency.linearRampToValueAtTime(48,t+1.9);o.frequency.linearRampToValueAtTime(74,t+4.6);o2.frequency.setValueAtTime(17,t);o2.frequency.linearRampToValueAtTime(37,t+4.6);f.type="lowpass";f.frequency.value=230;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(.16,t+.5);v.gain.linearRampToValueAtTime(.12,t+2.4);v.gain.exponentialRampToValueAtTime(.0001,t+4.8);o.connect(f);o2.connect(f);f.connect(v).connect(tjSpk(A));o.start(t);o2.start(t);o.stop(t+5);o2.stop(t+5);tjPuff(t+.2,.35,.05,2600,.6)}
}catch(e){}}
// rain on the window: lighter indoors, stops when the day clears
function tjRain(on,lv){if(!on||!tjSndOn()||tjVid()){if(TJRN){try{TJRN.g.gain.linearRampToValueAtTime(0,TJAC.currentTime+.8);const s=TJRN.s;setTimeout(()=>{try{s.stop()}catch(e){}},900)}catch(e){}TJRN=null}return}
const A=tjAc();if(!A)return;if(!TJRN){const s=A.createBufferSource(),f=A.createBiquadFilter(),h=A.createBiquadFilter(),g=A.createGain();s.buffer=tjNoise(4);s.loop=true;f.type="lowpass";f.frequency.value=1500;h.type="highpass";h.frequency.value=260;g.gain.value=0;s.connect(h).connect(f).connect(g).connect(tjSpk(A));s.start();TJRN={s,g,f}}TJRN.g.gain.linearRampToValueAtTime(lv,A.currentTime+.8);TJRN.f.frequency.linearRampToValueAtTime(lv>.03?2600:1300,A.currentTime+.6)}
// slow piano-like music for the title, the letter and the end of the day
const TJCH=[[146.8,220,261.6,349.2],[116.5,174.6,220,293.7],[130.8,196,246.9,329.6],[110,164.8,220,277.2]];
function tjMusic(on){if(!on||!tjMusOn()||!tjSndOn()||tjVid()){if(TJMU){clearInterval(TJMU);TJMU=null}return}if(TJMU)return;const A=tjAc();if(!A)return;let b=0;const bar=()=>{if(A.state!=="running")return;const c=TJCH[b++%4],t=A.currentTime+.05;tjTone(c[0]/2,t,4.6,.05);c.forEach((f,i)=>{tjTone(f,t+i*.42,3.2,.026,"triangle");tjTone(f*2,t+i*.42,1.2,.008)});if(b%2)tjTone(c[2]*2,t+2.4,2.2,.018,"triangle")};bar();TJMU=setInterval(bar,3900)}
// ---------- reading, not listening: a line types itself out, the mouth moves while it does, then it waits for you
const tjId=l=>{let h=5381;for(const c of l[0]+"|"+l[1])h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)};
const tjCalm=()=>{try{return matchMedia("(prefers-reduced-motion:reduce)").matches}catch(e){return false}};
function tjHush(){clearTimeout(TJ.ui.vt);TJ.ui.say=null}
function tjSay(l,done){tjHush();TJ.ui.say={l,t0:performance.now(),done};if(tjCalm())setTimeout(tjSaid,0)}
function tjSaid(){const s=TJ.ui.say;if(!s)return false;TJ.ui.say=null;s.done&&s.done();return true}
const tjReadMs=l=>Math.max(2400,900+l[1].split(" ").length*270);
const tjTy=l=>TJ.ui.say&&TJ.ui.say.l===l?`<span class="tya"></span><span class="tyb">${esc(l[1])}</span>`:esc(l[1]);
function tjType(){const s=TJ.ui.say;if(!s)return;const n=Math.floor((performance.now()-s.t0)/21),t=s.l[1];if(n>=t.length){tjSaid();return}document.querySelectorAll("#tj .tya").forEach(a=>{const b=a.nextSibling;if(b&&a.textContent.length+b.textContent.length===t.length){a.textContent=t.slice(0,n);b.textContent=t.slice(n)}})}
function tjMouth(){const s=TJ.ui.say;return s?[1,3,2,0,3,1,2][Math.floor((performance.now()-s.t0)/95)%7]:0}
