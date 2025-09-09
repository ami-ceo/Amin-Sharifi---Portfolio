// Update year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isExpanded));
    nav.classList.toggle('show');
  });
}

// Smooth scroll for anchor links
const anchorLinks = document.querySelectorAll('a[href^="#"]');
anchorLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (nav && nav.classList.contains('show')) {
        nav.classList.remove('show');
        navToggle?.setAttribute('aria-expanded', 'false');
      }
    }
  });
});

// Simple contact form validation (client-side only)
const form = document.getElementById('contactForm');
if (form) {
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');
  const success = document.getElementById('formSuccess');

  const validateEmail = (value) => /.+@.+\..+/.test(String(value).toLowerCase());

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    if (!nameInput.value.trim()) {
      nameError.textContent = 'Please enter your name';
      isValid = false;
    } else {
      nameError.textContent = '';
    }

    if (!validateEmail(emailInput.value)) {
      emailError.textContent = 'Please enter a valid email';
      isValid = false;
    } else {
      emailError.textContent = '';
    }

    if (!messageInput.value.trim()) {
      messageError.textContent = 'Please enter a message';
      isValid = false;
    } else {
      messageError.textContent = '';
    }

    if (isValid) {
      success.hidden = false;
      form.reset();
    }
  });
}

// Dynamic data rendering
const skills = [
  'HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Node.js',
  'Git', 'REST APIs', 'Responsive Design', 'Accessibility (a11y)'
];

const projects = [
  {
    title: 'Project One',
    description: 'Landing page with responsive layout and animations.',
    live: '#',
    code: '#',
    ariaLabel: 'Project One preview',
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop'
  },
  {
    title: 'Project Two',
    description: 'Dashboard UI with charts and dark mode.',
    live: '#',
    code: '#',
    ariaLabel: 'Project Two preview',
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1600&auto=format&fit=crop'
  },
  {
    title: 'Project Three',
    description: 'React app using API integration and state management.',
    live: '#',
    code: '#',
    ariaLabel: 'Project Three preview',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop'
  }
];

const skillsListEl = document.getElementById('skillsList');
if (skillsListEl) {
  skillsListEl.innerHTML = skills.map(skill => `<li class="chip">${skill}</li>`).join('');
}

const projectsGridEl = document.getElementById('projectsGrid');
if (projectsGridEl) {
  projectsGridEl.innerHTML = projects.map(p => `
    <article class="card">
      <div class="card-media" role="img" aria-label="${p.ariaLabel}">
        ${p.image ? `<img src="${p.image}" alt="${p.ariaLabel}">` : ''}
      </div>
      <div class="card-body">
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <div class="card-actions">
          <a class="btn small pill shine" href="${p.live}" target="_blank" rel="noopener" data-ripple="true">Live</a>
          <a class="btn small gradient-outline pill shine" href="${p.code}" target="_blank" rel="noopener" data-ripple="true">Code</a>
        </div>
      </div>
    </article>
  `).join('');
}

// Theme toggle with persistence
const THEME_KEY = 'preferred-theme';
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');

const applyTheme = (theme) => {
  if (theme === 'light') {
    root.classList.add('light');
    themeToggle && themeToggle.setAttribute('aria-pressed', 'true');
    if (themeToggle) themeToggle.textContent = '☀️';
  } else {
    root.classList.remove('light');
    themeToggle && themeToggle.setAttribute('aria-pressed', 'false');
    if (themeToggle) themeToggle.textContent = '🌙';
  }
};

// Initialize theme: localStorage -> system preference -> default dark
const storedTheme = localStorage.getItem(THEME_KEY);
if (storedTheme === 'light' || storedTheme === 'dark') {
  applyTheme(storedTheme);
} else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
  applyTheme('light');
} else {
  applyTheme('dark');
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isLight = root.classList.toggle('light');
    const nextTheme = isLight ? 'light' : 'dark';
    applyTheme(nextTheme);
    try { localStorage.setItem(THEME_KEY, nextTheme); } catch (e) {}
  });
}

// Scroll progress bar & back-to-top button
const progressEl = document.getElementById('scrollProgress');
const backToTop = document.getElementById('backToTop');

const updateScrollProgress = () => {
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
  if (progressEl) progressEl.style.width = progress + '%';
  if (backToTop) backToTop.style.visibility = scrollTop > 400 ? 'visible' : 'hidden';
};

window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', updateScrollProgress);
updateScrollProgress();

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Fake subscribe form handling
const subscribeForm = document.getElementById('subscribeForm');
const subscribeEmail = document.getElementById('subscribeEmail');
const subscribeMsg = document.getElementById('subscribeMsg');

const isValidEmail = (value) => /.+@.+\..+/.test(String(value).toLowerCase());

if (subscribeForm && subscribeEmail && subscribeMsg) {
  subscribeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = subscribeEmail.value.trim();
    if (!isValidEmail(email)) {
      subscribeMsg.textContent = 'Please enter a valid email.';
      subscribeMsg.style.color = '#ff6b6b';
      return;
    }
    subscribeMsg.textContent = 'Thanks! You are subscribed.';
    subscribeMsg.style.color = 'var(--accent)';
    subscribeEmail.value = '';
  });
}

// Ripple effect for buttons with [data-ripple]
const attachRipple = (rootEl) => {
  const targets = (rootEl || document).querySelectorAll('[data-ripple]');
  targets.forEach(btn => {
    if (btn.__hasRipple) return; // idempotent
    btn.addEventListener('click', (e) => {
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
    btn.__hasRipple = true;
  });
};
attachRipple();

// Magnetic hover for buttons with [data-magnet]
const attachMagnet = (rootEl) => {
  const targets = (rootEl || document).querySelectorAll('[data-magnet]');
  targets.forEach(btn => {
    if (btn.__hasMagnet) return;
    const strength = 18; // px
    const reset = () => { btn.style.transform = ''; };
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      const dx = (relX / (rect.width / 2)) * strength;
      const dy = (relY / (rect.height / 2)) * strength;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', reset);
    btn.__hasMagnet = true;
  });
};
attachMagnet();