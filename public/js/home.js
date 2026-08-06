// public/js/home.js
(() => {
  "use strict";

  async function postTrack(event, props = {}) {
    try {
      await fetch("/track", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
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
    const response = await fetch(url, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(
        `Request failed with ${response.status}`,
      );
    }

    return response.json();
  }

  function initializeStreamingNavigation() {
  const nav = document.querySelector(".cat-nav-wrap");
  const stateText = document.getElementById("siteStateText");

  if (!nav) {
    console.error(
      "Streaming navigation could not find .cat-nav-wrap",
    );

    return;
  }

  console.info("Streaming navigation initialized");

  let lastScroll = 0;
  let scrollBursts = 0;
  let resetTimer = null;
  let ticking = false;

  const getScrollPosition = () =>
    Math.max(
      window.scrollY || 0,
      document.documentElement.scrollTop || 0,
      document.body.scrollTop || 0,
    );

  const updateNavigation = () => {
    const currentScroll = getScrollPosition();
    const speed = Math.abs(currentScroll - lastScroll);

    nav.classList.toggle(
      "is-scrolled",
      currentScroll > 40,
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
  };

  const handleScroll = () => {
    if (ticking) {
      return;
    }

    ticking = true;

    window.requestAnimationFrame(
      updateNavigation,
    );
  };

  updateNavigation();

  window.addEventListener(
    "scroll",
    handleScroll,
    {
      passive: true,
    },
  );

  document.addEventListener(
    "scroll",
    handleScroll,
    {
      passive: true,
      capture: true,
    },
  );
}
  function initializePathwayTracking() {
    document
      .querySelectorAll(
        [
          'a[href="/application-architect"]',
          'a[href="/experience-intelligence"]',
        ].join(","),
      )
      .forEach((link) => {
        link.addEventListener("click", () => {
          const destination =
            link.getAttribute("href");

          postTrack(
            "interactive_pathway_click",
            {
              destination,
            },
          );

          if (
            typeof window.gtag === "function"
          ) {
            window.gtag(
              "event",
              "interactive_pathway_click",
              {
                destination,
              },
            );
          }
        });
      });
  }

  function initializeOutclickTracking() {
    document.addEventListener(
      "click",
      (event) => {
        const link =
          event.target.closest?.(
            "a.store-link[data-appid]",
          );

        if (!link) {
          return;
        }

        const appId =
          link.getAttribute("data-appid");

        if (!appId) {
          return;
        }

        postTrack("app_outclick", {
          appId,
        });

        const counter =
          document.querySelector(
            `.appClicks[data-appid="${CSS.escape(
              appId,
            )}"]`,
          );

        if (counter) {
          const current =
            Number(
              counter.textContent.replace(
                /,/g,
                "",
              ),
            ) || 0;

          counter.textContent = (
            current + 1
          ).toLocaleString();
        }
      },
      {
        capture: true,
      },
    );
  }

  async function initializeCounters() {
    try {
      const stats = await getJSON("/stats");

      const homeViews =
        document.getElementById(
          "homeViews",
        );

      if (
        homeViews &&
        typeof stats.homeViews !==
          "undefined"
      ) {
        homeViews.textContent = Number(
          stats.homeViews || 0,
        ).toLocaleString();
      }
    } catch {
      // Keep placeholder.
    }

    const elements = Array.from(
      document.querySelectorAll(
        ".appClicks[data-appid]",
      ),
    );

    const ids = [
      ...new Set(
        elements
          .map((element) =>
            element.getAttribute(
              "data-appid",
            ),
          )
          .filter(Boolean),
      ),
    ];

    await Promise.all(
      ids.map(async (appId) => {
        try {
          const data = await getJSON(
            `/app-stats?appId=${encodeURIComponent(
              appId,
            )}`,
          );

          const clicks = Number(
            data.clicks || 0,
          ).toLocaleString();

          document
            .querySelectorAll(
              `.appClicks[data-appid="${CSS.escape(
                appId,
              )}"]`,
            )
            .forEach((node) => {
              node.textContent = clicks;
            });
        } catch {
          // Keep placeholder.
        }
      }),
    );
  }

  function initializeMobileNavigation() {
    const button =
      document.querySelector(
        ".cat-nav-burger",
      );

    const menu =
      document.getElementById(
        "catMobileMenu",
      );

    if (!button || !menu) {
      return;
    }

    const closeMenu = () => {
      menu.hidden = true;

      button.setAttribute(
        "aria-expanded",
        "false",
      );
    };

    button.addEventListener(
      "click",
      () => {
        const isOpen = !menu.hidden;

        menu.hidden = isOpen;

        button.setAttribute(
          "aria-expanded",
          String(!isOpen),
        );
      },
    );

    menu.addEventListener(
      "click",
      (event) => {
        if (
          event.target.closest("a")
        ) {
          closeMenu();
        }
      },
    );

    document.addEventListener(
      "keydown",
      (event) => {
        if (event.key === "Escape") {
          closeMenu();
        }
      },
    );

    window.addEventListener(
      "resize",
      () => {
        if (
          window.innerWidth > 720
        ) {
          closeMenu();
        }
      },
    );
  }

  function initializeAdminAccess() {
    const button =
      document.getElementById(
        "adminAccessBtn",
      );

    if (!button) {
      return;
    }

    button.addEventListener(
      "click",
      async (event) => {
        event.preventDefault();

        const password =
          window.prompt(
            "Enter admin password",
          );

        if (!password) {
          return;
        }

        try {
          const response = await fetch(
            "/admin-login",
            {
              method: "POST",
              headers: {
                "Content-Type":
                  "application/json",
              },
              body: JSON.stringify({
                password,
              }),
            },
          );

          if (!response.ok) {
            window.alert(
              "Incorrect password",
            );

            return;
          }

          window.location.href =
            "/admin";
        } catch (error) {
          console.error(
            "Admin login error:",
            error,
          );

          window.alert(
            "Admin login failed",
          );
        }
      },
    );
  }

async function initializeHomePage() {
  console.info("App Intelligence home.js loaded");

  postTrack("home_view");

  initializePathwayTracking();
  initializeOutclickTracking();
  initializeMobileNavigation();
  initializeStreamingNavigation();
  initializeAdminAccess();

  await initializeCounters();
}

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initializeHomePage,
    {
      once: true,
    },
  );
} else {
  initializeHomePage();
}

})();

   const policyTrigger = document.querySelector(".footer-policy-trigger");
const policyLinks = document.querySelector(".footer-policy-links");

if (policyTrigger && policyLinks) {
  policyTrigger.addEventListener("click", () => {
    const isOpen = policyTrigger.getAttribute("aria-expanded") === "true";

    policyTrigger.setAttribute("aria-expanded", String(!isOpen));
    policyLinks.classList.toggle("is-open", !isOpen);
  });

  document.addEventListener("click", (event) => {
    const policyMenu = event.target.closest(".footer-policy-menu");

    if (!policyMenu) {
      policyTrigger.setAttribute("aria-expanded", "false");
      policyLinks.classList.remove("is-open");
    }
  });
}