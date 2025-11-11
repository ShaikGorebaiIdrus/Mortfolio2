/* ------------------------------
   UI Interactions & Animations
--------------------------------*/

// Mobile nav toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
if (hamburger){
  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', String(isOpen));
    navLinks.classList.toggle('show');
  });
}

// Scroll progress bar
const progress = document.getElementById('scroll-progress');
function setProgress(){
  const h = document.documentElement;
  const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight);
  progress.style.transform = `scaleX(${scrolled})`;
}
document.addEventListener('scroll', setProgress);
setProgress();

// Reveal on scroll via IntersectionObserver
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.2 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Tilt effect for cards
function handleTilt(e){
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const rx = (y / rect.height - 0.5) * -8;
  const ry = (x / rect.width - 0.5) * 8;
  el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
}
function resetTilt(e){
  e.currentTarget.style.transform = '';
}
document.querySelectorAll('.tilt').forEach(el => {
  el.addEventListener('mousemove', handleTilt);
  el.addEventListener('mouseleave', resetTilt);
});

// Vertical timeline progress (fills line as you scroll)
const timeline = document.querySelector('.vline');
function setTimelineProgress(){
  if (!timeline) return;
  const rect = timeline.parentElement.getBoundingClientRect();
  const windowH = window.innerHeight;
  const total = rect.height;
  const visible = Math.min(windowH - Math.max(0, rect.top), total);
  const progress = Math.max(0, Math.min(1, visible / total));
  timeline.style.setProperty('--progress', (progress * 100) + '%');
}
document.addEventListener('scroll', setTimelineProgress);
window.addEventListener('resize', setTimelineProgress);
setTimelineProgress();

// Smooth scroll for internal links (enhanced)
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (!id || id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (navLinks.classList.contains('show')) {
      navLinks.classList.remove('show');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
});

// Current year in footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Prevent dummy form submission reload
const form = document.querySelector('.contact-form');
if (form){
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim() || 'there';
    alert(`Thanks, ${name}! Your message has been noted.`);
    form.reset();
  });
}
