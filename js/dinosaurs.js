/* Dino Brawl - The six dinosaurs: stats, attacks, special moves and weapon choices.
   Part of a set of classic scripts that share one global scope: keep the load order of index.html. */
const DINOS={
 rex:{id:"rex",name:"T-Rex",color:"#4caf50",belly:"#c5e1a5",speed:3.3,jump:-12.5,weight:1.35,w:52,h:66,
  light:{dmg:6,kb:4,range:60,dur:15,hit:[4,9]},heavy:{dmg:15,kb:8,range:84,dur:36,hit:[17,23]},
  sp:{dmg:4,kb:3,range:120,dur:44,hit:[10,14],roar:true,stun:70},spName:"Terrifying Roar",ws:[0,1]},
 raptor:{id:"raptor",name:"Velociraptor",color:"#ff7043",belly:"#ffe0b2",speed:5,jump:-13.6,weight:.8,w:38,h:50,
  light:{dmg:4,kb:3.2,range:50,dur:9,hit:[2,5]},heavy:{dmg:11,kb:6.5,range:64,dur:22,hit:[9,13]},
  sp:{dmg:2,kb:2.5,range:58,dur:34,hit:[4,28],multi:6,dash:6},spName:"Claw Flurry",ws:[2,3]},
 tri:{id:"tri",name:"Triceratops",color:"#42a5f5",belly:"#e1f5fe",speed:3.2,jump:-12,weight:1.5,w:54,h:50,light:{dmg:6,kb:3.5,range:58,dur:14,hit:[4,9]},heavy:{dmg:15,kb:8,range:66,dur:32,hit:[14,20]},sp:{dmg:14,kb:8,range:60,dur:34,hit:[6,26],dash:9},ws:[4,5],spName:"Horn Charge"},
 steg:{id:"steg",name:"Stegosaurus",color:"#ab47bc",belly:"#f3e5f5",speed:2.4,jump:-12,weight:1.35,w:56,h:50,light:{dmg:5,kb:3.5,range:56,dur:14,hit:[4,9]},heavy:{dmg:13,kb:8,range:78,dur:34,hit:[16,22]},sp:{dmg:9,kb:9,range:100,dur:36,hit:[10,14],roar:true},ws:[6,7],spName:"Tail Sweep"},
 ptero:{id:"ptero",name:"Pteranodon",color:"#ffb74d",belly:"#fff3e0",speed:4.4,jump:-13,weight:1.05,mj:4,w:40,h:46,light:{dmg:4,kb:3.2,range:54,dur:10,hit:[3,6]},heavy:{dmg:11,kb:7,range:64,dur:24,hit:[10,15]},sp:{dmg:13,kb:8,range:52,dur:34,hit:[4,30],dash:5,dive:true},ws:[8,9],spName:"Dive Bomb"},
 anky:{id:"anky",name:"Ankylosaurus",color:"#8d6e63",belly:"#d7ccc8",speed:2.4,jump:-11.5,weight:1.8,w:58,h:44,light:{dmg:6,kb:3,range:56,dur:15,hit:[5,9]},heavy:{dmg:13,kb:7,range:74,dur:34,hit:[16,22]},sp:{dmg:10,kb:6,range:105,dur:40,hit:[12,16],roar:true,stun:35},ws:[10,11],spName:"Ground Slam"}};
