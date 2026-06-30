const cells = document.querySelectorAll("[data-cell]");
const statusMessage = document.getElementById("status");
const restartButton = document.getElementById("restartButton");

const winningCombinations = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

let gameBoard = Array(9).fill("");
let isGameActive = true;
let player = "X";
let computer = "O";

// Player clicks a square
function handleCellClick(event) {
  if (!isGameActive) return;

  const cell = event.target;
  const index = Array.from(cells).indexOf(cell);

  if (gameBoard[index] !== "") return;

  makeMove(index, player);

  if (checkGameOver(player)) return;

  updateStatusMessage("Computer's Turn");

  // Small delay so the bot feels natural
  setTimeout(computerMove, 500);
}

// Places X or O
function makeMove(index, mark) {
  gameBoard[index] = mark;
  cells[index].textContent = mark;
  cells[index].disabled = true;
  cells[index].classList.add(mark.toLowerCase());
}

// Computer AI
function computerMove() {
  if (!isGameActive) return;

  // 1. Try to win
  let move = findBestMove(computer);

  // 2. Block player
  if (move === -1) {
    move = findBestMove(player);
  }

  // 3. Otherwise choose random
  if (move === -1) {
    const empty = gameBoard
      .map((v, i) => v === "" ? i : null)
      .filter(v => v !== null);

    move = empty[Math.floor(Math.random() * empty.length)];
  }

  makeMove(move, computer);

  if (checkGameOver(computer)) return;

  updateStatusMessage("Your Turn");
}

// Finds a winning/blocking move
function findBestMove(mark) {
  for (const combo of winningCombinations) {
    const values = combo.map(i => gameBoard[i]);

    if (
      values.filter(v => v === mark).length === 2 &&
      values.includes("")
    ) {
      return combo[values.indexOf("")];
    }
  }

  return -1;
}

// Checks win or draw
function checkGameOver(mark) {

  for (const combo of winningCombinations) {

    if (
      combo.every(index => gameBoard[index] === mark)
    ) {

      combo.forEach(index => {
        cells[index].classList.add("winner");
      });

      updateStatusMessage(
        mark === player ? "You Win!" : "Computer Wins!"
      );

      isGameActive = false;

      cells.forEach(cell => cell.disabled = true);

      return true;
    }
  }

  if (gameBoard.every(cell => cell !== "")) {
    updateStatusMessage("It's a Draw!");
    isGameActive = false;
    return true;
  }

  return false;
}

// Restart
function restartGame() {

  gameBoard = Array(9).fill("");
  isGameActive = true;

  cells.forEach(cell => {
    cell.textContent = "";
    cell.disabled = false;
    cell.classList.remove("x","o","winner");
  });

  updateStatusMessage("Your Turn");
}

// Status animation
function updateStatusMessage(message) {
  statusMessage.textContent = message;
  statusMessage.classList.remove("updated");

  requestAnimationFrame(() => {
    statusMessage.classList.add("updated");
  });
}

cells.forEach(cell => {
  cell.addEventListener("click", handleCellClick);
});

restartButton.addEventListener("click", restartGame);

updateStatusMessage("Your Turn");