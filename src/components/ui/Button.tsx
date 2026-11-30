import React from 'react';
import { cn } from '../../utils/cn';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed rounded-md';

  const sizeStyles = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2 gap-2',
    lg: 'text-base px-6 py-3 gap-2.5',
  };

  const variantStyles = {
    primary: 'bg-brand-navy text-white hover:bg-brand-steel focus:ring-brand-navy shadow-sm',
    secondary: 'bg-brand-steel text-white hover:bg-brand-navy focus:ring-brand-steel',
    accent: 'bg-brand-orange text-white hover:bg-[#cf5f13] focus:ring-brand-orange shadow-md font-bold',
    outline: 'border border-brand-navy text-brand-navy hover:bg-brand-smoke focus:ring-brand-navy',
    ghost: 'text-brand-slate hover:text-brand-navy hover:bg-brand-smoke focus:ring-brand-slate',
  };

  return (
    <button
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
};
