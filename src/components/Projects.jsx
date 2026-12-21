import React, { useState } from 'react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { projects } from '../data/portfolio';
import './Projects.css';

const companies = ['All', ...new Set(projects.map((project) => project.company))];

function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.company === activeFilter);

  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <SectionHeading
          center
          eyebrow="Professional work"
          title={
            <>
              Work I&apos;ve <span className="gradient-text">shipped in production</span>
            </>
          }
          subtitle="Company projects and platforms I've engineered across healthcare, e-commerce, and EdTech."
        />

        <Reveal>
          <div className="project-filters" role="tablist" aria-label="Filter projects by company">
            {companies.map((company) => (
              <button
                key={company}
                type="button"
                role="tab"
                aria-selected={activeFilter === company}
                className={`filter-btn ${activeFilter === company ? 'filter-btn--active' : ''}`}
                onClick={() => setActiveFilter(company)}
              >
                {company}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <Reveal key={project.id} delay={(index % 2) * 80}>
              <article className="project-card glass-card">
                <div className="project-image-wrap">
                  <img
                    src={project.image}
                    alt={`${project.name} preview`}
                    loading="lazy"
                    className="project-image"
                  />
                  <div className="project-image-overlay" aria-hidden="true" />
                  <div className="project-badges">
                    <span className="project-category">{project.company}</span>
                    {project.featured && <span className="project-featured">Featured</span>}
                  </div>
                </div>

                <div className="project-body">
                  <div className="project-head">
                    <h3>{project.name}</h3>
                    <span className="project-period">{project.period}</span>
                  </div>

                  <p className="project-desc">{project.description}</p>

                  <div className="project-tags">
                    {project.tags.map((tag) => (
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

export default Projects;
