import clearDay from "./assets/icons/clear-day.svg";
import clearNight from "./assets/icons/clear-night.svg";

import partlyCloudyDay from "./assets/icons/partly-cloudy-day.svg";
import partlyCloudyNight from "./assets/icons/partly-cloudy-night.svg";

import cloudy from "./assets/icons/cloudy.svg";

import rain from "./assets/icons/rain.svg";
import snow from "./assets/icons/snow.svg";
import snowShowersDay from "./assets/icons/snow-showers-day.svg";
import snowShowersNight from "./assets/icons/snow-showers-night.svg";

import showersDay from "./assets/icons/showers-day.svg";
import showersNight from "./assets/icons/showers-night.svg";

import thunderRain from "./assets/icons/thunder-rain.svg";
import thunderShowersDay from "./assets/icons/thunder-showers-day.svg";
import thunderShowersNight from "./assets/icons/thunder-showers-night.svg";

import fog from "./assets/icons/fog.svg";
import wind from "./assets/icons/wind.svg";

import unknown from "./assets/icons/unknown.svg";

const weatherIcons = {
  "clear-day": clearDay,
  "clear-night": clearNight,

  "partly-cloudy-day": partlyCloudyDay,
  "partly-cloudy-night": partlyCloudyNight,

  cloudy,

  rain,
  snow,
  "snow-showers-day": snowShowersDay,
  "snow-showers-night": snowShowersNight,

  "showers-day": showersDay,
  "showers-night": showersNight,

  "thunder-rain": thunderRain,
  "thunder-showers-day": thunderShowersDay,
  "thunder-showers-night": thunderShowersNight,

  fog,
  wind,
  unknown,
};

function preloadIcons() {
  const iconCache = document.querySelector("#icon-cache");

  Object.values(weatherIcons).forEach((iconSrc) => {
    const img = document.createElement("img");

    img.src = iconSrc;
    img.style.width = "1px";
    img.style.height = "1px";
    img.style.opacity = "0";

    iconCache.appendChild(img);
  });
}

export { weatherIcons, preloadIcons };

