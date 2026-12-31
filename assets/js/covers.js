const known = new Set([
  "./assets/media/products/6149679396307013603.jpg",
  "./assets/media/products/GhurnaBan.jpeg",
  "./assets/media/products/a3 mockup.png",
  "./assets/media/products/blueberry-pancakes-regular-tee.png",
  "./assets/media/products/coffee-regular-tee.png",
  "./assets/media/products/dalmations-regular-tee.png",
  "./assets/media/products/download.gif",
  "./assets/media/products/dur-reh-unisex-drop-shoulder-tshirt.jpg",
  "./assets/media/products/eh.png",
  "./assets/media/products/go-with-the-flow-goldfish-regular-tee.png",
  "./assets/media/products/hero-03.jpg",
  "./assets/media/products/honey-regular-tee.png",
  "./assets/media/products/i-love-your-personality-regular-tee.png",
  "./assets/media/products/kisme-jersey.png",
  "./assets/media/products/love-the-unloved-regular-tee.png",
  "./assets/media/products/man-eater-baby-tee.png",
  "./assets/media/products/noir-oversized-tee.png",
  "./assets/media/products/obsession1.png",
  "./assets/media/products/obsession2.png",
  "./assets/media/products/obsession3.png",
  "./assets/media/products/oh-deer-regular-tee.png",
  "./assets/media/products/onions-regular-tee.png",
  "./assets/media/products/papayas-regular-tee.png",
  "./assets/media/products/rats-spelled-backwards-is-star-regular-tee.png",
  "./assets/media/products/sa.png",
  "./assets/media/products/sfsd.png",
  "./assets/media/products/vozinha.png",
  "./assets/media/products/whatatime.png",
  "./assets/media/products/why-am-i-so-fly-regular-tee.png",
]);
export function cover(src, detail = false) {
  if (!known.has(src) || (detail && src.endsWith(".gif"))) return src;
  return (
    "./assets/media/fast/" +
    src.split("/").pop() +
    (detail ? ".1200.webp" : ".520.webp")
  );
}
