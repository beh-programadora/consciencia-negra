/* ------------------------------
   THEME SWITCHER
--------------------------------*/
const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    themeToggle.setAttribute(
      "aria-pressed",
      document.body.classList.contains("dark-theme")
    );
    themeToggle.textContent = document.body.classList.contains("dark-theme")
      ? "🌙"
      : "☀️";

    localStorage.setItem(
      "theme",
      document.body.classList.contains("dark-theme") ? "dark" : "light"
    );
  });

  // Load saved theme
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-theme");
    themeToggle.textContent = "🌙";
  }
}

/* ------------------------------
   FILTER PERSONALIDADES
--------------------------------*/
const inputFiltro = document.getElementById("filtro-area");

if (inputFiltro) {
  inputFiltro.addEventListener("input", function () {
    const termo = this.value.toLowerCase();
    const cards = document.querySelectorAll(".persona-card");

    cards.forEach(card => {
      const area = card.dataset.area.toLowerCase();
      card.style.display = area.includes(termo) ? "block" : "none";
    });
  });
}

/* ------------------------------
   SMOOTH SCROLL
--------------------------------*/
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});
