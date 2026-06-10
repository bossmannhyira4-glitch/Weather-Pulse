
const searchBtn = document.getElementById("searchBtn")
const weather_results = document.getElementById("weather_information")
const cityInp = document.getElementById("city")

async function get_weather() {
    const city = document.getElementById("city").value.toUpperCase()
    const API_KEY = "YOUR_API_KEY" 
    try{
        const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`)
        const data = await response.json()
        
        return data

    }
    catch(error){
        console.error(error)
    }
    

    
}



searchBtn.addEventListener("click", async () => {
    const weather = await get_weather()

    if (!weather || weather.error) {
        weather_results.innerHTML = `
        <p class="error">Unable to find that city. Please try another location.</p>`
        return
    }

    weather_results.innerHTML = `
    <div class="result-header">
      <img src="https:${weather.current.condition.icon}" alt="${weather.current.condition.text}" />
      <div>
        <p class="result-city">${weather.location.name.country}</p>
        <p class="result-condition">${weather.current.condition.text}</p>
      </div>
    </div>
    <div class="result-grid">
      <div><span>Temperature</span><strong>${weather.current.temp_c}°C</strong></div>
      <div><span>Humidity</span><strong>${weather.current.humidity}%</strong></div>
      <div><span>Wind speed</span><strong>${weather.current.wind_kph} km/h</strong></div>
      <div><span>Feels like</span><strong>${weather.current.feelslike_c}°C</strong></div>
    </div>`
})

cityInp.addEventListener("keydown", (event) => {
    if(event.key == "Enter") {
        searchBtn.click()
    }

})