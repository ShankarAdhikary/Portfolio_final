"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

const SignalScene = dynamic(() => import("@/components/SignalScene"), {
    ssr: false,
    loading: () => <div className="signal-scene-loading" aria-hidden="true" />,
});

export default function Hero() {
    const sectionRef = useRef<HTMLElement | null>(null);
    const reduceMotion = useReducedMotionPreference();

    return (
        <section ref={sectionRef} id="home" className="hero-editorial">
            <SignalScene sceneRoot={sectionRef} />

            <div className="hero-editorial__layout">
                <motion.figure
                    initial={reduceMotion ? false : {
                        opacity: 0,
                        y: 16,
                        scale: 0.99,
                    }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="hero-editorial__art"
                >
                    <Image
                        src="/shankar-adhikary.webp"
                        alt="Portrait of Shankar Adhikary"
                        fill
                        priority
                        sizes="(max-width: 760px) 88vw, 52vw"
                        className="hero-editorial__image"
                    />
                    <span className="hero-portrait-scan" aria-hidden="true">
                        <span className="hero-portrait-scan__beam" />
                    </span>
                </motion.figure>

                <div className="hero-editorial__copy">
                    <motion.p
                        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, delay: 0.2 }}
                        className="hero-kicker"
                    >
                        <span className="hero-kicker__dot" aria-hidden="true" />
                        Cybersecurity student
                    </motion.p>

                    <motion.h1
                        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.75, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="hero-editorial__name"
                    >
                        <span>SHANKAR</span>
                        <span>ADHIKARY</span>
                    </motion.h1>

                    <motion.p
                        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, delay: 0.42 }}
                        className="hero-editorial__summary"
                    >
                        Offensive Security || OSINT || Bug-Bounty || Dark Web
                    </motion.p>

                    <motion.div
                        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, delay: 0.52 }}
                        className="hero-editorial__actions"
                    >
                        <Link className="hero-action hero-action--primary" href="#projects">
                            Projects <ArrowDownRight aria-hidden="true" />
                        </Link>
                        <a
                            className="hero-action hero-action--quiet"
                            href="/Resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Résumé <ArrowUpRight aria-hidden="true" />
                        </a>
                    </motion.div>

                    <p className="hero-editorial__affiliation">
                        Rashtriya Raksha University
                        <span>B.Tech Cybersecurity</span>
                    </p>
                </div>
            </div>
        </section>
    );
}
