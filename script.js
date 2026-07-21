// ── Slider ──
let currentSlide = 0;
const slides = document.querySelectorAll('.slide-item');
const totalSlides = slides.length;
let autoSlideTimer;

function buildDots() {
  const dotsContainer = document.getElementById('slideDots');
  if (!dotsContainer) return;
  dotsContainer.innerHTML = '';
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToSlide(i);
    dotsContainer.appendChild(dot);
  }
}

function goToSlide(n) {
  slides[currentSlide].classList.remove('active');
  document.querySelectorAll('.dot')[currentSlide]?.classList.remove('active');
  currentSlide = (n + totalSlides) % totalSlides;
  slides[currentSlide].classList.add('active');
  document.querySelectorAll('.dot')[currentSlide]?.classList.add('active');
  const counter = document.getElementById('slideNum');
  if (counter) counter.textContent = currentSlide + 1;
}

function nextSlide() {
  clearInterval(autoSlideTimer);
  goToSlide(currentSlide + 1);
  startAutoSlide();
}

function prevSlide() {
  clearInterval(autoSlideTimer);
  goToSlide(currentSlide - 1);
  startAutoSlide();
}

function startAutoSlide() {
  autoSlideTimer = setInterval(() => goToSlide(currentSlide + 1), 3500);
}

if (slides.length > 0) {
  buildDots();
  startAutoSlide();
}

// ── Mobile Menu ──
let menuOpen = false;

function toggleMenu() {
  const nav = document.getElementById('mainNav');
  const btn = document.querySelector('.menu-btn');
  if (!nav) return;
  menuOpen = !menuOpen;
  nav.classList.toggle('open', menuOpen);
  if (btn) btn.textContent = menuOpen ? '✕ Close' : '☰ Menu';
}

document.addEventListener('click', function(e) {
  const nav = document.getElementById('mainNav');
  const btn = document.querySelector('.menu-btn');
  if (!nav || !btn) return;
  if (menuOpen && !nav.contains(e.target) && !btn.contains(e.target)) {
    menuOpen = false;
    nav.classList.remove('open');
    btn.textContent = '☰ Menu';
  }
});

// Close menu on nav link click (mobile)
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const nav = document.getElementById('mainNav');
    const btn = document.querySelector('.menu-btn');
    if (nav) nav.classList.remove('open');
    if (btn) btn.textContent = '☰ Menu';
    menuOpen = false;
  });
});

// ── Navigation ──
function goToHome() { window.location.href = 'index.html'; }

// ── Active nav ──
const page = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach(a => {
  a.classList.remove('active');
  if (a.getAttribute('href') === page) a.classList.add('active');
});

// ── Scroll animations ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.feature-card, .category-card, .why-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.3s';
  observer.observe(el);
});