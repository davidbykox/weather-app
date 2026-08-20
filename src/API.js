async function getWeather(searchTerm) {
  let request = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${searchTerm}?unitGroup=us&include=days%2Ccurrent%2Calerts%2Chours&key=Q8QSJ76PXE2JTUR8QPDC52DD2&contentType=json`;
  let response = await fetch(request);
  let data = await response.json();
  console.log("Data: ", data);

  return {
    location:
      data.resolvedAddress.charAt(0).toUpperCase() +
      data.resolvedAddress.slice(1),

    tempFahrenheit: data.currentConditions.temp,
    condition: data.currentConditions.conditions,
    humidity: data.currentConditions.humidity,
    windSpeed: data.currentConditions.windspeed,
  };
}

async function getGif(weather) {
  try {
    const response = await fetch(
      `https://api.giphy.com/v1/gifs/search?api_key=uNsbjk1BBZI9dPStuflFhgV2fP30dwvJ&q=${weather}&limit=20`,
    );
    const gifData = await response.json();
    const randomIndex = Math.floor(Math.random() * gifData.data.length);
    return gifData.data[randomIndex].images.original.url;
  } catch (error) {
    console.error("Error fetching GIF:", error);
  }
}

export { getWeather, getGif };
