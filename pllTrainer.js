let body = document.querySelector("body");
let time = document.querySelector(".time");
let record = document.querySelector(".history");
let currentTime = document.querySelector("#currentTime");
let bestTimeDisplay = document.querySelector("#bestTime");
let algo = document.querySelector("#algo");
let solves = document.querySelector("#solves");
let icon = document.querySelector("#icon");
let number = 0;
let sum = 0;
let algorithms = ["U2 F B D2 F B D2 F2 R2 D2 R2 B2 L2 U2 F2 L2",
"U2 L2 D' L2 B2 L2 D L R' B2 D2 F2 U2 L' R' F2 D2",
"U L2 U' B2 L2 B2 U L2 B2 U2 B2 L2 B2 U2 L2 B2 U2 L2",
"U' L R U2 L R' U' L2 U' L2 U' L2 U' L2 U' L2 F2 L2 F2",
"U' B F R2 B F' U' F2 D2 R2 U' L2 U' B2 R2 D2 L2 U' B2",
"F B' U2 F' B U2 L2 B2 U' B2 U2 L2 U B2 U2 B2 L2",
"F B' U2 F' B U2 L2 F2 U F2 U2 L2 U' F2 U2 F2 L2",
"U R L U2 R L U B2 U2 L2 D' L2 F2 D2 F2 U R2 U2 F2",
"U' F B U2 F' B U' R2 U L2 D' L2 U' F2 D L2 D' R2",
"B F U2 B F' U R2 U2 B2 R2 B2 U' L2 U' R2 U B2 L2",
"R L U2 R L U' D' F2 D F2 L2 U R2 U' L2 F2 U' L2",
"U2 F B D2 F B' D' L2 B2 D' L2 B2 U' F2 L2 R2 U L2 D'",
"U2 F B U2 F B' L2 R2 U' R2 U F2 U' R2 D F2 B2 R2 D'",
"U2 L R U2 L R F2 U L2 U' R2 U B2 R2 D B2 R2",
"F B U2 F B' U L2 B2 R2 B2 L2 D' F2 D R2 U' F2",
"U F B U2 F B' D' L2 U L2 B2 D F2 D' B2 D R2 F2 R2",
"U F B U2 F' B U L2 F2 D F2 D' R2 U B2 L2 F2 L2 D",
"R L U2 R L U D' F2 U' F2 D R2 D' F2 D L2",
"U L R U2 L R U B2 U' F2 U R2 U' F2 D L2 D' L2 R2",
"U R L U2 R L' U R2 F2 R2 L2 D F2 D' B2 D L2 B2",
"U L R B2 L R U L2 U' R2 B2 U' B2 U B2 L2 U' L2 B2"];
let logTime;
let bestTime = null;
let startTime = null;
let interval = null;




let length;
let items = [];
let data = localStorage.getItem("pllSelected");
if(data){
    items = JSON.parse(data);
}
length = items.length;
let numGen = ()=>{
    if(length == 0){
        let randomNum = Math.floor(Math.random()*20)
        return randomNum;  
    }
    let randomNum = Math.floor(Math.random()*length);
    let Case = items[randomNum];
    return items.indexOf(Case);
}


let changeAlgo = ()=>{
    return algo.innerText = algorithms[numGen()];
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
            time.style.color = '#000'
            logs.innerText = logTime;
            record.appendChild(logs);
            currentTime.innerText = logTime;
            startTime = null; 
            number++;
            solves.innerText = `Solves : ${number} `;
            changeAlgo();
            if (bestTimeDisplay.innerText === '-' || totalTime < bestTime) {
                bestTime = currentTime.innerText;
                bestTimeDisplay.innerHTML = `${bestTime}`;
            }
        }
    }
    
});


icon.addEventListener("click",()=>{
    icon.classList.toggle("animation");
    currentTime.innerText = '-';
    bestTime = null;
    bestTimeDisplay.innerText = '-';
    number = 0;
    solves.innerText = `Solves : ${number}`;
    let logs = record.querySelectorAll("p");
    logs.forEach(p=>{
        p.remove();
    });
    time.innerText = "0.00";
});