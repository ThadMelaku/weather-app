import { weatherIcons } from "./icons.js";

function displayWeather(weather, unit) {
  const weatherDisplay = document.querySelector("#weather-display");
  const icon = weatherIcons[weather.icon] || weatherIcons.unknown;

  const currentTemp =
    unit === "F" ? weather.currentTempF : weather.currentTempC;

  const feelsLike =
    unit === "F" ? weather.feelsLikeF : weather.feelsLikeC;

  const highTemp =
    unit === "F" ? weather.highTempF : weather.highTempC;

  const lowTemp =
    unit === "F" ? weather.lowTempF : weather.lowTempC;

  weatherDisplay.innerHTML = `
    <h2>${weather.location}</h2>
    <img class="weather-icon" src="${icon}" alt="${weather.conditions}" />
    <p>Conditions: ${weather.conditions}</p>
    <p>Temperature: ${currentTemp}°</p>
    <p>Feels like: ${feelsLike}°</p>
    <p>High: ${highTemp}°</p>
    <p>Low: ${lowTemp}°</p>
    <p>Chance of rain: ${weather.chanceOfRain}%</p>
    <p>Sunrise: ${weather.sunrise}</p>
    <p>Sunset: ${weather.sunset}</p>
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

export { displayWeather, showError, clearWeather };