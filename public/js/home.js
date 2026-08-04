// public/js/home.js
(() => {
  "use strict";

  async function postTrack(event, props = {}) {
    try {
      await fetch("/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event,
          props,
          path: window.location.pathname,
          ts: Date.now(),
        }),
        keepalive: true,
      });
    } catch {
      // Tracking must never interrupt the page.
    }
  }

  async function getJSON(url) {
    const response = await fetch(url, { cache: "no-store" });

    if (!response.ok) {
      throw new Error(`Request failed with ${response.status}`);
    }

    return response.json();
  }

  function initializePathwayTracking() {
    document
      .querySelectorAll(
        'a[href="/application-architect"], a[href="/experience-intelligence"]'
      )
      .forEach((link) => {
        link.addEventListener("click", () => {
          const destination = link.getAttribute("href");

          postTrack("interactive_pathway_click", { destination });

          if (typeof window.gtag === "function") {
            window.gtag("event", "interactive_pathway_click", {
              destination,
            });
          }
        });
      });
  }

  function initializeOutclickTracking() {
    document.addEventListener(
      "click",
      (event) => {
        const link = event.target.closest?.(
          "a.store-link[data-appid]"
        );

        if (!link) return;

        const appId = link.getAttribute("data-appid");
        if (!appId) return;

        postTrack("app_outclick", { appId });

        const counter = document.querySelector(
          `.appClicks[data-appid="${CSS.escape(appId)}"]`
        );

        if (counter) {
          const current =
            Number(counter.textContent.replace(/,/g, "")) || 0;
          counter.textContent = (current + 1).toLocaleString();
        }
      },
      { capture: true }
    );
  }

  async function initializeCounters() {
    try {
      const stats = await getJSON("/stats");
      const homeViews = document.getElementById("homeViews");

      if (homeViews && typeof stats.homeViews !== "undefined") {
        homeViews.textContent = Number(
          stats.homeViews || 0
        ).toLocaleString();
      }
    } catch {
      // Keep placeholder.
    }

    const elements = Array.from(
      document.querySelectorAll(".appClicks[data-appid]")
    );

    const ids = [
      ...new Set(
        elements
          .map((element) => element.getAttribute("data-appid"))
          .filter(Boolean)
      ),
    ];

    await Promise.all(
      ids.map(async (appId) => {
        try {
          const data = await getJSON(
            `/app-stats?appId=${encodeURIComponent(appId)}`
          );

          const clicks = Number(data.clicks || 0).toLocaleString();

          document
            .querySelectorAll(
              `.appClicks[data-appid="${CSS.escape(appId)}"]`
            )
            .forEach((node) => {
              node.textContent = clicks;
            });
        } catch {
          // Keep placeholder.
        }
      })
    );
  }

  function initializeMobileNavigation() {
    const button = document.querySelector(".cat-nav-burger");
    const menu = document.getElementById("catMobileMenu");

    if (!button || !menu) return;

    const closeMenu = () => {
      menu.hidden = true;
      button.setAttribute("aria-expanded", "false");
    };

    button.addEventListener("click", () => {
      const isOpen = !menu.hidden;
      menu.hidden = isOpen;
      button.setAttribute("aria-expanded", String(!isOpen));
    });

    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 720) closeMenu();
    });
  }

  function initializeStickyNavigation() {
    const navigation = document.querySelector(".cat-nav-wrap");
    if (!navigation) return;

    const update = () => {
      navigation.classList.toggle(
        "is-scrolled",
        window.scrollY > 40
      );
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  function initializeReadingSignal() {
    const stateText = document.getElementById("siteStateText");
    if (!stateText) return;

    let lastScroll = window.scrollY;
    let bursts = 0;
    let resetTimer;

    window.addEventListener(
      "scroll",
      () => {
        const current = window.scrollY;
        const speed = Math.abs(current - lastScroll);

        if (speed > 80) bursts += 1;
        lastScroll = current;

        if (bursts > 6) {
          stateText.textContent = "Reading Signal: Searching";
        } else if (current > 600) {
          stateText.textContent = "Reading Signal: Engaged";
        } else {
          stateText.textContent = "Reading Signal: Calm";
        }

        window.clearTimeout(resetTimer);

        resetTimer = window.setTimeout(() => {
          bursts = 0;
          stateText.textContent = "Reading Signal: Calm";
        }, 2500);
      },
      { passive: true }
    );
  }

  function initializeAdminAccess() {
    const button = document.getElementById("adminAccessBtn");
    if (!button) return;

    button.addEventListener("click", async (event) => {
      event.preventDefault();

      const password = window.prompt("Enter admin password");
      if (!password) return;

      try {
        const response = await fetch("/admin-login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password }),
        });

        if (!response.ok) {
          window.alert("Incorrect password");
          return;
        }

        window.location.href = "/admin";
      } catch (error) {
        console.error("Admin login error:", error);
        window.alert("Admin login failed");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", async () => {
    postTrack("home_view");

    initializePathwayTracking();
    initializeOutclickTracking();
    initializeMobileNavigation();
    initializeStickyNavigation();
    initializeReadingSignal();
    initializeAdminAccess();

    await initializeCounters();
  });
})();
