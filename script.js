/* script.js
   Small JS to:
   - Toggle mobile menu
   - Smooth scrolling for in-page links
   - Set footer year
*/

document.addEventListener('DOMContentLoaded', function () {
  // Menu toggle
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav');

  menuToggle.addEventListener('click', function () {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open');
    // Animate hamburger to X
    menuToggle.classList.toggle('open');
  });

  // Close mobile nav when clicking a link
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A' && window.innerWidth < 800) {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded','false');
    }
  });

  // Smooth scrolling for all in-page anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = anchor.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({behavior: 'smooth', block: 'start'});
        }
      }
    });
  });
// script.js - basic interactivity

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav");

  // Toggle mobile nav
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", e => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
        nav.classList.remove("open");
      }
    });
  });

  // Dynamic year
  document.getElementById("year").textContent = new Date().getFullYear();
});
  // Footer year
  document.getElementById('year').textContent = new Date().getFullYear();
});