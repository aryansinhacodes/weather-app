const apiKey = "817fd07864127c844dc9f955f5db91bd"
        const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q="

        const searchBox = document.querySelector(".searchCity")
        const searchBtn = document.querySelector(".button")
        const weatherIcon = document.querySelector(".weather-icon")

        async function checkWeather(city) {
            const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
            const data = await response.json()

            if (data.cod === "404") {
                document.querySelector(".error").style.display = "block"
                document.querySelector(".weather").style.display = "none"
            } else {
            const condition = data.weather[0].main

            console.log(data)

            document.querySelector(".city").innerHTML = data.name;
            document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
            document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
            document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";

            weatherIcon.className = "fa-solid weather-icon";

            if (condition === "Clear") {
                weatherIcon.classList.add("fa-sun");
            } else if (condition === "Clouds") {
                weatherIcon.classList.add("fa-cloud");
            } else if (condition === "Rain") {
                weatherIcon.classList.add("fa-cloud-showers-heavy");
            } else if (condition === "Drizzle") {
                weatherIcon.classList.add("fa-cloud-rain");
            } else if (condition === "Thunderstorm") {
                weatherIcon.classList.add("fa-cloud-bolt");
            } else if (condition === "Snow") {
                weatherIcon.classList.add("fa-snowflake");
            } else if (condition === "Mist" || condition === "Fog" || condition === "Haze") {
                weatherIcon.classList.add("fa-smog");
            } else {
                weatherIcon.classList.add("fa-cloud");
            };

            document.querySelector(".weather").style.display = "block"
            document.querySelector(".error").style.display = "none"
        }
    }

searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value.trim());
})

searchBox.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
            checkWeather(searchBox.value.trim());
            }
});
        