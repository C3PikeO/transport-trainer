// ===== The Job: question rounds. 8 questions from the course, on the topics you still have to get right, unseen ones first. A round isn't a shift: it doesn't count as one, and it doesn't use up a bonus. =====
// a topic is known after KNOW right answers, the last one right (fmKnow in job_firm.js). When every topic is known, rounds carry on until all the questions have been met.
QKK.know={n:"Question round",i:"cal",r:"",x:.7};
function kwDeal(n){const S=fmStTk(),need=S.filter(k=>!fmKnow(k)).sort((a,b)=>fmGot(b)-fmGot(a)||Math.random()-.5),no=[],L=[],P=FMASK.slice(0,6),who=k=>k==="visit"||k==="enf"?"officer":qkP(P)[0];
const add=ks=>{const q=fmPickQ(ks,no);if(!q)return 0;no.push(q.id);L.push(qaAsk(q,who(q.t)));return 1};
/* as many as each topic still needs, the nearly finished ones first, so every round finishes something off */const want=[];for(const k of need)for(let i=fmGot(k);i<KNOW;i++)want.push(k);
for(const k of want){if(L.length>=n)break;add([k])}
const al=fmTks();for(let g=0;g<40&&L.length<n;g++){const un=al.filter(k=>fmMet(k)<fmQs(k).length);if(!add(un.length?un:al))break}return qkMix(L)}
const kwGo=()=>{const L=kwDeal(8);if(!L.length)return;const a=fmToDo().length,m=fmMet();qkOpenQ({kind:"know",x:.7,L,st:"go",end:q=>{const S=fmStTk(),b=fmToDo().length,al=fmQs().length,nw=fmMet();q.note=`<p><b>${b?`${S.length-b} of ${S.length} topics known`:FD.sep&&FD.stg===6?"All 53 topics known":"Every topic known"}</b>${a>b?`, ${a-b} more than before`:""}${b?"":(FD.sep?FD.ts[FD.stg]:FD.t2&&FD.t2[fmSN()])?"":fmStep().k!=="goal"?". You can take the test now":". The test opens after your goals"}.</p><i class="ybar"><u style="width:${Math.round((b?(S.length-b)/S.length:nw/al)*100)}%"></u></i>${FD.sep?`<p>You've met ${nw} of the course's ${al} questions${nw>m?`, ${nw-m} of them new`:""}.</p>`:""}`}})};
const kwDots=k=>`<em class="kwd" aria-label="${fmGot(k)} of ${KNOW}">${[0,1,2].map(i=>`<i class="${i<fmGot(k)?"on":""}"></i>`).join("")}</em>`;
{const _c=fmClick;fmClick=function(a,v,b){if(a==="ftestk"){tjAc();qkQuit();fmTestNew();return true}if(a==="fround"){tjAc();if(TJ.ui.dp)return true;kwGo();return true}return _c(a,v,b)}}
