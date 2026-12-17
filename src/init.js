function toolsReload(){if(!st.tv||st.tv===tv)return;tv=st.tv;wk=Array.isArray(tv.wk)&&tv.wk.length===7?tv.wk:wk;wtw=Array.isArray(tv.wtw)?tv.wtw:wtw;drs=Array.isArray(tv.drs)?tv.drs:drs;vhs=Array.isArray(tv.vhs)?tv.vhs:vhs;adrRows=Array.isArray(tv.adr)?tv.adr:adrRows;buildTools();if(view()==="tools")renderTools(location.hash.slice(1).split("/")[1])}
buildTools();
$("#segrules").addEventListener("change",renderK);
buildFp();fpCheck(false);renderS();renderK();route();
initSync();
// offline: the GitHub Pages copy keeps working without a signal after the first visit
try{if("serviceWorker" in navigator&&/github\.io$/.test(location.hostname))navigator.serviceWorker.register("sw.js").catch(()=>{})}catch(e){}
try{window.__trt={Q,TOP,TOOLS,SC,SRC,TMC,T,LES,VID:typeof VID!=="undefined"?VID:{},PATH}}catch(e){}
