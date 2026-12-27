// Mobile nav
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}

// Copy email
const copyBtn = document.getElementById('copyEmail');
const copyStatus = document.getElementById('copyStatus');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      copyStatus.textContent = 'Email copied: ' + email;
    } catch (e) {
      copyStatus.textContent = 'My email: ' + email;
    }
  });
}

// WhatsApp quick enquiry form
const waForm = document.getElementById('waForm');
if (waForm) {
  waForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const biz = document.getElementById('bizType').value;
    const need = document.getElementById('needType').value;
    const details = document.getElementById('details').value.trim();
    let message = 'Hi Abdulrhman, I have a ' + biz.toLowerCase() +
      ' and I need: ' + need.toLowerCase() + '.';
    if (details) message += ' Details: ' + details;
    window.open('https://wa.me/201023604423?text=' + encodeURIComponent(message), '_blank', 'noopener');
  });
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
