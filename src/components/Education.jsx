import React from 'react';
import { FiAward, FiBookOpen, FiMapPin, FiCalendar } from 'react-icons/fi';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { education } from '../data/portfolio';
import './Education.css';

function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeading
          center
          eyebrow="Education & training"
          title={
            <>
              Foundations &amp; <span className="gradient-text">continuous learning</span>
            </>
          }
          subtitle="Academic roots in science, paired with an intensive full-stack engineering program."
        />

        <div className="education-grid">
          {education.map((item, index) => (
            <Reveal key={item.id} delay={index * 90}>
              <article className="education-card glass-card">
                <div className="education-top">
                  <span className="education-icon">
                    {item.type === 'degree' ? <FiAward /> : <FiBookOpen />}
                  </span>
                  <span className="education-period">
                    <FiCalendar /> {item.period}
                  </span>
                </div>
                <h3>{item.degree}</h3>
                <p className="education-institution">{item.institution}</p>
                <p className="education-location">
                  <FiMapPin /> {item.location}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
