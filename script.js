// Get the HTML elements that we need to update

const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const searchButton = document.getElementById("searchButton");
const statusMessage = document.getElementById("statusMessage");

const cityName = document.getElementById("cityName");
const countryName = document.getElementById("countryName");
const weatherDate = document.getElementById("weatherDate");

const temperature = document.getElementById("temperature");
const weatherIcon = document.getElementById("weatherIcon");
const weatherCondition = document.getElementById("weatherCondition");

const feelsLike = document.getElementById("feelsLike");
const heroSummary = document.getElementById("heroSummary");

const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");

const uvIndex = document.getElementById("uvIndex");
const uvDescription = document.getElementById("uvDescription");

const feelsHighlight = document.getElementById("feelsHighlight");

const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");

const forecastContainer = document.getElementById("forecastContainer");


// Weather information for different weather codes

function getWeatherDetails(code) {

    if (code === 0) {
        return { name: "Clear Sky", icon: "☀️" };
    }

    if (code === 1 || code === 2) {
        return { name: "Partly Cloudy", icon: "🌤️" };
    }

    if (code === 3) {
        return { name: "Cloudy", icon: "☁️" };
    }

    if (code === 45 || code === 48) {
        return { name: "Foggy", icon: "🌫️" };
    }

    if ([51, 53, 55, 56, 57].includes(code)) {
        return { name: "Drizzle", icon: "🌦️" };
    }

    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
        return { name: "Rainy", icon: "🌧️" };
    }

    if ([71, 73, 75, 77, 85, 86].includes(code)) {
        return { name: "Snowy", icon: "❄️" };
    }

    if ([95, 96, 99].includes(code)) {
        return { name: "Thunderstorm", icon: "⛈️" };
    }

    return { name: "Unknown Weather", icon: "🌡️" };
}


// Show a message on the page

function showMessage(message) {
    statusMessage.textContent = message;
}


// Convert a date into a readable format

function formatDate(date) {

    return new Date(date).toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long"
    });

}


// Convert the API time into a simple 12-hour time format

function formatTime(time) {

    if (!time) {
        return "--:--";
    }

    const timePart = time.split("T")[1];

    if (!timePart) {
        return "--:--";
    }

    const [hours, minutes] = timePart.split(":");

    const date = new Date();

    date.setHours(Number(hours), Number(minutes), 0, 0);

    return date.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });

}


// Find a city's location using its name

async function getCityLocation(city) {

    const apiUrl =
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    const response = await fetch(apiUrl);

    if (!response.ok) {
        throw new Error("Unable to search for this city.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("City not found. Please check the spelling.");
    }

    return data.results[0];

}


// Get weather information using latitude and longitude

async function getWeatherData(latitude, longitude) {

    const apiUrl =
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max&forecast_days=7&timezone=auto`;

    const response = await fetch(apiUrl);

    if (!response.ok) {
        throw new Error("Unable to get weather information.");
    }

    return await response.json();

}


// Display the current weather information

function showCurrentWeather(city, weatherData) {

    const current = weatherData.current;
    const daily = weatherData.daily;

    const weather = getWeatherDetails(current.weather_code);

    cityName.textContent = city.name;
    countryName.textContent = city.country || "";

    weatherDate.textContent = formatDate(current.time);

    temperature.textContent =
        `${Math.round(current.temperature_2m)}°`;

    weatherIcon.textContent = weather.icon;
    weatherCondition.textContent = weather.name;

    feelsLike.textContent =
        `Feels like ${Math.round(current.apparent_temperature)}°C`;

    heroSummary.textContent =
        `${weather.name} conditions in ${city.name}.`;

    humidity.textContent =
        `${current.relative_humidity_2m}%`;

    windSpeed.textContent =
        `${Math.round(current.wind_speed_10m)} km/h`;

    feelsHighlight.textContent =
        `${Math.round(current.apparent_temperature)}°C`;

    uvIndex.textContent =
        daily.uv_index_max[0];

    sunrise.textContent =
        formatTime(daily.sunrise[0]);

    sunset.textContent =
        formatTime(daily.sunset[0]);


    // Give a simple description of the UV index

    const uvValue = daily.uv_index_max[0];

    if (uvValue <= 2) {
        uvDescription.textContent = "Low";
    } else if (uvValue <= 5) {
        uvDescription.textContent = "Moderate";
    } else if (uvValue <= 7) {
        uvDescription.textContent = "High";
    } else if (uvValue <= 10) {
        uvDescription.textContent = "Very High";
    } else {
        uvDescription.textContent = "Extreme";
    }

}


// Create and display the seven forecast cards

function showWeeklyForecast(weatherData) {

    const daily = weatherData.daily;

    // Remove the old forecast before adding new cards

    forecastContainer.innerHTML = "";


    // Create one card for each day

    for (let i = 0; i < daily.time.length; i++) {

        const day = new Date(`${daily.time[i]}T12:00:00`);

        const dayName = day.toLocaleDateString("en-IN", {
            weekday: "short"
        });

        const weather = getWeatherDetails(daily.weather_code[i]);

        const maximumTemperature =
            Math.round(daily.temperature_2m_max[i]);

        const minimumTemperature =
            Math.round(daily.temperature_2m_min[i]);


        // Create the forecast card

        const forecastCard = document.createElement("div");

        forecastCard.classList.add("forecast-card");


        // Add the day name

        const dayElement = document.createElement("p");

        dayElement.classList.add("forecast-day");

        dayElement.textContent = dayName;


        // Add the weather icon

        const iconElement = document.createElement("div");

        iconElement.classList.add("forecast-icon");

        iconElement.textContent = weather.icon;


        // Add maximum and minimum temperatures

        const temperatureElement = document.createElement("p");

        temperatureElement.classList.add("forecast-temperatures");

        temperatureElement.textContent =
            `${maximumTemperature}°`;


        const minimumElement = document.createElement("span");

        minimumElement.textContent =
            `${minimumTemperature}°`;


        temperatureElement.appendChild(minimumElement);


        // Put all elements inside the card

        forecastCard.appendChild(dayElement);
        forecastCard.appendChild(iconElement);
        forecastCard.appendChild(temperatureElement);


        // Add the card to the forecast section

        forecastContainer.appendChild(forecastCard);

    }

}


// Main function to search for a city and load its weather

async function searchWeather(city) {

    try {

        showMessage("Getting weather information...");

        searchButton.disabled = true;
        searchButton.textContent = "Loading...";


        // First find the city

        const cityData = await getCityLocation(city);


        // Then get its weather information

        const weatherData = await getWeatherData(
            cityData.latitude,
            cityData.longitude
        );


        // Show everything on the page

        showCurrentWeather(cityData, weatherData);

        showWeeklyForecast(weatherData);


        showMessage(`Weather updated for ${cityData.name}.`);

    } catch (error) {

        showMessage(error.message);

    } finally {

        // Make the search button available again

        searchButton.disabled = false;
        searchButton.textContent = "Search";

    }

}


// Handle the city search form

searchForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const city = cityInput.value.trim();

    if (city === "") {
        showMessage("Please enter a city name.");
        return;
    }

    searchWeather(city);

});


// Load Vadodara weather when the website opens

searchWeather("Vadodara");