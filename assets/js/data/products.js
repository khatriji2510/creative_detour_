import { products as original } from "./original-products.js";
async function load() {
  try {
    const r = await (window.catalogueRequest ||
      fetch("/api/catalog", {
        cache: "no-store",
        signal: AbortSignal.timeout(12000),
      }));
    if (!r?.ok) throw Error("Catalogue unavailable");
    const rows = await r.json(),
      overrides = new Set(rows.map((row) => row.id));
    return [
      ...rows
        .filter((row) => row.status === "Published")
        .map((row) => row.item),
      ...original.filter((p) => !overrides.has(p.id)),
    ];
  } catch (e) {
    console.error(e);
    const banner = document.createElement("aside");
    banner.className = "store-error";
    banner.setAttribute("role", "alert");
    banner.innerHTML =
      '<p>Products couldn’t load. Please check your connection.</p><button type="button">Try again</button>';
    banner.querySelector("button").onclick = () => location.reload();
    document
      .querySelectorAll("#featuredGrid,.loader-note span,#resultsCount")
      .forEach((el) => (el.textContent = ""));
    document.body.append(banner);
    throw e;
  }
}
export const products = await load();
