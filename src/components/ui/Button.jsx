'use client';

import { forwardRef } from 'react';
import { cn } from '@/utils/helpers';
import Loader from './Loader';

const variants = {
  primary: 'bg-surface-50 text-surface-900 shadow hover:bg-surface-50/90',
  secondary: 'bg-surface-800 text-surface-50 shadow-sm hover:bg-surface-800/80',
  danger:  'bg-danger-500 text-surface-50 shadow-sm hover:bg-danger-500/90',
  ghost:   'hover:bg-surface-800 hover:text-surface-50',
  outline: 'border border-surface-800 bg-transparent shadow-sm hover:bg-surface-800 hover:text-surface-50',
};

const sizes = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-9 px-4 py-2 text-sm',
  lg: 'h-10 px-8 text-sm',
};

const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size    = 'md',
    loading = false,
    disabled = false,
    className,
    ...props
  },
  ref
) {
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      aria-busy={loading}
      className={cn(
        'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-surface-300 disabled:pointer-events-none disabled:opacity-50',
        variants[variant],
        sizes[size],
        className
      )}
      suppressHydrationWarning
      {...props}
    >
      {loading && <Loader size="xs" className="mr-2" />}
      {children}
    </button>
  );
});

export default Button;
