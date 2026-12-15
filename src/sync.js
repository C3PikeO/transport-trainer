// ---------- "Your data" card. Inside Claude, progress syncs through the Claude account; elsewhere it stays in this browser. ----------
const inClaude=()=>typeof claude!=="undefined"&&!!claude.use;
function acctHTML(){
 return `<div class="card" id="acct"><h2 class="h2">Your data</h2>${inClaude()?`<p class="small mt8" id="syncmsg">${esc(syncMsg)}</p><p class="small mt8">${synced?"Progress syncs to your Claude account, so phone and computer stay in step.":"Progress is saved in this browser, and syncs to your account when you open the page signed in."}</p>`:`<p class="small mt8">Progress is saved in this browser on this device. After your first visit the trainer also works offline, so you can study with no signal.</p>`}<button class="btn ghost mt" type="button" id="reset">Reset all progress</button></div>`;
}
function acctWire(){}
