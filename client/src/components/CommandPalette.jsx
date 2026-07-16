import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, BookOpen, Zap, FileText, Target, Link2, LayoutDashboard, Timer, BarChart3, Trophy, Calendar, Settings } from 'lucide-react';
import useUIStore from '../store/uiStore';
import { useSearch } from '../hooks/useSearch';
import { NAV_ITEMS } from '../lib/constants';

const iconMap = {
  LayoutDashboard, BookOpen, Zap, Timer, FileText, Target, BarChart3, Trophy, Calendar, Settings, Link2,
};

const quickActions = [
  { id: 'nav-dashboard', name: 'Go to Dashboard', icon: LayoutDashboard, action: '/', type: 'navigation' },
  { id: 'nav-subjects', name: 'Go to Subjects', icon: BookOpen, action: '/subjects', type: 'navigation' },
  { id: 'nav-skills', name: 'Go to Skills', icon: Zap, action: '/skills', type: 'navigation' },
  { id: 'nav-timer', name: 'Start Study Timer', icon: Timer, action: '/timer', type: 'navigation' },
  { id: 'nav-notes', name: 'Go to Notes', icon: FileText, action: '/notes', type: 'navigation' },
  { id: 'nav-goals', name: 'Go to Goals', icon: Target, action: '/goals', type: 'navigation' },
  { id: 'nav-analytics', name: 'View Analytics', icon: BarChart3, action: '/analytics', type: 'navigation' },
  { id: 'nav-calendar', name: 'Open Calendar', icon: Calendar, action: '/calendar', type: 'navigation' },
  { id: 'nav-achievements', name: 'View Achievements', icon: Trophy, action: '/achievements', type: 'navigation' },
  { id: 'nav-settings', name: 'Open Settings', icon: Settings, action: '/settings', type: 'navigation' },
];

export default function CommandPalette() {
  const { commandPaletteOpen, setCommandPaletteOpen } = useUIStore();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const { results: searchResults, isLoading } = useSearch(query);

  const filteredActions = useMemo(() => {
    if (!query) return quickActions;
    const q = query.toLowerCase();
    return quickActions.filter((a) => a.name.toLowerCase().includes(q));
  }, [query]);

  const allItems = useMemo(() => {
    const items = [];
    if (filteredActions.length > 0) {
      items.push({ type: 'header', name: query ? 'Actions' : 'Quick Actions' });
      items.push(...filteredActions);
    }
    if (searchResults?.subjects?.length) {
      items.push({ type: 'header', name: 'Subjects' });
      items.push(...searchResults.subjects.map((s) => ({
        id: `subj-${s._id}`, name: s.name, icon: BookOpen, action: `/subjects/${s._id}`, type: 'result',
      })));
    }
    if (searchResults?.notes?.length) {
      items.push({ type: 'header', name: 'Notes' });
      items.push(...searchResults.notes.map((n) => ({
        id: `note-${n._id}`, name: n.title, icon: FileText, action: `/notes/${n._id}`, type: 'result',
      })));
    }
    if (searchResults?.skills?.length) {
      items.push({ type: 'header', name: 'Skills' });
      items.push(...searchResults.skills.map((s) => ({
        id: `skill-${s._id}`, name: s.name, icon: Zap, action: `/skills`, type: 'result',
      })));
    }
    return items;
  }, [filteredActions, searchResults, query]);

  const selectableItems = allItems.filter((i) => i.type !== 'header');

  useEffect(() => {
    if (commandPaletteOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [commandPaletteOpen]);

  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [commandPaletteOpen, setCommandPaletteOpen]);

  const handleSelect = (item) => {
    if (item.action) {
      navigate(item.action);
    }
    setCommandPaletteOpen(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, selectableItems.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectableItems[activeIndex]) handleSelect(selectableItems[activeIndex]);
    } else if (e.key === 'Escape') {
      setCommandPaletteOpen(false);
    }
  };

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
            onClick={() => setCommandPaletteOpen(false)}
          />
          <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full max-w-xl glass-card overflow-hidden"
            >
              {/* Search Input */}
              <div className="flex items-center gap-3 px-4 border-b border-white/5">
                <Search className="w-5 h-5 text-slate-400 shrink-0" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setActiveIndex(0); }}
                  onKeyDown={handleKeyDown}
                  placeholder="Search or jump to..."
                  className="flex-1 bg-transparent py-4 text-sm text-slate-100 placeholder:text-slate-500 outline-none"
                />
                <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/5 text-[10px] font-medium text-slate-500 border border-white/10">
                  ESC
                </kbd>
              </div>

              {/* Results */}
              <div className="max-h-[60vh] overflow-y-auto p-2">
                {allItems.length === 0 && (
                  <div className="py-8 text-center text-sm text-slate-500">
                    No results found for "{query}"
                  </div>
                )}
                {allItems.map((item, index) => {
                  if (item.type === 'header') {
                    return (
                      <div key={`h-${index}`} className="px-3 pt-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        {item.name}
                      </div>
                    );
                  }

                  const selectableIndex = selectableItems.indexOf(item);
                  const isActive = selectableIndex === activeIndex;
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.id}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                        isActive ? 'bg-indigo-500/15 text-indigo-300' : 'text-slate-300 hover:bg-white/5'
                      }`}
                      onClick={() => handleSelect(item)}
                      onMouseEnter={() => setActiveIndex(selectableIndex)}
                    >
                      {Icon && <Icon className="w-4 h-4 shrink-0 opacity-60" />}
                      <span className="flex-1 truncate">{item.name}</span>
                      {isActive && <ArrowRight className="w-3.5 h-3.5 text-slate-500" />}
                    </button>
                  );
                })}
              </div>

              {/* Footer */}
              <div className="flex items-center gap-4 px-4 py-2.5 border-t border-white/5 text-[10px] text-slate-500">
                <span className="flex items-center gap-1"><kbd className="px-1 py-0.5 rounded bg-white/5 border border-white/10">↑↓</kbd> Navigate</span>
                <span className="flex items-center gap-1"><kbd className="px-1 py-0.5 rounded bg-white/5 border border-white/10">↵</kbd> Select</span>
                <span className="flex items-center gap-1"><kbd className="px-1 py-0.5 rounded bg-white/5 border border-white/10">Esc</kbd> Close</span>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
