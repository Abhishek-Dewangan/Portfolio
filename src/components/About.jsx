import React from 'react';
import {
  FiServer,
  FiCloud,
  FiCpu,
  FiLayers,
  FiDownload,
  FiMapPin,
} from 'react-icons/fi';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { profile, highlights } from '../data/portfolio';
import './About.css';

const highlightIcons = {
  server: FiServer,
  cloud: FiCloud,
  cpu: FiCpu,
  layers: FiLayers,
};

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid">
          <div className="about-copy">
            <SectionHeading
              eyebrow="About me"
              title={
                <>
                  Engineer by craft, <span className="gradient-text">problem-solver</span> by
                  nature.
                </>
              }
            />
            {profile.summary.map((paragraph) => (
              <Reveal key={paragraph.slice(0, 24)} delay={60}>
                <p className="about-text">{paragraph}</p>
              </Reveal>
            ))}

            <Reveal delay={140}>
              <div className="about-location">
                <FiMapPin />
                <span>Based in {profile.location}</span>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="about-actions">
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  <FiDownload /> Download Resume
                </a>
                <a href="#contact" className="btn btn-ghost">
                  Let&apos;s Connect
                </a>
              </div>
            </Reveal>
          </div>

          <div className="about-highlights">
            {highlights.map((item, index) => {
              const Icon = highlightIcons[item.icon] || FiServer;
              return (
                <Reveal key={item.title} delay={index * 90}>
                  <div className="highlight-card glass-card">
                    <span className="highlight-icon">
                      <Icon />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
