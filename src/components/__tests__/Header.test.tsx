import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import Header from "../Header";

vi.mock("next/link", () => ({
    default: ({
        children,
        href,
        onClick,
    }: {
        children: ReactNode;
        href: string;
        onClick?: () => void;
    }) => <a href={href} onClick={onClick}>{children}</a>,
}));

vi.mock("framer-motion", () => ({
    AnimatePresence: ({ children }: { children?: ReactNode }) => <>{children}</>,
    motion: {
        aside: ({ children }: { children?: ReactNode }) => <aside>{children}</aside>,
    },
}));

describe("Header side navigation", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("opens the side navigation and closes after a tab is selected", () => {
        vi.stubGlobal("IntersectionObserver", class {
            observe() {}
            disconnect() {}
        });

        render(<Header />);
        fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));

        expect(screen.getByRole("navigation", { name: "Primary" })).toBeDefined();
        fireEvent.click(screen.getByRole("link", { name: "Projects" }));
        expect(screen.queryByRole("navigation", { name: "Primary" })).toBeNull();
        expect(screen.getByRole("button", { name: "Open navigation" }).getAttribute("aria-expanded")).toBe("false");
    });

    it("closes with Escape and returns focus to the side button", () => {
        vi.stubGlobal("IntersectionObserver", class {
            observe() {}
            disconnect() {}
        });

        render(<Header />);
        const toggle = screen.getByRole("button", { name: "Open navigation" });
        fireEvent.click(toggle);
        fireEvent.keyDown(document, { key: "Escape" });

        expect(screen.queryByRole("navigation", { name: "Primary" })).toBeNull();
        expect(document.activeElement).toBe(toggle);
    });

    it("opens the résumé in a new tab and keeps a separate download action", () => {
        vi.stubGlobal("IntersectionObserver", class {
            observe() {}
            disconnect() {}
        });

        render(<Header />);
        const résuméLink = screen.getByRole("link", { name: "Résumé" });

        expect(résuméLink.getAttribute("href")).toBe("/Resume.pdf");
        expect(résuméLink.getAttribute("target")).toBe("_blank");
        expect(résuméLink.getAttribute("rel")).toBe("noopener noreferrer");
        expect(résuméLink.hasAttribute("download")).toBe(false);

        fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));
        const downloadLink = screen.getByRole("link", { name: "Download résumé" });

        expect(downloadLink.getAttribute("href")).toBe("/Resume.pdf");
        expect(downloadLink.getAttribute("download")).toBe("Shankar-Adhikary-Resume.pdf");
    });
});
