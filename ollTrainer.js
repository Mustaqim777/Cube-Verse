let body = document.querySelector("body");
let time = document.querySelector(".time");
let record = document.querySelector(".history");
let currentTimeDisplay = document.querySelector("#currentTime"); // Renamed for clarity
let bestTimeDisplay = document.querySelector("#bestTime");
let algo = document.querySelector("#algo");
let solvesDisplay = document.querySelector("#solves"); // Renamed for clarity
let icon = document.querySelector("i");
let number = 0;

// --- New Variables for Data Tracking ---
let solveHistory = []; // Array to store all solve times (as numbers)
let bestTime = Infinity; // Initialize bestTime to Infinity
let avgTime = 0;
const USER_ID = 1; // Placeholder: Replace with a dynamically loaded ID if needed
// --- End New Variables ---


let algorithms = ["U2 R' U2 L F' U2 L F R' D2 B2 U L2 U R2 B2 L2 D L2 D F2",
    "U' B L U2 L' F' L' B L' F' L2 D' F2 U R2 F2 D' L2 D2 F2",
    "U' B L2 F' L' U2 F L' B' U F2 U B2 D B2 R2 B2 D2 L2 D B2",
    "U2 R' F2 L F U2 L' F R U' L2 U' R2 D' R2 B2 R2 D2 F2 D' R2",
    "U L R' F' L' B' R2 B R' U2 R2 U F2 U2 R2 U' F2 R2 U F2",
    "U B' R B' R2 U' F R' F U' L2 D' L2 U B2 F2 U R2 B2 U' R2",
    "U F R B U B' U R' U2 F U F2 U L2 D2 B2 D B2 D L2",
    "U L R' F2 U2 F' L R U2 B2 D' B2 D R2 D' F2 U L2 U' R2",
    "B2 U L' R2 F' L2 F L U B2 R2 F2 U B2 U' B2 R2 U2 F2 L2 F2",
    "U L2 F' L U2 L' U2 L' F L2 R2 B2 U B2 U' B2 R2 U2 F2 L2 F2",
    "U' R' U' F' U F R F2 U2 R2 B2 L2 D' L2 B2 R2 U F2",
    "U' B2 L2 B2 F' R' F2 R F' R2 U' F2 R2 U' B2 D' B2 U' R2 U' R2",
    "U' B U' L' B' U2 F2 D R' D B2 L2 B2 L2 D L2 D B2 L2 B2 F2",
    "B L' B' U B2 L D L' D' B2 U2 L2 U' L2 U' L2 U2 L2",
    "U L B L2 B' L U D' R2 D L2 D' R2 U' D L2",
    "U2 B2 U L' D B D' B' L U L2 F2 U' B2 R2 B2 F2 U2 D' B2",
    "U' F B L F2 L F B D2 R2 U L2 U' F2 D B2 D R2 D' L2 F2",
    "U2 B R D L2 B D2 R U' F U F2 U L2 D B2 D' L2 F2 D B2",
    "U L' U' B2 L B2 L2 U L B2 U F2 D2 L2 U' R2 U' B2 L2 D' R2",
    "U' R2 F D' B' R2 B' D F D' R2 D F2 U' B2 R2 B2 D B2 D' L2",
    "U2 B R2 B' L2 B R2 B D2 R2 D2 B2 U B2 D' R2 D B2 U2 L2",
    "L2 U L D' R2 D L D' L2 R2 D F2 U' F2 L2",
    "U2 F2 U R U' L2 U R U' F2 R2 B2 U' F2 U' L2 U L2 U' R2 D'",
    "U R U R2 U' R2 U R B2 U2 B2 R2 B2 U F2 U B2 U' F2 U R2",
    "U' B U2 B' U' B U' B U' B2 D B2 D' R2 U R2 B2",
    "U2 L U2 L' B' U B' R' U' R U' L2 U B2 U B2 L2 D' B2 D",
    "U R' F' L F' L' F2 R F2 U L2 U' L2 F2 D' L2 D L2",
    "U F R' F' U2 L' B2 L U' F2 U' R2 U' L2 R2 D L2 U F2",
    "U' R' L U2 L' U' F' U F R B2 R2 U B2 U R2 B2 U2 R2 B2",
    "U L F' L' R2 F R F2 R F' U' F2 R2 D' L2 U L2 F2 D F2",
    "U2 L' U' B U L' D' B U' B' U' L2 F2 U' R2 F2 U2 L2 B2 U L2",
    "U B L' B L' U D2 R F2 R' D2 L2 U' L2 B2 U R2 D' F2 D R2",
    "U' R U R' U' B2 L2 D' B R' B F2 R2 U' B2 U L2 U' B2 F2 R2",
    "F' L2 D L' D' L' F U' B2 U B2 U B2 U B2 U' B2 U B2",
    "U' L F' L B L2 B D2 F U F2 D' F2 L2 F2 D2 R2 D F2",
    "R2 F D R U R' U' D' F U' F2 R2 U' B2 D' F2 D F2 B2",
    "U2 F R B' R B R2 F' U' F2 L2 R2 U R2 U' R2 D R2 D' L2 F2",
    "U2 B L R2 U L' U' R2 B U R2 U R2 U' R2 B2 R2 D B2 D' R2",
    "U R' U' R' U R B' R B U' B2 R2 F2 D B2 L2 B2 D' B2 F2",
    "U' B2 R D' B' D B R U F2 R2 U2 B2 U' R2 F2 D F2 R2 D L2",
    "U R2 F2 R' B U B' U' R B2 D B2 D' F2 D B2 D' B2 R2",
    "U' L D F R2 D2 L B2 D' B' D' R2 F2 U' R2 U R2 D' F2 L2",
    "U2 F U F R2 U D2 L B' L B2 L2 D' R2 D L2 D L2 F2 D F2",
    "U2 F D B2 D2 R' D R F D L2 U L2 U' F2 D F2 B2 D' F2",
    "U' R B2 R2 F R B2 R2 F L2 U' F2 R2 B2 D' B2",
    "U L2 B L F2 B' L' F2 L U2 R2 D' L2 D R2 U2 L2 U F2 U' L2",
    "U' L F2 R2 F L B2 L2 F L2 F2 U F2 U' B2 U L2 B2 D B2",
    "F2 R' F L F L' F2 R U' L2 R2 D L2 U' F2 L2 D' B2 D' L2",
    "U' L U' L2 U F' L2 F U' L U' F2 B2 D R2 D2 R2 D F2 B2",
    "B L2 B2 F R' F R' B U R2 U' L2 B2 F2 D L2 D' R2 B2",
    "U2 R B' L2 B U' L2 U B' R' U B2 D L2 D' B2 L2 U' B2",
    "U' R2 L F' R2 F R2 F' L D F2 D' B2 D F2 D' R2 B2 L2 F2",
    "U2 R2 F R' B' R' B R2 F U' R2 U' R2 U F2 U R2",
    "U2 R U B U' B' R U2 B2 U2 R2 U B2 U B2 L2 D F2 D' L2",
    "F R U R U R2 U2 F' U' F2 R2 D R2 D2 F2 U' F2 D F2",
    "U B2 U' R L2 F R2 F' R U B2 D' R2 U' B2 D' F2 D2 B2 R2",
    "U L U F U' F' L U B2 U' B2 L2 D' L2 F2 U L2 B2 R2 D2 B2"]
