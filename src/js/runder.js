const $ = (sel) => document.querySelector(sel);

const templates = {
  trending: (i) => `
    <article>
      <img src="${i.image}" alt="${i.title}" class="aspect-square w-full rounded-3xl object-cover" />
      <div class="mt-4 grid grid-cols-3 gap-4">
        ${i.thumbs.map((t) => `<img src="${t}" alt="" class="aspect-square w-full rounded-2xl object-cover" />`).join("")}
        <span class="flex items-center justify-center rounded-2xl bg-primary font-mono font-bold">${i.count}</span>
      </div>
      <h3 class="mt-4 text-xl font-semibold">${i.title}</h3>
      <p class="mt-2 flex items-center gap-2 text-sm"><img src="${i.avatar}" alt="" class="h-6 w-6 rounded-full" /> ${i.creator}</p>
    </article>`,
  creators: (i) => `
    <article class="relative rounded-3xl bg-card p-6 text-center">
      <span class="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-bg text-xs">${i.rank}</span>
      <img src="${i.avatar}" alt="${i.name}" class="mx-auto h-24 w-24 rounded-full object-cover" />
      <h3 class="mt-4 text-xl font-semibold">${i.name}</h3>
      <p class="mt-2 text-sm text-gray-400">Total Sales: <span class="font-mono text-white">${i.sales}</span></p>
    </article>`,
  categories: (i) => `
    <article class="relative overflow-hidden rounded-3xl bg-card">
      <img src="${i.image}" alt="" class="h-44 w-full object-cover blur-[2px]" />
      <img src="${i.icon}" alt="" class="absolute left-1/2 top-16 h-16 w-16 -translate-x-1/2 -translate-y-1/2" />
      <h3 class="p-5 font-semibold">${i.name}</h3>
    </article>`,
  discover: (i) => `
    <article class="overflow-hidden rounded-3xl bg-card">
      <img src="${i.image}" alt="${i.title}" class="aspect-[4/3] w-full object-cover" />
      <div class="p-5">
        <h3 class="text-xl font-semibold">${i.title}</h3>
        <p class="mt-2 flex items-center gap-2 text-sm"><img src="${i.avatar}" alt="" class="h-6 w-6 rounded-full" /> ${i.creator}</p>
        <div class="mt-4 flex justify-between text-sm">
          <div><p class="text-gray-400">Price</p><p class="font-mono">${i.price}</p></div>
          <div class="text-right"><p class="text-gray-400">Highest Bid</p><p class="font-mono">${i.bid}</p></div>
        </div>
      </div>
    </article>`,
  how: (i) => `
    <article class="rounded-3xl bg-card p-6 text-center">
      <img src="${i.image}" alt="" class="mx-auto h-40 w-40 object-contain" />
      <h3 class="mt-4 text-xl font-semibold">${i.title}</h3>
      <p class="mt-3 text-sm text-gray-300">${i.text}</p>
    </article>`,
};

async function init() {
  try {
    const res = await fetch("/assets/data/data.json");
    const data = await res.json();
    Object.keys(templates).forEach((key) => {
      const box = $(`#${key}-list`);
      if (box) box.innerHTML = data[key].map(templates[key]).join("");
    });
  } catch (err) {
    console.error("Could not load data.json", err);
  }
}
init();
