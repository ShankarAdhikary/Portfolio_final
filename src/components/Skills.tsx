"use client";

import { motion } from "framer-motion";
import {
    Braces,
    Container,
    GitBranch,
    Laptop,
    Network,
    Search,
    Shield,
    Users,
} from "lucide-react";
import type { IconType } from "react-icons";
import {
    SiAngular,
    SiApple,
    SiBurpsuite,
    SiC,
    SiCplusplus,
    SiDjango,
    SiDocker,
    SiFastapi,
    SiFigma,
    SiGit,
    SiGnubash,
    SiJira,
    SiKubernetes,
    SiLinux,
    SiMetasploit,
    SiNodedotjs,
    SiPython,
    SiReact,
    SiWireshark,
} from "react-icons/si";

const skillIcons: Record<string, IconType> = {
    C: SiC,
    "C++": SiCplusplus,
    Python: SiPython,
    Bash: SiGnubash,
    "Burp Suite": SiBurpsuite,
    Metasploit: SiMetasploit,
    Wireshark: SiWireshark,
    React: SiReact,
    "Node.js": SiNodedotjs,
    Django: SiDjango,
    Angular: SiAngular,
    FastAPI: SiFastapi,
    Linux: SiLinux,
    macOS: SiApple,
    Git: SiGit,
    Docker: SiDocker,
    Kubernetes: SiKubernetes,
    Jira: SiJira,
    Figma: SiFigma,
};

const skillGroups = [
    {
        category: "Programming",
        description: "Languages I use for scripting, security tooling, and automation.",
        icon: Braces,
        items: ["C", "C++", "Python", "Bash", "HTML"],
        className: "md:col-span-2",
    },
    {
        category: "Security tools",
        description: "Tools for reconnaissance, testing, traffic analysis, and intelligence gathering.",
        icon: Search,
        items: ["Nmap", "Metasploit", "Burp Suite", "Maltego", "Wireshark", "Shodan", "Hydra"],
        className: "md:col-span-2",
    },
    {
        category: "Framework familiarity",
        description: "Frameworks used across security projects, APIs, browser tooling, and web research.",
        icon: Shield,
        items: ["React", "Node.js", "Django", "Angular", "FastAPI"],
        className: "md:col-span-1",
    },
    {
        category: "Operating systems",
        description: "Working across analysis environments and server platforms.",
        icon: Laptop,
        items: ["Linux", "Windows Server", "macOS"],
        className: "md:col-span-1",
    },
    {
        category: "Networking",
        description: "Core protocols and concepts used in reconnaissance and network security.",
        icon: Network,
        items: ["TCP/IP", "DNS", "HTTP/HTTPS", "SSH", "TLS", "DHCP"],
        className: "md:col-span-1",
    },
    {
        category: "DevOps and infrastructure",
        description: "Version control and container workflows for repeatable security projects.",
        icon: Container,
        items: ["Git", "Docker", "Kubernetes"],
        className: "md:col-span-1",
    },
    {
        category: "Collaboration tools",
        description: "Tools used to organize work, communicate findings, and present research.",
        icon: Users,
        items: ["Jira", "Figma", "Microsoft Excel"],
        className: "md:col-span-1",
    },
    {
        category: "Community and leadership",
        description: "Open-source contribution, campus leadership, research, and communication.",
        icon: Users,
        items: ["Open-source contribution", "Campus leadership", "Research", "Knowledge sharing"],
        className: "md:col-span-2",
    },
];

const interests = [
    "Web application penetration testing",
    "Vulnerability assessment",
    "Reconnaissance",
    "OSINT",
    "Network security",
    "Linux and security automation",
];

export default function Skills() {
    return (
        <section id="skills" className="skills-editorial">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12 max-w-2xl"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Technical Skills</h2>
                    <p className="text-muted-foreground leading-relaxed">
                        A practical toolkit for offensive security, reconnaissance, secure infrastructure, and
                        security-focused automation.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[minmax(190px,auto)]">
                    {skillGroups.map((group, index) => {
                        const Icon = group.icon;
                        return (
                            <motion.article
                                key={group.category}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.06 }}
                                className={`skill-tile p-6 rounded-2xl border border-white/10 bg-white/[0.03] flex flex-col justify-between group hover:border-primary/50 transition-colors ${group.className}`}
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                        <Icon className="w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <span className="text-xs text-muted-foreground tabular-nums">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                </div>

                                <div className="mt-8">
                                    <h3 className="text-xl font-semibold mb-2">{group.category}</h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                                        {group.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {group.items.map((item) => {
                                            const SkillIcon = skillIcons[item];
                                            return (
                                                <span
                                                    key={item}
                                                    className="skill-tag rounded-md bg-white/5 px-2.5 py-1.5 text-sm text-white/80"
                                                >
                                                    {SkillIcon && <SkillIcon className="skill-tag__icon" aria-hidden="true" />}
                                                    {item}
                                                </span>
                                            );
                                        })}
                                    </div>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>

                <div className="mt-8 grid gap-6 md:grid-cols-[0.8fr_1.2fr] items-start border-t border-white/10 pt-8">
                    <div className="flex items-center gap-3">
                        <GitBranch className="w-5 h-5 text-primary" aria-hidden="true" />
                        <h3 className="text-xl font-semibold">Core Cybersecurity Interests</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {interests.map((interest) => (
                            <span
                                key={interest}
                                className="rounded-full border border-white/10 px-3 py-2 text-sm text-muted-foreground hover:border-primary/50 hover:text-white transition-colors"
                            >
                                {interest}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
