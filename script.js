const sampleWeather = {
    city: "Vadodara",
    country: "India",

    current: {
        temperature: 28,
        feelsLike: 30,
        condition: "sunny",
        humidity: 65,
        windSpeed: 12,
        uvIndex: 6,
        sunrise: "06:45 AM",
        sunset: "06:10 PM"
    },

    daily: [
        { date: "2026-12-29", condition: "sunny", maxTemp: 30, minTemp: 21 },
        { date: "2026-12-30", condition: "cloudy", maxTemp: 29, minTemp: 20 },
        { date: "2026-12-31", condition: "rain", maxTemp: 26, minTemp: 19 },
        { date: "2027-01-01", condition: "sunny", maxTemp: 31, minTemp: 22 },
        { date: "2027-01-02", condition: "cloudy", maxTemp: 28, minTemp: 20 },
        { date: "2027-01-03", condition: "rain", maxTemp: 25, minTemp: 18 },
        { date: "2027-01-04", condition: "sunny", maxTemp: 32, minTemp: 22 }
    ]
};



const cityName = document.getElementById("cityName");
const countryName = document.getElementById("countryName");
const weatherDate = document.getElementById("weatherDate");

const temperature = document.getElementById("temperature");
const weatherCondition = document.getElementById("weatherCondition");
const weatherIcon = document.getElementById("weatherIcon");
const feelsLike = document.getElementById("feelsLike");

const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const uvIndex = document.getElementById("uvIndex");
const uvDescription = document.getElementById("uvDescription");
const feelsHighlight = document.getElementById("feelsHighlight");

const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");

const forecastContainer = document.getElementById("forecastContainer");

const unitToggle = document.getElementById("unitToggle");
const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const statusMessage = document.getElementById("statusMessage");



let unit = "C";

function toFahrenheit(celsius) {
    return Math.round((celsius * 9 / 5) + 32);
}

function formatTemperature(value) {
    if (unit === "F") {
        return `${toFahrenheit(value)}°F`;
    }

    return `${Math.round(value)}°C`;
}



function getWeatherEmoji(condition) {

    const emojis = {
        sunny: "☀️",
        cloudy: "☁️",
        rain: "🌧️"
    };

    return emojis[condition.toLowerCase()] || "🌤️";
}



function renderCurrent(data) {

    cityName.textContent = data.city;
    countryName.textContent = data.country;

    weatherDate.textContent = new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long"
    });

    temperature.textContent = formatTemperature(
        data.current.temperature
    );

    weatherCondition.textContent =
        data.current.condition.charAt(0).toUpperCase() +
        data.current.condition.slice(1);

    weatherIcon.textContent = getWeatherEmoji(
        data.current.condition
    );

    feelsLike.textContent =
        `Feels like ${formatTemperature(data.current.feelsLike)}`;

    humidity.textContent = `${data.current.humidity}%`;

    windSpeed.textContent = `${data.current.windSpeed} km/h`;

    uvIndex.textContent = data.current.uvIndex;

    if (data.current.uvIndex <= 2) {
        uvDescription.textContent = "Low";
    } else if (data.current.uvIndex <= 5) {
        uvDescription.textContent = "Moderate";
    } else if (data.current.uvIndex <= 7) {
        uvDescription.textContent = "High";
    } else {
        uvDescription.textContent = "Very High";
    }

    feelsHighlight.textContent = formatTemperature(
        data.current.feelsLike
    );

    sunrise.textContent = data.current.sunrise;
    sunset.textContent = data.current.sunset;

    const summaries = {
        sunny: "It's a beautiful day. Enjoy the sunshine!",
        cloudy: "It's a cloudy day. Enjoy the pleasant weather!",
        rain: "Rain is expected. Don't forget your umbrella!"
    };

    document.getElementById("heroSummary").textContent =
        summaries[data.current.condition] ||
        "Have a wonderful day!";
}



function renderForecast(days) {

    forecastContainer.innerHTML = "";

    days.forEach(function(day) {

        const date = new Date(day.date + "T12:00:00");

        const dayName = date.toLocaleDateString("en-IN", {
            weekday: "short"
        });

        const emoji = getWeatherEmoji(day.condition);

        const forecastCard = document.createElement("div");

        forecastCard.className = "forecast-card";

        forecastCard.innerHTML = `
            <p class="forecast-day">${dayName}</p>

            <div class="forecast-icon">${emoji}</div>

            <p class="forecast-condition">
                ${day.condition.charAt(0).toUpperCase() + day.condition.slice(1)}
            </p>

            <p class="forecast-temperatures">
                ${formatTemperature(day.maxTemp)}
                <span>${formatTemperature(day.minTemp)}</span>
            </p>
        `;

        forecastContainer.appendChild(forecastCard);

    });
}



function renderDashboard() {

    renderCurrent(sampleWeather);

    renderForecast(sampleWeather.daily);

}


unitToggle.addEventListener("click", function() {

    if (unit === "C") {
        unit = "F";
        unitToggle.textContent = "Switch to °C";
    } else {
        unit = "C";
        unitToggle.textContent = "Switch to °F";
    }

    renderDashboard();

});


searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const searchedCity = cityInput.value.trim();

    if (searchedCity === "") {

        statusMessage.textContent =
            "Please enter a city name.";

        return;
    }

    sampleWeather.city = searchedCity;

    statusMessage.textContent =
        `Showing sample weather data for ${searchedCity}.`;

    renderDashboard();

    cityInput.value = "";

});

renderDashboard();
