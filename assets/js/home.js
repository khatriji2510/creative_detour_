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
    btn.addEventListener("click", () => activateSlide(index));
    heroIndicators.appendChild(btn);
    return btn;
  });

  let current = 0;
  let intervalId = null;
  const hero = heroMedia.closest(".hero");
  const motion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  let playing = !motion?.matches;
  let start = null;
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "hero__arrow";
  toggle.style.cssText = "width:36px;height:36px;flex:none;font-size:15px;";
  heroIndicators.append(toggle);
  heroIndicators.style.gap = "6px";
  heroIndicators.parentElement.style.gap = "6px";
  heroIndicators.style.minWidth = "0";
  buttons.forEach((btn, i) => {
    btn.style.cssText =
      "height:32px;max-width:8vw;padding:0;background-clip:content-box;border-top:14px solid transparent;border-bottom:14px solid transparent;border-radius:0;";
    btn.style.boxSizing = "border-box";
  });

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

  function activateSlide(index) {
    current = (index + slides.length) % slides.length;
    requestSlide(slides[current], current);
    slides.forEach((slide, i) =>
      slide.classList.toggle("is-active", i === current),
    );
    buttons.forEach((btn, i) =>
      btn.classList.toggle("is-active", i === current),
    );
    syncContent(current);

    buttons.forEach((btn, i) =>
      btn.setAttribute("aria-current", String(i === current)),
    );
    restartTimer();
  }

  function next() {
    activateSlide(current + 1);
  }

  function prev() {
    activateSlide(current - 1);
  }

  function restartTimer() {
    clearTimeout(intervalId);
    toggle.textContent = playing ? "Ⅱ" : "▶";
    toggle.title = playing ? "Pause slideshow" : "Play slideshow";
    toggle.setAttribute("aria-label", toggle.title);
    if (playing && !document.hidden && slides.length > 1) {
      intervalId = setTimeout(next, 4000);
    }
  }
  toggle.addEventListener("click", () => {
    playing = !playing;
    restartTimer();
  });
  document.addEventListener("visibilitychange", restartTimer);
  motion?.addEventListener?.("change", (e) => {
    playing = !e.matches;
    restartTimer();
  });
  hero.addEventListener(
    "touchstart",
    (e) => {
      const t = e.touches[0];
      start =
        e.touches.length === 1 && !e.target.closest("a,button")
          ? [t.clientX, t.clientY]
          : null;
      if (start) clearTimeout(intervalId);
    },
    { passive: true },
  );
  hero.addEventListener("touchcancel", () => {
    start = null;
    restartTimer();
  });
  hero.addEventListener(
    "touchend",
    (e) => {
      if (!start) return;
      const t = e.changedTouches[0],
        dx = t.clientX - start[0],
        dy = t.clientY - start[1];
      start = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4)
        dx < 0 ? next() : prev();
      else restartTimer();
    },
    { passive: true },
  );
  hero.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  });
  // Start fetching the second image once the first banner has finished loading.
  const first = slides[0].querySelector("img");
  function warmNext() {
    if (playing && slides[1]) requestSlide(slides[1], 1);
  }
  if (first?.complete) warmNext();
  else first?.addEventListener("load", warmNext, { once: true });
  prevBtn?.addEventListener("click", prev);
  nextBtn?.addEventListener("click", next);

  activateSlide(0);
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
