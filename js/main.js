const body = document.body;
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const themeToggle = document.getElementById('themeToggle');
const scrollProgress = document.getElementById('scrollProgress');
const backToTop = document.getElementById('backToTop');
const year = document.getElementById('year');
const typewriter = document.getElementById('typewriter');
const counters = document.querySelectorAll('.counter');
const reveals = document.querySelectorAll('.reveal');
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const projectSearch = document.getElementById('projectSearch');
const modal = document.getElementById('projectModal');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalFeatures = document.getElementById('modalFeatures');
const modalTech = document.getElementById('modalTech');
const modalLink = document.getElementById('modalLink');
const modalTriggers = document.querySelectorAll('.modal-trigger');
const form = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');
const loader = document.querySelector('.page-loader');

const typewriterWords = [
  'RESTful APIs',
  'Clean Architecture',
  'Scalable Back-End Solutions',
  'SQL-Driven Applications',
  'Team-Based Delivery'
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let activeFilter = 'all';

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light') {
  body.classList.add('light-theme');
  themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
}

window.addEventListener('load', () => {
  setTimeout(() => loader.classList.add('hidden'), 300);
  revealOnScroll();
  animateCounters();
});

year.textContent = new Date().getFullYear();

function typeEffect() {
  const currentWord = typewriterWords[wordIndex];

  if (!isDeleting) {
    typewriter.textContent = currentWord.slice(0, charIndex + 1);
    charIndex += 1;

    if (charIndex === currentWord.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1200);
      return;
    }
  } else {
    typewriter.textContent = currentWord.slice(0, charIndex - 1);
    charIndex -= 1;

    if (charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % typewriterWords.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 45 : 85);
}

typeEffect();

navToggle?.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.classList.toggle('open', isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
  });
});

themeToggle?.addEventListener('click', () => {
  body.classList.toggle('light-theme');
  const isLight = body.classList.contains('light-theme');
  themeToggle.innerHTML = isLight
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-solid fa-moon"></i>';
  localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
});

function handleScroll() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;

  backToTop.classList.toggle('show', scrollTop > 550);
  updateActiveNav();
}

window.addEventListener('scroll', () => {
  handleScroll();
  revealOnScroll();
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

function updateActiveNav() {
  const sections = document.querySelectorAll('main section[id], header[id]');
  const scrollPosition = window.scrollY + 120;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${sectionId}`);
      });
    }
  });
}

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.88;

  reveals.forEach((item) => {
    const top = item.getBoundingClientRect().top;
    if (top < triggerBottom) {
      item.classList.add('revealed');
    }
  });
}

let countersAnimated = false;

function animateCounters() {
  if (countersAnimated) return;
  const aboutSection = document.getElementById('about');
  const rect = aboutSection.getBoundingClientRect();

  if (rect.top <= window.innerHeight * 0.8) {
    counters.forEach((counter) => {
      const target = Number(counter.dataset.target);
      const duration = 1400;
      const stepTime = Math.max(Math.floor(duration / target), 18);
      let current = 0;

      const timer = setInterval(() => {
        current += Math.ceil(target / 40);
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        counter.textContent = target === 6 ? `${current}+` : current;
      }, stepTime);
    });

    countersAnimated = true;
  }
}

window.addEventListener('scroll', animateCounters);

function applyProjectFilters() {
  const query = projectSearch.value.trim().toLowerCase();

  projectCards.forEach((card) => {
    const category = card.dataset.category;
    const searchable = card.dataset.search;
    const filterMatch = activeFilter === 'all' || category === activeFilter;
    const searchMatch = searchable.includes(query);
    card.classList.toggle('hidden', !(filterMatch && searchMatch));
  });
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    activeFilter = button.dataset.filter;
    applyProjectFilters();
  });
});

projectSearch.addEventListener('input', applyProjectFilters);

function openModal(trigger) {
  modalTitle.textContent = trigger.dataset.title;
  modalDescription.textContent = trigger.dataset.description;
  modalLink.href = trigger.dataset.link;
  modalFeatures.innerHTML = '';
  modalTech.innerHTML = '';

  trigger.dataset.features.split(',').forEach((feature) => {
    const tag = document.createElement('span');
    tag.textContent = feature.trim();
    modalFeatures.appendChild(tag);
  });

  trigger.dataset.tech.split(',').forEach((tech) => {
    const tag = document.createElement('span');
    tag.textContent = tech.trim();
    modalTech.appendChild(tag);
  });

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  body.style.overflow = '';
}

modalTriggers.forEach((trigger) => {
  trigger.addEventListener('click', () => openModal(trigger));
});

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('open')) {
    closeModal();
  }
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const hasEmptyField = [...formData.values()].some((value) => !String(value).trim());

  if (hasEmptyField) {
    formNote.textContent = 'Please complete all fields before sending your message.';
    return;
  }

  formNote.textContent = 'Thanks. This demo form is ready for integration. Please contact Ahmed by email, phone, LinkedIn, or GitHub.';
  form.reset();
});

handleScroll();
applyProjectFilters();
