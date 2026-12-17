// ---------- v28: cause and effect (Mitchell: "everything should have consequences ... if I keep giving one driver all the
// long jobs and another all the short ones, that gets noticed") ----------
// Every driver has a work preference (BPREF). Each evening the day's work is logged per driver (d.wl: km, hours, start,
// finish, night away, lorry, customers). bMood(d) turns the last 4 weeks into morale factors [pts, text, type]: nights and
// long runs against their preference and against the team average, early starts, Saturdays, long days, being under- or
// over-worked, favouritism (one driver always on the easy local work), training load, 1-to-1s, bonuses (with diminishing
// returns, expectation and jealousy), pay against colleagues on the same licence, having their own lorry, broken or kept
// promises. Every Friday the factors move morale (bMoodWeek); the worst one can turn into a complaint with three answers
// (FMA.fair/train/pay/bonusj), and a "share it out" promise is checked 3 weeks later. The profile shows "What's affecting
// morale", the plan shows each driver's month at a glance, and familiar faces build customer goodwill.
const BPREF={trunk:["Likes the long runs","Long trips and nights away suit them. A diet of local work bores them."],local:["Home every night","Nights away and long days wear them down."],early:["Early bird","Early starts suit them. Late finishes don't."],money:["Wants the hours","Overtime and Saturdays are welcome: more pay."],flex:["Easy-going","Takes whatever work comes."]};
function bPref(d){if(!d.pref){let h=7;for(const c of (d.full||d.n||"")+d.id)h=(h*31+c.charCodeAt(0))>>>0;const x=h%100;d.pref=x<22?"trunk":x<47?"local":x<62?"early":x<80?"money":"flex"}return d.pref}
const bWL=(d,days)=>(d.wl||[]).filter(w=>G.day-w.day<days);
function bWStat(d,days){const L=bWL(d,days||28);return{W:L.length,N:L.filter(w=>w.n).length,Lg:L.filter(w=>w.km>=350||w.h>=11).length,E:L.filter(w=>w.st<6.25).length,F:L.filter(w=>w.en>=18.5).length,H:L.length?L.reduce((a,w)=>a+w.h,0)/L.length:0,S:(d.satL||[]).filter(x=>G.day-x<days).length,V:[...new Set(bWL(d,14).map(w=>w.v))].length,km:L.reduce((a,w)=>a+w.km,0)}}
function bTeamStat(){const T=G.drv.filter(d=>!d.agency&&!d.quit&&(d.wl||[]).length).map(d=>[d,bWStat(d)]).filter(x=>x[1].W>=3);const n=T.length||1,avg=k=>T.reduce((a,x)=>a+x[1][k],0)/n;return{T,n:T.length,N:avg("N"),Lg:avg("Lg"),E:avg("E"),W:avg("W"),S:avg("S")}}
const bLic=d=>/C\+E|CE/.test(d.seen||"")?"CE":"C";
function bMood(d,TS){if(!d||d.agency||!G)return[];bPref(d);TS=TS||bTeamStat();const s=bWStat(d),p=d.pref,F=[],add=(pts,t,k)=>F.push([pts,t,k||"gen"]);
 if(s.W>=3){
  if(s.N>=2&&s.N>TS.N+1.5){if(p==="trunk")add(2,`${s.N} nights away this month: the long runs they enjoy`,"good");else add(p==="local"?-3:-1,`${s.N} nights away this month (team average ${TS.N.toFixed(1)})`,"nights")}
  else if(p==="trunk"&&s.N+s.Lg<=Math.max(0,TS.N+TS.Lg-2)&&TS.N+TS.Lg>=2)add(-2,"Stuck on local work while others get the long runs","local");
  else if(p==="local"&&s.N===0&&s.W>=5)add(1,"Home every night, the way they like it","good");
  if(p==="early"&&s.E>=3)add(1,"Plenty of the early starts they like","good");else if(p!=="early"&&s.E>=3&&s.E>TS.E+2)add(-1,`Always on the early starts (${s.E} this month)`,"early");
  if(p==="early"&&s.F>=4)add(-1,`Late finishes (${s.F} after 18:30)`,"early");
  if(s.H>=11)add(p==="money"?1:-2,`Long days: ${s.H.toFixed(1)} hours on average${p==="money"?", and the overtime pay":""}`,"hours");
  if(s.W>=TS.W+3)add(-1,`Working more days than the rest (${s.W} in 4 weeks)`,"hours");
  if(p==="money"&&s.W<=TS.W-4)add(-2,"Not getting enough hours","under")}
 if(s.S>=1&&p==="money")add(1,"Saturday work: welcome extra pay","good");else if(s.S>=2)add(-2,`${s.S} Saturdays in 4 weeks`,"sat");
 // favouritism: one driver never gets the long work while the others carry it
 if(p!=="trunk"&&s.N+s.Lg>=2){const fav=TS.T.find(([x,t])=>x!==d&&t.W>=5&&t.N+t.Lg===0);if(fav&&TS.N+TS.Lg>=2)add(-1,`${fav[0].n} never gets the long runs`,"fav")}
 // training load
 const crs=((d.tc2||[]).filter(c=>G.day-c.d0<28&&c.d0<=G.day).reduce((a,c)=>a+Math.max(1,(c.d1||c.d0)-c.d0+1),0))+((d.crsL||[]).filter(c=>G.day-c.d<28&&c.d<=G.day).length);
 const tbt=((G.trn&&G.trn.tbt)||[]).filter(r=>G.day-r.day<28&&(r.att||[]).includes(d.id)).length,ones=(G.cact||[]).filter(a=>a.k==="121"&&a.d===d.id&&a.day<=G.day&&G.day-a.day<28).length;
 if(crs>=3)add(d.tr==="ambitious"?-1:-3,`${crs} days on courses in 4 weeks: lost overtime and too much classroom`,"train");else if(crs>=1&&d.tr==="ambitious")add(1,"Pleased to be developed","good");
 if(tbt>=4)add(-1,"A toolbox talk every week is getting old","train");
 if(ones>=3)add(-2,`${ones} 1-to-1s in 4 weeks: feels watched`,"train");else if(ones===1)add(1,"Had a proper 1-to-1","good");
 if(d.tp&&d.tp.base&&G.day-d.tp.base.d0>=56&&d.at[d.tp.base.k]<=d.tp.base.v)add(-1,"Coaching going nowhere","train");
 // bonuses: a lift that fades, less each time, missed once expected, resented by those left out
 const B=(d.bon||[]).filter(b=>G.day-b[0]<56),rec=B.filter(b=>G.day-b[0]<14);
 if(rec.length){const prev=B.length-rec.length;const v=Math.min(4,Math.round(rec.reduce((a,b)=>a+b[1],0)/100))>>(prev?1:0);add(Math.max(1,v),`Bonus of £${rec.reduce((a,b)=>a+b[1],0)}${prev?" (another one: it means less each time)":""}`,"good")}
 else if(B.length>=3)add(-1,"Got used to bonuses: expected another","bonus");
 const jb=G.drv.find(x=>x!==d&&!x.agency&&(x.bon||[]).some(b=>G.day-b[0]<14));if(jb&&!rec.length&&s.W>=bWStat(jb).W&&s.W>=4)add(-2,`${jb.n} got a bonus, and they worked as hard`,"bonusj");
 // pay against colleagues on the same licence
 const peers=G.drv.filter(x=>x!==d&&!x.agency&&!x.quit&&x.rate&&bLic(x)===bLic(d)&&!x.app);
 if(peers.length&&d.rate&&!d.app){const top=peers.reduce((a,x)=>x.rate>a.rate?x:a);const svcD=G.day-(d.start||0),svcT=G.day-(top.start||0);
  if(top.rate-d.rate>=1&&svcD>=svcT-14)add(-2,`Paid £${(top.rate-d.rate).toFixed(2)} an hour less than ${top.n} for the same job`,"pay");
  else if(d.rate>=top.rate&&peers.length>=2)add(1,"Best paid in the yard","good")}
 // own lorry
 if(s.W>=5){if(s.V===1)add(1,"Has their own lorry","good");else if(s.V>=4)add(-1,`${s.V} different lorries in two weeks`,"lorry")}
 if(d.fairP&&d.fairP.res&&G.day-d.fairP.res.day<28)add(d.fairP.res.ok?2:-3,d.fairP.res.ok?"You kept your word on sharing the work":"You said you'd share the work out: you didn't","prom");
 return F}
