let gameSeq=[];
let userSeq=[];

let btns=["green","red","yellow","purple"];


let started=false;
let level=0;

let h2=document.querySelector("h2");



document.addEventListener("keypress",function(){
    if(started==false){
        console.log("Game Started");
        started=true;

        levelUp();
    }
     
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}
function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`level ${level}`;

    let randIndex = Math.floor(Math.random() * btns.length);
    let randColor=btns[randIndex];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
};

function checkAns(currentIndex){
    // console.log("current level: ",level);
    let idx = currentIndex;
    if (userSeq[idx] === gameSeq[idx]) {
        if(userSeq.length===gameSeq.length){
            setTimeout(levelUp,1000);
        }
     } else {    
        h2.innerHTML=`Game Over! your score was <b>${level}</b>. <br>Press Any Key to start.`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="#ffffff";
        },200);
        reset();
     }
}

function btnPress(){
    // console.log(this);
    let btn=this;
    userFlash(btn);


let userColor = btn.getAttribute("id");
userSeq.push(userColor);
console.log(userSeq);

checkAns(userSeq.length - 1);
}

let allBtns=document.querySelectorAll(".btn");  
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    gameSeq=[];
    userSeq=[];
    started=false;
    level=0;
}