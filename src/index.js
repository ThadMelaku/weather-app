import "./styles.css";
import { fetchWeather } from './api.js';
import { processWeatherData } from './weatherData.js';

async function init() {
  const weatherData = await fetchWeather('Vancouver');
  const processedData = processWeatherData(weatherData);
  //console.log(weatherData);
  console.log(processedData);
}

init();

console.log("Weather App");
