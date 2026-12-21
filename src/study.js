// ---------- Study extras (Dec 2026): Listen mode, Key figures drill, Calculation practice ----------
// Routes: #learn/l<N> (listen to unit N), #learn/f<N> (key figures, unit N), #practise/figures (all units), #practise/calc
Object.assign(P,{
 ear:"M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z",
 hash:"M9 4 7 20M17 4l-2 16M4 9h16M3 15h16",
 calc:"M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM8 6h8v3H8zM8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01"
});
const SLS=k=>{try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}};
const SLW=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};

// ===================== Key figures =====================
// [topic, what the figure is, answer, three wrong figures]. Values match the summary sheets (checked against GOV.UK/DVSA).
const KF=[
["lic","Driver CPC periodic training needed every 5 years","35 hours",["30 hours","21 hours","40 hours"]],
["lic","Shortest International Driver CPC course","7 hours",["3 h 30","5 hours","8 hours"]],
["lic","Driver CPC e-learning that can count","Up to 12 hours",["Up to 7 hours","Up to 35 hours","None"]],
["lic","D4 medical from age 45","Every 5 years",["Every 10 years","Every 2 years","Every year"]],
["lic","D4 medical from age 65","Every year",["Every 5 years","Every 2 years","Every 3 years"]],
["lic","Top weight of category C1","7,500 kg",["3,500 kg","12,000 kg","10,000 kg"]],
["lic","Minimum age for category C without a Driver CPC","21",["18","19","25"]],
["drv","Penalty for using a handheld phone","6 points + £200",["3 points + £100","6 points + £100","12 points + £1,000"]],
["drv","Points that cost a new driver their licence (first 2 years)","6",["9","12","3"]],
["drv","Breath alcohol limit, England and Wales (µg per 100 ml)","35",["22","50","80"]],
["drv","Breath alcohol limit, Scotland (µg per 100 ml)","22",["35","50","10"]],
["drv","Points in 3 years that lead to a ban","12",["9","6","15"]],
["drv","Show the vehicle height in the cab if it's over","3 m",["2.5 m","4 m","3.5 m"]],
["hours","Normal daily driving limit","9 hours",["10 hours","8 hours","11 hours"]],
["hours","How often a week daily driving can be 10 hours","Twice",["Three times","Once","Never"]],
["hours","Most driving in one fixed week","56 hours",["60 hours","48 hours","90 hours"]],
["hours","Most driving in any two weeks in a row","90 hours",["112 hours","100 hours","96 hours"]],
["breaks","Driving allowed before a break","4 h 30",["4 hours","5 hours","6 hours"]],
["breaks","Full break","45 minutes",["30 minutes","60 minutes","15 minutes"]],
["breaks","Split break, in this order","15 then 30 minutes",["30 then 15 minutes","20 then 25 minutes","Three of 15 minutes"]],
["breaks","Regular daily rest","11 hours",["9 hours","12 hours","10 hours"]],
["breaks","Reduced daily rest","9 hours",["8 hours","10 hours","7 hours"]],
["breaks","Reduced daily rests between two weekly rests","3",["2","4","5"]],
["breaks","Split daily rest","3 h then 9 h",["9 h then 3 h","4 h then 7 h","2 h then 9 h"]],
["weekly","Regular weekly rest","45 hours",["24 hours","36 hours","48 hours"]],
["weekly","Shortest reduced weekly rest","24 hours",["45 hours","11 hours","36 hours"]],
["weekly","Weekly rest must start within","144 hours",["168 hours","120 hours","90 hours"]],
["weekly","Pay back a reduced weekly rest by","End of the 3rd week after",["End of the next week","Within 6 weeks","Within 28 days"]],
["weekly","Home for a regular weekly rest at least every","4 weeks",["2 weeks","6 weeks","8 weeks"]],
["wt","Most working time in one week","60 hours",["48 hours","56 hours","72 hours"]],
["wt","Average working week limit","48 hours",["40 hours","56 hours","60 hours"]],
["wt","Normal reference period for the average","17 weeks",["26 weeks","12 weeks","52 weeks"]],
["wt","Night work limit in any 24 hours","10 hours",["9 hours","8 hours","12 hours"]],
["wt","Break for 6 to 9 hours' work","30 minutes",["45 minutes","15 minutes","20 minutes"]],
["wt","Break for over 9 hours' work","45 minutes",["30 minutes","60 minutes","15 minutes"]],
["wt","Keep working time records for","2 years",["12 months","15 months","6 years"]],
["gb","GB domestic rules: daily driving","10 hours",["9 hours","11 hours","8 hours"]],
["gb","GB domestic rules: daily duty","11 hours",["10 hours","13 hours","12 hours"]],
["tacho","Download driver cards at least every","28 days",["90 days","56 days","14 days"]],
["tacho","Download vehicle units at least every","90 days",["28 days","60 days","120 days"]],
["tacho","Keep tachograph data for","12 months",["2 years","15 months","6 months"]],
["tacho","Records a driver must carry (UK work)","Today + 28 days",["Today + 56 days","Today only","Last 7 days"]],
["tacho","Apply for a new card after losing one within","7 days",["15 days","28 days","3 days"]],
["tacho","Drive without a card, with printouts, for up to","15 days",["7 days","28 days","30 days"]],
["tacho","Analogue charts back to the operator within","42 days",["28 days","14 days","56 days"]],
["tacho","Tachograph calibration","Every 2 years",["Every year","Every 6 years","Every 5 years"]],
["hrx","Ferry or train interruptions to a daily rest","2, up to 1 hour in all",["1, up to 30 minutes","3, up to 2 hours","2, up to 2 hours"]],
["hrx","Extra driving to get home after a 30-minute break","Up to 2 hours",["Up to 1 hour","Up to 3 hours","Up to 30 minutes"]],
["tch2","Tachograph UTC time during UK summer time","1 hour behind",["The same","1 hour ahead","2 hours behind"]],
["olic","Tell the traffic commissioner about changes within","28 days",["14 days","21 days","3 months"]],
["olic","Operator licence continuation","Every 5 years",["Every year","Every 3 years","Every 10 years"]],
["olic","Apply for a new licence at least","9 weeks ahead",["4 weeks ahead","6 months ahead","2 weeks ahead"]],
["olic","Operator licence application fee","£257",["£401","£68","£300"]],
["olic","Licence issue or continuation fee","£401",["£257","£68","£500"]],
["olic","External transport manager limit","4 operators, 50 vehicles",["2 operators, 20 vehicles","6 operators, 100 vehicles","1 operator, 30 vehicles"]],
["olic","Licence advert window","21 days before to 21 after",["28 days before to 28 after","7 days either side","Within 14 days after"]],
["mgr","DVLA licence check code lasts","21 days",["28 days","7 days","90 days"]],
["mgr","Time to fix a rectification notice","21 days",["14 days","28 days","7 days"]],
["mgr","OCRS looks back over","3 years",["12 months","5 years","6 months"]],
["mgr","Highest fixed penalty","£300",["£200","£1,000","£500"]],
["road","Safety inspection intervals","4 to 13 weeks",["2 to 6 weeks","8 to 26 weeks","Every 12 months"]],
["road","Keep maintenance records for","15 months",["12 months","2 years","6 months"]],
["road","Plan inspections ahead for at least","6 months",["3 months","12 months","4 weeks"]],
["road","Re-check wheel nuts after","30 min or 40–80 km",["24 hours","500 km","1 week"]],
["road","Tyres banned on front steered axles once over","10 years old",["5 years old","7 years old","15 years old"]],
["wts","2-axle rigid, maximum gross","18,000 kg",["26,000 kg","16,000 kg","20,000 kg"]],
["wts","3-axle rigid (road-friendly suspension)","26,000 kg",["25,000 kg","32,000 kg","24,000 kg"]],
["wts","4-axle rigid","32,000 kg",["30,000 kg","36,000 kg","26,000 kg"]],
["wts","5-axle artic","40,000 kg",["44,000 kg","38,000 kg","36,000 kg"]],
["wts","6-axle artic","44,000 kg",["40,000 kg","46,000 kg","48,000 kg"]],
["wts","Maximum width (not a fridge)","2.55 m",["2.6 m","2.5 m","2.75 m"]],
["wts","Maximum artic length (standard trailer)","16.5 m",["18.75 m","15.5 m","12 m"]],
["wts","Maximum drawbar combination length","18.75 m",["16.5 m","20 m","18.55 m"]],
["reg","HGV limit, single carriageway (England and Wales)","50 mph",["40 mph","60 mph","56 mph"]],
["reg","HGV limit, dual carriageway (England and Wales)","60 mph",["50 mph","56 mph","70 mph"]],
["reg","Speed limiter setting","56 mph",["60 mph","50 mph","62 mph"]],
["reg","Report a crash to police (no details swapped) within","24 hours",["48 hours","7 days","12 hours"]],
["dg","Small load limit, transport category 2","333",["1,000","20","500"]],
["dg","Small load limit, transport category 3","1,000",["333","20","No limit"]],
["dg","ADR driver certificate lasts","5 years",["3 years","10 years","1 year"]],
["dg","Extinguishers on a DG lorry over 7.5 t (total)","12 kg",["8 kg","4 kg","6 kg"]],
["spec","STGO category 1, maximum weight","50,000 kg",["80,000 kg","44,000 kg","150,000 kg"]],
["spec","VR1 needed for loads wider than","5 m",["4.3 m","3 m","6.1 m"]],
["spec","Police notice for loads over 3 m wide","2 clear working days",["5 working days","24 hours","7 days"]],
["ins","RIDDOR: report an over-7-day injury within","15 days",["10 days","7 days","28 days"]],
["ins","Employers' liability minimum cover","£5 million",["£1 million","£10 million","£2 million"]],
["intl","Extra EU jobs after a laden trip","2 in 7 days (1 cabotage)",["3 in 7 days (2 cabotage)","2 in 14 days","1 in 7 days"]],
["intl","EU haulier cabotage in the UK","2 jobs in 7 days",["3 jobs in 7 days","1 job in 14 days","No limit"]],
["intl","CMR liability limit","8.33 SDR per kg",["£1,300 per tonne","10 SDR per kg","£8.33 per kg"]],
["intl","Schengen limit for UK drivers","90 days in any 180",["180 days a year","60 days in any 90","90 days a year"]],
["intl","Passport left after leaving the EU","3+ months",["6+ months","1+ month","12+ months"]],
["carr","RHA conditions liability limit","£1,300 per tonne",["8.33 SDR per kg","£1,000 per tonne","£5,000 a load"]],
["carr","CMR: report hidden damage within","7 days",["14 days","21 days","3 days"]],
["carr","CMR: claim for delay within","21 days",["7 days","30 days","60 days"]],
["carr","CMR: normal time limit for court action","1 year",["3 years","6 months","6 years"]],
["border","Most per clandestine entrant, per responsible person","£10,000",["£2,000","£6,000","£60,000"]],
["border","Poor security, even with no one found","Up to £6,000",["Up to £10,000","Up to £2,000","Up to £1,000"]],
["env","London LEZ standard for lorries","Euro VI",["Euro V","Euro IV","Euro VII"]],
["env","London LEZ day charge for a Euro IV or V lorry","£100",["£300","£50","£12.50"]],
["env","New HGVs up to 26 t zero emission from","2035",["2030","2040","2050"]],
["data","Answer a subject access request within","1 month",["72 hours","40 days","3 months"]],
["data","Report a serious data breach to the ICO within","72 hours",["1 month","24 hours","7 days"]],
["fin","Financial standing: standard licence, first HGV","£8,000",["£4,500","£3,100","£10,000"]],
["fin","Financial standing: standard licence, each extra HGV","£4,500",["£8,000","£1,700","£3,100"]],
["fin","Financial standing: restricted licence, first HGV","£3,100",["£8,000","£1,700","£4,500"]],
["fin","Financial standing: restricted licence, each extra HGV","£1,700",["£3,100","£800","£4,500"]],
["fin","Standard rate of VAT","20%",["17.5%","15%","25%"]],
["fin","VAT registration threshold","£90,000",["£85,000","£100,000","£50,000"]],
["fin","Main rate of Corporation Tax","25%",["19%","20%","30%"]],
["fin","HGV road user levy applies from","12,000 kg",["7,500 kg","3,500 kg","18,000 kg"]],
["hr","Statutory paid holiday","5.6 weeks",["4 weeks","5 weeks","6 weeks"]],
["hr","National Living Wage, 21+, from April 2026","£12.71",["£12.21","£13.21","£11.44"]],
["hr","Pension auto-enrolment earnings trigger","£10,000 a year",["£6,240 a year","£12,570 a year","£50,270 a year"]],
["hr","Minimum employer pension contribution","3%",["5%","8%","1%"]],
["hr","Fine for each day without employers' liability insurance","Up to £2,500",["Up to £1,000","Up to £5,000","Up to £500"]],
["comm","Statutory late payment interest","8% + base rate",["4% + base rate","10% flat","Base rate only"]],
["comm","Late payment compensation on a £5,000 debt","£70",["£40","£100","£150"]],
["comm","Payment due when no terms were agreed","30 days",["14 days","60 days","7 days"]],
["comm","Time to pay after a statutory demand","21 days",["14 days","28 days","7 days"]],
["comm","Smallest debt to wind up a company","£750",["£5,000","£1,000","£10,000"]],
["comm","Longest director disqualification","15 years",["10 years","5 years","Life"]],
["depot","LOLER exam for a tail lift that lifts people","Every 6 months",["Every 12 months","Every 3 months","Every 2 years"]],
["fors","London HGV Safety Permit needed over","12 tonnes",["7.5 tonnes","3.5 tonnes","18 tonnes"]],
["fors","Minimum Direct Vision rating (without the safe system)","3 stars",["1 star","5 stars","2 stars"]],
["fors","Penalty for no London HGV Safety Permit","Up to £550",["Up to £100","Up to £1,000","Up to £160"]],
["bridge","Bridges lower than this carry a height sign","16 ft 6 in",["14 ft","13 ft 6 in","18 ft"]],
["bridge","Network Rail bridge strikes in 2025/26","1,706",["170","17,060","706"]],
["fat","Highway Code: a break of at least 15 minutes every","2 hours",["4 h 30","3 hours","1 hour"]],
["emp","Self-certified sickness before a fit note","7 days",["3 days","14 days","5 days"]],
["emp","Main written statement of employment due","Day one",["Within 2 months","Within 13 weeks","After probation"]],
["cos","Person with significant control: shares or votes over","25%",["50%","10%","75%"]],
["cos","Minimum share capital of a plc","£50,000",["£12,500","£100,000","£1"]],
["pay","A BACS payment takes","3 working days",["The same day","A few hours","5 working days"]],
["tax","Employer National Insurance rate","15%",["13.8%","12%","20%"]],
["tax","Employment Allowance","£10,500",["£5,000","£8,000","£12,570"]],
["tax","London congestion charge from January 2026","£18 a day",["£15 a day","£12.50 a day","£20 a day"]],
["ved","A lorry's first annual test","At 1 year old",["At 3 years old","At 2 years old","At 6 months old"]],
["rec","Recovery vehicle hours exemption","Within 100 km of base",["Within 50 km","Within 150 km","Within 250 km"]],
["staff","Service needed for statutory redundancy pay","2 years",["1 year","6 months","3 years"]],
["staff","Consultation for 20 to 99 redundancies","30 days",["45 days","14 days","90 days"]],
["staff","Consultation for 100 or more redundancies","45 days",["30 days","90 days","60 days"]],
["staff","Written risk assessment needed from","5 employees",["10 employees","20 employees","1 employee"]],
["staff","Protected characteristics in the Equality Act","9",["7","5","12"]],
["load","Restraint needed forwards","100% of the load's weight",["50% of the load's weight","80% of the load's weight","25% of the load's weight"]],
["load","Restraint needed sideways and to the rear","50% of the load's weight",["100% of the load's weight","25% of the load's weight","80% of the load's weight"]],
["eur","Germany's Sunday lorry ban","00:00 to 22:00",["06:00 to 20:00","All of Saturday","22:00 Sat to 22:00 Sun"]],
["brand","A UK trade mark registration lasts","10 years",["5 years","20 years","For ever"]]
];
const KFS={};// running state
const kfUnit=t=>PATH.findIndex(p=>p.k.includes(t))+1;
function kfStart(u,only){
 const pool=KF.filter(r=>u?kfUnit(r[0])===u:!XTM.has(r[0]));let deck;
 if(only&&only.length)deck=shuffle(only);
 else{const by={};pool.forEach(r=>(by[r[0]]=by[r[0]]||[]).push(r));Object.values(by).forEach(a=>a.splice(0,a.length,...shuffle(a)));
  deck=[];const ks=shuffle(Object.keys(by)),n=Math.min(u?12:15,pool.length);while(deck.length<n)for(const k of ks){if(deck.length>=n)break;const r=by[k].shift();if(r)deck.push(r)}}
 Object.assign(KFS,{u,deck,i:0,right:0,streak:0,best:0,miss:[],t:null,lock:false,h:location.hash,timer:SLS("tt_kft")!==false});
 kfDraw();
}
function kfView(){return $(KFS.u?"#v-learn":"#v-practise")}
function kfBack(){return KFS.u?BACK("learn/u"+KFS.u,ULAB(KFS.u-1)):BACK("practise","Practise")}
const kfGone=()=>{if(location.hash===KFS.h)return false;clearInterval(KFS.t);KFS.t=null;return true};
function kfDraw(){
 clearInterval(KFS.t);if(kfGone())return;const V=kfView(),r=KFS.deck[KFS.i];if(!V)return;
 if(!r)return kfEnd();
 const opts=shuffle([r[2],...r[3]]),mc=KFS.u?" m"+KFS.u:" m3";
 V.innerHTML=`${kfBack()}<div class="stack mt8 kf${mc}">
 <div class="kfhd"><span class="eyebrow">Key figures${KFS.u?" · "+ULAB(KFS.u-1):""} · ${KFS.i+1} of ${KFS.deck.length}</span><span class="kfst" aria-label="Streak">${ic("flame")}${KFS.streak}</span></div>
 <div class="bar kfbar" aria-hidden="true"><i style="width:${KFS.i/KFS.deck.length*100}%"></i></div>
 <div class="card kfq"><span class="tag">${esc(T[r[0]]||"")}</span><h2 class="kfp">${esc(r[1])}</h2>${KFS.timer?'<div class="kftm" aria-hidden="true"><i id="kftm"></i></div>':""}</div>
 <div class="opts kfo">${opts.map(o=>`<button type="button" class="opt" data-kf="${esc(o)}">${esc(o)}</button>`).join("")}</div>
 <label class="kftg small"><input type="checkbox" id="kftg"${KFS.timer?" checked":""}> 10-second timer</label></div>`;
 V.querySelectorAll("[data-kf]").forEach(b=>b.addEventListener("click",()=>kfAns(b.dataset.kf)));
 V.querySelector("#kftg").addEventListener("change",e=>{KFS.timer=e.target.checked;SLW("tt_kft",KFS.timer);kfDraw()});
 KFS.lock=false;
 if(KFS.timer){const t0=Date.now(),bar=V.querySelector("#kftm");KFS.t=setInterval(()=>{const f=(Date.now()-t0)/10000;if(bar)bar.style.width=Math.max(0,100-f*100)+"%";if(f>=1)kfAns(null)},100)}
}
function kfAns(a){
 if(KFS.lock||kfGone())return;KFS.lock=true;clearInterval(KFS.t);
 const r=KFS.deck[KFS.i],ok=a===r[2],V=kfView();
 V.querySelectorAll("[data-kf]").forEach(b=>{const v=b.dataset.kf;b.disabled=true;b.classList.add(v===r[2]?"right":v===a?"wrong":"dim")});
 if(ok){KFS.right++;KFS.streak++;KFS.best=Math.max(KFS.best,KFS.streak)}else{KFS.streak=0;KFS.miss.push(r)}
 const st=V.querySelector(".kfst");if(st)st.innerHTML=ic("flame")+KFS.streak;
 const q=V.querySelector(".kfq");if(q&&!ok)q.insertAdjacentHTML("beforeend",`<p class="kfa">${a===null?"Out of time. ":""}Answer: <b>${esc(r[2])}</b></p>`);
 setTimeout(()=>{if(KFS.deck[KFS.i]!==r||kfGone())return;KFS.i++;kfDraw()},ok?750:2000);
}
function kfEnd(){
 const V=kfView(),n=KFS.deck.length,p=pct(KFS.right,n),key=KFS.u?"u"+KFS.u:"all",B=SLS("tt_kfb")||{};
 const nb=p>(B[key]||0);if(nb){B[key]=p;SLW("tt_kfb",B)}
 V.innerHTML=`${kfBack()}<div class="stack mt8 kf${KFS.u?" m"+KFS.u:" m3"}"><div class="card kfend"><p class="eyebrow">Key figures${KFS.u?" · "+ULAB(KFS.u-1):""}</p><h2 class="h2">${KFS.right} of ${n} right</h2>
 <p class="muted">${p===100?"Every figure right.":p>=80?"Strong. Go again to make them stick.":"Run it again: figures stick with repeats."} Longest streak: ${KFS.best}.${nb?" New best.":""}</p>
 ${KFS.miss.length?`<h3 class="kfmh">To learn</h3><dl class="kfml">${KFS.miss.map(r=>`<div><dt>${esc(r[1])}</dt><dd>${esc(r[2])}</dd></div>`).join("")}</dl>`:""}
 <div class="kfbtn">${KFS.miss.length?'<button type="button" class="btn" id="kfmiss">Just the ones I missed</button>':""}<button type="button" class="btn${KFS.miss.length?" line":""}" id="kfagain">New round</button></div></div></div>`;
 const miss=KFS.miss.slice();
 V.querySelector("#kfagain").addEventListener("click",()=>kfStart(KFS.u));
 const m=V.querySelector("#kfmiss");if(m)m.addEventListener("click",()=>kfStart(KFS.u,miss));
 scrollTo(0,0);
}