function bMoodTotal(F){return Math.max(-6,Math.min(5,F.reduce((a,f)=>a+f[0],0)))}
// ---- the evening log ----
const _bEndCa=bEndDay;bEndDay=function(){let pre=[];try{pre=(G.trips||[]).map(tr=>{const sg=tr.segs||[];return{tr,d:tr.d,v:tr.v,km:sg.reduce((a,x)=>a+(x.km||0),0),st:sg.length?sg[0].s:tr.start,en:sg.length?sg[sg.length-1].e:tr.start,c:(tr.jobs||[]).map(id=>(G.jobs.find(j=>j.id===id)||{}).c).filter(Boolean)}})}catch(e){}
 const day=G.day,r=_bEndCa.apply(this,arguments);
 try{pre.forEach(p=>{const d=bDrv(p.d);if(!d||d.agency)return;const two=(p.tr.jobs||[]).some(id=>{const j=G.jobs.find(x=>x.id===id);return j&&j.two&&j.leg===2&&j.date>day});
   d.wl=(d.wl||[]).filter(w=>day-w.day<42);d.wl.push({day,km:Math.round(p.km),h:+(p.en-p.st).toFixed(2),st:p.st,en:p.en,n:!!(p.tr.away||p.tr.oohLoc||two||d.loc),v:p.v,c:p.c});
   // familiar face: the same driver on the same customer builds goodwill
   p.c.forEach(cn=>{const n=(d.wl||[]).filter(w=>(w.c||[]).includes(cn)).length,cu=bCust(cn);if(cu&&n>=3)cu.rel=Math.min(1.15,(cu.rel||1)+.006)})});
  if(bDow(day)===4)bMoodWeek()}catch(e){console.error(e)}return r};
