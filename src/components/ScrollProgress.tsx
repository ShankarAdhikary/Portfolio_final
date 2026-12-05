"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

export default function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 120,
        damping: 30,
        restDelta: 0.001,
    });
    const reduceMotion = useReducedMotionPreference();

    return (
        <motion.div
            className="scroll-progress"
            style={{ scaleX: reduceMotion ? scrollYProgress : smoothProgress }}
            aria-hidden="true"
        />
    );
}
