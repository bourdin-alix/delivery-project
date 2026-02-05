import type { ComponentPropsWithoutRef } from 'react';

export interface SectionProps extends ComponentPropsWithoutRef<'section'> {
  background?: 'white' | 'gray' | 'dark' | 'transparent';
  spacing?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

const sectionBackgrounds = {
  white: 'bg-white',
  gray: 'bg-gray-50',
  dark: 'bg-gray-900',
  transparent: 'bg-transparent',
};

const sectionSpacing = {
  sm: 'py-12',
  md: 'py-16 md:py-20',
  lg: 'py-20 md:py-28',
};

export function Section({
  background = 'white',
  spacing = 'md',
  children,
  className = '',
  ...props
}: SectionProps) {
  const bgStyles = sectionBackgrounds[background];
  const spacingStyles = sectionSpacing[spacing];

  return (
    <section
      className={`${bgStyles} ${spacingStyles} ${className}`.trim()}
      {...props}
    >
      {children}
    </section>
  );
}
