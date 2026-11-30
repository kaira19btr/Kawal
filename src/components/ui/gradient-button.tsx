import React from 'react';
import { cn } from '../../lib/utils';

export interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'gold';
  children: React.ReactNode;
}

export const GradientButton: React.FC<GradientButtonProps> = ({
  className,
  variant = 'default',
  children,
  ...props
}) => {
  return (
    <button
      className={cn(
        'gradient-button relative inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50',
        variant === 'gold' && 'gradient-button-gold',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
