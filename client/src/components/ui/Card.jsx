import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export default function Card({
  children,
  className,
  hover = true,
  glow = false,
  padding = true,
  onClick,
  ...props
}) {
  return (
    <motion.div
      whileHover={hover ? { y: -2, transition: { duration: 0.2 } } : undefined}
      className={cn(
        'glass-card',
        padding && 'p-6',
        hover && 'transition-all duration-300 hover:border-white/15',
        glow && 'gradient-glow',
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function CardHeader({ children, className }) {
  return (
    <div className={cn('flex items-center justify-between mb-4', className)}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className }) {
  return (
    <h3 className={cn('text-lg font-semibold text-slate-100', className)}>
      {children}
    </h3>
  );
}

export function CardDescription({ children, className }) {
  return (
    <p className={cn('text-sm text-slate-400', className)}>
      {children}
    </p>
  );
}

export function CardContent({ children, className }) {
  return <div className={cn(className)}>{children}</div>;
}

export function CardFooter({ children, className }) {
  return (
    <div className={cn('flex items-center gap-3 mt-4 pt-4 border-t border-white/5', className)}>
      {children}
    </div>
  );
}
