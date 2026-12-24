/* Dino Brawl - Bot artificial intelligence (Easy/Normal/Hard, per-dinosaur personalities).
   Part of a set of classic scripts that share one global scope: keep the load order of index.html. */
function botIn(f,o){const dx=o.x-f.x,adx=Math.abs(dx),i={},r=Math.random();
 i.l=dx<-40;i.r=dx>40;if(adx<=40)f.face=dx>0?1:-1;
 if(f.x<PLATS[0].x1-10){i.r=true;i.l=false}if(f.x>PLATS[0].x2+10){i.l=true;i.r=false}
 if(f.y>PLATS[0].y+5||(f.air&&f.vy>3&&(f.x<PLATS[0].x1||f.x>PLATS[0].x2)))i.jump=r<.1;else i.jump=o.y<f.y-80&&r<.03;
 if(adx<f.d.light.range+30&&Math.abs(o.y-f.y)<60){if(r<.03)i.light=true;else if(r<.042)i.heavy=true;else if(r<.048)i.spec=true;else if(r<.052)i.dodge=true}i.grab=r>.9&&r<.93;
 return i}
function botAI(f,o){const s=DIFF[DF].s,P=PERS[f.d.id],i={},r=Math.random(),L=PLATS[0],dx=o.x-f.x,adx=Math.abs(dx),dy=o.y-f.y,rng=f.d.light.range*f.wp.rm+f.d.w/2,sk=P[0]==="Skirmisher"&&mf<5400,it=items[0];
 if(!f.ai||frame%Math.round(16/s)===0)f.ai=dx>0?1:-1;
 const want=sk?rng*2.2:rng*.7;
 if(adx>want+15){i.r=f.ai>0;i.l=f.ai<0}else if(sk&&adx<want-25){i.r=f.ai<0;i.l=f.ai>0}else f.face=f.ai;
 if(it&&s>.5&&(adx>140||(f.power===0&&adx>60))){i.r=it.x>f.x+8;i.l=it.x<f.x-8;if(Math.abs(it.x-f.x)<36)i.grab=true}
 if(f.power>0&&adx<260&&Math.abs(dy)<50&&r<.02*s)i.grab=true;
 if(f.x<L.x1-6){i.r=true;i.l=false}if(f.x>L.x2+6){i.l=true;i.r=false}
 const off=f.x<L.x1||f.x>L.x2||f.y>L.y+5;
 i.jump=off?(f.vy>1&&r<.1+.05*s):(dy<-60?(f.air?(f.vy>-1&&f.jumps>0&&r<.5):r<.08*s+.03):(sk&&r<.01));if(dy>90&&!f.air&&f.y<L.y-20&&r<.05*s)i.dtap=true;
 if(o.atk&&adx<rng+50&&r<.06*s)i.dodge=true;
 if(adx<rng+12&&Math.abs(dy)<60){const a=.03*s*P[1]*(mf>5400?2:1),h=.01*s*P[2];if(r<a)i.light=true;else if(r<a+h)i.heavy=true;else if(r<a+h+.005*s)i.spec=true}
 if(adx<50&&dy<-50&&dy>-170&&r<.04*s){i.up=true;i.light=true}
 if(f.air&&adx<50&&dy>40&&dy<160&&r<.04*s){i.down=true;i.heavy=true}
 if(f.air&&f.wall&&f.y>L.y){i.r=f.wall>0;i.l=f.wall<0;i.up=true;i.light=i.heavy=i.spec=i.dodge=false}
 return i}
