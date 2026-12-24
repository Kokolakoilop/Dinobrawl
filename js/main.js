/* Dino Brawl - Starts the game loop.
   Part of a set of classic scripts that share one global scope: keep the load order of index.html. */
let last=performance.now(),acc=0;(function loop(t){acc+=Math.min(100,t-last);last=t;while(acc>=16.67){step();acc-=16.67}draw();requestAnimationFrame(loop)})(last);
