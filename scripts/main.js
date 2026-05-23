const rps = document.getElementById('rps');
const quiz = document.getElementById('quiz');
const hangman = document.getElementById('hangman');
const car = document.getElementById('car');

function openGame(path) {
    window.open(path, '_blank');
}

rps.onclick = function () {
    openGame('../pages/rps.html');
};

quiz.onclick = function () {
    openGame('../pages/quiz.html');
};

hangman.onclick = function () {
    openGame('../pages/hangman.html');
};

car.onclick = function () {
    openGame('../pages/car.html');
};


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
const imgElement = document.getElementById("game-img");
const titleElement = document.getElementById("game-title");
const descElement = document.getElementById("game-desc");
const controlsElement = document.getElementById("game-controls");

const btnLeft = document.getElementById("slide-left");
const btnRight = document.getElementById("slide-right");

function updateSlider(index) {
    const game = gamesData[index];
    imgElement.src = game.image;
    titleElement.textContent = game.title;
    descElement.textContent = game.desc;
    controlsElement.textContent = game.controls;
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