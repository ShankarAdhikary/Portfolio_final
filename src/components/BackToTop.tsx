"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

export default function BackToTop() {
    const [isVisible, setIsVisible] = useState(false);
    const reduceMotion = useReducedMotionPreference();

    useEffect(() => {
        const homeSection = document.getElementById("home");
        if (!homeSection) return;

        const observer = new IntersectionObserver(
            ([entry]) => setIsVisible(!entry.isIntersecting),
            { threshold: 0 },
        );
        observer.observe(homeSection);
        return () => observer.disconnect();
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        });
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.button
                    type="button"
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.85 }}
                    transition={{ duration: reduceMotion ? 0 : 0.2 }}
                    onClick={scrollToTop}
                    className="back-to-top-button fixed bottom-8 right-8 z-50"
                    aria-label="Back to top"
                >
                    <ArrowUp className="w-6 h-6" />
                </motion.button>
            )}
        </AnimatePresence>
    );
}
