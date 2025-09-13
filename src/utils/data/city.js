import cities from "cities.json" with { type: "json" };

export const getCities = () => {
    return [...new Set(cities.map(city => city.name))];
}

export const getSuggestionForCity = (cityName) => {
    // https://stackoverflow.com/questions/1960473/get-all-unique-values-in-a-javascript-array-remove-duplicates
    const cities = getCities().filter(city => city.startsWith(cityName));

    return [...new Set(cities)];
}

export const isCityExists = (cityName) => {
    return getCities().includes(cityName);
}