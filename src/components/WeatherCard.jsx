import {motion} from "framer-motion";
import {Card} from "antd";

const WeatherCard = ({weather}) => {
    return (
        <motion.div
            initial={{y: -20, opacity: 0}}
            animate={{y: 0, opacity: 1}}
            transition={{duration: 0.5}}
        >
            <Card style={{width: 400}} data-testid="weather-card">
                <h2 data-testid="title">{weather.name}, {weather.sys.country}</h2>
                <p data-testid="date">{new Date().toLocaleDateString()}</p>
                {weather.weather[0].icon ? (<img
                        data-testid="icon"
                        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                        alt={weather.weather[0].description}
                    />) : (<p data-testid="icon">No icon available</p>)}
                <h3 data-testid="temp">{Math.round(weather.main.temp)}°C</h3>
                <p data-testid="description">{weather.weather[0].description.toUpperCase()}</p>
                <p data-testid="wind">Wind Speed: {weather.wind.speed} m/s</p>
            </Card>
        </motion.div>
    )
}

export default WeatherCard;