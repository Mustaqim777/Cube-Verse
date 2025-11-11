let body = document.querySelector("body");
let time = document.querySelector(".time");
let record = document.querySelector(".history");
let currentTime = document.querySelector("#currentTime");
let bestTimeDisplay = document.querySelector("#bestTime");
let algo = document.querySelector("#algo");
let solves = document.querySelector("#solves");
let icon = document.querySelector("i");
let avg = document.querySelector("#average");
let number = 0;
let logTime;
let bestTime = null;
let startTime = null;
let interval = null;
let algorithm;
let average = null;
let sum = 0;


// changeAlgo();
let fMove = ["F ","F' ","F2 "];
let dMove = ["D' ","D ","D "];
let uMove = ["U2 ","U ","U' "];
let lMove = ["L' ","L2 ","L "];
let rMove = ["R ","R' ","R2 "];
let bMove = ["B2 ","B ","B' "];

let scramble="";
let num;



function randomNum(){
        num = Math.floor(Math.random()*3);
    return num;
}

function changeAlgo(){
    for(i=1;i<=4;i++){
    let number1 = randomNum();
    let number2 = randomNum();
    let number3 = randomNum();
    let number4 = randomNum();
    let number5 = randomNum();
    let number6 = randomNum();
    
    scramble += rMove[number1];
    scramble += uMove[number2];
    scramble += fMove[number3];
    scramble += dMove[number4];
    scramble += lMove[number5];
    scramble += bMove[number6];
    }
    algo.innerText = scramble;
    scramble = "";
}
changeAlgo();



body.addEventListener('keydown', (event) => {
    if(event.key === ' '){
        time.style.color = '#27ae60'
    }
})

body.addEventListener('keyup', (event) => {
    if (event.key === ' ') {
        if (!startTime) {
            startTime = Date.now();
            time.style.color = '#27ae60'
            interval = setInterval(() => {
                let elapsedTime = ((Date.now() - startTime) / 1000).toFixed(2);
                time.innerText=(`${elapsedTime}`);
                logTime = elapsedTime;
            }, 100);
        } else {
            clearInterval(interval);
            let totalTime = ((Date.now() - startTime) / 1000).toFixed(2);
            let logs = document.createElement("p");
            time.style.color = "#000"
            logs.innerText = logTime;
            record.appendChild(logs);
            currentTime.innerText = logTime;
            startTime = null; 
            number++;
            sum+=parseFloat(logTime);
            solves.innerText = `Solves : ${number} `;
            average=sum/number;
            average = Math.trunc(average*100)/100;
            avg.innerText = `Average : ${average}`;
            changeAlgo();
            if (bestTimeDisplay.innerText === '-' || totalTime < bestTime) {
                bestTime = currentTime.innerText;
                bestTimeDisplay.innerHTML = `${bestTime}`;
            }
        }
    }
    
});


icon.addEventListener("click",()=>{
    currentTime.innerText = '-';
    bestTime = null;
    bestTimeDisplay.innerText = '-';
    number = 0;
    avg.innerText = `average : 0.0`;
    solves.innerText = `Solves : ${number}`;
    icon.classList.toggle("animation");
    let logs = record.querySelectorAll("p");
    logs.forEach(p=>{
        p.remove();
    });
    time.innerText = "0.00";
    changeAlgo();
});

record.addEventListener("dblclick",(e)=>{
    if(e.target.tagName === "P"){
        e.target.remove();
    }
})