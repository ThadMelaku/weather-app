function processWeatherData(weatherData) {
  return {
    location: weatherData.address,

    currentTemp: weatherData.currentConditions.temp,
    feelsLike: weatherData.currentConditions.feelslike,
    conditions: weatherData.currentConditions.conditions,

    sunrise: weatherData.currentConditions.sunrise,
    sunset: weatherData.currentConditions.sunset,

    chanceOfRain: weatherData.days[0].precipprob,

    highTemp: weatherData.days[0].tempmax,
    lowTemp: weatherData.days[0].tempmin,
    
  };
}

export { processWeatherData };