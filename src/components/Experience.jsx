import React from 'react';
import { FiCalendar, FiMapPin } from 'react-icons/fi';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { experience } from '../data/portfolio';
import './Experience.css';

function Experience() {
  return (
    <section id="experience" className="section section--alt">
      <div className="container">
        <SectionHeading
          eyebrow="Career"
          title={
            <>
              Where I&apos;ve <span className="gradient-text">made an impact</span>
            </>
          }
          subtitle="Four years of shipping reliable backend systems, commerce platforms, and AI-driven tools across product companies."
        />

        <div className="timeline">
          {experience.map((job, index) => (
            <Reveal key={job.id} delay={index * 70}>
              <article className={`timeline-item ${job.current ? 'timeline-item--current' : ''}`}>
                <span className="timeline-marker" aria-hidden="true">
                  <span className="timeline-dot" />
                </span>

                <div className="timeline-card glass-card">
                  <div className="timeline-top">
                    <div>
                      <div className="timeline-company-row">
                        <h3 className="timeline-company">{job.company}</h3>
                        {job.current && <span className="current-badge">Current</span>}
                      </div>
                      <p className="timeline-role">{job.role}</p>
                    </div>
                    <div className="timeline-meta">
                      <span>
                        <FiCalendar /> {job.period}
                      </span>
                      <span>
                        <FiMapPin /> {job.location}
                      </span>
                    </div>
                  </div>

                  <p className="timeline-summary">{job.summary}</p>

                  <ul className="timeline-bullets">
                    {job.bullets.map((bullet) => (
                      <li key={bullet}>
                        <span className="bullet-dot" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="timeline-tags">
                    {job.tags.map((tag) => (
                      <span className="chip" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
