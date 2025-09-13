import cities from "cities.json" with { type: "json" };

export const getCities = () => {
    return [...new Set(cities.map(city => city.name))];
}

export const isCityExists = (cityName) => {
    return getCities().includes(cityName);
}

export const getCityByLocation = async (location) => {
    for (const city of cities) {
        const cityLocation = { latitude: city.lat, longitude: city.lng };

        if (isLocationClose(cityLocation, location)) {
            return city.name;
        }
    }

    return null;
}

export const isLocationClose = (loc1, loc2, threshold = 0.05) => {
    const latDiff = Math.abs(loc1.latitude - loc2.latitude);
    const lngDiff = Math.abs(loc1.longitude - loc2.longitude);

    return latDiff <= threshold && lngDiff <= threshold;
}