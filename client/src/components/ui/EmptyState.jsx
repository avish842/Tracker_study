import React from 'react';
import { motion } from 'framer-motion';
import { FileQuestion, Inbox, Search, BookOpen } from 'lucide-react';
import Button from './Button';

const icons = {
  default: Inbox,
  search: Search,
  notFound: FileQuestion,
  content: BookOpen,
};

export default function EmptyState({
  icon = 'default',
  title = 'Nothing here yet',
  description = 'Get started by creating your first item.',
  action,
  actionLabel = 'Create',
  className,
}) {
  const Icon = icons[icon] || icons.default;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex flex-col items-center justify-center py-16 px-4 text-center ${className || ''}`}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/20"
      >
        <Icon className="w-8 h-8 text-white" />
      </motion.div>
      <h3 className="text-lg font-semibold text-slate-200 mb-2">{title}</h3>
      <p className="text-sm text-slate-400 max-w-md mb-6">{description}</p>
      {action && (
        <Button onClick={action}>{actionLabel}</Button>
      )}
    </motion.div>
  );
}
