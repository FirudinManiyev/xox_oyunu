const boardElement = document.querySelector('.board');
const statusElement = document.querySelector('.status');

let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;

function createBoard() {
    boardElement.innerHTML = '';
    gameBoard.forEach((cell, index) => {
        const cellElement = document.createElement('div');
        cellElement.classList.add('cell');
        cellElement.dataset.index = index;
        cellElement.addEventListener('click', handleCellClick);
        cellElement.textContent = cell;
        boardElement.appendChild(cellElement);
    });
}

function handleCellClick(e) {
    const index = e.target.dataset.index;
    if (gameBoard[index] !== '' || !gameActive) return;

    gameBoard[index] = currentPlayer;
    e.target.textContent = currentPlayer;
    e.target.classList.add('clicked');

    if (checkWinner()) {
        statusElement.textContent = `Qalib: ${currentPlayer}`;
        gameActive = false;
        highlightWinner(checkWinner());
    } else if (gameBoard.every(cell => cell !== '')) {
        statusElement.textContent = 'Heç-heçə!';
        gameActive = false;
    } else {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        statusElement.textContent = `Növbə: ${currentPlayer}`;
    }
}

function checkWinner() {
    const winningCombinations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    for (let combo of winningCombinations) {
        const [a, b, c] = combo;
        if (gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]) {
            return combo;
        }
    }
    return null;
}

function highlightWinner(combo) {
    combo.forEach(index => {
        document.querySelectorAll('.cell')[index].classList.add('winner');
    });
}

function restartGame() {
    currentPlayer = 'X';
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    statusElement.textContent = `Oyun başlayır: ${currentPlayer}`;
    createBoard();
}

createBoard();