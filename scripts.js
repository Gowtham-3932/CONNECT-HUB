/* ================================
   PARTICLE BACKGROUND ANIMATION
================================ */
const canvas = document.getElementById("particleCanvas");
let ctx = null;
if (canvas && canvas.getContext) {
  ctx = canvas.getContext("2d");
}

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let particles = [];
const PARTICLE_COUNT = 60;

if (canvas) {
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 3 + 1,
      dx: (Math.random() - 0.5) * 0.8,
      dy: (Math.random() - 0.5) * 0.8
    });
  }
}

function animateParticles() {
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(255,255,255,0.8)";

  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fill();

    p.x += p.dx;
    p.y += p.dy;

    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
  });

  requestAnimationFrame(animateParticles);
}
animateParticles();

/* ================================
   SCROLL REVEAL ANIMATION
================================ */
function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");
  reveals.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
}
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

/* ================================
   NAVBAR ACTIVE LINK
================================ */
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.forEach(l => l.classList.remove("active-link"));
    link.classList.add("active-link");
  });
});

/* ================================
   SMOOTH SCROLL (FOR # LINKS)
================================ */
navLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    const target = link.getAttribute("href");
    if (target.startsWith("#")) {
      e.preventDefault();
      document.querySelector(target).scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});

/* ================================
   BUTTON RIPPLE EFFECT
================================ */
document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", function (e) {
    const ripple = document.createElement("span");
    ripple.classList.add("ripple");
    this.appendChild(ripple);

    const rect = this.getBoundingClientRect();
    ripple.style.left = `${e.clientX - rect.left}px`;
    ripple.style.top = `${e.clientY - rect.top}px`;

    setTimeout(() => ripple.remove(), 600);
  });
});

/* ================================
   STATS COUNTER ANIMATION
================================ */
const counters = document.querySelectorAll(".stat h2");

counters.forEach(counter => {
  const target = parseInt(counter.innerText);
  let count = 0;
  const speed = 200;

  function updateCounter() {
    count += Math.ceil(target / speed);
    if (count < target) {
      counter.innerText = count + "+";
      requestAnimationFrame(updateCounter);
    } else {
      counter.innerText = target + "+";
    }
  }
  updateCounter();
});

/* ================================
   SCROLL TO TOP BUTTON
================================ */
const topBtn = document.createElement("button");
topBtn.innerText = "↑";
topBtn.style.cssText = `
  position: fixed;
  bottom: 30px;
  right: 30px;
  padding: 12px 16px;
  border-radius: 50%;
  border: none;
  background: #0077b5;
  color: white;
  cursor: pointer;
  display: none;
  z-index: 1000;
`;
document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {
  topBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ================================
   DARK / LIGHT MODE TOGGLE (persistent)
================================ */
const themeBtn = document.createElement("button");
themeBtn.className = 'theme-toggle';
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  document.body.classList.add('dark-mode');
  themeBtn.innerText = '☀️';
} else {
  themeBtn.innerText = '🌙';
}
themeBtn.style.cssText = `
  position: fixed;
  top: 20px;
  right: 20px;
  border: none;
  padding: 10px;
  border-radius: 50%;
  cursor: pointer;
  z-index: 1000;
  background: rgba(255,255,255,0.9);
`;
document.body.appendChild(themeBtn);

themeBtn.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark-mode');
  themeBtn.innerText = isDark ? '☀️' : '🌙';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

/* ================================
   LOGIN CHECK & LOGOUT (OPTIONAL)
================================ */
const logoutBtn = document.querySelector(".btn-login");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "index.html";
  });
}

// mark active nav link on load
navLinks.forEach(link => {
  const href = link.getAttribute('href');
  if (href === window.location.pathname.split('/').pop()) {
    link.classList.add('active-link');
  }
});

// protect non-public pages (require login)
const publicPages = ['index.html'];
const currentPage = window.location.pathname.split('/').pop();
if (!publicPages.includes(currentPage) && !localStorage.getItem('isLoggedIn')) {
  window.location.href = 'index.html';
}