// ===================== Listen =====================
const LS={au:null,u:0,ti:0,si:0,part:"b",playing:false,rate:1,gap:null,cue:null};
const lsTracks=u=>PATH[u-1].k.filter(k=>typeof VID!=="undefined"&&VID[k]&&typeof VAUD!=="undefined"&&VAUD[k]);
const lsSrc=(k,i,f)=>`audio/${k}/${i}${f?"f":""}.mp3`+(typeof VAUDV!=="undefined"&&VAUDV[k]?"?v="+VAUDV[k]:"");
const lsMins=k=>{const t=VAUD[k];let s=0;VID[k].s.forEach((sc,i)=>{const st=t[i]||[0];s+=(st[st.length-1]||0)+4+(sc.f?8:0)});return Math.max(1,Math.round(s/60))};
const lsDone=()=>SLS("tt_ls")||[];
function lsAudio(){
 if(!LS.au){LS.au=document.createElement("audio");LS.au.preload="auto";LS.au.hidden=true;document.body.appendChild(LS.au);
  LS.au.addEventListener("ended",lsEnded);LS.au.addEventListener("timeupdate",lsCue);
  LS.au.addEventListener("play",()=>{LS.playing=true;lsCtl()});LS.au.addEventListener("pause",()=>{if(!LS.au.ended&&!LS.gap){LS.playing=false;lsCtl()}});
  if("mediaSession" in navigator){const ms=navigator.mediaSession;try{ms.setActionHandler("play",()=>lsPlay());ms.setActionHandler("pause",()=>lsPause());ms.setActionHandler("previoustrack",()=>lsJump(-1));ms.setActionHandler("nexttrack",()=>lsJump(1))}catch(e){}}}
 return LS.au;
}
function lsLoad(autoplay){
 const k=lsTracks(LS.u)[LS.ti];if(!k)return;const sc=VID[k].s[LS.si];if(!sc)return;
 const a=lsAudio();clearTimeout(LS.gap);LS.gap=null;a.src=lsSrc(k,LS.si,LS.part==="f");a.defaultPlaybackRate=a.playbackRate=LS.rate/VBASE;LS.cue=-1;
 if("mediaSession" in navigator&&window.MediaMetadata)try{navigator.mediaSession.metadata=new MediaMetadata({title:sc.h||T[k],artist:T[k],album:ULAB(LS.u-1)+": "+PATH[LS.u-1].m})}catch(e){}
 lsPaint();
 if(autoplay){const p=a.play();if(p&&p.catch)p.catch(()=>{LS.playing=false;lsCtl()})}
}
function lsPlay(){const a=lsAudio();if(!a.src)return lsLoad(true);if(LS.gap){clearTimeout(LS.gap);LS.gap=null;return lsNextPart()}const p=a.play();if(p&&p.catch)p.catch(()=>{})}
function lsPause(){clearTimeout(LS.gap);LS.gap=null;if(LS.au)LS.au.pause();LS.playing=false;lsCtl()}
function lsStop(){clearTimeout(LS.gap);LS.gap=null;if(LS.au){LS.au.pause();LS.au.removeAttribute("src");LS.au.load()}LS.playing=false}
function lsJump(d){const T2=lsTracks(LS.u);let k=T2[LS.ti];LS.part="b";LS.si+=d;
 if(LS.si<0){if(LS.ti>0){LS.ti--;k=T2[LS.ti];LS.si=VID[k].s.length-1}else LS.si=0}
 else if(LS.si>=VID[k].s.length){if(LS.ti<T2.length-1){LS.ti++;LS.si=0}else{LS.si=VID[k].s.length-1}}
 lsLoad(LS.playing||true)}
