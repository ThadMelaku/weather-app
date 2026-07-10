import "./styles.css";
import { fetchWeather } from "./api.js";
import { processWeatherData, convertToCelsius } from "./weatherData.js";
import { displayWeather, showError, clearWeather } from "./dom.js";
import { preloadIcons } from "./icons.js";

const weatherForm = document.querySelector('#weather-form');
const locationInput = document.querySelector('#location-input');
const celsiusButton = document.querySelector("#celsius-btn");
const fahrenheitButton = document.querySelector("#fahrenheit-btn");

let currentUnit = "F";
let currentWeather = null;

weatherForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const location = locationInput.value.trim();
  const weatherData = await fetchWeather(location);

   if (!weatherData) {
    showError("Location not found.");
    clearWeather();
    currentWeather = null;
    return;
  }
  const processedData = processWeatherData(weatherData);
  currentWeather = processedData;
  console.log(weatherData);

  showError("");
  displayWeather(currentWeather, currentUnit);
  locationInput.value = "";
});

celsiusButton.addEventListener("click", () => {
  currentUnit = "C";

  if (currentWeather) {
    displayWeather(currentWeather, currentUnit);
  }
});

fahrenheitButton.addEventListener("click", () => {
  currentUnit = "F";

  if (currentWeather) {
    displayWeather(currentWeather, currentUnit);
  }
});

preloadIcons();
