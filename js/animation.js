/* Dino Brawl - Procedural drawing and animation poses for dinosaurs that have no sprite skin.
   Part of a set of classic scripts that share one global scope: keep the load order of index.html. */
function gen(d,c,b,w,bob,l){const id=d.id;g.fillStyle=c;
 if(id==="ptero"){g.fillRect(-4+w*4,-16,5,16);g.fillRect(4-w*4,-16,5,16);g.beginPath();g.ellipse(0,-28-bob,16,10,-.3,0,7);g.fill();
  g.beginPath();g.moveTo(-4,-32-bob);g.lineTo(-34,-52-Math.sin(frame*(WA?.6:.3))*10*(WA?1.8:1)-bob);g.lineTo(-10,-22-bob);g.fill();
  g.beginPath();g.moveTo(8,-34-bob);g.lineTo(20+l,-44-bob);g.lineTo(54+l,-39-bob);g.lineTo(20+l,-34-bob);g.fill();
  g.beginPath();g.moveTo(14+l,-44-bob);g.lineTo(l,-58-bob);g.lineTo(22+l,-45-bob);g.fill();
  g.fillStyle="#fff";g.beginPath();g.arc(22+l,-42-bob,3,0,7);g.fill();return}
 const lg=id==="anky"?14:22,y=-lg-bob;
 g.fillRect(-20+w*5,-lg,11,lg);g.fillRect(8-w*5,-lg,11,lg);
 g.beginPath();g.moveTo(-24,y-8);g.lineTo(-24-34*Math.cos(TW),y+4-34*Math.sin(TW));g.lineTo(-24,y+6);g.fill();
 g.beginPath();g.ellipse(0,y-14,32,18,0,0,7);g.fill();
 g.fillStyle=b;g.beginPath();g.ellipse(4,y-8,20,9,0,0,7);g.fill();
 if(id==="tri"){g.beginPath();g.arc(22+l,y-20,16,0,7);g.fill()}
 g.fillStyle=c;g.beginPath();g.ellipse(32+l,y-12,13,9,0,0,7);g.fill();
 if(id==="tri"){g.strokeStyle="#fff";g.lineWidth=4;g.beginPath();g.moveTo(38+l,y-18);g.lineTo(50+l,y-32);g.moveTo(42+l,y-12);g.lineTo(58+l,y-12);g.stroke()}
 if(id==="steg"){g.fillStyle="#ffca28";for(let k=0;k<5;k++){g.beginPath();g.moveTo(-20+k*10,y-28);g.lineTo(-14+k*10,y-46);g.lineTo(-8+k*10,y-28);g.fill()}}
 if(id==="anky"){g.fillStyle="#5d4037";for(let k=0;k<5;k++){g.beginPath();g.arc(-18+k*9,y-30,5,0,7);g.fill()}g.fillStyle="#bdbdbd";g.beginPath();g.arc(-24-34*Math.cos(TW),y+4-34*Math.sin(TW),10,0,7);g.fill()}
 g.fillStyle="#fff";g.beginPath();g.arc(36+l,y-14,3,0,7);g.fill()}
function drawWp(w,k){const s=w.s,L=30*w.rm,col=k?(k==="w_rain"?"hsl("+(frame*6%360)+",90%,60%)":WSC[k]):w.c;g.fillStyle=col;if(k){g.shadowColor=col;g.shadowBlur=10}
 if(s==="stick"){g.fillRect(0,-3,L,6);g.beginPath();g.arc(L+4,0,9,0,7);g.fill()}
 else if(s==="blade"){g.beginPath();g.moveTo(0,-4);g.lineTo(L+8,0);g.lineTo(0,4);g.fill();if(w.n.includes("Twin")){g.beginPath();g.moveTo(0,4);g.lineTo(L+6,10);g.lineTo(0,9);g.fill()}}
 else{g.fillRect(0,-2,L-8,4);g.beginPath();g.arc(L,0,13,0,7);g.fill();g.strokeStyle="#0006";g.lineWidth=2;g.stroke()}g.shadowBlur=0}
