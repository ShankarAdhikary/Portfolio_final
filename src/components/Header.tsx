"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

interface NavItem {
    name: string;
    href: string;
}

const navItems: NavItem[] = [
    { name: "Projects", href: "#projects" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Practice", href: "#tryhackme" },
    { name: "Education", href: "#education" },
    { name: "Certifications", href: "#certifications" },
    { name: "Writing", href: "#blog" },
];

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("");
    const menuButtonRef = useRef<HTMLButtonElement>(null);
    const reduceMotion = useReducedMotionPreference();

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                } else if (window.scrollY < 100) {
                    setActiveSection("");
                }
            });
        }, {
            rootMargin: "-18% 0px -58% 0px",
            threshold: 0.1,
        });

        navItems.forEach(({ href }) => {
            const element = document.getElementById(href.slice(1));
            if (element) observer.observe(element);
        });

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isOpen) return;

        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key !== "Escape") return;
            setIsOpen(false);
            menuButtonRef.current?.focus();
        };

        document.addEventListener("keydown", closeOnEscape);
        return () => document.removeEventListener("keydown", closeOnEscape);
    }, [isOpen]);

    return (
        <>
            <header className="editorial-header fixed top-0 z-50 w-full py-3">
                <a className="skip-link" href="#main-content">Skip to content</a>
                <div className="mx-auto flex max-w-[1800px] items-center justify-between px-5 sm:px-8 lg:px-12">
                    <Link href="#home" className="editorial-logo text-sm font-semibold tracking-tight">
                        <span>SHANKAR<sup>®</sup></span>
                        <span>ADHIKARY</span>
                    </Link>

                    <div className="header-actions hidden items-center gap-4 lg:flex">
                        <a
                            className="header-action"
                            href="/Resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Résumé <span aria-hidden="true">↗</span>
                        </a>
                        <Link className="header-action header-action--contact" href="#contact">
                            Contact
                        </Link>
                    </div>
                </div>
            </header>

            <button
                ref={menuButtonRef}
                type="button"
                className="side-nav-toggle"
                onClick={() => setIsOpen((open) => !open)}
                aria-label={isOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={isOpen}
                aria-controls={isOpen ? "side-navigation" : undefined}
            >
                {isOpen
                    ? <X className="side-nav-toggle__icon" aria-hidden="true" />
                    : <Menu className="side-nav-toggle__icon" aria-hidden="true" />}
                <span className="side-nav-toggle__label">NAV</span>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.aside
                        id="side-navigation"
                        initial={reduceMotion ? false : { opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={reduceMotion ? undefined : { opacity: 0, x: 16 }}
                        transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
                        className="side-navigation"
                    >
                        <nav aria-label="Primary">
                            {navItems.map((item) => {
                                const isActive = activeSection === item.href.slice(1);
                                return (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className={cn(
                                            "side-navigation__link",
                                            isActive && "is-active",
                                        )}
                                        aria-current={isActive ? "location" : undefined}
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {item.name}
                                        {isActive && <span aria-hidden="true">CURRENT</span>}
                                    </Link>
                                );
                            })}
                        </nav>

                        <div className="side-navigation__actions">
                            <a href="/Resume.pdf" download="Shankar-Adhikary-Resume.pdf">
                                Download résumé
                            </a>
                            <Link href="#contact" onClick={() => setIsOpen(false)}>
                                Contact
                            </Link>
                        </div>
                    </motion.aside>
                )}
            </AnimatePresence>
        </>
    );
}
