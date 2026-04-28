import { useEffect, useRef } from 'react';
import { personal } from '../data/portfolio';
import styles from './Hero.module.css';

export default function Hero() {
  const cursorRef = useRef(null);

  useEffect(() => {
    
  }, []);

  return (
    <section id="hero" className={styles.hero}>
      {/* Background effects */}
      <div className={styles.gridBg} />
      <div className={styles.glowOrb} />
      <div className={styles.glowOrb2} />

      {/* Floating particles */}
      <div className={styles.particles}>
        {[...Array(12)].map((_, i) => (
          <span key={i} className={styles.particle} style={{
            left: `${8 + i * 8}%`,
            animationDelay: `${i * 0.4}s`,
            animationDuration: `${4 + (i % 4)}s`,
            width: i % 3 === 0 ? '3px' : '2px',
            height: i % 3 === 0 ? '3px' : '2px',
            opacity: 0.3 + (i % 3) * 0.15,
          }} />
        ))}
      </div>

      <div className={`container ${styles.content}`}>
        <div className={styles.topLine}>
          <span className={styles.status}>
            <span className={styles.statusDot} />
            Available for work
          </span>
          <span className={styles.location}>📍 Chennai, India</span>
        </div>

        <div className={styles.nameBlock}>
          <h1 className={styles.name}>
            <span className={styles.nameHi}>Hi, I'm</span>
            <br />
            <span className={styles.nameMain}>Yogesh K</span>
            <span className={styles.cursor} ref={cursorRef}>_</span>
          </h1>
        </div>

        <div className={styles.roleBlock}>
          <span className={styles.bracket}>[</span>
          <span className={styles.role}>Full Stack Developer</span>
          <span className={styles.bracket}>]</span>
        </div>

        <p className={styles.tagline}>{personal.tagline}</p>
        <p className={styles.subTagline}>{personal.subTagline}</p>

        <div className={styles.stack}>
          {['React', 'Django', 'FastAPI', 'Python', 'MongoDB'].map((tech) => (
            <span key={tech} className={styles.stackTag}>
              {tech}
            </span>
          ))}
        </div>

        <div className={styles.ctas}>
          <a href="#projects" className={styles.ctaPrimary}>
            View Projects
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a
            href="mailto:yogeshkumarkk49@gmail.com"
            className={styles.ctaSecondary}
          >
            Hire Me
          </a>
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaGhost}
            aria-label="GitHub"
          >
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.165c-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.73.083-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.835 2.807 1.305 3.492.998.108-.775.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22v3.293c0 .319.21.694.825.576C20.565 21.795 24 17.298 24 12c0-6.63-5.37-12-12-12z"/>
            </svg>
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaGhost}
            aria-label="LinkedIn"
          >
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
        </div>

        {/* Scroll indicator */}
        <div className={styles.scrollHint}>
          <div className={styles.scrollLine} />
          <span>scroll</span>
        </div>
      </div>
    </section>
  );
}