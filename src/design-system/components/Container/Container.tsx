import type { ComponentPropsWithoutRef } from 'react';

export interface ContainerProps extends ComponentPropsWithoutRef<'div'> {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  children: React.ReactNode;
}

const containerSizes = {
  sm: 'max-w-3xl',
  md: 'max-w-5xl',
  lg: 'max-w-7xl',
  xl: 'max-w-[1400px]',
  full: 'max-w-full',
};

export function Container({
  size = 'lg',
  children,
  className = '',
  ...props
}: ContainerProps) {
  const sizeStyles = containerSizes[size];

  return (
    <div
      className={`${sizeStyles} mx-auto px-4 ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}
