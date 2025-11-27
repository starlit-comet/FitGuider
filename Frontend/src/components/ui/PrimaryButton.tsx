import type { ButtonHTMLAttributes } from 'react';

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  fullWidth?: boolean;
}

export function PrimaryButton({ fullWidth = false, children, className = '', ...rest }: PrimaryButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center transition-opacity hover:opacity-90 ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
