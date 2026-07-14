function processWeatherData(weatherData) {
  return {
    location: weatherData.address,

    currentTempF: weatherData.currentConditions.temp,
    currentTempC: convertToCelsius(weatherData.currentConditions.temp),

    feelsLikeF: weatherData.currentConditions.feelslike,
    feelsLikeC: convertToCelsius(weatherData.currentConditions.feelslike),

    highTempF: weatherData.days[0].tempmax,
    highTempC: convertToCelsius(weatherData.days[0].tempmax),

    lowTempF: weatherData.days[0].tempmin,
    lowTempC: convertToCelsius(weatherData.days[0].tempmin),

    icon: weatherData.currentConditions.icon,
    conditions: weatherData.currentConditions.conditions,
    sunrise: formatTime(weatherData.currentConditions.sunrise),
    sunset: formatTime(weatherData.currentConditions.sunset),
    chanceOfRain: weatherData.days[0].precipprob,
    
  };
}

function convertToCelsius(fahrenheit) {
  return Number(((fahrenheit - 32) * (5 / 9)).toFixed(1));
}

function formatTime(time) {
  const [hours, minutes] = time.split(":");
  const date = new Date();
  date.setHours(hours, minutes);

  return date.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

export { processWeatherData, convertToCelsius };