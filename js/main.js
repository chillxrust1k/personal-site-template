// Бургер-меню
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');
function toggleMenu(open) {
  burger.classList.toggle('open', open);
  nav.classList.toggle('open', open);
  document.body.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}
burger.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') { toggleMenu(false); closeLightbox(); } });

// Тёмная / светлая тема
const themeBtn = document.querySelector('.theme-toggle');
const setIcon = () => { themeBtn.textContent = document.documentElement.dataset.theme === 'dark' ? '☀️' : '🌙'; };
setIcon();
themeBtn.addEventListener('click', () => {
  const dark = document.documentElement.dataset.theme !== 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : '';
  setIcon();
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
});

// Шапка, полоса прогресса, кнопка «наверх»
const header = document.querySelector('.header');
const progress = document.querySelector('.progress');
const toTop = document.querySelector('.to-top');
function onScroll() {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - innerHeight;
  header.classList.toggle('scrolled', y > 10);
  progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
  toTop.classList.toggle('show', y > 400);
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();
toTop.addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); });

// Счётчики на главной
function countUp(el) {
  const target = +el.dataset.count;
  let n = 0;
  const step = () => { n++; el.textContent = n; if (n < target) setTimeout(step, 900 / target); };
  step();
}

// Появление блоков при прокрутке
const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      entry.target.querySelectorAll('[data-count]').forEach(countUp);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  items.forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 80 + 'ms';
    io.observe(el);
  });
} else {
  items.forEach(el => el.classList.add('visible'));
}

// Просмотр фото по клику
const lightbox = document.querySelector('.lightbox');
const lightboxImg = lightbox.querySelector('img');
function closeLightbox() { lightbox.hidden = true; }
document.querySelectorAll('.photo-card img').forEach(img => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.hidden = false;
  });
});
lightbox.addEventListener('click', e => { if (e.target !== lightboxImg) closeLightbox(); });
