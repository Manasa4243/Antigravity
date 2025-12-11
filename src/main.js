import './style.css'

document.addEventListener('DOMContentLoaded', () => {
  console.log("Portfolio loaded");

  // Mobile Menu Toggle
  const toggle = document.querySelector('.mobile-toggle');
  const navList = document.querySelector('.nav-list');

  if (toggle) {
    toggle.addEventListener('click', () => {
      navList.classList.toggle('open');
      const icon = toggle.querySelector('i');
      if (navList.classList.contains('open')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
      } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
    });
  }

  // Navbar Scroll effect
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.3)";
      header.style.background = "rgba(10, 15, 28, 0.95)";
    } else {
      header.style.boxShadow = "none";
      header.style.background = "rgba(10, 15, 28, 0.9)";
    }
  });

  // Dynamic Text Animation (Typing effect for role)
  // Optional: Enhance the static "Frontend Developer" with a typing effect
  const roleElement = document.querySelector('.role');
  const roles = ["MCA Graduate & Full Stack Developer", "Android Developer", "Quality Assurance"];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  // Simple typing effect function
  function type() {
    // Only start after initial animation
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      roleElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 50;
    } else {
      roleElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 150;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typeSpeed = 2000; // Pause at end
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
  }

  // Start typing effect after initial slide up (approx 1s delay)
  setTimeout(() => {
    // Override the static text to start typing
    roleElement.textContent = '';
    type();
  }, 1200);

});
