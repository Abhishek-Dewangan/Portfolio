import React, { useEffect, useState } from 'react';
import {
  FiArrowRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiServer,
  FiCloud,
  FiCpu,
  FiCode,
} from 'react-icons/fi';
import Reveal from './Reveal';
import { profile, socials, stats } from '../data/portfolio';
import avatar from '../assets/png/profile.png';
import './Hero.css';

const socialIcons = {
  github: FiGithub,
  linkedin: FiLinkedin,
  mail: FiMail,
};

function Hero() {
  const roles = profile.specialties;
  const [roleIndex, setRoleIndex] = useState(0);
  const [typed, setTyped] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex % roles.length];
    let timer;

    if (!deleting && typed === current) {
      timer = setTimeout(() => setDeleting(true), 1700);
    } else if (deleting && typed === '') {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      timer = setTimeout(
        () => {
          setTyped(current.slice(0, typed.length + (deleting ? -1 : 1)));
        },
        deleting ? 35 : 78
      );
    }

    return () => clearTimeout(timer);
  }, [typed, deleting, roleIndex, roles]);

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <Reveal>
            <div className="hero-badge">
              <span className="badge-dot" />
              {profile.availability}
            </div>
          </Reveal>

          <Reveal delay={80}>
            <p className="hero-kicker">
              {profile.role} · {profile.location}
            </p>
            <h1 className="hero-title">
              Hi, I&apos;m <span className="gradient-text">Abhishek Dewangan</span>
            </h1>
            <div className="hero-role" aria-label={profile.specialties.join(', ')}>
              I&apos;m a <span className="hero-role-text">{typed}</span>
              <span className="type-cursor">|</span>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <p className="hero-subtitle">{profile.heroSubtitle}</p>
          </Reveal>

          <Reveal delay={240}>
            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                View My Work <FiArrowRight />
              </a>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                <FiDownload /> Download Resume
              </a>
            </div>

            <div className="hero-socials">
              {socials.map((social) => {
                const Icon = socialIcons[social.icon] || FiMail;
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target={social.url.startsWith('http') ? '_blank' : undefined}
                    rel={social.url.startsWith('http') ? 'noreferrer' : undefined}
                    className="hero-social-link"
                    aria-label={social.label}
                    title={social.label}
                  >
                    <Icon />
                  </a>
                );
              })}
              <span className="hero-socials-divider" />
              <a href={`mailto:${profile.email}`} className="hero-email">
                <FiMail /> {profile.email}
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="hero-stats">
              {stats.map((stat) => (
                <div className="hero-stat" key={stat.label}>
                  <span className="hero-stat-value">{stat.value}</span>
                  <span className="hero-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={180} className="hero-visual">
          <div className="hero-photo-wrap">
            <div className="hero-glow" aria-hidden="true" />
            <div className="hero-photo-ring">
              <img src={avatar} alt={`${profile.name} portrait`} className="hero-photo" />
            </div>
            <div className="floating-badge fb-1">
              <FiServer /> Node.js
            </div>
            <div className="floating-badge fb-2">
              <FiCloud /> AWS
            </div>
            <div className="floating-badge fb-3">
              <FiCode /> TypeScript
            </div>
            <div className="floating-badge fb-4">
              <FiCpu /> GenAI
            </div>
            <div className="hero-experience-pill">
              <strong>4+</strong>
              <span>
                Years
                <br />
                Experience
              </span>
            </div>
          </div>
        </Reveal>
      </div>

      <a href="#about" className="hero-scroll" aria-label="Scroll to about section">
        <span>Scroll</span>
        <span className="scroll-line" />
      </a>
    </section>
  );
}

export default Hero;
