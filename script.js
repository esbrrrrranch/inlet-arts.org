// Inlet Arts — script.js

// Mobile menu toggle
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');

navToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

function closeMobile() {
  mobileMenu.classList.remove('open');
}

// Close mobile menu on outside click
document.addEventListener('click', (e) => {
  if (!navToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
    mobileMenu.classList.remove('open');
  }
});

// Programs dropdown toggle
const dropdown = document.querySelector('.nav-dropdown');
const dropdownTrigger = document.querySelector('.nav-dropdown-trigger');
if (dropdown && dropdownTrigger) {
  dropdownTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('open');
  });
  document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target)) {
      dropdown.classList.remove('open');
    }
  });
}

// Video facade — click to load YouTube iframe
const videoFacade = document.getElementById('videoFacade');
if (videoFacade) {
  videoFacade.addEventListener('click', () => {
    const iframe = videoFacade.querySelector('.video-iframe');
    iframe.src = iframe.dataset.src;
    videoFacade.classList.add('playing');
  });
}

// Highlight active nav link based on current page
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});
