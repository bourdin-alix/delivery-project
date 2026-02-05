import { transitions } from '../../tokens';

export interface LogoProps {
  /** Height of the logo (in Tailwind units like 'h-12', 'h-16', 'h-20') */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Color variant of the logo */
  color?: 'original' | 'white' | 'black';
  /** Hover effect */
  hoverEffect?: 'none' | 'scale' | 'colorChange' | 'both';
  /** Optional href to make the logo clickable */
  href?: string;
  /** Additional CSS classes */
  className?: string;
}

const sizeClasses = {
  sm: 'h-12',
  md: 'h-16',
  lg: 'h-20',
  xl: 'h-24',
};

const colorClasses = {
  original: '',
  white: 'brightness-0 invert',
  black: 'brightness-0',
};

const hoverColorClasses = {
  original: 'group-hover:brightness-100 group-hover:invert-0',
  white: '',
  black: '',
};

const getHoverClasses = (effect: LogoProps['hoverEffect'], color: LogoProps['color']) => {
  const classes: string[] = [];

  if (effect === 'scale' || effect === 'both') {
    classes.push('group-hover:scale-110');
  }

  if ((effect === 'colorChange' || effect === 'both') && color === 'white') {
    classes.push('group-hover:brightness-100 group-hover:invert-0');
  }

  return classes.join(' ');
};

export default function Logo({
  size = 'md',
  color = 'original',
  hoverEffect = 'none',
  href,
  className = '',
}: LogoProps) {
  const sizeClass = sizeClasses[size];
  const colorClass = colorClasses[color];
  const hoverClass = getHoverClasses(hoverEffect, color);
  const hasHover = hoverEffect !== 'none';

  const transitionClass = hasHover ? 'transition-all duration-300' : '';

  const imgClasses = `
    ${sizeClass}
    w-auto
    drop-shadow-2xl
    ${colorClass}
    ${hoverClass}
    ${transitionClass}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  const logoImg = (
    <img
      src="/images/logo.png"
      alt="Stanislas logo"
      className={imgClasses}
    />
  );

  if (href) {
    return (
      <a href={href} className={hasHover ? 'block group' : 'block'}>
        {logoImg}
      </a>
    );
  }

  return logoImg;
}
