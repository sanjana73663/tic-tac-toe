const board = document.getElementById("board");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");
const pvpBtn = document.getElementById("pvp");
const aiBtn = document.getElementById("ai");

let cells = [];
let currentPlayer = "X";
let gameActive = true;
let vsAI = false;

const winConditions = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

/* Create Board */
function createBoard() {
  board.innerHTML = "";
  cells = [];
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.index = i;
    cell.addEventListener("click", handleClick);
    board.appendChild(cell);
    cells.push(cell);
  }
}

function handleClick(e) {
  const cell = e.target;
  const index = cell.dataset.index;

  if (cell.textContent !== "" || !gameActive) return;

  makeMove(cell, index, currentPlayer);

  if (checkWinner()) return;

  if (vsAI && currentPlayer === "O") {
    setTimeout(aiMove, 500);
  }
}

function makeMove(cell, index, player) {
  cell.textContent = player;
  if (checkWinner()) return;
  currentPlayer = player === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function checkWinner() {
  for (let condition of winConditions) {
    const [a,b,c] = condition;
    if (
      cells[a].textContent &&
      cells[a].textContent === cells[b].textContent &&
      cells[a].textContent === cells[c].textContent
    ) {
      cells[a].classList.add("winner");
      cells[b].classList.add("winner");
      cells[c].classList.add("winner");
      statusText.textContent = `🎉 Player ${cells[a].textContent} Wins!`;
      gameActive = false;
      return true;
    }
  }

  if ([...cells].every(cell => cell.textContent !== "")) {
    statusText.textContent = "It's a Draw!";
    gameActive = false;
    return true;
  }

  return false;
}

/* Simple AI (Random Move) */
function aiMove() {
  const emptyCells = cells.filter(cell => cell.textContent === "");
  if (emptyCells.length === 0) return;

  const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  makeMove(randomCell, randomCell.dataset.index, "O");
}

/* Restart */
restartBtn.addEventListener("click", () => {
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = "Player X's Turn";
  createBoard();
});

/* Mode Selection */
pvpBtn.addEventListener("click", () => {
  vsAI = false;
  restartBtn.click();
});

aiBtn.addEventListener("click", () => {
  vsAI = true;
  restartBtn.click();
});

/* Initialize */
createBoard();