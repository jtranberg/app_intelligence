document.addEventListener("DOMContentLoaded", () => {
  const navWrap = document.querySelector(".cat-nav-wrap");
  const burger = document.querySelector(".cat-nav-burger");
  const mobileMenu = document.getElementById("catMobileMenu");

  if (!navWrap) {
    return;
  }

  const collapseThreshold = 80;
  let ticking = false;

  function updateNavState() {
    const isScrolled = window.scrollY > collapseThreshold;

    /*
     * This class must match the collapsed-navigation CSS.
     * The homepage navigation commonly uses "is-scrolled".
     */
    navWrap.classList.toggle("is-scrolled", isScrolled);

    ticking = false;
  }

  function handleScroll() {
    if (ticking) {
      return;
    }

    ticking = true;
    window.requestAnimationFrame(updateNavState);
  }

  function closeMobileMenu() {
    if (!burger || !mobileMenu) {
      return;
    }

    mobileMenu.hidden = true;
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Open menu");
  }

  if (burger && mobileMenu) {
    burger.addEventListener("click", () => {
      const isOpen = burger.getAttribute("aria-expanded") === "true";
      const nextIsOpen = !isOpen;

      burger.setAttribute("aria-expanded", String(nextIsOpen));
      burger.setAttribute(
        "aria-label",
        nextIsOpen ? "Close menu" : "Open menu"
      );

      mobileMenu.hidden = !nextIsOpen;
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });
  }

  window.addEventListener("scroll", handleScroll, { passive: true });

  updateNavState();
});