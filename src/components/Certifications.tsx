"use client";

import { Award, ExternalLink, FileText } from "lucide-react";

interface Certification {
    name: string;
    issuer: string;
    year: string;
    credentialId?: string;
    certificateUrl?: string;
    verificationUrl?: string;
}

const certifications: Certification[] = [
    {
        name: "Cybersecurity",
        issuer: "Tech Mahindra Foundation · Skill India Digital Hub",
        year: "2026",
        certificateUrl: "/certificate-cybersecurity-tech-mahindra.pdf",
        verificationUrl: "https://drive.google.com/file/d/1M1PgF6ZdJsJXJxp83lArz6GiuxyMrA6m/view",
    },
    {
        name: "ISO/IEC 27001:2022 Information Security Associate",
        issuer: "SkillFront",
        year: "2025",
        credentialId: "91161095261070",
        certificateUrl: "/certificate-iso-27001-associate.pdf",
        verificationUrl: "https://drive.google.com/file/d/1lSXFDC-PkRzftvgGm-38_Z7Z9Q0iWIUo/view",
    },
    {
        name: "OSINT",
        issuer: "Cybrary",
        year: "2025",
        credentialId: "CC-95e2ab53-f758-4de5-ba5d-b34ed715f3f3",
        certificateUrl: "/certificate-cybrary-osint.pdf",
        verificationUrl: "https://drive.google.com/file/d/1XId4_Z0n-ldwOfeIGxoEhesEs_J8mKvr/view",
    },
    {
        name: "Network Basics",
        issuer: "Cybrary",
        year: "2025",
        credentialId: "CC-3518a1f8-dcb7-44cd-a9b6-ec309c2002e0",
        certificateUrl: "/certificate-cybrary-network-basics.pdf",
        verificationUrl: "https://drive.google.com/file/d/1-vmsOLe6_eb8JRsXF0BxVGlp4WTwdSGw/view",
    },
    {
        name: "Hackerz Webinar",
        issuer: "Hackerz",
        year: "2026",
        credentialId: "CYBER07AI0326",
        certificateUrl: "/certificate-hackerz-webinar.pdf",
        verificationUrl: "https://drive.google.com/file/d/19uqwRL51cQBYqS9Fm6rIxTEyftYhnpJl/view",
    },
    {
        name: "Capture the Flag - CultRang '26",
        issuer: "CultRang",
        year: "2026",
        certificateUrl: "/certificate-cultrang-ctf-2026.pdf",
        verificationUrl: "https://drive.google.com/file/d/1lDkPreCDYvJYWnmv_bpGJDb-9a2e8t7B/view",
    },
    {
        name: "Capture the Flag - Shaastra 2026",
        issuer: "Indian Institute of Technology Madras",
        year: "2026",
        certificateUrl: "/certificate-shaastra-ctf-2026.pdf",
        verificationUrl: "https://drive.google.com/file/d/11to9zTrn-Lr-di3DGQLrkUzLDt3aI-DK/view",
    },
    {
        name: "Digital Cyberhunt - Online Round",
        issuer: "Digital Cyberhunt",
        year: "2026",
        certificateUrl: "/certificate-digital-cyberhunt.pdf",
        verificationUrl: "https://drive.google.com/file/d/1kMkVu4kcfupM1dvqKK7uNqnA7euDgd8-/view",
    },
];

const featuredCertifications = certifications.slice(0, 4);
const additionalCertifications = certifications.slice(4);

function CertificationEntry({ certification, index }: { certification: Certification; index: number }) {
    return (
        <article className="certification-entry p-6 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-4">
            <span className="certification-entry__number font-mono text-xs text-primary">
                {String(index + 1).padStart(2, "0")}
            </span>
            <div>
                <h3 className="text-xl font-semibold mb-1">{certification.name}</h3>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted-foreground">
                    <span>{certification.issuer}</span>
                    <span aria-hidden="true">·</span>
                    <span>{certification.year}</span>
                </div>
                {certification.credentialId && (
                    <p className="text-xs text-muted-foreground mt-2">
                        Credential ID: <span className="text-white/80">{certification.credentialId}</span>
                    </p>
                )}
                <div className="flex flex-wrap gap-4 mt-4">
                    {certification.certificateUrl && (
                        <a
                            href={certification.certificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm text-primary hover:text-white transition-colors"
                        >
                            <FileText className="w-4 h-4" aria-hidden="true" />
                            View certificate
                        </a>
                    )}
                    {certification.verificationUrl && (
                        <a
                            href={certification.verificationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-white transition-colors"
                        >
                            <ExternalLink className="w-4 h-4" aria-hidden="true" />
                            Source file
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}

export default function Certifications() {
    return (
        <section id="certifications" className="certifications-editorial">
            <div className="max-w-4xl mx-auto">
                <div className="mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 flex items-center gap-4">
                        <Award className="w-8 h-8 md:w-12 md:h-12 text-primary" />
                        Certifications
                    </h2>
                    <p className="text-muted-foreground max-w-md">
                        Relevant credentials up front. Expand the list for additional certificates and competitions.
                    </p>
                </div>

                <div className="certification-featured grid grid-cols-1 md:grid-cols-2 gap-6">
                    {featuredCertifications.map((certification, index) => (
                        <CertificationEntry
                            key={certification.name}
                            certification={certification}
                            index={index}
                        />
                    ))}
                </div>

                <details className="certification-more">
                    <summary>
                        Additional certificates and competitions ({additionalCertifications.length})
                    </summary>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {additionalCertifications.map((certification, index) => (
                            <CertificationEntry
                                key={certification.name}
                                certification={certification}
                                index={featuredCertifications.length + index}
                            />
                        ))}
                    </div>
                </details>
            </div>
        </section>
    );
}
