const scheme = window.matchMedia("(prefers-color-scheme: dark)");
let preference;
try { preference = localStorage.getItem("portfolio-theme"); } catch {}
function applyTheme() {
  const dark = preference ? preference === "dark" : scheme.matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  const toggle = document.querySelector("[data-theme-toggle]");
  if (toggle) toggle.setAttribute("aria-pressed", String(dark));
}
applyTheme();
scheme.addEventListener("change", applyTheme);
document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  document.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
    preference = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("portfolio-theme", preference); } catch {}
    applyTheme();
  });
});
