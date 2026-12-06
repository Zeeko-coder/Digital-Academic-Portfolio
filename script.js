// Basic JavaScript for ISC101 Digital Academic Portfolio

// 1. Dark / Light Mode Toggle
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

// Load saved theme preference if available
if (localStorage.getItem("portfolioTheme") === "dark") {
  document.body.classList.add("dark-mode");
  themeIcon.textContent = "☀️";
}

themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");

  themeIcon.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("portfolioTheme", isDark ? "dark" : "light");
});

// 2. Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const allNavLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

// Close mobile menu and update active link when a link is clicked
allNavLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");

    allNavLinks.forEach(function (item) {
      item.classList.remove("active");
    });
    link.classList.add("active");
  });
});

// 3. Filter Academic Accomplishments by Category
const filterButtons = document.querySelectorAll(".filter-btn");
const accomplishmentCards = document.querySelectorAll(".accomplishment-card");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });
    button.classList.add("active");

    const selectedCategory = button.getAttribute("data-filter");

    accomplishmentCards.forEach(function (card) {
      const cardCategory = card.getAttribute("data-category");
      if (selectedCategory === "all" || cardCategory === selectedCategory) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// 4. Simple Project Details Modal
const projectModal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalTitle = document.getElementById("modalTitle");
const modalType = document.getElementById("modalType");
const modalDetails = document.getElementById("modalDetails");
const viewProjectButtons = document.querySelectorAll(".view-project-btn");

viewProjectButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    modalTitle.textContent = button.getAttribute("data-title");
    modalType.textContent = button.getAttribute("data-type");
    modalDetails.textContent = button.getAttribute("data-details");
    projectModal.classList.add("open");
  });
});

modalClose.addEventListener("click", function () {
  projectModal.classList.remove("open");
});

projectModal.addEventListener("click", function (event) {
  if (event.target === projectModal) {
    projectModal.classList.remove("open");
  }
});

// 5. Simple Scroll-Reveal Animation
const revealElements = document.querySelectorAll(
  ".section-header, .about-card, .about-info-card, .accomplishment-card, .project-card, .skill-card, .reflection-card"
);

revealElements.forEach(function (el) {
  el.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach(function (el) {
  revealObserver.observe(el);
});
