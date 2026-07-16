import React from 'react';
import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import {
  LayoutDashboard, BookOpen, Zap, Timer, FileText, Target, BarChart3,
  Trophy, Calendar, RefreshCcw, Link2, CalendarDays, FolderKanban,
  Bell, Settings, User, Sparkles,
} from 'lucide-react';
import useAuthStore from '../../store/authStore';
import Avatar from '../ui/Avatar';

const mainNav = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Categories', href: '/categories', icon: FolderKanban },
  { name: 'Subjects', href: '/subjects', icon: BookOpen },
  { name: 'Skills', href: '/skills', icon: Zap },
  { name: 'Study Timer', href: '/timer', icon: Timer },
  { name: 'Notes', href: '/notes', icon: FileText },
  { name: 'Goals', href: '/goals', icon: Target },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Calendar', href: '/calendar', icon: Calendar },
  { name: 'Daily Logs', href: '/daily-logs', icon: CalendarDays },
  { name: 'Revision', href: '/revision', icon: RefreshCcw },
  { name: 'Resources', href: '/resources', icon: Link2 },
  { name: 'Achievements', href: '/achievements', icon: Trophy },
];

const bottomNav = [
  { name: 'Notifications', href: '/notifications', icon: Bell },
  { name: 'Settings', href: '/settings', icon: Settings },
  { name: 'Profile', href: '/profile', icon: User },
];

const Sidebar = ({ className, onClose }) => {
  const { user } = useAuthStore();

  const renderLink = (item) => (
    <NavLink
      key={item.name}
      to={item.href}
      end={item.href === '/'}
      onClick={onClose}
      className={({ isActive }) =>
        clsx(
          'group flex items-center gap-x-3 rounded-xl px-3 py-2 text-[13px] font-medium transition-all duration-200',
          isActive
            ? 'bg-indigo-500/10 text-indigo-400'
            : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
        )
      }
    >
      {({ isActive }) => (
        <>
          <item.icon
            className={clsx(
              'h-[18px] w-[18px] shrink-0 transition-colors',
              isActive ? 'text-indigo-400' : 'text-slate-500 group-hover:text-slate-300'
            )}
          />
          {item.name}
        </>
      )}
    </NavLink>
  );

  return (
    <div className={clsx('flex flex-col', className)}>
      {/* Logo */}
      <div className="flex h-16 shrink-0 items-center justify-between px-5">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg gradient-primary">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-black gradient-primary-text tracking-tight">
            NovaTrack
          </span>
        </div>
        {onClose && (
          <button onClick={onClose} className="p-2 text-slate-500 hover:text-white md:hidden">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Main Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-0.5">
        <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-600">Main</p>
        {mainNav.map(renderLink)}

        <div className="my-3 border-t border-white/5" />

        <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-600">Account</p>
        {bottomNav.map(renderLink)}
      </nav>

      {/* User Profile Mini */}
      {user && (
        <div className="border-t border-white/5 p-3">
          <NavLink
            to="/profile"
            onClick={onClose}
            className="flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-white/5 cursor-pointer"
          >
            <Avatar src={user.avatar} alt={user.name} fallback={user.name?.[0]} className="w-9 h-9" />
            <div className="flex-1 min-w-0">
              <p className="truncate text-sm font-medium text-slate-200">{user.name}</p>
              <p className="truncate text-[10px] text-slate-500">Lvl {user.level || 1} • {user.xp || 0} XP</p>
            </div>
          </NavLink>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
