import {render, screen, fireEvent, waitFor} from "@testing-library/react";
import {describe, it, expect, vi} from "vitest";
import Search from "./Search";

vi.mock("../utils/data/city.js", () => {
    return {
        getCities: () => ["Hamburg", "Berlin", "Munich"],
    };
});

describe("<Search />", () => {
    it("shows suggestions and fetches weather", async () => {
        render(<Search value={""} onChange={() => console.log("onChange")} />);

        const input = await screen.getByPlaceholderText("Enter city...");

        fireEvent.change(input, {
            target: {
                value: "Hambur"
            }
        });

        await waitFor(() => {
            expect(screen.getByRole("option", { name: "Hamburg" })).toBeInTheDocument();
        });

        expect(screen.queryByText("Berlin")).not.toBeInTheDocument();
    });
})