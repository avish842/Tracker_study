import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Folder, FolderOpen, FileText } from 'lucide-react';
import { cn } from '../lib/utils';

function TreeNode({ node, level = 0, onSelect, selectedId }) {
  const [isOpen, setIsOpen] = useState(level < 1);
  const hasChildren = node.children && node.children.length > 0;
  const isSelected = selectedId === node.id;

  return (
    <div>
      <motion.div
        initial={false}
        className={cn(
          'flex items-center gap-2 px-2 py-1.5 rounded-lg cursor-pointer transition-all duration-150 group',
          isSelected
            ? 'bg-indigo-500/15 text-indigo-300'
            : 'text-slate-300 hover:bg-white/5 hover:text-slate-100'
        )}
        style={{ paddingLeft: `${level * 20 + 8}px` }}
        onClick={() => {
          if (hasChildren) setIsOpen(!isOpen);
          onSelect?.(node);
        }}
        whileTap={{ scale: 0.98 }}
      >
        {hasChildren ? (
          <motion.div
            animate={{ rotate: isOpen ? 90 : 0 }}
            transition={{ duration: 0.15 }}
            className="shrink-0"
          >
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
          </motion.div>
        ) : (
          <span className="w-3.5 shrink-0" />
        )}

        {hasChildren ? (
          isOpen ? (
            <FolderOpen className="w-4 h-4 text-amber-400 shrink-0" />
          ) : (
            <Folder className="w-4 h-4 text-amber-400/60 shrink-0" />
          )
        ) : (
          <FileText className="w-4 h-4 text-slate-500 shrink-0" />
        )}

        <span className="text-sm font-medium truncate flex-1">{node.name}</span>

        {node.badge && (
          <span className={cn(
            'text-[10px] font-semibold px-1.5 py-0.5 rounded-full shrink-0',
            node.badgeColor || 'bg-indigo-500/20 text-indigo-400'
          )}>
            {node.badge}
          </span>
        )}

        {node.progress !== undefined && (
          <div className="w-12 h-1.5 rounded-full bg-white/5 shrink-0 overflow-hidden">
            <div
              className="h-full rounded-full bg-indigo-500 transition-all duration-500"
              style={{ width: `${Math.min(node.progress, 100)}%` }}
            />
          </div>
        )}
      </motion.div>

      <AnimatePresence initial={false}>
        {isOpen && hasChildren && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            {node.children.map((child) => (
              <TreeNode
                key={child.id}
                node={child}
                level={level + 1}
                onSelect={onSelect}
                selectedId={selectedId}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function TreeView({ data = [], onSelect, selectedId, className }) {
  return (
    <div className={cn('space-y-0.5', className)}>
      {data.map((node) => (
        <TreeNode
          key={node.id}
          node={node}
          onSelect={onSelect}
          selectedId={selectedId}
        />
      ))}
    </div>
  );
}
