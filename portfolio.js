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
// Preserve bookmarks shared before the project walkthrough moved.
if (location.hash === "#lab") location.replace("stock-portfolio.html#run");
