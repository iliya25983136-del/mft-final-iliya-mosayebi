import $ from "jquery";

// Hamburger menu
$("#menu-btn").on("click", () => {
  $("#mobile-menu").toggleClass("hidden flex");
});

// Smooth scroll for in-page links
$('a[href^="#"], a[href^="/#"]').on("click", function (e) {
  const hash = this.hash;
  const $target = hash ? $(hash) : $();
  if (!$target.length) return;
  e.preventDefault();
  $("html, body").animate({ scrollTop: $target.offset().top - 80 }, 600);
  $("#mobile-menu").addClass("hidden").removeClass("flex");
});

// Back to top button
const $toTop = $("#to-top");
$(window).on("scroll", () => {
  $toTop
    .toggleClass("hidden", $(window).scrollTop() < 400)
    .toggleClass("flex", $(window).scrollTop() >= 400);
});
$toTop.on("click", () => $("html, body").animate({ scrollTop: 0 }, 600));
