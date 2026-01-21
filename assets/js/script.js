document.getElementById("searchBtn").addEventListener("click", getWeatherData);

function resetWeather() {
    document.getElementById("cityOutput").innerText = "---";
    document.getElementById("tempOutput").innerText = "--°C";
    document.getElementById("humidityOutput").innerText = "--%";
    document.getElementById("windOutput").innerText = "-- km/h";
    document.getElementById("minmaxOutput").innerText = "--°C / --°C";
    document.getElementById("iconImg").style.display = "none";
    document.getElementById("cityInput").value = "";
}

async function getWeatherData() {
    const city = document.getElementById("cityInput").value.trim();
    const apiKey = "024ced2b4c81550d546f502bbf3d8449";
    const link = "https://api.openweathermap.org/data/2.5/weather";

    if (!city) {
        alert("Please enter a city!");
        resetWeather();
        return;
    }

    try {
        const res = await fetch(`${link}?q=${city}&appid=${apiKey}&units=metric`);
        const data = await res.json();

        if (data.cod == 404) {
            alert("City not found!");
            resetWeather();
            return;
        }

        document.getElementById("cityOutput").innerText =
            `${data.name}, ${data.sys.country}`;
        document.getElementById("tempOutput").innerText =
            `${Math.round(data.main.temp)}°C`;
        document.getElementById("humidityOutput").innerText =
            `${data.main.humidity}%`;
        document.getElementById("windOutput").innerText =
            `${data.wind.speed} km/h`;
        document.getElementById("minmaxOutput").innerText =
            `${Math.round(data.main.temp_min)}°C / ${Math.round(data.main.temp_max)}°C`;

    } catch (err) {
        alert("Something went wrong!");
        resetWeather();
    }
}
