import React, { useEffect, useRef, useState } from 'react';
import { FiMenu, FiX, FiSun, FiMoon, FiDownload } from 'react-icons/fi';
import { navLinks, profile } from '../data/portfolio';
import './Navbar.css';

const scrollToSection = (id, behavior = 'smooth') => {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 82;
  window.scrollTo({ top, behavior });
};

function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const suppressSpyUntilRef = useRef(0);

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.id);

    const onScroll = () => {
      setScrolled(window.scrollY > 18);

      // Don't let scroll-spy fight a click, deep link, or history navigation.
      if (Date.now() < suppressSpyUntilRef.current) return;

      const probe = window.scrollY + 150;
      let current = sectionIds[0];
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) current = id;
      });

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sectionIds[sectionIds.length - 1];
      }

      setActive(current);

      const currentHash = window.location.hash.replace('#', '');
      if (currentHash !== current) {
        window.history.replaceState(null, '', `#${current}`);
      }
    };

    const initialHash = window.location.hash.replace('#', '');
    if (initialHash && sectionIds.includes(initialHash)) {
      suppressSpyUntilRef.current = Date.now() + 1600;
      setActive(initialHash);
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 960) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Support deep links (e.g. /#projects) and browser back/forward navigation.
  useEffect(() => {
    const syncFromHash = (behavior) => {
      const id = window.location.hash.replace('#', '');
      if (!id || !document.getElementById(id)) return;
      suppressSpyUntilRef.current = Date.now() + 1500;
      setActive(id);
      scrollToSection(id, behavior);
    };

    let initialTimer;
    if (window.location.hash) {
      initialTimer = setTimeout(() => syncFromHash('auto'), 80);
    }

    const onPopState = () => syncFromHash('smooth');
    window.addEventListener('popstate', onPopState);

    // Keep scroll-spy from overwriting the hash while native anchor links scroll.
    const onDocumentClick = (event) => {
      const link = event.target.closest ? event.target.closest('a[href^="#"]') : null;
      if (!link || link.closest('.navbar')) return;
      const id = link.getAttribute('href').slice(1);
      if (!id || !document.getElementById(id)) return;
      suppressSpyUntilRef.current = Date.now() + 1500;
      setActive(id);
    };
    document.addEventListener('click', onDocumentClick);

    return () => {
      clearTimeout(initialTimer);
      window.removeEventListener('popstate', onPopState);
      document.removeEventListener('click', onDocumentClick);
    };
  }, []);

  const handleNavClick = (id) => (event) => {
    event.preventDefault();
    setMenuOpen(false);
    suppressSpyUntilRef.current = Date.now() + 1500;
    setActive(id);

    const nextHash = `#${id}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    scrollToSection(id, 'smooth');
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#home" className="nav-logo" onClick={handleNavClick('home')} aria-label="Go to home">
          <span className="logo-mark">{profile.shortName}</span>
          <span className="logo-text">
            Abhishek<span className="logo-dot">.</span>
          </span>
        </a>

        <nav className={`nav-links ${menuOpen ? 'nav-links--open' : ''}`} aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={handleNavClick(link.id)}
              className={active === link.id ? 'nav-link nav-link--active' : 'nav-link'}
            >
              {link.label}
            </a>
          ))}
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary btn-sm mobile-resume"
          >
            <FiDownload /> Resume
          </a>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost btn-sm nav-resume"
          >
            <FiDownload /> Resume
          </a>
          <button
            type="button"
            className="icon-btn mobile-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
      {menuOpen && <button type="button" className="nav-backdrop" aria-label="Close menu" onClick={() => setMenuOpen(false)} />}
    </header>
  );
}

export default Navbar;
