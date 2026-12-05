"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

const INTRO_DURATION_MS = 3200;

export default function Preloader() {
    const [isVisible, setIsVisible] = useState(true);
    const reduceMotion = useReducedMotionPreference();

    useEffect(() => {
        if (reduceMotion || !isVisible) return;

        document.documentElement.classList.add("cinematic-intro-active");
        const timeout = window.setTimeout(() => setIsVisible(false), INTRO_DURATION_MS);

        return () => {
            window.clearTimeout(timeout);
            document.documentElement.classList.remove("cinematic-intro-active");
        };
    }, [isVisible, reduceMotion]);

    return (
        <AnimatePresence>
            {isVisible && !reduceMotion && (
                <motion.div
                    className="cinematic-intro"
                    initial={{ y: 0 }}
                    animate={{ y: 0 }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
                >
                    <div className="cinematic-intro__inner">
                        <div className="cinematic-intro__copy" aria-hidden="true">
                            <p className="cinematic-intro__eyebrow">Cybersecurity portfolio</p>
                            <div className="cinematic-intro__title" aria-hidden="true">
                                <span>SHANKAR</span>
                                <span>ADHIKARY</span>
                            </div>
                            <p className="cinematic-intro__focus">
                                Offensive Security || OSINT || Bug-Bounty || Dark Web
                            </p>
                            <div className="cinematic-intro__progress" aria-hidden="true">
                                <span />
                            </div>
                        </div>

                        <figure className="cinematic-intro__portrait" aria-hidden="true">
                            <Image
                                src="/shankar-adhikary.webp"
                                alt=""
                                fill
                                loading="eager"
                                sizes="(max-width: 760px) 78vw, 48vw"
                                className="cinematic-intro__image"
                            />
                            <span className="cinematic-intro__scan" aria-hidden="true" />
                        </figure>
                    </div>

                    <span className="cinematic-intro__letterbox" aria-hidden="true" />

                    <button
                        type="button"
                        className="cinematic-intro__skip"
                        onClick={() => setIsVisible(false)}
                    >
                        Skip intro
                        <ArrowUpRight aria-hidden="true" />
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
