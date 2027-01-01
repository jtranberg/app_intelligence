/* Explicit, non-PII events. CTA clicks are intent, not completed leads. */
(() => {
  "use strict";
  const allowedEvents = new Set(["project_cta_click", "contact_click", "product_outbound_click"]);
  document.addEventListener("click", (event) => {
    const link = event.target.closest?.("a[data-analytics]");
    if (!link || !allowedEvents.has(link.dataset.analytics)) return;
    if (typeof window.gtag !== "function") return;
    try {
      const parameters = { placement: link.dataset.placement };
      if (link.dataset.product) parameters.product = link.dataset.product;
      window.gtag("event", link.dataset.analytics, parameters);
    } catch {
      // Analytics must not interfere with navigation.
    }
  });
})();
