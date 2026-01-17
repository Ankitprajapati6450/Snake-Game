// DOM ELEMENT SELECTION
// Game board jaha snake move karega
const board = document.querySelector(".board");
// Buttons and modals
const startButton = document.querySelector(".btn-start");
const modal = document.querySelector(".modal");
const startGameModal = document.querySelector(".start-game");
const endGameModal = document.querySelector(".end-game");
const restartButton = document.querySelector(".btn-restart");

// Score, highScore and time elements
const highScoreElement = document.querySelector("#high-score");
const scoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");

// GAME CONFIGURATION
// har ek block ka size
const blockHeight = 50;
const blockWidth = 50;

// Board me kitne rows and columns honge
const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

// Game loop and timer ke liye intervals
let intervalId = null;
let timerIntervalId = null;

// food ke initial position
let food = {x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };

// board ke saare blocks store krne ke liye
const blocks = [];

// starting position
let snake = [
    {
        x : 1, y : 3
    }
]

// initial direction
let direction = "right";

// score and timers
let highScore = localStorage.getItem("highScore") || 0;
let score = 0;
let time = `00-00`;

// high score ui me show hoga
highScoreElement.innerText = highScore;


// BOARD CREATION
// Grid ke block dynamically create honge
for(let row = 0; row < rows; row++) {
    for(let col = 0; col < cols; col++) {
        const block = document.createElement("div");
        block.classList.add("block");
        board.appendChild(block);
        // block.innerText = `${row}-${col}`;
        blocks[`${row}-${col}`] = block;
    }
}


// MAIN GAME RENDER FUNCTION
function render() {
    // Head ka next position yaha calculate hoga
    let head = null;

    // Food ko board pe show krna
    blocks[ `${food.x}-${food.y}` ].classList.add("food");

    // Direction ke hisab se new head position
    if(direction === "left") {
        head = {x :snake[0].x , y : snake[0].y - 1};
    } else if(direction === "right") {
        head = {x :snake[0].x , y : snake[0].y + 1};
    } else if (direction === "up") {
        head = {x :snake[0].x - 1, y : snake[0].y};
    } else if(direction === "down") {
        head = {x :snake[0].x + 1 , y : snake[0].y};
    }

    // WALL COLLISION LOGIC
    // Agar snake board ke bahar chali gayi -> Game Over
    if(head.x < 0 || head.y < 0 || head.x >= rows || head.y >= cols) {
        clearInterval(intervalId);
        modal.style.display = "flex";
        startGameModal.style.display = "none";
        endGameModal.style.display = "flex";
        return;
    }

    // FOOD CONSUME LOGIC
    if(head.x == food.x && head.y == food.y) {
        // Food ko board se remove karna
        blocks[ `${food.x}-${food.y}` ].classList.remove("food");
        // Naye food ko random jagah ko calculate krna
        food = {x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };
        // calculated random jagh pe food add krna 
        blocks[ `${food.x}-${food.y}` ].classList.add("food");
        // Snake me food ko add krna
        snake.unshift(head);

        // Score ke value ko update krna
        score += 10;
        scoreElement.innerText = score;

        // High score ko update krna
        if(score > highScore) {
            highScore = score;
            localStorage.setItem("highScore", highScore.toString());
        }
    }
    

    // PURANA SNAKE CLEAR KRNA
    snake.forEach(segment => {
        blocks[ `${segment.x}-${segment.y}` ].classList.remove("fill");
    })
    // Food ko snake me add krna
    snake.unshift(head);
    // Tail remove karo for snake movement
    snake.pop();
    // New sanke dra karna
    snake.forEach(segment => {
        blocks[ `${segment.x}-${segment.y}` ].classList.add("fill");
    })
}



// KEYBOARD DIRECTION CONTROLS
// Arrow keys ke help se direction ko change krna
addEventListener("keydown", (event) => {
    if(event.key == "ArrowUp") {
        direction = "up";
    } else if(event.key == "ArrowRight") {
        direction = "right";
    } else if (event.key == "ArrowLeft") {
        direction = "left";
    } else if(event.key == "ArrowDown") {
        direction = "down";
    }
});





// START BUTTON MODAL
startButton.addEventListener("click", () => {
    modal.style.display = "none";
    // Game loop start
    intervalId = setInterval(() => {
        render();
    },300);

    // Timer start
    timerIntervalId == setInterval(() => {
        let [min, sec] = time.split("-").map(Number);
        if(sec == 59) {
            min += 1;
            sec = 0;
        } else {
            sec += 1;
        }

        time = `${min}-${sec}`;
        timeElement.innerText = time;
    },1000) 
})

// RESTART GAME
restartButton.addEventListener("click", restartGame);
function restartGame() {
    // Food remove krna
    blocks[ `${food.x}-${food.y}` ].classList.remove("food");

    // Snake clear karo
    snake.forEach(segment => {
        blocks[ `${segment.x}-${segment.y}` ].classList.remove("fill");
    })

    // Value reset krna
    score = 0;
    time = `00-00`;
    scoreElement.innerText = score;
    timeElement.innerText = time;
    modal.style.display = "none";
    snake = [ { x: 2 , y: 3}];
    food = {x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };
    intervalId = setInterval(() => {
        render();
    },300);
}


