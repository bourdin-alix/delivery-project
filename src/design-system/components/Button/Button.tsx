import { forwardRef } from 'react';
import type { ButtonProps } from './Button.types';
import { transitions } from '../../tokens';

const buttonVariants = {
  primary: 'bg-[#54EAFD] text-gray-900 hover:bg-[#2DD4EC] shadow-[0_0_20px_rgba(84,234,253,0.3)] hover:shadow-[0_0_30px_rgba(84,234,253,0.4)]',
  secondary: 'bg-white/90 backdrop-blur-sm text-gray-900 border-2 border-[#54EAFD] hover:bg-[#54EAFD]/10',
  outline: 'bg-transparent border-2 border-[#54EAFD] text-[#54EAFD] hover:bg-[#54EAFD] hover:text-gray-900',
  ghost: 'bg-transparent text-[#54EAFD] hover:bg-[#54EAFD]/10',
};

const buttonSizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      children,
      className = '',
      href,
      ...props
    },
    ref
  ) => {
    const baseStyles = 'font-semibold rounded-lg inline-flex items-center justify-center';
    const variantStyles = buttonVariants[variant];
    const sizeStyles = buttonSizes[size];
    const widthStyles = fullWidth ? 'w-full' : '';

    const combinedClassName = `${baseStyles} ${variantStyles} ${sizeStyles} ${widthStyles} ${transitions.base} ${className}`.trim();

    if (href) {
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={combinedClassName}
          {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {children}
        </a>
      );
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={combinedClassName}
        {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
