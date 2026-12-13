let blockSize = 25;
let rows = 20;
let cols = 20;
let board;
let context;

// snake head
let snakeX;
let snakeY;

// speed
let velocityX;
let velocityY;

// snake body
let snakeBody;

// food
let foodX;
let foodY;

// game state
let gameOver;
let score;
let best = +localStorage.getItem("snakeBest") || 0;
let canTurn = true;

window.onload = () => {
  board = document.querySelector("#board");
  board.height = rows * blockSize;
  board.width = cols * blockSize;
  context = board.getContext("2d"); // used for drawing on the board

  document.querySelector("#best").innerHTML = best;
  resetGame();
  document.addEventListener("keydown", changeDirection);
  setInterval(update, 1000 / 10);
};

function resetGame() {
  snakeX = blockSize * 5;
  snakeY = blockSize * 5;
  velocityX = 0;
  velocityY = 0;
  snakeBody = [];
  gameOver = false;
  score = 0;
  updateScore();
  placeFood();
}

function updateScore() {
  document.querySelector("#score").innerHTML = score;
  if (score > best) {
    best = score;
    localStorage.setItem("snakeBest", best);
    document.querySelector("#best").innerHTML = best;
  }
}

function placeFood() {
  do {
    foodX = Math.floor(Math.random() * cols) * blockSize;
    foodY = Math.floor(Math.random() * rows) * blockSize;
  } while (
    (foodX == snakeX && foodY == snakeY) ||
    snakeBody.some((part) => part[0] == foodX && part[1] == foodY)
  );
}

function drawBoard() {
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      context.fillStyle = (r + c) % 2 == 0 ? "#111" : "#161616";
      context.fillRect(c * blockSize, r * blockSize, blockSize, blockSize);
    }
  }
}

function drawMessage(title, line1, line2) {
  context.fillStyle = "rgba(0, 0, 0, 0.65)";
  context.fillRect(0, 0, board.width, board.height);
  context.textAlign = "center";
  context.fillStyle = "lime";
  context.font = "bold 40px 'Courier New'";
  context.fillText(title, board.width / 2, board.height / 2 - 20);
  context.fillStyle = "#fff";
  context.font = "18px 'Courier New'";
  context.fillText(line1, board.width / 2, board.height / 2 + 20);
  if (line2) context.fillText(line2, board.width / 2, board.height / 2 + 50);
}

function drawSnake() {
  context.fillStyle = "#2ecc40";
  for (let i = 0; i < snakeBody.length; i++) {
    context.fillRect(snakeBody[i][0] + 1, snakeBody[i][1] + 1, blockSize - 2, blockSize - 2);
  }

  context.fillStyle = "lime";
  context.fillRect(snakeX + 1, snakeY + 1, blockSize - 2, blockSize - 2);
}

function endGame(reason) {
  gameOver = true;
  drawSnake();
  drawMessage("Game Over", `${reason} · Score: ${score}`, "Press Space to play again");
}

function update() {
  if (gameOver) return;
  canTurn = true;
  drawBoard();

  context.fillStyle = "red";
  context.beginPath();
  context.arc(foodX + blockSize / 2, foodY + blockSize / 2, blockSize / 2 - 3, 0, Math.PI * 2);
  context.fill();

  if (snakeX == foodX && snakeY == foodY) {
    snakeBody.push([foodX, foodY]);
    score++;
    updateScore();
    placeFood();
  }

  for (let i = snakeBody.length - 1; i > 0; i--) {
    snakeBody[i] = snakeBody[i - 1];
  }

  if (snakeBody.length) {
    snakeBody[0] = [snakeX, snakeY];
  }

  snakeX += velocityX * blockSize;
  snakeY += velocityY * blockSize;

  // game over conditions
  if (
    snakeX < 0 ||
    snakeX >= cols * blockSize ||
    snakeY < 0 ||
    snakeY >= rows * blockSize
  ) {
    return endGame("You hit the wall");
  }

  for (let i = 0; i < snakeBody.length; i++) {
    if (snakeX == snakeBody[i][0] && snakeY == snakeBody[i][1]) {
      return endGame("You bit yourself");
    }
  }

  drawSnake();

  if (velocityX == 0 && velocityY == 0) {
    drawMessage("Snake", "Press an arrow key to start");
  }
}

function changeDirection(e) {
  const keys = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "KeyW", "KeyA", "KeyS", "KeyD", "Space"];
  if (keys.includes(e.code)) e.preventDefault();

  if (e.code == "Space") {
    if (gameOver) resetGame();
    return;
  }

  if (!canTurn || gameOver) return;
  const oldX = velocityX;
  const oldY = velocityY;

  if ((e.code == "ArrowUp" || e.code == "KeyW") && velocityY != 1) {
    velocityX = 0;
    velocityY = -1;
  } else if ((e.code == "ArrowDown" || e.code == "KeyS") && velocityY != -1) {
    velocityX = 0;
    velocityY = 1;
  } else if ((e.code == "ArrowLeft" || e.code == "KeyA") && velocityX != 1) {
    velocityX = -1;
    velocityY = 0;
  } else if ((e.code == "ArrowRight" || e.code == "KeyD") && velocityX != -1) {
    velocityX = 1;
    velocityY = 0;
  }

  if (oldX != velocityX || oldY != velocityY) canTurn = false;
}
