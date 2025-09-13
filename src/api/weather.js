import axios from 'axios';

const apiKey = "55bcb10dcc10a878c49a5e958b020ded";
const client = axios.create({
    baseURL: 'https://api.openweathermap.org/data/2.5',
});

export const fetchWeather = async (cityName) => {
    const result = await client.get(`/weather?q=${cityName}&units=metric&appid=${apiKey}`);

    return result.data;
}