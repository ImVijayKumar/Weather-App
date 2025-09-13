import {describe, it, expect} from "vitest";
import {getCities, getSuggestionForCity, isCityExists } from "./city";

describe("city api", () => {
    it("should check if city exists", async () => {
        const notExistingCity = 'Berlin123123';

        const isValidCity = await isCityExists(notExistingCity);

        expect(isValidCity).toBe(false);
    });

    it("returns suggestion cities for hamburg", () => {
        const cityInput = 'Hambu';

        const suggestions = getSuggestionForCity(cityInput);

        expect(suggestions).toContain("Hamburg");
        expect(suggestions.filter(city => city === "Hamburg").length).toBe(1);
    });

    it("returns cities names in array", async () => {
        const bigCitiesToCheck = ['Berlin', 'Hamburg'];
        const notExistingCity = 'Berlin123123';

        const cities = getCities();

        expect(cities).not.toContain(notExistingCity);
        expect(cities).toEqual(expect.arrayContaining(bigCitiesToCheck));
    })
});