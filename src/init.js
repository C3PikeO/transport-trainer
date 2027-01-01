function toolsReload(){if(!st.tv||st.tv===tv)return;tv=st.tv;wk=Array.isArray(tv.wk)&&tv.wk.length===7?tv.wk:wk;wtw=Array.isArray(tv.wtw)?tv.wtw:wtw;drs=Array.isArray(tv.drs)?tv.drs:drs;vhs=Array.isArray(tv.vhs)?tv.vhs:vhs;adrRows=Array.isArray(tv.adr)?tv.adr:adrRows;buildTools();if(view()==="tools")renderTools(location.hash.slice(1).split("/")[1])}
buildTools();
$("#segrules").addEventListener("change",renderK);
buildFp();fpCheck(false);renderS();renderK();route();
initSync();
// offline: the GitHub Pages copy keeps working without a signal after the first visit
try{if("serviceWorker" in navigator&&/github\.io$/.test(location.hostname))navigator.serviceWorker.register("sw.js").catch(()=>{})}catch(e){}
try{window.__trt={Q,TOP,TOOLS,SC,SRC,TMC,T,LES,VID:typeof VID!=="undefined"?VID:{},PATH}}catch(e){}
// the welcome screen (welcome.html) has been covering the game while all this loaded
function welHorn(){if(!tjSndOn())return;const A=tjAc();if(!A)return;try{const g=A.createGain(),f=A.createBiquadFilter(),t=A.currentTime+.02;f.type="lowpass";f.frequency.value=1500;f.connect(g);g.connect(A.destination);g.gain.setValueAtTime(0,t);for(const [a,d] of [[0,.13],[.2,.34]]){g.gain.setValueAtTime(0,t+a);g.gain.linearRampToValueAtTime(.13,t+a+.015);g.gain.setValueAtTime(.13,t+a+d-.05);g.gain.linearRampToValueAtTime(0,t+a+d)}for(const h of [311,370,415]){const o=A.createOscillator();o.type="sawtooth";o.frequency.value=h;const k=A.createGain();k.gain.value=.33;o.connect(k);k.connect(f);o.start(t);o.stop(t+.6)}}catch(e){}}
if(window.__wel)window.__wel.ready({ok:()=>location.hash!=="#job"||!y3Wait()&&(!Y3||Y3N>3),tap(){if(tjSndOn())tjAc()},go(k){welHorn();if(!FD.qn&&!TJ.s&&location.hash==="#job")setTimeout(()=>{if(!FD.qn&&!TJ.s&&!TJ.ui.q&&TJ.ui.scr==="title")fmClick("fkstart","",document.body)},450)},shown(){if(location.hash==="#job")tjBar(1)}});
