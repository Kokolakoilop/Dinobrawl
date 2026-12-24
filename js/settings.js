/* Dino Brawl - Settings screen: key rebinding, music/sound switches, shared UI helpers and modal windows.
   Part of a set of classic scripts that share one global scope: keep the load order of index.html. */
addEventListener("keydown",e=>{if(!LS)return;e.preventDefault();e.stopImmediatePropagation();if(e.code==="Escape"){LS=null;setUI();return}const[p,k]=LS,old=gk(p,k);[0,1].forEach(q=>ACT.forEach(([k2])=>{if((q!==p||k2!==k)&&gk(q,k2)===e.code)sk(q,k2,old)}));sk(p,k,e.code);LS=null;saveC();setUI()},true);
const ACT=[["l","Move left"],["r","Move right"],["j0","Jump / aim up"],["j1","Jump (only)"],["d","Down / drop through"],["a","Light attack"],["h","Heavy attack"],["s","Special"],["x","Dodge"],["e","Grab / throw"]],
KN={ArrowLeft:"←",ArrowRight:"→",ArrowUp:"↑",ArrowDown:"↓",ShiftLeft:"Left Shift",ShiftRight:"Right Shift",Comma:",",Period:".",Slash:"/",Quote:"'",Semicolon:";",Numpad0:"Num 0",ControlLeft:"Left Ctrl",ControlRight:"Right Ctrl"},
AVS=["🦖","🦕","🦎","🐊","🐢","🦅"],SUPA=(window.GAME_CONFIG&&window.GAME_CONFIG.supabase)||{url:"",key:""};
const kn=c=>KN[c]||c.replace(/^(Key|Digit)/,""),gk=(p,k)=>k[0]==="j"?CT[p].j[+k[1]]:CT[p][k],sk=(p,k,v)=>{if(k[0]==="j")CT[p].j[+k[1]]=v;else CT[p][k]=v},
esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";"),clean=s=>String(s).replace(/[^\p{L}\p{N} _\-]/gu,"").trim().slice(0,14)||"Player",
bound=c=>["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(c)||CT.some(t=>Object.values(t).flat().includes(c));
function openM(h){const m=document.getElementById("md");m.innerHTML='<div class="pn">'+h+'<p><button onclick="closeM()">Close</button></p></div>';m.hidden=false}
function closeM(){LS=null;netOpen=false;document.getElementById("md").hidden=true}
function saveC(){try{localStorage.setItem("dino-controls",JSON.stringify(CT))}catch(e){}}
function resetC(){DEFC.forEach((t,i)=>{Object.keys(t).forEach(k=>{CT[i][k]=k==="j"?[...t.j]:t[k]})});LS=null;saveC();setUI()}
function listen(p,i){LS=[p,ACT[i][0]];setUI()}
function setUI(){let h='<h2>Control settings</h2><p class="info">Click a key box, then press the new key (Esc cancels). If a key is already used, the two actions swap. Saved on this device. Menu keys on the character screen stay fixed.</p><div class="cols">';
 [0,1].forEach(p=>{h+='<div><h3>Player '+(p+1)+'</h3>';ACT.forEach(([k,n],i)=>{const on=LS&&LS[0]===p&&LS[1]===k;h+='<div class="row"><span>'+n+'</span><button class="kb" onclick="listen('+p+','+i+')">'+(on?"Press a key…":esc(kn(gk(p,k))))+'</button></div>'});h+='</div>'});
 h+='</div><p><button onclick="MUTE.m=!MUTE.m;MUTE.m?stopMus():music();setUI()">Music: '+(MUTE.m?'Off':'On')+'</button> <button onclick="MUTE.s=!MUTE.s;setUI()">Sound effects: '+(MUTE.s?'Off':'On')+'</button></p><p><button onclick="resetC()">Reset to defaults</button></p><p class="info">Controller: stick/D-pad move · A jump · X light · Y heavy · B special · RB/RT dodge · LB/LT grab (fixed).</p>';openM(h)}
