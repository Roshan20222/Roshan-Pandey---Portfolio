const localClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kathmandu", hour: "2-digit", minute: "2-digit", second: "2-digit"
});
function tick() {
  document.querySelector("#clock").textContent = localClock.format(new Date()) + " NPT";
}
tick();
setInterval(tick, 1000);

async function updateWeather() {
  const weather = document.querySelector("#weather");
  try {
    const url = "https://api.open-meteo.com/v1/forecast?latitude=27.7172&longitude=85.3240&current=temperature_2m&timezone=Asia%2FKathmandu";
    const response = await fetch(url, {signal: AbortSignal.timeout(12000)});
    if (!response.ok) throw Error("Weather service unavailable");
    const { current } = await response.json();
    if (!Number.isFinite(current.temperature_2m)) throw Error("Missing temperature");
    weather.textContent = current.temperature_2m + " °C";
    weather.title = "Open-Meteo · " + current.time.replace("T", " ") + " Kathmandu time";
  } catch {
    weather.textContent = "Weather unavailable";
  }
}
updateWeather();
setInterval(updateWeather, 15 * 60 * 1000);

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
