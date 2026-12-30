import { NavLinks } from '../NavLinks';

import styles from './Navigation.module.scss';

export const Navigation = () => {
  return (
    <nav className={styles.nav} aria-label="Main navigation">
      <NavLinks />
    </nav>
  );
};
