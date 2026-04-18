let btn = document.getElementById("btn");

btn.addEventListener("click", getWeather);

async function getWeather() {

    let city = document.getElementById("city").value;

    try {

        let geo = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);

        let geoData = await geo.json();

        let lat = geoData.results[0].latitude;
        let lon = geoData.results[0].longitude;

        
        let res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);

        let data = await res.json();

        let temp = data.current_weather.temperature;

        document.getElementById("result").innerText =
        `Temperature: ${temp}°C`;

    }

    catch(err){
        document.getElementById("result").innerText = "City not found";
    }

}