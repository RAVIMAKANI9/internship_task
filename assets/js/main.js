// ==== Theme Toggle ====
const toggle = document.getElementById('themeToggle');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');

toggle?.addEventListener('change', () => {
  const newTheme = toggle.checked ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
});
if (localStorage.getItem('theme')) {
  document.documentElement.setAttribute('data-theme', localStorage.getItem('theme'));
  toggle.checked = localStorage.getItem('theme') === 'dark';
}

// ==== 3D Tilt (mouse / device) ====
document.querySelectorAll('.hero-card').forEach(card => {
  const inner = card.querySelector('.hero-card-inner');
  const onMove = (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rx = (x / rect.width) * 30;
    const ry = -(y / rect.height) * 30;
    inner.style.setProperty('--rx', `${rx}deg`);
    inner.style.setProperty('--ry', `${ry}deg`);
    card.classList.add('tilt');
  };
  const reset = () => {
    inner.style.setProperty('--rx', '0deg');
    inner.style.setProperty('--ry', '0deg');
    card.classList.remove('tilt');
  };
  card.addEventListener('mousemove', onMove);
  card.addEventListener('mouseleave', reset);

  // Mobile tilt
  if (window.DeviceOrientationEvent) {
    window.addEventListener('deviceorientation', (ev) => {
      const tiltX = (ev.gamma / 90) * 15;
      const tiltY = (ev.beta / 90) * 15;
      inner.style.setProperty('--rx', `${tiltX}deg`);
      inner.style.setProperty('--ry', `${tiltY}deg`);
    });
  }
});

// ==== Magnetic Buttons ====
document.querySelectorAll('.magnetic').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.setProperty('--mx', `${x}px`);
    btn.style.setProperty('--my', `${y}px`);
  });
});

// ==== Scroll Reveal ====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      if (entry.target.classList.contains('stroke-icon')) {
        entry.target.classList.add('active');
      }
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.reveal, .stroke-icon').forEach(el => observer.observe(el));

// ==== Confetti on Contact Submit ====
const contactForm = document.getElementById('contactForm');
contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (contactForm.checkValidity()) {
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });
    contactForm.reset();
  } else {
    contactForm.reportValidity();
  }
});

// ==== Navbar Scroll Effect ====
const nav = document.querySelector('.glass-nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});