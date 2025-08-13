/* Breakout 2D - Vanilla JS + Canvas
   High-DPI rendering, keyboard/mouse controls, pause, win/lose states.
*/

const canvas = document.getElementById("game");
const context = canvas.getContext("2d");

// High DPI setup
const devicePixelRatioSafe = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
function resizeCanvasToDisplaySize() {
  const cssWidth = canvas.clientWidth || canvas.width;
  const cssHeight = canvas.clientHeight || canvas.height;
  const newWidth = Math.floor(cssWidth * devicePixelRatioSafe);
  const newHeight = Math.floor(cssHeight * devicePixelRatioSafe);
  if (canvas.width !== newWidth || canvas.height !== newHeight) {
    canvas.width = newWidth;
    canvas.height = newHeight;
  }
}
resizeCanvasToDisplaySize();
window.addEventListener("resize", resizeCanvasToDisplaySize);

// Coordinate helper to work in logical space (reference 960x540)
const LOGICAL_WIDTH = 960;
const LOGICAL_HEIGHT = 540;
function toLogicalScale() {
  return {
    sx: canvas.width / LOGICAL_WIDTH,
    sy: canvas.height / LOGICAL_HEIGHT,
  };
}

function clearCanvas() {
  context.clearRect(0, 0, canvas.width, canvas.height);
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, Math.min(w, h) * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

// Input handling
const pressedKeys = new Set();
let mouseX = LOGICAL_WIDTH / 2;

window.addEventListener("keydown", (e) => {
  pressedKeys.add(e.key.toLowerCase());
  if (["ArrowLeft", "ArrowRight"].includes(e.key)) e.preventDefault();
});
window.addEventListener("keyup", (e) => {
  pressedKeys.delete(e.key.toLowerCase());
});

canvas.addEventListener("mousemove", (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = (e.clientX - rect.left) * (canvas.width / rect.width);
  const logicalX = x * (LOGICAL_WIDTH / canvas.width);
  mouseX = logicalX;
});

// Utility
function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function aabbIntersect(ax, ay, aw, ah, bx, by, bw, bh) {
  return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
}

// Entities
class Paddle {
  constructor() {
    this.width = 120;
    this.height = 16;
    this.positionX = LOGICAL_WIDTH / 2 - this.width / 2;
    this.positionY = LOGICAL_HEIGHT - 48;
    this.speedPixelsPerSecond = 600;
    this.color = "#9ad1ff";
  }

  update(deltaSeconds) {
    const left = pressedKeys.has("arrowleft") || pressedKeys.has("a");
    const right = pressedKeys.has("arrowright") || pressedKeys.has("d");

    let move = 0;
    if (left) move -= 1;
    if (right) move += 1;
    this.positionX += move * this.speedPixelsPerSecond * deltaSeconds;

    // Mouse steering assist
    const targetX = clamp(mouseX - this.width / 2, 0, LOGICAL_WIDTH - this.width);
    const blend = 0.12; // gentle follow
    this.positionX = this.positionX * (1 - blend) + targetX * blend;

    this.positionX = clamp(this.positionX, 0, LOGICAL_WIDTH - this.width);
  }

  draw(ctx, scale) {
    ctx.save();
    ctx.scale(scale.sx, scale.sy);
    ctx.shadowColor = "#0a3a5a";
    ctx.shadowBlur = 12;
    drawRoundedRect(ctx, this.positionX, this.positionY, this.width, this.height, 8);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.restore();
  }
}

class Ball {
  constructor() {
    this.radius = 8;
    this.reset();
  }

  reset(paddle) {
    this.positionX = (paddle?.positionX ?? LOGICAL_WIDTH / 2) + (paddle?.width ?? 0) / 2;
    this.positionY = (paddle?.positionY ?? LOGICAL_HEIGHT - 48) - 16;
    const angleDeg = 290 + Math.random() * 40; // mostly upwards
    const angleRad = (angleDeg * Math.PI) / 180;
    this.speedPixelsPerSecond = 360;
    this.velocityX = Math.cos(angleRad) * this.speedPixelsPerSecond;
    this.velocityY = Math.sin(angleRad) * this.speedPixelsPerSecond;
    this.color = "#ffd36f";
    this.stickyToPaddle = true; // start attached until launch
  }

  update(deltaSeconds, paddle, bricks, game) {
    if (this.stickyToPaddle) {
      this.positionX = paddle.positionX + paddle.width / 2;
      this.positionY = paddle.positionY - 12;
      if (pressedKeys.has(" ") || pressedKeys.has("enter")) {
        this.stickyToPaddle = false;
      }
      return;
    }

    this.positionX += this.velocityX * deltaSeconds;
    this.positionY += this.velocityY * deltaSeconds;

    // Walls
    if (this.positionX - this.radius < 0) {
      this.positionX = this.radius;
      this.velocityX = Math.abs(this.velocityX);
    } else if (this.positionX + this.radius > LOGICAL_WIDTH) {
      this.positionX = LOGICAL_WIDTH - this.radius;
      this.velocityX = -Math.abs(this.velocityX);
    }

    if (this.positionY - this.radius < 0) {
      this.positionY = this.radius;
      this.velocityY = Math.abs(this.velocityY);
    }

    // Bottom - lose life
    if (this.positionY - this.radius > LOGICAL_HEIGHT) {
      game.loseLife();
      this.stickyToPaddle = true;
      this.reset(paddle);
      return;
    }

    // Paddle collision
    const paddleRect = {
      x: paddle.positionX,
      y: paddle.positionY,
      w: paddle.width,
      h: paddle.height,
    };
    if (
      aabbIntersect(
        this.positionX - this.radius,
        this.positionY - this.radius,
        this.radius * 2,
        this.radius * 2,
        paddleRect.x,
        paddleRect.y,
        paddleRect.w,
        paddleRect.h
      ) && this.velocityY > 0
    ) {
      // Reflect Y and tweak X based on where it hits the paddle
      const hitPoint = (this.positionX - paddle.positionX) / paddle.width; // 0..1
      const angleDeg = 225 + hitPoint * 90; // 225..315 deg
      const angleRad = (angleDeg * Math.PI) / 180;
      const speed = Math.min(680, Math.hypot(this.velocityX, this.velocityY) * 1.04);
      this.velocityX = Math.cos(angleRad) * speed;
      this.velocityY = Math.sin(angleRad) * speed;
      this.positionY = paddle.positionY - this.radius - 0.1;
    }

    // Brick collisions
    for (const brick of bricks) {
      if (!brick.active) continue;
      if (
        aabbIntersect(
          this.positionX - this.radius,
          this.positionY - this.radius,
          this.radius * 2,
          this.radius * 2,
          brick.x,
          brick.y,
          brick.width,
          brick.height
        )
      ) {
        // Determine collision side using overlap depths
        const overlapLeft = this.positionX + this.radius - brick.x;
        const overlapRight = brick.x + brick.width - (this.positionX - this.radius);
        const overlapTop = this.positionY + this.radius - brick.y;
        const overlapBottom = brick.y + brick.height - (this.positionY - this.radius);
        const minOverlapX = Math.min(overlapLeft, overlapRight);
        const minOverlapY = Math.min(overlapTop, overlapBottom);

        if (minOverlapX < minOverlapY) {
          // Horizontal collision
          if (overlapLeft < overlapRight) {
            this.positionX = brick.x - this.radius - 0.1;
            this.velocityX = -Math.abs(this.velocityX);
          } else {
            this.positionX = brick.x + brick.width + this.radius + 0.1;
            this.velocityX = Math.abs(this.velocityX);
          }
        } else {
          // Vertical collision
          if (overlapTop < overlapBottom) {
            this.positionY = brick.y - this.radius - 0.1;
            this.velocityY = -Math.abs(this.velocityY);
          } else {
            this.positionY = brick.y + brick.height + this.radius + 0.1;
            this.velocityY = Math.abs(this.velocityY);
          }
        }

        brick.hit();
        game.addScore(10);
        break;
      }
    }
  }

  draw(ctx, scale) {
    ctx.save();
    ctx.scale(scale.sx, scale.sy);
    ctx.shadowColor = "#2b1f06";
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(this.positionX, this.positionY, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.restore();
  }
}

class Brick {
  constructor(x, y, width, height, tier) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.tier = tier; // higher tier = stronger
    this.health = 1 + tier;
    this.active = true;
    this.baseHue = 200 - tier * 35;
  }

  hit() {
    this.health -= 1;
    if (this.health <= 0) {
      this.active = false;
    }
  }

  draw(ctx, scale) {
    if (!this.active) return;
    ctx.save();
    ctx.scale(scale.sx, scale.sy);
    const hue = this.baseHue + (this.health - 1) * 10;
    ctx.fillStyle = `hsl(${hue} 80% 60% / 0.95)`;
    ctx.strokeStyle = `hsl(${hue} 70% 40% / 0.9)`;
    ctx.lineWidth = 2;

    drawRoundedRect(ctx, this.x, this.y, this.width, this.height, 6);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }
}

class LevelBuilder {
  static buildLevel(levelIndex) {
    const columns = 12;
    const rows = 7;
    const gutter = 8;
    const marginX = 32;
    const marginY = 64;
    const brickWidth = (LOGICAL_WIDTH - marginX * 2 - gutter * (columns - 1)) / columns;
    const brickHeight = 22;

    const bricks = [];
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < columns; col++) {
        const x = marginX + col * (brickWidth + gutter);
        const y = marginY + row * (brickHeight + gutter);
        const tier = Math.floor((row + levelIndex) % 3); // simple variation
        bricks.push(new Brick(x, y, brickWidth, brickHeight, tier));
      }
    }
    return bricks;
  }
}

