const canvas=document.getElementById("gameCanvas"),ctx=canvas.getContext("2d");
const tile=20,map=[
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
[1,0,1,1,0,1,1,1,1,1,1,0,1,1,0,1],
[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
[1,1,1,0,1,1,1,1,1,1,1,0,1,1,1,1],
[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
[1,0,1,1,0,1,1,1,1,1,1,0,1,1,0,1],
[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]];
let pac={x:1,y:1,dx:0,dy:0},ghost={x:14,y:7};
document.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")pac.dx=-1,pac.dy=0;if(e.key==="ArrowRight")pac.dx=1,pac.dy=0;if(e.key==="ArrowUp")pac.dy=-1,pac.dx=0;if(e.key==="ArrowDown")pac.dy=1,pac.dx=0;});
function drawMap(){for(let r=0;r<map.length;r++)for(let c=0;c<map[r].length;c++){ctx.fillStyle=map[r][c]?"blue":"black";ctx.fillRect(c*tile,r*tile,tile,tile);if(map[r][c]===0)ctx.fillStyle="white",ctx.fillRect(c*tile+8,r*tile+8,4,4);}}
function draw(){ctx.clearRect(0,0,canvas.width,canvas.height);drawMap();ctx.fillStyle="yellow";ctx.beginPath();ctx.arc(pac.x*tile+10,pac.y*tile+10,10,0,Math.PI*2);ctx.fill();ctx.fillStyle="red";ctx.fillRect(ghost.x*tile+4,ghost.y*tile+4,12,12);}
function update(){if(map[pac.y+pac.dy]&&map[pac.y+pac.dy][pac.x+pac.dx]===0){pac.x+=pac.dx;pac.y+=pac.dy;}if(pac.x===ghost.x&&pac.y===ghost.y){alert("Game Over");location.reload();}}
setInterval(()=>{update();draw();},200);