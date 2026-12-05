"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Home, RefreshCw } from "lucide-react";
import Link from "next/link";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <main className="min-h-screen bg-background flex items-center justify-center px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md w-full text-center"
            >
                <div className="mb-6 flex justify-center">
                    <div className="p-4 bg-primary/10 border border-primary/20 rounded-2xl">
                        <AlertTriangle className="w-12 h-12 text-primary" aria-hidden="true" />
                    </div>
                </div>

                <p className="text-sm font-medium tracking-[0.25em] uppercase text-primary mb-4">
                    System interruption
                </p>
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    Something went wrong
                </h1>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                    The page could not complete that request. Try again, or return to the main portfolio.
                </p>

                <div className="flex flex-wrap justify-center gap-3">
                    <button
                        type="button"
                        onClick={reset}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-[#160c20] rounded-full font-medium hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                        <RefreshCw className="w-4 h-4" aria-hidden="true" />
                        Try again
                    </button>
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 px-6 py-3 border border-white/10 text-white rounded-full font-medium hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                        <Home className="w-4 h-4" aria-hidden="true" />
                        Return home
                    </Link>
                </div>
            </motion.div>
        </main>
    );
}
