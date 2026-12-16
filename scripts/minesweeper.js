// Элементы интерфейса шапки, подвала и игрового поля Minesweeper
const navLogo = document.getElementById('nav-logo');
const footerLogo = document.getElementById('footer-logo');
const board = document.getElementById('board');
const timerText = document.getElementById('timer');
const statusText = document.getElementById('status-text');
const restartBtn = document.getElementById('restart-btn');

// Параметры поля 9x9 и количество мин
const size = 9;
const minesCount = 10;

// Состояние раунда и таймера
let cells = [];
let started = false;
let ended = false;
let opened = 0;
let time = 0;
let timerId = null;

navLogo.onclick = function () {
    window.location.href = '../pages/main.html';
};

footerLogo.onclick = function () {
    window.location.href = '../pages/main.html';
};

restartBtn.onclick = startGame;

// Сброс таймера, счётчиков и создание кнопок-ячеек поля 9x9
function startGame() {
    clearInterval(timerId);
    timerId = null;
    cells = [];
    started = false;
    ended = false;
    opened = 0;
    time = 0;

    timerText.textContent = '0';
    statusText.textContent = '';
    statusText.className = 'status-text';
    board.innerHTML = '';

    for (let r = 0; r < size; r++) {
        cells[r] = [];
        for (let c = 0; c < size; c++) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'cell';
            btn.onclick = function () {
                clickCell(r, c);
            };
            board.appendChild(btn);

            cells[r][c] = {
                mine: false,
                open: false,
                near: 0,
                btn: btn
            };
        }
    }
}

// Расстановка мин после первого хода и подсчёт соседних мин вокруг клеток
function addMines(firstR, firstC) {
    let left = minesCount;
    while (left > 0) {
        const r = Math.floor(Math.random() * size);
        const c = Math.floor(Math.random() * size);
        if (cells[r][c].mine) continue;
        // Безопасная зона 3x3 вокруг первого клика
        if (Math.abs(r - firstR) <= 1 && Math.abs(c - firstC) <= 1) continue;
        cells[r][c].mine = true;
        left--;
    }

    for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
            if (cells[r][c].mine) continue;
            let count = 0;
            for (let dr = -1; dr <= 1; dr++) {
                for (let dc = -1; dc <= 1; dc++) {
                    const nr = r + dr;
                    const nc = c + dc;
                    if (nr >= 0 && nr < size && nc >= 0 && nc < size && cells[nr][nc].mine) {
                        count++;
                    }
                }
            }
            cells[r][c].near = count;
        }
    }
}
// Обработка клика: запуск таймера, проверка подрыва на мине и проверка победы
function clickCell(r, c) {
    if (ended || cells[r][c].open) return;

    if (!started) {
        started = true;
        addMines(r, c);
        timerId = setInterval(function () {
            time++;
            timerText.textContent = time;
        }, 1000);
    }

    if (cells[r][c].mine) {
        ended = true;
        clearInterval(timerId);
        showMines();
        statusText.textContent = 'Game Over';
        statusText.className = 'status-text lose';
        return;
    }

    openCell(r, c);

    if (opened === size * size - minesCount) {
        ended = true;
        clearInterval(timerId);
        statusText.textContent = 'You win! ' + time + 's';
        statusText.className = 'status-text win';
    }
}

// Рекурсивное раскрытие пустых ячеек и вывод числа мин рядом
function openCell(r, c) {
    if (r < 0 || r >= size || c < 0 || c >= size) return;
    const cell = cells[r][c];
    if (cell.open || cell.mine) return;

    cell.open = true;
    cell.btn.classList.add('open');
    opened++;

    if (cell.near > 0) {
        cell.btn.textContent = cell.near;
        cell.btn.classList.add('n' + cell.near);
        return;
    }

    for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
            if (dr !== 0 || dc !== 0) {
                openCell(r + dr, c + dc);
            }
        }
    }
}

// Показ всех мин при проигрыше
function showMines() {
    for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
            if (cells[r][c].mine) {
                cells[r][c].btn.classList.add('open', 'mine');
                cells[r][c].btn.textContent = '*';
            }
        }
    }
}

startGame();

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