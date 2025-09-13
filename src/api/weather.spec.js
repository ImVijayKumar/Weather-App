import {describe, it, expect} from 'vitest';
import { fetchWeather } from './weather.js';


describe('weather api', () => {
    it('Should return an weather for city', async () => {
        const weather = await fetchWeather("Hamburg");

        expect(weather.name).toEqual("Hamburg");
    });
})