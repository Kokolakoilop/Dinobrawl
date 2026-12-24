/* Dino Brawl - Canvas, keyboard state and the two global key listeners.
   Part of a set of classic scripts that share one global scope: keep the load order of index.html. */
const W=960,H=540,cv=document.getElementById("c"),g=cv.getContext("2d");cv.width=W;cv.height=H;
const keys={};let pressed={};
addEventListener("keydown",e=>{if(!document.getElementById("md").hidden)return;if(bound(e.code))e.preventDefault();
 if(!e.repeat){pressed[e.code]=true;if(e.code==="Enter"){if(state==="menu")start(1);else if(state==="select"||state==="over")reMatch()}if(e.code==="KeyP"&&state==="play"&&!NET.on)paused=!paused;if(e.code==="Escape"&&!NET.on){if(state==="play"&&!paused)paused=true;else{paused=false;state=state==="maps"?"select":"menu"}}}keys[e.code]=true});
addEventListener("keyup",e=>keys[e.code]=false);
