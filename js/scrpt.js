 var  input =document.getElementById('cityInput');


function getweather(weather){
    document.addEventListener('DOMContentLoaded'), () => {
    const API_KEY = '37c9c50a40d44bdc896124941253110'; 
    const BASE_URL = 'https://api.weatherapi.com/v1/forecast.json';

    const cityInput = document.getElementById('cityInput');
    const findBtn = document.getElementById('findBtn');
    const weatherCardsContainer = document.getElementById('weatherCards');
    const errorMessage = document.getElementById('errorMessage');
    }
}





input.addEventListener('keyup',function(){
    getweather();
})
document.addEventListener('DOMContentLoaded', () => {
    const API_KEY = '37c9c50a40d44bdc896124941253110'; 
    const BASE_URL = 'https://api.weatherapi.com/v1/forecast.json';

    const cityInput = document.getElementById('cityInput');
    const findBtn = document.getElementById('findBtn');
    const weatherCardsContainer = document.getElementById('weatherCards');
    const errorMessage = document.getElementById('errorMessage');

    async function getWeather(city) {
        if (!city) return;
        
        errorMessage.textContent = '';
        weatherCardsContainer.style.display = 'none';

        try {
            const requestUrl = `${BASE_URL}?key=${API_KEY}&q=${city}&days=3`;
            
            const response = await fetch(requestUrl);
            const data = await response.json();
            
       

            const dailyForecasts = data.forecast.forecastday; 
            
            if (dailyForecasts.length === 0) {
                 errorMessage.textContent = 'Could not find forecast data.';
                 return;
            }

            displayWeather(data.location.name, dailyForecasts);

        } catch (error) {
            console.error('Fetching weather error:', error);
            errorMessage.textContent = 'An unexpected error occurred during data fetching.';
        }
    }

    function displayWeather(cityName, forecasts) {
        const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        
        forecasts.forEach((forecastDay, index) => {
            const date = new Date(forecastDay.date);
            const dayData = forecastDay.day;
            
            const tempHigh = Math.round(dayData.maxtemp_c);
            const tempLow = Math.round(dayData.mintemp_c);
            const description = dayData.condition.text;
            const iconUrl = `https:${dayData.condition.icon}`; 

            const currentData = forecastDay.hour[new Date().getHours()]; 
            const humidity = currentData ? currentData.humidity : dayData.avghumidity;
            const windSpeed = Math.round(dayData.maxwind_kph); 
            const windDirection = degToCompass(currentData ? currentData.wind_degree : 0); 
            
            
            if (index === 0) {
                document.getElementById('day0').textContent = daysOfWeek[date.getDay()];
                document.getElementById('date0').textContent = `${date.getDate()} ${months[date.getMonth()]}`;
                document.getElementById('city0').textContent = cityName;
                document.getElementById('temp0').textContent = `${tempHigh}°C`;
                document.getElementById('icon0').src = iconUrl;
                document.getElementById('desc0').textContent = description.charAt(0).toUpperCase() + description.slice(1);
                
                document.getElementById('rain0').innerHTML = `${humidity}% <span class="small-text">Humidity</span>`;
                document.getElementById('wind0').innerHTML = `${windSpeed}km/h <span class="small-text">Wind</span>`;
                document.getElementById('direction0').innerHTML = `${windDirection} <span class="small-text">Direction</span>`;

            } else {
                document.getElementById(`day${index}`).textContent = daysOfWeek[date.getDay()];
                document.getElementById(`icon${index}`).src = iconUrl;
                document.getElementById(`tempHigh${index}`).textContent = `${tempHigh}°C`; 
                document.getElementById(`tempLow${index}`).textContent = `${tempLow}°C`;
                document.getElementById(`desc${index}`).textContent = description;
            }
        });
        
        weatherCardsContainer.style.display = 'flex';
        errorMessage.textContent = '';
    }

    function degToCompass(num) {
        const val = Math.floor((num / 22.5) + 0.5);
        const arr = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
        return arr[(val % 16)];
    }


    findBtn.addEventListener('click', () => {
        const city = cityInput.value.trim();
        if (city) {
            getWeather(city);
        } 
    });

    cityInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            findBtn.click();
        }
    });

    getWeather('Cairo');X
});