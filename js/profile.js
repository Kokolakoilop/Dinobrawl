/* Dino Brawl - Player profile: username, avatar, statistics, match history, saving.
   Part of a set of classic scripts that share one global scope: keep the load order of index.html. */
let LS=null,PR={name:"Player",av:"🦖",w:0,l:0,plays:{},hist:[]},user=null,sb=null,cmsg="";
try{const s=JSON.parse(localStorage.getItem("dino-profile"));if(s&&typeof s==="object")Object.assign(PR,s)}catch(e){}PR.name=clean(PR.name);if(!PR.av)PR.av=AVS[0];
const savePR=()=>{try{localStorage.setItem("dino-profile",JSON.stringify(PR))}catch(e){}push()};
function rec(team){const f=fs[NET.on&&NET.role==="guest"?1:0];if(!f)return;const win=f.team===team;win?PR.w++:PR.l++;PR.plays[f.d.id]=(PR.plays[f.d.id]||0)+1;PR.hist.unshift({r:win?"Win":"Loss",d:f.d.name,m:NET.on?"Online":MODES[MODE].n,t:new Date().toLocaleDateString()});PR.hist.length=Math.min(PR.hist.length,10);chk();award(win);savePR()}
function saveName(){PR.name=clean(document.getElementById("un").value);savePR();profUI()}
function setAv(i){PR.av=avs()[i];savePR();profUI()}
function cloudUI(){if(!SUPA.url)return'<p class="info">Google sign-in and cross-device saving switch on once the game is hosted on your own web page and connected to Supabase (setup steps are in the chat). Until then your profile is saved on this device only.</p>';
 return user?'<p>Signed in as <b>'+esc(user.email||"")+'</b></p><button onclick="sb.auth.signOut()">Sign out</button>':'<button onclick="gSign()">Sign in with Google</button>'+(cmsg?'<p class="info">'+esc(cmsg)+'</p>':"")}
function profUI(){const fv=Object.entries(PR.plays).sort((a,b)=>b[1]-a[1])[0];
 let h='<h2>Player profile</h2><p><span style="font-size:42px">'+esc(PR.av)+'</span> <input id="un" maxlength="14" value="'+esc(PR.name)+'" style="font:inherit;padding:6px"> <button onclick="saveName()">Save name</button></p><p>'+avs().map((a,i)=>'<button onclick="setAv('+i+')">'+a+'</button>').join(" ")+'</p>';
 h+='<p>Dinocoins: <b>'+PR.coins+'</b> · Win rate: <b>'+(PR.w+PR.l?Math.round(100*PR.w/(PR.w+PR.l)):0)+'%</b> · Best streak: <b>'+(PR.best||0)+'</b></p><p>Wins: <b>'+PR.w+'</b> · Losses: <b>'+PR.l+'</b> · Favourite dinosaur: <b>'+(fv&&DINOS[fv[0]]?DINOS[fv[0]].name:"–")+'</b></p><h3>Last matches (Player 1)</h3>'+(PR.hist.length?PR.hist.map(x=>'<div class="row"><span>'+esc(x.r)+' · '+esc(x.d)+'</span><span>'+esc(x.m)+' · '+esc(x.t)+'</span></div>').join(""):'<p>No matches yet – go fight!</p>');
 h+='<h3>Cloud save</h3>'+cloudUI();openM(h)}
