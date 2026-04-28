import { personal } from '../data/portfolio';
import styles from './Footer.module.css';


export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.left}>
            <a href="#hero" className={styles.logo}>
              <span className={styles.logoBox}>YK</span>
              <span className={styles.logoDot} />
            </a>
            <span className={styles.copy}>
              © {new Date().getFullYear()} Yogesh K 
            </span>
          </div>
          <div className={styles.right}>
            <a href={personal.github} target="_blank" rel="noopener noreferrer" className={styles.link}>GitHub</a>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className={styles.link}>LinkedIn</a>
            <a href={`mailto:${personal.email}`} className={styles.link}>Email</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
