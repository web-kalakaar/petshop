
/* ================================================
           NAVBAR
           ================================================ */
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
  document
    .getElementById("scrollTop")
    .classList.toggle("visible", window.scrollY > 500);
});
const hamburgerBtn = document.getElementById("hamburgerBtn");
const mobileMenu   = document.getElementById("mobileMenu");

function toggleMobileMenu() {
  const isOpen = mobileMenu.classList.toggle("open");
  hamburgerBtn.classList.toggle("open", isOpen);
  hamburgerBtn.setAttribute("aria-expanded", isOpen);
  document.body.style.overflow = isOpen ? "hidden" : "";
}

function closeMobileMenu() {
  mobileMenu.classList.remove("open");
  hamburgerBtn.classList.remove("open");
  hamburgerBtn.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

hamburgerBtn.addEventListener("click", toggleMobileMenu);

// Close when a link is clicked
document.querySelectorAll(".mobile-link").forEach(link =>
  link.addEventListener("click", closeMobileMenu)
);

// Optional: close when clicking outside
document.addEventListener("click", (e) => {
  if (
    mobileMenu.classList.contains("open") &&
    !mobileMenu.contains(e.target) &&
    !hamburgerBtn.contains(e.target)
  ) closeMobileMenu();
});