import { NavLink } from 'react-router-dom';
import LogoPink from '@/assets/logo/logo-pink.svg?react';
import LogoBlack from '@/assets/logo/logo-black.svg?react';

import styles from './Logo.module.scss';

export const Logo = ({
  variant = 'header',
}: {
  variant?: 'header' | 'menu' | 'footer';
}) => {
  const isFooter = variant === 'footer';

  const logoClass = isFooter ? styles['logo-footer'] : styles.logo;
  const wrapperClass = isFooter ? styles['wrapper-footer'] : styles.wrapper;

  return (
    <NavLink to="/home" className={wrapperClass} aria-label="Nice Gadgets home">
      {variant === 'menu' ? (
        <LogoBlack className={logoClass} />
      ) : (
        <LogoPink className={logoClass} />
      )}
    </NavLink>
  );
};
