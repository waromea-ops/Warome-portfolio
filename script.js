// =========================
// 1. ANNÉE AUTOMATIQUE
// =========================

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();


// =========================
// 2. MENU MOBILE
// =========================

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("active");

  const isOpen = nav.classList.contains("active");

  menuBtn.setAttribute("aria-expanded", isOpen);
  menuBtn.textContent = isOpen ? "✕" : "☰";
});


// Fermer le menu après un clic sur un lien

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
    menuBtn.textContent = "☰";
    menuBtn.setAttribute("aria-expanded", "false");
  });
});


// =========================
// 3. ANIMATION AU SCROLL
// =========================

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      observer.unobserve(entry.target);
    }

  });

}, {
  threshold: 0.15
});

reveals.forEach(element => {
  observer.observe(element);
})