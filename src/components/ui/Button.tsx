import React from 'react';
import { cn } from '@/utils';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

const variantClasses = {
  primary: 'bg-coffee-500 hover:bg-coffee-600 text-white shadow-coffee hover:shadow-coffee-glow',
  secondary: 'bg-warm-100 hover:bg-warm-200 text-warm-900 border border-warm-300',
  outline: 'bg-transparent border-2 border-coffee-500 text-coffee-600 hover:bg-coffee-500 hover:text-white',
};

const sizeClasses = {
  sm: 'px-3 py-2 text-sm font-medium rounded-lg min-h-[44px] sm:min-h-[36px]',
  md: 'px-4 py-2.5 text-base font-medium rounded-lg min-h-[48px] sm:min-h-[40px]',
  lg: 'px-6 py-3 text-lg font-semibold rounded-xl min-h-[52px] sm:min-h-[44px]',
};

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className,
  onClick,
  type = 'button',
  disabled = false
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center transition-all duration-200',
        'focus:outline-none focus:ring-2 focus:ring-coffee-500 focus:ring-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        'active:scale-95',
        'touch-target', // Ensure minimum touch target size
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {children}
    </button>
  );
}
