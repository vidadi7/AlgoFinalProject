function openGame(path) {
    window.location.href = path;
}

const rps = document.getElementById('rps');
if (rps) rps.onclick = () => openGame('../pages/rps.html');

const quiz = document.getElementById('quiz');
if (quiz) quiz.onclick = () => openGame('../pages/quiz.html');

const hangman = document.getElementById('hangman');
if (hangman) hangman.onclick = () => openGame('../pages/hangman.html');

const car = document.getElementById('car');
if (car) car.onclick = () => openGame('../pages/car.html');


const gamesData = [
    {
        title: "Rock Paper Scissors",
        image: "../images/rps.png",
        desc: "The classic game with a toxic-neon redesign. Choose your weapon, play against the computer, and win the cyber championship!",
        controls: "Select Rock, Paper, or Scissors, then click 'Play Round'."
    },
    {
        title: "Quiz Game",
        image: "../images/quiz.jpg",
        desc: "Challenge your brain with tech and web development questions. Choose the correct answer and prove you are a pro!",
        controls: "Click on one of the four answer choices."
    },
    {
        title: "Hangman",
        image: "../images/hangman.jpg",
        desc: "Guess the hidden word letter by letter before the neon noose is fully drawn. Test your vocabulary in a cyberpunk style!",
        controls: "Click letters on the virtual keyboard."
    },
    {
        title: "Futuristic Racing",
        image: "../images/car.jpg",
        desc: "Drive a futuristic neon car at insane speeds!",
        controls: "Left / Right buttons on screen."
    }
];

let currentIdx = 0;

const img = document.getElementById("game-img");
const title = document.getElementById("game-title");
const desc = document.getElementById("game-desc");
const control = document.getElementById("slider-controls");

const btnLeft = document.getElementById("slide-left");
const btnRight = document.getElementById("slide-right");

function updateSlider(index) {
    if (img && title && desc && control) {
        const game = gamesData[index];
        img.src = game.image;
        title.textContent = game.title;
        desc.textContent = game.desc;
        control.textContent = game.controls;
    }
}

btnLeft.addEventListener("click", () => {
    currentIdx--;
    if (currentIdx < 0) {
        currentIdx = gamesData.length - 1;
    }
    updateSlider(currentIdx);
});

btnRight.addEventListener("click", () => {
    currentIdx++;
    if (currentIdx >= gamesData.length) {
        currentIdx = 0;
    }
    updateSlider(currentIdx);
});







const board = document.getElementById('game-board');
const mines = document.getElementById('mines-count');
const restart = document.getElementById('restart-btn');

const size = 10;
const maxMines = 10;
let grid = [];


function createBoard() {
    board.innerHTML = "";
    grid = [];

    for (let i = 0; i < size; i++) {
        let rowItems = [];

        for (let c = 0; c < size; c++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');

            let cellObject = {
                element: cell,
                row: i,
                col: c,
                Mine: false,
                Clicked: false,
            };

            rowItems.push(cellObject);
            board.appendChild(cell);
        }
        grid.push(rowItems);
    }
}

function PlaceMines() {
    let placedMines = 0

    while (placedMines < maxMines) {
        let r = Math.floor(Math.random() * size)
        let c = Math.floor(Math.random() * size)
        if (i) {
            
        }
    }
}
createBoard()