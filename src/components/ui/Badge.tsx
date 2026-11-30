import React from 'react';
import { cn } from '../../utils/cn';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'accent' | 'success' | 'warning' | 'outline' | 'slate';
  className?: string;
  traceId?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  className,
  traceId,
}) => {
  const variantStyles = {
    primary: 'bg-brand-navy/10 text-brand-navy border-brand-navy/20',
    accent: 'bg-brand-orange/15 text-brand-orange border-brand-orange/30 font-semibold',
    success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    warning: 'bg-amber-50 text-amber-700 border-amber-200',
    outline: 'border border-gray-300 text-brand-slate bg-transparent',
    slate: 'bg-brand-smoke text-brand-slate border-gray-200',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border tracking-wide',
        variantStyles[variant],
        className
      )}
      title={traceId ? `Fuente: ${traceId}` : undefined}
    >
      {children}
      {traceId && (
        <span className="ml-1.5 opacity-60 text-[10px] font-mono">[{traceId}]</span>
      )}
    </span>
  );
};
