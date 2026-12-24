/* Dino Brawl - Arena engine: parallax layers, platforms, moving/crumbling platforms, walls, spawns, hazards, map-select screen.
   Part of a set of classic scripts that share one global scope: keep the load order of index.html. */
/* ===== arena system ===== */
let HZ=true,MAPSEL=0;try{HZ=localStorage.getItem("dino-hz")!=="0"}catch(e){}
function toggleHZ(){HZ=!HZ;try{localStorage.setItem("dino-hz",HZ?"1":"0")}catch(e){}}
function skyFill(c,A,y0,y1){const q=c.createLinearGradient(0,y0,0,y1);q.addColorStop(0,A.sky[0]);q.addColorStop(.55,A.sky[1]);q.addColorStop(1,A.sky[2]);c.fillStyle=q;c.fillRect(-400,y0,2400,y1-y0)}
const BG=document.createElement("canvas");BG.width=WW;BG.height=WH;
function prepP(p){if(p.w===undefined){p.w=p.x2-p.x1;p.bx1=p.x1;p.by=p.y}}
function buildBG(A){A.p.forEach(p=>{prepP(p);p.x1=p.bx1;p.x2=p.bx1+p.w;p.y=p.by;p.dx=0;p.dy=0;p.off=false;p.cs=0;p.ca=0;p.ct=0});PLATS=A.p;
 ARENAS.forEach(o=>{if(o!==A)o.lay=null});
 if(!A.lay)A.lay=[0,1,2].map(k=>{const cv=document.createElement("canvas");cv.width=(WW+560)/2;cv.height=(WH+360)/2;const c=cv.getContext("2d");c.scale(.5,.5);c.translate(280,180);A.L[k](c);return cv});
 A.st=null;if(A.hz)A.hz.init(A);
 const b=BG.getContext("2d");b.save();skyFill(b,A,0,WH);A.lay.forEach(L=>b.drawImage(L,-280,-180,L.width*2,L.height*2));b.restore()}
function drawPlats(c,list,t){list=list||PLATS;t=t===undefined?frame:t;list.forEach(p=>{const w=p.x2-p.x1,h=p.th||24;if(p.off){c.strokeStyle="rgba(255,255,255,.28)";c.lineWidth=2;c.strokeRect(p.x1,p.y,w,h);return}c.save();if(p.cs===1)c.translate((Math.random()-.5)*4,(Math.random()-.5)*2.5);PT[p.t](c,p,w,h,t);if(p.cr&&p.ca>0){c.strokeStyle="rgba(20,10,30,"+Math.min(.85,p.ca/p.cr.limit)+")";c.lineWidth=2;const r=RN(p.bx1|0);for(let k=0;k<Math.ceil(p.ca/p.cr.limit*8);k++){c.beginPath();let x=p.x1+r()*w,y=p.y;c.moveTo(x,y);for(let j=0;j<3;j++){x+=r()*16-8;y+=h/3;c.lineTo(x,y)}c.stroke()}}c.restore()})}
function movePl(p){let dx=0,dy=0;if(p.mv){const n=p.bx1+Math.sin(frame*p.mv[1]+p.mv[2])*p.mv[0];dx=n-p.x1;p.x1=n;p.x2=n+p.w}if(p.mvy){const n=p.by+Math.sin(frame*p.mvy[1]+p.mvy[2])*p.mvy[0];dy=n-p.y;p.y=n}p.dx=dx;p.dy=dy;
 if(p.cr){if(!hzOn()){p.cs=0;p.ca=0;p.off=false;return}if(p.cs===2){if(++p.ct>=p.cr.regen){p.cs=0;p.ca=0;p.off=false;p.ct=0}return}const on=fs.some(f=>f.on===p&&!f.air&&f.dead===0);p.ca=on?p.ca+1:Math.max(0,p.ca-2);p.cs=p.ca>p.cr.limit*.45?1:0;if(p.ca>=p.cr.limit){p.cs=2;p.ct=0;p.off=true;for(let k=0;k<14;k++)parts.push({x:p.x1+Math.random()*p.w,y:p.y+8,vx:(Math.random()-.5)*3,vy:Math.random()*2,life:34,c:"#cfc3b0"})}}}
