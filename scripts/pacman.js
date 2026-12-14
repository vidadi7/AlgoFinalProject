const leftbtn = document.querySelector("#left")
const rightbtn = document.querySelector("#right")
const pacman = document.getElementById("pacman")
const status = document.getElementById("status")

let count = 0
let mesafe = 1200

function LeftBtn() {
    if (count <= 0) {
        return
    }

    count -= 200
    pacman.style.transform = `translateX(${count}px)`
    status.innerHTML = `${mesafe - count}`
}

function Rightbtn() {
    if (count >= mesafe) {
        return
    }

    count += 200
    pacman.style.transform = `translateX(${count}px)`
    status.innerHTML = `${mesafe - count}`
}

rightbtn.addEventListener("click", Rightbtn)
leftbtn.addEventListener("click", LeftBtn)

function openGame(path) {
    window.location.href = path;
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