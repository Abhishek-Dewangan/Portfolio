import React from 'react';
import Reveal from './Reveal';

function SectionHeading({ eyebrow, title, subtitle, center = false }) {
  return (
    <Reveal className={`section-header ${center ? 'section-header--center' : ''}`}>
      <span className="section-eyebrow">{eyebrow}</span>
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </Reveal>
  );
}

export default SectionHeading;