function shadow(d){g.fillStyle="rgba(0,0,0,.28)";g.beginPath();g.ellipse(0,1,d.w*.55,5,0,0,7);g.fill()}
function detail(d,bob,l,fl){if(fl)return;const[bx,by,rx,ry,ex,ey,pat,pc]=DET[d.id],y=by-bob;g.save();
 g.strokeStyle="rgba(0,0,0,.3)";g.lineWidth=2;g.beginPath();g.ellipse(bx,y,rx,ry,0,0,7);g.stroke();
 g.fillStyle="rgba(255,255,255,.2)";g.beginPath();g.ellipse(bx-4,y-ry*.45,rx*.6,ry*.35,-.1,0,7);g.fill();
 g.strokeStyle=pc;g.fillStyle=pc;g.lineWidth=3;
 if(pat==="stripe")for(let k=0;k<4;k++){g.beginPath();g.moveTo(bx-rx*.5+k*rx*.3,y-ry*.9);g.quadraticCurveTo(bx-rx*.4+k*rx*.3,y,bx-rx*.5+k*rx*.3,y+ry*.4);g.stroke()}
 else for(let k=0;k<7;k++){g.beginPath();g.arc(bx-rx*.6+(k%4)*rx*.4,y-ry*.4+(k>3?ry*.5:0),3+(k%2),0,7);g.fill()}
 g.strokeStyle="rgba(0,0,0,.3)";g.lineWidth=1.5;for(let k=0;k<3;k++){g.beginPath();g.arc(bx+rx*.2+k*6,y+ry*.45,4,0,Math.PI);g.stroke()}
 g.strokeStyle="#1b1b1b";g.lineWidth=3;g.beginPath();g.moveTo(ex-5+l,ey-6-bob);g.lineTo(ex+5+l,ey-2-bob);g.stroke();g.restore()}
const ez=u=>u*u*(3-2*u);
function pose(a){const[h0,h1]=a.def.hit,t=a.t+AF,du=a.def.dur;
 if(t<h0)return{c:ez(Math.min(1,t/h0)),s:0};
 if(t<=h1){const u=ez(Math.min(1,(t-h0)/Math.max(1,h1-h0)));return{c:1-u,s:u}}
 return{c:0,s:1-ez(Math.min(1,(t-h1)/Math.max(1,du-h1)))}}
function climbFx(f,d){g.fillStyle="#fff";const x=d.w*.5+6;for(let k=0;k<3;k++){const y=-14-k*13+Math.sin(frame*.35+k*2)*4;g.beginPath();g.moveTo(x,y);g.lineTo(x+8,y+2);g.lineTo(x,y+5);g.fill()}}
function rex(c,b,w,bob,l){g.fillStyle=c;
 g.beginPath();g.moveTo(-14,-30-bob);g.quadraticCurveTo(-45,-34-TW*14,-62,-14-w*2-TW*26);g.quadraticCurveTo(-40,-14,-14,-14-bob);g.fill();
 g.fillRect(-12+w*6,-22,12,22);g.fillRect(6-w*6,-22,12,22);g.fillRect(-12+w*6,-4,20,4);g.fillRect(6-w*6,-4,20,4);
 g.beginPath();g.ellipse(-2,-36-bob,26,22,-.15,0,7);g.fill();
 g.fillStyle=b;g.beginPath();g.ellipse(4,-30-bob,16,13,0,0,7);g.fill();
 g.fillStyle=c;g.beginPath();g.ellipse(20+l,-54-bob,22,15,.1,0,7);g.fill();
 g.fillStyle="#fff";for(let i=0;i<4;i++){g.beginPath();g.moveTo(26+l+i*5,-44-bob);g.lineTo(28+l+i*5,-38-bob);g.lineTo(30+l+i*5,-44-bob);g.fill()}
 g.beginPath();g.arc(24+l,-60-bob,4,0,7);g.fill();g.fillStyle="#000";g.beginPath();g.arc(25.5+l,-60-bob,2,0,7);g.fill();
 g.strokeStyle=c;g.lineWidth=4;g.beginPath();g.moveTo(14,-36-bob);g.lineTo(22,-30-bob);g.stroke()}
