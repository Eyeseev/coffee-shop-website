import React from 'react';
import { cn } from '@/utils';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  responsive?: boolean;
}

const sizeClasses = {
  sm: 'max-w-3xl',
  md: 'max-w-4xl',
  lg: 'max-w-6xl',
  xl: 'max-w-7xl',
  full: 'max-w-none',
};

export function Container({ 
  children, 
  className, 
  size = 'xl',
  responsive = true
}: ContainerProps) {
  return (
    <div className={cn(
      'mx-auto',
      responsive ? 'px-4 sm:px-6 lg:px-8' : 'px-4',
      sizeClasses[size],
      className
    )}>
      {children}
    </div>
  );
}

// Responsive Container variants
export function ResponsiveContainer({ 
  children, 
  className 
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn(
      'mx-auto px-4 sm:px-6 lg:px-8',
      'max-w-7xl',
      'w-full',
      className
    )}>
      {children}
    </div>
  );
}

// Mobile-first Container
export function MobileContainer({ 
  children, 
  className 
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn(
      'mx-auto px-4',
      'max-w-full sm:max-w-2xl md:max-w-4xl lg:max-w-6xl xl:max-w-7xl',
      className
    )}>
      {children}
    </div>
  );
}
