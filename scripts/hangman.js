// Словарь слов и подсказок для игры Hangman
const wordList = [
    { word: "javascript", hint: "The language of the web" },
    { word: "browser", hint: "A software application for accessing websites" },
    { word: "database", hint: "A structured set of data held in a computer" },
    { word: "internet", hint: "A global network of computers" },
    { word: "software", hint: "Programs and other operating information used by a computer" },
    { word: "server", hint: "A computer that provides data to other computers" },
    { word: "algorithm", hint: "A set of rules or steps to be followed to solve a problem" },
    { word: "network", hint: "A group of two or more computer systems linked together" },
    { word: "keyboard", hint: "The device you use to type on a computer" },
    { word: "monitor", hint: "An output device that displays information in pictorial form" },
    { word: "macropad", hint: "A small keyboard with programmable keys" },
    { word: "mountain", hint: "A large natural elevation of the earth's surface" },
    { word: "ocean", hint: "A very large expanse of sea" },
    { word: "forest", hint: "A large area covered chiefly with trees and undergrowth" },
    { word: "island", hint: "A piece of land surrounded by water" },
    { word: "volcano", hint: "A mountain that can erupt with lava" },
    { word: "waterfall", hint: "A stream of water that falls from a height" },
    { word: "desert", hint: "A dry, sandy area with very little water" },
    { word: "apple", hint: "A round fruit that can be red, green, or yellow" },
    { word: "banana", hint: "A long curved fruit which grows in clusters" },
    { word: "pizza", hint: "Italian dish consisting of a flat base of dough with toppings" },
    { word: "chocolate", hint: "A sweet, usually brown, food made from roasted cacao seeds" },
    { word: "window", hint: "An opening in a wall or door that is fitted with glass" },
    { word: "mirror", hint: "A surface that reflects a clear image" },
    { word: "painting", hint: "A picture made using paint" },
    { word: "guitar", hint: "A musical instrument with six strings" },
    { word: "victory", hint: "An act of defeating an enemy or opponent in a competition" },
    { word: "mystery", hint: "Something that is difficult or impossible to understand" },
    { word: "treasure", hint: "A quantity of precious metals, gems, or valuable objects" },
    { word: "puzzle", hint: "A game or problem that tests a person's ingenuity" },
    { word: "shadow", hint: "A dark area or shape produced by an object blocking light" },
    { word: "adventure", hint: "An unusual and exciting experience" },
    { word: "galaxy", hint: "A system of millions or billions of stars" },
    { word: "universe", hint: "All existing matter and space considered as a whole" },
    { word: "rocket", hint: "A vehicle used to travel into space" },
    { word: "satellite", hint: "An artificial body placed in orbit round the earth" }
];

// Состояние раунда Hangman
let currentWord;
let mistakes = 0;
let guessedLetters = [];
const maxMistakes = 10;

const wordDisplay = document.querySelector("#word-display");
const hintText = document.querySelector("#hint-text");
const mistakeCount = document.querySelector("#mistake-count");
const keyboard = document.querySelector("#keyboard");
const gameOverArea = document.querySelector("#game-over");
const statusMessage = document.querySelector("#status-message");
const resetBtn = document.querySelector("#reset-btn");

// Запуск нового раунда: выбор слова, подсказки и сброс ошибок
function initGame() {
    mistakes = 0;
    guessedLetters = [];

    const randomIndex = Math.floor(Math.random() * wordList.length);
    const randomObj = wordList[randomIndex];

    currentWord = randomObj.word;
    hintText.textContent = randomObj.hint;
    mistakeCount.textContent = mistakes;
    gameOverArea.className = "game-over-hidden";

    const buttons = keyboard.querySelectorAll("button");
    buttons.forEach(function (btn) {
        btn.disabled = false;
    });

    renderWord();
}

// Отрисовка угаданных букв и пропусков ("_") + проверка победы
function renderWord() {
    let resultString = "";
    const lettersArray = currentWord.split("");

    lettersArray.forEach(function (letter) {
        if (guessedLetters.includes(letter)) {
            resultString = resultString + letter;
        } else {
            resultString = resultString + "_";
        }
    });

    wordDisplay.textContent = resultString;

    if (resultString.includes("_") === false) {
        finishGame(true);
    }
}

// Создание кнопок клавиатуры a-z и обработка нажатий букв
const alphabet = "abcdefghijklmnopqrstuvwxyz";
const alphabetArray = alphabet.split("");

alphabetArray.forEach(function (letter) {
    const btn = document.createElement("button");
    btn.innerText = letter;

    btn.onclick = function () {
        guessedLetters.push(letter);
        btn.disabled = true;

        if (currentWord.includes(letter)) {
            renderWord();
        } else {
            mistakes = mistakes + 1;
            mistakeCount.textContent = mistakes;
        }

        if (mistakes >= maxMistakes) {
            finishGame(false);
        }
    };

    keyboard.appendChild(btn);
});

// Завершение раунда и блокировка клавиатуры
function finishGame(victory) {
    if (victory === true) {
        statusMessage.textContent = "You Won! 🎉";
        statusMessage.style.color = "#27ae60";
    } else {
        statusMessage.textContent = "Lost! Word: " + currentWord;
        statusMessage.style.color = "#c0392b";
    }

    gameOverArea.className = "game-over-visible";

    const allButtons = keyboard.querySelectorAll("button");
    allButtons.forEach(function (btn) {
        btn.disabled = true;
    });
}

resetBtn.onclick = initGame;

initGame();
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

function openGame(path) {
    window.location.href = path;
}