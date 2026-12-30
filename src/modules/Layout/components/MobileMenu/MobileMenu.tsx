import { useEffect } from 'react';

import { Logo } from '@/modules/shared/components/Logo';
import { useIsMobile } from '@/modules/shared/hooks';
import CloseIcon from '@/assets/icons/close.svg?react';

import { useMobileMenu } from '../../context';
import { NavLinks } from '../NavLinks';
import { UtilityIcons } from '../UtilityIcons';

import styles from './MobileMenu.module.scss';

export const MobileMenu = () => {
  const { isOpen, close } = useMobileMenu();
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!isMobile && isOpen) {
      close();
      return;
    }

    if (isOpen) {
      document.body.classList.add('no-scroll');
    }

    return () => {
      document.body.classList.remove('no-scroll');
    };
  }, [isMobile, isOpen, close]);

  return (
    <div className={`${styles.menu} ${isOpen ? styles.open : ''}`}>
      <div className={styles.header}>
        <Logo variant="menu" />
        <button
          type="button"
          className={styles['close-icon']}
          onClick={close}
          aria-label="Close menu"
        >
          <CloseIcon aria-hidden="true" />
        </button>
      </div>

      <nav
        className={styles['mobile-navigation']}
        aria-label="Mobile navigation"
      >
        <NavLinks onItemClick={close} />
      </nav>
      <div className={styles['menu-actions']}>
        <UtilityIcons className={styles['utility-icon']} onItemClick={close} />
      </div>
    </div>
  );
};
