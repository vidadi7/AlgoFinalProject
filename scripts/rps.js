const gameOptions = ["Rock", "Paper", "Scissors"];
let userScore = 0;
let computerScore = 0;
let userInput = -1;

const scoreText = document.querySelector(".score-text");
const player = document.querySelector("#player");
const computer = document.querySelector("#computer");

function makeChoice(choice) {
    userInput = choice;
    player.innerHTML = "Your choice: " + gameOptions[choice];

    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(function (btn) {
        btn.style.backgroundColor = 'white';
        btn.style.borderColor = '#bdc3c7';
    });

    event.target.style.backgroundColor = '#d1e7dd';
    event.target.style.borderColor = '#ff007f';

}

function playGame() {
    if (userInput === -1) {
        scoreText.innerHTML = "❌ Choose your weapon first!";
        return;
    }

    let computerChoice = Math.floor(Math.random() * 3);
    computer.innerHTML = "Computer choice: " + gameOptions[computerChoice];

    let result = "";


    if (userInput === computerChoice) {
        result = "It's a Draw! 🤝";
    }
    else if (
        (userInput === 0 && computerChoice === 2) ||
        (userInput === 1 && computerChoice === 0) ||
        (userInput === 2 && computerChoice === 1)
    ) {
        userScore = userScore + 1;
        result = "You Win this round! 🎉";
    }
    else {
        computerScore = computerScore + 1;
        result = "Computer wins this round! 🤖";
    }

    scoreText.innerHTML = result + "<br>Score: " + userScore + " - " + computerScore;

    if (userScore === 3 || computerScore === 3) {
        let finalWinner = "";

        if (userScore === 3) {
            finalWinner = "PLAYER";
        } else {
            finalWinner = "COMPUTER";
        }

        scoreText.innerHTML = "<b>GAME OVER!<br>Winner: " + finalWinner + "!</b>";

        resetGame();
    }
}

function resetGame() {
    userScore = 0;
    computerScore = 0;
    userInput = -1;
    player.innerHTML = "Your choice: —";
    computer.innerHTML = "Computer choice: —";

    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(function (btn) {
        btn.style.backgroundColor = 'white';
        btn.style.borderColor = '#bdc3c7';
    });
}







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
        image: "../images/pacman.jpg",
        desc: "Drive a futuristic neon pacman at insane speeds!",
        controls: "Left / Right buttons on screen."
    }
];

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
    title.textContent = game.title;
    desc.textContent = game.desc;
    control.textContent = game.controls;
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


function openGame(path) {
    window.location.href = path;
}
