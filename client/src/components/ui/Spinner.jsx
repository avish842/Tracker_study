import React from 'react';
import clsx from 'clsx';

const Spinner = ({ 
  size = 'md', 
  color = 'primary',
  className 
}) => {
  const sizeClasses = {
    sm: 'h-4 w-4 border-2',
    md: 'h-6 w-6 border-2',
    lg: 'h-8 w-8 border-3',
    xl: 'h-12 w-12 border-4'
  };

  const colorClasses = {
    primary: 'border-primary-200 border-t-primary-600 dark:border-primary-900/50 dark:border-t-primary-500',
    white: 'border-white/30 border-t-white',
    slate: 'border-slate-200 border-t-slate-600 dark:border-slate-700 dark:border-t-slate-300'
  };

  return (
    <div
      className={clsx(
        'animate-spin rounded-full',
        sizeClasses[size],
        colorClasses[color],
        className
      )}
      role="status"
      aria-label="Loading"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default Spinner;