let logTime;
let startTime = null;
let interval = null;


let length;
let items = [];
let data = localStorage.getItem("ollSelected");
if (data) {
    items = JSON.parse(data);
}
length = items.length;

let numGen = () => {
    if (length == 0) {
        let randomNum = Math.floor(Math.random() * 57); // Max index is 56 (0-56 = 57 items)
        return randomNum;
    }
    let randomNum = Math.floor(Math.random() * length);
    return items[randomNum] - 1;
}

let changeAlgo = () => {
    return algo.innerText = algorithms[numGen()];
}

changeAlgo();


body.addEventListener('keydown', (event) => {
    if (event.key === ' ') {
        time.style.color = '#27ae60'
    }
})


body.addEventListener('keyup', (event) => {
    if (event.key === ' ') {
        if (!startTime) {
            // Start Timer Logic
            startTime = Date.now();
            time.style.color = '#27ae60'
            interval = setInterval(() => {
                let elapsedTime = ((Date.now() - startTime) / 1000).toFixed(2);
                time.innerText = (`${elapsedTime}`);
                logTime = elapsedTime;
            }, 100);
        } else {
            // Stop Timer Logic
            clearInterval(interval);
            let totalTime = ((Date.now() - startTime) / 1000).toFixed(2);
            let logsElement = document.createElement("p");
            time.style.color = '#000';
            logsElement.innerText = logTime;
            record.appendChild(logsElement);
            
            // Convert to number for calculations
            const currentSolveTime = parseFloat(logTime);

            // Update UI displays
            currentTimeDisplay.innerText = logTime;
            number++;
            solvesDisplay.innerText = `Solves : ${number} `;
            
            // Update history and stats
            solveHistory.push(currentSolveTime);
            
            // Calculate Best Time
            if (currentSolveTime < bestTime) {
                bestTime = currentSolveTime;
                bestTimeDisplay.innerText = bestTime.toFixed(2);
            }

            // Calculate Average Time (simple mean of all solves)
            const sum = solveHistory.reduce((a, b) => a + b, 0);
            avgTime = sum / solveHistory.length;
            // You might want an average display element here, e.g., an element with id="avgTimeDisplay"
            // Example: document.getElementById('avgTimeDisplay').innerText = avgTime.toFixed(2);


            // 🚀 API Call: Save the single solve data
            saveSolveData(
                currentSolveTime,
                algo.innerText // The scramble used
            );

            // Reset for next solve
            startTime = null;
            changeAlgo();
        }
    }
});


icon.addEventListener("click", () => {
    // Reset all stats
    currentTimeDisplay.innerText = '-';
    bestTime = Infinity;
    bestTimeDisplay.innerText = '-';
    number = 0;
    avgTime = 0;
    solveHistory = []; // Clear history
    
    icon.classList.toggle("animation");
    solvesDisplay.innerText = `Solves : ${number}`;
    
    let logs = record.querySelectorAll("p");
    logs.forEach(p => {
        p.remove();
    });
    time.innerText = "0.00";
});


// 💾 Function to save a single solve record
function saveSolveData(solveTime, scramble) {
    const dataToSend = {
        solve_time: solveTime, 
        scramble: scramble,
        user_id: USER_ID
    };

    fetch("save_solve_data.php", { // Note the change to 'save_solve_data.php' for clarity
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(dataToSend)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            console.log("Solve saved successfully:", solveTime);
        } else {
            console.error("Error saving solve:", data.message);
        }
    })
    .catch(error => {
        console.error("Network error during save:", error);
    });
}
saveSolveData()