/* "From the lesson" (23 Dec 2026): after an answer, show the paragraph of the topic's own lesson that explains it.
   lRef(q) scores every paragraph by the rare words and figures it shares with the question, the right answer and the explanation. */
const LRS=new Set("a an the of to in on at for and or is are be it its that this with by as from you your they their what which when who how does do can must may not no if than then has have had was were will would should could into over under up out about after before one two only all any more most each per".split(" "));
const lrT=s=>(String(s).toLowerCase().replace(/\*\*/g,"").match(/£?[a-z0-9][a-z0-9.,/%]*/g)||[]).map(w=>w.replace(/[.,]+$/,"").replace(/,(?=\d{3})/g,"")).filter(w=>w&&!LRS.has(w)).map(w=>/\d/.test(w)?w:w.replace(/(?:ing|ed|es|s)$/,""));
const LRC={};
function lrIdx(k){if(LRC[k])return LRC[k];const L=LES[k],P=[],df={};if(!L)return LRC[k]=null;L.s.forEach((s,i)=>s.p.forEach(p=>{const t=new Set(lrT(p));t.forEach(w=>df[w]=(df[w]||0)+1);P.push({i,h:s.h,p,t,n:p.length})}));L.s.forEach(s=>lrT(s.h).forEach(w=>{}));return LRC[k]={P,df,N:P.length}}
function lRef(q){const X=lrIdx(q.t);if(!X)return null;const W={};const add=(s,m)=>new Set(lrT(s)).forEach(w=>{W[w]=Math.max(W[w]||0,m*(/\d/.test(w)?1.7:1))});add(q.q,.8);add(q.e||"",1);add(q.o[0],1.5);
 let tot=0;Object.keys(W).forEach(w=>{W[w]*=Math.log(1+X.N/((X.df[w]||0)+.6));if(X.df[w])tot+=W[w]});let b=null,bs=0;
 X.P.forEach(P=>{let s=0,n=0;P.t.forEach(w=>{if(W[w]){s+=W[w];n++}});const hs=lrT(P.h).filter(w=>W[w]).length*.5;s=(s+hs)/Math.pow(Math.max(P.n,120),.18);if(n>=2&&s>bs){bs=s;b=P}});
 if(!b)return null;let cov=0;b.t.forEach(w=>{if(W[w])cov+=W[w]});return cov/tot>=.33?b:null}
function lRefHTML(q,ok){let r=null;try{r=lRef(q)}catch(e){}if(!r)return "";const body=`<p class="lrp">${lmd(r.p)}</p>`;
 return ok?`<details class="more why"><summary>${ic("book")}See it in the lesson</summary><p class="lrh">${esc(r.h)}</p>${body}</details>`:`<div class="lrc"><p class="lrh">${ic("book")}From the lesson: ${esc(r.h)}</p>${body}</div>`}
