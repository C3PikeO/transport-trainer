// ---------- v32: money guard rails (full check, Dec 2026) ----------
// Going bust used to come without warning, and a used lorry could be bought down to the last pound of the overdraft.
// bBurn(): average daily outgoings over the last 14 game days (ledger, excluding transfers and VAT returns).
// The bank rings when headroom falls under about a week of costs; the purchase confirm says what headroom is left.
function bBurn(){const L=(G.led||[]).filter(x=>x.d>G.day-14&&x.d<=G.day&&x.a<0&&!/^(bank|vat)$/.test(x.c||""));const s=-L.reduce((a,x)=>a+x.a,0);let wk=0;try{wk=(G.drv||[]).filter(d=>!d.agency).reduce((a,d)=>a+(d.guar||45)*(d.rate||16),0)+(G.veh||[]).reduce((a,v)=>a+(v.how==="lease"?BV[v.t].lease[0]*1.2:0)+(G.ins&&G.ins.motor?BV[v.t].ins:0)+5*140,0)+(G.oc?G.oc.rent:0)}catch(e){}
 return Math.max(150,s/14,wk/7)}
const bDaysTx=n=>{n=Math.max(0,Math.floor(n));return n===1?"1 day":n+" days"};
function bRoomTxt(price){const after=G.cash-price+(G.od||0),days=after/bBurn();
 return after<0?"You can't: it would take you past your overdraft limit.":`After this you'd have ${gmoney(after)} left before your overdraft limit, about ${bDaysTx(days)} of normal running costs.${days<10?"\n\nCareful: one slow-paying customer and the bank stops your payments. That ends the game.":""}`}
const _bEndGuard=bEndDay;bEndDay=function(){const r=_bEndGuard.apply(this,arguments);try{if(!G.over&&G.od!=null){const room=G.cash+G.od,burn=bBurn(),days=room/burn;
  if(days<6&&!(G.lowCashD>G.day-5)){G.lowCashD=G.day;const due=(G.rec||[]).filter(x=>!x.done&&x.due<=G.day+7).reduce((a,x)=>a+x.amt+(x.vat||0),0);
   bMsg("Your bank",`You're ${gmoney(Math.max(0,room))} from your ${gmoney(G.od)} overdraft limit: about ${bDaysTx(days)} at your current spending. Customers owe you ${gmoney(due)} due this week. If you go past the limit we'll stop your payments. Chase late payers, hold off big spending, and check your cash-flow forecast.`,{why:["fin"]},"info");
   if(typeof bSfx==="function")bSfx("alert")}}}catch(e){console.error(e)}return r};
try{Object.assign(window.__boss,{bBurn,bRoomTxt})}catch(e){}
