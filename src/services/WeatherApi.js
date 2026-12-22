import axios from 'axios';

const WeatherApi = axios.create({
  baseURL: 'https://api.weatherapi.com/v1',
});

export const GetWeather = async (city) => {
  try{
    const response = await WeatherApi.get("/forecast.json",{
      params : {
        key : process.env.REACT_APP_WEATHER_API_KEY,
        q : city,
        days : 7,
        aqi : "no",
        alerts : "no"
      }
    })
    return response.data
  }
catch (error) {
    console.error("Error fetching weather data:", error);
    throw error;
  }
};
