/* ======================================================
   Sachin D Raj — Portfolio Script
   Features: Custom bubble cursor | Typewriter | Scroll-reveal
             Sticky navbar | Active nav | Mobile menu | Contact form
   ====================================================== */

// ── Custom Bubble Cursor ──────────────────────────────────────────────
const dot   = document.getElementById('cursorDot');
const ring  = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  dot.style.left  = mx + 'px';
  dot.style.top   = my + 'px';
  spawnBubble(mx, my);
});

function lerp(a, b, t){ return a + (b - a) * t; }
function animRing(){
  rx = lerp(rx, mx, 0.14);
  ry = lerp(ry, my, 0.14);
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animRing);
}
animRing();

document.querySelectorAll('a,button,.opt-btn,.stag,.proj-card,.ach-card,.skill-cat').forEach(el => {
  el.addEventListener('mouseenter', () => ring.classList.add('grow'));
  el.addEventListener('mouseleave', () => ring.classList.remove('grow'));
});

let bubbleCount = 0;
function spawnBubble(x, y){
  bubbleCount++;
  if(bubbleCount % 4 !== 0) return; // throttle
  const b = document.createElement('div');
  b.className = 'cursor-bubble';
  const size = 8 + Math.random() * 16;
  const colors = ['rgba(255,107,0,.5)','rgba(124,58,237,.5)','rgba(255,255,255,.25)'];
  b.style.cssText = `width:${size}px;height:${size}px;left:${x - size/2}px;top:${y - size/2}px;background:${colors[Math.floor(Math.random()*3)]};`;
  document.body.appendChild(b);
  setTimeout(() => b.remove(), 800);
}

// ── Sticky Navbar + Active Section ───────────────────────────────────
const navbar    = document.getElementById('navbar');
const navLinks  = document.querySelectorAll('.nav-link');
const sections  = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // scroll class
  navbar.classList.toggle('scrolled', window.scrollY > 60);

  // active link
  let current = '';
  sections.forEach(sec => {
    if(window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
});

// ── Mobile Menu Toggle ────────────────────────────────────────────────
const navToggle  = document.getElementById('navToggle');
const navLinksEl = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinksEl.classList.toggle('open');
  const spans = navToggle.querySelectorAll('span');
  const isOpen = navLinksEl.classList.contains('open');
  spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px,5px)' : '';
  spans[1].style.opacity   = isOpen ? '0' : '1';
  spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px,-5px)' : '';
});

// Close on link click (mobile)
navLinksEl.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinksEl.classList.remove('open');
    navToggle.querySelectorAll('span').forEach(s => { s.style.transform=''; s.style.opacity='1'; });
  });
});

// ── Typewriter Effect ─────────────────────────────────────────────────
const words = ['Developer 💻','Problem Solver 🧠','IoT Enthusiast 📡','ML Explorer 🤖','Web Builder 🌐'];
let wIdx = 0, cIdx = 0, deleting = false;
const tw = document.getElementById('typewriter');

function typeLoop(){
  const word = words[wIdx];
  if(!deleting){
    tw.textContent = word.slice(0, ++cIdx);
    if(cIdx === word.length){ deleting = true; setTimeout(typeLoop, 1800); return; }
  } else {
    tw.textContent = word.slice(0, --cIdx);
    if(cIdx === 0){ deleting = false; wIdx = (wIdx + 1) % words.length; }
  }
  setTimeout(typeLoop, deleting ? 60 : 100);
}
typeLoop();

// ── Scroll Reveal ─────────────────────────────────────────────────────
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if(entry.isIntersecting){
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObs.observe(el));

// ── Contact Form ──────────────────────────────────────────────────────
const form    = document.getElementById('contactForm');
const success = document.getElementById('formSuccess');
const submitBtn = document.getElementById('formSubmit');

form.addEventListener('submit', e => {
  e.preventDefault();
  const name  = document.getElementById('fname').value.trim();
  const email = document.getElementById('femail').value.trim();
  const msg   = document.getElementById('fmessage').value.trim();

  if(!name || !email || !msg){ return; }

  submitBtn.textContent = 'Sending…';
  submitBtn.disabled = true;

  setTimeout(() => {
    form.reset();
    submitBtn.textContent = 'Send Message →';
    submitBtn.disabled = false;
    success.style.display = 'block';
    setTimeout(() => { success.style.display = 'none'; }, 4000);
  }, 1200);
});

// ── Smooth scroll for all anchor links ───────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if(target){
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
