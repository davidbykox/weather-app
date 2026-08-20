import "./style.css";
import { getWeather, getGif } from "./API.js";

import {
  input,
  switchBtn,
  tempDegrees,
  displayWeather,
  displayGif,
  showLoader,
  hideLoader,
  switchTemp,
} from "./DOM.js";

let form = document.querySelector("form");
let searchTerm = "Dubai";

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  searchTerm = input.value.trim();
  if (!searchTerm) return;
  showLoader();

  try {
    const weather = await getWeather(searchTerm);

    displayWeather(weather);

    const gifUrl = await getGif(weather.condition);

    displayGif(gifUrl);
  } catch (error) {
    console.error(error);
  } finally {
    hideLoader();
  }
});

switchBtn.addEventListener("click", (event) => {
  event.preventDefault();

  switchTemp(tempDegrees.textContent);
});

getWeather(searchTerm).then((res) => {
  displayWeather(res);
  getGif(res.condition).then((gifRes) => displayGif(gifRes));
});
