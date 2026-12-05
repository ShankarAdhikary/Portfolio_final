import { afterEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import type { MouseEventHandler, ReactNode } from "react";
import Preloader from "../Preloader";

vi.mock("framer-motion", () => ({
    AnimatePresence: ({ children }: { children?: ReactNode }) => <>{children}</>,
    motion: {
        div: ({ children, className }: { children?: ReactNode; className?: string }) => (
            <div className={className}>{children}</div>
        ),
        button: ({
            children,
            className,
            onClick,
            type,
        }: {
            children?: ReactNode;
            className?: string;
            onClick?: MouseEventHandler<HTMLButtonElement>;
            type?: "button";
        }) => (
            <button type={type} className={className} onClick={onClick}>
                {children}
            </button>
        ),
    },
}));

vi.mock("next/image", () => ({
    default: ({ className }: { alt: string; className?: string }) => (
        <span aria-hidden="true" className={className} />
    ),
}));

describe("Preloader", () => {
    afterEach(() => {
        vi.useRealTimers();
        vi.unstubAllGlobals();
    });

    it("lets visitors skip the cinematic intro", () => {
        render(<Preloader />);

        expect(screen.getByText("SHANKAR")).toBeTruthy();
        fireEvent.click(screen.getByRole("button", { name: "Skip intro" }));

        expect(screen.queryByRole("button", { name: "Skip intro" })).toBeNull();
    });

    it("automatically dismisses after the intro timeout", () => {
        vi.useFakeTimers();
        render(<Preloader />);

        act(() => {
            vi.advanceTimersByTime(3200);
        });

        expect(screen.queryByRole("button", { name: "Skip intro" })).toBeNull();
    });
});
