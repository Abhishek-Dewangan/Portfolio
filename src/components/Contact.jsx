import React, { useState } from 'react';
import emailjs from 'emailjs-com';
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiSend,
  FiGithub,
  FiLinkedin,
  FiCheckCircle,
  FiAlertCircle,
  FiLoader,
} from 'react-icons/fi';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { profile, socials, emailjsConfig, isEmailjsConfigured } from '../data/portfolio';
import './Contact.css';

const socialIcons = {
  github: FiGithub,
  linkedin: FiLinkedin,
  mail: FiMail,
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setFeedback('Please fill in all the fields before sending.');
      return;
    }

    if (!emailPattern.test(email.trim())) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    if (!isEmailjsConfigured) {
      setStatus('error');
      setFeedback('Contact form is not configured yet. Please email me directly instead.');
      return;
    }

    setStatus('sending');
    setFeedback('');

    emailjs
      .send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        },
        emailjsConfig.publicKey
      )
      .then(() => {
        setStatus('success');
        setFeedback("Message sent successfully! I'll get back to you soon.");
        setName('');
        setEmail('');
        setMessage('');
      })
      .catch((error) => {
        console.error('EmailJS error:', error);
        setStatus('error');
        setFeedback('Something went wrong while sending. Please email me directly instead.');
      });
  };

  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <SectionHeading
              eyebrow="Contact"
              title={
                <>
                  Let&apos;s build something <span className="gradient-text">great together.</span>
                </>
              }
              subtitle="Have a role, project, or idea in mind? My inbox is always open — I'll get back to you as soon as I can."
            />

            <div className="contact-cards">
              <a href={`mailto:${profile.email}`} className="contact-card glass-card">
                <span className="contact-icon">
                  <FiMail />
                </span>
                <span className="contact-text">
                  <span className="contact-label">Email</span>
                  <span className="contact-value">{profile.email}</span>
                </span>
              </a>

              <a href={profile.phoneHref} className="contact-card glass-card">
                <span className="contact-icon">
                  <FiPhone />
                </span>
                <span className="contact-text">
                  <span className="contact-label">Phone</span>
                  <span className="contact-value">{profile.phone}</span>
                </span>
              </a>

              <div className="contact-card glass-card">
                <span className="contact-icon">
                  <FiMapPin />
                </span>
                <span className="contact-text">
                  <span className="contact-label">Location</span>
                  <span className="contact-value">{profile.location}</span>
                </span>
              </div>
            </div>

            <div className="contact-socials">
              {socials.map((social) => {
                const Icon = socialIcons[social.icon] || FiMail;
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target={social.url.startsWith('http') ? '_blank' : undefined}
                    rel={social.url.startsWith('http') ? 'noreferrer' : undefined}
                    className="contact-social-link"
                  >
                    <Icon /> {social.label}
                  </a>
                );
              })}
            </div>
          </div>

          <Reveal delay={120}>
            <form className="contact-form glass-card" onSubmit={handleSubmit} noValidate>
              <h3 className="form-title">Send a message</h3>
              <p className="form-subtitle">Fill out the form and I&apos;ll reach out shortly.</p>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    autoComplete="name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Tell me about the role, project, or idea..."
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                />
              </div>

              {feedback && (
                <div className={`form-feedback form-feedback--${status}`} role="status">
                  {status === 'success' ? <FiCheckCircle /> : <FiAlertCircle />}
                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary form-submit"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? (
                  <>
                    <FiLoader className="spin" /> Sending...
                  </>
                ) : (
                  <>
                    Send Message <FiSend />
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Contact;
