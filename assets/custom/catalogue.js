const rows = [
  ["T-Shirts", "2", "Ringer Tee", 700, 12, 48, 146, 207],
  ["T-Shirts", "2", "Acid Wash Tee", 1200, 180, 94, 360, 261],
  ["T-Shirts", "2", "Raglan Tee", 900, 383, 49, 534, 216],
  ["T-Shirts", "2", "Oversized Tee", 800, 10, 232, 142, 379],
  ["T-Shirts", "2", "Jerseys", 800, 129, 283, 428, 461],
  ["T-Shirts", "2", "Regular Tee", 600, 428, 239, 540, 397],
  ["T-Shirts", "2", "Tie Dye Tee", 1200, 8, 414, 155, 589],
  ["T-Shirts", "2", "Men’s Polo", 800, 195, 489, 345, 651],
  ["T-Shirts", "2", "Oversized Shirt", 1000, 402, 435, 530, 598],
  ["Women’s Tops", "3", "Full Sleeve Crop Top", 800, 14, 50, 172, 233],
  ["Women’s Tops", "3", "Sports Bra", 1000, 227, 106, 340, 223],
  ["Women’s Tops", "3", "Baby Tee", 600, 388, 64, 524, 181],
  ["Women’s Tops", "3", "Tube Top", 300, 24, 261, 147, 363],
  ["Women’s Tops", "3", "Tank Top", 700, 229, 264, 339, 425],
  ["Women’s Tops", "3", "Bodycon Dress", 900, 404, 226, 508, 510],
  ["Women’s Tops", "3", "Kaftan Dress", 1000, 12, 398, 165, 623],
  ["Women’s Tops", "3", "T-Shirt Dress", 800, 238, 458, 351, 632],
  ["Women’s Tops", "3", "Crop Top", 600, 398, 545, 506, 637],
  ["Bottoms", "4", "Tie Dye Shorts", 1000, 20, 89, 164, 210],
  ["Bottoms", "4", "Sports Shorts", 800, 176, 137, 362, 307],
  ["Bottoms", "4", "Terry Shorts", 1000, 361, 104, 537, 264],
  ["Bottoms", "4", "Unisex Joggers", 1100, 20, 249, 129, 457],
  ["Bottoms", "4", "Gym Legging", 900, 417, 315, 537, 615],
  ["Bottoms", "4", "Unisex Sweatpants", 1400, 248, 354, 414, 636],
  ["Bottoms", "4", "Pencil Skirt", 800, 134, 427, 244, 645],
  ["Bottoms", "4", "Mini Skirt", 600, 29, 490, 123, 632],
  ["Headwear", "6", "Face Bandana", 250, 16, 99, 134, 229],
  ["Headwear", "6", "Headband", 150, 192, 110, 348, 265],
  ["Headwear", "6", "Balaclava", 400, 389, 84, 509, 283],
  ["Headwear", "6", "Baseball Ottoman Cap", 550, 10, 275, 199, 433],
  ["Headwear", "6", "Classic Bucket Hat", 600, 212, 296, 407, 452],
  ["Headwear", "6", "Sports Cap", 600, 393, 428, 540, 553],
  ["Headwear", "6", "Classic Snapback Cap", 550, 12, 475, 207, 608],
  ["Headwear", "6", "Classic Trucker Cap", 550, 217, 512, 424, 639],
  ["Drinkware", "5", "White Coffee Mug", 350, 12, 107, 162, 255],
  ["Drinkware", "5", "Tumbler Bottle", 900, 210, 130, 305, 355],
  ["Drinkware", "5", "White Enamel Mug", 500, 359, 65, 540, 211],
  ["Drinkware", "5", "Sipper Bottle", 550, 433, 248, 538, 500],
  ["Drinkware", "5", "Color Coffee Mug", 400, 30, 296, 195, 455],
  ["Drinkware", "5", "Steel Water Bottle", 600, 332, 414, 426, 630],
  ["Drinkware", "5", "Magic Coffee Mug", 500, 118, 478, 281, 635],
  ["Home Decor", "7", "Acrylic Photo Frame With Stand", 400, 19, 109, 128, 244],
  ["Home Decor", "7", "Cloth Napkin", 200, 154, 99, 295, 279],
  ["Home Decor", "7", "Coasters", 150, 350, 98, 464, 178],
  ["Home Decor", "7", "Fridge Magnet", 180, 425, 199, 520, 292],
  ["Home Decor", "7", "Canvas", 600, 0, 305, 157, 542],
  ["Home Decor", "7", "Posters", 100, 204, 311, 341, 491],
  ["Home Decor", "7", "Jigsaw Puzzle", 300, 345, 318, 513, 414],
  ["Home Decor", "7", "Tapestry", 900, 360, 439, 525, 638],
  ["Home Decor", "7", "Pillow Cover", 400, 169, 512, 316, 638],
  ["Home Decor", "7", "Sketchbook", 500, 50, 571, 116, 644],
  ["Accessories", "8", "Scarf", 200, 16, 91, 132, 240],
  ["Accessories", "8", "Stole", 400, 149, 115, 318, 324],
  ["Accessories", "8", "Scrunchies", 100, 315, 112, 398, 204],
  ["Accessories", "8", "Bar Pendant", 300, 433, 130, 528, 232],
  ["Accessories", "8", "Badge", 90, 22, 283, 119, 362],
  ["Accessories", "8", "Bookmark", 150, 365, 249, 420, 356],
  ["Accessories", "8", "Keychain", 150, 435, 309, 515, 377],
  ["Accessories", "8", "Arm Sleeves", 250, 132, 352, 297, 496],
  ["Accessories", "8", "Stickers", 90, 16, 400, 119, 475],
  ["Accessories", "8", "Embroidery Patches", 200, 338, 415, 427, 500],
  ["Accessories", "8", "Gaming Pad", 450, 0, 520, 230, 622],
  ["Accessories", "8", "Greeting Cards", 70, 258, 525, 352, 624],
  ["Accessories", "8", "Luggage Tag", 180, 426, 528, 511, 634],
  ["Accessories", "9", "Hard Clear Case", 450, 45, 103, 128, 257],
  ["Accessories", "9", "Tote Bag", 500, 179, 116, 361, 389],
  ["Accessories", "9", "Apron", 550, 382, 105, 540, 391],
  ["Accessories", "9", "Phone Grip", 180, 12, 281, 98, 353],
  ["Accessories", "9", "Pet Tags", 300, 0, 393, 165, 465],
  ["Accessories", "9", "Acrylic Poster", 450, 180, 417, 379, 614],
  ["Accessories", "9", "Notebook", 300, 430, 425, 505, 540],
  ["Accessories", "9", "Drawstring Bag", 450, 27, 532, 139, 628]
];
const masks = {"Jerseys": "polygon(10% 0,90% 0,100% 51%,89% 56%,89% 100%,10% 100%,10% 56%,0 51%)", "Classic Trucker Cap": "polygon(46% 0,100% 0,100% 100%,0 100%,0 32%,46% 32%)"};
const root = document.querySelector('#custom');
const groups = root.querySelector('.custom-groups');
const list = root.querySelector('.custom-items');
const svg = root.querySelector('svg');
const image = svg.querySelector('image');
const caption = root.querySelector('figcaption');
let ready = false;
function loadSheet(){
  ready = true;
  const path = './assets/custom/' + image.dataset.sheet + '.webp';
  if (image.getAttribute('href') !== path) image.setAttribute('href',path);
}
function button(parent, label, onSelect){
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = label;
  b.setAttribute('aria-pressed','false');
  parent.append(b);
  b.addEventListener('click',()=>{
    if (b.getAttribute('aria-pressed') === 'true') return;
    for (const item of parent.children) item.setAttribute('aria-pressed',String(item === b));
    onSelect();
  });
  return b;
}
for (const category of new Set(rows.map(row=>row[0]))) {
  button(groups,category,()=>{
    list.replaceChildren();
    for(const [group,page,name,cost,x,y,right,bottom] of rows){
      if (category !== group) continue;
      const price = '₹' + cost.toLocaleString('en-IN');
      const b = button(list,name,()=>{
        image.dataset.sheet = page;
        if (ready) loadSheet();
        svg.setAttribute('viewBox',[x,y,right-x,bottom-y].join(' '));
        svg.style.setProperty('--ratio',(right-x)/(bottom-y));
        svg.style.clipPath = masks[name] || 'inset(0)';
        caption.textContent = name + '  ·  ' + price;
      });
      const amount = document.createElement('span');
      amount.textContent = price;
      b.append(amount);
      b.onpointerenter = e=>{if(e.pointerType==='mouse') b.click()};
      b.onfocus = ()=>b.click();
    }
    list.firstElementChild.click();
  });
}
groups.firstElementChild.click();
if ('IntersectionObserver' in window){
  const observer = new IntersectionObserver(entries=>{
    if (entries.some(entry=>entry.isIntersecting)){
      observer.disconnect();
      loadSheet();
    }
  },{rootMargin:'350px'});
  observer.observe(root);
} else loadSheet();
