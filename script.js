const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");

const apiKey = "ddb2362ec0ca8d68088e1986772b1c7b";

searchBtn.addEventListener("click", getWeather);
cityInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        getWeather();
    }
});

function getWeather() {
    const city = cityInput.value.trim();

    if (city === "") {
        weatherResult.innerHTML = "<p class='error'>Please enter a city name</p>";
        return;
    }

    weatherResult.innerHTML = "<p>Fetching weather...</p>";
    fetchWeather(city);
}

async function fetchWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            weatherResult.innerHTML = `<p class="error">City not found. Please try again.</p>`;
            return;
        }

        const data = await response.json();
        showWeather(data);

    } catch (error) {
        weatherResult.innerHTML = `<p class="error">Network error. Please check your internet.</p>`;
    }
}

function showWeather(data) {
    const icon = data.weather[0].icon;
    cityInput.value = "";


    weatherResult.innerHTML = `
        <p><strong>${data.name}, ${data.sys.country}</strong></p>
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="weather icon">
        <p>🌡️ ${data.main.temp} °C</p>
        <p>☁️ ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬️ Wind: ${data.wind.speed} km/h</p>
    `;
}
