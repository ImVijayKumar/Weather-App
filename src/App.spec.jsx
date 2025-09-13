import {describe, expect, it, vi} from "vitest";
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import WeatherApp from "./App.jsx";
import { getCurrentLocation } from './utils/geolocation.js';

vi.mock('./utils/geolocation.js', () => {
    return {
        getCurrentLocation: vi.fn(),
    };
});

describe("<WeatherCard />", () => {
    it("renders without crashing", async () => {
        getCurrentLocation.mockImplementationOnce(() => Promise.reject({
            code: 1,
            message: "User denied Geolocation"
        }));

        render(<WeatherApp/>);

        const input = await screen.getByPlaceholderText("Enter city...");
        fireEvent.change(input, {
            target: {
                value: "Hamburg"
            }
        });

        await waitFor(async () => {
            const card = await screen.getByTestId("weather-card");
            expect(card).toBeInTheDocument();
        });
    });

    it('should render with Winterhude city', async () => {
        getCurrentLocation.mockImplementationOnce(() => Promise.resolve({
            latitude: 53.59,
            longitude: 9.99
        }));

        render(<WeatherApp/>);

        await waitFor(async () => {
            const card = await screen.getByTestId("weather-card");
            expect(card).toBeInTheDocument();
            expect(within(card).getByTestId("title")).toHaveTextContent("Winterhude");
        });
    });
});