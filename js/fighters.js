/* Dino Brawl - Match setup, fighters, combat (attacks, hits, knockback), physics, wall climbing and the game step.
   Part of a set of classic scripts that share one global scope: keep the load order of index.html. */
let items=[],projs=[],state="menu",fs=[],bot=false,winner=null,shake=0,hitstop=0,parts=[],frame=0;
function mk(id,dino,x,bt){return{id,d:DINOS[dino],wp:WEAPONS[DINOS[dino].ws[SEL[id].w]],power:0,sk:id===0&&!bt&&!(NET.on&&NET.role==="guest")?mySkin(dino):null,x,y:300,vx:0,vy:0,face:id?-1:1,dmg:0,stocks:3,air:true,jumps:2,atk:null,hit:new Set(),stun:0,dodge:0,dcd:0,scd:0,inv:0,dead:0,drop:0,ctl:CT[id],bot:bt,hitFlash:0,squash:0}}
function start(m){MODE=m;state="select";music();snd(500,.1,"sine")}
function begin(){const M=MODES[MODE],n=M.t.length;fs=M.t.map((t,i)=>{const f=mk(i,ROSTER[i<2?SEL[i].d:Math.floor(Math.random()*ROSTER.length)],0,!!M.b[i]);f.team=t;f.face=f.x<480?1:-1;return f});buildBG(ARENAS[AR]);placeSpawns();MH=0;mf=0;paused=false;cd=NET.on?0:120;PR.last=null;music();state="play";CAM={x:800,y:450,s:.6};winner=null;parts=[];items=[];projs=[];shake=0;hitstop=0;snd(400,.2,"sine")}
function selKeys(){const n=ROSTER.length;if(pressed.KeyA)SEL[0].d=(SEL[0].d+n-1)%n;if(pressed.KeyD)SEL[0].d=(SEL[0].d+1)%n;if(pressed.KeyS)SEL[0].w^=1;
 if(pressed.ArrowLeft)SEL[1].d=(SEL[1].d+n-1)%n;if(pressed.ArrowRight)SEL[1].d=(SEL[1].d+1)%n;if(pressed.ArrowDown)SEL[1].w^=1;
 if(pressed.KeyW||pressed.ArrowUp){MAPSEL=AR;state="maps"}}
function grab(f){const it=items.find(t=>Math.abs(t.x-f.x)<40&&Math.abs(t.y-(f.y-20))<50);
 if(it){items.splice(items.indexOf(it),1);f.wp=WEAPONS[12];f.power=600;snd(700,.2,"triangle");return}
 if(f.power>0){f.power=0;f.wp=WEAPONS[f.d.ws[SEL[f.id].w]];projs.push({x:f.x,y:f.y-30,vx:f.face*9,o:f,life:50});snd(260,.15,"sawtooth")}}
fs=[];

function inp(f){const c=f.ctl;return{l:keys[c.l],r:keys[c.r],down:keys[c.d],jump:c.j.some(k=>pressed[k]),jump2:c.j.slice(1).some(k=>pressed[k]),light:pressed[c.a],heavy:pressed[c.h],spec:pressed[c.s],dodge:pressed[c.x],grab:pressed[c.e],up:keys[c.j[0]],dtap:pressed[c.d]}}

function startAtk(f,k,dir){dir=dir||"side";let df=f.d[k];if(dir!=="side"){const b=k==="sp"?Object.assign({},f.d.heavy,{dmg:f.d.sp.dmg+5,kb:Math.max(f.d.sp.kb,5.5)}):df,m=DM[f.d.id][dir];df=Object.assign({},b,{dmg:b.dmg*.9*m[0],kb:b.kb*.95*m[1],range:b.range*.9*m[2]});f.jb=0;f.db=0}
 f.atk={t:0,dur:df.dur,def:df,dir,k};f.hit=new Set();if(k==="sp")f.scd=140;k==="sp"?snd(ROAR[f.d.id],.4,"sawtooth",.1):snd(k==="heavy"?220:340,.12,"sawtooth")}
