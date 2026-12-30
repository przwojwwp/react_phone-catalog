import { BackToTop } from '@/modules/shared/components/BackToTop';
import { Logo } from '@/modules/shared/components/Logo';

import styles from './Footer.module.scss';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.wrapper}>
        <Logo variant="footer" />
        <nav className={styles.links} aria-label="Footer navigation">
          <a
            href="https://github.com/przwojwwp/react_phone-catalog/tree/develop"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a href="mailto:przyluskiwojciech@gmail.com">Contact</a>
          <a href="Rights" target="_blank">
            Rights
          </a>
        </nav>
        <div className={styles['back-to-top-container']}>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
};
