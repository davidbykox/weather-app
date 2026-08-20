const input = document.querySelector("input");
const switchBtn = document.querySelector("#switch");
const tempUnit = document.querySelector("#unit");
const tempDegrees = document.querySelector("#temp");
const img = document.querySelector("img");
const loader = document.getElementById("loader");
const weatherCard = document.querySelector(".weather-card");

function displayWeather(weather) {
  document.querySelector("#location").textContent = weather.location;
  document.querySelector("#temp").textContent = weather.tempFahrenheit;
  document.querySelector("#condition").textContent = weather.condition;
  document.querySelector("#humidity").textContent = weather.humidity;
  document.querySelector("#wind").textContent = weather.windSpeed;
}

function displayGif(url) {
  img.src = url;
}

function showLoader() {
  loader.style.display = "block";
  weatherCard.style.display = "none";
}

function hideLoader() {
  loader.style.display = "none";
  weatherCard.style.display = "block";
}

function switchTemp(degrees) {
  if (tempUnit.textContent.trim() === "°F") {
    let celsius = ((degrees - 32) * 5) / 9;
    let celsiusClean = celsius.toFixed(1);
    switchBtn.textContent = "Switch to °F";
    tempUnit.textContent = "°C";
    tempDegrees.textContent = celsiusClean;
  } else {
    let fahrenheit = (degrees * 9) / 5 + 32;
    let fahrenheitClean = fahrenheit.toFixed(1);
    switchBtn.textContent = "Switch to °C";
    tempUnit.textContent = "°F";
    tempDegrees.textContent = fahrenheitClean;
  }
}

export {
  input,
  switchBtn,
  tempDegrees,
  displayWeather,
  displayGif,
  showLoader,
  hideLoader,
  switchTemp,
};
