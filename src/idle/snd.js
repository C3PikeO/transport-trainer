// Small synthesised sounds, nothing to download.
let A=null,on=true,M=null;
export const setSnd=v=>{on=v};
export function wake(){if(A){if(A.state!=='running')A.resume();return}try{A=new(window.AudioContext||window.webkitAudioContext)();M=A.createGain();M.gain.value=.5;const c=A.createDynamicsCompressor();M.connect(c);c.connect(A.destination)}catch(e){}}
export const rest=()=>{A&&A.suspend&&A.suspend()};
function n(f,t,d,v,ty='triangle',f2){const o=A.createOscillator(),g=A.createGain(),T=A.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,T);if(f2)o.frequency.exponentialRampToValueAtTime(f2,T+d);g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(v,T+.008);g.gain.exponentialRampToValueAtTime(.0008,T+d);o.connect(g);g.connect(M);o.start(T);o.stop(T+d+.03)}
let lc=0;
export function sfx(k,q=0){if(!on||!A||A.state!=='running')return;if(k==='coin'){if(A.currentTime-lc<.09)return;lc=A.currentTime;n(988+q*40,0,.09,.05,'sine');n(1480+q*40,.05,.2,.06,'sine')}
 else if(k==='up'){n(330*Math.pow(1.03,q%14),0,.1,.11);n(495*Math.pow(1.03,q%14),.045,.13,.08)}
 else if(k==='no')n(170,0,.12,.09,'square',120);else if(k==='tap')n(620,0,.05,.05,'sine');
 else if(k==='horn'){n(311,0,.32,.05,'sawtooth');n(392,0,.32,.05,'sawtooth')}
 else if(k==='engine')n(70,0,.55,.10,'sawtooth',120);
 else if(k==='step')[523,659,784,1047].forEach((f,i)=>n(f,i*.07,.24,.09));
 else if(k==='big')[392,523,659,784,1047,1319].forEach((f,i)=>{n(f,i*.09,.5,.09);n(f/2,i*.09,.5,.06,'sine')});
 else if(k==='right')[659,988].forEach((f,i)=>n(f,i*.09,.3,.10));else if(k==='wrong')[300,220].forEach((f,i)=>n(f,i*.13,.28,.09,'triangle'));
 else if(k==='ping'){n(880,0,.16,.07,'sine');n(1175,.1,.25,.07,'sine')}else if(k==='tool'){for(let i=0;i<4;i++)n(1300+i%2*300,i*.07,.05,.05,'square')}}
