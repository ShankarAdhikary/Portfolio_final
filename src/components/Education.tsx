"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const education = [
    {
        institution: "Rashtriya Raksha University",
        qualification: "Bachelor of Technology - Cybersecurity",
        period: "July 2025 - June 2029",
        location: "Gandhinagar, Gujarat, India",
    },
    {
        institution: "Burdwan Municipal High School",
        qualification: "Class XII",
        period: "Completed February 2025",
        location: "West Bengal, India",
    },
];

export default function Education() {
    return (
        <section id="education" className="education-editorial">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 flex items-center gap-4">
                        <GraduationCap className="w-8 h-8 md:w-12 md:h-12 text-primary" />
                        Education
                    </h2>
                    <p className="text-muted-foreground max-w-md">
                        Building a strong foundation in cybersecurity, systems, and national security.
                    </p>
                </motion.div>

                <div className="grid gap-4">
                    {education.map((item, index) => (
                        <motion.article
                            key={item.institution}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="education-entry p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors"
                        >
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                                <div>
                                    <h3 className="text-xl md:text-2xl font-semibold">{item.institution}</h3>
                                    <p className="text-primary mt-1">{item.qualification}</p>
                                </div>
                                <div className="text-sm text-muted-foreground md:text-right">
                                    <p>{item.period}</p>
                                    <p>{item.location}</p>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
