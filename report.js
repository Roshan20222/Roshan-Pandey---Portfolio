// The sample statement records amounts in cents to preserve exact totals.
const positions = [
  { symbol: "GCM", currency: "CAD", cost: 55900, value: 67800 },
  { symbol: "STAR", currency: "USD", cost: 244400, value: 272550 },
  { symbol: "TTD", currency: "USD", cost: 531045, value: 692560 }
];
const amount = cents => (cents / 100).toLocaleString("en-US", {minimumFractionDigits: 2, maximumFractionDigits: 2});
document.querySelector("#run-form").addEventListener("submit", event => {
  event.preventDefault();
  const currency = document.querySelector("#currency").value;
  const holdings = positions.filter(row => row.currency === currency);
  const total = holdings.reduce((sum, row) => sum + row.value - row.cost, 0);
  const output = document.querySelector("#output");
  const heading = document.createElement("h4");
  heading.textContent = currency + " " + amount(total) + " unrealized gain";
  const breakdown = document.createElement("ul");
  for (const row of holdings) {
    const item = document.createElement("li");
    item.textContent = row.symbol + " · " + amount(row.value) + " market value − " + amount(row.cost) + " cost = " + amount(row.value - row.cost);
    breakdown.append(item);
  }
  const link = document.createElement("a");
  link.href = "holdings-report.html";
  link.textContent = "Compare with the original report ↗";
  output.replaceChildren(heading, breakdown, link);
});
document.querySelector("#run-form button").disabled = false;
