import Search from "./components/Search.jsx";
import WeatherCard from "./components/WeatherCard.jsx";
import {motion} from "framer-motion";
import { useEffect, useState } from 'react';
import { getCityByLocation, isCityExists } from './utils/data/city.js';
import {fetchWeather} from "./api/weather.js";
import { getCurrentLocation } from './utils/geolocation.js';

const WeatherApp = () => {
    const [input, setInput] = useState({});
    const [weather, setWeather] = useState(null);

    useEffect(() => {
        getCurrentLocation()
            .then(location => {
                getCityByLocation(location).then(city => {
                    if (city) onChange(city);
                });
            })
            .catch(error => {
                console.info(error);
            });
    }, []);

    const onChange = async (cityName) => {
        setInput(cityName);
        if (!isCityExists(cityName)) {
            setWeather(null);
            return;
        }

        const res = await fetchWeather(cityName);
        setWeather(res);
    }

    return (
        <div className="container text-center mt-5">
            <motion.h1 initial={{opacity: 0}} animate={{opacity: 1}} transition={{duration: 1}}>
                Weather App
            </motion.h1>

            <Search value={input} onChange={onChange} />

            <div className={"mt-lg-5 mx-auto d-flex justify-content-center align-items-center"}>
                {weather && (
                    <WeatherCard weather={weather} />
                )}
            </div>
        </div>
    );
};

export default WeatherApp;