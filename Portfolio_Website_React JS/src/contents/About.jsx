import React from 'react';
import { useResumeSheet } from '../context/ResumeSheetContext';
import { OPEN_TO_WORK, OPEN_TO_WORK_LABEL } from '../data/status';

function About() {
    const { about, experience, education } = useResumeSheet();

    const latestRole = experience[0];
    const latestEducation = education[0];

    return (
        <div className="condiv about" id="content" tabIndex={-1}>
            <h1 className="section-title">About Me</h1>
            <div className="about-grid">
                <div className="about-copy">
                    <h2>{about.headline}</h2>
                    {about.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                    ))}
                </div>
                <dl className="about-facts">
                    {OPEN_TO_WORK && (
                        <div className="fact-row">
                            <dt>Status</dt>
                            <dd>
                                <span className="status-dot" aria-hidden="true"></span>
                                {OPEN_TO_WORK_LABEL}: software engineering
                            </dd>
                        </div>
                    )}
                    {latestRole && (
                        <div className="fact-row">
                            <dt>Most recent role</dt>
                            <dd>
                                {latestRole.title} at {latestRole.org}
                            </dd>
                        </div>
                    )}
                    {latestEducation && (
                        <div className="fact-row">
                            <dt>Education</dt>
                            <dd>{latestEducation.org}</dd>
                        </div>
                    )}
                    <div className="fact-row">
                        <dt>Focus</dt>
                        <dd>Full-stack development, cloud infrastructure, and DevOps</dd>
                    </div>
                </dl>
            </div>
        </div>
    );
}

export default About;
