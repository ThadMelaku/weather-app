import { weatherIcons } from "./icons.js";

function getTemp(weather, type, unit) {
  return weather[`${type}${unit}`];
}

function displayWeather(weather, unit) {
  const weatherDisplay = document.querySelector("#weather-display");
  const icon = weatherIcons[weather.icon] || weatherIcons.unknown;

  const currentTemp = getTemp(weather, "currentTemp", unit);
  const feelsLike = getTemp(weather, "feelsLike", unit);
  const highTemp = getTemp(weather, "highTemp", unit);
  const lowTemp = getTemp(weather, "lowTemp", unit);

  weatherDisplay.innerHTML = `
    <article class="weather-card">
      <div class="weather-heading">
        <div>
          <h2>${weather.location}</h2>
          <p class="conditions">${weather.conditions}</p>
        </div>

        <img
          class="weather-icon"
          src="${icon}"
          alt="${weather.conditions}"
        />
      </div>

      <div class="current-weather">
        <p class="current-temperature">${currentTemp}°${unit}</p>
        <p>Feels like ${feelsLike}°${unit}</p>
      </div>

      <div class="weather-details">
        <div class="detail">
          <span>High</span>
          <strong>${highTemp}°${unit}</strong>
        </div>

        <div class="detail">
          <span>Low</span>
          <strong>${lowTemp}°${unit}</strong>
        </div>

        <div class="detail">
          <span>Rain</span>
          <strong>${weather.chanceOfRain}%</strong>
        </div>

        <div class="detail">
          <span>Sunrise</span>
          <strong>${weather.sunrise}</strong>
        </div>

        <div class="detail">
          <span>Sunset</span>
          <strong>${weather.sunset}</strong>
        </div>
      </div>
    </article>
  `;
}

function showError(message) {
  const errorMessage = document.querySelector("#error-message");
  errorMessage.textContent = message;
}

function clearWeather() {
  const weatherDisplay = document.querySelector("#weather-display");
  weatherDisplay.innerHTML = "";
}

function updateBackground(icon) {
  document.body.className = "";
  document.body.classList.add(icon);
}
function showLoading() {
  const weatherDisplay = document.querySelector("#weather-display");

  weatherDisplay.innerHTML = `
    <div class="loading">
      <div class="spinner"></div>
      <p>Loading weather...</p>
    </div>
  `;
}

export {
  displayWeather,
  showError,
  clearWeather,
  updateBackground,
  showLoading,
};