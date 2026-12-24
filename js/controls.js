/* Dino Brawl - Default key bindings (+ saved custom bindings) and gamepad polling.
   Part of a set of classic scripts that share one global scope: keep the load order of index.html. */
const CT=[{l:"KeyA",r:"KeyD",j:["KeyW","Space"],d:"KeyS",a:"KeyJ",h:"KeyK",s:"KeyL",x:"ShiftLeft",e:"KeyE"},
 {l:"ArrowLeft",r:"ArrowRight",j:["ArrowUp","Numpad0"],d:"ArrowDown",a:"Comma",h:"Period",s:"Slash",x:"ShiftRight",e:"Quote"}];
const DEFC=JSON.parse(JSON.stringify(CT));try{const s=JSON.parse(localStorage.getItem("dino-controls"));if(Array.isArray(s)&&s.length===2)s.forEach((t,i)=>{if(t&&Array.isArray(t.j))Object.assign(CT[i],t)})}catch(e){}
function polls(){const gp=navigator.getGamepads?[...navigator.getGamepads()].filter(Boolean):[];
 gp.slice(0,2).forEach((p,i)=>{const c=CT[i],b=n=>p.buttons[n]&&p.buttons[n].pressed,ax=p.axes[0]||0,
  m={[c.l]:ax<-.4||b(14),[c.r]:ax>.4||b(15),[c.d]:(p.axes[1]||0)>.6||b(13),[c.a]:b(2),[c.h]:b(3),[c.s]:b(1),[c.x]:b(5)||b(7),[c.e]:b(4)||b(6),[c.j[0]]:b(12)||(p.axes[1]||0)<-.6,[c.j[1]]:b(0)};
  for(const k in m){const was=pad[i][k];pad[i][k]=m[k];if(m[k]&&!was)pressed[k]=true;if(m[k])keys[k]=true;else if(was)keys[k]=false}})}
