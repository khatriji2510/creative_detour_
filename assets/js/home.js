import { heroSlides, featuredIds } from "./data/content.js";
let products = [];
import {
  createProductCard,
  setupMobileNav,
  setupPageTransitions,
  setupRevealAnimations,
} from "./shared.js";

function renderHeroSlide(slide, index) {
  if (!index) return document.querySelector("#heroMedia .hero__slide");
  const el = document.createElement("div");
  el.className = "hero__slide";
  el.innerHTML = '<div class="hero__slide-media"></div>';
  return el;
}
function requestSlide(el, index) {
  if (el.querySelector("img")) return;
  const img = document.createElement("img");
  img.alt = [
    "Donnie Darko tee",
    "Donnie and Gretchen poster",
    "Frank artwork poster",
  ][index];
  img.src =
    "./assets/media/fast/hero-0" +
    (index + 1) +
    ".jpg." +
    (innerWidth <= 760 ? 840 : 1600) +
    ".webp";
  el.firstElementChild.append(img);
}

function syncLink(i) {
  const p = products.find(
    (p) =>
      p.id ===
      ["noir-oversized-tee", "donnie-gretchen-poster", "frank-artwork-poster"][
        i
      ],
  );
  const a = document.querySelector(".hero__actions a");
  a.href = p ? "./product.html?id=" + encodeURIComponent(p.id) : "./shop.html";
  a.textContent = p
    ? (i ? "Shop poster · from ₹" : "Shop tee · ₹") +
      (p.variants ? Math.min(...p.variants.map((v) => v.price)) : p.price)
    : "Shop now";
}
function setupHero() {
  const heroMedia = document.getElementById("heroMedia");
  const heroIndicators = document.getElementById("heroIndicators");
  const heroTitle = document.getElementById("heroTitle");
  const heroCopy = document.getElementById("heroCopy");
  const heroDrop = document.getElementById("heroDrop");
  const heroFocus = document.getElementById("heroFocus");
  const prevBtn = document.getElementById("heroPrev");
  const nextBtn = document.getElementById("heroNext");

  if (!heroMedia || !heroIndicators) return;

  const slides = heroSlides.map(renderHeroSlide);
  slides.forEach((slide) => heroMedia.appendChild(slide));

  const buttons = heroSlides.map((_, index) => {
    const btn = document.createElement("button");
    btn.className = "hero__indicator";
    btn.type = "button";
    btn.setAttribute("aria-label", `Go to slide ${index + 1}`);
    btn.addEventListener("click", () => activateSlide(index, true));
    heroIndicators.appendChild(btn);
    return btn;
  });

  let current = 0;
  let intervalId = null;
  let isHovering = false;
  let touchStartX = 0;

  function syncContent(index) {
    const slide = heroSlides[index];
    heroTitle.textContent = slide.title;
    heroCopy.textContent = [
      "Donnie Darko oversized tee · 260 GSM terry",
      "A4 or A3 · With or without a frame",
      "A4 or A3 · With or without a frame",
    ][index];
    syncLink(index);
    heroDrop.textContent = slide.drop;
    heroFocus.textContent = slide.focus;
  }

  function activateSlide(index, userInitiated = false) {
    current = (index + slides.length) % slides.length;
    requestSlide(slides[current], current);
    slides.forEach((slide, i) =>
      slide.classList.toggle("is-active", i === current),
    );
    buttons.forEach((btn, i) =>
      btn.classList.toggle("is-active", i === current),
    );
    syncContent(current);

    if (userInitiated) restartTimer();
  }

  function next() {
    activateSlide(current + 1);
  }

  function prev() {
    activateSlide(current - 1);
  }

  function restartTimer() {
    if (intervalId) clearInterval(intervalId);
    if (
      isHovering ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    intervalId = setInterval(next, 7000);
  }

  heroMedia.addEventListener("mouseenter", () => {
    isHovering = true;
    if (intervalId) clearInterval(intervalId);
  });

  heroMedia.addEventListener("mouseleave", () => {
    isHovering = false;
    restartTimer();
  });

  heroMedia.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.touches[0].clientX;
    },
    { passive: true },
  );

  heroMedia.addEventListener(
    "touchend",
    (e) => {
      const touchEndX = e.changedTouches[0].clientX;
      const delta = touchEndX - touchStartX;
      if (Math.abs(delta) > 45) {
        delta < 0 ? next() : prev();
      }
    },
    { passive: true },
  );

  prevBtn?.addEventListener("click", prev);
  nextBtn?.addEventListener("click", next);

  activateSlide(0);
  restartTimer();
}

function renderFeatured() {
  const featuredGrid = document.getElementById("featuredGrid");
  if (!featuredGrid) return;

  const selected = featuredIds
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean);

  featuredGrid.innerHTML = "";
  selected.forEach((product) =>
    featuredGrid.appendChild(createProductCard(product)),
  );

  // Animate newly inserted cards
  setupRevealAnimations();
}

setupPageTransitions();
setupMobileNav();
setupHero();
import("./data/products.js")
  .then((data) => {
    products = data.products;
    syncLink(
      [...document.querySelectorAll(".hero__slide")].findIndex((el) =>
        el.classList.contains("is-active"),
      ),
    );
    renderFeatured();
  })
  .catch(console.error);
