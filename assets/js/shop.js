import { categories } from "./data/categories.js";
import { products } from "./data/products.js";
import {
  createProductCard,
  setupMobileNav,
  setupPageTransitions,
  setupRevealAnimations,
} from "./shared.js";

const categoryFilters = document.getElementById("categoryFilters");
const productGrid = document.getElementById("productGrid");
const resultsLabel = document.getElementById("resultsLabel");
const resultsCount = document.getElementById("resultsCount");
const totalProducts = document.getElementById("totalProducts");
const filtersToggle = document.getElementById("filtersToggle");
const filtersPanel = document.querySelector(".filters-panel");

const params = new URLSearchParams(location.search);
const allCategories = [
  ...new Set([...categories, ...products.flatMap((p) => p.categories)]),
].filter((c) => c === "All" || products.some((p) => p.categories.includes(c)));
let activeCategory = allCategories.includes(params.get("category"))
  ? params.get("category")
  : "All";
const search = document.querySelector("#search"),
  sort = document.querySelector("#sort");
search.value = params.get("q") || "";
sort.value = params.get("sort") || "";
search.oninput = sort.onchange = renderProducts;
const price = (p) =>
  p.variants ? Math.min(...p.variants.map((v) => v.price)) : p.price;

function renderFilters() {
  if (!categoryFilters) return;

  categoryFilters.innerHTML = "";
  allCategories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-chip";
    button.textContent = category;
    button.dataset.category = category;
    button.setAttribute("aria-pressed", String(category === activeCategory));
    if (category === activeCategory) button.classList.add("is-active");

    button.addEventListener("click", () => {
      activeCategory = category;
      renderFilters();
      renderProducts();
    });

    categoryFilters.appendChild(button);
  });
}

function renderProducts() {
  if (!productGrid) return;

  const q = search.value.trim().toLowerCase();
  const filtered = products.filter(
    (p) =>
      (activeCategory === "All" || p.categories.includes(activeCategory)) &&
      [p.title, ...p.categories].join(" ").toLowerCase().includes(q),
  );
  if (sort.value)
    filtered.sort((a, b) => Number(sort.value) * (price(a) - price(b)));
  const url = new URL(location.href);
  for (const [k, v] of Object.entries({
    category: activeCategory === "All" ? "" : activeCategory,
    q: search.value,
    sort: sort.value,
  }))
    v ? url.searchParams.set(k, v) : url.searchParams.delete(k);
  history.replaceState(null, "", url);
  productGrid.innerHTML = "";

  if (!filtered.length) {
    productGrid.innerHTML = `
      <div class="empty-state">
        <h3>No matches</h3><a href="./shop.html">Clear filters and browse all products →</a>
      </div>
    `;
  } else {
    filtered.forEach((product) =>
      productGrid.appendChild(createProductCard(product)),
    );
  }

  if (resultsLabel)
    resultsLabel.textContent =
      activeCategory === "All" ? "All items" : activeCategory;
  if (resultsCount)
    resultsCount.textContent = `${filtered.length} product${filtered.length === 1 ? "" : "s"}`;
  if (totalProducts)
    totalProducts.textContent = String(products.length).padStart(2, "0");

  // Make newly added cards animate in
  setupRevealAnimations();
}

function setupFiltersPanel() {
  if (!filtersToggle || !filtersPanel) return;

  const applyMobileState = () => {
    if (window.innerWidth <= 760) {
      filtersPanel.classList.add("is-collapsed");
      filtersToggle.setAttribute("aria-expanded", "false");
    } else {
      filtersPanel.classList.remove("is-collapsed");
      filtersToggle.setAttribute("aria-expanded", "true");
    }
  };

  applyMobileState();

  filtersToggle.addEventListener("click", () => {
    const isCollapsed = filtersPanel.classList.toggle("is-collapsed");
    filtersToggle.setAttribute("aria-expanded", String(!isCollapsed));
  });

  window.addEventListener("resize", applyMobileState);
}

setupPageTransitions();
setupMobileNav();
setupFiltersPanel();
renderFilters();
renderProducts();
