/* Dino Brawl - Online multiplayer: rooms, quick match, host/guest synchronisation, rematch.
   Part of a set of classic scripts that share one global scope: keep the load order of index.html. */
let NET={on:false,role:"",nm:["",""],st:"idle",pl:[]},netOpen=false;const MYID=Math.random().toString(36).slice(2,10),mkCode=()=>Array.from({length:5},()=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.random()*32|0]).join(""),SEND=p=>{try{NET.ch.send({type:"broadcast",event:"m",payload:p})}catch(e){}};
function netTxt(){const s=Math.floor(mf/60);txt(Math.floor(s/60)+":"+String(s%60).padStart(2,"0")+(mf>5400?"  OVERTIME – damage is rising!":""),W/2,44,20,mf>5400?"#ff5252":"#fff");
 if(NET.on)txt("Online · room "+NET.code+" · "+NET.st,W/2,18,13,"#fff");
 if(state==="play"&&cd>0)txt(String(Math.ceil(cd/40)),W/2,H/2+30,120,"#ffca28");else if(state==="play"&&ft>0)txt("FIGHT!",W/2,H/2+20,90,"#ff7043");
 if(paused&&state==="play"){overlay();txt("PAUSED",W/2,H/2,70,"#fff");txt("P to resume · Esc to quit to the menu",W/2,H/2+40,20,"#ffe082")}}
function reMatch(){if(NET.on){if(NET.role==="host")startNet();else SEND({t:"rem"})}else begin()}
function netIn(f){const n=f.nin||{},p=n.p||{};f.nin={l:n.l,r:n.r,up:n.up,down:n.down,p:{}};return{l:n.l,r:n.r,up:n.up,down:n.down,jump:p.jump,jump2:p.jump2,light:p.light,heavy:p.heavy,spec:p.spec,dodge:p.dodge,grab:p.grab,dtap:p.dtap}}
async function retrack(){if(NET.ch&&NET.on)try{await NET.ch.track({id:MYID,name:PR.name,av:PR.av,role:NET.role,dino:ROSTER[SEL[0].d],w:SEL[0].w})}catch(e){}}
function joinRoom(code,role){if(!sb){NET={on:false,role:"",nm:["",""],st:"cloud not connected "+cmsg,pl:[]};netUI();return}
 NET={on:false,role,code,nm:["",""],st:"connecting…",pl:[],pr:{}};const ch=sb.channel("dino-"+code,{config:{broadcast:{self:false},presence:{key:MYID}}});NET.ch=ch;
 ch.on("broadcast",{event:"m"},({payload})=>onMsg(payload));ch.on("presence",{event:"sync"},onSync);
 ch.subscribe(async s=>{if(s==="SUBSCRIBED"){NET.on=true;NET.st="connected – waiting for opponent";await retrack()}else if(s==="CHANNEL_ERROR"||s==="TIMED_OUT"||s==="CLOSED")NET.st="disconnected";if(netOpen)netUI()});netUI()}
function onSync(){const pl=Object.values(NET.ch.presenceState()).flat(),h=pl.find(p=>p.role==="host"),g=pl.find(p=>p.role==="guest");NET.pl=pl;NET.nm=[h?clean(h.name):"",g?clean(g.name):""];
 NET.st=g&&h?"connected – opponent here":"connected – waiting for opponent";
 if(NET.role==="host"&&g&&!NET.started&&state!=="play"){NET.started=1;startNet()}
 if(state==="play"&&pl.length<2){state="over";winner=NET.nm[NET.role==="host"?0:1]||"You";NET.st="opponent left"}if(netOpen)netUI()}
function startNet(){const g=NET.pl.find(p=>p.role==="guest");if(!g||NET.role!=="host")return;SEL[1].d=Math.max(0,ROSTER.indexOf(g.dino));SEL[1].w=g.w===1?1:0;MODE=1;begin();fs[1].bot=false;fs[1].net=true;
 SEND({t:"start",ar:AR,d:[SEL[0].d,SEL[1].d],w:[SEL[0].w,SEL[1].w],nm:NET.nm});closeM()}
