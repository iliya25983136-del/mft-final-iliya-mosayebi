async function init() {
  try {
    const res = await fetch("/assets/data/data.json");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    const creators = data.creators ?? [];
    const creatorsById = new Map(
      creators.map((creator) => [creator.id, creator]),
    );

    render(
      "#trending-list",
      (data.collections ?? [])
        .map((collection) => renderTrending(collection, creatorsById))
        .join(""),
    );
    render("#creators-list", creators.map(renderCreator).join(""));
    render(
      "#categories-list",
      (data.categories ?? []).map(renderCategory).join(""),
    );
    render(
      "#discover-list",
      (data.nfts ?? [])
        .map((nft) => renderDiscover(nft, creatorsById))
        .join(""),
    );
    render("#how-list", (data.how ?? []).map(renderHow).join(""));
  } catch (err) {
    console.error("Could not load data.json", err);
  }
}

const selcTor = (sel) => document.querySelector(sel);

const render = (selector, html) => {
  const box = selcTor(selector);
  if (box) box.innerHTML = html;
};

const renderTrending = (collection, creatorsById) => {
  const creator = creatorsById.get(collection.creator_id);
  const [cover, ...thumbs] = collection.images;
  return `<article class="hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/20 flex flex-col transition duration-300">
      <img src="${cover}" alt="${collection.name}" class="rounded-2xl aspect-square w-full object-cover" />
      <div class="mt-3 gap-3 flex">
        ${thumbs
          .map(
            (thumb) =>
              `<img src="${thumb}" alt="" class="w-0 rounded-2xl aspect-square flex-1 object-cover" />`,
          )
          .join("")}
        <span class="w-0 rounded-2xl bg-primary font-mono text-base font-bold flex aspect-square flex-1 items-center justify-center">${collection.total_items}+</span>
      </div>
      <h3 class="mt-5 text-2xl font-semibold">${collection.name}</h3>
      <p class="mt-3 gap-3 flex items-center">
        <img src="${creator?.image ?? ""}" alt="" class="h-6 w-6 rounded-full" />
        ${creator?.name ?? ""}
      </p>
    </article>`;
};

const renderCreator = (creator, index) => `
  <article class="rounded-3xl bg-card px-4 pt-5 pb-6 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/20 relative flex flex-col items-center text-center transition duration-300">
    <span class="top-4 left-4 h-7 w-7 bg-bg font-mono text-sm text-gray-400 absolute flex items-center justify-center rounded-full">${index + 1}</span>
    <img src="${creator.image}" alt="${creator.name}" class="h-30 w-30 rounded-full object-cover" />
    <h3 class="mt-5 text-xl font-semibold">${creator.name}</h3>
    <p class="mt-2 text-sm text-gray-400">
      Total Sales: <span class="font-mono text-white">${creator.total_sales} ${creator.currency}</span>
    </p>
  </article>`;

const renderCategory = (category) => `
  <article class="rounded-2xl bg-card hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/20 overflow-hidden transition duration-300">
    <div class="relative overflow-hidden">
      <img src="${category.image}" alt="" class="blur-md aspect-square w-full scale-110 object-cover" />
      <img src="${category.icon}" alt="" class="h-16 w-16 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
    </div>
    <h3 class="px-6 py-6 text-lg font-semibold">${category.name}</h3>
  </article>`;

const renderDiscover = (nft, creatorsById) => {
  const creator = creatorsById.get(nft.creator_id);

  return `
    <article class="rounded-2xl bg-card hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/20 overflow-hidden transition duration-300">
      <img src="${nft.image}" alt="${nft.name}" class="aspect-square w-full object-cover" />
      <div class="p-6">
        <h3 class="text-2xl font-semibold">${nft.name}</h3>
        <p class="mt-3 gap-3 font-mono text-base flex items-center">
          <img src="${creator?.image ?? ""}" alt="" class="h-6 w-6 rounded-full object-cover" />
          ${creator?.name ?? ""}
        </p>
        <div class="mt-6 flex justify-between">
          <div>
            <p class="font-mono text-xs text-gray-400">Price</p>
            <p class="mt-2 font-mono text-base">${nft.price.amount} ${nft.price.currency}</p>
          </div>
          <div class="text-right">
            <p class="font-mono text-xs text-gray-400">Highest Bid</p>
            <p class="mt-2 font-mono text-base">${nft.highest_bid.amount} ${nft.highest_bid.currency}</p>
          </div>
        </div>
      </div>
    </article>`;
};

const renderHow = (step) => `
  <article class="gap-7.5 rounded-3xl bg-card p-7.5 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/20 flex flex-col items-center text-center transition duration-300">
    <img src="${step.image}" alt="" class="h-57.5 w-57.5 object-contain" />
    <div class="gap-3 flex flex-col">
      <h3 class="text-2xl font-semibold">${step.title}</h3>
      <p class="text-base leading-snug">${step.text}</p>
    </div>
  </article>`;

init();
