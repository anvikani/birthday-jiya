let scene = 1;

function nextScene(){
document.getElementById("s"+scene).classList.remove("active");
scene++;
document.getElementById("s"+scene).classList.add("active");
}

/* Lights + Music */
function lightsOn(){
document.body.style.background="white";
document.body.style.color="black";
document.getElementById("song").play();
startHearts();
nextScene();
startTyping();
}

/* Typing Love Letter */
let text =
"Jiya...\n\n"+
"Before you, my world was only surviving.\n"+
"After you, my world started living.\n\n"+
"Your smile is my favorite place.\n"+
"Your voice is my favorite sound.\n"+
"Your heart is my safest home.\n\n"+
"You are not just my love,\n"+
"you are my forever.\n\n"+
"Happy Birthday My Beautiful Girl 🤍\n\n"+
"— Aniket";

let i=0;
function startTyping(){
if(i<text.length){
document.getElementById("typing").innerHTML+=text.charAt(i);
i++;
setTimeout(startTyping,60);
}
}

/* Hearts */
function startHearts(){
setInterval(()=>{
let h=document.createElement("div");
h.className="heart";
h.innerHTML="🤍";
h.style.left=Math.random()*100+"vw";
document.body.appendChild(h);
setTimeout(()=>h.remove(),6000);
},300);
}

/* Cake */
function cutCake(){
document.getElementById("finalText").innerText=
"Happy Birthday Jiya 🤍\n\n"+
"You are my today,\n"+
"my tomorrow,\n"+
"and every heartbeat in between.\n\n"+
"I love you endlessly.\n\n"+
"— Yours, Aniket";
}
