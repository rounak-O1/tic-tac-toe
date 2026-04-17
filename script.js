const board = document.getElementById("board");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");

let currentPlayer = "X";
let cells = Array(9).fill("");
let gameActive = true;

function createBoard() {
  board.innerHTML = "";

  cells.forEach((cell, index) => {
    const div = document.createElement("div");
    div.classList.add("cell");
    div.innerText = cell;

    div.addEventListener("click", () => makeMove(index));

    board.appendChild(div);
  });
}

function makeMove(index) {
  if (cells[index] !== "" || !gameActive) return;

  cells[index] = currentPlayer;
  checkWinner();

  currentPlayer = currentPlayer === "X" ? "O" : "X";

  createBoard();
}

function checkWinner() {
  const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  for (let pattern of winPatterns) {
    const [a, b, c] = pattern;

    if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {
      statusText.innerText = `${cells[a]} wins!`;
      gameActive = false;
      return;
    }
  }

  if (!cells.includes("")) {
    statusText.innerText = "It's a Draw!";
    gameActive = false;
  }
}

function resetGame() {
  cells = Array(9).fill("");
  currentPlayer = "X";
  gameActive = true;
  statusText.innerText = "";
  createBoard();
}

resetBtn.addEventListener("click", resetGame);

// Initialize game
createBoard();