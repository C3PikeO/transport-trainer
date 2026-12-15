// node tools/tts/exp.js  -> writes narr.json next to this file (sentences per scene, plus quiz feedback)
const fs=require('fs'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../../src/video.js'),'utf8');
globalThis.P={};
const body=src.slice(src.indexOf('const VID='),src.indexOf('const vWords'));
eval(body.replace('const VID=','globalThis.VID='));
const out={};for(const k in VID)out[k]=VID[k].s.map(s=>s.f?{b:s.b,f:s.f}:{b:s.b});
fs.writeFileSync(path.join(__dirname,'narr.json'),JSON.stringify(out,null,1));console.log(Object.keys(out));
