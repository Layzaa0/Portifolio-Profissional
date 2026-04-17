const hiddenElements = document.querySelectorAll('.hidden');

function revealOnScroll() {
  const trigger = window.innerHeight * 0.85;
  hiddenElements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < trigger) {
      el.classList.add('show');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

const navToggle = document.getElementById('nav-toggle');
const navLinks = document.querySelectorAll('.main-nav .nav-link');

navToggle.addEventListener('click', () => {
  const isOpen = document.body.classList.toggle('nav-open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    document.body.classList.remove('nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Projeto Cards Interatividade
const projectCards = document.querySelectorAll('.project-card:not(.project-empty)');

console.log('Total de cards encontrados:', projectCards.length);

projectCards.forEach((card, index) => {
  console.log(`Card ${index} inicializado`);
  
  card.addEventListener('click', (e) => {
    e.stopPropagation();
    console.log('Card clicado:', index);
    
    // Remove active de outros cards
    projectCards.forEach(c => c.classList.remove('active'));
    
    // Adiciona active ao card clicado
    card.classList.add('active');
  });
});