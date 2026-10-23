import type { ReactNode } from 'react';
import './buttons-group.css';

type ButtonsGroupProps = {
  isSelected?: boolean;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
};

export function ButtonsGroup({
  isSelected = false,
  onClick,
  children,
  className,
}: ButtonsGroupProps) {
  return (
    <button
      type="button"
      className={[
        'buttons-group',
        isSelected && 'buttons-group--selected',
        className,
      ].filter(Boolean).join(' ')}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
