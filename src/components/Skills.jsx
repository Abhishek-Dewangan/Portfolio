import React from 'react';
import {
  FiCode,
  FiServer,
  FiLayout,
  FiDatabase,
  FiCloud,
  FiCpu,
  FiZap,
  FiGitBranch,
} from 'react-icons/fi';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { skillGroups } from '../data/portfolio';
import './Skills.css';

const skillIcons = {
  code: FiCode,
  server: FiServer,
  layout: FiLayout,
  database: FiDatabase,
  cloud: FiCloud,
  cpu: FiCpu,
  zap: FiZap,
  gitBranch: FiGitBranch,
};

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          center
          eyebrow="Tech stack"
          title={
            <>
              Tools I use to <span className="gradient-text">ship</span>
            </>
          }
          subtitle="A full-stack toolkit spanning backend engineering, cloud infrastructure, modern frontend, and AI-assisted development."
        />

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = skillIcons[group.icon] || FiCode;
            return (
              <Reveal key={group.title} delay={(index % 2) * 80}>
                <div className="skill-card glass-card">
                  <div className="skill-card-head">
                    <span className="skill-icon">
                      <Icon />
                    </span>
                    <h3>{group.title}</h3>
                  </div>
                  <div className="skill-chips">
                    {group.skills.map((skill) => (
                      <span className="chip skill-chip" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
