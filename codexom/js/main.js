// mobile menu toggle
const burger = document.getElementById('navBurger');
const mobileMenu = document.getElementById('mobileMenu');
if (burger && mobileMenu) {
  burger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });
}

// mark sections/cards for scroll reveal
document.querySelectorAll('.section__head, .about__text, .about__card, .skill-module, .project-card, .contact__inner').forEach((el) => {
  el.classList.add('reveal');
});

// IntersectionObserver-based reveal (lighter than GSAP for this, GSAP reserved for hero if needed)
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// staggered reveal for skill modules
document.querySelectorAll('.skill-module').forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.08}s`;
});
