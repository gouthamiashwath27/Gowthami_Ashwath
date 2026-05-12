/* ===========================
   script.js — Portfolio Logic
   Gowthami Ashwath
   =========================== */

// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

// ── HAMBURGER MENU ──
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ── ROLE TYPER ──
const roles = [
  'Security Analyst',
  'SOC Specialist',
  'Blue Team Defender',
  'Vuln Assessment Pro',
];
let roleIdx    = 0;
let charIdx    = 0;
let isDeleting = false;
const roleEl   = document.getElementById('roleTyper');

function typeRole() {
  const current = roles[roleIdx];
  if (isDeleting) {
    roleEl.textContent = current.substring(0, charIdx - 1);
    charIdx--;
  } else {
    roleEl.textContent = current.substring(0, charIdx + 1);
    charIdx++;
  }

  let speed = isDeleting ? 55 : 95;

  if (!isDeleting && charIdx === current.length) {
    speed      = 2200;
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    roleIdx    = (roleIdx + 1) % roles.length;
    speed      = 420;
  }

  setTimeout(typeRole, speed);
}
typeRole();

// ── SCROLL REVEAL ──
const revealEls = document.querySelectorAll('.reveal');
const observer  = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const siblings = [...entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')];
        const idx      = siblings.indexOf(entry.target);
        const delay    = Math.min(idx * 80, 360);
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
);
revealEls.forEach(el => observer.observe(el));

// ── ACTIVE NAV LINK ──
const sections = document.querySelectorAll('section[id]');
const navAs    = document.querySelectorAll('.nav-links a:not(.nav-cta)');

function updateActiveNav() {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 140) current = sec.getAttribute('id');
  });
  navAs.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--pink)' : '';
  });
}
window.addEventListener('scroll', updateActiveNav, { passive: true });

// ── CONTACT FORM – mailto fallback ──
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', function () {
    const btn     = form.querySelector('.form-submit');
    const origHTML = btn.innerHTML;
    btn.innerHTML  = 'Sending…';
    btn.disabled   = true;
    setTimeout(() => {
      btn.innerHTML = origHTML;
      btn.disabled  = false;
    }, 3500);
  });
}

// ── SMOOTH ANCHOR ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({
        top:      target.getBoundingClientRect().top + window.scrollY - 80,
        behavior: 'smooth',
      });
    }
  });
});

// ── CURSOR GLOW (desktop only) ──
if (window.matchMedia('(pointer: fine)').matches) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position:fixed; width:320px; height:320px; border-radius:50%;
    background:radial-gradient(circle, rgba(233,30,140,0.055) 0%, transparent 70%);
    pointer-events:none; z-index:9999;
    transform:translate(-50%,-50%);
    transition:opacity .35s; top:0; left:0;
  `;
  document.body.appendChild(glow);
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
}
