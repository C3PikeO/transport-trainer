const fs=require('fs');const src=fs.readFileSync(__dirname+'/../../src/video.js','utf8');
globalThis.P={};const T={};const esc=x=>x;const ic=x=>'';
const body=src.slice(src.indexOf('const VID='),src.indexOf('const vWords'));
eval(body.replace('const VID=','globalThis.VID='));
const out={};for(const k in VID)out[k]=VID[k].s.map(s=>s.b);
fs.writeFileSync('narr.json',JSON.stringify(out,null,1));console.log(Object.keys(out),out.lic.length);
