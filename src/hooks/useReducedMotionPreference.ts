"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
    if (typeof window.matchMedia !== "function") return () => {};

    const mediaQuery = window.matchMedia(QUERY);
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
}

function getSnapshot() {
    return typeof window.matchMedia === "function" && window.matchMedia(QUERY).matches;
}

function getServerSnapshot() {
    return false;
}

export function useReducedMotionPreference() {
    return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
