const searchInput = document.getElementById("searchInput");
const searchBtn = document.querySelector(".subscribe-box button");
const weatherContainer = document.getElementById("weatherContainer");

const API_KEY = "91b4c45331db40aa94012212250811";

async function getWeather(city) {
  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=3`
    );
    const data = await response.json();

    if (data.error) {
      weatherContainer.innerHTML = `<p class="text-danger">❌ ${data.error.message}</p>`;
      return;
    }

    displayWeather(data);
  } catch (error) {
    console.error("Error fetching weather:", error);
    weatherContainer.innerHTML = `<p class="text-danger">❌ Failed to fetch weather data.</p>`;
  }
}

function displayWeather(data) {
  const days = data.forecast.forecastday;
  let html = "";

  days.forEach((day, index) => {
    const date = new Date(day.date);
    const weekday = date.toLocaleDateString("en-US", { weekday: "long" });

    const cityName = data.location.name;
    const temp = day.day.avgtemp_c;
    const icon = day.day.condition.icon.startsWith("//") ? `https:${day.day.condition.icon}` : day.day.condition.icon;
    const condition = day.day.condition.text;
    const humidity = day.day.avghumidity;
    const wind = day.day.maxwind_kph;

    html += `
      <div class="col-md-4">
        <div class="weather-box p-4 rounded-4 shadow text-center">
          <h5 class="mb-3">
            ${weekday} 
            <span class="small-temp">${date.getDate()} ${date.toLocaleString("en-US", { month: "long" })}</span>
          </h5>
          ${index === 0 ? `<h3>${cityName}</h3>` : ""}
          <div class="big-temp fs-1 fw-bold">${temp}°C</div>
          <div class="icon my-3">
            <img src="${icon}" alt="${condition}">
          </div>
          <p class="fw-semibold">${condition}</p>
          <div class="d-flex justify-content-center gap-3 small-temp mt-3 text-muted">
            <span><i class="fas fa-tint"></i> ${humidity}%</span>
            <span><i class="fas fa-wind"></i> ${wind} km/h</span>
          </div>
        </div>
      </div>
    `;
  });

  weatherContainer.innerHTML = html;
}

searchBtn.addEventListener("click", () => {
  const city = searchInput.value.trim();
  if (city) getWeather(city);
  else weatherContainer.innerHTML = `<p class="text-warning">⚠️ Please enter a city name.</p>`;
});
