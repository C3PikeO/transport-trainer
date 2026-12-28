// ---------- "Your data" card. Inside Claude, progress syncs through the Claude account; elsewhere it stays in this browser. ----------
const inClaude=()=>typeof claude!=="undefined"&&!!claude.use;
function acctHTML(){
 return `<div class="card" id="acct"><h2 class="h2">Your data</h2>${inClaude()?`<p class="small mt8" id="syncmsg">${esc(syncMsg)}</p><p class="small mt8">${synced?"Progress syncs to your Claude account, so phone and computer stay in step.":"Progress is saved in this browser, and syncs to your account when you open the page signed in."}</p>`:`<p class="small mt8">Progress is saved in this browser, on this device only. To carry on somewhere else, take it with you.</p>`}<button class="btn mt" type="button" data-mvopen="1">Move to another device</button><button class="btn ghost mt" type="button" id="reset">Reset all progress</button></div>`;
}
function acctWire(){}
