import { useEffect, useRef, useState } from 'react';
import { projects } from '../data/portfolio';
import styles from './Projects.module.css';

function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          ref.current?.classList.add(styles.visible);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const hasImage = project.image && !imgError;

  return (
    <article
      ref={ref}
      className={`${styles.card} ${project.featured ? styles.featured : ''}`}
      style={{ '--accent': project.accent, transitionDelay: `${index * 0.1}s` }}
    >
      <div className={styles.imgWrap}>
        {hasImage ? (
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            className={styles.img}
            onError={() => setImgError(true)}
          />
        ) : (
          <div className={styles.imgPlaceholder}>
            <div className={styles.placeholderGrid} />
            <div className={styles.placeholderInner}>
              <span className={styles.placeholderIcon}>◈</span>
              <span className={styles.placeholderText}>{project.title}</span>
            </div>
          </div>
        )}

        <div className={styles.imgOverlay} />

        <div className={styles.imgTags}>
          {project.tags.map((tag) => (
            <span key={tag} className={styles.imgTag}>{tag}</span>
          ))}
        </div>

        {project.featured && (
          <div className={styles.featuredBadge}>Featured</div>
        )}

        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.demoOverlay}
            aria-label="View Live Demo"
          >
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            View Demo
          </a>
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.titleRow}>
          <div>
            <h3 className={styles.title}>{project.title}</h3>
            <p className={styles.subtitle}>{project.subtitle}</p>
          </div>
          <div className={styles.links}>
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                className={styles.iconLink} aria-label="GitHub">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.165c-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.73.083-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.835 2.807 1.305 3.492.998.108-.775.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22v3.293c0 .319.21.694.825.576C20.565 21.795 24 17.298 24 12c0-6.63-5.37-12-12-12z"/>
                </svg>
              </a>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer"
                className={`${styles.iconLink} ${styles.demoLink}`} aria-label="Live Demo">
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"
                    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            )}
          </div>
        </div>

        <p className={styles.description}>{project.description}</p>

        <ul className={styles.features}>
          {project.features.map((feat) => (
            <li key={feat} className={styles.feature}>
              <span className={styles.featureDot}>▸</span>
              {feat}
            </li>
          ))}
        </ul>

        <div className={styles.techStack}>
          {project.tech.map((tech) => (
            <span key={tech} className={styles.tech}>{tech}</span>
          ))}
        </div>

        <div className={styles.cardFooter}>
          <a href={project.github} target="_blank" rel="noopener noreferrer"
            className={styles.viewBtn}>
            View on GitHub
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer"
              className={styles.demoBtn}>
              Live Demo ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className={`section ${styles.projects}`}>
      <div className="container">
        <div className={styles.header}>
          <p className="section-label">// projects</p>
          <h2 className="section-title">
            Things I've <span className={styles.accent}>Built</span>
          </h2>
          <p className="section-sub">
            Real products, real architecture. Each built end-to-end — from database schema to deployed UI.
          </p>
        </div>

        <div className={styles.grid}>
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <div className={styles.githubPrompt}>
          <span className={styles.promptText}>More projects on GitHub</span>
          <a href="https://github.com/Yogesh-kk49" target="_blank"
            rel="noopener noreferrer" className={styles.githubLink}>
            github.com/Yogesh-kk49
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
