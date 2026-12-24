/* Dino Brawl - Screen drawing: home screen, character select, controls guide, HUD, main draw routine.
   Part of a set of classic scripts that share one global scope: keep the load order of index.html. */
function selDraw(){overlay();txt("CHOOSE YOUR DINOS",W/2,60,44,"#ffca28");
 [0,1].forEach(i=>{const s=SEL[i],d=DINOS[ROSTER[s.d]],wp=WEAPONS[d.ws[s.w]],x=i?W*.75:W*.25,f=mk(i,ROSTER[s.d],x,false);f.wp=wp;f.y=330;f.face=i?-1:1;drawDino(f);
  txt("P"+(i+1)+(i&&MODES[MODE].b[1]?" (Bot)":"")+": "+d.name,x,380,26,"#fff");txt("Weapon: "+wp.n,x,408,17,"#ffe082");txt("Special: "+d.spName,x,432,17,"#fff");
  txt(i?"←/→ dino · ↓ weapon":"A/D dino · S weapon",x,460,15,"#bbb")});
 txt("Arena: "+ARENAS[AR].n+"  ("+ARENAS[AR].tag+")",W/2,100,20,"#80deea");txt("Mode: "+MODES[MODE].n+" · Bots: "+DIFF[DF].n+" · Hazards "+(HZ?"ON":"OFF"),W/2,128,17,"#fff");rr(W/2-104,150,208,116,8,"#ffca28");g.drawImage(getPrev(AR),W/2-100,154,200,108)}
function ctlDraw(){overlay();overlay();txt("HOW TO PLAY",W/2,48,38,"#ffca28");
 const K=(p,...ks)=>ks.map(k=>kn(gk(p,k))).join(" / "),B=[0,1].map(p=>[p?500:40,92,"PLAYER "+(p+1)+" – KEYBOARD",[K(p,"l","r")+" – move",K(p,"j0","j1")+" – jump (again in mid-air = double jump)",K(p,"d")+" – drop through thin platforms",K(p,"a")+" – light attack: fast, small knockback",K(p,"h")+" – heavy attack: slow, big knockback",K(p,"s")+" – special: your dino’s signature move",K(p,"j0")+" + attack – attack UP (launcher)",K(p,"d")+" + attack – attack DOWN (sweep / stomp)",K(p,"x")+" – dodge (short invincibility)",K(p,"e")+" – grab a ? crate, press again to throw"]]).concat([[40,368,"CONTROLLER (Xbox layout)",["Stick or D-pad – move · A – jump","X – light · Y – heavy · B – special","RB / RT – dodge · LB / LT – grab / throw","Stick/D-pad up or down + attack = up / down attack","Controller 1 = Player 1, Controller 2 = Player 2"]],[500,368,"HOW TO WIN",["Hits raise damage %. Higher % = you fly farther!","Fly off screen / touch lava = lose 1 of 3 lives","Press toward a stage wall to cling; up climbs","Jump away from the wall = wall jump","Last fighter (or team) standing wins"]]]);
 B.forEach(([x,y,t,L])=>{txt(t,x,y,18,"#80deea","left");L.forEach((s,k)=>txt(s,x,y+28+k*24,14,"#fff","left"))});
 txt(TOUCH?"Touch: left stick moves, flick up/down to aim · buttons on the right · tap Controls to go back":"Change keys with the Settings button · Esc or the Controls button goes back",W/2,520,16,"#ffe082")}
function menuDraw(){const t=frame;g.drawImage(BG,200+Math.sin(t*.004)*120,120,1200,675,0,0,W,H);
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,"rgba(15,8,40,.78)");gr.addColorStop(.55,"rgba(15,8,40,.35)");gr.addColorStop(1,"rgba(15,8,40,.82)");g.fillStyle=gr;g.fillRect(0,0,W,H);
 for(let i=0;i<46;i++){const x=(i*97+t*(.3+i%3*.25))%W,y=H-((i*53+t*(.25+i%4*.2))%H),a=.35+.35*Math.sin(t*.05+i);g.fillStyle=(i%2?"rgba(255,200,80,":"rgba(255,120,60,")+a+")";g.beginPath();g.arc(x,y,1.5+i%3,0,7);g.fill()}
 const k=Math.floor(t/260)%ROSTER.length,d=DINOS[ROSTER[k]],ph=t%260,cx=W*.73,f=mk(0,ROSTER[k],cx,false);f.sk=null;f.y=430;f.face=-1;
 if(ph>90&&ph<90+d.heavy.dur)f.atk={t:ph-90,dur:d.heavy.dur,def:d.heavy,dir:"side",k:"heavy"};
 g.fillStyle="rgba(255,200,80,.25)";g.beginPath();g.ellipse(cx,436,115,14,0,0,7);g.fill();
 g.save();g.globalAlpha=Math.max(0,Math.min(1,ph/20,(260-ph)/20));g.translate(cx,430);g.scale(2.1,2.1);g.translate(-cx,-430);drawDino(f);g.restore();
 txt(d.name.toUpperCase(),cx,476,26,"#fff");txt(d.spName+" \u00b7 "+WEAPONS[d.ws[0]].n,cx,497,15,"#ffe082");
 [["SPD",d.speed/5.2],["PWR",d.heavy.dmg/16],["WGT",d.weight/1.9]].forEach(([n,v],i)=>{const x=cx-135+i*92;txt(n,x,520,11,"#bbb","left");g.fillStyle="rgba(255,255,255,.2)";g.fillRect(x+26,512,52,7);g.fillStyle="#ffca28";g.fillRect(x+26,512,52*Math.min(1,v),7)});
 g.save();g.translate(W*.3,150+Math.sin(t*.05)*5);g.rotate(-.04);g.font="900 92px 'Trebuchet MS',sans-serif";g.textAlign="center";g.lineJoin="round";g.lineWidth=14;g.strokeStyle="#2b0f00";g.strokeText("DINO",0,0);g.strokeText("BRAWL",0,86);
 const tg=g.createLinearGradient(0,-70,0,100);tg.addColorStop(0,"#fff176");tg.addColorStop(.5,"#ffb300");tg.addColorStop(1,"#ff5722");g.fillStyle=tg;g.fillText("DINO",0,0);g.fillText("BRAWL",0,86);g.restore();
 txt("ULTIMATE EXTINCTION",W*.3,262,24,"#ff8a65");txt("6 dinos \u00b7 3 arenas \u00b7 wall climbing \u00b7 bots \u00b7 online",W*.3,290,15,"#e0e0e0");
 
 }
