// ===== The Job: sound. Made in the browser (rain, phone, keys, engine, pen, music); voices are job/v/<id>.mp3 with mouth levels in TJVO (src/job_voice.js, generated) =====
let TJAC=null,TJRN=null,TJMU=null,TJAU=null;
const tjOpt=k=>{try{return localStorage.getItem("tt_job_"+k)}catch(e){return null}},tjSet=(k,v)=>{try{localStorage.setItem("tt_job_"+k,v)}catch(e){}};
const tjSndOn=()=>tjOpt("snd")!=="0",tjVoxOn=()=>tjOpt("vox")!=="0",tjMusOn=()=>tjOpt("mus")!=="0";
function tjAc(){try{TJAC=TJAC||new (window.AudioContext||window.webkitAudioContext)();if(TJAC.state==="suspended")TJAC.resume();return TJAC}catch(e){return null}}
const TJNB={};function tjNoise(sec){const A=TJAC;if(TJNB[sec])return TJNB[sec];const b=A.createBuffer(1,A.sampleRate*sec,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return TJNB[sec]=b}
function tjTone(f,t,d,g,type,to){const A=TJAC,o=A.createOscillator(),v=A.createGain();o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.012);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v).connect(A.destination);o.start(t);o.stop(t+d+.03)}
function tjPuff(t,d,g,f,q,type){const A=TJAC,s=A.createBufferSource(),b=A.createBiquadFilter(),v=A.createGain();s.buffer=tjNoise(2);b.type=type||"bandpass";b.frequency.value=f;b.Q.value=q||1;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.01);v.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b).connect(v).connect(A.destination);s.start(t,Math.random());s.stop(t+d+.05)}
let TJRG=0;
function tjSfx(k){if(!tjSndOn())return;const A=tjAc();if(!A)return;const t=A.currentTime+.01;try{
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
if(k==="good"){[659,880].forEach((f,i)=>tjTone(f,t+i*.1,.3,.05))}
if(k==="door"){tjPuff(t,.22,.1,300,1);tjTone(90,t+.14,.14,.2,"sine",55)}
if(k==="boot"){for(let i=0;i<6;i++)tjPuff(t+i*.36,.1,.12,420,1.2)}
if(k==="lorry"){const o=A.createOscillator(),o2=A.createOscillator(),f=A.createBiquadFilter(),v=A.createGain();o.type="sawtooth";o2.type="square";o.frequency.setValueAtTime(34,t);o.frequency.linearRampToValueAtTime(62,t+1.6);o.frequency.linearRampToValueAtTime(48,t+1.9);o.frequency.linearRampToValueAtTime(74,t+4.6);o2.frequency.setValueAtTime(17,t);o2.frequency.linearRampToValueAtTime(37,t+4.6);f.type="lowpass";f.frequency.value=230;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(.16,t+.5);v.gain.linearRampToValueAtTime(.12,t+2.4);v.gain.exponentialRampToValueAtTime(.0001,t+4.8);o.connect(f);o2.connect(f);f.connect(v).connect(A.destination);o.start(t);o2.start(t);o.stop(t+5);o2.stop(t+5);tjPuff(t+.2,.35,.05,2600,.6)}
}catch(e){}}
// rain on the window: lighter indoors, stops when the day clears
function tjRain(on,lv){if(!on||!tjSndOn()){if(TJRN){try{TJRN.g.gain.linearRampToValueAtTime(0,TJAC.currentTime+.8);const s=TJRN.s;setTimeout(()=>{try{s.stop()}catch(e){}},900)}catch(e){}TJRN=null}return}
const A=tjAc();if(!A)return;if(!TJRN){const s=A.createBufferSource(),f=A.createBiquadFilter(),h=A.createBiquadFilter(),g=A.createGain();s.buffer=tjNoise(4);s.loop=true;f.type="lowpass";f.frequency.value=1500;h.type="highpass";h.frequency.value=260;g.gain.value=0;s.connect(h).connect(f).connect(g).connect(A.destination);s.start();TJRN={s,g,f}}TJRN.g.gain.linearRampToValueAtTime(lv,A.currentTime+.8);TJRN.f.frequency.linearRampToValueAtTime(lv>.03?2600:1300,A.currentTime+.6)}
// slow piano-like music for the title, the letter and the end of the day
const TJCH=[[146.8,220,261.6,349.2],[116.5,174.6,220,293.7],[130.8,196,246.9,329.6],[110,164.8,220,277.2]];
function tjMusic(on){if(!on||!tjMusOn()||!tjSndOn()){if(TJMU){clearInterval(TJMU);TJMU=null}return}if(TJMU)return;const A=tjAc();if(!A)return;let b=0;const bar=()=>{if(A.state!=="running")return;const c=TJCH[b++%4],t=A.currentTime+.05;tjTone(c[0]/2,t,4.6,.05);c.forEach((f,i)=>{tjTone(f,t+i*.42,3.2,.026,"triangle");tjTone(f*2,t+i*.42,1.2,.008)});if(b%2)tjTone(c[2]*2,t+2.4,2.2,.018,"triangle")};bar();TJMU=setInterval(bar,3900)}
// ---------- voices
const tjId=l=>{let h=5381;for(const c of l[0]+"|"+l[1])h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)};
const tjVo=l=>typeof TJVO==="undefined"?null:TJVO[tjId(l)];
function tjStopVoice(){if(TJAU){TJAU.onended=null;TJAU.onerror=null;try{TJAU.pause()}catch(e){}}clearTimeout(TJ.ui.vt);TJ.ui.say=null}
// plays a line, then calls back. Works without sound: a timer about as long as reading it.
function tjVoice(l,done){tjStopVoice();const v=tjVo(l),words=l[1].split(" ").length;const tok=TJ.ui.say={l,v,t0:performance.now(),snd:0};const end=()=>{if(TJ.ui.say!==tok)return;TJ.ui.say=null;done&&done()};
const quiet=()=>{clearTimeout(TJ.ui.vt);TJ.ui.vt=setTimeout(end,(v?v[0]*1000:900+words*290)+350)};
if(!v||!tjVoxOn())return quiet();
if(!TJAU){TJAU=new Audio();TJAU.preload="auto"}const a=TJAU;a.onended=()=>{TJ.ui.vt=setTimeout(end,280)};a.onerror=quiet;a.src=`job/v/${tjId(l)}.mp3?v=${TJVV}`;tok.snd=1;const p=a.play();if(p&&p.catch)p.catch(()=>{if(TJ.ui.say===tok){tok.snd=0;quiet()}})}
// phones only let sound start from a tap: open the voice player on the first one
function tjUnlock(){if(TJAU)return;try{TJAU=new Audio();TJAU.preload="auto";TJAU.src="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";const p=TJAU.play();p&&p.catch(()=>{})}catch(e){}}
// 0 to 3: how open the mouth is right now
function tjMouth(){const s=TJ.ui.say;if(!s)return 0;const t=s.snd&&TJAU?TJAU.currentTime:(performance.now()-s.t0)/1000;if(!s.v)return (performance.now()/140|0)%2*2;return +(s.v[1][Math.floor(t/.08)]||0)}
