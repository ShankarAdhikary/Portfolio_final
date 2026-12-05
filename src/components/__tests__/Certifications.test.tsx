import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Certifications from "../Certifications";

describe("Certifications", () => {
    it("features four credentials and keeps the remaining entries expandable", () => {
        const { container } = render(<Certifications />);

        expect(container.querySelectorAll(".certification-featured article")).toHaveLength(4);
        expect(container.querySelectorAll(".certification-more article")).toHaveLength(4);
        expect(screen.getByText("ISO/IEC 27001:2022 Information Security Associate")).toBeDefined();
        const details = container.querySelector("details");
        expect(details?.open).toBe(false);

        fireEvent.click(screen.getByText(/Additional certificates and competitions/));

        expect(details?.open).toBe(true);
        expect(details?.textContent).toContain("Capture the Flag - CultRang '26");
    });
});
