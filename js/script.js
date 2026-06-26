
/* ================================================
           SCROLL TO TOP
           ================================================ */
document.getElementById("scrollTop").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ================================================
           SCROLL REVEAL
           ================================================ */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
);

document
  .querySelectorAll(".reveal, .reveal-left, .reveal-right")
  .forEach((el) => {
    revealObserver.observe(el);
  });

/* ================================================
           FAQ ACCORDION
           ================================================ */
document.querySelectorAll(".faq-item").forEach((item) => {
  item.querySelector(".faq-q").addEventListener("click", () => {
    const isOpen = item.classList.contains("open");
    document
      .querySelectorAll(".faq-item")
      .forEach((i) => i.classList.remove("open"));
    if (!isOpen) item.classList.add("open");
  });
});

/* ================================================
           ENQUIRY FORM
           ================================================ */
function handleFormSubmit(e) {
  e.preventDefault();
  document.getElementById("enquiryForm").style.display = "none";
  document.getElementById("formSuccess").style.display = "block";
}

/* ================================================
           ACTIVE NAV LINKS ON SCROLL
           ================================================ */
const sections = ["hero", "categories", "about", "contact"];
const navLinks = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === "#" + id)
            link.classList.add("active");
        });
      }
    });
  },
  { threshold: 0.4 },
);

sections.forEach((id) => {
  const el = document.getElementById(id);
  if (el) sectionObserver.observe(el);
});