function guestStart(m){const sv=JSON.stringify(SEL);SEL[0].w=m.w[0];SEL[1].w=m.w[1];AR=m.ar;buildBG(ARENAS[AR]);fs=[0,1].map(i=>{const f=mk(i,ROSTER[m.d[i]],i?920:680,false);f.team=i;f.face=i?-1:1;return f});JSON.parse(sv).forEach((s,i)=>Object.assign(SEL[i],s));NET.nm=m.nm;state="play";winner=null;parts=[];items=[];projs=[];CAM={x:800,y:450,s:.6};closeM()}
function sendSnap(){SEND({t:"s",fr:frame,mf,st:state,wn:winner,wt:NET.wt,sh:Math.round(shake),f:fs.map(f=>({x:Math.round(f.x*10)/10,y:Math.round(f.y*10)/10,vx:+f.vx.toFixed(2),face:f.face,dm:f.dmg,sk:f.stocks,dd:f.dead,iv:f.inv,st:f.stun,dg:f.dodge,air:f.air,pw:f.power,wp:WEAPONS.indexOf(f.wp),hf:f.hitFlash,cl:f.cling?1:0,wl:f.wall|0,a:f.atk?{t:f.atk.t,d:f.atk.dir,k:f.atk.k,h:f.atk.def.hit,u:f.atk.def.dur,r:f.atk.def.range,ro:!!f.atk.def.roar}:0})),it:items.map(t=>[t.x,t.y]),pj:projs.map(p=>[p.x,p.y])})}
function applySnap(m){frame=m.fr;mf=m.mf||0;shake=Math.max(shake,m.sh||0);
 m.f.forEach((s,i)=>{const f=fs[i];if(!f)return;if(s.dm>f.dmg){snd(150,.15,"square",.1);spawn(f.x,f.y-30,8,"#ffeb3b")}if(s.sk<f.stocks){snd(120,.4,"sawtooth",.1);shake=Math.max(shake,12)}
  f.tx=s.x;f.ty=s.y;f.vx=s.vx;f.face=s.face;f.dmg=s.dm;f.stocks=s.sk;f.dead=s.dd;f.inv=s.iv;f.stun=s.st;f.dodge=s.dg;f.air=s.air;f.power=s.pw;f.wp=WEAPONS[s.wp]||f.wp;f.hitFlash=s.hf;f.cling=!!s.cl;f.wall=s.wl|0;
  f.atk=s.a?{t:s.a.t,dir:s.a.d,k:s.a.k,def:{hit:s.a.h,dur:s.a.u,range:s.a.r,roar:s.a.ro}}:null;if(f.dead>0||Math.abs(f.tx-f.x)>200||f.px===undefined){f.x=f.tx;f.y=f.ty}});
 items=m.it.map(a=>({x:a[0],y:a[1]}));projs=m.pj.map(a=>({x:a[0],y:a[1],vx:0,life:9}));
 if(m.st==="over"&&state==="play"){state="over";winner=m.wn||"Player";rec(m.wt)}}
function guestStep(){PLATS.forEach(movePl);fs.forEach(f=>{f.px=f.x;f.py=f.y;if(f.tx!==undefined&&!f.dead){f.x+=(f.tx-f.x)*.4;f.y+=(f.ty-f.y)*.4}if(f.atk&&f.atk.t<f.atk.def.dur)f.atk.t++});cam();
 const c=CT[0],pr=NET.pr||(NET.pr={});if(c.j.some(k=>pressed[k]))pr.jump=1;if(c.j.slice(1).some(k=>pressed[k]))pr.jump2=1;if(pressed[c.a])pr.light=1;if(pressed[c.h])pr.heavy=1;if(pressed[c.s])pr.spec=1;if(pressed[c.x])pr.dodge=1;if(pressed[c.e])pr.grab=1;if(pressed[c.d])pr.dtap=1;
 if((NET.n=(NET.n||0)+1)%3===0){SEND({t:"in",l:!!keys[c.l],r:!!keys[c.r],up:!!keys[c.j[0]],down:!!keys[c.d],p:pr});NET.pr={}}}