function lsEnded(){
 const k=lsTracks(LS.u)[LS.ti],sc=VID[k].s[LS.si];
 if(LS.part==="b"&&sc.t==="quiz"&&sc.f){LS.gap=setTimeout(()=>{LS.gap=null;LS.part="f";lsLoad(true)},3500);lsPaint(true);return}
 lsNextPart();
}
function lsNextPart(){
 const T2=lsTracks(LS.u),k=T2[LS.ti];LS.part="b";
 if(LS.si<VID[k].s.length-1){LS.si++;return lsLoad(true)}
 const d=lsDone();if(!d.includes(k)){d.push(k);SLW("tt_ls",d)}
 const auto=SLS("tt_lsa")!==false;
 if(auto&&LS.ti<T2.length-1){LS.ti++;LS.si=0;return lsLoad(true)}
 LS.playing=false;LS.si=0;lsPaint();lsList();
}
function lsCue(){if(!LS.au)return;const k=lsTracks(LS.u)[LS.ti];if(!k||LS.part!=="b")return;const t=(VAUD[k][LS.si]||[0]),c=LS.au.currentTime;let n=0;t.forEach((s,j)=>{if(c>=s-.05)n=j});if(n!==LS.cue){LS.cue=n;lsCap()}}
function lsCap(think){
 const el=$("#lscap");if(!el)return;const k=lsTracks(LS.u)[LS.ti],sc=VID[k].s[LS.si];
 if(think){el.innerHTML=`<span class="lsthink">Think about it…</span>${sc.o?`<span class="lsopts">${sc.o.map(o=>`<span>${esc(o[0])}</span>`).join("")}</span>`:""}`;return}
 const B=LS.part==="f"?sc.f:sc.b,i=LS.part==="f"?-1:Math.max(0,LS.cue);
 el.innerHTML=B.map((s,j)=>`<span class="${i===-1||j===i?"on":j<i?"was":""}">${esc(s)} </span>`).join("");
}
function lsCtl(){const b=$("#lspp");if(b){b.innerHTML=ic(LS.playing?"pause":"play");b.setAttribute("aria-label",LS.playing?"Pause":"Play")}}
function lsPaint(think){
 const k=lsTracks(LS.u)[LS.ti];if(!k||!$("#lsnow"))return;const sc=VID[k].s;
 $("#lsnow").innerHTML=`<p class="eyebrow">${esc(T[k])} · scene ${LS.si+1} of ${sc.length}</p><h2 class="lsh">${esc(sc[LS.si].h||T[k])}</h2>
 <div class="lsseg" aria-hidden="true">${sc.map((s,j)=>`<i class="${j<LS.si?"d":j===LS.si?"c":""}${s.t==="quiz"?" q":""}"></i>`).join("")}</div>`;
 lsCap(think);lsCtl();
 document.querySelectorAll("[data-lst]").forEach(b=>b.classList.toggle("cur",+b.dataset.lst===LS.ti));
}
function lsList(){
 const L=$("#lslist");if(!L)return;const d=lsDone();
 L.innerHTML=lsTracks(LS.u).map((k,j)=>`<button type="button" class="lsrow${j===LS.ti?" cur":""}" data-lst="${j}"><span class="lsn">${d.includes(k)?ic("check"):j+1}</span><span class="lst"><b>${esc(T[k])}</b><small>${VID[k].s.length} scenes · about ${lsMins(k)} min</small></span>${ic("play")}</button>`).join("");
 L.querySelectorAll("[data-lst]").forEach(b=>b.addEventListener("click",()=>{LS.ti=+b.dataset.lst;LS.si=0;LS.part="b";lsLoad(true)}));
}
function learnListen(mi){
 const u=mi+1,p=PATH[mi],tr=lsTracks(u);
 if(LS.u!==u){lsStop();Object.assign(LS,{u,ti:0,si:0,part:"b"})}
 const d=lsDone(),mins=tr.reduce((a,k)=>a+lsMins(k),0),auto=SLS("tt_lsa")!==false;
 $("#v-learn").innerHTML=`${BACK("learn/u"+u,ULAB(u-1))}<div class="stack mt8 ls m${u}"><div class="unit m${u}"><div><p class="eyebrow">${ULAB(u-1)} · listen</p><h1 class="h2">${esc(p.m)}</h1></div><span class="prog">${tr.filter(k=>d.includes(k)).length} / ${tr.length}</span></div>
 <p class="muted">The video narration with no pictures, about ${mins} minutes in all. Good for the cab, the gym or a walk. Lock-screen controls work on most phones.</p>
 ${tr.length?`<div class="card lsplayer"><div id="lsnow"></div><p class="lscap" id="lscap" aria-live="polite"></p>
 <div class="lsctl"><button type="button" id="lsprev" aria-label="Previous scene">${ic("prev")}</button><button type="button" class="lspp" id="lspp" aria-label="Play">${ic("play")}</button><button type="button" id="lsnext" aria-label="Next scene">${ic("next")}</button></div>
 <div class="lsopt"><div class="seg sm" role="group" aria-label="Speed">${[0.9,1,1.25,1.5].map(r=>`<button type="button" data-lsr="${r}" aria-pressed="${LS.rate===r}">${r}×</button>`).join("")}</div>
 <label class="small"><input type="checkbox" id="lsauto"${auto?" checked":""}> Play the next topic</label></div></div>
 <div class="lslist" id="lslist"></div>`:`<div class="card"><p class="muted">No narration for this unit yet.</p></div>`}</div>`;
 if(!tr.length)return;
 $("#lspp").addEventListener("click",()=>LS.playing||LS.gap?lsPause():lsPlay());
 $("#lsprev").addEventListener("click",()=>lsJump(-1));$("#lsnext").addEventListener("click",()=>lsJump(1));
 $("#v-learn").querySelectorAll("[data-lsr]").forEach(b=>b.addEventListener("click",()=>{LS.rate=+b.dataset.lsr;if(LS.au)LS.au.defaultPlaybackRate=LS.au.playbackRate=LS.rate/VBASE;$("#v-learn").querySelectorAll("[data-lsr]").forEach(x=>x.setAttribute("aria-pressed",x===b))}));
 $("#lsauto").addEventListener("change",e=>SLW("tt_lsa",e.target.checked));
 lsList();lsPaint();if(LS.au&&LS.au.src)lsCue();
 scrollTo(0,0);
}
addEventListener("hashchange",()=>{if(!/^#learn\/l\d$/.test(location.hash))lsStop();if(KFS.h&&location.hash!==KFS.h)kfGone()});

// ===================== Calculation practice =====================
const cxR=(a,b,s=1)=>a+s*Math.floor(Math.random()*(Math.floor((b-a)/s)+1));
const cxP=a=>a[Math.floor(Math.random()*a.length)];
const cxG=(v,d)=>"£"+Number(v).toLocaleString("en-GB",{minimumFractionDigits:d==null?(Math.round(v)===v?0:2):d,maximumFractionDigits:d==null?2:d});
const cxN=v=>Number(v).toLocaleString("en-GB",{maximumFractionDigits:2});
const cxT=h=>{const m=Math.round(((h%24)+24)%24*60);return String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0")};
// Each generator returns {h: title, s: scenario, steps:[{l, a (number), u: unit "£"|"p"|"h"|"kg"|"%"|"time"|"", w: working}], f: formula hint}
const CX={
 day:()=>{const ins=cxR(3,7)*750,ved=cxP([1250,1450,1650]),wage=cxR(64,80)*500,dep=cxR(10,18)*1000,days=cxP([220,230,240,250]);const tot=ins+ved+wage+dep;
  return {c:"cost",h:"Standing cost per day",s:`A lorry's standing costs for a year: insurance ${cxG(ins)}, vehicle tax and levy ${cxG(ved)}, driver's basic wage ${cxG(wage)}, depreciation ${cxG(dep)}. It works ${days} days a year.`,
  f:"Standing cost per day = total standing costs ÷ working days",
  steps:[{l:"Total standing costs for the year",a:tot,u:"£",w:`${cxG(ins)} + ${cxG(ved)} + ${cxG(wage)} + ${cxG(dep)} = ${cxG(tot)}`},
   {l:"Standing cost per working day",a:+(tot/days).toFixed(2),u:"£",w:`${cxG(tot)} ÷ ${days} = ${cxG(tot/days,2)}`}]}},
 mile:()=>{const ppg=cxP([6.30,6.50,6.75,6.80,7.20]),mpg=cxP([8,8.5,9,9.5,10]),ty=cxR(3,6),mt=cxR(6,12);const fuel=+(ppg/mpg*100).toFixed(1),tot=+(fuel+ty+mt).toFixed(1);
  return {c:"cost",h:"Running cost per mile",s:`Diesel costs ${cxG(ppg,2)} a gallon (before VAT) and the lorry averages ${mpg} miles per gallon. Tyres cost ${ty}p a mile and maintenance ${mt}p a mile.`,
  f:"Fuel per mile = price per gallon ÷ miles per gallon",
  steps:[{l:"Fuel cost per mile, in pence",a:fuel,u:"p",w:`${cxG(ppg,2)} ÷ ${mpg} = ${cxN(fuel)}p`},
   {l:"Total running cost per mile, in pence",a:tot,u:"p",w:`${cxN(fuel)}p + ${ty}p + ${mt}p = ${cxN(tot)}p`}]}},
 job:()=>{const sd=cxR(18,30)*10,rm=cxR(45,80),days=cxP([0.5,1,1,1.5,2]),miles=cxR(12,48)*10,mk=cxP([10,12,15,20,25]);
  const a=sd*days,b=+(miles*rm/100).toFixed(2),c=+(a+b).toFixed(2),p=+(c*(1+mk/100)).toFixed(2);
  return {c:"cost",h:"Cost and price a job",s:`Standing cost is ${cxG(sd)} a day and running cost ${rm}p a mile. A job takes ${days===0.5?"half a day":days===1?"1 day":days+" days"} and ${miles} miles. The firm adds a ${mk}% markup.`,
  f:"Job cost = standing cost for the time + running cost for the miles. Price = cost × (1 + markup)",
  steps:[{l:"Standing cost for the job",a:a,u:"£",w:`${cxG(sd)} × ${days} = ${cxG(a)}`},
   {l:"Running cost for the job",a:b,u:"£",w:`${miles} × ${rm}p = ${cxG(b)}`},
   {l:"Total cost",a:c,u:"£",w:`${cxG(a)} + ${cxG(b)} = ${cxG(c)}`},
   {l:`Price with a ${mk}% markup`,a:p,u:"£",w:`${cxG(c)} × ${1+mk/100} = ${cxG(p,2)}`}]}},
 margin:()=>{const c=cxR(12,60)*25,m=cxP([10,20,25,30]);const p=+(c/(1-m/100)).toFixed(2),pr=+(p-c).toFixed(2);
  return {c:"cost",h:"Price for a target margin",s:`A job costs ${cxG(c)}. The firm wants a ${m}% profit margin on the selling price (not a markup on cost).`,
  f:"Price = cost ÷ (1 − margin). Check: profit ÷ price = margin",
  steps:[{l:"Selling price",a:p,u:"£",w:`${cxG(c)} ÷ ${(1-m/100).toFixed(2)} = ${cxG(p,2)}`},
   {l:"Profit on the job",a:pr,u:"£",w:`${cxG(p,2)} − ${cxG(c)} = ${cxG(pr,2)}`}]}},
 dep:()=>{const cost=cxR(16,30)*5000,res=cxR(2,8)*5000,yrs=cxP([4,5,6]),days=cxP([230,240,250]);const y=(cost-res)/yrs,d=+(y/days).toFixed(2);
  return {c:"cost",h:"Depreciation",s:`A tractor unit costs ${cxG(cost)}. It will be sold for ${cxG(res)} after ${yrs} years and works ${days} days a year. Use straight-line depreciation.`,
  f:"Depreciation per year = (cost − resale value) ÷ years",
  steps:[{l:"Depreciation per year",a:y,u:"£",w:`(${cxG(cost)} − ${cxG(res)}) ÷ ${yrs} = ${cxG(y)}`},
   {l:"Depreciation per working day",a:d,u:"£",w:`${cxG(y)} ÷ ${days} = ${cxG(d,2)}`}]}},
 be:()=>{const cpj=cxR(6,20)*10,fx=cpj*cxR(30,90)*10,pr=cxR(30,60)*10,vc=pr-cpj;
  return {c:"cost",h:"Break-even",s:`Fixed costs are ${cxG(fx)} a year. Each job earns ${cxG(pr)} and has variable costs of ${cxG(vc)}.`,
  f:"Contribution = price − variable cost. Break-even jobs = fixed costs ÷ contribution",
  steps:[{l:"Contribution per job",a:cpj,u:"£",w:`${cxG(pr)} − ${cxG(vc)} = ${cxG(cpj)}`},
   {l:"Jobs needed to break even",a:fx/cpj,u:"",w:`${cxG(fx)} ÷ ${cxG(cpj)} = ${cxN(fx/cpj)} jobs`}]}},
 week:()=>{const lw=cxR(36,56),mx=Math.min(56,90-lw);
  return {c:"hours",h:"This week's driving limit",s:`A driver drove ${lw} hours last fixed week.`,
  f:"This week = the lower of 56 h and (90 h − last week)",
  steps:[{l:"90 hours minus last week",a:90-lw,u:"h",w:`90 − ${lw} = ${90-lw} h`},
   {l:"Most driving allowed this week",a:mx,u:"h",w:mx===56?`${90-lw} h is more than 56 h, so the weekly limit of 56 h applies`:`${90-lw} h is less than 56 h, so it's ${mx} h`}]}},
 today:()=>{const ten=cxR(0,2),done=cxP([2,3,4,4.5,5.5,6,7]),lim=ten<2?10:9;const left=lim-done;
  return {c:"hours",h:"Driving left today",s:`A driver has used ${ten===0?"none":ten===1?"one":"both"} of this week's two 10-hour driving days. They've already driven ${cxN(done)} hours today.`,
  f:"Daily limit: 9 h, or 10 h on up to two days a week",
  steps:[{l:"Today's daily driving limit (hours)",a:lim,u:"h",w:ten<2?"A 10-hour day is still available":"Both 10-hour days are used, so 9 h"},
   {l:"Driving left today (hours)",a:left,u:"h",w:`${lim} − ${cxN(done)} = ${cxN(left)} h`}]}},
 rest:()=>{const st=cxP([4,5,5.5,6,6.5,7,8]),r=cxP([11,9]);const lat=st+24-r;
  return {c:"hours",h:"Latest start for daily rest",s:`A driver starts work at ${cxT(st)} after a full rest. Tonight they'll take a ${r===11?"regular 11-hour":"reduced 9-hour"} daily rest.`,
  f:"The rest must be finished within 24 hours of starting work",
  steps:[{l:"Time the rest must end by",a:(st+24)%24,u:"time",w:`${cxT(st)} + 24 h = ${cxT(st)} next day`},
   {l:"Latest time the rest can start",a:lat%24,u:"time",w:`${cxT(st)} next day − ${r} h = ${cxT(lat)}`}]}},
 wtav:()=>{const hrs=cxR(640,800),hol=cxR(3,10);const add=hol*8,av=+((hrs+add)/17).toFixed(1);
  return {c:"hours",h:"Average working week",s:`Over a 17-week reference period a driver worked ${hrs} hours and took ${hol} days of annual leave.`,
  f:"Leave counts as 8 hours a day. Average = (hours + leave hours) ÷ 17",
  steps:[{l:"Hours to add for leave",a:add,u:"h",w:`${hol} × 8 = ${add} h`},
   {l:"Average working week (hours, 1 decimal place)",a:av,u:"h",w:`(${hrs} + ${add}) ÷ 17 = ${cxN(av)} h ${av>48?"(over the 48 h average)":"(within 48 h)"}`}]}},
 fs:()=>{const n=cxR(2,15),std=Math.random()<.7;const f=std?8000:3100,e=std?4500:1700,x=(n-1)*e;
  return {c:"money",h:"Financial standing",s:`An operator applies for a ${std?"standard":"restricted"} licence for ${n} HGVs.`,
  f:std?"Standard: £8,000 for the first HGV + £4,500 for each extra":"Restricted: £3,100 for the first HGV + £1,700 for each extra",
  steps:[{l:"Amount for the extra vehicles",a:x,u:"£",w:`${n-1} × ${cxG(e)} = ${cxG(x)}`},
   {l:"Total financial standing needed",a:f+x,u:"£",w:`${cxG(f)} + ${cxG(x)} = ${cxG(f+x)}`}]}},
 pay:()=>{const V=cxP([[44000,"6-axle artic",[140,160],[1200,1250,1300]],[26000,"3-axle rigid",[105,115],[950,1000,1100]],[18000,"2-axle rigid",[75,85],[700,750,800]]]),g=V[0],u=cxR(V[2][0],V[2][1])*100,pal=cxP(V[3]);const pl=g-u,np=Math.floor(pl/pal);
  return {c:"money",h:"Payload",s:`A ${V[1]} is plated at ${cxN(g)} kg gross. Ready to go (with fuel, driver and kit) it weighs ${cxN(u)} kg. The pallets weigh ${cxN(pal)} kg each.`,
  f:"Payload = plated gross weight − weight ready to go",
  steps:[{l:"Payload (kg)",a:pl,u:"kg",w:`${cxN(g)} − ${cxN(u)} = ${cxN(pl)} kg`},
   {l:"Most full pallets it can carry by weight",a:np,u:"",w:`${cxN(pl)} ÷ ${cxN(pal)} = ${cxN(pl/pal)}, so ${np} pallets (always round down). Check the space too: a 13.6 m trailer takes 26 UK pallets on the floor.`}]}},
 vat:()=>{const net=cxR(24,180)*25;const v=+(net*.2).toFixed(2);
  return {c:"money",h:"VAT on an invoice",s:`A UK haulage invoice is ${cxG(net)} before VAT, at the standard rate.`,
  f:"VAT = net × 20%. Gross = net + VAT",
  steps:[{l:"VAT",a:v,u:"£",w:`${cxG(net)} × 20% = ${cxG(v)}`},{l:"Invoice total",a:+(net+v).toFixed(2),u:"£",w:`${cxG(net)} + ${cxG(v)} = ${cxG(net+v,2)}`}]}},
 late:()=>{const d=cxR(8,60)*250,base=cxP([3.5,3.75,4,4.25]),days=cxP([30,45,60,73]);const r=8+base,daily=+(d*r/100/365).toFixed(2),tot=+(daily*days).toFixed(2);
  return {c:"money",h:"Late payment interest",s:`A business customer pays a ${cxG(d)} invoice ${days} days late. No interest rate was agreed. Take the Bank of England base rate as ${base}%.`,
  f:"Statutory rate = 8% + base rate. Daily interest = debt × rate ÷ 365",
  steps:[{l:"Statutory interest rate (%)",a:r,u:"%",w:`8% + ${base}% = ${r}%`},
   {l:"Interest per day",a:daily,u:"£",w:`${cxG(d)} × ${r}% ÷ 365 = ${cxG(daily,2)}`},
   {l:`Interest for ${days} days`,a:tot,u:"£",w:`${cxG(daily,2)} × ${days} = ${cxG(tot,2)}`}]}},
 ratio:()=>{const cl=cxR(20,80)*1000,st=cxR(2,10)*1000,ca=cl+cxR(-10,40)*1000;const cr=+(ca/cl).toFixed(2),at=+((ca-st)/cl).toFixed(2);
  return {c:"money",h:"Liquidity ratios",s:`Current assets are ${cxG(ca)}, including ${cxG(st)} of stock. Current liabilities are ${cxG(cl)}.`,
  f:"Current ratio = current assets ÷ current liabilities. Acid test = (current assets − stock) ÷ current liabilities",
  steps:[{l:"Current ratio (2 decimal places)",a:cr,u:"",w:`${cxG(ca)} ÷ ${cxG(cl)} = ${cr}`},
   {l:"Acid test ratio (2 decimal places)",a:at,u:"",w:`(${cxG(ca)} − ${cxG(st)}) ÷ ${cxG(cl)} = ${at}`}]}}
};
const CXC=[["all","Mixed"],["cost","Costing"],["hours","Drivers' hours"],["money","Licence and money"]];
const CXS={c:"all",p:null,i:0,right:0,steps:0,n:0};
function cxNew(){const ks=Object.keys(CX).filter(k=>CXS.c==="all"||CX[k]().c===CXS.c);let k;do{k=cxP(ks)}while(ks.length>1&&k===CXS.last);CXS.last=k;CXS.p=CX[k]();CXS.i=0;CXS.n++;cxDraw()}
function cxParse(v,u){v=String(v).trim().replace(/[£,\s]/g,"").replace(/p$|h$|kg$|%$|hours?$/i,"");
 if(u==="time"){const m=/^(\d{1,2})[:.]?(\d{2})?$/.exec(v);if(!m)return NaN;return (+m[1])+(m[2]?+m[2]/60:0)}return parseFloat(v)}
function cxOk(x,a,u){if(isNaN(x))return false;if(u==="time")return Math.abs(((x-a)%24+24)%24)<0.02||Math.abs(((a-x)%24+24)%24)<0.02;return Math.abs(x-a)<=Math.max(0.011,Math.abs(a)*0.005)}
function cxFmt(a,u){return u==="£"?cxG(a,Math.round(a)===a?0:2):u==="p"?cxN(a)+"p":u==="h"?cxN(a)+" h":u==="kg"?cxN(a)+" kg":u==="%"?cxN(a)+"%":u==="time"?cxT(a):cxN(a)}
function cxDraw(){
 const V=$("#v-practise"),p=CXS.p;
 V.innerHTML=`${BACK("practise","Practise")}<div class="stack mt8 cx m2">${PHEAD("Calculations","Step-by-step sums like the ones in the exams. New numbers every time.")}
 <div class="cxch" role="group" aria-label="Type of sum">${CXC.map(([k,l])=>`<button type="button" class="cxc" data-cxc="${k}" aria-pressed="${CXS.c===k}">${l}</button>`).join("")}</div>
 <div class="card cxq"><div class="cxhd"><span class="tag">${esc(p.h)}</span><span class="small">${CXS.right} of ${CXS.steps} steps right</span></div>
 <p class="cxs">${esc(p.s)}</p><details class="cxf"><summary>Show the formula</summary><p>${esc(p.f)}</p></details>
 <ol class="cxst">${p.steps.map((s,j)=>`<li class="${j<CXS.i?(s.ok?"good":"miss"):j===CXS.i?"now":"later"}"><span class="cxl">${esc(s.l)}</span>${j<CXS.i?`<span class="cxw">${s.ok?ic("check"):ic("x")}${esc(s.w)}</span>`:j===CXS.i?`<form class="cxin" data-cxf>${s.u==="£"?'<span class="cxu">£</span>':""}<input inputmode="${s.u==="time"?"text":"decimal"}" autocomplete="off" aria-label="${esc(s.l)}" placeholder="${s.u==="time"?"hh:mm":"Your answer"}">${s.u&&s.u!=="£"&&s.u!=="time"?`<span class="cxu">${s.u==="h"?"hours":s.u}</span>`:""}<button type="submit" class="btn">Check</button></form>`:""}</li>`).join("")}</ol>
 ${CXS.i>=p.steps.length?`<button type="button" class="btn wide" id="cxnext">Next sum${ic("arrow")}</button>`:""}</div></div>`;
 V.querySelectorAll("[data-cxc]").forEach(b=>b.addEventListener("click",()=>{CXS.c=b.dataset.cxc;cxNew()}));
 const f=V.querySelector("[data-cxf]");if(f){const inp=f.querySelector("input");f.addEventListener("submit",e=>{e.preventDefault();const s=p.steps[CXS.i],x=cxParse(inp.value,s.u);if(inp.value.trim()===""){inp.focus();return}
  s.ok=cxOk(x,s.a,s.u);CXS.steps++;if(s.ok)CXS.right++;else s.w=`Answer: ${cxFmt(s.a,s.u)}. ${s.w}`;CXS.i++;cxDraw();const n=$("#v-practise input");if(n)n.focus({preventScroll:true})});}
 const nx=V.querySelector("#cxnext");if(nx)nx.addEventListener("click",()=>{cxNew();scrollTo(0,0)});
}
function cxHome(){if(!CXS.p)return cxNew();cxDraw()}

// ===================== Routing =====================
{const _rL=renderLearn;renderLearn=function(k){
 const lm=/^l(\d+)$/.exec(k||"");if(lm&&PATH[lm[1]-1])return learnListen(+lm[1]-1);
 const fm=/^f(\d+)$/.exec(k||"");if(fm&&PATH[fm[1]-1])return kfStart(+fm[1]);
 return _rL(k)}}
{const _rP=renderPractise;renderPractise=function(sub){
 if(sub==="figures")return kfStart(0);
 if(sub==="calc")return cxHome();
 _rP(sub);
 const hm2=$("#v-practise .hubmodes");if(hm2&&!hm2.querySelector("[data-x2]"))hm2.insertAdjacentHTML("beforeend",
 `<a class="mode m3" data-x2 href="#practise/figures" style="text-decoration:none;color:inherit"><span class="mi">${ic("hash")}</span><span><b>Key figures</b><span class="small">Fast-fire drill on the numbers: limits, fees, weights and deadlines.</span><span class="meta" style="display:block">15 a round · ${KF.filter(r=>!NEB.has(r[0])).length} figures</span></span></a>
 <a class="mode m2" data-x2 href="#practise/calc" style="text-decoration:none;color:inherit"><span class="mi">${ic("calc")}</span><span><b>Calculations</b><span class="small">Step-by-step costing, hours and money sums with new numbers each time.</span><span class="meta" style="display:block">${Object.keys(CX).length} kinds of sum</span></span></a>`)}}
