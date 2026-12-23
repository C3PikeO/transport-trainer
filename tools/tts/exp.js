// node tools/tts/exp.js  -> writes narr.json next to this file (sentences per scene, plus quiz feedback)
const fs=require('fs'),path=require('path'),S=f=>fs.readFileSync(path.join(__dirname,'../../src',f),'utf8');
const src=S('video.js');
globalThis.P={};
const body=src.slice(src.indexOf('const VID='),src.indexOf('const vWords'));
eval(body.replace('const VID=','globalThis.VID='));
{const j=S('edit_job.js');globalThis.LES={};eval(j.slice(0,j.indexOf('Object.keys(JB)')).replace('const JB=','globalThis.JB='))}// "On the job" scenes in vdata17 are built from it
for(const f of fs.readdirSync(path.join(__dirname,'../../src')).filter(f=>/^vdata\d+\.js$/.test(f)).sort((a,b)=>+a.match(/\d+/)-+b.match(/\d+/))){const t=S(f);const i=t.indexOf('Object.assign(VID');eval(i<0?t:t.slice(i))}
const out={};for(const k in VID)out[k]=VID[k].s.map(s=>s.f?{b:s.b,f:s.f}:{b:s.b});
fs.writeFileSync(path.join(__dirname,'narr.json'),JSON.stringify(out,null,1));console.log(Object.keys(out).length,'topics',Object.values(out).reduce((a,b)=>a+b.length,0),'scenes');