function onMsg(m){if(m.t==="in"&&NET.role==="host"&&fs[1]&&fs[1].net){const n=fs[1].nin||{};fs[1].nin={l:m.l,r:m.r,up:m.up,down:m.down,p:Object.assign(n.p||{},m.p)}}
 else if(m.t==="rem"&&NET.role==="host")startNet();
 else if(m.t==="start"&&NET.role==="guest")guestStart(m);
 else if(m.t==="s"&&NET.role==="guest"&&fs.length===2&&(state==="play"||state==="over"))applySnap(m)}
function leaveNet(){try{if(NET.ch)NET.ch.unsubscribe();if(NET.q)NET.q.unsubscribe()}catch(e){}NET={on:false,role:"",nm:["",""],st:"idle",pl:[]};state="menu";netUI()}
function mkRoom(){joinRoom(mkCode(),"host")}
function joinCode(){const c=document.getElementById("rc").value.toUpperCase().replace(/[^A-Z0-9]/g,"");if(c.length===5)joinRoom(c,"guest")}
function quick(){if(!sb){NET.st="cloud not connected "+cmsg;netUI();return}NET={on:false,role:"",nm:["",""],st:"searching",pl:[],mm:true};const ch=sb.channel("dino-queue",{config:{presence:{key:MYID},broadcast:{self:false}}});NET.q=ch;
 ch.on("presence",{event:"sync"},()=>{if(!NET.mm)return;const w=Object.values(ch.presenceState()).flat().filter(p=>p.id!==MYID&&p.waiting);if(w.length&&MYID<w[0].id){NET.mm=false;const code=mkCode();ch.send({type:"broadcast",event:"match",payload:{to:w[0].id,code}});setTimeout(()=>{ch.unsubscribe();joinRoom(code,"host")},400)}});
 ch.on("broadcast",{event:"match"},({payload})=>{if(payload.to===MYID&&NET.mm){NET.mm=false;ch.unsubscribe();joinRoom(payload.code,"guest")}});
 ch.subscribe(s=>{if(s==="SUBSCRIBED")ch.track({id:MYID,waiting:true})});netUI()}
function netUI(){if(!SUPA.url){openM('<h2>Online play</h2><p class="info">Online play needs the game hosted on your own web page and connected to Supabase (setup steps are in the chat). It cannot connect from the preview.</p>');return}
 let h='<h2>Online play (1v1)</h2><p>Name: <b>'+esc(PR.name)+'</b> (change it in Profile)</p><p>Dinosaur: <select onchange="SEL[0].d=+this.value;SEL[0].w=0;retrack();netUI()">'+ROSTER.map((k,i)=>'<option value="'+i+'"'+(SEL[0].d===i?' selected':'')+'>'+DINOS[k].name+'</option>').join('')+'</select> Weapon: <select onchange="SEL[0].w=+this.value;retrack()">'+[0,1].map(i=>'<option value="'+i+'"'+(SEL[0].w===i?' selected':'')+'>'+WEAPONS[DINOS[ROSTER[SEL[0].d]].ws[i]].n+'</option>').join('')+'</select></p>';
 if(NET.role)h+='<p>Room code: <b style="font-size:30px">'+esc(NET.code)+'</b></p><p>Status: '+esc(NET.st)+' · Players: '+esc(NET.nm.filter(Boolean).join(" vs ")||"…")+'</p><p class="info">Share the code with your friend. The match starts when they join. Press Enter after a match for a rematch.</p><button onclick="leaveNet()">Leave room</button>';
 else if(NET.mm)h+='<p>Searching for an opponent…</p><button onclick="leaveNet()">Cancel</button>';
 else h+=(NET.st&&NET.st!=="idle"?'<p class="info">'+esc(NET.st)+'</p>':'')+'<p><button onclick="mkRoom()">Create room</button></p><p><input id="rc" maxlength="5" placeholder="CODE" style="font:inherit;padding:6px;width:90px;text-transform:uppercase"> <button onclick="joinCode()">Join room</button></p><p><button onclick="quick()">Quick match (public)</button></p>';
 openM(h);netOpen=true}
