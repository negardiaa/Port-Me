// Scrollspy for nav highlighting
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav a');
window.addEventListener('scroll', () => {
  let cur = '';
  sections.forEach(section => {
    const top = window.scrollY;
    const offset = section.offsetTop - 150;
    if (top >= offset) cur = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + cur) {
      link.classList.add('active');
    }
  });
});