import { HeaderActions } from '../HeaderActions';
import { Logo } from '@/modules/shared/components/Logo';
import { Navigation } from '../Navigation';

import styles from './Header.module.scss';

export const Header = () => {
  return (
    <header className={styles.header}>
      <Logo variant="header" />
      <Navigation />
      <HeaderActions />
    </header>
  );
};
