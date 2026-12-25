const welcome = document.querySelector("#welcome");
const countdownScreen = document.querySelector("#countdownScreen");
const cakeScreen = document.querySelector("#cakeScreen");
const startButton = document.querySelector("#startButton");
const countdownNumber = document.querySelector("#countdownNumber");
const cakeWrap = document.querySelector("#cakeWrap");
const blowButton = document.querySelector("#blowButton");
const shakeButton = document.querySelector("#shakeButton");
const shakeHint = document.querySelector("#shakeHint");
const wishText = document.querySelector("#wishText");
const toMemoriesButton = document.querySelector("#toMemoriesButton");
const canvas = document.querySelector("#fireworks");
const ctx = canvas.getContext("2d");

let blownOut = false;
let shakeEnabled = false;
let lastShake = 0;
let particles = [];
let animationFrame;

function showScreen(screen) {
  [welcome, countdownScreen, cakeScreen].forEach((item) => item.classList.remove("active"));
  screen.classList.add("active");
}

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * ratio);
  canvas.height = Math.floor(window.innerHeight * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function launchFireworks() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  for (let burst = 0; burst < 5; burst++) {
    const x = width * (0.18 + Math.random() * 0.64);
    const y = height * (0.16 + Math.random() * 0.38);
    const hue = [202, 213, 333, 42][Math.floor(Math.random() * 4)];
    for (let i = 0; i < 48; i++) {
      const angle = (Math.PI * 2 * i) / 48;
      const speed = 1.2 + Math.random() * 3.2;
      particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        life: 55 + Math.random() * 25, maxLife: 80, hue, size: 1.5 + Math.random() * 2 });
    }
  }
  if (!animationFrame) animateFireworks();
}

function animateFireworks() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles = particles.filter((p) => p.life > 0);
  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.035;
    p.vx *= 0.992;
    p.life -= 1;
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = `hsl(${p.hue} 85% 70%)`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  if (particles.length) animationFrame = requestAnimationFrame(animateFireworks);
  else { cancelAnimationFrame(animationFrame); animationFrame = null; ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); }
}

function beginCountdown() {
  showScreen(countdownScreen);
  let count = 5;
  countdownNumber.textContent = count;
  countdownNumber.style.animation = "none";
  void countdownNumber.offsetWidth;
  countdownNumber.style.animation = "pop .85s ease both";

  const timer = setInterval(() => {
    count -= 1;
    if (count > 0) {
      countdownNumber.textContent = count;
      countdownNumber.style.animation = "none";
      void countdownNumber.offsetWidth;
      countdownNumber.style.animation = "pop .85s ease both";
    } else {
      clearInterval(timer);
      countdownNumber.textContent = "🎉";
      launchFireworks();
      setTimeout(() => {
        showScreen(cakeScreen);
        launchFireworks();
      }, 850);
    }
  }, 1000);
}

function blowOutCandles() {
  if (blownOut) return;
  blownOut = true;
  cakeWrap.classList.add("blown");
  wishText.textContent = "May all your wish come through\nHappy 21st Birthday finally legal alr ♡";
  blowButton.hidden = true;
  shakeButton.hidden = true;
  shakeHint.textContent = "Time to bring me go eat good foodies";
  toMemoriesButton.hidden = false;
  launchFireworks();
}

startButton.addEventListener("click", beginCountdown);
blowButton.addEventListener("click", blowOutCandles);


async function enableShake() {
  // iOS Safari requires motion permission to be requested from a user tap.
  if (typeof DeviceMotionEvent === "undefined") {
    shakeHint.textContent = "Shake detection isn't available here. Use the candle button instead.";
    return;
  }
  try {
    if (typeof DeviceMotionEvent.requestPermission === "function") {
      const permission = await DeviceMotionEvent.requestPermission();
      if (permission !== "granted") throw new Error("Motion permission not granted");
    }
    shakeEnabled = true;
    shakeButton.textContent = "Shake your phone! ♡";
    shakeHint.textContent = "Give your phone a gentle shake to blow out the candles.";
  } catch {
    shakeHint.textContent = "Motion access wasn't enabled. You can still use the button.";
  }
}

shakeButton.addEventListener("click", enableShake);
window.addEventListener("devicemotion", (event) => {
  if (!shakeEnabled || blownOut) return;
  const a = event.accelerationIncludingGravity;
  if (!a) return;
  const strength = Math.abs(a.x || 0) + Math.abs(a.y || 0) + Math.abs(a.z || 0);
  const now = Date.now();
  if (strength > 32 && now - lastShake > 1100) {
    lastShake = now;
    blowOutCandles();
  }
});
