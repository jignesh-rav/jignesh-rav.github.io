/* Small, dependency-free interactions for the showcase site. */
(function () {
  "use strict";

  document.documentElement.classList.remove("no-js");

  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-nav-toggle]");

  function setHeaderState() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  const iconOpen = toggle ? toggle.querySelector(".nav-icon-open") : null;
  const iconClose = toggle ? toggle.querySelector(".nav-icon-close") : null;

  function syncNavIcons(isOpen) {
    if (iconOpen) iconOpen.hidden = isOpen;
    if (iconClose) iconClose.hidden = !isOpen;
  }

  function closeNav() {
    if (!header || !toggle) return;
    header.setAttribute("data-open", "false");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    syncNavIcons(false);
  }

  function openNav() {
    if (!header || !toggle) return;
    header.setAttribute("data-open", "true");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
    syncNavIcons(true);
  }

  if (toggle && header) {
    toggle.addEventListener("click", function () {
      const isOpen = header.getAttribute("data-open") === "true";
      if (isOpen) closeNav();
      else openNav();
    });

    header.querySelectorAll(".nav a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });

    document.addEventListener("click", function (event) {
      if (!header.contains(event.target)) closeNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1020) closeNav();
    });
  }

  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });

  const revealItems = document.querySelectorAll("[data-reveal]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (item) {
      item.classList.add("is-inview");
    });
    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-inview");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );

  revealItems.forEach(function (item) {
    observer.observe(item);
  });
})();
