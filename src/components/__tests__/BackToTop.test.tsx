import { afterEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import type { MouseEventHandler, ReactNode } from "react";
import BackToTop from "../BackToTop";

vi.mock("framer-motion", () => ({
    AnimatePresence: ({ children }: { children?: ReactNode }) => <>{children}</>,
    motion: {
        button: ({
            children,
            className,
            onClick,
            type,
            "aria-label": ariaLabel,
        }: {
            children?: ReactNode;
            className?: string;
            onClick?: MouseEventHandler<HTMLButtonElement>;
            type?: "button";
            "aria-label"?: string;
        }) => (
            <button type={type} className={className} onClick={onClick} aria-label={ariaLabel}>
                {children}
            </button>
        ),
    },
}));

function installIntersectionObserverMock() {
    let callback: IntersectionObserverCallback | undefined;
    const observed: Element[] = [];

    class IntersectionObserverMock {
        constructor(onChange: IntersectionObserverCallback) {
            callback = onChange;
        }

        observe(target: Element) {
            observed.push(target);
        }

        disconnect = vi.fn();
    }

    vi.stubGlobal("IntersectionObserver", IntersectionObserverMock);
    return { observed, getCallback: () => callback };
}

describe("BackToTop", () => {
    afterEach(() => {
        window.history.replaceState(null, "", "/");
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
    });

    it("appears after the home section and scrolls back to the top", () => {
        const scrollTo = vi.fn();
        vi.stubGlobal("scrollTo", scrollTo);
        vi.stubGlobal("matchMedia", vi.fn(() => ({
            matches: false,
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
        })));
        const observer = installIntersectionObserverMock();
        render(<><section id="home" /><BackToTop /></>);

        expect(observer.observed).toContain(document.getElementById("home"));
        expect(screen.queryByRole("button", { name: "Back to top" })).toBeNull();

        act(() => {
            const homeSection = document.getElementById("home")!;
            const bounds = homeSection.getBoundingClientRect();
            observer.getCallback()?.(
                [{
                    target: homeSection,
                    isIntersecting: false,
                    boundingClientRect: bounds,
                    intersectionRatio: 0,
                    intersectionRect: bounds,
                    rootBounds: null,
                    time: 0,
                }],
                {} as IntersectionObserver,
            );
        });

        const button = screen.getByRole("button", { name: "Back to top" });
        expect(button.className).toContain("back-to-top-button");
        fireEvent.click(button);
        expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
    });

});
