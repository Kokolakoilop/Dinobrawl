/* Dino Brawl - Mobile touch controls, HTML overlay buttons, screen fades.
   Part of a set of classic scripts that share one global scope: keep the load order of index.html. */
let lastSt="menu",fade=1;
const TOUCH=matchMedia("(pointer:coarse)").matches||"ontouchstart" in window;if(TOUCH)document.body.classList.add("touch");
function tk(c){pressed[c]=true}
function tset(code,v){if(v&&!keys[code])pressed[code]=true;keys[code]=v}
let _sig="";
function uiSync(){const q=id=>document.getElementById(id);q("tc").hidden=!(TOUCH&&state==="play");q("tq").hidden=!paused;q("tp").hidden=!!NET.on;
 q("mm").hidden=state!=="menu";q("ts").hidden=state!=="select";q("bk").hidden=!(state==="select"||state==="controls");q("ov").hidden=state!=="over";
 q("mp").hidden=state!=="maps";const sig=PR.av+"|"+PR.name+"|"+PR.coins+"|"+DF+"|"+MUTE.m+"|"+HZ;if(sig!==_sig){_sig=sig;q("chav").textContent=PR.av;q("chname").textContent=PR.name;q("chcoins").textContent="🪙 "+PR.coins;q("diffbtn").textContent="🤖 Bots: "+DIFF[DF].n;q("mus").textContent=MUTE.m?"🔇":"🔊";const hl="☠ Hazards: "+(HZ?"ON":"OFF");q("hzb1").textContent=hl;q("hzb2").textContent=hl}}
(function(){const jp=document.getElementById("jp"),jk=document.getElementById("jk");let jid=null;
 function mv(e){const r=jp.getBoundingClientRect(),R=r.width/2,dx=(e.clientX-r.left-R)/R,dy=(e.clientY-r.top-R)/R,c=CT[0];tset(c.l,dx<-.3);tset(c.r,dx>.3);tset(c.j[0],dy<-.5);tset(c.d,dy>.5);
  jk.style.transform="translate("+Math.max(-1,Math.min(1,dx))*45+"px,"+Math.max(-1,Math.min(1,dy))*45+"px)"}
 jp.addEventListener("pointerdown",e=>{jid=e.pointerId;try{jp.setPointerCapture(jid)}catch(x){}mv(e);e.preventDefault()});
 jp.addEventListener("pointermove",e=>{if(e.pointerId===jid)mv(e)});
 const end=e=>{if(e.pointerId!==jid)return;jid=null;const c=CT[0];[c.l,c.r,c.j[0],c.d].forEach(k=>{keys[k]=false});jk.style.transform=""};
 jp.addEventListener("pointerup",end);jp.addEventListener("pointercancel",end);
 document.querySelectorAll("#ab b").forEach(b=>{let id=null;const code=()=>gk(0,b.dataset.a);
  b.addEventListener("pointerdown",e=>{id=e.pointerId;try{b.setPointerCapture(id)}catch(x){}tset(code(),true);b.classList.add("on");if(navigator.vibrate)navigator.vibrate(8);e.preventDefault()});
  const up=e=>{if(e.pointerId!==id)return;id=null;keys[code()]=false;b.classList.remove("on")};b.addEventListener("pointerup",up);b.addEventListener("pointercancel",up)});
 addEventListener("contextmenu",e=>e.preventDefault())})();

function goBack(){if(!NET.on)state="menu"}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("button");if(b&&b.blur)b.blur()});
