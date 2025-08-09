document.getElementById("city-select").addEventListener("change", function () {
    const citySelect = document.getElementById("city-select");
    const [lat, lon] = citySelect.value.split(",");
    const selectedCity = citySelect.options[citySelect.selectedIndex].text;

    // Display the selected city
    document.getElementById("selected-city").textContent = `Weather Forecast for ${selectedCity}`;

    const apiUrl = `https://www.7timer.info/bin/civillight.php?lon=${lon}&lat=${lat}&ac=0&unit=metric&output=json&tzshift=0`;

    fetch(apiUrl)
        .then((response) => {
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            return response.json();
        })
        .then((data) => {
            displayForecast(data);
        })
        .catch((error) => {
            console.error("There was a problem with the fetch operation:", error);
            document.getElementById("forecast-container").innerHTML =
                "<p>Unable to fetch weather data. Please try again later.</p>";
        });
});

function displayForecast(data) {
    const forecastContainer = document.getElementById("forecast-container");
    forecastContainer.innerHTML = ""; // Clear previous forecast

    if (data && data.dataseries) {
        data.dataseries.forEach((day) => {
            const dayDiv = document.createElement("div");
            dayDiv.className = "col forecast-day";

            // Map weather codes to image filenames
            const weatherIcons = {
                clear: "clear.png",
                cloudy: "cloudy.png",
                fog: "fog.png",
                humid: "humid.png",
                ishower: "ishower.png",
                lightrain: "lightrain.png",
                lightsnow: "lightsnow.png",
                mcloudy: "mcloudy.png",
                oshower: "oshower.png",
                pcloudy: "pcloudy.png",
                rain: "rain.png",
                rainsnow: "rainsnow.png",
                snow: "snow.png",
                tsrain: "tsrain.png",
                tstorm: "tstorm.png",
                windy: "windy.png",
            };

            const weatherIcon = weatherIcons[day.weather] || "clear.png";

            const dateStr = day.date.toString();
            const year = dateStr.slice(0, 4);
            const month = dateStr.slice(4, 6);
            const dayNum = dateStr.slice(6, 8);
            const formattedDate = new Date(`${year}-${month}-${dayNum}`).toLocaleDateString(undefined, {
                year: "numeric",
                month: "long",
                day: "numeric",
            });

            dayDiv.innerHTML = `
                <img src="images/${weatherIcon}" alt="${day.weather}" style="width: 80px; height: 50px;">
                <p><strong>Date:</strong> ${formattedDate}</p>
                <p><strong>Weather:</strong> ${day.weather}</p>
                <p><strong>Temperature:</strong> ${day.temp2m.min}°C - ${day.temp2m.max}°C</p>
            `;

            forecastContainer.appendChild(dayDiv);
        });
    } else {
        forecastContainer.innerHTML = "<p>No forecast data available.</p>";
    }
}