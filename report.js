const reports = {
  USD: { gain: "+1,896.65", value: "9,651.10", cost: "7,754.45", ratio: "80.35%" },
  CAD: { gain: "+119.00", value: "678.00", cost: "559.00", ratio: "82.45%" }
};
const buttons = document.querySelectorAll("[data-code]");
for (const button of buttons) {
  button.addEventListener("click", () => {
    const report = reports[button.dataset.code];
    for (const key of ["gain", "value", "cost"]) {
      document.getElementById(key).textContent = report[key];
    }
    document.getElementById("basis").style.width = report.ratio;
    for (const item of buttons) item.setAttribute("aria-pressed", String(item === button));
  });
}