function rap(c,b,w,bob,l){g.fillStyle=c;
 g.beginPath();g.moveTo(-8,-26-bob);g.quadraticCurveTo(-38,-34-TW*12,-58,-10-w*3-TW*26);g.quadraticCurveTo(-34,-18,-8,-16-bob);g.fill();
 g.fillRect(-8+w*6,-18,8,18);g.fillRect(4-w*6,-18,8,18);g.fillRect(-8+w*6,-3,14,3);g.fillRect(4-w*6,-3,14,3);
 g.beginPath();g.ellipse(0,-28-bob,18,13,-.35,0,7);g.fill();
 g.fillStyle=b;g.beginPath();g.ellipse(5,-24-bob,10,7,-.35,0,7);g.fill();
 g.fillStyle=c;g.beginPath();g.moveTo(8,-34-bob);g.lineTo(14+l,-50-bob);g.lineTo(22+l,-46-bob);g.lineTo(40+l,-43-bob);g.lineTo(26+l,-35-bob);g.lineTo(18,-30-bob);g.fill();
 g.fillStyle="#ffd54f";g.beginPath();g.moveTo(10+l,-50-bob);g.lineTo(4+l,-60-bob);g.lineTo(18+l,-52-bob);g.fill();
 g.fillStyle="#fff";g.beginPath();g.arc(24+l,-47-bob,3.5,0,7);g.fill();g.fillStyle="#000";g.beginPath();g.arc(25.5+l,-47-bob,1.8,0,7);g.fill()}
function drawDino(f){if(f.dead>0)return;if(spriteDraw(f))return;const d=f.d,a=f.atk;g.save();g.translate(f.px===undefined?f.x:f.px+(f.x-f.px)*AF,f.py===undefined?f.y:f.py+(f.y-f.py)*AF);
 const sq=f.squash>0?(f.squash--,1):0;g.scale(f.face*(1+sq*.08),1-sq*.08);
 if(f.dodge>0||(f.inv>0&&frame%6<3))g.globalAlpha=.4;
 const mv=Math.abs(f.vx)>.8&&!f.air,w=f.cling?Math.sin(frame*.35)*(f.vy<-1?1:.3):mv?Math.sin(frame*.4*Math.abs(f.vx)/3):0,bob=mv?Math.abs(w)*3:Math.sin(frame*.08)*1.5;
 const ps=a?pose(a):{c:0,s:0},dr=a?a.dir||"side":"side",SP=STY[d.id],l=dr==="side"?ps.s*14-ps.c*5:0,fl=f.hitFlash%4>1;TW=a&&dr==="side"?(ps.c-ps.s*.7)*SP.tw:Math.sin(frame*.05)*.05;WA=(a||f.air)?1:0;
 g.translate(dr==="side"?(ps.s*10-ps.c*4)*SP.st:0,0);g.rotate(dr==="up"?-.28*ps.s+.1*ps.c:dr==="down"?.35*ps.s-.1*ps.c:.2*ps.s-.1*ps.c);if(dr==="down"&&!f.air)g.scale(1,1-.14*(ps.c+ps.s));
 if(f.stun>0)g.rotate(Math.sin(frame*.5)*.1);if(f.cling){g.translate(10,-8);g.rotate(-1.0)}
 shadow(d);(d.id==="rex"?rex:d.id==="raptor"?rap:(...a)=>gen(d,...a))(fl?"#fff":f.sk?f.sk.c:d.color,fl?"#fff":f.sk?f.sk.b:d.belly,w,bob,l);
 if(f.cling)climbFx(f,d);detail(d,bob,l,fl);skinFx(f,d,bob,l,fl);const px=d.id==="rex"?30+l:d.id==="raptor"?18:34+l,py=(d.id==="rex"?-48:d.id==="raptor"?-30:-d.h*.55)-bob,ang=-.9+(WK[dr][0]+.9)*ps.c+(WK[dr][1]+.9)*ps.s;
 g.save();g.translate(px,py);g.rotate(ang);
 drawWp(f.wp,mine(f)&&PR.own.includes(PR.eq.wsk)?PR.eq.wsk:"");
 
 g.restore();
 if(a&&a.t>=a.def.hit[0]&&a.t<=a.def.hit[1]){g.lineWidth=6;
  if(a.def.roar){g.strokeStyle="rgba(255,235,59,.7)";for(let k=0;k<3;k++){g.beginPath();g.arc(0,-30,(a.t-a.def.hit[0]+k*10)*5+10,0,7);g.stroke()}}
  else{g.strokeStyle="rgba(255,255,255,.75)";g.beginPath();const R=a.def.range*f.wp.rm;if(dr==="up")g.arc(6,-d.h*.7,R*.8,-2.7,-.4);else if(dr==="down")g.arc(0,f.air?-8:-12,R*.8,.3,2.85);else g.arc(20,-36,R*.75,-1.2,1);g.stroke()}}
 g.restore()}