function spawn(x,y,n,c){for(let i=0;i<n;i++)parts.push({x,y,vx:(Math.random()-.5)*8,vy:(Math.random()-.8)*7,life:20+Math.random()*15,c})}
function hitCheck(f,o,a){const df=a.def;if(f.hit.has(o)||o.dead>0||o.inv>0)return;
 const ox1=o.x-o.d.w/2,ox2=o.x+o.d.w/2,oy1=o.y-o.d.h,oy2=o.y;let ok;
 if(df.roar){const cx=f.x,cy=f.y-f.d.h/2,nx=Math.max(ox1,Math.min(cx,ox2)),ny=Math.max(oy1,Math.min(cy,oy2));ok=Math.hypot(nx-cx,ny-cy)<df.range}
 else{const fx=f.x+f.face*f.d.w/2,rg=df.range*f.wp.rm,dr=a.dir||"side",hw=f.d.w;let x1=Math.min(fx,fx+f.face*rg),x2=Math.max(fx,fx+f.face*rg),y1=f.y-f.d.h,y2=f.y;
  if(dr==="up"){x1=f.x-hw*.6-rg*.15;x2=f.x+hw*.6+rg*.15;y1=f.y-f.d.h-rg;y2=f.y-f.d.h*.5}
  else if(dr==="down"){if(f.air){x1=f.x-hw*.55;x2=f.x+hw*.55;y1=f.y-8;y2=f.y+rg}else{x1=f.x-hw/2-rg*.8;x2=f.x+hw/2+rg*.8;y1=f.y-26}}
  ok=x1<ox2&&x2>ox1&&y1<oy2&&y2>oy1}
 if(ok)hurt(f,o,a)}
function hurt(f,o,a){const df=a.def;f.hit.add(o);o.dmg+=df.dmg*f.wp.dm;
 const m=df.multi&&a.t>=24?3:1,k=df.kb*f.wp.km*m*(1+o.dmg/55)/o.d.weight,dx=df.roar?(Math.sign(o.x-f.x)||f.face):f.face;
 const dr=a.dir,sg=Math.sign(o.x-f.x)||f.face;if(dr==="up"){o.vx=sg*k*.25;o.vy=-k*1.05-2}else if(dr==="down"){if(f.air){o.vx=sg*k*.2;o.vy=k*.9+2}else{o.vx=sg*k*.8;o.vy=-k*.35-1.5}}else{o.vx=dx*k;o.vy=df.roar?-3:-k*.55-1.5}o.stun=df.stun||Math.round(8+k*1.6);o.atk=null;o.dodge=0;o.hitFlash=10;o.air=true;
 hitstop=df.roar?0:Math.min(8,3+Math.floor(df.dmg/4));shake=Math.max(shake,3+k*.8);hitFx(f,o);snd(140+Math.random()*60,.15,"square",.12)}
function phys(f){if(!f.air&&f.on&&!f.on.off){if(f.on.dx)f.x+=f.on.dx;if(f.on.dy)f.y+=f.on.dy}const py=f.y;f.vy=Math.min(f.vy+.62,16);f.x+=f.vx;f.y+=f.vy;f.air=true;
 if(f.vy>=0)for(const p of PLATS){if(p.off||(f.drop>0&&p!==PLATS[0]))continue;if(f.x>p.x1-8&&f.x<p.x2+8&&py<=p.y+1&&f.y>=p.y){f.y=p.y;f.vy=0;f.air=false;f.on=p;f.jumps=f.d.mj||2;f.squash=6;break}}}
function upd(f){const E=fs.filter(x=>x.team!==f.team&&x.dead===0),o=E.reduce((a,x)=>!a||Math.abs(x.x-f.x)<Math.abs(a.x-f.x)?x:a,null)||f;
 if(f.dead>0){if(f.dead<999&&--f.dead===0)Object.assign(f,{x:RSP(f).x,y:RSP(f).y,vx:0,vy:0,dmg:0,stun:0,atk:null,dodge:0,inv:130,jumps:2,air:true});return}
 const i=f.bot?botAI(f,o):f.net?netIn(f):inp(f),d=f.d,ad=i.up?"up":i.down?"down":"side";
 ["inv","dcd","scd","hitFlash","drop","power","wj","dj","hz"].forEach(k=>{if(f[k]>0)f[k]--});if(f.power===0&&f.wp===WEAPONS[12])f.wp=WEAPONS[f.d.ws[SEL[f.id].w]];
 const dir=(i.r?1:0)-(i.l?1:0);
 if(f.stun>0){f.stun--;f.vx*=f.air?.96:.9}
 else if(f.dodge>0){f.dodge--;f.vx=f.face*8;f.vy=0}
 else if(f.atk){const a=f.atk,df=a.def;a.t++;
  if(df.dash&&a.t<df.hit[1])f.vx=f.face*df.dash;else f.vx*=.88;if(df.dive)f.vy=Math.max(f.vy,11);
  if(a.t>=df.hit[0]&&a.t<=df.hit[1]){if(df.multi&&a.t%df.multi===0)f.hit.clear();E.forEach(x=>hitCheck(f,x,a))}
  if(a.t>=a.dur)f.atk=null}
 else{
  if(dir){f.vx+=(dir*d.speed-f.vx)*(f.air?.1:.28);f.face=dir}else f.vx*=f.air?.97:(ARENAS[AR].ice?.95:.75);
  const cl=f.air&&f.wall&&(dir===f.wall||i.up||(f.cling&&i.jump))&&!(f.wj>0)&&mf<5400;f.cling=!!cl;
  if(cl){f.vy=Math.min(f.vy,2.2);f.face=f.wall;f.vx=f.wall*.5;if(i.up)f.vy=-3.2;else if(i.down)f.vy=4;if(frame%6===0)spawn(f.x+f.wall*d.w/2,f.y-12,2,"#d7ccc8");if(frame%14===0)snd(220,.05,"square",.03);
   const p=f.wallP||PLATS[0];if(i.up&&f.y<=p.y+16){f.y=p.y;f.vy=0;f.x+=f.wall*(d.w/2+10);f.air=false;f.on=p;f.jumps=d.mj||2;f.cling=false}
   else if(i.jump&&(i.jump2||dir===-f.wall)){f.vy=d.jump*.95;f.vx=-f.wall*6.5;f.face=-f.wall;f.cling=false;f.wj=14;f.jumps=Math.max(f.jumps,1);snd(520,.12,"sine");spawn(f.x,f.y-20,6,"#fff")}}
  else if(i.jump){if(!f.air&&i.up)f.jb=5;else if(f.jumps>0)doJump(f)}if(f.jb>0&&--f.jb===0&&f.jumps>0)doJump(f);
  if(i.dtap&&!f.air)f.db=6;if(f.db>0&&--f.db===0)f.drop=12;if(i.grab)grab(f);
  if(i.dodge&&f.dcd===0){f.dodge=14;f.inv=16;f.dcd=50;snd(300,.1,"sine")}
  else if(i.spec&&f.scd===0)startAtk(f,"sp",ad);
  else if(i.heavy)startAtk(f,"heavy",ad);
  else if(i.light)startAtk(f,"light",ad)}
 phys(f);wallCol(f)}
