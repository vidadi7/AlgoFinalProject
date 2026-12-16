// База вопросов, вариантов ответа и правильных ответов для Quiz
const quizData = [
    {
        question: "Which HTML tag is the most appropriate for the main title of a web page?",
        options: ["<h1>", "<h6>", "<title>", "<header>"],
        correct: "1"
    },
    {
        question: "In CSS, how do you select an element with the id 'submit-btn'?",
        options: [".submit-btn", "#submit-btn", "btn:submit-btn", "*submit-btn"],
        correct: "2"
    },
    {
        question: "What does the src attribute in an <img> tag stand for?",
        options: ["Screen", "Search", "Source", "Style"],
        correct: "3"
    },
    {
        question: "Which CSS property is used to make the text bold?",
        options: ["font-weight", "text-decoration", "font-style", "bold: true"],
        correct: "1"
    },
    {
        question: "Which HTML element is used to group several options in a drop-down list?",
        options: ["<list>", "<input>", "<select>", "<group>"],
        correct: "3"
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["<!-- -->", "//", "#", "**"],
        correct: "2"
    },
    {
        question: "Which method would you use to find an element in the DOM by its ID?",
        options: ["document.querySelectorID()", "document.getElementByName()", "document.getElementById()", "window.find()"],
        correct: "3"
    },
    {
        question: "What is the correct way to write an arrow function?",
        options: ["const myFunc = function() => {}", "const myFunc = () -> {}", "const myFunc = () => {}", "function myFunc => {}"],
        correct: "3"
    },
    {
        question: "What will console.log(typeof '123') output?",
        options: ["'number'", "'string'", "'boolean'", "'undefined'"],
        correct: "2"
    },
    {
        question: "Which keyword is used to return a value from a function?",
        options: ["give", "send", "return", "break"],
        correct: "3"
    }
];

const questions = document.querySelector('.questions');
const answers = document.querySelector('.answers');
const checkBtn = document.querySelector('.check-btn');
const result = document.querySelector('.result');

let currentQuestion = 0;
let userChoice = null;
let score = 0;

// Отрисовка текущего вопроса и вариантов ответа
function Question() {
    const currentData = quizData[currentQuestion];

    questions.innerHTML = "<h2>" + (currentQuestion + 1) + ". " + currentData.question + "</h2>";
    answers.innerHTML = "";
    userChoice = null;
    result.textContent = "";

    for (let i = 0; i < currentData.options.length; i++) {
        const optionText = currentData.options[i];
        const val = (i + 1).toString();

        const label = document.createElement('label');
        label.className = 'answer';

        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'quiz';
        input.className = 'quiz-input';
        input.value = val;

        const span = document.createElement('span');
        span.textContent = (i + 1) + ") " + optionText;

        label.appendChild(input);
        label.appendChild(span);

        input.onchange = function () {
            userChoice = val;
        };

        answers.appendChild(label);
    }
}

// Проверка выбранного ответа, подсчёт очков и переход к следующему вопросу
checkBtn.onclick = function () {
    if (userChoice === null) {
        result.textContent = "Please select an answer!";
        result.style.color = "orange";
        return;
    }

    const correct = quizData[currentQuestion].correct;

    if (userChoice === correct) {
        result.textContent = "Correct! ✅";
        result.style.color = "#27ae60";
        score++;
    } else {
        result.textContent = "Wrong! ❌";
        result.style.color = "#c0392b";
    }

    setTimeout(function () {
        currentQuestion++;
        if (currentQuestion < quizData.length) {
            Question();
        } else {
            showFinal();
        }
    }, 1000);
};

// Итоговый результат квиза
function showFinal() {
    questions.innerHTML = "<h2>Quiz Finished!</h2>";
    answers.innerHTML = "<h3>Your result: " + score + " out of " + quizData.length + "</h3>";
    checkBtn.style.display = "none";

    if (score >= 5) {
        result.style.color = "green";
        result.textContent = "Good!";
    } else {
        result.style.color = "red";
        result.textContent = "Bad!";
    }
}

Question();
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
const imgElement = document.getElementById("game-img");
const titleElement = document.getElementById("game-title");
const descElement = document.getElementById("game-desc");
const controlsElement = document.getElementById("game-controls");
const btnLeft = document.getElementById("slide-left");
const btnRight = document.getElementById("slide-right");

function updateSlider(index) {
    const game = gamesData[index];
    imgElement.src = game.image;
    imgElement.alt = game.title;
    titleElement.textContent = game.title;
    descElement.textContent = game.desc;
    controlsElement.textContent = game.controls;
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