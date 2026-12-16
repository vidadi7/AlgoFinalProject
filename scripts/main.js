// Карточки игр на главной странице
const bestGame = document.querySelector('.best_game');
const rps = document.getElementById('rps');
const quiz = document.getElementById('quiz');
const hangman = document.getElementById('hangman');
const pacman = document.getElementById('pacman');

// Переход на страницу выбранной игры
function openGame(path) {
    window.location.href = path;
}

if (bestGame) {
    bestGame.onclick = function () {
        openGame('../pages/minesweeper.html');
    };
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

pacman.onclick = function () {
    openGame('../pages/pacman.html');
};
// Данные для нижнего слайдера игр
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
        title: "Pacman Game",
        image: "../images/pacman.png",
        desc: "Collect all dots along the path and reach the flag.",
        controls: "Arrow keys, WASD or buttons under the board."
    }
];

// Переключение слайдов в нижнем блоке описания игр
let currentIdx = 0;
const img = document.getElementById("game-img");
const title = document.getElementById("game-title");
const desc = document.getElementById("game-desc");
const control = document.getElementById("game-controls");
const btnLeft = document.getElementById("slide-left");
const btnRight = document.getElementById("slide-right");

function updateSlider(index) {
    const game = gamesData[index];
    img.src = game.image;
    img.alt = game.title;
    title.textContent = game.title;
    desc.textContent = game.desc;
    control.textContent = game.controls;
}

btnLeft.onclick = function () {
    currentIdx--;
    if (currentIdx < 0) {
        currentIdx = gamesData.length - 1;
    }
    updateSlider(currentIdx);
};

btnRight.onclick = function () {
    currentIdx++;
    if (currentIdx >= gamesData.length) {
        currentIdx = 0;
    }
    updateSlider(currentIdx);
};