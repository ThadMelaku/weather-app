import "./styles.css";
import { fetchWeather } from './api.js';
import { processWeatherData } from './weatherData.js';

const weatherForm = document.querySelector('#weather-form');
const locationInput = document.querySelector('#location-input');

weatherForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const location = locationInput.value;
  const weatherData = await fetchWeather(location);

   if (!weatherData) {
    return;
  }
  const processedData = processWeatherData(weatherData);

  console.log(processedData);
});
