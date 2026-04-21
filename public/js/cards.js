document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".card-collapsible").forEach(card => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a")) return; // don’t toggle when clicking links
      card.classList.toggle("expanded");
    });
  });
});