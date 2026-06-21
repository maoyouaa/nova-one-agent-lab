import { FINISHES, resolveFinish } from "./product-data.js";

const productImage = document.querySelector("#product-image");
const finishName = document.querySelector("#finish-name");
const finishButtons = [...document.querySelectorAll("[data-finish-index]")];
const heroVisual = document.querySelector(".hero-visual");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

FINISHES.forEach(({ asset }) => {
  const image = new Image();
  image.src = asset;
});

function selectFinish(button) {
  const clickedIndex = Number(button.dataset.finishIndex);
  const finish = resolveFinish(clickedIndex);

  finishButtons.forEach((candidate) => {
    candidate.setAttribute("aria-pressed", String(candidate === button));
  });

  productImage.classList.remove("is-switching");
  productImage.src = finish.asset;
  productImage.alt = finish.alt;
  finishName.textContent = finish.label;

  if (!reducedMotion.matches) {
    requestAnimationFrame(() => productImage.classList.add("is-switching"));
  }
}

finishButtons.forEach((button) => {
  button.addEventListener("click", () => selectFinish(button));
});

const reveals = document.querySelectorAll("[data-reveal]");
if (reducedMotion.matches || !("IntersectionObserver" in window)) {
  reveals.forEach((element) => element.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.18 });
  reveals.forEach((element) => observer.observe(element));
}

let frameRequested = false;
function updateParallax() {
  const shift = Math.min(window.scrollY * 0.12, 72);
  heroVisual.style.setProperty("--hero-shift", shift + "px");
  frameRequested = false;
}

if (!reducedMotion.matches) {
  window.addEventListener("scroll", () => {
    if (frameRequested) return;
    frameRequested = true;
    requestAnimationFrame(updateParallax);
  }, { passive: true });
}

