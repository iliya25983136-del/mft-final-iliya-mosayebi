const selcTor = (sel) => document.querySelector(sel);

const render = (selector, html) => {
  const box = selcTor(selector);
  if (box) box.innerHTML = html;
};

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
  <article class="rounded-3xl bg-card px-4 py-4 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/20 relative flex items-center gap-4 text-left transition duration-300 md:gap-5 lg:flex-col lg:gap-0 lg:pt-5 lg:pb-6 lg:text-center">
    <div class="relative shrink-0 lg:static">
      <span class="top-0 left-0 -mt-1.5 -ml-1.5 h-6 w-6 bg-bg font-mono text-xs text-gray-400 absolute z-10 flex items-center justify-center rounded-full lg:top-4 lg:left-4 lg:mt-0 lg:ml-0 lg:h-7 lg:w-7 lg:text-sm">${index + 1}</span>
      <img src="${creator.image}" alt="${creator.name}" class="h-15 w-15 rounded-full object-cover md:h-14 md:w-14 lg:h-30 lg:w-30" />
    </div>
    <div class="min-w-0 lg:mt-5">
      <h3 class="text-xl font-semibold">${creator.name}</h3>
      <p class="mt-1 text-xs text-gray-400 md:text-sm lg:mt-2 lg:text-sm">
        Total Sales: <span class="font-mono text-white">${creator.total_sales} ${creator.currency}</span>
      </p>
    </div>
  </article>`;

const renderCategory = (category) => `
  <article class="rounded-2xl bg-card hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/20 overflow-hidden transition duration-300">
    <div class="relative overflow-hidden">
      <img src="${category.image}" alt="" class="blur-md aspect-square w-full scale-110 object-cover" />
      <img src="${category.icon}" alt="" class="h-11 w-11 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 md:h-10 md:w-10 lg:h-16 lg:w-16" />
    </div>
    <h3 class="px-4 py-3.5 text-base font-semibold md:px-3 md:py-4 md:text-sm lg:px-6 lg:py-6 lg:text-lg">${category.name}</h3>
  </article>`;

const renderDiscover = (nft, creatorsById) => {
  const creator = creatorsById.get(nft.creator_id);

  return `
    <article class="rounded-2xl bg-card hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/20 overflow-hidden transition duration-300">
      <img src="${nft.image}" alt="${nft.name}" class="aspect-square w-full object-cover" />
      <div class="p-5 md:p-6">
        <h3 class="text-xl font-semibold md:text-2xl">${nft.name}</h3>
        <p class="mt-3 gap-3 font-mono text-sm flex items-center md:text-base">
          <img src="${creator?.image ?? ""}" alt="" class="h-6 w-6 rounded-full object-cover" />
          ${creator?.name ?? ""}
        </p>
        <div class="mt-5 flex justify-between md:mt-6">
          <div>
            <p class="font-mono text-xs text-gray-400">Price</p>
            <p class="mt-2 font-mono text-sm md:text-base">${nft.price.amount} ${nft.price.currency}</p>
          </div>
          <div class="text-right">
            <p class="font-mono text-xs text-gray-400">Highest Bid</p>
            <p class="mt-2 font-mono text-sm md:text-base">${nft.highest_bid.amount} ${nft.highest_bid.currency}</p>
          </div>
        </div>
      </div>
    </article>`;
};

const renderHow = (step) => `
  <article class="hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/20 gap-4 rounded-3xl bg-card p-5 text-left flex flex-row items-center transition duration-300 md:flex-col md:items-center md:gap-4 md:p-5 md:text-center lg:gap-7.5 lg:p-7.5">
    <img src="${step.image}" alt="" class="h-25 w-25 shrink-0 object-contain md:h-28 md:w-28 lg:h-57.5 lg:w-57.5" />
    <div class="gap-2 flex flex-col md:gap-2.5 lg:gap-3">
      <h3 class="text-base font-semibold md:text-lg lg:text-2xl">${step.title}</h3>
      <p class="text-xs leading-snug md:text-[13px] lg:text-base">${step.text}</p>
    </div>
  </article>`;

init();
