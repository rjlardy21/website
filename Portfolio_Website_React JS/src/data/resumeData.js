// Fallback snapshot, hand-synced from the résumé Google Sheet, used only if
// the live fetch fails. Ask to have this file updated whenever the sheet
// changes materially. Last synced with Reece_Lardy_Resume_2026.pdf (Dec 2026).
// Source: https://docs.google.com/spreadsheets/d/1cfbNbcYkw_frbhe-Jgq8OJLi9DKR0YOvxz4XvBs3Qtw

// No "About" row exists in the sheet yet. This text is grounded only in the
// résumé summary and the Experience/Education rows below (no invented
// personal details). Add a `Section: About` row to the sheet (Title = a
// short headline, Description = one paragraph per line) to replace this.
export const about = {
    headline: 'Software Engineer',
    paragraphs: [
        "I'm a software engineer and startup co-founder based in the Minneapolis area, with 5+ years of experience turning ambiguous business problems into shipped production platforms on Azure and AWS. I'm now focused on agentic developer tooling and AI-driven engineering workflows.",
        'I co-founded ThermalHaven, an early-stage, hardware-integrated life sciences startup, where I own the entire software side. Before that, I led the modernization of the Northmarq corporate website, moving it from an outsourced vendor to a fully in-house platform on Microsoft Azure.',
        "Earlier, I spent four and a half years at Sportradar building API infrastructure, cloud systems on AWS, and security tooling, and mentoring new engineers along the way.",
        "I hold a B.S. in Computer Engineering from the University of Wisconsin–Madison, where I graduated on the Dean's Honor List and built embedded systems and 3D web visualizations through coursework and the Software Development Club.",
    ],
};

export const experience = [
    {
        title: 'Co-Founder & Software Lead',
        org: 'ThermalHaven',
        location: 'Remote',
        startDate: 'Dec 2025',
        endDate: 'Present',
        bullets: [
            'Co-founded an early-stage, hardware-integrated life sciences startup (Y Combinator W27 applicant, currently fundraising); own the entire software side, including the full application, database architecture, and company website.',
            'Built a Raspberry Pi demo kiosk that simulates the core user workflow as a proof of concept ahead of production hardware.',
        ],
        link: null,
    },
    {
        title: 'Lead Software Engineer',
        org: 'Northmarq',
        location: 'Bloomington, MN',
        startDate: 'Mar 2026',
        endDate: 'Nov 2026',
        bullets: [
            "Owned the architecture of Northmarq's corporate website modernization and drove the end-to-end migration from an outsourced vendor to a fully in-house platform serving 50,000+ monthly visitors over a 6-month cutover.",
            'Designed the new platform on Microsoft Azure and wrote a custom Vue.js frontend for the existing Drupal CMS behind a .NET CMS gateway, cutting average page load time by 40% and lifting organic search traffic by 25% while preserving prior infrastructure investment.',
            'Introduced agentic coding to the engineering team, building GitHub Copilot agents in VS Code that pull repositories and document code in a shared Obsidian repository, which became the engineering-wide documentation standard.',
            'Developed agentic security tooling that resolves vulnerabilities across the codebase, allowing fixes to go out same-day instead of requiring a vulnerability ticket.',
            "Established software standards in Azure DevOps CI/CD pipelines (linting, formatting, testing, vulnerability scanning, and secrets scanning), the team's merge/review process, and a new staged developer workflow, moving the team from biweekly releases to true continuous deployment while maintaining 100% uptime.",
        ],
        link: null,
    },
    {
        title: 'Software Engineer (Hybrid)',
        org: 'Sportradar',
        location: 'Minneapolis, MN',
        startDate: 'Aug 2021',
        endDate: 'Mar 2026',
        bullets: [
            'Led development of an API Gateway replacement using TypeScript, Node.js, GraphQL, and React, serving 20,000+ enterprise API consumers and cutting self-service API key provisioning time by 70% (console.sportradar.com).',
            'Modernized a legacy JRuby backend and message-broker architecture onto Kubernetes and AWS EKS, improving platform uptime to 99.9% while sharing 24/7 on-call responsibilities within four months.',
            'Led security initiatives that cut open vulnerabilities by 60%, and mentored 6+ new hires, reducing average onboarding time by 30%.',
            'Built automation tools, including a SOX compliance data processor, that saved roughly 10 hours of manual review per week.',
        ],
        link: null,
    },
    {
        title: 'Software Engineer Intern (Remote)',
        org: 'Dispatch-IT',
        location: 'Bloomington, MN',
        startDate: 'May 2020',
        endDate: 'Aug 2020',
        bullets: [
            'Built real-time tracking and multi-stop ordering in React and Node.js for 50+ logistics clients, improving delivery data accuracy by 15%.',
        ],
        link: null,
    },
    {
        title: 'Software Engineer Intern',
        org: 'Pearson VUE',
        location: 'Bloomington, MN',
        startDate: 'May 2019',
        endDate: 'Aug 2019',
        bullets: [
            'Built a JUnit test suite for a Windows application that raised core-module coverage to 85% and cut post-release regression bugs by 30%.',
        ],
        link: null,
    },
];

export const projects = [
    {
        title: '3D Music Visualizer (COMPSCI 506)',
        org: 'UW-Madison',
        location: 'Madison, WI',
        startDate: 'Jan 2021',
        endDate: 'May 2021',
        bullets: [
            'Built a web app visualizing music in 3D with Three.js, AngularJS, and Firebase, processing local .mp3 and Spotify Web Playback SDK data for 300+ active users; tested with Karma and Protractor.',
        ],
        link: 'https://music-visualizer-b2ae6.web.app/',
    },
    {
        title: 'Embedded Game-Table Cupholder (ECE 453)',
        org: 'UW-Madison',
        location: 'Madison, WI',
        startDate: 'Jan 2021',
        endDate: 'May 2021',
        bullets: [
            'Designed custom PSoC firmware and PCBs integrating sensor data into game-table functionality; selected as 1 of 3 top projects out of 40 teams and sponsored by Epic engineers.',
        ],
        link: null,
    },
];

export const education = [
    {
        title: 'Bachelor of Science in Computer Engineering',
        org: 'University of Wisconsin–Madison',
        location: 'Madison, WI',
        startDate: 'Aug 2017',
        endDate: 'May 2021',
        bullets: ["Dean's Honor List", 'Software Development Club', 'Wisconsin Racing (Self-Driving)'],
        link: null,
    },
];
