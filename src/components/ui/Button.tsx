import type { ButtonHTMLAttributes } from 'react';
import { buttonClassName } from './buttonStyles';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gold';
  buttonSize?: 'sm' | 'md' | 'lg';
  full?: boolean;
};

export function Button({
  variant,
  buttonSize,
  full,
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      className={buttonClassName({
        variant,
        size: buttonSize,
        full,
        className,
      })}
      type={type}
      {...props}
    />
  );
}
