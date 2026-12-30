import { NavLink } from 'react-router-dom';

import HeartIcon from '@/assets/icons/heart.svg?react';
import CartIcon from '@/assets/icons/cart.svg?react';

interface UtilityIconsProps {
  className?: string;
  onItemClick?: () => void;
}

export const UtilityIcons = ({ className, onItemClick }: UtilityIconsProps) => {
  return (
    <>
      <NavLink
        to="/favourites"
        className={className}
        onClick={onItemClick}
        aria-label="Favourites"
      >
        <HeartIcon aria-hidden="true" />
      </NavLink>
      <NavLink
        to="/cart"
        className={className}
        onClick={onItemClick}
        aria-label="Shopping cart"
      >
        <CartIcon aria-hidden="true" />
      </NavLink>
    </>
  );
};
