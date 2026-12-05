"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
    {
        company: "SOCIAL SUMMER OF CODE",
        role: "Open Source Contributor",
        period: "May 2026 - Present",
        location: "Remote",
    },
    {
        company: "EDGE CLUB · RRU",
        role: "President",
        period: "May 2026 - Present",
        location: "Ahmedabad, Gujarat, India",
    },
    {
        company: "OPEN SOURCE CONNECT",
        role: "Campus Lead & Contributor",
        period: "January 2026 - Present",
        location: "India",
    },
    {
        company: "FORENSIC MINDSET",
        role: "Research Content Team Member",
        period: "May 2026 - June 2026",
        location: "India",
    },
    {
        company: "E-CELL IIT ROORKEE",
        role: "Campus Ambassador",
        period: "November 2025 - February 2026",
        location: "India",
    }
];

export default function Experience() {
    return (
        <section id="experience" className="experience-editorial">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="experience-editorial__head mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 flex items-center gap-4">
                        <Briefcase className="w-8 h-8 md:w-12 md:h-12 text-primary" />
                        Experience
                    </h2>
                    <p className="text-muted-foreground max-w-md">
                        Open-source, community, and research work alongside my cybersecurity studies.
                    </p>
                </motion.div>

                <div className="relative">
                    {/* Animated Timeline Line */}
                    <motion.div
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="absolute left-0 md:left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent origin-top"
                    />

                    <div className="space-y-6 md:space-y-8">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2, duration: 0.5 }}
                                className="experience-entry relative pl-6 md:pl-12 group"
                            >
                                {/* Animated Dot */}
                                <motion.div
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.2 + 0.3, type: "spring", stiffness: 200 }}
                                    className="absolute -left-[7px] md:left-[9px] top-6 md:top-8 w-4 h-4 rounded-full bg-primary shadow-lg shadow-primary/50 group-hover:scale-125 transition-transform"
                                >
                                    <div className="absolute inset-0 rounded-full bg-primary opacity-0 group-hover:animate-ping group-hover:opacity-75" />
                                </motion.div>

                                {/* Content Card */}
                                <motion.div
                                    whileHover={{ x: 4 }}
                                    transition={{ duration: 0.2 }}
                                    className="experience-entry__card p-4 md:p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 hover:bg-white/10 transition-all"
                                >
                                    <div className="flex flex-col gap-4">
                                        {/* Role and organization */}
                                        <div className="flex items-start gap-3 md:gap-4">
                                            <span className="experience-entry__number font-mono text-xs text-primary">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                            <div className="flex-1 min-w-0">
                                                <h3 className="text-lg md:text-2xl font-bold text-white group-hover:text-primary transition-colors leading-tight">
                                                    {exp.role}
                                                </h3>
                                                <p className="text-primary font-medium text-sm md:text-base">{exp.company}</p>
                                            </div>
                                        </div>

                                        {/* Bottom row: Period + Location */}
                                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-muted-foreground text-xs md:text-sm pl-0 md:pl-14">
                                            <p className="font-medium">{exp.period}</p>
                                            <p className="text-white/40">•</p>
                                            <p>{exp.location}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
