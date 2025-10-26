

const btn = document.querySelector(".btn");
const input = document.getElementById("search");
const gr = document.getElementById("gradus");
const city = document.querySelector(".city");
const icon = document.getElementById("icon");

// Qo‘shimcha elementlar
const condition = document.getElementById("condition");
const temp_max = document.getElementById("temp_max");
const temp_min = document.getElementById("temp_min");
const humidity = document.getElementById("humidity");
const cloud = document.getElementById("cloud");
const wind = document.getElementById("wind");

btn.addEventListener("click", async () => {
    const url = `https://api.weatherapi.com/v1/forecast.json?key=0101d8e61bc04c7fb9580547251103&q=${input.value}&days=1&aqi=no`;

    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error("Shahar topilmadi");

        const data = await res.json();

        // Asosiy ma’lumotlar
        gr.textContent = data.current.temp_c;
        city.textContent = data.location.name;
        icon.src = `https:${data.current.condition.icon}`;

        // Qo‘shimcha ma’lumotlar
        condition.textContent = data.current.condition.text;
        temp_max.textContent = data.forecast.forecastday[0].day.maxtemp_c;
        temp_min.textContent = data.forecast.forecastday[0].day.mintemp_c;
        humidity.textContent = data.current.humidity;
        cloud.textContent = data.current.cloud;
        wind.textContent = data.current.wind_kph;
    } catch (err) {
        alert("Bunday shahar yoki davlat topilmadi!");
    }
});

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        btn.click(); // Tugmani bosish bilan bir xil
    }
});
