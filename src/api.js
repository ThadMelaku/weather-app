const API_KEY = "MVTG3FS5JCXJUFARHAA8Y3XMY";

async function fetchWeather(location) {
  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(location)}?key=${API_KEY}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const weatherData = await response.json();

    //console.log(weatherData);
    return(weatherData);

  } catch (error) {
    console.error(error);
  }
}

export { fetchWeather };