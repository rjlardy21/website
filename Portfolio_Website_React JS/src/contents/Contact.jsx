import React from 'react';
import Reveal from '../components/Reveal';
import StatusBadge from '../components/StatusBadge';
import Icon from '../components/Icon';

const CONTACT_LINKS = [
    { label: 'Email', value: 'ReeceLardyWork@gmail.com', href: 'mailto:ReeceLardyWork@gmail.com', icon: 'fas fa-envelope' },
    {
        label: 'LinkedIn',
        value: 'in/reecelardy',
        href: 'https://linkedin.com/in/reecelardy/',
        icon: 'fab fa-linkedin-in',
        external: true,
    },
    {
        label: 'GitHub',
        value: 'rjlardy21',
        href: 'https://github.com/rjlardy21',
        icon: 'fab fa-github',
        external: true,
    },
    {
        label: 'Instagram',
        value: '@rlardy',
        href: 'https://instagram.com/rlardy',
        icon: 'fab fa-instagram',
        external: true,
    },
];

function Contact() {
    return (
        <div className="condiv contact" id="content" tabIndex={-1}>
            <h1 className="section-title">Contact</h1>
            <StatusBadge className="contact-status" />
            <p className="section-intro">
                Email is the fastest way to reach me. LinkedIn and GitHub work too.
            </p>
            <div className="contact-grid">
                {CONTACT_LINKS.map((link, index) => (
                    <Reveal
                        key={link.label}
                        as="a"
                        className="contact-card"
                        delay={index * 70}
                        href={link.href}
                        {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                        <span className="contact-card-icon">
                            <Icon name={link.icon} />
                        </span>
                        <span className="contact-card-text">
                            <small>{link.label}</small>
                            <strong>{link.value}</strong>
                        </span>
                    </Reveal>
                ))}
            </div>
            <a
                className="btn btn-primary btn-lg"
                href="/Reece_Lardy_Resume.pdf"
                download="Reece_Lardy_Resume.pdf"
            >
                <Icon name="fas fa-download" /> Download resume
            </a>
        </div>
    );
}

export default Contact;
