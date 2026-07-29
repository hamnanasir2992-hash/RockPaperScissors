let images = document.querySelectorAll("img");
images.forEach((img)=>{
    img.addEventListener("mouseover", ()=>{
        img.classList.add("over");
    })
    img.addEventListener("mouseout", ()=>{
        img.classList.remove("over");
    })
})

let rock = document.querySelector("#rock");
let status = document.querySelector("#status");
let userCount = document.querySelector("#userCount");
userCount.innerText = 0;
let botCount = document.querySelector("#botCount");
botCount.innerText = 0;
let botSelects = ["rock", "paper", "scissors"];

function bot(botSelects){
    let index = Math.floor(Math.random() * botSelects.length);
    return botSelects[index];
}

rock.addEventListener("click", ()=>{
    botChoice = bot(botSelects); 
    if(botChoice === "rock"){
        status.innerText = "DRAW";
    }
    if(botChoice === "paper"){
        status.innerText = "You lost\npaper beats rock";
        ++botCount.innerText;
    }
    if(botChoice === "scissors"){
        status.innerText = "You won\nrock beats scissors";
        ++userCount.innerText;
    }
})

let paper = document.querySelector("#paper");
paper.addEventListener("click", ()=>{
    botChoice = bot(botSelects); 
    if(botChoice === "rock"){
        status.innerText = "You won\npaper beats rock";
        ++userCount.innerText;
    }
    if(botChoice === "paper"){
        status.innerText = "DRAW";
    }
    if(botChoice === "scissors"){
        status.innerText = "You lost\nscissors beat paper";
        ++botCount.innerText;
    }
})

let scissors = document.querySelector("#scissors");
scissors.addEventListener("click", ()=>{
    botChoice = bot(botSelects); 
    if(botChoice === "rock"){
        status.innerText = "You lost\nrock beats scissors";
        ++botCount.innerText;
    }
    if(botChoice === "paper"){
        status.innerText = "You won\nscissors beat paper";
        ++userCount.innerText;
    }
    if(botChoice === "scissors"){
        status.innerText = "DRAW";
    }
})