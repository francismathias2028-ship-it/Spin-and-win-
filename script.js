const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");

const prizes = [
"KSH 150",
"KSH 200",
"KSH 300",
"KSH 500",
"KSH 700",
"KSH 1000",
"KSH 2000",
"KSH 5000"
];

const colors = [
"#ff4d4d",
"#4d79ff",
"#33cc33",
"#ffcc00",
"#ff66cc",
"#00cccc",
"#ff884d",
"#9966ff"
];

const arc = Math.PI * 2 / prizes.length;

function drawWheel(){
for(let i=0;i<prizes.length;i++){

let angle = i * arc;

ctx.beginPath();
ctx.fillStyle = colors[i];
ctx.moveTo(160,160);
ctx.arc(160,160,160,angle,angle+arc);
ctx.fill();

ctx.save();
ctx.fillStyle="white";
ctx.translate(
160 + Math.cos(angle + arc/2)*100,
160 + Math.sin(angle + arc/2)*100
);
ctx.rotate(angle + arc/2);
ctx.fillText(prizes[i], -20,0);
ctx.restore();
}
}

drawWheel();

let spinning=false;

document.getElementById("spinBtn").onclick=function(){

if(spinning) return;

spinning=true;

let spinAngle = Math.floor(Math.random()*360)+720;

canvas.style.transition="transform 4s ease-out";
canvas.style.transform="rotate("+spinAngle+"deg)";

setTimeout(()=>{

let index = Math.floor(Math.random()*prizes.length);

document.getElementById("result").innerHTML =
"🎉 You Won: "+prizes[index];

spinning=false;

},4000);

}