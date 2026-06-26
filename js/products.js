/* ================================================
           RENDER PRODUCTS
           ================================================ */
function badgeClass(b) {
  if (b === "available") return "badge-available";
  if (b === "limited") return "badge-limited";
  return "badge-new";
}
function badgeLabel(b) {
  if (b === "available") return "Available";
  if (b === "limited") return "Limited Stock";
  return "New Arrival";
}

function createProductCard(p) {
  const card = document.createElement("div");
  card.className = "product-card";
  card.dataset.id = p.id;
  card.dataset.group = p.sub;
  card.innerHTML = `
    <div class="product-card-image">
      <img src="${p.images[0]}" alt="${p.name}" loading="lazy">
      <div class="product-badge ${badgeClass(p.badge)}">${badgeLabel(p.badge)}</div>
    </div>
    <div class="product-card-body">
      <div class="product-card-cat">${p.cat}</div>
      <div class="product-card-name">${p.name}</div>
      <div class="product-card-meta">${p.breed}${p.age && p.age !== "N/A" ? " &middot; " + p.age : ""}</div>
      <div class="product-card-desc">${p.desc}</div>
      <div class="product-card-actions">
        <button class="btn btn-ghost btn-sm view-details-btn">View Details</button>
        <a href="#enquiry" class="btn btn-enquire btn-sm">Enquire</a>
      </div>
    </div>`;
  card.querySelector(".view-details-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    openLightbox(p);
  });
  card.addEventListener("click", () => openLightbox(p));
  return card;
}

function renderProducts(grid, data) {
  const el = document.getElementById(grid);
  el.innerHTML = "";
  data.forEach((p) => el.appendChild(createProductCard(p)));
}

renderProducts("pets-grid", petsData);
renderProducts("food-grid", foodData);
renderProducts("acc-grid", accData);

/* ================================================
           CATEGORY TABS
           ================================================ */
document.querySelectorAll(".cat-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document
      .querySelectorAll(".cat-tab")
      .forEach((t) => t.classList.remove("active"));
    document
      .querySelectorAll(".cat-panel")
      .forEach((p) => p.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById("panel-" + tab.dataset.cat).classList.add("active");
  });
});

/* SUBTABS */
function setupSubTabs(panelId, allSub, gridId, data) {
  const panel = document.getElementById(panelId);
  panel.querySelectorAll(".sub-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      panel
        .querySelectorAll(".sub-tab")
        .forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const sub = tab.dataset.sub;
      const grid = document.getElementById(gridId);
      grid.innerHTML = "";
      const filtered =
        sub === allSub ? data : data.filter((p) => p.sub === sub);
      filtered.forEach((p) => grid.appendChild(createProductCard(p)));
    });
  });
}
setupSubTabs("panel-pets", "all-pets", "pets-grid", petsData);
setupSubTabs("panel-food", "all-food", "food-grid", foodData);
setupSubTabs("panel-accessories", "all-acc", "acc-grid", accData);

/* ================================================
           LIGHTBOX
           ================================================ */
let lbCurrentImgIndex = 0;
let lbCurrentProduct = null;

function openLightbox(p) {
  lbCurrentProduct = p;
  lbCurrentImgIndex = 0;
  document.getElementById("lbCat").textContent = p.cat + " — " + p.breed;
  document.getElementById("lbName").textContent = p.name;
  document.getElementById("lbDesc").textContent = p.desc;
  document.getElementById("lbCare").textContent = p.care;

  // Info grid
  const infoItems = [
    { key: "Category", val: p.cat },
    { key: "Breed / Type", val: p.breed },
    {
      key: p.age !== "N/A" ? "Age" : "For",
      val: p.age !== "N/A" ? p.age : "All Pets",
    },
    { key: "Health Status", val: p.health },
    { key: "Availability", val: badgeLabel(p.badge) },
    { key: "price", val: p.price },
  ];
  const grid = document.getElementById("lbInfoGrid");
  grid.innerHTML = infoItems
    .map(
      (i) =>
        `<div class="lb-info-item"><div class="key">${i.key}</div><div class="val">${i.val}</div></div>`,
    )
    .join("");

  // Features
  const featuresList = document.getElementById("lbFeatures");
  featuresList.innerHTML = p.features.map((f) => `<li>${f}</li>`).join("");

  // Images
  updateLbImage();
  renderThumbs(p);

  document.getElementById("lightbox").classList.add("open");
  document.body.style.overflowY = "hidden";
  const gallery = document.querySelector(".lightbox-gallery");
  const content = document.querySelector(".lightbox-content");

  gallery.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();

      content.scrollTop += e.deltaY;
    },
    { passive: false },
  );
}

function updateLbImage() {
  const img = document.getElementById("lbMainImg");
  img.style.opacity = "0";
  setTimeout(() => {
    img.src = lbCurrentProduct.images[lbCurrentImgIndex];
    img.alt = lbCurrentProduct.name;
    img.style.opacity = "1";
  }, 150);
  document.querySelectorAll(".lb-thumb").forEach((t, i) => {
    t.classList.toggle("active", i === lbCurrentImgIndex);
  });
}

function renderThumbs(p) {
  const container = document.getElementById("lbThumbs");
  container.innerHTML = p.images
    .map(
      (src, i) => `
    <div class="lb-thumb ${i === 0 ? "active" : ""}" data-idx="${i}">
      <img src="${src}" alt="Thumbnail ${i + 1}">
    </div>`,
    )
    .join("");
  container.querySelectorAll(".lb-thumb").forEach((t) => {
    t.addEventListener("click", () => {
      lbCurrentImgIndex = parseInt(t.dataset.idx);
      updateLbImage();
    });
  });
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
  document.body.style.overflowY = "auto";
}

document.getElementById("lbClose").addEventListener("click", closeLightbox);
document.getElementById("lbBackdrop").addEventListener("click", closeLightbox);
document.getElementById("lbImgPrev").addEventListener("click", () => {
  if (!lbCurrentProduct) return;
  lbCurrentImgIndex =
    (lbCurrentImgIndex - 1 + lbCurrentProduct.images.length) %
    lbCurrentProduct.images.length;
  updateLbImage();
});
document.getElementById("lbImgNext").addEventListener("click", () => {
  if (!lbCurrentProduct) return;
  lbCurrentImgIndex = (lbCurrentImgIndex + 1) % lbCurrentProduct.images.length;
  updateLbImage();
});
document.addEventListener("keydown", (e) => {
  if (!document.getElementById("lightbox").classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") document.getElementById("lbImgPrev").click();
  if (e.key === "ArrowRight") document.getElementById("lbImgNext").click();
});
document.getElementById("lbEnquire").addEventListener("click", closeLightbox);
