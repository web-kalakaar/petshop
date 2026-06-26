const galleryData = [
  {
    image: "galleryphotos/gp1.jpg",
    emoji: "🐶",
    name: "Raju & Bruno",
    msg: '"Bruno has completely transformed our home. He is our baby!" — Raju, Bharatpur',
    stars: 5,
  },
  {
    image: "galleryphotos/gp2.jpg",
    emoji: "🐱",
    name: "Priya & Muffin",
    msg: '"Muffin is the love of my life. Ridhi Sidhi found us our perfect match!" — Priya',
    stars: 5,
  },
  {
    image: "galleryphotos/gp3.jpg",
    emoji: "🐦",
    name: "Mohan & Titu",
    msg: '"Titu sings good morning to me every day. Best decision ever!" — Mohan',
    stars: 5,
  },
  {
    image: "galleryphotos/gp4.jpg",
    emoji: "🐰",
    name: "Sneha & Snowball",
    msg: '"Snowball is so gentle with my kids. Thank you Ridhi Sidhi!" — Sneha',
    stars: 5,
  },
  {
    image: "galleryphotos/gp5.jpg",
    emoji: "🐠",
    name: "Vikram & Family",
    msg: '"The aquarium from Ridhi Sidhi is our living room centerpiece!" — Vikram',
    stars: 5,
  },
  {
    image: "galleryphotos/gp6.jpg",
    emoji: "🐹",
    name: "Aarav & Coco",
    msg: '"My son loves Coco more than his phone now!" — Aarav\'s Mom',
    stars: 5,
  },
  {
    image: "galleryphotos/gp7.jpg",
    emoji: "🐶",
    name: "Sunita & Max",
    msg: '"Max is our guardian angel. Worth every rupee!" — Sunita',
    stars: 5,
  },
  {
    image: "galleryphotos/gp1.jpg",
    emoji: "🐱",
    name: "Rohit & Luna",
    msg: '"Luna purrs me to sleep every night. Pure bliss!" — Rohit, Bharatpur',
    stars: 5,
  },
];

/* ═══════════════════════════════════════════════════════
   GALLERY
═══════════════════════════════════════════════════════ */
function buildGallery() {
  const grid = document.getElementById("testimonialsTrack");
  galleryData.forEach((g, i) => {
    const item = document.createElement("div");
    item.className = "testimonial-card";
    item.setAttribute("data-aos", "zoom-in");
    item.style.transitionDelay = i * 0.06 + "s";
    item.innerHTML = `
      <div class="testimonial-emoji">
        <img src="${g.image}" alt="${g.name}" 
          style="width:100%;height:100%;object-fit:cover;border-radius:inherit;"
          onerror="this.style.display='none';this.insertAdjacentHTML('afterend','<span style=font-size:3rem>${g.emoji}</span>')" />

      </div>
      <div class="testimonial-overlay">
        <div class="stars">${"⭐".repeat(g.stars)}</div>
        <h4>${g.name}</h4>
        <p>${g.msg.split(" — ")[0].replace('"', "").replace('"', "")}</p>
      </div>`;
    item.addEventListener("click", () => openLightbox(g));
    grid.appendChild(item);
  });
}
buildGallery()