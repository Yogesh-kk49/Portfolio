import { useEffect, useRef } from 'react';
import { skills } from '../data/portfolio';
import styles from './Skills.module.css';

export default function Skills() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) ref.current?.classList.add(styles.visible);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className={`section ${styles.skills}`} ref={ref}>
      <div className="container">
        <div className={styles.header}>
          <p className="section-label">// skills</p>
          <h2 className="section-title">
            My Tech <span className={styles.accent}>Arsenal</span>
          </h2>
          <p className="section-sub">
            A focused stack — tools I've shipped real products with, not just tutorials.
          </p>
        </div>

        <div className={styles.grid}>
          {skills.map((group, i) => (
            <div
              key={group.category}
              className={styles.card}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className={styles.cardTop}>
                <span className={styles.icon}>{group.icon}</span>
                <h3 className={styles.category}>{group.category}</h3>
              </div>
              <div className={styles.tags}>
                {group.items.map((item) => (
                  <span key={item} className={styles.tag}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
