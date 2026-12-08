import { ArrowIcon } from '../ArrowIcon';

import styles from './BackToTop.module.scss';

export const BackToTop = () => {
  const handleClick = () => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'instant' : 'smooth',
    });
  };

  return (
    <button
      className={styles['back-to-top']}
      type="button"
      onClick={handleClick}
    >
      <span className={styles.label}>Back to top</span>

      <span className={styles['icon-container']}>
        <ArrowIcon direction="up" />
      </span>
    </button>
  );
};
