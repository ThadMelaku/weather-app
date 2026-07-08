import "./styles.css";
import { fetchWeather } from './api.js';

async function init() {
  const weatherData = await fetchWeather('Vancouver');
  console.log(weatherData);
}

init();

console.log("Weather App");
