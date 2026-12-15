const menuBtn = document.querySelector("#menu-btn");
const mobileMenu = document.querySelector("#mobile-menu");
const header = document.querySelector("#header");
const toTopBtn = document.querySelector("#to-top");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
  mobileMenu.classList.toggle("flex");
});

const scorllToSection = (selector) => {
  const target = document.querySelector(selector);
  if (!target) return false;

  const top =
    target.getBoundingClientRect().top + window.scrollY - header.offsetHeight;
  window.scrollTo({ top, behavior: "smooth" });
  return true;
};

document.querySelectorAll('a[href*="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    if (!link.hash || link.pathname !== window.location.pathname) return;
    if (scorllToSection(link.hash)) {
      e.preventDefault();
      mobileMenu.classList.add("hidden");
      mobileMenu.classList.remove("flex");
    }
  });
});

document.querySelectorAll("[data-target]").forEach((btn) => {
  btn.addEventListener("click", () => scrollToSection(btn.dataset.target));
});

window.addEventListener("scroll", () => {
  const show = window.scrollY > 400;
  toTopBtn.classList.toggle("hidden", !show);
  toTopBtn.classList.toggle("flex", show);
});

toTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
