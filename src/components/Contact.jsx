import { useEffect, useRef, useState } from 'react';
import { personal } from '../data/portfolio';
import styles from './Contact.module.css';

export default function Contact() {
  const ref = useRef(null);
  const [copied, setCopied] = useState(false);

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

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section id="contact" className={`section ${styles.contact}`} ref={ref}>
      <div className={styles.glowOrb} />

      <div className="container">
        <div className={styles.inner}>
          <div className={styles.header}>
            <p className="section-label">// contact</p>
            <h2 className="section-title">
              Let's build something<br />
              <span className={styles.accent}>great together.</span>
            </h2>
            <p className={styles.sub}>
              I'm actively looking for full-stack developer roles. If you have a position,
              a freelance project, or just want to talk tech — I'm always open.
            </p>
          </div>

          <div className={styles.grid}>

            {/* Email card */}
            <div className={styles.card}>
              <div className={styles.cardIcon}>
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className={styles.cardContent}>
                <span className={styles.cardLabel}>Email</span>
                <span className={styles.cardValue}>{personal.email}</span>
              </div>
              <div className={styles.cardActions}>
                <a href={`mailto:${personal.email}`} className={styles.actionBtn}>
                  Open Mail ↗
                </a>
                <button onClick={copyEmail} className={styles.copyBtn}>
                  {copied ? '✓ Copied' : 'Copy'}
                </button>
              </div>
            </div>

            {/* GitHub card */}
            <a href={personal.github} target="_blank" rel="noopener noreferrer"
              className={styles.card}>
              <div className={styles.cardIcon}>
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.165c-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.73.083-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.835 2.807 1.305 3.492.998.108-.775.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22v3.293c0 .319.21.694.825.576C20.565 21.795 24 17.298 24 12c0-6.63-5.37-12-12-12z"/>
                </svg>
              </div>
              <div className={styles.cardContent}>
                <span className={styles.cardLabel}>GitHub</span>
                <span className={styles.cardValue}>Yogesh-kk49</span>
              </div>
              <div className={styles.externalArrow}>↗</div>
            </a>

            {/* LinkedIn card */}
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer"
              className={styles.card}>
              <div className={styles.cardIcon}>
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </div>
              <div className={styles.cardContent}>
                <span className={styles.cardLabel}>LinkedIn</span>
                <span className={styles.cardValue}>yogesh-k-9680852a5</span>
              </div>
              <div className={styles.externalArrow}>↗</div>
            </a>

            {/* Location card */}
            <div className={`${styles.card} ${styles.locationCard}`}>
              <div className={styles.cardIcon}>
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                  <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
              </div>
              <div className={styles.cardContent}>
                <span className={styles.cardLabel}>Location</span>
                <span className={styles.cardValue}>Chennai, India</span>
              </div>
              <span className={styles.statusPill}>Open to Remote</span>
            </div>

            {/* Fiverr card — spans full width */}
            <a
              href="https://www.fiverr.com/s/ZmXvoW8"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.card} ${styles.fiverrCard}`}
            >
              <div className={`${styles.cardIcon} ${styles.fiverrIcon}`}>
                {/* Fiverr "f" logomark */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 4h9a1 1 0 010 2H9v3h5a1 1 0 010 2H9v7a1 1 0 11-2 0V6a2 2 0 012-2z"/>
                </svg>
              </div>
              <div className={styles.cardContent}>
                <span className={styles.cardLabel}>Freelance</span>
                <span className={styles.cardValue}>Hire me on Fiverr</span>
                <span className={styles.fiverrSub}>Full stack development · Available now</span>
              </div>
              <div className={styles.fiverrBadge}>
                <span className={styles.fiverrDot} />
                View Gig ↗
              </div>
            </a>

          </div>

          {/* Big CTA */}
          <div className={styles.bigCta}>
            <a href={`mailto:${personal.email}`} className={styles.bigBtn}>
              <span>Send me an email</span>
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="https://www.fiverr.com/s/ZmXvoW8" target="_blank"
              rel="noopener noreferrer" className={styles.fiverrBtn}>
              Contact on Fiverr
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}