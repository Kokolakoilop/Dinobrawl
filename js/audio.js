/* Dino Brawl - Sound effects (WebAudio synth), background music, victory jingle, mute switches.
   Part of a set of classic scripts that share one global scope: keep the load order of index.html. */
let ac;function snd(f,d=.1,t="square",v=.07){if(MUTE.s)return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),a=ac.createGain(),n=ac.currentTime;o.type=t;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(Math.max(30,f/3),n+d);a.gain.setValueAtTime(v,n);a.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(a);a.connect(ac.destination);o.start();o.stop(n+d)}catch(e){}}
let MUTE={s:false,m:false},mus=null,mi=0;const ROAR={rex:80,raptor:420,tri:130,steg:110,ptero:650,anky:95};
function tn(f,d,t,v){try{if(!ac)return;const o=ac.createOscillator(),a=ac.createGain(),n=ac.currentTime;o.type=t;o.frequency.value=f;a.gain.setValueAtTime(v,n);a.gain.exponentialRampToValueAtTime(.0005,n+d);o.connect(a);a.connect(ac.destination);o.start(n);o.stop(n+d)}catch(e){}}
function music(){if(mus||MUTE.m)return;try{ac=ac||new AudioContext();if(ac.resume)ac.resume()}catch(e){return}
 const bass=[110,110,98,123.5],lead=[0,440,0,523,587,0,523,440,0,392,440,0,523,0,587,659];
 mus=setInterval(()=>{if(MUTE.m)return;const k=mi++%16;if(k%4===0)tn(bass[(mi>>2)%4],.35,"triangle",.05);if(lead[k])tn(lead[k],.18,"square",.022);if(k%2===0)tn(60,.08,"sine",.06)},200)}
function stopMus(){clearInterval(mus);mus=null}
function jingle(){[523,659,784,1047].forEach((q,i)=>setTimeout(()=>snd(q,.3,"triangle",.1),i*130))}
