const variationButtons = Array.from(document.querySelectorAll(".segment"));
const variations = Array.from(document.querySelectorAll(".variation"));

variationButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-target");
    variationButtons.forEach((b) => b.classList.toggle("active", b === btn));
variations.forEach((section) => {
  section.classList.toggle("active", section.id === target);
});
window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

const counters = {
  views: {
    value: 218,
    min: 160,
    max: 360,
    step: [1, 5],
    template: (n) => `${n} people viewing now`,
  },
  orders: {
    value: 42,
    min: 20,
    max: 80,
    step: [0, 2],
    template: (n) => `${n} ordered today`,
  },
  cart: {
    value: 68,
    min: 50,
    max: 120,
    step: [0, 3],
    template: (n) => n,
  },
  "views-b": {
    value: 184,
    min: 120,
    max: 300,
    step: [1, 4],
    template: (n) => n,
  },
  "orders-b": {
    value: 39,
    min: 20,
    max: 80,
    step: [0, 3],
    template: (n) => n,
  },
  "rail-views": {
    value: 218,
    min: 140,
    max: 340,
    step: [1, 5],
    template: (n) => n,
  },
  "rail-carts": {
    value: 65,
    min: 40,
    max: 140,
    step: [0, 4],
    template: (n) => `${n} people added to cart today`,
  },
  "views-c": {
    value: 195,
    min: 120,
    max: 320,
    step: [1, 4],
    template: (n) => `${n} now viewing`,
  },
  "carts-c": {
    value: 58,
    min: 40,
    max: 120,
    step: [0, 4],
    template: (n) => `${n} carts in the last hour`,
  },
};

function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

function getStep(stepRange) {
  const [min, max] = stepRange;
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function tickCounters() {
  Object.entries(counters).forEach(([key, cfg]) => {
    const nodes = document.querySelectorAll(`[data-counter="${key}"]`);
    if (!nodes.length) return;
    cfg.value = clamp(cfg.value + (Math.random() > 0.35 ? getStep(cfg.step) : -getStep(cfg.step)), cfg.min, cfg.max);
    nodes.forEach((node) => {
      node.textContent = cfg.template(cfg.value);
    });
  });
}

Object.entries(counters).forEach(([key, cfg]) => {
  document.querySelectorAll(`[data-counter="${key}"]`).forEach((node) => {
    node.textContent = cfg.template(cfg.value);
  });
});

setInterval(tickCounters, 2600);

// Lightbox for clickable images
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-image");
const lightboxClose = document.querySelector(".lightbox-close");
const lightboxBackdrop = document.querySelector(".lightbox-backdrop");

function openLightbox(src, alt) {
  if (!lightbox || !lightboxImg) return;
  lightboxImg.src = src;
  lightboxImg.alt = alt || "Preview";
  lightbox.classList.remove("hidden");
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.add("hidden");
}

document.querySelectorAll(".clickable-img").forEach((img) => {
  img.addEventListener("click", () => openLightbox(img.src, img.alt));
});

[lightboxClose, lightboxBackdrop, lightbox].forEach((node) => {
  if (!node) return;
  node.addEventListener("click", (e) => {
    if (e.target === node || e.target === lightboxClose || e.target === lightboxBackdrop) {
      closeLightbox();
    }
  });
});

// Auto-collapse accordions after 60s to keep focus clean
setTimeout(() => {
  document.querySelectorAll(".classic-acc[data-autoclose='true']").forEach((acc) => {
    if (acc.open) acc.open = false;
  });
}, 60000);

// Sign-in modal toggle
const signinModal = document.querySelector(".signin-modal");
const signinBackdrop = document.querySelector(".signin-backdrop");
const signinCard = document.querySelector(".signin-card");
const signinOpeners = document.querySelectorAll(".sign-in-trigger");
const signinClosers = document.querySelectorAll(".signin-close");
const qtyValue = document.querySelector(".qty-value");
const qtyActions = document.querySelectorAll("[data-qty]");
const sizeBoxes = document.querySelectorAll(".size-box");
const sizeLabel = document.querySelector(".size-label");
const colorBox = document.querySelector(".color-box");
const colorLabel = document.querySelector(".color-label");

function openSignin() {
  if (signinModal) signinModal.classList.remove("hidden");
}

function closeSignin() {
  if (signinModal) signinModal.classList.add("hidden");
}

signinOpeners.forEach((btn) => btn.addEventListener("click", openSignin));
signinClosers.forEach((btn) => btn.addEventListener("click", closeSignin));

if (signinBackdrop) {
  signinBackdrop.addEventListener("click", closeSignin);
}

qtyActions.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!qtyValue) return;
    let current = parseInt(qtyValue.textContent, 10) || 1;
    if (btn.dataset.qty === "inc") current += 1;
    if (btn.dataset.qty === "dec") current = Math.max(1, current - 1);
    qtyValue.textContent = current;
  });
});

sizeBoxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (box.classList.contains("sold")) return;
    sizeBoxes.forEach((b) => b.classList.remove("active"));
    box.classList.add("active");
    if (sizeLabel) sizeLabel.textContent = `Size: ${box.dataset.size || box.textContent.trim()}`;
  });
});

if (colorBox && colorLabel) {
  colorBox.addEventListener("click", () => {
    colorBox.classList.toggle("active");
    colorLabel.textContent = "Color: Charcoal Black";
  });
}
