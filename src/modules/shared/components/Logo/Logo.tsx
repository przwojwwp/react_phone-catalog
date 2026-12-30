import cn from 'classnames';
import { NavLink } from 'react-router-dom';

import LogoSvg from '@/assets/logo/logo.svg?react';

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
      <LogoSvg
        className={cn(logoClass, {
          [styles['logo-dark']]: variant === 'menu',
        })}
        aria-hidden="true"
      />
    </NavLink>
  );
};
