let preference;
try { preference = localStorage.getItem("portfolio-theme"); } catch {}
function applyTheme() {
  const dark = preference !== "light";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  const toggle = document.querySelector("[data-theme-toggle]");
  if (toggle) toggle.setAttribute("aria-pressed", String(dark));
}
applyTheme();

document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  document.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
    preference = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("portfolio-theme", preference); } catch {}
    applyTheme();
  });
});