class Game {
  constructor() {
    this.state = "title"; // title | playing | paused | gameover | victory
    this.score = 0;
    this.lives = 3;
    this.levelIndex = 0;

    this.paddle = new Paddle();
    this.ball = new Ball();
    this.bricks = LevelBuilder.buildLevel(this.levelIndex);

    this.lastTimestamp = 0;
    this.accumulator = 0;

    window.addEventListener("keydown", (e) => {
      const key = e.key.toLowerCase();
      if (key === "p") {
        if (this.state === "playing") this.state = "paused";
        else if (this.state === "paused") this.state = "playing";
      }
      if (key === "enter") {
        if (this.state === "title" || this.state === "gameover" || this.state === "victory") {
          this.resetGame();
          this.state = "playing";
          this.ball.stickyToPaddle = true;
        }
      }
    });
  }

  resetGame() {
    this.score = 0;
    this.lives = 3;
    this.levelIndex = 0;
    this.paddle = new Paddle();
    this.ball = new Ball();
    this.bricks = LevelBuilder.buildLevel(this.levelIndex);
  }

  addScore(amount) {
    this.score += amount;
    // Level complete?
    if (this.bricks.every((b) => !b.active)) {
      this.levelIndex += 1;
      if (this.levelIndex >= 3) {
        this.state = "victory";
      } else {
        this.bricks = LevelBuilder.buildLevel(this.levelIndex);
        this.ball.reset(this.paddle);
        this.ball.stickyToPaddle = true;
      }
    }
  }

