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
    sunrise: weatherData.currentConditions.sunrise,
    sunset: weatherData.currentConditions.sunset,
    chanceOfRain: weatherData.days[0].precipprob,
    
  };
}

function convertToCelsius(fahrenheit) {
  return Number(((fahrenheit - 32) * (5 / 9)).toFixed(1));
}

export { processWeatherData, convertToCelsius };