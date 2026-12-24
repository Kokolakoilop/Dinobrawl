/* Dino Brawl - Sprite-sheet loader and animation picker (which frame to show for each fighter state).
   Part of a set of classic scripts that share one global scope: keep the load order of index.html. */
/* ---- sprite sheets: loaded from assets/sprites/<dinosaur>/<name>_<skin>.png ---- */
const SPRITE_FILES={
 rex:{dir:"trex",base:"trex",skins:["default","lava"]},
 raptor:{dir:"velociraptor",base:"velociraptor",skins:["default","cyber"]},
 tri:{dir:"triceratops",base:"triceratops",skins:["default","gold"]},
 steg:{dir:"stegosaurus",base:"stegosaurus",skins:["default","ice"]},
 ptero:{dir:"pteranodon",base:"pteranodon",skins:["default","neon"]},
 anky:{dir:"ankylosaurus",base:"ankylosaurus",skins:["default","bone"]}};
const SPR={img:{},at:SPRITE_ATLAS,skin:{"s_rex_lava": "lava", "s_raptor_cyber": "cyber", "s_tri_gold": "gold", "s_ptero_neon": "neon", "s_anky_skeleton": "bone", "s_steg_ice": "ice"},k:{"rex": 0.56, "raptor": 0.5, "tri": 0.58, "ptero": 0.55, "anky": 0.56, "steg": 0.56}};
Object.keys(SPRITE_FILES).forEach(d=>{const F=SPRITE_FILES[d];F.skins.forEach(k=>{const im=new Image();im.src="assets/sprites/"+F.dir+"/"+F.base+"_"+k+".png";SPR.img[d+"_"+k]=im})});
function sAnim(f,AT){const a=f.atk;
 if(f.stun>0)return f.hitFlash>6?["hit",0]:f.hitFlash>0?["hit",1]:["knockback",Math.floor(frame/5)%4];
 if(a){const t=a.t+AF,df=a.def,name=a.dir+"_"+({light:"light",heavy:"heavy",sp:"special"}[a.k]||"light"),n=AT[name],[h0,h1]=df.hit;let i;
  if(t<h0)i=Math.floor(t/Math.max(1,h0)*n[1]);else if(t<=h1+1)i=n[1]+Math.floor((t-h0)/(h1-h0+1)*n[2]);else i=n[1]+n[2]+Math.floor((t-h1-1)/Math.max(1,df.dur-h1-1)*n[3]);
  return[name,Math.max(0,Math.min(n[1]+n[2]+n[3]-1,i))]}
 if(f.dodge>0)return["dodge",Math.max(0,Math.min(4,Math.floor((14-f.dodge)/14*5)))];
 if(f.cling)return f.vy<-1?["wall_climb",Math.floor(frame/6)%6]:["wall_cling",Math.floor(frame/10)%2];
 if(f.wj>0&&f.air)return["wall_jump",Math.max(0,Math.min(3,Math.floor((14-f.wj)/3)))];
 if(f.air){if(f.dj>0)return["double_jump",Math.max(0,Math.min(3,Math.floor((18-f.dj)/18*4)))];if(f.vy<-4)return["jump",1];if(f.vy<0)return["jump",2];return["fall",Math.floor(frame/6)%3]}
 if(f.squash>0)return["land",Math.max(0,Math.min(2,Math.floor((6-f.squash)/6*3)))];
 const sp=Math.abs(f.vx);return sp>f.d.speed*.72?["run",Math.floor(frame*.28)%8]:sp>.5?["walk",Math.floor(frame*.2)%8]:["idle",Math.floor(frame*.1)%6]}
function spriteDraw(f){const d=f.d,AT=SPR.at[d.id];if(!AT)return false;const key=f.sk?(SPR.skin[f.sk.id]||null):"default";if(!key)return false;
 const im=SPR.img[d.id+"_"+key];if(!im)return false;if(!im.complete||!im.naturalWidth)return false;
 const[n,i]=sAnim(f,AT),A=AT[n],C=AT.cell,k=SPR.k[d.id];if(f.squash>0)f.squash--;
 g.save();g.translate(f.px===undefined?f.x:f.px+(f.x-f.px)*AF,f.py===undefined?f.y:f.py+(f.y-f.py)*AF);
 if(f.dodge>0||(f.inv>0&&frame%6<3))g.globalAlpha=.45;
 shadow(d);g.scale(f.face,1);g.imageSmoothingEnabled=false;g.drawImage(im,i*C,A[0]*C,C,C,-AT.ax*k,-AT.ay*k,C*k,C*k);g.restore();return true}
