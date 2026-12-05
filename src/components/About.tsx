"use client";

import { motion } from "framer-motion";
import { Crosshair, Flag, ScanSearch } from "lucide-react";

const focusAreas = [
    {
        icon: Crosshair,
        title: "Offensive security",
        description: "Learning through labs, CTFs, red-team thinking, and practical security research.",
    },
    {
        icon: ScanSearch,
        title: "OSINT & investigations",
        description: "Verifying information and turning open-source intelligence into useful findings.",
    },
    {
        icon: Flag,
        title: "National security",
        description: "Building the technical foundation to help protect the systems and infrastructure India relies on.",
    },
];

export default function About() {
    return (
        <section id="about" className="about-manifesto">
            <div className="about-manifesto__head">
                <p className="editorial-label">[ PROFILE ]</p>
                <div className="about-manifesto__intro">
                    <p>
                        I&apos;m a cybersecurity student at Rashtriya Raksha University, learning by
                        building practical tools, investigating digital traces, and contributing to
                        open source.
                    </p>
                    <p>
                        My work spans offensive security, OSINT, digital investigations, and
                        security-focused software. I care about findings that are useful, explainable,
                        and grounded in evidence.
                    </p>
                </div>
            </div>

            <motion.h2
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7 }}
                className="about-manifesto__statement"
            >
                I build to understand systems and help make them <em>safer.</em>
            </motion.h2>

            <div className="about-manifesto__foot">
                <p>Curiosity, evidence, and responsible security.</p>
            </div>

            <div className="about-focus">
                {focusAreas.map(({ icon: Icon, title, description }, index) => (
                    <motion.article
                        key={title}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.08 }}
                    >
                        <Icon aria-hidden="true" />
                        <h3>{title}</h3>
                        <p>{description}</p>
                    </motion.article>
                ))}
            </div>
        </section>
    );
}