  loseLife() {
    this.lives -= 1;
    if (this.lives <= 0) {
      this.state = "gameover";
    }
  }

  update(deltaSeconds) {
    if (this.state !== "playing") return;
    this.paddle.update(deltaSeconds);
    this.ball.update(deltaSeconds, this.paddle, this.bricks, this);
  }

  draw() {
    clearCanvas();
    const scale = toLogicalScale();

    // Background vignette grid
    this.drawBackdrop(scale);

    // Entities
    this.paddle.draw(context, scale);
    this.ball.draw(context, scale);
    for (const brick of this.bricks) brick.draw(context, scale);

    // UI
    this.drawHud(scale);
    this.drawStateOverlays(scale);
  }

  drawBackdrop(scale) {
    context.save();
    context.scale(scale.sx, scale.sy);

    // Soft gradient overlay
    const gradient = context.createLinearGradient(0, 0, 0, LOGICAL_HEIGHT);
    gradient.addColorStop(0, "rgba(28, 33, 41, 0.7)");
    gradient.addColorStop(1, "rgba(10, 12, 16, 0.7)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    // Subtle grid
    context.strokeStyle = "rgba(255,255,255,0.03)";
    context.lineWidth = 1;
    for (let x = 0; x < LOGICAL_WIDTH; x += 24) {
      context.beginPath();
      context.moveTo(x + 0.5, 0);
      context.lineTo(x + 0.5, LOGICAL_HEIGHT);
      context.stroke();
    }
    for (let y = 0; y < LOGICAL_HEIGHT; y += 24) {
      context.beginPath();
      context.moveTo(0, y + 0.5);
      context.lineTo(LOGICAL_WIDTH, y + 0.5);
      context.stroke();
    }

    context.restore();
  }

  drawHud(scale) {
    context.save();
    context.scale(scale.sx, scale.sy);
    context.fillStyle = "#e6e6e6";
    context.font = "18px ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto";
    context.textBaseline = "top";
    context.fillText(`Score: ${this.score}`, 16, 12);
    context.fillText(`Lives: ${this.lives}`, LOGICAL_WIDTH - 100, 12);
    context.fillText(`Level: ${this.levelIndex + 1}`, LOGICAL_WIDTH / 2 - 36, 12);
    context.restore();
  }

  drawStateOverlays(scale) {
    context.save();
    context.scale(scale.sx, scale.sy);
    context.textAlign = "center";
    context.fillStyle = "#ffffff";

    if (this.state === "title") {
      context.font = "bold 48px ui-sans-serif, system-ui";
      context.fillText("Breakout 2D", LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2 - 40);
      context.font = "20px ui-sans-serif, system-ui";
      context.fillText("Move: Arrow Keys / A,D / Mouse | Launch: Space/Enter | Pause: P", LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2 + 8);
      context.fillText("Press Enter to Start", LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2 + 48);
    } else if (this.state === "paused") {
      context.font = "bold 44px ui-sans-serif, system-ui";
      context.fillText("Paused", LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2);
      context.font = "18px ui-sans-serif, system-ui";
      context.fillText("Press P to resume", LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2 + 36);
    } else if (this.state === "gameover") {
      context.font = "bold 44px ui-sans-serif, system-ui";
      context.fillText("Game Over", LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2);
      context.font = "18px ui-sans-serif, system-ui";
      context.fillText("Press Enter to Restart", LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2 + 36);
    } else if (this.state === "victory") {
      context.font = "bold 44px ui-sans-serif, system-ui";
      context.fillText("You Win!", LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2);
      context.font = "18px ui-sans-serif, system-ui";
      context.fillText("Press Enter to Play Again", LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2 + 36);
    }

    context.restore();
  }
}

const game = new Game();

function gameLoop(timestampMs) {
  if (!game.lastTimestamp) game.lastTimestamp = timestampMs;
  const deltaMs = timestampMs - game.lastTimestamp;
  game.lastTimestamp = timestampMs;

  const deltaSeconds = Math.min(0.033, deltaMs / 1000); // cap delta for stability
  game.update(deltaSeconds);
  game.draw();

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);