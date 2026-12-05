"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Home, SearchX } from "lucide-react";

export default function NotFound() {
    return (
        <main className="min-h-screen bg-background flex items-center justify-center text-center px-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,44,255,0.12),transparent_45%)]" />
            <div className="absolute inset-x-0 top-1/2 h-px bg-primary/10" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="relative z-10 max-w-lg"
            >
                <div className="mb-6 flex justify-center">
                    <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20">
                        <SearchX className="w-12 h-12 text-primary" aria-hidden="true" />
                    </div>
                </div>

                <p className="text-sm font-medium tracking-[0.3em] uppercase text-primary mb-4">
                    Signal not found
                </p>
                <h1 className="text-7xl md:text-9xl font-bold text-white tracking-tighter leading-none mb-6">
                    404
                </h1>
                <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
                    This route is outside the perimeter.
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                    The page may have moved, been removed, or never existed. Return to the portfolio or go back to the previous signal.
                </p>

                <div className="flex flex-wrap justify-center gap-3">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-[#160c20] font-medium hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                        <Home className="w-4 h-4" aria-hidden="true" />
                        Return home
                    </Link>
                    <button
                        type="button"
                        onClick={() => window.history.back()}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 text-white font-medium hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                        Go back
                    </button>
                </div>
            </motion.div>
        </main>
    );
}