const _bSatAnsCa=bSatAns;bSatAns=function(m,i){const r=_bSatAnsCa(m,i);try{const id=m.data.ids[i],d=id!=null&&bDrv(id);if(d&&d.sat)(d.satL=d.satL||[]).push(G.day+1)}catch(e){}return r};
// ---- Friday: factors move morale; the worst becomes a complaint; promises get checked ----
function bMoodWeek(){const TS=bTeamStat();G.drv.forEach(d=>{if(d.agency||d.quit||!d.at)return;const F=bMood(d,TS),t=bMoodTotal(F);bMor(d,t);d.mood={day:G.day,t};
 if(d.fairP&&!d.fairP.res&&G.day>=d.fairP.due){const s=bWStat(d,21),ok=(P=>({local:s.N+s.Lg>P.b,nights:s.N<P.b,early:s.E<P.b,sat:s.S<P.b,under:s.W>P.b,hours:s.W<P.b||s.H<(P.bh||99)-.5})[P.k])(d.fairP);d.fairP.res={day:G.day,ok};bTru(d,ok?8:-12);bMor(d,ok?4:-6);
  bFMsg(d.n,ok?"Thanks for sorting the work out. It's noticed.":"You said you'd share the work out more fairly. Nothing's changed.",null,null)}
 d.cmK=d.cmK||{};const worst=F.filter(f=>!(d.cmK[f[2]]&&G.day-d.cmK[f[2]]<56)).filter(f=>f[0]<=-2&&["nights","local","early","sat","hours","under","train","pay","bonusj"].includes(f[2])).sort((a,b)=>a[0]-b[0])[0];
 if(worst&&!(d.cmpl&&G.day-d.cmpl<21)&&!(d.fairP&&!d.fairP.res)){d.cmpl=G.day;const k=worst[2];d.cmK[k]=G.day;
  if(["nights","local","early","sat","hours","under"].includes(k)){const tx={nights:`Can I have a word? ${worst[1]}. I'd like to be home more.`,local:"Any chance of some of the longer runs? I'm stuck on local work while the others get the trunk jobs.",early:`I'm always the one on the early starts. ${worst[1]}.`,sat:`That's ${bWStat(d).S} Saturdays in a month. I need my weekends.`,hours:`${worst[1]}. I'm shattered. Can you share the work out a bit?`,under:"I'm not getting enough hours. I need the money: any chance of more work or a Saturday?"}[k];
   const s21=bWStat(d,21);bFMsg(d.n,tx,"fair",{d:d.id,fk2:k,bh:s21.H,b:{local:s21.N+s21.Lg,nights:s21.N,early:s21.E,sat:s21.S,under:s21.W,hours:s21.W}[k]},["Fair point: I'll share the work out more evenly",k==="nights"?"Explain, and add £30 to their night-out allowance":"Explain why, and give them a £100 bonus for it","It's the job: someone has to do it"])}
  else if(k==="train")bFMsg(d.n,`Honestly, I'm sick of training. ${worst[1]}.`,"train",{d:d.id},["Agree: no more courses for a month","Explain it's an investment, and pay £120 for the lost overtime","Training is part of the job"]);
  else if(k==="pay"){const peers=G.drv.filter(x=>x!==d&&!x.agency&&!x.quit&&bLic(x)===bLic(d));const top=peers.reduce((a,x)=>x.rate>a.rate?x:a,peers[0]);bFMsg(d.n,`I've found out ${top.n} earns £${(top.rate-d.rate).toFixed(2)} an hour more than me for the same work. Why?`,"pay",{d:d.id,to:top.rate},[`Match it: £${(top.rate-.25).toFixed(2)} an hour`,"Promise a pay review within 4 weeks","Explain the difference"])}
  else if(k==="bonusj")bFMsg(d.n,`${worst[1].split(" got")[0]} got a bonus. I've done as many jobs. What about me?`,"bonusj",{d:d.id},["Give them a bonus too (£100)","Explain what the bonus was for","Ignore it"])}})}
