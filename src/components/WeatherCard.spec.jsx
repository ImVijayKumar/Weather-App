import {describe, it, expect} from "vitest";
import {render, screen, within} from "@testing-library/react";
import WeatherCard from "./WeatherCard.jsx";

describe('<WeatherCard />', () => {
    it('renders correctly', async () => {
        const weather = {
                "id": 2911298,
                "name": "Hamburg",
                "coord": {
                    "lat": 53.55,
                    "lon": 10
                },
                "main": {
                    "temp": 290.34,
                    "feels_like": 290.05,
                    "temp_min": 289.42,
                    "temp_max": 291.07,
                    "pressure": 1013,
                    "humidity": 74,
                    "sea_level": 1013,
                    "grnd_level": 1011
                },
                "dt": 1757779748,
                "wind": {
                    "speed": 4.02,
                    "deg": 180
                },
                "sys": {
                    "country": "DE"
                },
                "rain": null,
                "snow": null,
                "clouds": {
                    "all": 0
                },
                "weather": [
                    {
                        "id": 800,
                        "main": "Clear",
                        "description": "clear sky",
                        "icon": "01d"
                    }
                ]
            };

        render(<WeatherCard weather={weather}/>)

        const card = await screen.getByTestId("weather-card");

        expect(within(card).getByTestId("title")).toHaveTextContent(
            `${weather.name}, ${weather.sys.country}`
        );

        const icon = within(card).getByTestId("icon");
        expect(icon).toHaveAttribute(
            "src",
            `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`
        );
        expect(icon).toHaveAttribute("alt", weather.weather[0].description);

        expect(within(card).getByTestId("temp")).toHaveTextContent(
            `${Math.round(weather.main.temp)}°C`
        );

        expect(within(card).getByTestId("description")).toHaveTextContent(
            weather.weather[0].description.toUpperCase()
        );

        expect(within(card).getByTestId("wind")).toHaveTextContent(
            `Wind Speed: ${weather.wind.speed} m/s`
        );
    });
})