function wallCol(f){f.wall=0;f.wallP=null;for(const p of PLATS){if(!p.wall||p.off)continue;const bot=p.y+(p.th||160),hw=f.d.w/2;if(f.y<=p.y+6||f.y-f.d.h>=bot||f.x<=p.x1-hw||f.x>=p.x2+hw||(f.x>p.x1+6&&f.x<p.x2-6))continue;if(f.x<(p.x1+p.x2)/2){f.x=p.x1-hw;f.wall=1;if(f.vx>0)f.vx=0}else{f.x=p.x2+hw;f.wall=-1;if(f.vx<0)f.vx=0}f.wallP=p;break}}
function drawArena(cx,cy){const A=ARENAS[AR];const q=g.createLinearGradient(0,-300,0,1200);q.addColorStop(0,A.sky[0]);q.addColorStop(.55,A.sky[1]);q.addColorStop(1,A.sky[2]);g.fillStyle=q;g.fillRect(-400,-300,2400,1500);
 g.save();g.imageSmoothingEnabled=false;[.22,.5,.8].forEach((f,k)=>{const L=A.lay&&A.lay[k];if(L)g.drawImage(L,-280+(cx-WW/2)*(1-f),-180+(cy-WH/2)*(1-f),L.width*2,L.height*2)});g.restore();
 if(A.tilt){g.save();g.translate(800,720);g.rotate(Math.sin(frame*.03)*.0105);g.translate(-800,-720)}
 if(A.fx)A.fx(g,frame,A);if(A.hz)A.hz.draw(g,A,false);drawPlats(g);if(A.tilt)g.restore()}
function arenaFront(){const A=ARENAS[AR];if(A.hz)A.hz.draw(g,A,true);if(A.fxf)A.fxf(g,frame,A)}
function getPrev(i){const A=ARENAS[i];if(A.pv)return A.pv;const cv=document.createElement("canvas");cv.width=256;cv.height=144;const c=cv.getContext("2d");c.save();c.scale(256/1600,144/900);skyFill(c,A,0,900);A.L.forEach(f=>f(c));if(A.fx)A.fx(c,50,A);if(A.pvx)A.pvx(c,A);A.p.forEach(prepP);drawPlats(c,A.p.map(p=>Object.assign({},p,{x1:p.bx1,x2:p.bx1+p.w,y:p.by,off:false,cs:0,ca:0})),50);c.restore();A.pv=cv;return cv}
function placeSpawns(){const p=PLATS[0],cx=(p.x1+p.x2)/2,n=fs.length,off=n<3?[-130,130]:[-270,-90,90,270];fs.forEach((f,i)=>{f.x=cx+(off[i]||0);f.y=p.y-2;f.vx=0;f.vy=0;f.air=true;f.face=i%2?-1:1;f.px=f.x;f.py=f.y;f.on=null})}
const RSP=f=>{const p=PLATS[0];return{x:(p.x1+p.x2)/2+(f.id-1.5)*70,y:p.y-250}};
function hzStep(){const A=ARENAS[AR];if(!hzOn()||!A.hz)return;A.hz.step(A)}
const cardXY=i=>[28+(i%4)*232,84+(i>>2)*186];
function mapsDraw(){overlay();overlay();txt("SELECT ARENA",W/2,50,40,"#ffca28");
 ARENAS.forEach((A,i)=>{const[x,y]=cardXY(i),sel=i===MAPSEL;g.save();if(sel){g.shadowColor="#ffca28";g.shadowBlur=18}rr(x-4,y-4,222,176,12,sel?"#ffca28":"rgba(255,255,255,.2)");g.restore();g.drawImage(getPrev(i),x,y,214,120);rr(x,y+120,214,46,0,"rgba(0,0,0,.7)");txt(A.n,x+8,y+140,15,"#fff","left");txt(A.tag,x+8,y+158,12,A.tag==="No hazards"?"#a5d6a7":"#ffab91","left")});
 txt(ARENAS[MAPSEL].desc,W/2,458,15,"#e0e0e0")}
function mapKeys(){const m=MAPSEL;if(pressed.KeyA||pressed.ArrowLeft)MAPSEL=(m+7)%8;if(pressed.KeyD||pressed.ArrowRight)MAPSEL=(m+1)%8;if(pressed.KeyW||pressed.ArrowUp||pressed.KeyS||pressed.ArrowDown)MAPSEL=(m+4)%8;if(pressed.Enter||pressed.Space)mapOK()}
function mapOK(){AR=MAPSEL;buildBG(ARENAS[AR]);state="select"}
cv.addEventListener("pointerdown",e=>{if(state!=="maps")return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;for(let i=0;i<8;i++){const[cx,cy]=cardXY(i);if(x>=cx&&x<=cx+214&&y>=cy&&y<=cy+166){if(MAPSEL===i)mapOK();else MAPSEL=i}}});
buildBG(ARENAS[0]);

function cam(){const L=fs.filter(f=>f.dead===0);if(!L.length)return;let a=1e9,b=-1e9,c=1e9,d=-1e9;L.forEach(f=>{a=Math.min(a,f.x);b=Math.max(b,f.x);c=Math.min(c,f.y-70);d=Math.max(d,f.y)});
 const ts=Math.max(TOUCH?.68:.6,Math.min(1,W/(b-a+460),H/(d-c+300)));CAM.x+=((a+b)/2-CAM.x)*.08;CAM.y+=((c+d)/2-CAM.y)*.08;CAM.s+=(ts-CAM.s)*.05}
