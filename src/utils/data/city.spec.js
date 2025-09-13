import {describe, it, expect} from "vitest";
import {getCities, isCityExists, getCityByLocation } from "./city";

describe("city api", () => {
    it("should check if city exists", async () => {
        const notExistingCity = 'Berlin123123';

        const isValidCity = await isCityExists(notExistingCity);

        expect(isValidCity).toBe(false);
    });

    it('should return city by long and lat', async () => {
        const location = { latitude: 53.53, longitude: 9.99 };
        const city = await getCityByLocation(location);

        expect(city).toBe('Wilhelmsburg');
    });

    it("returns cities names in array", async () => {
        const bigCitiesToCheck = ['Berlin', 'Hamburg'];
        const notExistingCity = 'Berlin123123';

        const cities = getCities();

        expect(cities).not.toContain(notExistingCity);
        expect(cities).toEqual(expect.arrayContaining(bigCitiesToCheck));
    })
});