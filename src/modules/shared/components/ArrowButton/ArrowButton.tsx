import { ArrowIcon, type ArrowDirection } from '../ArrowIcon';
import cn from 'classnames';

import styles from './ArrowButton.module.scss';

type ArrowButtonProps = {
  direction: ArrowDirection;
  ariaLabel: string;
  variant?: 'default' | 'banner';
  disabled?: boolean;
  onClick?: () => void;
};

export const ArrowButton = ({
  direction,
  ariaLabel,
  variant = 'default',
  disabled = false,
  onClick,
}: ArrowButtonProps) => {
  return (
    <button
      className={cn(styles.button, { [styles.banner]: variant === 'banner' })}
      type="button"
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={onClick}
    >
      <ArrowIcon direction={direction} />
    </button>
  );
};
