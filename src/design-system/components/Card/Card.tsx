import type { ComponentPropsWithoutRef } from 'react';
import { shadows, transitions } from '../../tokens';

export interface CardProps extends ComponentPropsWithoutRef<'div'> {
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

const cardPadding = {
  sm: 'p-4',
  md: 'p-6 md:p-8',
  lg: 'p-8 md:p-12',
};

export function Card({
  hover = false,
  padding = 'md',
  children,
  className = '',
  ...props
}: CardProps) {
  const hoverStyles = hover ? `${shadows.lg} hover:shadow-xl` : '';
  const paddingStyles = cardPadding[padding];

  return (
    <div
      className={`bg-gray-50 rounded-xl ${paddingStyles} ${hoverStyles} ${transitions.base} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}
