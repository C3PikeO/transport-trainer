// lists every spoken line in src/job_data.js -> /tmp/rv/lines.json {id:[who,text,mood]} and /tmp/rv/face.json (ids spoken in the room, not on the phone)
const fs=require("fs");fs.mkdirSync("/tmp/rv",{recursive:true});const s=fs.readFileSync(__dirname+"/../../src/job_data.js","utf8");
const m=new Function("TJ",s+";return{TJC,TJT,TJH,TJM,TJP}")({s:{c:{gary:{}}},has:()=>1});
const cr=l=>{let h=5381;for(const c of l[0]+"|"+l[1])h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)};
const L={},F=new Set();const walk=(o,f)=>{if(Array.isArray(o)){if(o.length===3&&m.TJC[o[0]]&&typeof o[1]==="string"&&/^[nhcw]$/.test(o[2])){L[cr(o)]=o;if(f)F.add(cr(o))}else o.forEach(x=>walk(x,f))}else if(o&&typeof o==="object")Object.values(o).forEach(x=>walk(x,f))};
for(const k in m.TJT){walk(m.TJT[k],m.TJT[k].kind==="face");for(const a in m.TJT[k].n)for(const o of m.TJT[k].n[a].o||[])if(o.go!=="!"&&!m.TJT[k].n[o.go])console.log("DEAD LINK",k,a,o.go)}
walk(m.TJH,1);walk(m.TJP,1);walk(m.TJM,0);
fs.writeFileSync("/tmp/rv/lines.json",JSON.stringify(L));fs.writeFileSync("/tmp/rv/face.json",JSON.stringify([...F]));console.log(Object.keys(L).length+" lines,",F.size,"in the room");
