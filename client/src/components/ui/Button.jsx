import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Loader2 } from 'lucide-react';
import Magnetic from './Magnetic';

const variants = {
  dark: 'bg-ink text-paper hover:bg-accent',
  light: 'bg-paper text-ink hover:bg-lime',
  accent: 'bg-accent text-paper hover:bg-ink',
  lime: 'bg-lime text-ink hover:bg-paper',
  outline: 'border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-paper',
  outlineLight: 'border border-paper/25 text-paper hover:border-paper hover:bg-paper hover:text-ink',
};

const iconVariants = {
  dark: 'bg-paper text-ink',
  light: 'bg-ink text-paper',
  accent: 'bg-paper text-accent',
  lime: 'bg-ink text-lime',
  outline: 'bg-ink text-paper group-hover:bg-paper group-hover:text-ink',
  outlineLight: 'bg-paper text-ink group-hover:bg-ink group-hover:text-paper',
};

const sizes = {
  sm: 'h-11 pl-5 pr-1.5 text-sm gap-3',
  md: 'h-14 pl-6 pr-2 text-base gap-4',
  lg: 'h-16 pl-8 pr-2 text-lg gap-5',
};

const iconSizes = { sm: 'size-8', md: 'size-10', lg: 'size-12' };

// Text that rolls upward on hover.
export const RollText = ({ children }) => (
  <span className="relative block overflow-hidden leading-[1.25]">
    <span className="block transition-transform duration-500 ease-expo group-hover:-translate-y-full">{children}</span>
    <span aria-hidden="true" className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-expo group-hover:translate-y-0">
      {children}
    </span>
  </span>
);

/**
 * Pill button that renders a router Link (`to`), an external anchor (`href`) or a <button>.
 */
const Button = ({
  children,
  to,
  href,
  variant = 'dark',
  size = 'md',
  icon: Icon = ArrowUpRight,
  loading = false,
  disabled = false,
  magnetic = true,
  className = '',
  ...rest
}) => {
  const classes = `group relative inline-flex items-center justify-between rounded-full font-medium whitespace-nowrap transition-colors duration-500 ease-expo disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`;

  const content = (
    <>
      <RollText>{children}</RollText>
      <span className={`grid shrink-0 place-items-center rounded-full transition-colors duration-500 ${iconVariants[variant]} ${iconSizes[size]}`}>
        {loading ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <Icon className="size-4 transition-transform duration-500 ease-expo group-hover:rotate-45" />
        )}
      </span>
    </>
  );

  let el;
  if (to) {
    el = <Link to={to} className={classes} {...rest}>{content}</Link>;
  } else if (href) {
    el = <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...rest}>{content}</a>;
  } else {
    el = <button className={classes} {...rest} disabled={loading || disabled}>{content}</button>;
  }

  return magnetic ? <Magnetic strength={0.2} className={className.includes('w-full') ? 'w-full' : ''}>{el}</Magnetic> : el;
};

export default Button;
