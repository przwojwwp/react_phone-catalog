import ArrowSvg from '@/assets/icons/arrow.svg?react';
import cn from 'classnames';

import styles from './ArrowIcon.module.scss';

export type ArrowDirection = 'up' | 'right' | 'down' | 'left';

type ArrowIconProps = {
  direction?: ArrowDirection;
  className?: string;
};

export const ArrowIcon = ({ direction = 'up', className }: ArrowIconProps) => {
  return (
    <ArrowSvg
      className={cn(styles.icon, styles[direction], className)}
      aria-hidden="true"
    />
  );
};