Object.assign(FMA,{
 fair:(m,i)=>{const d=bDrv(m.data.d);if(!d){m.out=["mid","They've left",""];return}m.k="emp";const k=m.data.fk2;
  if(i===0){d.fairP={k,due:G.day+21,b:m.data.b,bh:m.data.bh};bMor(d,2);bTru(d,2);m.out=["ok","Promise made",`Fair rotas keep good drivers. Over the next 3 weeks, ${k==="local"?`give ${d.n} more of the long runs`:k==="nights"?`give ${d.n} fewer nights away`:k==="early"?`give ${d.n} fewer early starts`:k==="sat"?`keep ${d.n} off Saturday work`:k==="under"?`give ${d.n} more days of work`:`ease ${d.n}'s hours`}. You'll be judged on it. The plan screen shows each driver's month.`]}
  else if(i===1){if(k==="nights"&&d.ct){d.ct.na=(d.ct.na||0)+30;bMor(d,4);m.out=["mid","Allowance raised",`£30 more for every night away. It softens it, but if ${d.n} wants to be home, money only goes so far.`]}else{bPay(-115,`Bonus for ${d.n} (with employer NI)`,"staff");(d.bon=d.bon||[]).push([G.day,100]);bMor(d,3);m.out=["mid","Bonus paid",`A one-off thank you helps for a while. It doesn't change the rota.`]}}
  else{bMor(d,-4);bTru(d,-6);m.out=["bad","Brushed off",`${d.n} feels ignored. Unfair rotas are a top reason drivers leave: morale and trust down.`]}},
 train:(m,i)=>{const d=bDrv(m.data.d);if(!d){m.out=["mid","They've left",""];return}m.k="emp";
  if(i===0){d.noTrn=G.day+28;bMor(d,3);m.out=["ok","Agreed","Training works best spread out. A month off courses: they'll come back to it fresher."]}
  else if(i===1){bPay(-120,`Lost overtime paid to ${d.n} for training days`,"staff");bMor(d,3);bTru(d,2);m.out=["ok","Fair","Paying for lost overtime shows the training is for them, not a cost-cutting exercise."]}
  else{bMor(d,-3);m.out=["mid","Heard, not helped","Training is part of the job, but piling it on costs goodwill. Spread courses out."]}},
 pay:(m,i)=>{const d=bDrv(m.data.d);if(!d){m.out=["mid","They've left",""];return}m.k="emp";
  if(i===0){const to=+(m.data.to-.25).toFixed(2);if(to>d.rate){d.rate=to;d.raise=G.day}bMor(d,8);bTru(d,5);m.out=["ok","Matched",`${d.n} is now on £${d.rate.toFixed(2)} an hour. Pay gaps for the same work are noticed fast in a small yard.`]}
  else if(i===1){bPromise(d,"raise",28);bMor(d,2);m.out=["mid","Promise made",`Give ${d.n} a rise from their profile within 4 weeks, or it's a broken promise.`]}
  else{const top=G.drv.find(x=>Math.abs(x.rate-m.data.to)<.01),why=top&&(G.day-(top.start||0)>G.day-(d.start||0)+60||top.adr&&!d.adr);if(why){bMor(d,-1);m.out=["mid","Explained",`There's a real reason (${top.adr&&!d.adr?"ADR":"longer service"}), so it lands, just about. Show ${d.n} how to get there too.`]}else{bMor(d,-5);bTru(d,-8);m.out=["bad","No good reason","With the same licence and service, there's no real difference to explain. Expect them to look elsewhere."]}}},
 bonusj:(m,i)=>{const d=bDrv(m.data.d);if(!d){m.out=["mid","They've left",""];return}m.k="emp";
  if(i===0){bPay(-115,`Bonus for ${d.n} (with employer NI)`,"staff");(d.bon=d.bon||[]).push([G.day,100]);bMor(d,3);m.out=["mid","Bonus paid","Fixes it today, but bonuses handed out on request soon become expected."]}
  else if(i===1){bMor(d,1);m.out=["ok","Explained","Bonuses for something specific and visible, like a clean DVSA check or covering a sick colleague, are seen as fair."]}
  else{bMor(d,-4);bTru(d,-5);m.out=["bad","Resentment","Ignoring it lets the resentment grow."]}}});
// courses are refused while a driver has had "a month off"
const _bProfXActCa=bProfXAct;bProfXAct=function(d,a,v,U){try{
 if(a==="bonus"){const amt=+v;bPay(-Math.round(amt*1.15),`Bonus for ${d.n} (with employer NI)`,"staff");(d.bon=d.bon||[]).push([G.day,amt]);const prev=(d.bon||[]).filter(b=>G.day-b[0]<56).length-1;bMor(d,Math.max(1,Math.round(amt/50)>>(prev>0?1:0)));bTru(d,1);bSave();U.say(`£${amt} bonus paid${prev>0?". Each bonus means a little less than the last":""}. The others will notice who got one.`);return}
 if(d.noTrn&&G.day<d.noTrn&&/^crs/.test(a)){U.say(`You agreed no more courses for ${d.n} until ${bfds(d.noTrn)}.`,"bad");return}
}catch(e){console.error(e)}return _bProfXActCa(d,a,v,U)};
// ---- profile: what's affecting morale, preference, bonus buttons ----
const _bProfXCa=bProfX;bProfX=function(d){let h=_bProfXCa(d);try{if(d.agency)return h;const F=bMood(d),t=bMoodTotal(F),p=BPREF[bPref(d)],s=bWStat(d),lb=(d.bon||[]).filter(b=>G.day-b[0]<56);
 const card=`<div class="pxmood"><div class="pxmh"><b>What's affecting morale</b><span class="${t>0?"pos":t<0?"neg":""}">${t>0?"+":""}${t} this week</span></div>
 <div class="pxpref"><small>Prefers</small><b>${p[0]}</b><span>${p[1]}</span></div>
 ${F.length?`<ul class="pxml">${F.sort((a,b)=>a[0]-b[0]).map(f=>`<li class="${f[0]>0?"pos":"neg"}"><i>${f[0]>0?"+":""}${f[0]}</i>${esc(f[1])}</li>`).join("")}</ul>`:`<p class="small muted">Nothing pulling morale up or down at the moment.</p>`}
 <p class="pxmonth">Last 4 weeks: <b>${s.W}</b> days · <b>${s.N}</b> nights away · <b>${s.Lg}</b> long days · <b>${s.E}</b> early starts · <b>${s.S}</b> Saturdays</p>
 <div class="pxbon"><small>One-off bonus${lb.length?` · ${lb.length} in 8 weeks`:""}</small><button type="button" class="gmini" data-fx="bonus" data-fv="100">£100</button><button type="button" class="gmini" data-fx="bonus" data-fv="250">£250</button></div></div>`;
 const at=h.indexOf('<div class="pxwk');h=at>=0?h.slice(0,at)+card+h.slice(at):h.replace('<h3 class="gh">Training plan</h3>',card+'<h3 class="gh">Training plan</h3>')}catch(e){console.error(e)}return h};
// ---- plan: each driver's month at a glance, so fair rotas are a choice you can see ----
const _bRenCa=bRender;bRender=function(){_bRenCa();if(typeof document==="undefined"||!G||G.stage==="setup"||G.phase!=="plan")return;try{const el=bEl&&bEl();if(!el)return;const TS=bTeamStat();
 el.querySelectorAll('[data-a=pdrv][data-v]').forEach(b=>{const d=bDrv(+b.dataset.v);if(!d||d.agency)return;const card=b.closest(".bdrv2");if(!card||card.querySelector(".pfair"))return;const hd=card.querySelector(".bdh");bPref(d);const s=bWStat(d);
  const warn=(d.pref==="local"&&s.N>=2)||(d.pref==="trunk"&&s.N+s.Lg===0&&TS.N+TS.Lg>=2)||(s.N>TS.N+1.5&&d.pref!=="trunk")||s.S>=2,el2=document.createElement("small");el2.className="pfair"+(warn?" w":"");
  el2.textContent=`${BPREF[d.pref][0]} · last 4 weeks: ${s.N} night${s.N===1?"":"s"} away, ${s.Lg} long day${s.Lg===1?"":"s"}, ${s.E} early start${s.E===1?"":"s"}`;if(hd)hd.after(el2);else card.appendChild(el2)})}catch(e){console.error(e)}};
try{Object.assign(window.__boss,{bMood,bMoodWeek,bWStat,bTeamStat,bPref})}catch(e){}
