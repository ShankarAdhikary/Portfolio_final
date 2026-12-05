"use client";

import { ArrowUpRight, Github } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";

const projects = [
    {
        id: "cerberus",
        number: "01 / 03",
        title: "Cerberus",
        category: "Software composition analysis",
        description:
            "A Python CLI that checks lockfiles against OSV.dev and fails CI when vulnerabilities meet a configured severity threshold.",
        problem:
            "Dependency vulnerabilities can reach production unnoticed when teams do not have a repeatable lockfile check in CI.",
        role: "Creator · security tooling",
        tools: ["Python", "OSV.dev", "pytest", "CI/CD"],
        learning:
            "Designed deterministic parsing, threshold-based decisions, and testable CI behavior.",
        impact:
            "Moves dependency risk detection earlier in the development lifecycle and gives teams an auditable pass/fail gate.",
        workflow: ["Lockfile", "OSV.dev check", "CI gate"],
        link: "https://github.com/ShankarAdhikary/Cerberus",
        visual: "dependency",
    },
    {
        id: "argus",
        number: "02 / 03",
        title: "ARGUS",
        category: "Criminal network analysis",
        description:
            "A data-fusion and graph-intelligence platform for connecting investigative records while keeping analysts in control.",
        problem:
            "Investigators need to discover relationships across disconnected records without treating automated links as final evidence.",
        role: "Creator · platform and security engineering",
        tools: ["FastAPI", "React", "TypeScript", "Neo4j", "Docker"],
        learning:
            "Built explainable workflows with confidence scores, source trails, human review, and jurisdiction-aware access.",
        impact:
            "Surfaces leads from synthetic demo data while preserving analyst oversight.",
        workflow: ["Source records", "Relationship graph", "Analyst review"],
        link: "https://github.com/ShankarAdhikary/ARGUS",
        visual: "network",
    },
    {
        id: "trinetra",
        number: "03 / 03",
        title: "TRINETRA",
        category: "Browser security extension",
        description:
            "A Chrome extension combining phishing detection, malicious-site blocking, Safe Browsing intelligence, and productivity controls.",
        problem:
            "People need practical protection from suspicious sites without losing control over their focus and browsing habits.",
        role: "Creator · extension and backend engineering",
        tools: ["Chrome APIs", "JavaScript", "Webpack", "Node.js", "Express"],
        learning:
            "Connected browser security signals with user-facing warnings, settings, notifications, and a supporting backend.",
        impact:
            "Adds a defensive layer between users and known phishing or malicious destinations.",
        workflow: ["Page request", "Threat check", "Warn or block"],
        link: "https://github.com/ShankarAdhikary/Trinetra-shield",
        visual: "shield",
    },
];

export default function Projects() {
    const sectionRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section || typeof IntersectionObserver === "undefined") return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add("is-in-view");
                    observer.unobserve(entry.target);
                });
            },
            { threshold: 0.35 },
        );

        section.querySelectorAll(".project-architecture").forEach((workflow) => {
            observer.observe(workflow);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="projects"
            aria-labelledby="projects-heading"
            className="projects-editorial"
        >
            <div className="projects-editorial__intro">
                <div>
                    <p className="editorial-label">[ PROJECTS ]</p>
                    <h2 id="projects-heading">Built to investigate.<br /><em>Made to be useful.</em></h2>
                </div>
                <p>
                    Security tools and investigation platforms, shaped around real problems and
                    careful human review.
                </p>
            </div>

            <nav className="project-index" aria-label="Selected projects">
                <p className="editorial-label">Project index</p>
                {projects.map((project) => (
                    <Link key={project.id} href={`#${project.id}`}>
                        <span>{project.number}</span>
                        <strong>{project.title}</strong>
                        <span>{project.category}</span>
                        <ArrowUpRight aria-hidden="true" />
                    </Link>
                ))}
            </nav>

            <div className="project-cases">
                {projects.map((project) => (
                    <article
                        id={project.id}
                        key={project.id}
                        className={`project-case project-case--${project.visual}`}
                    >
                        <div
                            className="project-case__visual"
                        >
                            <span className="project-case__number">{project.number.slice(0, 2)}</span>
                            <ol className="project-architecture" aria-label={`${project.title} workflow`}>
                                {project.workflow.map((step, index) => (
                                    <li key={step}>
                                        <span className="project-architecture__number" aria-hidden="true">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                        <span className="project-architecture__label">{step}</span>
                                    </li>
                                ))}
                            </ol>
                            <span className="project-case__visual-caption">{project.category} workflow</span>
                        </div>

                        <div
                            className="project-case__content"
                        >
                            <div className="project-case__heading">
                                <div>
                                    <p className="editorial-label">{project.number} / {project.category}</p>
                                    <h3>{project.title}</h3>
                                </div>
                                <Link
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`View ${project.title} on GitHub`}
                                    className="project-case__github"
                                >
                                    <Github aria-hidden="true" />
                                    <span>View source</span>
                                    <ArrowUpRight aria-hidden="true" />
                                </Link>
                            </div>

                            <p className="project-case__description">{project.description}</p>

                            <ul className="project-case__tools" aria-label="Technologies">
                                {project.tools.map((tool) => <li key={tool}>{tool}</li>)}
                            </ul>

                            <p className="project-case__impact">
                                <strong>Outcome</strong>
                                {project.impact}
                            </p>

                            <details className="project-context">
                                <summary>Problem and approach</summary>
                                <ol className="project-timeline" aria-label={`${project.title} project timeline`}>
                                    <li>
                                        <span className="project-timeline__marker" aria-hidden="true" />
                                        <p><strong>Problem</strong>{project.problem}</p>
                                    </li>
                                    <li>
                                        <span className="project-timeline__marker" aria-hidden="true" />
                                        <p><strong>Approach</strong>{project.role}. {project.learning}</p>
                                    </li>
                                </ol>
                            </details>
                        </div>
                    </article>
                ))}
            </div>

            <Link
                href="https://github.com/ShankarAdhikary"
                target="_blank"
                rel="noopener noreferrer"
                className="projects-github"
            >
                More on GitHub <ArrowUpRight aria-hidden="true" />
            </Link>
        </section>
    );
}
