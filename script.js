// Basic JavaScript for ISC101 Digital Academic Portfolio

// 1. Mobile menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
  });
});

// 2. Project details popup
const projectModal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalTitle = document.getElementById("modalTitle");
const modalType = document.getElementById("modalType");
const modalDetails = document.getElementById("modalDetails");

document.querySelectorAll(".view-project-btn").forEach(function (button) {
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

// 3. Enlarge accomplishment images
const imageModal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const imageClose = document.getElementById("imageClose");

document.querySelectorAll(".zoomable").forEach(function (img) {
  img.addEventListener("click", function () {
    modalImage.src = img.src;
    modalImage.alt = img.alt;
    imageModal.classList.add("open");
  });
});

imageClose.addEventListener("click", function () {
  imageModal.classList.remove("open");
});

imageModal.addEventListener("click", function (event) {
  if (event.target === imageModal) {
    imageModal.classList.remove("open");
  }
});
