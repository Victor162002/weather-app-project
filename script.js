const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const tempValue = document.getElementById("temp-value");
const cityValue = document.getElementById("city-value");
const humidityValue = document.getElementById("humidity-value");
const windValue = document.getElementById("wind-value");
const errorMsg = document.getElementById("error-msg");

async function checkWeather(cityName) {
  try {
    // Step 1: Get latitude and longitude for the city using Open-Meteo Geocoding API
    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1`,
    );
    const geoData = await geoResponse.json();

    // If the city doesn't exist, geoData.results will be undefined
    if (!geoData.results || geoData.results.length === 0) {
      errorMsg.style.display = "block";
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // Step 2: Fetch current weather using the coordinates
    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`,
    );
    const weatherData = await weatherResponse.json();

    // Step 3: Update the DOM with the real data
    tempValue.innerHTML = `${Math.round(weatherData.current.temperature_2m)}°C`;
    cityValue.innerHTML = `${name}, ${country || ""}`;
    humidityValue.innerHTML = `${weatherData.current.relative_humidity_2m}%`;
    windValue.innerHTML = `${weatherData.current.wind_speed_10m} km/h`;

    // Hide error message if successful
    errorMsg.style.display = "none";
  } catch (error) {
    console.error("Error fetching weather data:", error);
    errorMsg.style.display = "block";
  }
}

// Event listener for the search button
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city !== "") {
    checkWeather(city);
  }
});

// Event listener for pressing "Enter" inside the input field
cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const city = cityInput.value.trim();
    if (city !== "") {
      checkWeather(city);
    }
  }
});
