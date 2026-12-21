import React from 'react';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { profile, navLinks, socials } from '../data/portfolio';
import './Footer.css';

const socialIcons = {
  github: FiGithub,
  linkedin: FiLinkedin,
  mail: FiMail,
};

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <span className="logo-mark">{profile.shortName}</span>
              <span className="footer-logo-text">
                Abhishek<span className="logo-dot">.</span>
              </span>
            </a>
            <p>
              Software Engineer building scalable backends, cloud-native systems, and AI-powered
              products.
            </p>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer-socials">
            {socials.map((social) => {
              const Icon = socialIcons[social.icon] || FiMail;
              return (
                <a
                  key={social.label}
                  href={social.url}
                  target={social.url.startsWith('http') ? '_blank' : undefined}
                  rel={social.url.startsWith('http') ? 'noreferrer' : undefined}
                  aria-label={social.label}
                  title={social.label}
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="footer-built">
            Built with <span>React</span> &amp; a lot of <span>☕</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
