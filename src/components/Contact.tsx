"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import type { FormEvent } from "react";

const contactLinks = [
    { label: "Email", value: "adhikaryshankar04@gmail.com", href: "mailto:adhikaryshankar04@gmail.com", icon: Mail },
    { label: "Phone", value: "+91 76021 00436", href: "tel:+917602100436", icon: Phone },
    { label: "Location", value: "Burdwan, West Bengal, India", href: "https://maps.google.com/?q=Burdwan%2C%20West%20Bengal%2C%20India", icon: MapPin },
];

const socialLinks = [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/adhikaryxshankar" },
    { label: "TryHackMe", href: "https://tryhackme.com/p/Omega0504" },
    { label: "Medium", href: "https://medium.com/@adhikaryshankar04" },
    { label: "Instagram", href: "https://www.instagram.com/shankyyyyyyy._/" },
];

export default function Contact() {
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const name = String(formData.get("name") || "")
            .replace(/[\u0000-\u001f\u007f]/g, " ")
            .trim()
            .slice(0, 100);
        const email = String(formData.get("email") || "")
            .replace(/[\u0000-\u001f\u007f]/g, "")
            .trim()
            .slice(0, 254);
        const message = String(formData.get("message") || "")
            .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
            .trim()
            .slice(0, 5000);
        const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
        window.location.href = `mailto:adhikaryshankar04@gmail.com?subject=${subject}&body=${body}`;
    };

    return (
        <section id="contact" aria-labelledby="contact-heading" className="contact-editorial flex min-h-[80vh] flex-col justify-between px-4 py-20 md:px-10">
            <div className="max-w-7xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <h2 id="contact-heading" className="mb-8 text-4xl font-bold tracking-tight md:text-6xl">
                        Let’s connect about security.
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mb-8">
                        Open to cybersecurity communities, research collaborations, and open-source opportunities.
                    </p>

                    <Link
                        href="mailto:adhikaryshankar04@gmail.com"
                        className="contact-primary-action inline-flex items-center gap-2 rounded-full px-8 py-4 text-lg font-medium transition-colors"
                    >
                        Get in touch
                        <ArrowUpRight className="w-5 h-5" />
                    </Link>
                </motion.div>

                <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] mb-20">
                    <div className="space-y-3">
                        {contactLinks.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    target={item.href.startsWith("http") ? "_blank" : undefined}
                                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                    className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 hover:border-primary/50 transition-colors"
                                >
                                    <Icon className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                                    <span>
                                        <span className="block text-xs uppercase tracking-wider text-muted-foreground">{item.label}</span>
                                        <span className="block mt-1 text-white/90">{item.value}</span>
                                    </span>
                                </Link>
                            );
                        })}
                        <div className="flex flex-wrap gap-2 pt-3">
                            {socialLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-full border border-white/10 px-4 py-2 text-sm text-muted-foreground hover:text-white hover:border-primary/50 transition-colors"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="rounded-2xl border border-white/10 bg-white/5 p-6 space-y-4">
                        <div>
                            <h3 className="text-xl font-semibold">Send a Message</h3>
                            <p className="text-sm text-muted-foreground mt-1">Your email client will open with the message prepared.</p>
                        </div>
                        <label className="block text-sm text-muted-foreground">
                            Name
                            <input name="name" required maxLength={100} className="mt-2 w-full rounded-lg border border-white/10 bg-black/40 px-4 py-3 text-white outline-none focus:border-primary" />
                        </label>
                        <label className="block text-sm text-muted-foreground">
                            Email
                            <input name="email" type="email" required maxLength={254} className="mt-2 w-full rounded-lg border border-white/10 bg-black/40 px-4 py-3 text-white outline-none focus:border-primary" />
                        </label>
                        <label className="block text-sm text-muted-foreground">
                            Message
                            <textarea name="message" required rows={4} maxLength={5000} className="mt-2 w-full resize-y rounded-lg border border-white/10 bg-black/40 px-4 py-3 text-white outline-none focus:border-primary" />
                        </label>
                        <button type="submit" className="contact-primary-action inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium transition-colors">
                            Prepare email
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                    </form>
                </div>
            </div>

            <div className="max-w-7xl mx-auto w-full">
                <motion.footer
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="site-footer border-t border-white/10 pt-10"
                >
                    <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
                        <div>
                            <p className="mb-2 text-sm text-muted-foreground">Cybersecurity · Open source · Research</p>
                            <p className="py-2 text-[12vw] font-bold leading-none tracking-tighter text-white">Shankar<span className="text-primary">.</span></p>
                        </div>

                        <div className="mb-4 flex flex-wrap gap-2 md:gap-6">
                            {socialLinks.map((link) => (
                                <Link key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-white transition-colors py-2 px-3 min-h-[44px] min-w-[44px] flex items-center touch-manipulation">
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                    <div className="site-footer__meta">
                        <span>© 2026 Shankar Adhikary</span>
                        <Link href="#home">Back to top <ArrowUpRight aria-hidden="true" /></Link>
                    </div>
                </motion.footer>
            </div>
        </section>
    );
}
