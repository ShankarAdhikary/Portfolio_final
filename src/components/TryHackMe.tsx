"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Award, Flame, Shield, Terminal, Trophy } from "lucide-react";
import Link from "next/link";

const stats = [
    { label: "Ranking", value: "Top 1%", icon: Trophy },
    { label: "Highest league", value: "Diamond", icon: Award },
    { label: "Highest streak", value: "120 days", icon: Flame },
    { label: "Capability score", value: "77", icon: Shield },
];

const completedPaths = ["AI Security", "Security Engineer", "Cyber Security 101", "Pre Security"];

export default function TryHackMe() {
    return (
        <section id="tryhackme" className="practice-editorial">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid gap-10 lg:grid-cols-[1fr_1.2fr] items-start"
                >
                    <span id="record" className="record-anchor" aria-hidden="true" />
                    <div>
                        <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Hands-on Practice</p>
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">TryHackMe</h2>
                        <p className="text-muted-foreground max-w-xl leading-relaxed mb-8">
                            A public snapshot of my practical cybersecurity learning through guided rooms,
                            penetration-testing exercises, security fundamentals, and investigative challenges.
                        </p>
                        <Link
                            href="https://tryhackme.com/p/Omega0504"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-[#160c20] hover:bg-primary/90 transition-colors"
                        >
                            View live TryHackMe profile
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                    </div>

                    <div className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {stats.map((stat) => {
                                const Icon = stat.icon;
                                return (
                                    <div key={stat.label} className="p-5 rounded-2xl bg-white/5 border border-white/10">
                                        <Icon className="w-5 h-5 text-primary mb-6" aria-hidden="true" />
                                        <p className="text-2xl font-semibold">{stat.value}</p>
                                        <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                            <div className="flex items-center gap-3 mb-5">
                                <Terminal className="w-5 h-5 text-primary" aria-hidden="true" />
                                <h3 className="text-xl font-semibold">Completed Learning Paths</h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {completedPaths.map((path) => (
                                    <span key={path} className="px-3 py-2 rounded-lg bg-white/10 text-sm text-white/80">
                                        {path}
                                    </span>
                                ))}
                            </div>
                            <p className="text-sm text-muted-foreground mt-5">
                                4,291 activity events in the last year. 313 questions answered overall.
                            </p>
                            <p className="text-sm text-muted-foreground mt-2">
                                Stats checked <time dateTime="2026-12-05">5 Dec 2026</time>.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
