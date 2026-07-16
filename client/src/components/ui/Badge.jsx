import React from 'react';
import { cn } from '../../lib/utils';

const variants = {
  default: 'bg-slate-700/50 text-slate-300 border-slate-600/30',
  primary: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/25',
  secondary: 'bg-violet-500/15 text-violet-400 border-violet-500/25',
  success: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
  warning: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
  danger: 'bg-red-500/15 text-red-400 border-red-500/25',
  cyan: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/25',
  pink: 'bg-pink-500/15 text-pink-400 border-pink-500/25',
};

const sizes = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-xs',
  lg: 'px-3 py-1.5 text-sm',
};

export default function Badge({
  children,
  variant = 'default',
  size = 'md',
  dot = false,
  icon: Icon,
  className,
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 font-medium rounded-full border',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {dot && (
        <span className={cn(
          'w-1.5 h-1.5 rounded-full',
          variant === 'success' ? 'bg-emerald-400' :
          variant === 'warning' ? 'bg-amber-400' :
          variant === 'danger' ? 'bg-red-400' :
          variant === 'primary' ? 'bg-indigo-400' :
          'bg-slate-400'
        )} />
      )}
      {Icon && <Icon className="w-3 h-3" />}
      {children}
    </span>
  );
}
