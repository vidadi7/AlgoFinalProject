// Элементы интерфейса и игрового поля
const navLogo = document.getElementById('nav-logo');
const footerLogo = document.getElementById('footer-logo');
const board = document.getElementById('board');
const scoreText = document.getElementById('score');
const statusText = document.getElementById('status-text');
const restartBtn = document.getElementById('restart-btn');

// 1 — закрытая клетка, 2 — точка (+10 очков), 3 — флаг, 0 — пусто
const startMap = [
    [2, 2, 2, 2, 2, 2, 2, 2, 2, 3],
    [2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
    [2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
    [2, 2, 2, 2, 2, 2, 2, 2, 2, 2], 
    [2,2, 2, 2, 2, 2, 2, 2, 2, 2, 0],
];

let map = [];
let pacX = 9;
let pacY = 4;
let pacDir = 'pac-left';
let score = 0;
let dots = 0;
let gameOver = false;

navLogo.onclick = function () {
    window.location.href = '../pages/main.html';
};

footerLogo.onclick = function () {
    window.location.href = '../pages/main.html';
};

restartBtn.onclick = startGame;

// Сброс уровня и подсчёт всех точек
function startGame() {
    map = [];
    pacX = 9;
    pacY = 4;
    pacDir = 'pac-left';
    score = 0;
    dots = 0;
    gameOver = false;

    for (let y = 0; y < startMap.length; y++) {
        map[y] = [];
        for (let x = 0; x < startMap[y].length; x++) {
            map[y][x] = startMap[y][x];
            if (map[y][x] === 2) {
                dots++;
            }
        }
    }

    scoreText.textContent = score;
    statusText.textContent = '';
    statusText.className = 'status-text';

    drawBoard();
}

// Отрисовка сетки 10x5
function drawBoard() {
    board.innerHTML = '';

    for (let y = 0; y < map.length; y++) {
        for (let x = 0; x < map[y].length; x++) {
            const cell = document.createElement('div');
            cell.className = 'cell';

            if (x === pacX && y === pacY) {
                const pac = document.createElement('div');
                pac.className = 'pacman ' + pacDir;
                cell.appendChild(pac);
            } else if (map[y][x] === 2) {
                cell.classList.add('dot');
                cell.textContent = '•';
            } else if (map[y][x] === 3) {
                cell.classList.add('flag');
                cell.textContent = '⚑';
            }

            board.appendChild(cell);
        }
    }
}

// Ход персонажа, подбор точек и проверка победы на флаге
function movePacman(dx, dy, dirClass) {
    if (gameOver) return;

    pacDir = dirClass;
    const newX = pacX + dx;
    const newY = pacY + dy;

    if (newY < 0 || newY >= map.length || newX < 0 || newX >= map[0].length) {
        drawBoard();
        return;
    }

    if (map[newY][newX] === 1) {
        drawBoard();
        return;
    }

    pacX = newX;
    pacY = newY;

    if (map[pacY][pacX] === 2) {
        map[pacY][pacX] = 0;
        score += 10;
        dots--;
        scoreText.textContent = score;
    }

    if (map[pacY][pacX] === 3 && dots === 0) {
        gameOver = true;
        statusText.textContent = 'You win! Score: ' + score;
        statusText.className = 'status-text win';
    }

    drawBoard();
}
// Управление стрелками и WASD (учитываем оба регистра w/W, a/A, s/S, d/D)
document.onkeydown = function (e) {
    const key = e.key.toLowerCase();
    if (e.key === 'ArrowUp' || key === 'w') {
        e.preventDefault();
        movePacman(0, -1, 'pac-up');
    }
    if (e.key === 'ArrowDown' || key === 's') {
        e.preventDefault();
        movePacman(0, 1, 'pac-down');
    }
    if (e.key === 'ArrowLeft' || key === 'a') {
        e.preventDefault();
        movePacman(-1, 0, 'pac-left');
    }
    if (e.key === 'ArrowRight' || key === 'd') {
        e.preventDefault();
        movePacman(1, 0, 'pac-right');
    }
};

// Кнопки управления под полем
document.getElementById('btn-up').onclick = function () { movePacman(0, -1, 'pac-up'); };
document.getElementById('btn-down').onclick = function () { movePacman(0, 1, 'pac-down'); };
document.getElementById('btn-left').onclick = function () { movePacman(-1, 0, 'pac-left'); };
document.getElementById('btn-right').onclick = function () { movePacman(1, 0, 'pac-right'); };

startGame();

// Данные для слайдера описания игр
const gamesData = [
    {
        title: 'Rock Paper Scissors',
        image: '../images/rps.png',
        desc: 'The classic game with a toxic-neon redesign. Choose your weapon, play against the computer, and win the cyber championship!',
        controls: "Select Rock, Paper, or Scissors, then click 'Play Round'."
    },
    {
        title: 'Quiz Game',
        image: '../images/quiz.jpg',
        desc: 'Challenge your brain with tech and web development questions. Choose the correct answer and prove you are a pro!',
        controls: 'Click on one of the four answer choices.'
    },
    {
        title: 'Hangman',
        image: '../images/hangman.jpg',
        desc: 'Guess the hidden word letter by letter before the neon noose is fully drawn. Test your vocabulary in a cyberpunk style!',
        controls: 'Click letters on the virtual keyboard.'
    },
    {
        title: 'Pacman Game',
        image: '../images/pacman.png',
        desc: 'Collect all dots along the path and reach the flag.',
        controls: 'Arrow keys, WASD or buttons under the board.'
    }
];

let currentIdx = 3;
const img = document.getElementById('game-img');
const title = document.getElementById('game-title');
const desc = document.getElementById('game-desc');
const control = document.getElementById('game-controls');

function updateSlider(index) {
    const game = gamesData[index];
    img.src = game.image;
    img.alt = game.title;
    title.textContent = game.title;
    desc.textContent = game.desc;
    control.textContent = game.controls;
}

document.getElementById('slide-left').onclick = function () {
    currentIdx--;
    if (currentIdx < 0) {
        currentIdx = gamesData.length - 1;
    }
    updateSlider(currentIdx);
};

document.getElementById('slide-right').onclick = function () {
    currentIdx++;
    if (currentIdx >= gamesData.length) {
        currentIdx = 0;
    }
    updateSlider(currentIdx);
};