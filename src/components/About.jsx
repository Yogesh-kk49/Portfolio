import { useEffect, useRef } from 'react';
import { personal, education, certificates } from '../data/portfolio';
import styles from './About.module.css';

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) ref.current?.classList.add(styles.visible);
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className={`section ${styles.about}`} ref={ref}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.left}>
            <p className="section-label">// about me</p>
            <h2 className="section-title">
              Building things<br />
              <span className={styles.accent}>that actually ship.</span>
            </h2>
            <p className={styles.bio}>{personal.about}</p>

            <div className={styles.facts}>
              <div className={styles.fact}>
                <span className={styles.factNum}>4+</span>
                <span className={styles.factLabel}>Real Projects Built</span>
              </div>
              <div className={styles.fact}>
                <span className={styles.factNum}>5+</span>
                <span className={styles.factLabel}>Tech Stack Skills</span>
              </div>
              <div className={styles.fact}>
                <span className={styles.factNum}>2026</span>
                <span className={styles.factLabel}>Graduation</span>
              </div>
            </div>
          </div>

          <div className={styles.right}>
            {/* Education */}
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.cardIcon}>◎</span>
                <span className={styles.cardTitle}>Education</span>
              </div>
              {education.map((ed, i) => (
                <div key={i} className={styles.eduItem}>
                  <div className={styles.eduDegree}>{ed.degree}</div>
                  <div className={styles.eduInst}>{ed.institution}</div>
                  <div className={styles.eduMeta}>
                    <span>{ed.year}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Certificates */}
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.cardIcon}>◈</span>
                <span className={styles.cardTitle}>Certifications</span>
              </div>
              <div className={styles.certList}>
                {certificates.map((cert, i) => (
                  <div key={i} className={styles.certItem}>
                    <span className={styles.certDot}>▸</span>
                    {cert}
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className={styles.linksRow}>
              <a href={personal.github} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.165c-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.73.083-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.835 2.807 1.305 3.492.998.108-.775.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22v3.293c0 .319.21.694.825.576C20.565 21.795 24 17.298 24 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                GitHub
              </a>
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </a>
              <a href={`mailto:${personal.email}`} className={styles.socialLink}>
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}