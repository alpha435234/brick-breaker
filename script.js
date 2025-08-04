
let brickImage = new Image();
brickImage.src = "assets/brick.png";
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const livesEl = document.getElementById("lives");
const levelEl = document.getElementById("level");
const restartBtn = document.getElementById("restartBtn");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let paddle = {
  x: canvas.width / 2 - 60,
  y: canvas.height - 30,
  width: 120,
  height: 15,
  dx: 0,
  speed: 8
};

let ball = {
  x: canvas.width / 2,
  y: paddle.y - 10,
  radius: 8,
  dx: 4,
  dy: -4,
  speed: 5
};

let bricks = [];
let powerUps = [];
let score = 0,
  lives = 3,
  level = 1,
  isGameOver = false;
let brickRows = 5;
let brickCols = Math.floor(canvas.width / 80);
let brickWidth = 70,
  brickHeight = 20,
  padding = 10,
  offsetTop = 60,
  offsetLeft = 35;

function createBricks() {
  bricks = [];
  for (let r = 0; r < brickRows; r++) {
    for (let c = 0; c < brickCols; c++) {
      let x = offsetLeft + c * (brickWidth + padding);
      let y = offsetTop + r * (brickHeight + padding);
      bricks.push({ x, y, status: true });
    }
  }
}
function drawBricks() {
  bricks.forEach((brick) => {
    if (brick.status) {
      ctx.fillStyle = "#00f";
      ctx.fillRect(brick.x, brick.y, brickWidth, brickHeight);
    }
  });
}
function drawPaddle() {
  ctx.fillStyle = "#fff";
  ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);
}
function drawBall() {
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
  ctx.fillStyle = "#fff";
  ctx.fill();
  ctx.closePath();
}
function drawPowerUps() {
  powerUps.forEach((p) => {
    ctx.fillStyle = "#0f0";
    ctx.fillRect(p.x, p.y, p.width, p.height);
  });
}
function drawUI() {
  scoreEl.textContent = score;
  livesEl.textContent = lives;
  levelEl.textContent = level;
}
function movePaddle() {
  paddle.x += paddle.dx;
  if (paddle.x < 0) paddle.x = 0;
  if (paddle.x + paddle.width > canvas.width)
    paddle.x = canvas.width - paddle.width;
}
function moveBall() {
  ball.x += ball.dx;
  ball.y += ball.dy;

  if (ball.x + ball.radius > canvas.width || ball.x - ball.radius < 0)
    ball.dx *= -1;
  if (ball.y - ball.radius < 0) ball.dy *= -1;

  if (ball.y + ball.radius > canvas.height) {
    isGameOver = true;
  }

  if (
    ball.x > paddle.x &&
    ball.x < paddle.x + paddle.width &&
    ball.y + ball.radius > paddle.y &&
    ball.y - ball.radius < paddle.y + paddle.height
  ) {
    ball.dy *= -1;
  }

  bricks.forEach((b) => {
    if (
      b.status &&
      ball.x > b.x &&
      ball.x < b.x + brickWidth &&
      ball.y > b.y &&
      ball.y < b.y + brickHeight
    ) {
      b.status = false;
      ball.dy *= -1;
      score += 10;
      if (Math.random() < 0.01) spawnPowerUp(b.x + brickWidth / 2, b.y);
    }
  });
}
function spawnPowerUp(x, y) {
  powerUps.push({ x, y, width: 20, height: 20, type: "expand", dy: 2 });
}
function movePowerUps() {
  powerUps.forEach((p) => {
    p.y += p.dy;
    if (p.y > canvas.height) p.y = canvas.height + 100;
    if (
      p.x > paddle.x &&
      p.x < paddle.x + paddle.width &&
      p.y + p.height > paddle.y &&
      p.y < paddle.y + paddle.height
    ) {
      if (p.type === "expand") paddle.width += 40;
      p.y = canvas.height + 100;
    }
  });
}
function resetBall() {
  ball.x = canvas.width / 2;
  ball.y = paddle.y - 10;
  ball.dx = 4;
  ball.dy = -4;
}
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawBricks();
  drawPaddle();
  drawBall();
  drawPowerUps();
  drawUI();
}
function update() {
  if (!isGameOver) {
    movePaddle();
    moveBall();
    movePowerUps();
    draw();
    requestAnimationFrame(update);
  } else {
    ctx.fillStyle = "#fff";
    ctx.font = "36px Arial";
    ctx.fillText("Game Over", canvas.width / 2 - 100, canvas.height / 2);
  }
}
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") paddle.dx = -paddle.speed;
  if (e.key === "ArrowRight") paddle.dx = paddle.speed;
});
document.addEventListener("keyup", () => {
  paddle.dx = 0;
});
restartBtn.addEventListener("click", () => {
  score = 0;
  lives = 3;
  level = 1;
  paddle.width = 120;
  brickRows = 5;
  createBricks();
  resetBall();
  isGameOver = false;
  update();
});
createBricks();
update();
