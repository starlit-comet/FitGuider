import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface SocialButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: ReactNode;
}

export function SocialButton({ icon, children, className = '', ...rest }: SocialButtonProps) {
  return (
    <button
      type="button"
      className={`flex items-center justify-center transition-colors ${className}`}
      {...rest}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
    </button>
  );
}