function rr(x,y,w,h,r,c){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
function txt(s,x,y,sz,c,al){g.font="bold "+sz+"px 'Trebuchet MS',sans-serif";g.textAlign=al||"center";g.fillStyle=c;g.fillText(s,x,y)}
function hud(){fs.forEach((f,i)=>{const x=fs.length>2?10+i*237:i?W-250:30;rr(x,14,220,78,14,"rgba(0,0,0,.55)");
 txt((NET.on&&NET.nm[i]?NET.nm[i]:f.d.name+(f.bot?" (Bot)":" (P"+(i+1)+")"))+(MODE===2?" ·T"+(f.team+1):""),x+12,36,15,"#fff","left");
 txt(Math.round(f.dmg)+"%",x+12,78,40,"hsl("+Math.max(0,55-f.dmg/3)+",100%,62%)","left");
 for(let s=0;s<3;s++){g.fillStyle=s<f.stocks?f.d.color:"#444";g.beginPath();g.arc(x+160+s*20,66,7,0,7);g.fill()}
 txt(f.wp.n+(f.power>0?" ★":""),x+208,52,11,"#ddd","right")})}
function overlay(){g.fillStyle="rgba(10,5,30,.65)";g.fillRect(0,0,W,H)}
function draw(){draw0();uiSync();if(state!==lastSt){lastSt=state;fade=1;document.body.classList.toggle("pl",state==="play")}if(fade>.01){g.fillStyle="rgba(10,5,30,"+fade+")";g.fillRect(0,0,W,H);fade*=.86}}
function draw0(){g.save();g.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);AF=(hitstop>0||state!=="play")?1:acc/16.67;const cs=CAM.s,hw=W/2/cs,hh=H/2/cs,cx=Math.max(hw,Math.min(WW-hw,CAM.x)),cy=Math.max(hh,Math.min(WH-hh,CAM.y));g.translate(W/2,H/2);g.scale(cs,cs);g.translate(-cx,-cy);drawArena(cx,cy);
 items.forEach(t=>{const o=Math.sin(frame*.1)*4;g.fillStyle="#ffd600";g.fillRect(t.x-12,t.y-30-o,24,24);txt("?",t.x,t.y-12-o,18,"#5d4037")});(state==="select"?[]:fs).forEach(drawDino);projs.forEach(p=>{g.save();g.translate(p.x,p.y);g.rotate(frame*.5);g.fillStyle="#ffd600";g.fillRect(-14,-3,28,6);g.fillRect(-14,-8,8,16);g.restore()});parts.forEach(p=>{g.globalAlpha=Math.min(1,p.life/15);g.fillStyle=p.c;g.fillRect(p.x,p.y,5,5)});g.globalAlpha=1;arenaFront();g.restore();
 if(state==="menu"){menuDraw();return}if(state==="menu"){overlay();g.lineWidth=8;g.strokeStyle="#3e2723";g.font="bold 84px 'Trebuchet MS',sans-serif";g.textAlign="center";{const ty=110+Math.sin(frame*.06)*5;g.strokeText("DINO BRAWL",W/2,ty);txt("DINO BRAWL",W/2,ty,84,"#ffca28")}
  txt("ULTIMATE EXTINCTION",W/2,150,26,"#ff7043");
  txt("P1 T-Rex:  A/D move · W or Space jump (double!) · S drop through · J light · K heavy · L roar · Left Shift dodge · E grab/throw",W/2,205,16,"#fff");
  txt("P2 Raptor:  ←/→ move · ↑ jump (double!) · ↓ drop through · , light · . heavy · / claw flurry · Right Shift dodge · ' grab/throw",W/2,235,16,"#fff");
  txt("Hits add damage %. The higher it is, the farther you fly. Knock your rival off the screen 3 times to win!",W/2,275,16,"#ffe082");
  txt("Pick a mode below · the Controls button has the full guide",W/2,315,18,"#fff");txt("Dinocoins: "+PR.coins+"  ·  "+PR.name,W/2,352,22,"#ffd54f")}
 else if(state==="select")selDraw();else if(state==="maps")mapsDraw();else if(state==="controls")ctlDraw();else{hud();netTxt();if(state==="over"){overlay();txt(winner+" WINS!",W/2,230,52,"#ffca28");txt("Press Enter or a button below for a rematch · Esc for the title screen",W/2,280,20,"#fff");if(PR.last)txt("+"+PR.last.g+" Dinocoins"+(PR.last.s>1?" · "+PR.last.s+" win streak!":"")+(PR.last.q.length?" · Challenge done: "+PR.last.q.join(", "):""),W/2,322,22,"#ffd54f")}}}
