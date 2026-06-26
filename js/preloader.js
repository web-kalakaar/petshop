/* ═══════════════════════════════════════════════════════════
   PRELOADER
   ═══════════════════════════════════════════════════════════ */

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

// Immediately jump to top
window.scrollTo(0, 0);
const preloader = document.getElementById("preloader");
const percent = document.getElementById("loaderPercent");
const progress = document.getElementById("loaderFill");

let value = 0;
let pageLoaded = false;

/* ---------------------------------------------------------
   Loading Animation
--------------------------------------------------------- */

const loader = setInterval(() => {
  // Slow down near the end until page loads
  if (!pageLoaded) {
    if (value < 70) {
      value += Math.random() * 4 + 1;
    } else if (value < 90) {
      value += Math.random() * 1.2;
    } else {
      value += Math.random() * 0.15;
    }

    value = Math.min(value, 99);
  }

  // Page loaded → finish smoothly
  else {
    value += 2.5;

    if (value >= 100) {
      value = 100;

      clearInterval(loader);

      finishLoader();
    }
  }

  percent.textContent = Math.floor(value);
  progress.style.width = value + "%";
}, 35);

/* ---------------------------------------------------------
   Detect Page Load
--------------------------------------------------------- */

window.addEventListener("load", () => {
  pageLoaded = true;
  
});


/* ---------------------------------------------------------
   Finish Loader
--------------------------------------------------------- */

function finishLoader() {
  setTimeout(() => {
    preloader.classList.add("hide");

    document.body.style.overflow = "";
  }, 350);

  setTimeout(() => {
    preloader.remove();
  }, 1200);
}

/* ---------------------------------------------------------
   Prevent Scroll While Loading
--------------------------------------------------------- */

document.body.style.overflow = "hidden";

/* ---------------------------------------------------------
   Safety Timeout
   (prevents infinite loader if something fails)
--------------------------------------------------------- */

setTimeout(() => {
  pageLoaded = true;
}, 10000);
