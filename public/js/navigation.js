document.addEventListener("DOMContentLoaded", () => {
  const navWrap = document.querySelector(".cat-nav-wrap");
  const burger = document.querySelector(".cat-nav-burger");
  const mobileMenu = document.getElementById("catMobileMenu");
  const stateText = document.getElementById("siteStateText");

  if (!navWrap) {
    return;
  }

  const collapseThreshold = 40;
  const desktopBreakpoint = 900;

  let ticking = false;
  let lastScroll = 0;
  let scrollBursts = 0;
  let resetTimer = null;

  function getScrollPosition() {
    return Math.max(
      window.scrollY || 0,
      document.documentElement.scrollTop || 0,
      document.body.scrollTop || 0,
    );
  }

  function setMenuState(isOpen) {
    if (!burger || !mobileMenu) {
      return;
    }

    mobileMenu.hidden = !isOpen;

    burger.setAttribute(
      "aria-expanded",
      String(isOpen),
    );

    burger.setAttribute(
      "aria-label",
      isOpen ? "Close menu" : "Open menu",
    );

    navWrap.classList.toggle(
      "mobile-menu-open",
      isOpen,
    );
  }

  function closeMobileMenu() {
    setMenuState(false);
  }

  function updateNavigation() {
    const currentScroll = getScrollPosition();
    const speed = Math.abs(
      currentScroll - lastScroll,
    );

    navWrap.classList.toggle(
      "is-scrolled",
      currentScroll > collapseThreshold,
    );

    if (speed > 80) {
      scrollBursts += 1;
    }

    if (stateText) {
      if (scrollBursts > 6) {
        stateText.textContent =
          "Reading Signal: Searching";
      } else if (currentScroll > 600) {
        stateText.textContent =
          "Reading Signal: Engaged";
      } else {
        stateText.textContent =
          "Reading Signal: Calm";
      }
    }

    lastScroll = currentScroll;
    ticking = false;

    window.clearTimeout(resetTimer);

    resetTimer = window.setTimeout(() => {
      scrollBursts = 0;

      if (stateText) {
        stateText.textContent =
          getScrollPosition() > 600
            ? "Reading Signal: Engaged"
            : "Reading Signal: Calm";
      }
    }, 2500);
  }

  function handleScroll() {
    if (ticking) {
      return;
    }

    ticking = true;
    window.requestAnimationFrame(
      updateNavigation,
    );
  }

  if (burger && mobileMenu) {
    closeMobileMenu();

    burger.addEventListener("click", (event) => {
      event.preventDefault();

      const isOpen =
        burger.getAttribute("aria-expanded") ===
        "true";

      setMenuState(!isOpen);
    });

    mobileMenu.addEventListener(
      "click",
      (event) => {
        if (event.target.closest("a")) {
          closeMobileMenu();
        }
      },
    );

    document.addEventListener(
      "click",
      (event) => {
        const isOpen =
          burger.getAttribute("aria-expanded") ===
          "true";

        if (
          isOpen &&
          !navWrap.contains(event.target)
        ) {
          closeMobileMenu();
        }
      },
    );

    document.addEventListener(
      "keydown",
      (event) => {
        if (event.key === "Escape") {
          closeMobileMenu();
          burger.focus();
        }
      },
    );

    window.addEventListener("resize", () => {
      if (
        window.innerWidth >
        desktopBreakpoint
      ) {
        closeMobileMenu();
      }
    });
  }

  window.addEventListener(
    "scroll",
    handleScroll,
    { passive: true },
  );

  updateNavigation();
});