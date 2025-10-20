const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
const inputContainer = document.getElementById("inputContainer");
const nameInput = document.getElementById("nameInput");
const submitBtn = document.getElementById("submitBtn");
const skipBtn = document.getElementById("skipBtn");
const message = document.getElementById("message");
const inputMsg = document.querySelector("#inp-msg")

let fireworks = [];
let animationRunning = false;

// Resize canvas
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// Random utility
function random(min, max) {
  return Math.random() * (max - min) + min;
}

// Particle class
class Particle {
  constructor(x, y, color, size, speedX, speedY) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.size = size;
    this.speedX = speedX;
    this.speedY = speedY;
    this.alpha = 1;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.alpha -= 0.015;
  }

  draw() {
    ctx.globalAlpha = this.alpha;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

// Create one firework burst
function createFirework(x, y) {
  const colors = ["#ff4b2b", "#ffcd3c", "#00c9a7", "#4facfe", "#f093fb"];
  const count = Math.floor(random(30, 80));
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = random(2, 6);
    const color = colors[Math.floor(Math.random() * colors.length)];
    fireworks.push(
      new Particle(
        x,
        y,
        color,
        random(2, 4),
        Math.cos(angle) * speed,
        Math.sin(angle) * speed
      )
    );
  }
}

// Animation loop
function animate() {
  if (!animationRunning) return;
  requestAnimationFrame(animate);
  ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  fireworks.forEach((p, index) => {
    if (p.alpha <= 0) {
      fireworks.splice(index, 1);
    } else {
      p.update();
      p.draw();
    }
  });
}

// Start fireworks
function startFireworks() {
  if (animationRunning) return;
  animationRunning = true;
  canvas.style.display = "block";

  setInterval(() => {
    const x = random(100, canvas.width - 100);
    const y = random(100, canvas.height / 2);
    createFirework(x, y);
  }, 700);

  animate();
}

// Button Events
submitBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  message.style.display="initial";
  message.textContent = name ? `🎆 Happy Diwali, ${name}! 🎉` : "🎇 Happy Diwali! 🎇";

  inputContainer.style.display = "none";
  inputMsg.style.display = "none";
  startFireworks();
});

skipBtn.addEventListener("click", () => {
    message.style.display="initial";
  message.textContent = "🎇 Happy Diwali! 🎇";
  inputContainer.style.display = "none";
  inputMsg.style.display = "none";
  startFireworks();
});
