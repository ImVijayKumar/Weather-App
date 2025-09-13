import {describe, expect, it} from "vitest";
import {fireEvent, render, screen, waitFor} from "@testing-library/react";
import WeatherApp from "./App.jsx";

describe("<WeatherCard />", () => {
    it("renders without crashing", async () => {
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
});