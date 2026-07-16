import React from 'react';
import { cn, getInitials } from '../../lib/utils';

const sizes = {
  xs: 'w-6 h-6 text-xs',
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-lg',
  '2xl': 'w-20 h-20 text-xl',
};

export default function Avatar({ src, name, size = 'md', className, status }) {
  return (
    <div className={cn('relative inline-flex', className)}>
      {src ? (
        <img
          src={src}
          alt={name || 'Avatar'}
          className={cn(
            'rounded-full object-cover ring-2 ring-white/10',
            sizes[size]
          )}
        />
      ) : (
        <div
          className={cn(
            'rounded-full flex items-center justify-center font-semibold',
            'gradient-primary ring-2 ring-white/10 text-white',
            sizes[size]
          )}
        >
          {getInitials(name)}
        </div>
      )}
      {status && (
        <span
          className={cn(
            'absolute bottom-0 right-0 rounded-full border-2 border-slate-900',
            size === 'xs' || size === 'sm' ? 'w-2.5 h-2.5' : 'w-3 h-3',
            status === 'online' ? 'bg-emerald-400' :
            status === 'away' ? 'bg-amber-400' :
            status === 'busy' ? 'bg-red-400' :
            'bg-slate-500'
          )}
        />
      )}
    </div>
  );
}