function step(){frame++;shake*=.85;polls();if(paused&&state==="play"){pressed={};return}if(state==="select")selKeys();if(state==="maps")mapKeys();if(hitstop>0){hitstop--;return}
 if(state==="play"&&NET.on&&NET.role==="guest")guestStep();else if(state==="play"){if(ft>0)ft--;if(cd>0){cd--;if(cd%40===0)snd(cd?600:900,.15,"sine");if(cd===0)ft=45;cam();pressed={};return}mf++;if(mf>5400&&mf%60===0)fs.forEach(f=>{if(f.dead===0)f.dmg+=3});PLATS.forEach(movePl);fs.forEach(f=>{f.px=f.x;f.py=f.y});fs.forEach(f=>upd(f));cam();hzStep();
  if(frame%420===0&&items.length<1){const q=PLATS.filter(p=>!p.mv&&!p.mvy&&!p.cr),p=q.length?q[Math.floor(Math.random()*q.length)]:PLATS[0];items.push({x:p.x1+20+Math.random()*(p.x2-p.x1-40),y:p.y})}
  projs.forEach(p=>{p.x+=p.vx;p.life--;const o=fs.find(f=>f.team!==p.o.team&&f.dead===0&&f.inv===0&&Math.abs(f.x-p.x)<f.d.w/2+10&&p.y>f.y-f.d.h&&p.y<f.y);if(o){p.life=0;hurt(p.o,o,{t:0,def:{dmg:12,kb:7}})}});projs=projs.filter(p=>p.life>0);
  for(const f of fs)if(f.dead===0&&(f.x<ARENAS[AR].bz.l||f.x>ARENAS[AR].bz.r||f.y>ARENAS[AR].bz.b||f.y<ARENAS[AR].bz.t)){f.stocks--;f.dead=f.stocks>0?80:999;shake=14;
   spawn(Math.max(20,Math.min(WW-20,f.x)),Math.max(20,Math.min(WH-20,f.y)),30,f.d.color);snd(120,.45,"sawtooth",.12)}
  const alive=[...new Set(fs.filter(f=>f.stocks>0).map(f=>f.team))];if(alive.length<2){state="over";rec(alive[0]);NET.wt=alive[0];if(NET.on)setTimeout(()=>{winner=NET.nm[alive[0]]||"Player"},0);const w=fs.find(f=>f.team===alive[0]);winner=MODE===2?"TEAM "+(alive[0]+1):w?w.d.name+(w.bot?" (Bot)":" (P"+(w.id+1)+")"):"NOBODY";jingle()}}
 parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.3;p.life--});parts=parts.filter(p=>p.life>0);if(state==="over"&&PR.eq.vic&&fs[0]&&fs[0].stocks>0&&!(NET.on&&NET.role==="guest")&&frame%4===0)vic();if(NET.on&&NET.role==="host"&&(state==="play"||state==="over")&&frame%3===0)sendSnap();pressed={}}

function doJump(f){if(f.air)f.dj=18;f.vy=f.d.jump*(f.air?.92:1);f.jumps--;snd(480,.12,"sine");spawn(f.x,f.y,5,"#fff")}
